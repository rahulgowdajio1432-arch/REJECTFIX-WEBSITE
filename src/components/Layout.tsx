import {
  AlertTriangle,
  Award,
  Bell,
  Building2,
  ExternalLink,
  FileCheck2,
  GraduationCap,
  HelpCircle,
  Home,
  Info,
  Languages,
  MapPin,
  Menu,
  Scale,
  ShieldCheck,
  X,
} from 'lucide-react';
import { ReactNode, useState } from 'react';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';

interface LayoutProps {
  lang: Language;
  onToggleLang: () => void;
  activePage: PageId;
  onNavigate: (page: PageId) => void;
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

export function Layout({
  lang,
  onToggleLang,
  activePage,
  onNavigate,
  children,
}: LayoutProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleSelectPage = (page: PageId) => {
    onNavigate(page);
    setMobileMenuOpen(false);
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
            className={`flex min-h-[42px] w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
              isActive
                ? 'bg-[#0891B2] text-white'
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

  const activeNavLabel =
    [...PRIMARY_NAV, ...SUPPORT_NAV, ...LEGAL_NAV].find((n) => n.id === activePage)
      ?.label ?? UI_TEXT.nav.home;

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col lg:flex-row">
      {/* Desktop Left Sidebar */}
      <aside className="hidden lg:flex lg:w-64 lg:shrink-0 lg:flex-col lg:fixed lg:inset-y-0 bg-[#0B1E3D] text-white border-r border-[#16325C]">
        <div className="flex h-14 items-center px-5 border-b border-white/10">
          <button
            type="button"
            onClick={() => handleSelectPage('home')}
            className="font-display text-lg font-bold tracking-tight text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded"
          >
            REJECTFIX
          </button>
        </div>

        <nav aria-label="Primary Sidebar Navigation" className="flex-1 overflow-y-auto px-3 py-5 space-y-6">
          {renderNavSection(UI_TEXT.navGroups.primary, PRIMARY_NAV)}
          {renderNavSection(UI_TEXT.navGroups.support, SUPPORT_NAV)}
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
        <div className="fixed inset-0 z-50 lg:hidden" role="dialog" aria-modal="true" aria-label="Mobile Navigation">
          <div
            className="fixed inset-0 bg-[#0B1E3D]/60 backdrop-blur-xs"
            onClick={() => setMobileMenuOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 flex w-72 max-w-[85vw] flex-col bg-[#0B1E3D] text-white shadow-xl">
            <div className="flex h-14 items-center justify-between px-4 border-b border-white/10">
              <span className="font-display text-lg font-bold tracking-tight text-white">
                REJECTFIX
              </span>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg text-slate-300 hover:bg-white/10 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-5">
              {renderNavSection(UI_TEXT.navGroups.primary, PRIMARY_NAV)}
              {renderNavSection(UI_TEXT.navGroups.support, SUPPORT_NAV)}
              {renderNavSection(UI_TEXT.navGroups.legal, LEGAL_NAV)}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col lg:pl-64 min-w-0">
        {/* Sticky 3-Zone Top Header (56px height, <15% mobile viewport cap) */}
        <header className="sticky top-0 z-30 h-14 bg-white/95 backdrop-blur-sm border-b border-slate-200 px-4 sm:px-6 lg:px-8">
          <div className="mx-auto flex h-full max-w-[1200px] items-center justify-between gap-4 sm:gap-8">
            {/* Zone 1: Mobile Menu + Wordmark / Active Section */}
            <div className="flex items-center gap-3 min-w-0">
              <button
                type="button"
                onClick={() => setMobileMenuOpen(true)}
                aria-label="Open navigation menu"
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-[#0B1E3D] hover:bg-slate-50 lg:hidden focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] shrink-0"
              >
                <Menu className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('home')}
                className="font-display text-base font-bold tracking-tight text-[#0B1E3D] lg:hidden whitespace-nowrap shrink-0"
              >
                REJECTFIX
              </button>
              <span className="hidden lg:inline-block font-display text-sm font-semibold text-[#0B1E3D] truncate">
                {t(activeNavLabel, lang)}
              </span>
            </div>

            {/* Zone 2: Concise Top Nav Shortcuts (Desktop) */}
            <nav aria-label="Quick Top Navigation" className="hidden md:flex items-center gap-6 text-sm font-medium text-slate-600">
              <button
                type="button"
                onClick={() => handleSelectPage('services')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                  activePage === 'services' ? 'text-[#0891B2] font-semibold' : ''
                }`}
              >
                {t(UI_TEXT.nav.services, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('districts')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                  activePage === 'districts' ? 'text-[#0891B2] font-semibold' : ''
                }`}
              >
                {t(UI_TEXT.nav.districts, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('rejections')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                  activePage === 'rejections' ? 'text-[#0891B2] font-semibold' : ''
                }`}
              >
                {t(UI_TEXT.nav.rejections, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('status')}
                className={`whitespace-nowrap shrink-0 transition-colors hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded ${
                  activePage === 'status' ? 'text-[#0891B2] font-semibold' : ''
                }`}
              >
                {t(UI_TEXT.nav.status, lang)}
              </button>
            </nav>

            {/* Zone 3: Language Switch Action */}
            <div className="flex items-center shrink-0">
              <button
                type="button"
                onClick={onToggleLang}
                aria-label={lang === 'en' ? 'Switch language to Kannada' : 'Switch language to English'}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-sm font-semibold text-[#0B1E3D] transition-colors hover:border-[#0891B2] hover:bg-cyan-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
              >
                <Languages className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
              </button>
            </div>
          </div>
        </header>

        {/* Main Viewport */}
        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
          <div className="mx-auto max-w-[1200px]">{children}</div>
        </main>

        {/* Clean Institutional Footer */}
        <footer className="border-t border-slate-200 bg-white px-4 py-8 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-[1200px] flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div className="max-w-xl space-y-2">
              <p className="font-display text-base font-bold text-[#0B1E3D]">
                REJECTFIX
              </p>
              <p className="text-xs font-medium text-slate-700">
                {t(UI_TEXT.nonGovtShort, lang)}
              </p>
              <p className="text-xs leading-relaxed text-slate-500">
                {t(UI_TEXT.nonGovtBanner, lang)}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-slate-600">
              <button
                type="button"
                onClick={() => handleSelectPage('about')}
                className="hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
              >
                {t(UI_TEXT.nav.about, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('privacy')}
                className="hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
              >
                {t(UI_TEXT.nav.privacy, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('terms')}
                className="hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
              >
                {t(UI_TEXT.nav.terms, lang)}
              </button>
              <button
                type="button"
                onClick={() => handleSelectPage('help')}
                className="hover:text-[#0891B2] transition-colors whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] rounded"
              >
                {t(UI_TEXT.nav.help, lang)}
              </button>
            </div>
          </div>
          <div className="mx-auto mt-6 max-w-[1200px] border-t border-slate-100 pt-4 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 text-xs text-slate-500">
            <span>
              © {new Date().getFullYear()} REJECTFIX · Karnataka Citizen Guidance ·{' '}
              <strong className="font-semibold text-[#0B1E3D]">
                {lang === 'en' ? 'Powered by VR Tech Solutions' : 'VR Tech Solutions ವತಿಯಿಂದ'}
              </strong>
            </span>
            <span>{t(UI_TEXT.actions.guestModeLabel, lang)}</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
