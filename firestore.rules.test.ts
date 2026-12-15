import {
  assertFails,
  assertSucceeds,
  initializeTestEnvironment,
  RulesTestEnvironment,
} from '@firebase/rules-unit-testing';
import { deleteDoc, doc, getDoc, getDocs, collection, serverTimestamp, setDoc, updateDoc } from 'firebase/firestore';
import fs from 'node:fs';
import path from 'node:path';

/**
 * Firestore Security Rules Emulator Test Suite for ARJIMITRA.
 *
 * Run with Firebase Firestore Emulator (requires Java JDK + firebase-tools):
 *   npx firebase emulators:exec --only firestore "bun firestore.rules.test.ts"
 */

const PROJECT_ID = 'arjimitra-rules-test';

function validProfile(uid: string, email: string, overrides: Record<string, unknown> = {}) {
  return {
    uid,
    citizenCode: 'RFX-KA-ABCDEF12',
    fullName: 'Arjun Gowda',
    email,
    preferredLang: 'en',
    preferredDistrict: 'bengaluru-urban',
    savedServiceIds: ['income-certificate'],
    recentItemKeys: ['service:income-certificate'],
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    ...overrides,
  };
}

async function runTests() {
  const rules = fs.readFileSync(path.resolve(process.cwd(), 'firestore.rules'), 'utf8');
  const testEnv: RulesTestEnvironment = await initializeTestEnvironment({
    projectId: PROJECT_ID,
    firestore: { rules },
  });

  try {
    const uidA = 'userA12345';
    const emailA = 'citizena@example.com';
    const uidB = 'userB67890';
    const emailB = 'citizenb@example.com';

    const verifiedA = testEnv.authenticatedContext(uidA, {
      email: emailA,
      email_verified: true,
    });
    const verifiedB = testEnv.authenticatedContext(uidB, {
      email: emailB,
      email_verified: true,
    });
    const unverifiedA = testEnv.authenticatedContext(uidA, {
      email: emailA,
      email_verified: false,
    });
    const guest = testEnv.unauthenticatedContext();

    // 1. Empty lists and valid profile create (ALLOW)
    await testEnv.clearFirestore();
    await assertSucceeds(
      setDoc(
        doc(verifiedA.firestore(), 'users', uidA),
        validProfile(uidA, emailA, { savedServiceIds: [], recentItemKeys: [] })
      )
    );

    // 2. Maximum permitted list sizes: 25 savedServiceIds and 15 recentItemKeys (ALLOW)
    const max25 = Array.from({ length: 25 }, (_, i) => `service-${i + 1}`);
    const max15 = Array.from({ length: 15 }, (_, i) => `service:item-${i + 1}`);
    await assertSucceeds(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: max25,
        updatedAt: serverTimestamp(),
      })
    );
    await assertSucceeds(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        recentItemKeys: max15,
        updatedAt: serverTimestamp(),
      })
    );

    // 3. Exceeding maximum list size (26 savedServiceIds, 16 recentItemKeys) (DENY)
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: [...max25, 'service-26'],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        recentItemKeys: [...max15, 'service:item-16'],
        updatedAt: serverTimestamp(),
      })
    );

    // 4. Invalid 2nd and subsequent elements: non-string, nested object, nested array (DENY)
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: ['income-certificate', 12345],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: ['income-certificate', { injected: true }],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        recentItemKeys: ['service:income-certificate', ['nested-array']],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: ['income-certificate', 'caste-certificate', '<script>alert(1)</script>'],
        updatedAt: serverTimestamp(),
      })
    );

    // 5. Oversized string in 2nd element (> 80 chars for savedServiceIds, > 100 for recentItemKeys) (DENY)
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        savedServiceIds: ['income-certificate', 'a'.repeat(81)],
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        recentItemKeys: ['service:income-certificate', 'b'.repeat(101)],
        updatedAt: serverTimestamp(),
      })
    );

    // 6. Email integrity check: spoofed email != request.auth.token.email (DENY)
    await assertFails(
      setDoc(
        doc(verifiedB.firestore(), 'users', uidB),
        validProfile(uidB, 'spoofed-other@example.com')
      )
    );
    await assertFails(
      updateDoc(doc(verifiedA.firestore(), 'users', uidA), {
        email: 'arbitrary-new@example.com',
        updatedAt: serverTimestamp(),
      })
    );

    // 7. Cross-user access attempts: B reading/updating/deleting A, plus list scraping (DENY)
    await assertFails(getDoc(doc(verifiedB.firestore(), 'users', uidA)));
    await assertFails(
      updateDoc(doc(verifiedB.firestore(), 'users', uidA), {
        fullName: 'Tampered',
        updatedAt: serverTimestamp(),
      })
    );
    await assertFails(deleteDoc(doc(verifiedB.firestore(), 'users', uidA)));
    await assertFails(getDocs(collection(verifiedA.firestore(), 'users')));

    // 8. Unauthenticated (guest) & unverified email attempts (DENY)
    await assertFails(getDoc(doc(guest.firestore(), 'users', uidA)));
    await assertFails(getDoc(doc(unverifiedA.firestore(), 'users', uidA)));
    await assertFails(
      updateDoc(doc(unverifiedA.firestore(), 'users', uidA), {
        fullName: 'Unverified Update',
        updatedAt: serverTimestamp(),
      })
    );

    // 9. Owner delete (ALLOW)
    await assertSucceeds(deleteDoc(doc(verifiedA.firestore(), 'users', uidA)));
  } finally {
    await testEnv.cleanup();
  }
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
