import {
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
  User as UserIcon,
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
    logout,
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
  const [settingsSaved, setSettingsSaved] = useState(false);
  const [verifyMsg, setVerifyMsg] = useState<string | null>(null);

  useEffect(() => {
    if (profile) {
      setNameInput(profile.fullName);
      setDistrictInput(profile.preferredDistrict);
      setLangInput(profile.preferredLang);
    }
  }, [profile]);

  if (!user || !profile) {
    return (
      <div className="space-y-6">
        <DisclaimerBanner lang={lang} />
        <div className="rounded-2xl border border-slate-200 bg-white p-5 sm:p-8 text-center space-y-4">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-[#0891B2]">
            <UserIcon className="h-7 w-7" />
          </span>
          <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
            {lang === 'en' ? 'Citizen Account Dashboard' : 'ನಾಗರಿಕ ಖಾತೆ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್'}
          </h1>
          <p className="mx-auto max-w-lg text-sm text-slate-600">
            {lang === 'en'
              ? 'Sign in or register for a free ARJIMITRA Citizen ID to save services, view your recent guidance history, and sync your language and Karnataka district preferences.'
              : 'ಸೇವೆಗಳನ್ನು ಉಳಿಸಲು, ಇತ್ತೀಚಿನ ಮಾರ್ಗದರ್ಶನ ಇತಿಹಾಸ ನೋಡಲು ಮತ್ತು ನಿಮ್ಮ ಜಿಲ್ಲೆ ಹಾಗೂ ಭಾಷಾ ಆದ್ಯತೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲು ಉಚಿತ ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ನಾಗರಿಕ ID ಗಾಗಿ ಲಾಗಿನ್ ಅಥವಾ ನೋಂದಣಿ ಮಾಡಿ.'}
          </p>
          <div className="flex flex-col sm:flex-row sm:flex-wrap justify-center gap-3 pt-2">
            <button
              type="button"
              onClick={() => onOpenAuth('login')}
              className="min-h-[44px] w-full sm:w-auto rounded-xl bg-[#0B1E3D] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#16325C]"
            >
              {t(UI_TEXT.actions.loginRegister, lang)}
            </button>
            <button
              type="button"
              onClick={() => onNavigate('services')}
              className="min-h-[44px] w-full sm:w-auto rounded-xl border border-slate-200 px-6 py-2.5 text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50"
            >
              {lang === 'en' ? 'Continue as Guest' : 'ಅತಿಥಿಯಾಗಿ ಮುಂದುವರಿಯಿರಿ'}
            </button>
            {onReplayWelcome && (
              <button
                type="button"
                onClick={onReplayWelcome}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-semibold text-[#0891B2] hover:bg-cyan-50/50"
              >
                <Sparkles className="h-4 w-4" aria-hidden="true" />
                <span>{lang === 'en' ? 'View Welcome Screen' : 'ಸ್ವಾಗತ ಪರದೆ ನೋಡಿ'}</span>
              </button>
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
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore clipboard permission errors
    }
  };

  const handleSaveSettings = async (e: FormEvent) => {
    e.preventDefault();
    await updateProfileSettings({
      fullName: nameInput || profile.fullName,
      preferredDistrict: districtInput,
      preferredLang: langInput,
    });
    setSettingsSaved(true);
    setTimeout(() => setSettingsSaved(false), 2500);
  };

  const handleResendVerification = async () => {
    const res = await resendVerificationEmail();
    setVerifyMsg(
      res.ok
        ? lang === 'en'
          ? 'Verification email sent. Open the link in your inbox, then click Refresh.'
          : 'ದೃಢೀಕರಣ ಇಮೇಲ್ ಕಳುಹಿಸಲಾಗಿದೆ. ಇಮೇಲ್‌ನಲ್ಲಿರುವ ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ ನಂತರ Refresh ಒತ್ತಿ.'
        : res.error ?? 'Could not send email.'
    );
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

      {/* Email Verification Notice if unverified */}
      {syncNotice === 'unverified' && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-start gap-3">
            <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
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
              onClick={handleResendVerification}
              className="inline-flex items-center gap-1.5 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-semibold text-[#0B1E3D] hover:bg-amber-100/50"
            >
              <MailCheck className="h-3.5 w-3.5" />
              <span>{lang === 'en' ? 'Resend Email' : 'ಮರು ಕಳುಹಿಸಿ'}</span>
            </button>
            <button
              type="button"
              onClick={() => void refreshAuthUser()}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0B1E3D] px-3 py-1.5 text-xs font-semibold text-white hover:bg-[#16325C]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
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
              <p className="text-xs text-slate-300 break-all">{profile.email}</p>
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
                  className="flex h-9 w-9 items-center justify-center rounded text-cyan-200 hover:bg-white/10 hover:text-white"
                >
                  {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={() => void logout()}
              className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20"
            >
              <LogOut className="h-4 w-4" />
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
              <Bookmark className="h-5 w-5 text-[#0891B2]" />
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
              <Clock className="h-5 w-5 shrink-0 text-[#0891B2]" />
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

      {/* Account Settings + Privacy Assurance */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <Settings className="h-5 w-5 text-[#0891B2]" />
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

            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-3 pt-1">
              <button
                type="submit"
                className="min-h-[44px] w-full sm:w-auto rounded-lg bg-[#0891B2] px-5 py-2 text-sm font-semibold text-white hover:bg-[#0E7490]"
              >
                {lang === 'en' ? 'Save Preferences' : 'ಆದ್ಯತೆಗಳನ್ನು ಉಳಿಸಿ'}
              </button>

              <button
                type="button"
                onClick={() => void handlePasswordReset()}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-1.5 rounded-lg border border-slate-200 px-4 py-2 text-xs font-semibold text-[#0B1E3D] hover:bg-slate-50"
              >
                <KeyRound className="h-3.5 w-3.5 text-[#0891B2]" />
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
                <span className="text-xs font-semibold text-[#0891B2]">
                  {lang === 'en' ? 'Saved!' : 'ಉಳಿಸಲಾಗಿದೆ!'}
                </span>
              )}
            </div>
            {verifyMsg && <p className="text-xs text-slate-600">{verifyMsg}</p>}
          </form>
        </section>

        <section className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
            <ShieldCheck className="h-5 w-5 text-[#0891B2]" />
            <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
              {lang === 'en' ? 'Account Data & Safety' : 'ಖಾತೆ ದತ್ತಾಂಶ ಮತ್ತು ಸುರಕ್ಷತೆ'}
            </h2>
          </div>
          <p className="text-sm leading-relaxed text-slate-600">
            {lang === 'en'
              ? 'Your ARJIMITRA account only stores your display name, unique Citizen ID, saved service bookmarks, recent guide history, and language/district preferences.'
              : 'ನಿಮ್ಮ ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಖಾತೆಯಲ್ಲಿ ಕೇವಲ ನಿಮ್ಮ ಹೆಸರು, ವಿಶಿಷ್ಟ ID, ಉಳಿಸಿದ ಸೇವೆಗಳು, ಇತ್ತೀಚಿನ ಮಾರ್ಗದರ್ಶಿ ಇತಿಹಾಸ ಮತ್ತು ಭಾಷೆ/ಜಿಲ್ಲಾ ಆಯ್ಕೆಗಳು ಮಾತ್ರ ಸಂಗ್ರಹವಾಗುತ್ತವೆ.'}
          </p>
          <p className="text-xs font-medium text-[#0B1E3D]">
            {lang === 'en'
              ? 'Aadhaar, PAN, passwords, OTPs, bank details, and application documents are NEVER stored here.'
              : 'ಆಧಾರ್, ಪ್ಯಾನ್, ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಮತ್ತು ದಾಖಲೆಗಳನ್ನು ಇಲ್ಲಿ ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸಲಾಗುವುದಿಲ್ಲ.'}
          </p>
        </section>
      </div>
    </div>
  );
}
