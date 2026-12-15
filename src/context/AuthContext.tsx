import {
  EmailAuthProvider,
  User,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  deleteUser,
  onAuthStateChanged,
  reauthenticateWithCredential,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
  deleteDoc,
  getDoc,
  serverTimestamp,
  setDoc,
  updateDoc,
} from 'firebase/firestore';
import {
  ReactNode,
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from 'react';
import {
  FIREBASE_PROJECT_ID,
  OperationType,
  auth,
  db,
  logSafeFirestoreError,
} from '../lib/firebase';
import { Language } from '../types';
import { generateCitizenCode } from '../utils/security';

export interface CitizenProfile {
  uid: string;
  citizenCode: string;
  fullName: string;
  email: string;
  preferredLang: Language;
  preferredDistrict: string;
  savedServiceIds: string[];
  recentItemKeys: string[];
}

export type SyncNoticeType = 'unverified' | 'sync-error' | null;

interface AuthResult {
  ok: boolean;
  error?: string;
  needsEmailProviderSetup?: boolean;
  needsVerification?: boolean;
  verificationNotice?: string;
}

export interface DeleteAccountResult {
  ok: boolean;
  error?: string;
  requiresRecentLogin?: boolean;
  partialFailure?: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: CitizenProfile | null;
  authReady: boolean;
  profileLoading: boolean;
  syncNotice: SyncNoticeType;
  syncErrorMessage: string | null;
  syncErrorCode: string | null;
  clearSyncError: () => void;
  isGuestMode: boolean;
  enterGuestMode: () => void;
  loginWithEmail: (
    email: string,
    password: string,
    rememberMe: boolean
  ) => Promise<AuthResult>;
  registerWithEmail: (
    fullName: string,
    email: string,
    password: string,
    preferredLang: Language,
    rememberMe: boolean
  ) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  resendVerificationEmail: () => Promise<AuthResult>;
  refreshAuthUser: () => Promise<AuthResult>;
  logout: () => Promise<void>;
  deleteCitizenAccount: (password: string) => Promise<DeleteAccountResult>;
  toggleSavedService: (serviceId: string) => Promise<boolean>;
  recordRecentItem: (itemKey: string) => Promise<void>;
  updateProfileSettings: (updates: {
    fullName?: string;
    preferredLang?: Language;
    preferredDistrict?: string;
  }) => Promise<{ ok: boolean; error?: string }>;
  projectId: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export { generateCitizenCode };

function formatAuthError(err: unknown): {
  code: string;
  message: string;
  isProviderDisabled: boolean;
} {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';

  if (code === 'auth/operation-not-allowed') {
    return {
      code,
      isProviderDisabled: true,
      message:
        'Email/Password sign-in is not yet enabled in the Firebase Console for this project. Enable Email/Password under Authentication → Sign-in method, or continue with Guest Access.',
    };
  }
  if (
    code === 'auth/invalid-credential' ||
    code === 'auth/wrong-password' ||
    code === 'auth/user-not-found'
  ) {
    return { code, isProviderDisabled: false, message: 'Invalid email address or password.' };
  }
  if (code === 'auth/email-already-in-use') {
    return {
      code,
      isProviderDisabled: false,
      message: 'An account with this email already exists. Please log in instead.',
    };
  }
  if (code === 'auth/weak-password') {
    return {
      code,
      isProviderDisabled: false,
      message: 'Password must be at least 6 characters.',
    };
  }
  if (code === 'auth/invalid-email') {
    return {
      code,
      isProviderDisabled: false,
      message: 'Please enter a valid email address.',
    };
  }
  if (code === 'auth/too-many-requests') {
    return {
      code,
      isProviderDisabled: false,
      message: 'Too many attempts. Please wait a moment and try again.',
    };
  }
  if (code === 'auth/requires-recent-login') {
    return {
      code,
      isProviderDisabled: false,
      message: 'For your security, please re-enter your current password to confirm deletion.',
    };
  }
  if (code === 'auth/network-request-failed') {
    return {
      code,
      isProviderDisabled: false,
      message: 'Network error. Check your internet connection and try again.',
    };
  }
  return {
    code,
    isProviderDisabled: false,
    message: 'Authentication could not be completed. Please try again.',
  };
}

export function AuthProvider({
  children,
  currentLang,
  onSyncLang,
}: {
  children: ReactNode;
  currentLang: Language;
  onSyncLang: (lang: Language) => void;
}) {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<CitizenProfile | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [profileLoading, setProfileLoading] = useState(false);
  const [syncNotice, setSyncNotice] = useState<SyncNoticeType>(null);
  const [syncErrorMessage, setSyncErrorMessage] = useState<string | null>(null);
  const [syncErrorCode, setSyncErrorCode] = useState<string | null>(null);
  const [isGuestMode, setIsGuestMode] = useState(false);

  const langRef = useRef<Language>(currentLang);
  const onSyncLangRef = useRef(onSyncLang);
  const profileRef = useRef<CitizenProfile | null>(null);

  useEffect(() => {
    langRef.current = currentLang;
  }, [currentLang]);

  useEffect(() => {
    onSyncLangRef.current = onSyncLang;
  }, [onSyncLang]);

  useEffect(() => {
    profileRef.current = profile;
  }, [profile]);

  const clearSyncError = useCallback(() => {
    setSyncErrorMessage(null);
    setSyncErrorCode(null);
    setSyncNotice((prev) => (prev === 'sync-error' ? null : prev));
  }, []);

  const loadOrCreateProfile = useCallback(
    async (firebaseUser: User, preferredLangFallback: Language, syncUiLang: boolean) => {
      const uid = firebaseUser.uid;
      const fallbackProfile: CitizenProfile = {
        uid,
        citizenCode: generateCitizenCode(uid),
        fullName:
          firebaseUser.displayName?.trim().slice(0, 80) ||
          firebaseUser.email?.split('@')[0]?.slice(0, 80) ||
          'Karnataka Citizen',
        email: firebaseUser.email || '',
        preferredLang: preferredLangFallback,
        preferredDistrict: '',
        savedServiceIds: [],
        recentItemKeys: [],
      };

      if (!firebaseUser.emailVerified) {
        setProfile(fallbackProfile);
        setSyncNotice('unverified');
        setSyncErrorMessage(null);
        setSyncErrorCode(null);
        return;
      }

      setSyncNotice(null);
      setSyncErrorMessage(null);
      setSyncErrorCode(null);
      setProfileLoading(true);
      const docRef = doc(db, 'users', uid);
      let currentOp = OperationType.GET;

      try {
        // Ensure the JWT ID token carries the latest email_verified & email claims before hitting Firestore rules.
        let tokenResult = await firebaseUser.getIdTokenResult();
        if (tokenResult.claims.email_verified !== true) {
          await firebaseUser.getIdToken(true);
          tokenResult = await firebaseUser.getIdTokenResult();
        }
        const tokenEmail =
          typeof tokenResult.claims.email === 'string' && tokenResult.claims.email.length >= 5
            ? tokenResult.claims.email
            : fallbackProfile.email;

        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          const loaded: CitizenProfile = {
            uid: String(data.uid ?? uid),
            citizenCode: String(data.citizenCode ?? fallbackProfile.citizenCode),
            fullName: String(data.fullName ?? fallbackProfile.fullName),
            email: String(data.email ?? tokenEmail),
            preferredLang: data.preferredLang === 'kn' ? 'kn' : 'en',
            preferredDistrict: String(data.preferredDistrict ?? ''),
            savedServiceIds: Array.isArray(data.savedServiceIds)
              ? data.savedServiceIds.map(String).slice(0, 25)
              : [],
            recentItemKeys: Array.isArray(data.recentItemKeys)
              ? data.recentItemKeys.map(String).slice(0, 15)
              : [],
          };
          setProfile(loaded);
          if (syncUiLang) {
            onSyncLangRef.current(loaded.preferredLang);
          }
        } else {
          currentOp = OperationType.CREATE;
          const safeName =
            fallbackProfile.fullName.length >= 2
              ? fallbackProfile.fullName
              : 'Karnataka Citizen';
          const newDoc = {
            ...fallbackProfile,
            email: tokenEmail,
            fullName: safeName,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(docRef, newDoc);
          setProfile({ ...fallbackProfile, email: tokenEmail, fullName: safeName });
        }
      } catch (err) {
        const safeErr = logSafeFirestoreError(err, currentOp, 'users');
        setProfile(fallbackProfile);
        setSyncNotice('sync-error');
        setSyncErrorCode(`${safeErr.operationType}:${safeErr.code}`);
        setSyncErrorMessage(
          langRef.current === 'en'
            ? 'Could not sync your cloud profile right now. Offline/local view is active.'
            : 'ನಿಮ್ಮ ಕ್ಲೌಡ್ ಪ್ರೊಫೈಲ್ ಅನ್ನು ಸಿಂಕ್ ಮಾಡಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಸ್ಥಳೀಯ ವೀಕ್ಷಣೆ ಸಕ್ರಿಯವಾಗಿದೆ.'
        );
      } finally {
        setProfileLoading(false);
      }
    },
    []
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        setIsGuestMode(false);
        void loadOrCreateProfile(firebaseUser, langRef.current, true);
      } else {
        setProfile(null);
        setSyncNotice(null);
        setSyncErrorMessage(null);
        setSyncErrorCode(null);
      }
    });
    return unsub;
  }, [loadOrCreateProfile]);

  const enterGuestMode = () => {
    setIsGuestMode(true);
  };

  const applyPersistence = async (rememberMe: boolean) => {
    await setPersistence(
      auth,
      rememberMe ? browserLocalPersistence : browserSessionPersistence
    );
  };

  const loginWithEmail = async (
    email: string,
    password: string,
    rememberMe: boolean
  ): Promise<AuthResult> => {
    try {
      await applyPersistence(rememberMe);
      const cred = await signInWithEmailAndPassword(auth, email.trim(), password);
      return {
        ok: true,
        needsVerification: !cred.user.emailVerified,
      };
    } catch (err) {
      const parsed = formatAuthError(err);
      return {
        ok: false,
        error: parsed.message,
        needsEmailProviderSetup: parsed.isProviderDisabled,
      };
    }
  };

  const registerWithEmail = async (
    fullName: string,
    email: string,
    password: string,
    preferredLang: Language,
    rememberMe: boolean
  ): Promise<AuthResult> => {
    try {
      await applyPersistence(rememberMe);
      const cred = await createUserWithEmailAndPassword(auth, email.trim(), password);
      await updateProfile(cred.user, { displayName: fullName.trim().slice(0, 80) });

      let verificationNotice: string | undefined;
      try {
        await sendEmailVerification(cred.user);
        verificationNotice =
          preferredLang === 'en'
            ? 'Account created! A verification email has been sent to your inbox.'
            : 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಇಮೇಲ್‌ಗೆ ದೃಢೀಕರಣ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ.';
      } catch (verifyErr) {
        const parsedVerify = formatAuthError(verifyErr);
        verificationNotice =
          preferredLang === 'en'
            ? `Account created, but verification email could not be sent yet (${parsedVerify.message}). You can resend it from your Dashboard.`
            : 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ, ಆದರೆ ದೃಢೀಕರಣ ಇಮೇಲ್ ಕಳುಹಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಿಂದ ಮರು ಕಳುಹಿಸಬಹುದು.';
      }

      await loadOrCreateProfile(cred.user, preferredLang, false);
      return {
        ok: true,
        needsVerification: !cred.user.emailVerified,
        verificationNotice,
      };
    } catch (err) {
      const parsed = formatAuthError(err);
      return {
        ok: false,
        error: parsed.message,
        needsEmailProviderSetup: parsed.isProviderDisabled,
      };
    }
  };

  const sendPasswordReset = async (email: string): Promise<AuthResult> => {
    try {
      await sendPasswordResetEmail(auth, email.trim());
      return { ok: true };
    } catch (err) {
      const parsed = formatAuthError(err);
      return {
        ok: false,
        error: parsed.message,
        needsEmailProviderSetup: parsed.isProviderDisabled,
      };
    }
  };

  const resendVerificationEmail = async (): Promise<AuthResult> => {
    if (!auth.currentUser) {
      return { ok: false, error: 'Not signed in.' };
    }
    try {
      await sendEmailVerification(auth.currentUser);
      return { ok: true };
    } catch (err) {
      const parsed = formatAuthError(err);
      return { ok: false, error: parsed.message };
    }
  };

  const refreshAuthUser = async (): Promise<AuthResult> => {
    if (!auth.currentUser) {
      return { ok: false, error: 'No active signed-in user.' };
    }
    try {
      await auth.currentUser.reload();
      const refreshed = auth.currentUser;
      if (refreshed.emailVerified) {
        await refreshed.getIdToken(true);
      }
      setUser(refreshed);
      await loadOrCreateProfile(refreshed, langRef.current, false);
      return {
        ok: true,
        needsVerification: !refreshed.emailVerified,
      };
    } catch (err) {
      const parsed = formatAuthError(err);
      return { ok: false, error: parsed.message };
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } finally {
      setProfile(null);
      setSyncNotice(null);
      setSyncErrorMessage(null);
      setSyncErrorCode(null);
    }
  };

  const deleteCitizenAccount = async (password: string): Promise<DeleteAccountResult> => {
    const currentUser = auth.currentUser;
    if (!currentUser) {
      return {
        ok: false,
        error:
          langRef.current === 'en'
            ? 'You are not signed in.'
            : 'ನೀವು ಲಾಗಿನ್ ಆಗಿಲ್ಲ.',
      };
    }

    if (!currentUser.email || !password) {
      return {
        ok: false,
        requiresRecentLogin: true,
        error:
          langRef.current === 'en'
            ? 'Please enter your current password to confirm account deletion.'
            : 'ಖಾತೆ ಅಳಿಸುವಿಕೆಯನ್ನು ದೃಢೀಕರಿಸಲು ನಿಮ್ಮ ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ.',
      };
    }

    // Step 1: Reauthenticate BEFORE deleting any cloud data so stale sessions fail safely without partial deletion.
    try {
      const credential = EmailAuthProvider.credential(currentUser.email, password);
      await reauthenticateWithCredential(currentUser, credential);
    } catch (err) {
      const parsed = formatAuthError(err);
      return {
        ok: false,
        requiresRecentLogin: parsed.code === 'auth/requires-recent-login',
        error: parsed.message,
      };
    }

    // Step 2: Delete Firestore user profile document while authenticated (if verified).
    let firestoreDeleted = !currentUser.emailVerified;
    if (currentUser.emailVerified) {
      try {
        await deleteDoc(doc(db, 'users', currentUser.uid));
        firestoreDeleted = true;
      } catch (err) {
        logSafeFirestoreError(err, OperationType.DELETE, 'users');
        return {
          ok: false,
          error:
            langRef.current === 'en'
              ? 'Could not delete your Cloud Firestore profile. Your account was NOT deleted—please check your connection and try again.'
              : 'ನಿಮ್ಮ ಕ್ಲೌಡ್ ಪ್ರೊಫೈಲ್ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಖಾತೆಯನ್ನು ಅಳಿಸಲಾಗಿಲ್ಲ—ದಯವಿಟ್ಟು ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.',
        };
      }
    }

    // Step 3: Delete Firebase Authentication user record.
    try {
      await deleteUser(currentUser);
    } catch (err) {
      const parsed = formatAuthError(err);
      return {
        ok: false,
        partialFailure: firestoreDeleted,
        requiresRecentLogin: parsed.code === 'auth/requires-recent-login',
        error: firestoreDeleted
          ? langRef.current === 'en'
            ? `Your saved cloud profile was removed, but your login account could not be removed yet (${parsed.message}). Please sign in again and retry deletion.`
            : `ನಿಮ್ಮ ಉಳಿಸಿದ ಕ್ಲೌಡ್ ಪ್ರೊಫೈಲ್ ಅಳಿಸಲಾಗಿದೆ, ಆದರೆ ಲಾಗಿನ್ ಖಾತೆ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ (${parsed.message}). ದಯವಿಟ್ಟು ಮತ್ತೆ ಲಾಗಿನ್ ಆಗಿ ಅಳಿಸುವಿಕೆಯನ್ನು ಪೂರ್ಣಗೊಳಿಸಿ.`
          : parsed.message,
      };
    }

    // Step 4: Clear local session state only after both steps succeed.
    setUser(null);
    setProfile(null);
    setSyncNotice(null);
    setSyncErrorMessage(null);
    setIsGuestMode(true);
    return { ok: true };
  };

  const toggleSavedService = async (serviceId: string): Promise<boolean> => {
    const currentProfile = profileRef.current;
    if (!user || !currentProfile) return false;
    const prevProfile = currentProfile;
    const exists = currentProfile.savedServiceIds.includes(serviceId);
    const nextSaved = exists
      ? currentProfile.savedServiceIds.filter((id) => id !== serviceId)
      : [serviceId, ...currentProfile.savedServiceIds].slice(0, 25);

    setProfile({ ...currentProfile, savedServiceIds: nextSaved });
    if (!user.emailVerified) return true;

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        savedServiceIds: nextSaved,
        updatedAt: serverTimestamp(),
      });
      setSyncErrorMessage(null);
      setSyncErrorCode(null);
      return true;
    } catch (err) {
      const safeErr = logSafeFirestoreError(err, OperationType.UPDATE, 'users');
      setProfile(prevProfile);
      setSyncNotice('sync-error');
      setSyncErrorCode(`${safeErr.operationType}:${safeErr.code}`);
      setSyncErrorMessage(
        langRef.current === 'en'
          ? 'Could not save service bookmark to cloud. Your previous saved list has been restored.'
          : 'ಸೇವೆಯ ಬುಕ್‌ಮಾರ್ಕ್ ಅನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಹಿಂದಿನ ಪಟ್ಟಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.'
      );
      return false;
    }
  };

  const recordRecentItem = useCallback(
    async (itemKey: string) => {
      const currentProfile = profileRef.current;
      if (!user || !currentProfile) return;
      if (currentProfile.recentItemKeys[0] === itemKey) return;

      const prevProfile = currentProfile;
      const nextRecent = [
        itemKey,
        ...currentProfile.recentItemKeys.filter((k) => k !== itemKey),
      ].slice(0, 15);

      setProfile({ ...currentProfile, recentItemKeys: nextRecent });
      if (!user.emailVerified) return;

      try {
        await updateDoc(doc(db, 'users', user.uid), {
          recentItemKeys: nextRecent,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        const safeErr = logSafeFirestoreError(err, OperationType.UPDATE, 'users');
        setProfile(prevProfile);
        setSyncNotice('sync-error');
        setSyncErrorCode(`${safeErr.operationType}:${safeErr.code}`);
        setSyncErrorMessage(
          langRef.current === 'en'
            ? 'Could not update recent history in cloud right now.'
            : 'ಇತ್ತೀಚಿನ ಇತಿಹಾಸವನ್ನು ಕ್ಲೌಡ್‌ನಲ್ಲಿ ನವೀಕರಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.'
        );
      }
    },
    [user]
  );

  const updateProfileSettings = async (updates: {
    fullName?: string;
    preferredLang?: Language;
    preferredDistrict?: string;
  }): Promise<{ ok: boolean; error?: string }> => {
    const currentProfile = profileRef.current;
    if (!user || !currentProfile) {
      return { ok: false, error: 'Not signed in.' };
    }

    const nextName = (updates.fullName ?? currentProfile.fullName).trim().slice(0, 80);
    if (nextName.length < 2) {
      return {
        ok: false,
        error:
          langRef.current === 'en'
            ? 'Full name must be at least 2 characters.'
            : 'ಪೂರ್ಣ ಹೆಸರು ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳಿರಬೇಕು.',
      };
    }

    const nextLang = updates.preferredLang ?? currentProfile.preferredLang;
    const rawDistrict = (updates.preferredDistrict ?? currentProfile.preferredDistrict)
      .trim()
      .toLowerCase()
      .slice(0, 60);
    const nextDistrict = /^[a-z0-9-]*$/.test(rawDistrict) ? rawDistrict : '';

    const prevProfile = currentProfile;
    const prevLang = currentProfile.preferredLang;

    setProfile({
      ...currentProfile,
      fullName: nextName,
      preferredLang: nextLang,
      preferredDistrict: nextDistrict,
    });
    if (updates.preferredLang) {
      onSyncLangRef.current(updates.preferredLang);
    }

    if (nextName !== user.displayName) {
      try {
        await updateProfile(user, { displayName: nextName });
      } catch {
        // Non-blocking Auth display name update
      }
    }

    if (!user.emailVerified) {
      return { ok: true };
    }

    try {
      await updateDoc(doc(db, 'users', user.uid), {
        fullName: nextName,
        preferredLang: nextLang,
        preferredDistrict: nextDistrict,
        updatedAt: serverTimestamp(),
      });
      setSyncErrorMessage(null);
      setSyncErrorCode(null);
      return { ok: true };
    } catch (err) {
      const safeErr = logSafeFirestoreError(err, OperationType.UPDATE, 'users');
      setProfile(prevProfile);
      if (updates.preferredLang && updates.preferredLang !== prevLang) {
        onSyncLangRef.current(prevLang);
      }
      const msg =
        langRef.current === 'en'
          ? 'Could not save settings to cloud. Your previous settings were restored.'
          : 'ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಕ್ಲೌಡ್‌ಗೆ ಉಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ಹಿಂದಿನ ಸೆಟ್ಟಿಂಗ್‌ಗಳನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.';
      setSyncNotice('sync-error');
      setSyncErrorCode(`${safeErr.operationType}:${safeErr.code}`);
      setSyncErrorMessage(msg);
      return { ok: false, error: msg };
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        profile,
        authReady,
        profileLoading,
        syncNotice,
        syncErrorMessage,
        syncErrorCode,
        clearSyncError,
        isGuestMode,
        enterGuestMode,
        loginWithEmail,
        registerWithEmail,
        sendPasswordReset,
        resendVerificationEmail,
        refreshAuthUser,
        logout,
        deleteCitizenAccount,
        toggleSavedService,
        recordRecentItem,
        updateProfileSettings,
        projectId: FIREBASE_PROJECT_ID,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) {
    throw new Error('useAuth must be used inside AuthProvider');
  }
  return ctx;
}
