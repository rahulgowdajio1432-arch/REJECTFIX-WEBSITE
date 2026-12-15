import {
  AlertTriangle,
  Award,
  Bell,
  Building2,
  ChevronDown,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Languages,
  LayoutDashboard,
  LogIn,
  LogOut,
  MapPin,
  Menu,
  Scale,
  Settings,
  ShieldCheck,
  User as UserIcon,
  X,
} from 'lucide-react';
import { ReactNode, useEffect, useRef, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';
import { BrandLogo } from './BrandLogo';

interface LayoutProps {
  lang: Language;
  onToggleLang: () => void;
  activePage: PageId;
  onNavigate: (page: PageId, targetId?: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
  children: ReactNode;
}

interface NavItemConfig {
  id: PageId;
  label: { en: string; kn: string };
  icon: typeof Home;
}

const PRIMARY_NAV: NavItemConfig[] = [
  { id: 'home', label: UI_TEXT.nav.home, icon: Home },
  { id: 'services', label: UI_TEXT.nav.services, icon: Building2 },
  { id: 'districts', label: UI_TEXT.nav.districts, icon: MapPin },
  { id: 'scholarships', label: UI_TEXT.nav.scholarships, icon: GraduationCap },
  { id: 'exams', label: UI_TEXT.nav.exams, icon: Award },
];

const SUPPORT_NAV: NavItemConfig[] = [
  { id: 'status', label: UI_TEXT.nav.status, icon: ExternalLink },
  { id: 'rejections', label: UI_TEXT.nav.rejections, icon: AlertTriangle },
  { id: 'notifications', label: UI_TEXT.nav.notifications, icon: Bell },
  { id: 'help', label: UI_TEXT.nav.help, icon: HelpCircle },
];

const LEGAL_NAV: NavItemConfig[] = [
  { id: 'about', label: UI_TEXT.nav.about, icon: Info },
  { id: 'privacy', label: UI_TEXT.nav.privacy, icon: ShieldCheck },
  { id: 'terms', label: UI_TEXT.nav.terms, icon: Scale },
];

const TOP_NAV_LINKS: Array<{ id: PageId; label: { en: string; kn: string } }> = [
  { id: 'home', label: UI_TEXT.nav.home },
  { id: 'services', label: UI_TEXT.nav.services },
  { id: 'districts', label: UI_TEXT.nav.districts },
  { id: 'scholarships', label: UI_TEXT.nav.scholarships },
  { id: 'exams', label: UI_TEXT.nav.exams },
  { id: 'status', label: UI_TEXT.nav.status },
  { id: 'help', label: UI_TEXT.nav.help },
];

export function Layout({
  lang,
  onToggleLang,
  activePage,
  onNavigate,
  onOpenAuth,
  children,
}: LayoutProps) {
  const { user, profile, logout } = useAuth();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileMenuOpen, setProfileMenuOpen] = useState(false);
  const profileMenuRef = useRef<HTMLDivElement | null>(null);
  const mobileDrawerRef = useRef<HTMLElement | null>(null);
  const mobileMenuTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (
        profileMenuRef.current &&
        !profileMenuRef.current.contains(e.target as Node)
      ) {
        setProfileMenuOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && profileMenuOpen) {
        setProfileMenuOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [profileMenuOpen]);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const drawerEl = mobileDrawerRef.current;
    const focusFirst = window.setTimeout(() => {
      if (!drawerEl) return;
      const focusables = drawerEl.querySelectorAll<HTMLElement>(
        'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
      );
      if (focusables.length > 0) focusables[0].focus();
    }, 10);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        setMobileMenuOpen(false);
        mobileMenuTriggerRef.current?.focus();
        return;
      }
      if (e.key === 'Tab' && drawerEl) {
        const focusables = Array.from(
          drawerEl.querySelectorAll<HTMLElement>(
            'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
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
      window.clearTimeout(focusFirst);
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
    window.setTimeout(() => mobileMenuTriggerRef.current?.focus(), 10);
  };

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    setProfileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderNavSection = (
    title: { en: string; kn: string },
    items: NavItemConfig[]
  ) => (
    <div className="space-y-1">
      <p className="px-3 pb-1 text-xs font-medium text-slate-400">
        {t(title, lang)}
      </p>
      {items.map((item) => {
        const Icon = item.icon;
        const isActive = activePage === item.id;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => handleSelectPage(item.id)}
            aria-current={isActive ? 'page' : undefined}
            className={`flex min-h-[40px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
              isActive
                ? 'bg-gradient-to-r from-[#0891B2] to-[#1D4ED8] text-white'
                : 'text-slate-200 hover:bg-white/10 hover:text-white'
            }`}
          >
            <Icon className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span className="truncate">{t(item.label, lang)}</span>
          </button>
        );
      })}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      {/* Premium Sticky Top Navigation Bar */}
      <header className="sticky top-0 z-40 h-16 bg-white/95 backdrop-blur-md border-b border-slate-200 px-2.5 sm:px-6">
        <div className="mx-auto flex h-full max-w-[1440px] items-center justify-between gap-2 sm:gap-4">
          {/* Left: Mobile Drawer Button + Brand Logo */}
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0 shrink-0">
            <button
              ref={mobileMenuTriggerRef}
              type="button"
              onClick={() => setMobileMenuOpen(true)}
              aria-expanded={mobileMenuOpen}
              aria-label={lang === 'en' ? 'Open navigation menu' : 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ತೆರೆಯಿರಿ'}
              className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B1E3D] hover:bg-slate-50 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] shrink-0"
            >
              <Menu className="h-5 w-5" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => handleSelectPage('home')}
              aria-label={lang === 'en' ? 'Go to ARJIMITRA Home' : 'ಅರ್ಜಿಮಿತ್ರ ಮುಖಪುಟಕ್ಕೆ ಹೋಗಿ'}
              className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded-lg min-h-[40px] flex items-center"
            >
              <BrandLogo darkText />
            </button>
          </div>

          {/* Center: Top Navigation Links (Desktop) */}
          <nav
            aria-label="Primary Top Navigation"
            className="hidden xl:flex items-center gap-5 text-[13px] font-medium text-slate-600"
          >
            {TOP_NAV_LINKS.map((link) => {
              const isActive = activePage === link.id;
              return (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => handleSelectPage(link.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                    isActive ? 'text-[#0891B2] font-semibold' : ''
                  }`}
                >
                  {t(link.label, lang)}
                </button>
              );
            })}
          </nav>

          {/* Right: Language Switch + Auth / Profile Menu */}
          <div className="flex items-center gap-1.5 sm:gap-2.5 shrink-0">
            <button
              type="button"
              onClick={onToggleLang}
              aria-label={lang === 'en' ? 'Switch language to Kannada' : 'Switch language to English'}
              className="inline-flex min-h-[40px] items-center gap-1 sm:gap-1.5 rounded-lg border border-slate-200 bg-white px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1E3D] transition-colors hover:border-[#0891B2] hover:bg-cyan-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
            >
              <Languages className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-[#0891B2] shrink-0" aria-hidden="true" />
              <span className="sm:hidden">{lang === 'en' ? 'ಕನ್ನಡ' : 'EN'}</span>
              <span className="hidden sm:inline">{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
            </button>

            {user && profile ? (
              <div className="relative" ref={profileMenuRef}>
                <button
                  type="button"
                  onClick={() => setProfileMenuOpen((prev) => !prev)}
                  aria-expanded={profileMenuOpen}
                  aria-haspopup="menu"
                  aria-label={lang === 'en' ? 'Open user account menu' : 'ಬಳಕೆದಾರ ಖಾತೆ ಮೆನು ತೆರೆಯಿರಿ'}
                  className="inline-flex min-h-[40px] items-center gap-1.5 sm:gap-2 rounded-lg border border-slate-200 bg-[#0B1E3D] px-2 sm:px-3 py-1.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-[#16325C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
                >
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#06B6D4] text-[11px] font-bold text-[#0B1E3D]">
                    {profile.fullName.charAt(0).toUpperCase()}
                  </span>
                  <span className="hidden sm:inline max-w-[120px] truncate">
                    {profile.fullName}
                  </span>
                  <ChevronDown className="h-3.5 w-3.5 text-cyan-200" aria-hidden="true" />
                </button>

                {profileMenuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-64 rounded-xl border border-slate-200 bg-white p-2 shadow-xl z-50"
                  >
                    <div className="border-b border-slate-100 px-3 py-2.5">
                      <p className="text-sm font-bold text-[#0B1E3D] truncate">
                        {profile.fullName}
                      </p>
                      <p className="font-mono text-[11px] text-[#0891B2] tabular-nums">
                        {profile.citizenCode}
                      </p>
                    </div>
                    <div className="py-1 space-y-0.5">
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectPage('dashboard')}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                      >
                        <LayoutDashboard className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                        <span>{t(UI_TEXT.nav.dashboard, lang)}</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => handleSelectPage('dashboard')}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                      >
                        <Settings className="h-4 w-4 text-slate-500" aria-hidden="true" />
                        <span>{lang === 'en' ? 'Account Settings' : 'ಖಾತೆ ಸೆಟ್ಟಿಂಗ್‌ಗಳು'}</span>
                      </button>
                      <button
                        type="button"
                        role="menuitem"
                        onClick={() => {
                          setProfileMenuOpen(false);
                          void logout();
                        }}
                        className="flex w-full items-center gap-2.5 rounded-lg px-3 py-2 text-left text-sm text-red-700 hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500"
                      >
                        <LogOut className="h-4 w-4" aria-hidden="true" />
                        <span>{t(UI_TEXT.actions.logout, lang)}</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <button
                type="button"
                onClick={() => onOpenAuth('login')}
                className="inline-flex min-h-[40px] items-center gap-1.5 rounded-lg bg-gradient-to-r from-[#0B1E3D] to-[#1D4ED8] px-2.5 sm:px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-white transition-opacity hover:opacity-95 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
              >
                <LogIn className="h-3.5 w-3.5 sm:h-4 sm:w-4 shrink-0" aria-hidden="true" />
                <span className="sm:hidden">{lang === 'en' ? 'Login' : 'ಲಾಗಿನ್'}</span>
                <span className="hidden sm:inline">{t(UI_TEXT.actions.loginRegister, lang)}</span>
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Body Wrapper: Desktop Dashboard Sidebar + Main Viewport */}
      <div className="flex-1 flex">
        <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col bg-[#0B1E3D] text-white border-r border-[#16325C]">
          <div className="px-5 py-4 border-b border-white/10">
            <p className="text-[11px] font-medium text-cyan-300 leading-snug">
              {t(UI_TEXT.tagline, lang)}
            </p>
          </div>

          <nav aria-label="Dashboard Sidebar Navigation" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
            {renderNavSection(UI_TEXT.navGroups.primary, PRIMARY_NAV)}
            {renderNavSection(UI_TEXT.navGroups.support, SUPPORT_NAV)}
            <div className="space-y-1">
              <p className="px-3 pb-1 text-xs font-medium text-slate-400">
                {t(UI_TEXT.navGroups.account, lang)}
              </p>
              <button
                type="button"
                onClick={() => handleSelectPage('dashboard')}
                aria-current={activePage === 'dashboard' ? 'page' : undefined}
                className={`flex min-h-[40px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                  activePage === 'dashboard'
                    ? 'bg-gradient-to-r from-[#0891B2] to-[#1D4ED8] text-white'
                    : 'text-slate-200 hover:bg-white/10 hover:text-white'
                }`}
              >
                <UserIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span className="truncate">{t(UI_TEXT.nav.dashboard, lang)}</span>
              </button>
            </div>
            {renderNavSection(UI_TEXT.navGroups.legal, LEGAL_NAV)}
          </nav>

          <div className="border-t border-white/10 px-4 py-3.5 text-xs text-slate-300 space-y-1">
            <div className="flex items-center gap-2 font-medium text-cyan-300">
              <FileCheck2 className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span className="truncate">{t(UI_TEXT.actions.guestModeLabel, lang)}</span>
            </div>
            <p className="text-[11px] leading-relaxed text-slate-400">
              {t(UI_TEXT.nonGovtShort, lang)}
            </p>
          </div>
        </aside>

        {/* Mobile Slide-Over Navigation Drawer */}
        {mobileMenuOpen && (
          <div
            className="fixed inset-0 z-50 lg:hidden"
            role="dialog"
            aria-modal="true"
            aria-labelledby="mobile-nav-title"
          >
            <div
              className="fixed inset-0 bg-[#0B1E3D]/60 backdrop-blur-xs"
              onClick={closeMobileMenu}
            />
            <aside
              ref={mobileDrawerRef}
              className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-[#0B1E3D] text-white shadow-xl"
            >
              <div className="flex h-16 items-center justify-between px-4 border-b border-white/10">
                <h2 id="mobile-nav-title" className="sr-only">
                  {lang === 'en' ? 'Mobile Navigation Menu' : 'ಮೊಬೈಲ್ ನ್ಯಾವಿಗೇಷನ್ ಮೆನು'}
                </h2>
                <BrandLogo darkText={false} />
                <button
                  type="button"
                  onClick={closeMobileMenu}
                  aria-label={lang === 'en' ? 'Close navigation menu' : 'ನ್ಯಾವಿಗೇಷನ್ ಮೆನು ಮುಚ್ಚಿ'}
                  className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <nav aria-label="Mobile Navigation Links" className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
                {renderNavSection(UI_TEXT.navGroups.primary, PRIMARY_NAV)}
                {renderNavSection(UI_TEXT.navGroups.support, SUPPORT_NAV)}
                <div className="space-y-1">
                  <p className="px-3 pb-1 text-xs font-medium text-slate-400">
                    {t(UI_TEXT.navGroups.account, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleSelectPage('dashboard')}
                    aria-current={activePage === 'dashboard' ? 'page' : undefined}
                    className={`flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                      activePage === 'dashboard'
                        ? 'bg-[#0891B2] text-white'
                        : 'text-slate-200 hover:bg-white/10'
                    }`}
                  >
                    <UserIcon className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{t(UI_TEXT.nav.dashboard, lang)}</span>
                  </button>
                  {!user ? (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        onOpenAuth('login');
                      }}
                      className="flex min-h-[44px] w-full items-center gap-3 rounded-lg bg-[#0891B2]/20 border border-cyan-400/30 px-3 py-2 text-left text-sm font-semibold text-cyan-200 hover:bg-[#0891B2]/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
                    >
                      <LogIn className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t(UI_TEXT.actions.loginRegister, lang)}</span>
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => {
                        setMobileMenuOpen(false);
                        void logout();
                      }}
                      className="flex min-h-[44px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium text-red-300 hover:bg-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-400"
                    >
                      <LogOut className="h-4 w-4 shrink-0" aria-hidden="true" />
                      <span>{t(UI_TEXT.actions.logout, lang)}</span>
                    </button>
                  )}
                </div>
                {renderNavSection(UI_TEXT.navGroups.legal, LEGAL_NAV)}
              </nav>
              <div className="border-t border-white/10 px-4 py-3 text-[11px] text-slate-300 space-y-1">
                <p className="font-medium text-cyan-300">{t(UI_TEXT.actions.guestModeLabel, lang)}</p>
                <p className="text-slate-400 leading-snug">{t(UI_TEXT.nonGovtShort, lang)}</p>
              </div>
            </aside>
          </div>
        )}

        {/* Main Viewport + Footer */}
        <div className="flex-1 flex flex-col min-w-0">
          <main className="flex-1 px-3 py-4 sm:px-6 sm:py-6 lg:px-8 lg:py-8">
            <div className="mx-auto max-w-[1200px] min-w-0">{children}</div>
          </main>

          <footer className="border-t border-slate-200 bg-white px-4 py-7 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-[1200px] flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
              <div className="max-w-xl space-y-2">
                <BrandLogo darkText />
                <p className="text-xs font-semibold text-[#1D4ED8]">
                  {t(UI_TEXT.tagline, lang)}
                </p>
                <p className="text-xs font-medium text-slate-700">
                  {t(UI_TEXT.nonGovtShort, lang)}
                </p>
                <p className="text-xs leading-relaxed text-slate-500">
                  {t(UI_TEXT.nonGovtBanner, lang)}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm text-slate-600">
                <button
                  type="button"
                  onClick={() => handleSelectPage('about')}
                  className="inline-flex min-h-[40px] items-center py-1.5 hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                >
                  {t(UI_TEXT.nav.about, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPage('privacy')}
                  className="inline-flex min-h-[40px] items-center py-1.5 hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                >
                  {t(UI_TEXT.nav.privacy, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPage('terms')}
                  className="inline-flex min-h-[40px] items-center py-1.5 hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                >
                  {t(UI_TEXT.nav.terms, lang)}
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectPage('help')}
                  className="inline-flex min-h-[40px] items-center py-1.5 hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
                >
                  {t(UI_TEXT.nav.help, lang)}
                </button>
              </div>
            </div>
            <div className="mx-auto mt-6 max-w-[1200px] border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
              <span>
                © {new Date().getFullYear()}{' '}
                {lang === 'en'
                  ? 'ARJIMITRA · Karnataka Citizen Guidance · '
                  : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) · ಕರ್ನಾಟಕ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ · '}
                <span className="inline-flex flex-wrap items-baseline gap-1 rounded-md bg-gradient-to-r from-blue-50/85 to-cyan-50/75 px-2 py-0.5 ring-1 ring-blue-200/50 shadow-[0_0_12px_rgba(29,78,216,0.08)]">
                  {lang === 'en' ? (
                    <>
                      <span className="font-normal text-slate-500">Powered by</span>
                      <strong className="font-semibold bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#0E7490] bg-clip-text text-transparent">
                        VR Tech Solutions
                      </strong>
                    </>
                  ) : (
                    <>
                      <strong className="font-semibold bg-gradient-to-r from-[#1E3A8A] via-[#1D4ED8] to-[#0E7490] bg-clip-text text-transparent">
                        VR Tech Solutions
                      </strong>
                      <span className="font-normal text-slate-500">ವತಿಯಿಂದ</span>
                    </>
                  )}
                </span>
              </span>
              <span>{t(UI_TEXT.actions.guestModeLabel, lang)}</span>
            </div>
          </footer>
        </div>
      </div>
    </div>
  );
}
