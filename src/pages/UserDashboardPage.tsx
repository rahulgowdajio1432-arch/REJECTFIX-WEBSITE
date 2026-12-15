import {
  AlertCircle,
  AlertTriangle,
  Bookmark,
  Check,
  Clock,
  Copy,
  KeyRound,
  LogOut,
  MailCheck,
  RefreshCw,
  Settings,
  ShieldCheck,
  Sparkles,
  Trash2,
  User as UserIcon,
  X,
} from 'lucide-react';
import { FormEvent, useEffect, useState } from 'react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { useAuth } from '../context/AuthContext';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import { EXAMS_DATA } from '../data/exams';
import { REJECTION_GUIDES } from '../data/rejections';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { GOVT_SERVICES } from '../data/services';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';
import { clearLocalCitizenChecklists } from '../utils/security';

interface UserDashboardPageProps {
  lang: Language;
  onNavigate: (page: PageId, targetId?: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  onReplayWelcome?: () => void;
}

export function UserDashboardPage({
  lang,
  onNavigate,
  onOpenAuth,
  onReplayWelcome,
}: UserDashboardPageProps) {
  const {
    user,
    profile,
    syncNotice,
    syncErrorMessage,
    syncErrorCode,
    clearSyncError,
    logout,
    deleteCitizenAccount,
    toggleSavedService,
    updateProfileSettings,
    resendVerificationEmail,
    refreshAuthUser,
    sendPasswordReset,
  } = useAuth();

  const [copied, setCopied] = useState(false);
  const [nameInput, setNameInput] = useState(profile?.fullName ?? '');
  const [districtInput, setDistrictInput] = useState(profile?.preferredDistrict ?? '');
  const [langInput, setLangInput] = useState<Language>(profile?.preferredLang ?? lang);
  const [settingsSaving, setSettingsSaving] = useState(false);
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [settingsError, setSettingsError] = useState<string | null>(null);
  const [verifyMsg, setVerifyMsg] = useState<string | null>(null);
  const [verifyBusy, setVerifyBusy] = useState(false);
  const [localClearedMsg, setLocalClearedMsg] = useState<string | null>(null);

  // Account Deletion Dialog State
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [deleteConfirmText, setDeleteConfirmText] = useState('');
  const [deleteLoading, setDeleteLoading] = useState(false);
  const [deleteError, setDeleteError] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setNameInput(profile.fullName);
      setDistrictInput(profile.preferredDistrict);
      setLangInput(profile.preferredLang);
    }
  }, [profile]);

  useEffect(() => {
    if (!deleteDialogOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && !deleteLoading) {
        setDeleteDialogOpen(false);
        setDeleteError(null);
        setDeletePassword('');
        setDeleteConfirmText('');
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [deleteDialogOpen, deleteLoading]);

  const handleClearLocalChecklists = () => {
    const count = clearLocalCitizenChecklists();
    setLocalClearedMsg(
      count > 0
        ? lang === 'en'
          ? `Cleared ${count} locally saved checklist(s) from this browser.`
          : `ಈ ಬ್ರೌಸರ್‌ನಿಂದ ${count} ಸ್ಥಳೀಯ ದಾಖಲೆ ಪಟ್ಟಿಗಳನ್ನು ಅಳಿಸಲಾಗಿದೆ.`
        : lang === 'en'
        ? 'No saved local checklists found on this browser.'
        : 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಿದ ಸ್ಥಳೀಯ ಪಟ್ಟಿಗಳು ಕಂಡುಬಂದಿಲ್ಲ.'
    );
    window.setTimeout(() => setLocalClearedMsg(null), 4000);
  };

  if (!user || !profile) {
    return (
      <div className="space-y-6">
        <DisclaimerBanner lang={lang} />
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 text-center space-y-4">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-[#0891B2]">
            <UserIcon className="h-7 w-7" aria-hidden="true" />
          </span>
          <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
            {lang === 'en' ? 'Citizen Account Dashboard' : 'ನಾಗರಿಕ ಖಾತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್'}
          </h1>
          <p className="mx-auto max-w-lg text-sm text-slate-600">
            {lang === 'en'
              ? 'Sign in or register for an optional free ARJIMITRA Citizen ID to save services, view your recent guidance history, and sync your language and Karnataka district preferences.'
              : 'ಸೇವೆಗಳನ್ನು ಉಳಿಸಲು, ಇತ್ತೀಚಿನ ಮಾರ್ಗದರ್ಶನ ಇತಿಹಾಸ ನೋಡಲು ಮತ್ತು ನಿಮ್ಮ ಜಿಲ್ಲೆ ಹಾಗೂ ಭಾಷಾ ಆದ್ಯತೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲು ಐಚ್ಛಿಕ ಉಚಿತ ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ನಾಗರಿಕ ID ಗಾಗಿ ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಣಿ ಮಾಡಿ.'}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[#0B1E3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16325C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              {t(UI_TEXT.actions.loginRegister, lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[44px] w-full sm:w-auto rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              {lang === 'en' ? 'Continue as Guest' : 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ'}
            </button>
            {onReplayWelcome && (
              <button
                type="button"
                onClick={onReplayWelcome}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#0891B2] hover:bg-cyan-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'View Welcome Screen' : 'ಸ್ವಾಗತ ಪರದೆ ನೋಡಿ'}</span>
              </button>
            )}
          </div>

          <div className="pt-4 border-t border-slate-100 flex flex-col items-center gap-2">
            <button
              type="button"
              onClick={handleClearLocalChecklists}
              className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              <Trash2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>
                {lang === 'en' ? 'Clear Local Checklists' : 'ಸ್ಥಳೀಯ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳನ್ನು ಅಳಿಸಿ'}
              </span>
            </button>
            {localClearedMsg && (
              <p role="status" className="text-xs font-medium text-[#0891B2]">
                {localClearedMsg}
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  const handleCopyId = async () => {
    try {
      await navigator.clipboard.writeText(profile.citizenCode);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    setSettingsError(null);
    setSettingsSaved(false);
    setSettingsSaving(true);
    const res = await updateProfileSettings({
      fullName: nameInput,
      preferredDistrict: districtInput,
      preferredLang: langInput,
    });
    setSettingsSaving(false);
    if (res.ok) {
      setSettingsSaved(true);
      window.setTimeout(() => setSettingsSaved(false), 2500);
    } else {
      setSettingsError(res.error ?? 'Failed to save preferences.');
    }
  };

  const handleResendVerification = async () => {
    setVerifyBusy(true);
    const res = await resendVerificationEmail();
    setVerifyBusy(false);
    setVerifyMsg(
      res.ok
        ? lang === 'en'
          ? 'Verification email sent. Open the link in your inbox, then click Refresh Status.'
          : 'ದೃಢೀಕರಣ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ. ಇಮೇಲ್‌ನಲ್ಲಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ನಂತರ Refresh ಒತ್ತಿ.'
        : res.error ?? 'Could not send verification email.'
    );
  };

  const handleRefreshStatus = async () => {
    setVerifyBusy(true);
    const res = await refreshAuthUser();
    setVerifyBusy(false);
    if (!res.ok) {
      setVerifyMsg(res.error ?? 'Could not refresh status.');
    } else if (res.needsVerification) {
      setVerifyMsg(
        lang === 'en'
          ? 'Email is still unverified. Click the link in your inbox and refresh again.'
          : 'ಇಮೇಲ್ ಇನ್ನೂ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟಿಲ್ಲ. ಇನ್‌ಬಾಕ್ಸ್ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ಮತ್ತೆ ಪರಿಶೀಲಿಸಿ.'
      );
    } else {
      setVerifyMsg(
        lang === 'en'
          ? 'Email verified! Cloud Sync is now active.'
          : 'ಇಮೇಲ್ ದೃಢೀಕರಿಸಲ್ಪಟ್ಟಿದೆ! ಕ್ಲೌಡ್ ಸಿಂಕ್ ಸಕ್ರಿಯವಾಗಿದೆ.'
      );
    }
  };

  const handlePasswordReset = async () => {
    if (!profile.email) return;
    const res = await sendPasswordReset(profile.email);
    setVerifyMsg(
      res.ok
        ? lang === 'en'
          ? `Password reset email sent to ${profile.email}.`
          : `${profile.email} ಗೆ ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಲಿಂಕ್ ಕಳುಹಿಸಲಾಗಿದೆ.`
        : res.error ?? 'Could not send reset email.'
    );
  };

  const handleDeleteAccountSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setDeleteError(null);
    if (deleteConfirmText.trim().toUpperCase() !== 'DELETE') {
      setDeleteError(
        lang === 'en'
          ? 'Type DELETE in the confirmation box to proceed.'
          : 'ಮುಂದುವರಿಯಲು ದೃಢೀಕರಣ ಬಾಕ್ಸ್‌ನಲ್ಲಿ DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ.'
      );
      return;
    }

    setDeleteLoading(true);
    const res = await deleteCitizenAccount(deletePassword);
    setDeleteLoading(false);

    if (res.ok) {
      clearLocalCitizenChecklists();
      setDeleteDialogOpen(false);
      setDeletePassword('');
      setDeleteConfirmText('');
      onNavigate('home');
      return;
    }

    setDeleteError(
      res.error ??
        (lang === 'en'
          ? 'Account deletion failed. Please verify your password and try again.'
          : 'ಖಾತೆ ಅಳಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ. ನಿಮ್ಮ ಪಾಸ್‌ವರ್ಡ್ ಪರಿಶೀಲಿಸಿ ಮತ್ತೆ ಪ್ರಯತ್ನಿಸಿ.')
    );
  };

  const savedServicesList = GOVT_SERVICES.filter((s) =>
    profile.savedServiceIds.includes(s.id)
  );

  const resolveRecentItem = (key: string) => {
    const [type, id] = key.split(':');
    if (type === 'service') {
      const item = GOVT_SERVICES.find((s) => s.id === id);
      if (item) return { page: 'services' as PageId, id, title: item.name, typeLabel: UI_TEXT.nav.services };
    }
    if (type === 'scholarship') {
      const item = SCHOLARSHIPS_DATA.find((s) => s.id === id);
      if (item) return { page: 'scholarships' as PageId, id, title: item.name, typeLabel: UI_TEXT.nav.scholarships };
    }
    if (type === 'exam') {
      const item = EXAMS_DATA.find((s) => s.id === id);
      if (item) return { page: 'exams' as PageId, id, title: item.name, typeLabel: UI_TEXT.nav.exams };
    }
    if (type === 'rejection') {
      const item = REJECTION_GUIDES.find((r) => r.id === id);
      if (item) return { page: 'rejections' as PageId, id, title: item.remarkTitle, typeLabel: UI_TEXT.nav.rejections };
    }
    return null;
  };

  const recentItems = profile.recentItemKeys
    .map(resolveRecentItem)
    .filter((x): x is NonNullable<typeof x> => x !== null);

  return (
    <div className="space-y-6">
      <DisclaimerBanner lang={lang} compact />

      {/* Recoverable Cloud Sync Error Banner */}
      {syncNotice === 'sync-error' && syncErrorMessage && (
        <div
          role="alert"
          className="rounded-xl border border-red-200 bg-red-50 p-4 flex items-start justify-between gap-3"
        >
          <div className="flex items-start gap-2.5 text-xs sm:text-sm text-red-900">
            <AlertCircle className="h-5 w-5 text-red-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1">
              <span>{syncErrorMessage}</span>
              {import.meta.env.DEV && syncErrorCode && (
                <p className="font-mono text-[11px] text-red-700">
                  DEV diagnostic: {syncErrorCode}
                </p>
              )}
            </div>
          </div>
          <button
            type="button"
            onClick={clearSyncError}
            aria-label={lang === 'en' ? 'Dismiss sync notice' : 'ಸಿಂಕ್ ಸೂಚನೆ ಮುಚ್ಚಿ'}
            className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-red-700 hover:bg-red-100"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Email Verification Notice if unverified */}
      {syncNotice === 'unverified' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" aria-hidden="true" />
            <div className="space-y-1 text-xs text-slate-800">
              <p className="font-semibold">
                {lang === 'en'
                  ? 'Verify your email address to enable Cloud Sync for saved services'
                  : 'ಸೇವೆಗಳನ್ನು ಕ್ಲೌಡ್‌ನಲ್ಲಿ ಉಳಿಸಲು ನಿಮ್ಮ ಇಮೇಲ್ ವಿಳಾಸವನ್ನು ದೃಢೀಕರಿಸಿ'}
              </p>
              <p className="text-slate-600">
                {lang === 'en'
                  ? 'Click the verification link sent to your email inbox, then click Refresh Status.'
                  : 'ನಿಮ್ಮ ಇಮೇಲ್ ಇನ್‌ಬಾಕ್ಸ್‌ಗೆ ಬಂದಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ನಂತರ Refresh ಒತ್ತಿ.'}
              </p>
              {verifyMsg && <p className="font-medium text-[#0B1E3D]">{verifyMsg}</p>}
            </div>
          </div>
          <div className="flex flex-wrap gap-2 shrink-0">
            <button
              type="button"
              disabled={verifyBusy}
              onClick={() => void handleResendVerification()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] hover:bg-amber-100/50 disabled:opacity-60"
            >
              <MailCheck className="h-3.5 w-3.5" aria-hidden="true" />
              <span>{lang === 'en' ? 'Resend Email' : 'ಮರು ಕಳುಹಿಸಿ'}</span>
            </button>
            <button
              type="button"
              disabled={verifyBusy}
              onClick={() => void handleRefreshStatus()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#0B1E3D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16325C] disabled:opacity-60"
            >
              <RefreshCw className={`h-3.5 w-3.5 ${verifyBusy ? 'animate-spin' : ''}`} aria-hidden="true" />
              <span>{lang === 'en' ? 'Refresh Status' : 'ಸ್ಥಿತಿ ನವೀಕರಿಸಿ'}</span>
            </button>
          </div>
        </div>
      )}

      {/* Profile Header Card */}
      <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0B1E3D] via-[#122D5B] to-[#0E4A7B] p-4 sm:p-8 text-white">
        <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div className="flex items-center gap-3 sm:gap-4 min-w-0">
            <div className="flex h-12 w-12 sm:h-14 sm:w-14 shrink-0 items-center justify-center rounded-2xl bg-cyan-400/20 border border-cyan-300/30 font-display text-lg sm:text-xl font-bold text-cyan-200">
              {profile.fullName.charAt(0).toUpperCase()}
            </div>
            <div className="space-y-1 min-w-0">
              <p className="text-xs text-cyan-200">
                {lang === 'en' ? 'Welcome back,' : 'ಸ್ವಾಗತ,'}
              </p>
              <h1 className="font-display text-xl sm:text-2xl font-bold text-white truncate">
                {profile.fullName}
              </h1>
              <p className="text-xs text-slate-300 break-all">
                {profile.email} ·{' '}
                <span className={user.emailVerified ? 'text-cyan-300 font-semibold' : 'text-amber-300 font-semibold'}>
                  {user.emailVerified
                    ? lang === 'en'
                      ? 'Email Verified'
                      : 'ಇಮೇಲ್ ದೃಢೀಕೃತ'
                    : lang === 'en'
                    ? 'Pending Verification'
                    : 'ದೃಢೀಕರಣ ಬಾಕಿ'}
                </span>
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3">
            <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-2.5 w-full sm:w-auto">
              <p className="text-[11px] text-cyan-200">
                {lang === 'en' ? 'Unique User ID' : 'ವಿಶಿಷ್ಟ ಬಳಕೆದಾರ ID'}
              </p>
              <div className="mt-0.5 flex items-center justify-between sm:justify-start gap-2">
                <span className="font-mono text-sm font-semibold text-white tabular-nums">
                  {profile.citizenCode}
                </span>
                <button
                  type="button"
                  onClick={handleCopyId}
                  aria-label="Copy Unique User ID"
                  className="flex h-9 w-9 items-center justify-center rounded text-cyan-200 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
                >
                  {copied ? <Check className="h-4 w-4" aria-hidden="true" /> : <Copy className="h-4 w-4" aria-hidden="true" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-300"
            >
              <LogOut className="h-4 w-4" aria-hidden="true" />
              <span>{t(UI_TEXT.actions.logout, lang)}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Saved Services & Recently Viewed Guides */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Bookmark className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {lang === 'en' ? 'Saved Services' : 'ಉಳಿಸಿದ ಸೇವೆಗಳು'}
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums">
              {savedServicesList.length}
            </span>
          </div>

          {savedServicesList.length === 0 ? (
            <div className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600 space-y-2">
              <p>
                {lang === 'en'
                  ? 'No services saved yet. Open any Government Service and click "Save Service" to pin it here.'
                  : 'ಇನ್ನೂ ಯಾವುದೇ ಸೇವೆಯನ್ನು ಉಳಿಸಲಾಗಿಲ್ಲ. ಯಾವುದೇ ಸರ್ಕಾರಿ ಸೇವೆಯನ್ನು ತೆರೆದು "ಸೇವೆ ಉಳಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿ.'}
              </p>
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="text-xs font-semibold text-[#0891B2] hover:underline"
              >
                {t(UI_TEXT.nav.services, lang)} →
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-slate-100">
              {savedServicesList.map((srv) => (
                <li key={srv.id} className="py-3 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => onNavigate('services', srv.id)}
                    className="flex-1 min-w-0 min-h-[44px] text-left group"
                  >
                    <p className="text-sm font-semibold text-[#0B1E3D] group-hover:text-[#0891B2] truncate">
                      {t(srv.name, lang)}
                    </p>
                    <p className="text-xs text-slate-500 truncate">{t(srv.department, lang)}</p>
                  </button>
                  <button
                    type="button"
                    onClick={() => void toggleSavedService(srv.id)}
                    className="inline-flex min-h-[40px] items-center rounded-lg px-2.5 text-xs font-medium text-slate-500 hover:bg-red-50 hover:text-red-600 shrink-0"
                  >
                    {lang === 'en' ? 'Remove' : 'ತೆಗೆಯಿರಿ'}
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="lg:col-span-6 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2 min-w-0">
              <Clock className="h-5 w-5 shrink-0 text-[#0891B2]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {lang === 'en' ? 'Recently Viewed Services & Guides' : 'ಇತ್ತೀಚೆಗೆ ನೋಡಿದ ಸೇವೆಗಳು ಮತ್ತು ಮಾರ್ಗದರ್ಶಿಗಳು'}
              </h2>
            </div>
            <span className="font-mono text-xs text-slate-500 tabular-nums shrink-0">
              {recentItems.length}
            </span>
          </div>

          {recentItems.length === 0 ? (
            <p className="rounded-lg bg-slate-50 p-4 text-sm text-slate-600">
              {lang === 'en'
                ? 'Guides and services you open will automatically appear here for quick access.'
                : 'ನೀವು ತೆರೆಯುವ ಸೇವೆಗಳು ಮತ್ತು ತಿರಸ್ಕಾರ ಮಾರ್ಗದರ್ಶಿಗಳು ತ್ವರಿತ ಪ್ರವೇಶಕ್ಕಾಗಿ ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.'}
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {recentItems.map((item) => (
                <li key={`${item.page}-${item.id}`} className="py-2">
                  <button
                    type="button"
                    onClick={() => onNavigate(item.page, item.id)}
                    className="flex min-h-[44px] w-full items-center justify-between gap-3 text-left group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-[#0B1E3D] group-hover:text-[#0891B2] truncate">
                        {t(item.title, lang)}
                      </p>
                      <p className="text-xs text-slate-500">{t(item.typeLabel, lang)}</p>
                    </div>
                    <span className="text-xs font-semibold text-[#0891B2] shrink-0">
                      {lang === 'en' ? 'Open' : 'ತೆರೆಯಿರಿ'}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Account Settings + Privacy Assurance & Data Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Settings className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
              {lang === 'en' ? 'Account & Preference Settings' : 'ಖಾತೆ ಮತ್ತು ಆದ್ಯತಾ ಸೆಟ್ಟಿಂಗ್‌ಗಳು'}
            </h2>
          </div>

          <form onSubmit={handleSaveSettings} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="dash-name" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'en' ? 'Full Name' : 'ಪೂರ್ಣ ಹೆಸರು'}
                </label>
                <input
                  id="dash-name"
                  type="text"
                  required
                  minLength={2}
                  maxLength={80}
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="h-11 w-full rounded-lg border border-slate-200 px-3 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                />
              </div>

              <div>
                <label htmlFor="dash-lang" className="block text-xs font-semibold text-slate-700 mb-1.5">
                  {lang === 'en' ? 'Language Preference' : 'ಭಾಷೆಯ ಆಯ್ಕೆ'}
                </label>
                <select
                  id="dash-lang"
                  value={langInput}
                  onChange={(e) => setLangInput(e.target.value as Language)}
                  className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
                >
                  <option value="en">English</option>
                  <option value="kn">ಕನ್ನಡ (Kannada)</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="dash-district" className="block text-xs font-semibold text-slate-700 mb-1.5">
                {lang === 'en' ? 'Preferred Karnataka District' : 'ಆದ್ಯತೆಯ ಕರ್ನಾಟಕ ಜಿಲ್ಲೆ'}
              </label>
              <select
                id="dash-district"
                value={districtInput}
                onChange={(e) => setDistrictInput(e.target.value)}
                className="h-11 w-full rounded-lg border border-slate-200 bg-white px-3 text-base sm:text-sm focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
              >
                <option value="">
                  {lang === 'en' ? '— Select District (Optional) —' : '— ಜಿಲ್ಲೆ ಆಯ್ಕೆ ಮಾಡಿ (ಐಚ್ಛಿಕ) —'}
                </option>
                {KARNATAKA_DISTRICTS.map((d) => (
                  <option key={d.id} value={d.id}>
                    {t(d.name, lang)}
                  </option>
                ))}
              </select>
            </div>

            {settingsError && (
              <p role="alert" className="text-xs font-medium text-red-700">
                {settingsError}
              </p>
            )}

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <button
                type="submit"
                disabled={settingsSaving}
                className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[#0891B2] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0E7490] disabled:opacity-60"
              >
                {settingsSaving
                  ? lang === 'en'
                    ? 'Saving...'
                    : 'ಉಳಿಸಲಾಗುತ್ತಿದೆ...'
                  : lang === 'en'
                  ? 'Save Preferences'
                  : 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ'}
              </button>

              <button
                type="button"
                onClick={() => void handlePasswordReset()}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1E3D] hover:bg-slate-50"
              >
                <KeyRound className="h-3.5 w-3.5 text-[#0891B2]" aria-hidden="true" />
                <span>{lang === 'en' ? 'Send Password Reset Email' : 'ಪಾಸ್‌ವರ್ಡ್ ಮರುಹೊಂದಿಸುವ ಇಮೇಲ್ ಕಳುಹಿಸಿ'}</span>
              </button>

              {onReplayWelcome && (
                <button
                  type="button"
                  onClick={onReplayWelcome}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0891B2] hover:bg-cyan-50/50"
                >
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>{lang === 'en' ? 'View Welcome Intro Screen' : 'ಸ್ವಾಗತ ಪರದೆ ನೋಡಿ'}</span>
                </button>
              )}

              {settingsSaved && (
                <span role="status" className="text-xs font-semibold text-[#0891B2]">
                  {lang === 'en' ? 'Saved!' : 'ಉಳಿಸಲಾಗಿದೆ!'}
                </span>
              )}
            </div>
            {verifyMsg && <p className="text-xs text-slate-600">{verifyMsg}</p>}
          </form>
        </section>

        <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
              {lang === 'en' ? 'Account Data & Deletion Controls' : 'ಖಾತೆ ದತ್ತಾಂಶ ಮತ್ತು ಅಳಿಸುವಿಕೆ ನಿಯಂತ್ರಣಗಳು'}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {lang === 'en'
              ? 'Your optional ARJIMITRA account stores only your display name, email, unique Citizen ID, saved service bookmarks, recent guide history, and language/district preferences in Firebase.'
              : 'ನಿಮ್ಮ ಐಚ್ಛಿಕ ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಖಾತೆಯಲ್ಲಿ ಕೇವಲ ನಿಮ್ಮ ಹೆಸರು, ಇಮೇಲ್, ವಿಶಿಷ್ಟ ID, ಉಳಿಸಿದ ಸೇವೆಗಳು, ಇತ್ತೀಚಿನ ಮಾರ್ಗದರ್ಶಿ ಇತಿಹಾಸ ಮತ್ತು ಭಾಷೆ/ಜಿಲ್ಲಾ ಆಯ್ಕೆಗಳು ಮಾತ್ರ ಸಂಗ್ರಹವಾಗುತ್ತವೆ.'}
          </p>
          <p className="text-xs font-medium text-[#0B1E3D]">
            {lang === 'en'
              ? 'Aadhaar, PAN, passwords, OTPs, bank details, and application documents are NEVER stored here.'
              : 'ಆಧಾರ್, ಪ್ಯಾನ್, ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.'}
          </p>

          <div className="pt-2 border-t border-slate-100 space-y-2.5">
            <button
              type="button"
              onClick={handleClearLocalChecklists}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1E3D] hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
            >
              <Trash2 className="h-3.5 w-3.5 text-slate-500" aria-hidden="true" />
              <span>{lang === 'en' ? 'Clear Local Checklists' : 'ಸ್ಥಳೀಯ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳನ್ನು ಅಳಿಸಿ'}</span>
            </button>

            <button
              type="button"
              onClick={() => {
                setDeleteError(null);
                setDeletePassword('');
                setDeleteConfirmText('');
                setDeleteDialogOpen(true);
              }}
              className="inline-flex min-h-[42px] w-full items-center justify-center gap-2 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-xs font-semibold text-red-700 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {lang === 'en'
                  ? 'Delete Account & Cloud Data'
                  : 'ಖಾತೆ ಮತ್ತು ಕ್ಲೌಡ್ ದತ್ತಾಂಶ ಅಳಿಸಿ'}
              </span>
            </button>

            {localClearedMsg && (
              <p role="status" className="text-xs font-medium text-[#0891B2]">
                {localClearedMsg}
              </p>
            )}
          </div>
        </section>
      </div>

      {/* Permanent Account & Cloud Data Deletion Confirmation Dialog */}
      {deleteDialogOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0B1E3D]/70 backdrop-blur-sm p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="delete-account-title"
          onClick={(e) => {
            if (e.target === e.currentTarget && !deleteLoading) {
              setDeleteDialogOpen(false);
            }
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 bg-white p-5 sm:p-6 shadow-2xl space-y-4">
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-red-50 text-red-600 shrink-0">
                  <AlertTriangle className="h-5 w-5" aria-hidden="true" />
                </span>
                <div>
                  <h2 id="delete-account-title" className="font-display text-lg font-bold text-[#0B1E3D]">
                    {lang === 'en' ? 'Delete Account & Cloud Data' : 'ಖಾತೆ ಮತ್ತು ಕ್ಲೌಡ್ ದತ್ತಾಂಶ ಅಳಿಸಿ'}
                  </h2>
                  <p className="text-xs text-slate-500">
                    {lang === 'en' ? 'Permanent action · Cannot be undone' : 'ಶಾಶ್ವತ ಕ್ರಮ · ಹಿಂಪಡೆಯಲು ಸಾಧ್ಯವಿಲ್ಲ'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                disabled={deleteLoading}
                onClick={() => setDeleteDialogOpen(false)}
                aria-label={lang === 'en' ? 'Close deletion dialog' : 'ಸಂವಾದ ಮುಚ್ಚಿ'}
                className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-xl border border-slate-200 bg-slate-50 p-3.5 text-xs leading-relaxed text-slate-700 space-y-1.5">
              <p className="font-semibold text-[#0B1E3D]">
                {lang === 'en' ? 'What will be permanently deleted:' : 'ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಲ್ಪಡುವ ಮಾಹಿತಿ:'}
              </p>
              <ul className="list-disc pl-4 space-y-1">
                <li>
                  {lang === 'en'
                    ? 'Your Cloud Firestore profile (Full Name, Citizen ID, saved services, recent items, language & district preference).'
                    : 'ನಿಮ್ಮ Cloud Firestore ಪ್ರೊಫೈಲ್ (ಹೆಸರು, ನಾಗರಿಕ ID, ಉಳಿಸಿದ ಸೇವೆಗಳು, ಇತ್ತೀಚಿನ ಪಟ್ಟಿ ಮತ್ತು ಆದ್ಯತೆಗಳು).'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Your Firebase Authentication login credentials and local browser checklists.'
                    : 'ನಿಮ್ಮ Firebase ಲಾಗಿನ್ ಖಾತೆ ಮತ್ತು ಸ್ಥಳೀಯ ಬ್ರೌಸರ್ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳು.'}
                </li>
              </ul>
            </div>

            <form onSubmit={handleDeleteAccountSubmit} className="space-y-3">
              <div>
                <label htmlFor="delete-pwd" className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Enter Current Password (Re-authentication)' : 'ಪ್ರಸ್ತುತ ಪಾಸ್‌ವರ್ಡ್ ನಮೂದಿಸಿ'}
                </label>
                <input
                  id="delete-pwd"
                  type="password"
                  required
                  autoComplete="current-password"
                  value={deletePassword}
                  onChange={(e) => setDeletePassword(e.target.value)}
                  placeholder="••••••••"
                  className="h-11 w-full rounded-lg border border-slate-200 px-3 text-base sm:text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              <div>
                <label htmlFor="delete-confirm" className="block text-xs font-semibold text-slate-700 mb-1">
                  {lang === 'en' ? 'Type DELETE to confirm' : 'ದೃಢೀಕರಿಸಲು DELETE ಎಂದು ಟೈಪ್ ಮಾಡಿ'}
                </label>
                <input
                  id="delete-confirm"
                  type="text"
                  required
                  value={deleteConfirmText}
                  onChange={(e) => setDeleteConfirmText(e.target.value)}
                  placeholder="DELETE"
                  className="h-11 w-full rounded-lg border border-slate-200 px-3 text-base sm:text-sm focus:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500"
                />
              </div>

              {deleteError && (
                <div role="alert" className="rounded-lg border border-red-200 bg-red-50 p-3 text-xs text-red-800 flex items-start gap-2">
                  <AlertCircle className="h-4 w-4 shrink-0 text-red-600 mt-0.5" aria-hidden="true" />
                  <span>{deleteError}</span>
                </div>
              )}

              <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2 pt-1">
                <button
                  type="button"
                  disabled={deleteLoading}
                  onClick={() => setDeleteDialogOpen(false)}
                  className="min-h-[42px] rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
                >
                  {lang === 'en' ? 'Cancel' : 'ರದ್ದುಮಾಡಿ'}
                </button>
                <button
                  type="submit"
                  disabled={deleteLoading}
                  className="min-h-[42px] rounded-lg bg-red-600 px-4 py-2 text-xs font-semibold text-white hover:bg-red-700 disabled:opacity-60"
                >
                  {deleteLoading
                    ? lang === 'en'
                      ? 'Deleting Account...'
                      : 'ಖಾತೆ ಅಳಿಸಲಾಗುತ್ತಿದೆ...'
                    : lang === 'en'
                    ? 'Permanently Delete Account'
                    : 'ಖಾತೆಯನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಿ'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
