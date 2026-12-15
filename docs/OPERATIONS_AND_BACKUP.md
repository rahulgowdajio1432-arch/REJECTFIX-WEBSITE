# ARJIMITRA Production Operations, Security & Backup Runbook

This runbook documents production infrastructure controls for **ARJIMITRA (ಅರ್ಜಿಮಿತ್ರ)** (`rahulgowdajio1432-arch/REJECTFIX-WEBSITE`) without modifying live Firebase production data or deploying rules automatically.

---

## 1. Firestore Backups & Point-in-Time Recovery (PITR)
1. **Enable PITR (recommended):**
   - In **Google Cloud Console -> Firestore -> Backups**, enable **Point-in-time recovery (PITR)** on database `(default)` (retains up to 7 days of continuous recovery points).
2. **Configure Scheduled Daily Exports:**
   - Create a private Cloud Storage bucket (uniform bucket-level access, public access prevention enforced) in the same region as Firestore.
   - Schedule a daily `gcloud firestore backups schedules create` or Cloud Scheduler export job with a 30-day retention policy.
3. **Restore Drill:**
   - Test restoration into a staging/temporary database quarterly to verify recovery RTO/RPO.

---

## 2. Firebase App Check (reCAPTCHA v3 / Enterprise)
The client SDK (`src/lib/firebase.ts`) includes single-init guarded App Check activation whenever `VITE_FIREBASE_APP_CHECK_SITE_KEY` or `firebase-applet-config.json` `recaptchaSiteKey` is populated.
1. Register the GitHub Pages origin (`https://rahulgowdajio1432-arch.github.io`) and any custom domain in **Google reCAPTCHA** and link the site key in **Firebase Console -> App Check**.
2. Set `VITE_FIREBASE_APP_CHECK_SITE_KEY` in GitHub Actions / environment build variables or update `recaptchaSiteKey` in `firebase-applet-config.json`.
3. Monitor App Check metrics in Firebase Console before turning on **Enforce** for **Cloud Firestore** and **Firebase Authentication** so legitimate users are never blocked during rollout.
4. For local development only, set `VITE_FIREBASE_APP_CHECK_DEBUG_TOKEN=true` in local `.env` (never in CI or production builds).

---

## 3. Firebase Web API Key & Authorized Domain Restrictions
1. **Firebase Console -> Authentication -> Settings -> Authorized domains:**
   - Keep **only**:
     - `rahulgowdajio1432-arch.github.io`
     - Custom production domain (if configured)
     - `localhost` (only for local development; remove if not needed)
2. **Google Cloud Console -> APIs & Services -> Credentials -> Browser API key:**
   - Apply **HTTP referrer** restrictions:
     - `https://rahulgowdajio1432-arch.github.io/REJECTFIX-WEBSITE/*`
     - `http://localhost:3000/*` (local dev only)
   - Restrict APIs to **Identity Toolkit API**, **Token Service API**, **Cloud Firestore API**, and **Firebase App Check API** (plus **Firebase Installations API** if used).

---

## 4. Quotas, Budget Alerts & Monitoring
1. **Billing Budget Alerts:**
   - Set Google Cloud Billing alerts at **50%**, **80%**, and **100%** of monthly threshold, routed to project owner email.
2. **Firestore Usage Quotas:**
   - Monitor daily read/write spikes in **Firebase Console -> Firestore -> Usage**.
   - Client writes are strictly bounded in `firestore.rules` (`savedServiceIds <= 25`, `recentItemKeys <= 15`, no public writes, verified-email owner checks).
3. **Authentication Abuse Protection:**
   - Keep **Email Enumeration Protection** enabled in **Firebase Console -> Authentication -> Settings -> User actions**.

---

## 5. Local Verification Commands (Including Firestore Emulator)
To run the full verification suite locally with Java + Firebase Emulator installed:

```bash
bun install --frozen-lockfile
bun run lint
bunx eslint .
bunx eslint firestore.rules
bun run test
bun run build
npx firebase emulators:exec --only firestore "bun firestore.rules.test.ts"
```

---

## 6. Controlled Production Deployment Checklist
Before manually approving and deploying changes to live Firebase or GitHub Pages:
1. Confirm `bun run lint`, `bunx eslint .`, `bunx eslint firestore.rules`, `bun test`, and `bun run build` all pass.
2. Run the Firestore Rules emulator suite (`firestore.rules.test.ts`) against `firestore.rules`.
3. Review `git diff` to ensure no secrets, debug tokens, or unintended data changes exist.
4. Deploy Firestore rules explicitly when approved: `npx firebase deploy --only firestore:rules`.
