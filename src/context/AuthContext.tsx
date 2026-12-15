import {
  GoogleAuthProvider,
  User,
  browserLocalPersistence,
  browserSessionPersistence,
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  sendEmailVerification,
  sendPasswordResetEmail,
  setPersistence,
  signInWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from 'firebase/auth';
import {
  doc,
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
  useState,
} from 'react';
import {
  FIREBASE_PROJECT_ID,
  OperationType,
  auth,
  db,
  handleFirestoreError,
} from '../lib/firebase';
import { Language } from '../types';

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

interface AuthResult {
  ok: boolean;
  error?: string;
  needsEmailProviderSetup?: boolean;
  needsVerification?: boolean;
}

interface AuthContextValue {
  user: User | null;
  profile: CitizenProfile | null;
  authReady: boolean;
  profileLoading: boolean;
  syncNotice: string | null;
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
  loginWithGoogle: (
    preferredLang: Language,
    rememberMe: boolean
  ) => Promise<AuthResult>;
  sendPasswordReset: (email: string) => Promise<AuthResult>;
  resendVerificationEmail: () => Promise<AuthResult>;
  refreshAuthUser: () => Promise<void>;
  logout: () => Promise<void>;
  toggleSavedService: (serviceId: string) => Promise<void>;
  recordRecentItem: (itemKey: string) => Promise<void>;
  updateProfileSettings: (updates: {
    fullName?: string;
    preferredLang?: Language;
    preferredDistrict?: string;
  }) => Promise<void>;
  projectId: string;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function generateCitizenCode(uid: string): string {
  let hash = 2166136261;
  for (let i = 0; i < uid.length; i++) {
    hash ^= uid.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  const alnum = Math.abs(hash).toString(36).toUpperCase().padStart(6, '0').slice(0, 8);
  const suffix = uid
    .replace(/[^a-zA-Z0-9]/g, '')
    .toUpperCase()
    .slice(0, 2)
    .padEnd(2, 'X');
  return `RFX-KA-${alnum}${suffix}`.slice(0, 17);
}

function formatAuthError(err: unknown): { message: string; isProviderDisabled: boolean } {
  const code =
    typeof err === 'object' && err !== null && 'code' in err
      ? String((err as { code?: unknown }).code)
      : '';
  const msg = err instanceof Error ? err.message : String(err);

  if (code === 'auth/operation-not-allowed') {
    return {
      isProviderDisabled: true,
      message:
        'Email/Password sign-in is not yet enabled in the Firebase Console for this project. Enable Email/Password under Authentication → Sign-in method, or use Google Sign-In / Guest Access.',
    };
  }
  if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
    return { isProviderDisabled: false, message: 'Invalid email address or password.' };
  }
  if (code === 'auth/email-already-in-use') {
    return { isProviderDisabled: false, message: 'An account with this email already exists. Please log in instead.' };
  }
  if (code === 'auth/weak-password') {
    return { isProviderDisabled: false, message: 'Password must be at least 6 characters.' };
  }
  if (code === 'auth/invalid-email') {
    return { isProviderDisabled: false, message: 'Please enter a valid email address.' };
  }
  if (code === 'auth/popup-closed-by-user') {
    return { isProviderDisabled: false, message: 'Sign-in window was closed before completing.' };
  }
  if (code === 'auth/too-many-requests') {
    return { isProviderDisabled: false, message: 'Too many attempts. Please wait a moment and try again.' };
  }
  return { isProviderDisabled: false, message: msg };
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
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [isGuestMode, setIsGuestMode] = useState(false);

  const loadOrCreateProfile = useCallback(
    async (firebaseUser: User, preferredLangFallback: Language) => {
      const uid = firebaseUser.uid;
      const fallbackProfile: CitizenProfile = {
        uid,
        citizenCode: generateCitizenCode(uid),
        fullName:
          firebaseUser.displayName?.trim() ||
          firebaseUser.email?.split('@')[0] ||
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
        return;
      }

      setSyncNotice(null);
      setProfileLoading(true);
      const userPath = `users/${uid}`;
      const docRef = doc(db, 'users', uid);

      try {
        const snap = await getDoc(docRef);
        if (snap.exists()) {
          const data = snap.data();
          const loaded: CitizenProfile = {
            uid: String(data.uid ?? uid),
            citizenCode: String(data.citizenCode ?? fallbackProfile.citizenCode),
            fullName: String(data.fullName ?? fallbackProfile.fullName),
            email: String(data.email ?? fallbackProfile.email),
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
          onSyncLang(loaded.preferredLang);
        } else {
          const newDoc = {
            ...fallbackProfile,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          };
          await setDoc(docRef, newDoc);
          setProfile(fallbackProfile);
        }
      } catch (err) {
        setProfile(fallbackProfile);
        handleFirestoreError(err, OperationType.GET, userPath);
      } finally {
        setProfileLoading(false);
      }
    },
    [onSyncLang]
  );

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (firebaseUser) => {
      setUser(firebaseUser);
      setAuthReady(true);
      if (firebaseUser) {
        setIsGuestMode(false);
        void loadOrCreateProfile(firebaseUser, currentLang).catch(() => {
          // Error logged via handleFirestoreError; fallback profile remains active
        });
      } else {
        setProfile(null);
        setSyncNotice(null);
      }
    });
    return unsub;
  }, [loadOrCreateProfile, currentLang]);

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
      try {
        await sendEmailVerification(cred.user);
      } catch {
        // Verification email best effort
      }
      await loadOrCreateProfile(cred.user, preferredLang);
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

  const loginWithGoogle = async (
    preferredLang: Language,
    rememberMe: boolean
  ): Promise<AuthResult> => {
    try {
      await applyPersistence(rememberMe);
      const provider = new GoogleAuthProvider();
      const cred = await signInWithPopup(auth, provider);
      await loadOrCreateProfile(cred.user, preferredLang);
      return { ok: true };
    } catch (err) {
      const parsed = formatAuthError(err);
      return { ok: false, error: parsed.message };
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

  const refreshAuthUser = async () => {
    if (!auth.currentUser) return;
    await auth.currentUser.reload();
    const refreshed = auth.currentUser;
    setUser(refreshed);
    await loadOrCreateProfile(refreshed, currentLang);
  };

  const logout = async () => {
    await signOut(auth);
    setProfile(null);
    setSyncNotice(null);
  };

  const toggleSavedService = async (serviceId: string) => {
    if (!user || !profile) return;
    const exists = profile.savedServiceIds.includes(serviceId);
    const nextSaved = exists
      ? profile.savedServiceIds.filter((id) => id !== serviceId)
      : [serviceId, ...profile.savedServiceIds].slice(0, 25);

    setProfile({ ...profile, savedServiceIds: nextSaved });
    if (!user.emailVerified) return;

    const userPath = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        savedServiceIds: nextSaved,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
    }
  };

  const recordRecentItem = useCallback(
    async (itemKey: string) => {
      if (!user || !profile) return;
      if (profile.recentItemKeys[0] === itemKey) return;
      const nextRecent = [
        itemKey,
        ...profile.recentItemKeys.filter((k) => k !== itemKey),
      ].slice(0, 15);

      setProfile((prev) => (prev ? { ...prev, recentItemKeys: nextRecent } : prev));
      if (!user.emailVerified) return;

      const userPath = `users/${user.uid}`;
      try {
        await updateDoc(doc(db, 'users', user.uid), {
          recentItemKeys: nextRecent,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, userPath);
      }
    },
    [user, profile]
  );

  const updateProfileSettings = async (updates: {
    fullName?: string;
    preferredLang?: Language;
    preferredDistrict?: string;
  }) => {
    if (!user || !profile) return;
    const nextName = (updates.fullName ?? profile.fullName).trim().slice(0, 80);
    const nextLang = updates.preferredLang ?? profile.preferredLang;
    const nextDistrict = (updates.preferredDistrict ?? profile.preferredDistrict).slice(0, 60);

    setProfile({
      ...profile,
      fullName: nextName,
      preferredLang: nextLang,
      preferredDistrict: nextDistrict,
    });
    if (updates.preferredLang) {
      onSyncLang(updates.preferredLang);
    }

    if (nextName !== user.displayName) {
      try {
        await updateProfile(user, { displayName: nextName });
      } catch {
        // Ignore Auth display name update issues
      }
    }

    if (!user.emailVerified) return;

    const userPath = `users/${user.uid}`;
    try {
      await updateDoc(doc(db, 'users', user.uid), {
        fullName: nextName,
        preferredLang: nextLang,
        preferredDistrict: nextDistrict,
        updatedAt: serverTimestamp(),
      });
    } catch (err) {
      handleFirestoreError(err, OperationType.UPDATE, userPath);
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
        isGuestMode,
        enterGuestMode,
        loginWithEmail,
        registerWithEmail,
        loginWithGoogle,
        sendPasswordReset,
        resendVerificationEmail,
        refreshAuthUser,
        logout,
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
