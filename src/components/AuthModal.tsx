import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Lock,
  Mail,
  User,
  X,
} from 'lucide-react';
import { FormEvent, useCallback, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Language, PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register' | 'forgot';
  lang: Language;
  onClose: () => void;
  onSuccess?: () => void;
  onOpenLegal?: (page: Extract<PageId, 'privacy' | 'terms'>) => void;
}

export function AuthModal({
  isOpen,
  initialMode = 'login',
  lang,
  onClose,
  onSuccess,
  onOpenLegal,
}: AuthModalProps) {
  const {
    loginWithEmail,
    registerWithEmail,
    sendPasswordReset,
    enterGuestMode,
    projectId,
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [registeredNotice, setRegisteredNotice] = useState<string | null>(null);
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  const dialogRef = useRef<HTMLDivElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);

  const handleClose = useCallback(() => {
    setError(null);
    setInfoMessage(null);
    setRegisteredNotice(null);
    setShowSetupGuide(false);
    setPassword('');
    setConfirmPassword('');
    setShowPassword(false);
    setShowConfirmPassword(false);
    onClose();
  }, [onClose]);

  useEffect(() => {
    if (isOpen) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      setMode(initialMode);
      setError(null);
      setInfoMessage(null);
      setRegisteredNotice(null);
      setShowSetupGuide(false);
    } else if (previousFocusRef.current) {
      previousFocusRef.current.focus();
      previousFocusRef.current = null;
    }
  }, [isOpen, initialMode]);

  useEffect(() => {
    if (!isOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const container = dialogRef.current;
    const focusFirst = () => {
      if (!container) return;
      const focusables = container.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) {
        focusables[0].focus();
      }
    };
    const timer = window.setTimeout(focusFirst, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        handleClose();
        return;
      }
      if (e.key === 'Tab' && container) {
        const focusables = Array.from(
          container.querySelectorAll<HTMLElement>(
            'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
          )
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, handleClose]);

  if (!isOpen) return null;

  const handleGuest = () => {
    enterGuestMode();
    handleClose();
  };

  const handleContinueToDashboard = () => {
    onSuccess?.();
    handleClose();
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);
    setInfoMessage(null);
    setShowSetupGuide(false);

    if (mode === 'forgot') {
      if (!email.trim()) {
        setError(lang === 'en' ? 'Enter your registered email address.' : 'ನಿಮ್ಮ ನೋಂದಾಯಿತ ಇಮೇಲ್ ನಮೂದಿಸಿ.');
        return;
      }
      setLoading(true);
      const res = await sendPasswordReset(email);
      setLoading(false);
      if (res.ok) {
        setInfoMessage(
          lang === 'en'
            ? 'Password reset link sent! Check your inbox and spam folder.'
            : 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ! ನಿಮ್ಮ ಇಮೇಲ್ ಪರಿಶೀಲಿಸಿ.'
        );
      } else {
        setError(res.error ?? 'Failed to send reset link.');
        if (res.needsEmailProviderSetup) setShowSetupGuide(true);
      }
      return;
    }

    if (mode === 'register') {
      if (fullName.trim().length < 2) {
        setError(lang === 'en' ? 'Please enter your full name (at least 2 characters).' : 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ (ಕನಿಷ್ಠ 2 ಅಕ್ಷರಗಳು).');
        return;
      }
      if (password.length < 6) {
        setError(lang === 'en' ? 'Password must be at least 6 characters.' : 'ಪಾಸ್‌ವರ್ಡ್ ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳಿರಬೇಕು.');
        return;
      }
      if (password !== confirmPassword) {
        setError(lang === 'en' ? 'Passwords do not match.' : 'ಪಾಸ್‌ವರ್ಡ್‌ಗಳು ಹೊಂದಿಕೆಯಾಗುತ್ತಿಲ್ಲ.');
        return;
      }
      setLoading(true);
      const res = await registerWithEmail(fullName, email, password, lang, rememberMe);
      setLoading(false);
      if (res.ok) {
        setRegisteredNotice(
          res.verificationNotice ??
            (lang === 'en'
              ? 'Account created! Please check your email inbox for the verification link.'
              : 'ಖಾತೆ ರಚಿಸಲಾಗಿದೆ! ದಯವಿಟ್ಟು ನಿಮ್ಮ ಇಮೇಲ್ ಇನ್‌ಬಾಕ್ಸ್ ಪರಿಶೀಲಿಸಿ.')
        );
      } else {
        setError(res.error ?? 'Registration failed.');
        if (res.needsEmailProviderSetup) setShowSetupGuide(true);
      }
      return;
    }

    setLoading(true);
    const res = await loginWithEmail(email, password, rememberMe);
    setLoading(false);
    if (res.ok) {
      onSuccess?.();
      handleClose();
    } else {
      setError(res.error ?? 'Login failed.');
      if (res.needsEmailProviderSetup) setShowSetupGuide(true);
    }
  };

  const passwordHasMinLen = password.length >= 6;
  const passwordHasLetterAndNumber = /[A-Za-z]/.test(password) && /\d/.test(password);

  return (
    <div
      className="fixed inset-0 z-50 flex items-start sm:items-center justify-center p-3 sm:p-4 bg-[#0B1E3D]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-labelledby="auth-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <div
        ref={dialogRef}
        className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden my-auto"
      >
        {/* Top Navy Header Strip */}
        <div className="bg-gradient-to-r from-[#0B1E3D] via-[#133163] to-[#0E4A7B] px-5 py-4 sm:px-6 sm:py-5 text-white flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 id="auth-modal-title" className="sr-only">
              {lang === 'en' ? 'ARJIMITRA Citizen Account Authentication' : 'ಅರ್ಜಿಮಿತ್ರ ನಾಗರಿಕ ಖಾತೆ ದೃಢೀಕರಣ'}
            </h2>
            <BrandLogo darkText={false} />
            <p className="mt-1 text-xs text-cyan-200">
              {lang === 'en'
                ? 'Optional Citizen Account · Guest Access Always Free'
                : 'ಐಚ್ಛಿಕ ನಾಗರಿಕ ಖಾತೆ · ಅತಿಥಿ ಪ್ರವೇಶ ಯಾವಾಗಲೂ ಉಚಿತ'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label={lang === 'en' ? 'Close authentication dialog' : 'ಲಾಗಿನ್ ಸಂವಾದ ಮುಚ್ಚಿ'}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="p-5 sm:p-6 space-y-4 sm:space-y-5">
          {registeredNotice ? (
            <div className="space-y-4">
              <div className="rounded-xl border border-cyan-200 bg-cyan-50/70 p-4 flex items-start gap-3">
                <CheckCircle2 className="h-5 w-5 shrink-0 text-[#0891B2] mt-0.5" aria-hidden="true" />
                <div className="space-y-1.5 text-xs sm:text-sm text-[#0B1E3D]">
                  <p className="font-bold">
                    {lang === 'en' ? 'Verification Email Dispatched' : 'ದೃಢೀಕರಣ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ'}
                  </p>
                  <p className="leading-relaxed text-slate-700">{registeredNotice}</p>
                </div>
              </div>
              <button
                type="button"
                onClick={handleContinueToDashboard}
                className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0B1E3D] to-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
              >
                {lang === 'en' ? 'Continue to My Dashboard' : 'ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ'}
              </button>
            </div>
          ) : (
            <>
              {/* Mode Tabs */}
              {mode !== 'forgot' && (
                <div className="grid grid-cols-2 gap-1 rounded-lg bg-slate-100 p-1" role="tablist">
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'login'}
                    onClick={() => {
                      setMode('login');
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className={`min-h-[40px] rounded-md py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                      mode === 'login' ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {lang === 'en' ? 'Login' : 'ಲಾಗಿನ್'}
                  </button>
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mode === 'register'}
                    onClick={() => {
                      setMode('register');
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className={`min-h-[40px] rounded-md py-2 text-xs sm:text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                      mode === 'register' ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600'
                    }`}
                  >
                    {lang === 'en' ? 'Register' : 'ನೋಂದಣಿ'}
                  </button>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-3.5">
                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}
                    </label>
                    <div className="relative">
                      <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                      <input
                        id="auth-name"
                        type="text"
                        required
                        minLength={2}
                        maxLength={80}
                        autoComplete="name"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder={lang === 'en' ? 'e.g., Arjun Gowda' : 'ಉದಾ: ಅರ್ಜುನ್ ಗೌಡ'}
                        className="h-11 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 mb-1">
                    {lang === 'en' ? 'Email Address' : 'ಇಮೇಲ್ ವಿಳಾಸ'}
                  </label>
                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                    <input
                      id="auth-email"
                      type="email"
                      required
                      maxLength={120}
                      autoComplete="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="h-11 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                    />
                  </div>
                </div>

                {mode !== 'forgot' && (
                  <div>
                    <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'en' ? 'Password' : 'ಪಾಸ್‌ವರ್ಡ್'}
                    </label>
                    <div className="relative">
                      <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                      <input
                        id="auth-password"
                        type={showPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        maxLength={128}
                        autoComplete={mode === 'register' ? 'new-password' : 'current-password'}
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="••••••••"
                        className="h-11 w-full rounded-lg border border-slate-200 pl-9 pr-11 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((prev) => !prev)}
                        aria-label={
                          showPassword
                            ? lang === 'en'
                              ? 'Hide password'
                              : 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ'
                            : lang === 'en'
                            ? 'Show password'
                            : 'ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ'
                        }
                        className="absolute right-1 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                      </button>
                    </div>
                    {mode === 'register' && password.length > 0 && (
                      <p className="mt-1 text-[11px] text-slate-600">
                        {passwordHasMinLen
                          ? passwordHasLetterAndNumber
                            ? lang === 'en'
                              ? 'Password strength: Good'
                              : 'ಪಾಸ್‌ವರ್ಡ್ ಬಲ: ಉತ್ತಮ'
                            : lang === 'en'
                            ? 'Tip: Mix letters and numbers for stronger security.'
                            : 'ಸಲಹೆ: ಉತ್ತಮ ಸುರಕ್ಷತೆಗಾಗಿ ಅಕ್ಷರ ಮತ್ತು ಅಂಕಿಗಳನ್ನು ಸೇರಿಸಿ.'
                          : lang === 'en'
                          ? 'Use at least 6 characters.'
                          : 'ಕನಿಷ್ಠ 6 ಅಕ್ಷರಗಳನ್ನು ಬಳಸಿ.'}
                      </p>
                    )}
                  </div>
                )}

                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-confirm" className="block text-xs font-semibold text-slate-700 mb-1">
                      {lang === 'en' ? 'Confirm Password' : 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ'}
                    </label>
                    <div className="relative">
                      <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
                      <input
                        id="auth-confirm"
                        type={showConfirmPassword ? 'text' : 'password'}
                        required
                        minLength={6}
                        maxLength={128}
                        autoComplete="new-password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        placeholder="••••••••"
                        className="h-11 w-full rounded-lg border border-slate-200 pl-9 pr-11 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                      />
                      <button
                        type="button"
                        onClick={() => setShowConfirmPassword((prev) => !prev)}
                        aria-label={
                          showConfirmPassword
                            ? lang === 'en'
                              ? 'Hide confirm password'
                              : 'ದೃಢೀಕರಣ ಪಾಸ್‌ವರ್ಡ್ ಮರೆಮಾಡಿ'
                            : lang === 'en'
                            ? 'Show confirm password'
                            : 'ದೃಢೀಕರಣ ಪಾಸ್‌ವರ್ಡ್ ತೋರಿಸಿ'
                        }
                        className="absolute right-1 top-1/2 -translate-y-1/2 flex h-9 w-9 items-center justify-center rounded-md text-slate-500 hover:bg-slate-100 hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                      >
                        {showConfirmPassword ? <EyeOff className="h-4 w-4" aria-hidden="true" /> : <Eye className="h-4 w-4" aria-hidden="true" />}
                      </button>
                    </div>
                  </div>
                )}

                {mode !== 'forgot' && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs pt-0.5">
                    <label className="inline-flex min-h-[40px] items-center gap-2 text-slate-600 cursor-pointer">
                      <input
                        type="checkbox"
                        checked={rememberMe}
                        onChange={(e) => setRememberMe(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-[#0891B2] focus:ring-[#0891B2]"
                      />
                      <span>{lang === 'en' ? 'Remember login session' : 'ಲಾಗಿನ್ ಸೆಷನ್ ನೆನಪಿಡಿ'}</span>
                    </label>

                    {mode === 'login' && (
                      <button
                        type="button"
                        onClick={() => {
                          setMode('forgot');
                          setError(null);
                          setInfoMessage(null);
                        }}
                        className="min-h-[40px] px-1 font-semibold text-[#0891B2] hover:underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                      >
                        {lang === 'en' ? 'Forgot Password?' : 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?'}
                      </button>
                    )}
                  </div>
                )}

                {error && (
                  <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                    <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
                    <span>{error}</span>
                  </div>
                )}

                {showSetupGuide && (
                  <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-3 text-xs text-[#0B1E3D] space-y-1">
                    <p className="font-semibold">
                      {lang === 'en' ? 'Firebase Console Setup Required for Email/Password:' : 'ಇಮೇಲ್/ಪಾಸ್‌ವರ್ಡ್ ಸಕ್ರಿಯಗೊಳಿಸುವ ವಿಧಾನ:'}
                    </p>
                    <p className="text-slate-700 leading-relaxed">
                      {lang === 'en'
                        ? `Open Firebase Console for project "${projectId}" → Authentication → Sign-in method → Enable "Email/Password". You can also continue browsing anytime in Guest Mode.`
                        : `Firebase Console ನಲ್ಲಿ "${projectId}" ಪ್ರಾಜೆಕ್ಟ್ → Authentication → Sign-in method → "Email/Password" ಸಕ್ರಿಯಗೊಳಿಸಿ. ನೀವು ಅತಿಥಿಯಾಗಿಯೂ ಮುಂದುವರಿಯಬಹುದು.`}
                    </p>
                  </div>
                )}

                {infoMessage && (
                  <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-3 text-xs text-[#0B1E3D] flex items-start gap-2">
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0891B2] mt-0.5" aria-hidden="true" />
                    <span>{infoMessage}</span>
                  </div>
                )}

                {mode === 'register' && (
                  <p className="text-[11px] leading-relaxed text-slate-600">
                    {lang === 'en'
                      ? 'Creating an optional account stores only your name, email, Citizen ID, saved services, and recent history in Firebase. '
                      : 'ಐಚ್ಛಿಕ ಖಾತೆ ರಚಿಸುವುದರಿಂದ ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್, ನಾಗರಿಕ ID, ಉಳಿಸಿದ ಸೇವೆಗಳು ಮತ್ತು ಇತ್ತೀಚಿನ ಇತಿಹಾಸ ಮಾತ್ರ Firebase ನಲ್ಲಿ ಉಳಿಯುತ್ತದೆ. '}
                    {onOpenLegal && (
                      <>
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            onOpenLegal('privacy');
                          }}
                          className="font-semibold text-[#0891B2] hover:underline"
                        >
                          {lang === 'en' ? 'Privacy Policy' : 'ಗೌಪ್ಯತಾ ನೀತಿ'}
                        </button>
                        {' · '}
                        <button
                          type="button"
                          onClick={() => {
                            handleClose();
                            onOpenLegal('terms');
                          }}
                          className="font-semibold text-[#0891B2] hover:underline"
                        >
                          {lang === 'en' ? 'Terms' : 'ನಿಯಮಗಳು'}
                        </button>
                      </>
                    )}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="flex min-h-[44px] w-full items-center justify-center rounded-xl bg-gradient-to-r from-[#0B1E3D] to-[#1D4ED8] px-4 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] disabled:opacity-60"
                >
                  {loading
                    ? lang === 'en'
                      ? 'Please wait...'
                      : 'ದಯವಿಟ್ಟು ನಿರೀಕ್ಷಿಸಿ...'
                    : mode === 'login'
                    ? lang === 'en'
                      ? 'Login to ARJIMITRA'
                      : 'ಅರ್ಜಿಮಿತ್ರಕ್ಕೆ ಲಾಗಿನ್ ಮಾಡಿ'
                    : mode === 'register'
                    ? lang === 'en'
                      ? 'Create Citizen Account'
                      : 'ಖಾತೆ ರಚಿಸಿ'
                    : lang === 'en'
                    ? 'Send Password Reset Link'
                    : 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಿ'}
                </button>

                {mode === 'forgot' && (
                  <button
                    type="button"
                    onClick={() => {
                      setMode('login');
                      setError(null);
                      setInfoMessage(null);
                    }}
                    className="min-h-[40px] w-full text-center text-xs font-semibold text-[#0891B2] hover:underline py-2"
                  >
                    {lang === 'en' ? 'Back to Login' : 'ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ'}
                  </button>
                )}
              </form>

              <div className="border-t border-slate-100 pt-3 flex flex-col gap-2 text-center">
                <button
                  type="button"
                  onClick={handleGuest}
                  className="min-h-[44px] w-full rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                >
                  {lang === 'en' ? 'Continue as Guest (No Account Required)' : 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ (ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ)'}
                </button>
                <p className="text-[11px] text-slate-500">
                  {lang === 'en'
                    ? 'We never ask for Aadhaar, PAN, OTPs, bank details, or document uploads.'
                    : 'ನಾವು ಆಧಾರ್, ಪ್ಯಾನ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ.'}
                </p>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
