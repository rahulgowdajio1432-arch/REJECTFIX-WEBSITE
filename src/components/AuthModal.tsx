import { AlertCircle, CheckCircle2, KeyRound, Lock, Mail, User, X } from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Language } from '../types';
import { BrandLogo } from './BrandLogo';

interface AuthModalProps {
  isOpen: boolean;
  initialMode?: 'login' | 'register' | 'forgot';
  lang: Language;
  onClose: () => void;
  onSuccess?: () => void;
}

export function AuthModal({
  isOpen,
  initialMode = 'login',
  lang,
  onClose,
  onSuccess,
}: AuthModalProps) {
  const {
    loginWithEmail,
    registerWithEmail,
    loginWithGoogle,
    sendPasswordReset,
    enterGuestMode,
    projectId,
  } = useAuth();

  const [mode, setMode] = useState<'login' | 'register' | 'forgot'>(initialMode);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [infoMessage, setInfoMessage] = useState<string | null>(null);
  const [showSetupGuide, setShowSetupGuide] = useState(false);

  useEffect(() => {
    if (isOpen) {
      setMode(initialMode);
      setError(null);
      setInfoMessage(null);
      setShowSetupGuide(false);
    }
  }, [isOpen, initialMode]);

  if (!isOpen) return null;

  const handleClose = () => {
    setError(null);
    setInfoMessage(null);
    setShowSetupGuide(false);
    onClose();
  };

  const handleGuest = () => {
    enterGuestMode();
    handleClose();
  };

  const handleGoogle = async () => {
    setError(null);
    setInfoMessage(null);
    setLoading(true);
    const res = await loginWithGoogle(lang, rememberMe);
    setLoading(false);
    if (res.ok) {
      onSuccess?.();
      handleClose();
    } else if (res.error) {
      setError(res.error);
    }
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
        setError(lang === 'en' ? 'Please enter your full name.' : 'ದಯವಿಟ್ಟು ನಿಮ್ಮ ಪೂರ್ಣ ಹೆಸರನ್ನು ನಮೂದಿಸಿ.');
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
        onSuccess?.();
        handleClose();
      } else {
        setError(res.error ?? 'Registration failed.');
        if (res.needsEmailProviderSetup) setShowSetupGuide(true);
      }
      return;
    }

    // Login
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

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0B1E3D]/70 backdrop-blur-sm overflow-y-auto"
      role="dialog"
      aria-modal="true"
      aria-label="Citizen Account Authentication"
    >
      <div className="relative w-full max-w-md rounded-2xl border border-slate-200 bg-white shadow-2xl overflow-hidden my-8">
        {/* Top Navy Header Strip */}
        <div className="bg-gradient-to-r from-[#0B1E3D] via-[#133163] to-[#0E4A7B] px-6 py-5 text-white flex items-center justify-between">
          <div>
            <BrandLogo darkText={false} />
            <p className="mt-1 text-xs text-cyan-200">
              {lang === 'en'
                ? 'Citizen Guidance Account · Free & Optional'
                : 'ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ಖಾತೆ · ಉಚಿತ ಮತ್ತು ಐಚ್ಛಿಕ'}
            </p>
          </div>
          <button
            type="button"
            onClick={handleClose}
            aria-label="Close authentication modal"
            className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-200 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="p-6 space-y-5">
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
                className={`rounded-md py-2 text-xs font-semibold transition-colors ${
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
                className={`rounded-md py-2 text-xs font-semibold transition-colors ${
                  mode === 'register' ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600'
                }`}
              >
                {lang === 'en' ? 'Register' : 'ನೋಂದಣಿ'}
              </button>
            </div>
          )}

          {/* One-click Google Sign-In */}
          <button
            type="button"
            disabled={loading}
            onClick={handleGoogle}
            className="flex min-h-[44px] w-full items-center justify-center gap-2.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0B1E3D] transition-colors hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] disabled:opacity-60"
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" aria-hidden="true">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
              />
            </svg>
            <span>{lang === 'en' ? 'Continue with Google' : 'Google ಮೂಲಕ ಮುಂದುವರಿಯಿರಿ'}</span>
          </button>

          <div className="relative flex items-center py-0.5">
            <div className="flex-grow border-t border-slate-200" />
            <span className="mx-3 shrink text-xs text-slate-400">
              {lang === 'en' ? 'or use email' : 'ಅಥವಾ ಇಮೇಲ್ ಬಳಸಿ'}
            </span>
            <div className="flex-grow border-t border-slate-200" />
          </div>

          <form onSubmit={handleSubmit} className="space-y-3.5">
            {mode === 'register' && (
              <div>
                <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}
                </label>
                <div className="relative">
                  <User className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="auth-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder={lang === 'en' ? 'e.g., Arjun Gowda' : 'ಉದಾ: ಅರ್ಜುನ್ ಗೌಡ'}
                    className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                  />
                </div>
              </div>
            )}

            <div>
              <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-700 mb-1">
                {lang === 'en' ? 'Email Address' : 'ಇಮೇಲ್ ವಿಳಾಸ'}
              </label>
              <div className="relative">
                <Mail className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  id="auth-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@example.com"
                  className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                />
              </div>
            </div>

            {mode !== 'forgot' && (
              <div>
                <label htmlFor="auth-password" className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Password' : 'ಪಾಸ್‌ವರ್ಡ್'}
                </label>
                <div className="relative">
                  <Lock className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="auth-password"
                    type="password"
                    required
                    minLength={6}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                  />
                </div>
              </div>
            )}

            {mode === 'register' && (
              <div>
                <label htmlFor="auth-confirm" className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Confirm Password' : 'ಪಾಸ್‌ವರ್ಡ್ ದೃಢೀಕರಿಸಿ'}
                </label>
                <div className="relative">
                  <KeyRound className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                  <input
                    id="auth-confirm"
                    type="password"
                    required
                    minLength={6}
                    value={confirmPassword}
                    onChange={(e) => setConfirmPassword(e.target.value)}
                    placeholder="••••••••"
                    className="h-10 w-full rounded-lg border border-slate-200 pl-9 pr-3 text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                  />
                </div>
              </div>
            )}

            {mode !== 'forgot' && (
              <div className="flex items-center justify-between text-xs pt-0.5">
                <label className="inline-flex items-center gap-2 text-slate-600 cursor-pointer">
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
                    className="font-semibold text-[#0891B2] hover:underline"
                  >
                    {lang === 'en' ? 'Forgot Password?' : 'ಪಾಸ್‌ವರ್ಡ್ ಮರೆತಿರಾ?'}
                  </button>
                )}
              </div>
            )}

            {error && (
              <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" />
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
                    ? `Open Firebase Console for project "${projectId}" → Authentication → Sign-in method → Enable "Email/Password". Google Sign-In works immediately without extra steps.`
                    : `Firebase Console ನಲ್ಲಿ "${projectId}" ಪ್ರಾಜೆಕ್ಟ್ → Authentication → Sign-in method → "Email/Password" ಸಕ್ರಿಯಗೊಳಿಸಿ. Google ಲಾಗಿನ್ ಈಗಲೇ ಕಾರ್ಯನಿರ್ವಹಿಸುತ್ತದೆ.`}
                </p>
              </div>
            )}

            {infoMessage && (
              <div className="rounded-lg border border-cyan-200 bg-cyan-50 p-3 text-xs text-[#0B1E3D] flex items-start gap-2">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#0891B2] mt-0.5" />
                <span>{infoMessage}</span>
              </div>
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
                  ? 'Login to REJECTFIX'
                  : 'ಲಾಗಿನ್ ಮಾಡಿ'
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
                className="w-full text-center text-xs font-semibold text-[#0891B2] hover:underline py-1"
              >
                {lang === 'en' ? 'Back to Login' : 'ಲಾಗಿನ್‌ಗೆ ಹಿಂತಿರುಗಿ'}
              </button>
            )}
          </form>

          <div className="border-t border-slate-100 pt-3 flex flex-col gap-2 text-center">
            <button
              type="button"
              onClick={handleGuest}
              className="w-full rounded-lg border border-slate-200 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              {lang === 'en' ? 'Continue as Guest (No Account Required)' : 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ (ಖಾತೆ ಅಗತ್ಯವಿಲ್ಲ)'}
            </button>
            <p className="text-[11px] text-slate-500">
              {lang === 'en'
                ? 'We never ask for Aadhaar, PAN, OTPs, bank details, or document uploads.'
                : 'ನಾವು ಆಧಾರ್, ಪ್ಯಾನ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಕೇಳುವುದಿಲ್ಲ.'}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
