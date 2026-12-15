import {
  AlertTriangle,
  ArrowRight,
  Award,
  Bell,
  Building2,
  ExternalLink,
  GraduationCap,
  HelpCircle,
  LayoutDashboard,
  MapPin,
  Search,
  ShieldCheck,
} from 'lucide-react';
import { useMemo, useState } from 'react';
import civicHeroImg from '../assets/images/karnataka_civic_architecture_1797344874738.webp';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { useAuth } from '../context/AuthContext';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import { EXAMS_DATA } from '../data/exams';
import { HELP_FAQS } from '../data/helpFaqs';
import { NOTIFICATIONS_DATA } from '../data/notifications';
import { REJECTION_GUIDES } from '../data/rejections';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { GOVT_SERVICES } from '../data/services';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';
import { isSafeExternalUrl } from '../utils/security';

interface HomeDashboardProps {
  lang: Language;
  onNavigate: (page: PageId, highlightId?: string) => void;
  onOpenAuth: (mode: 'login' | 'register') => void;
}

export function HomeDashboard({ lang, onNavigate, onOpenAuth }: HomeDashboardProps) {
  const { user, profile } = useAuth();
  const [query, setQuery] = useState('');
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matches: Array<{
      id: string;
      page: PageId;
      categoryLabel: { en: string; kn: string };
      title: { en: string; kn: string };
    }> = [];

    GOVT_SERVICES.forEach((s) => {
      if (
        s.name.en.toLowerCase().includes(q) ||
        s.name.kn.toLowerCase().includes(q) ||
        s.summary.en.toLowerCase().includes(q)
      ) {
        matches.push({ id: s.id, page: 'services', categoryLabel: UI_TEXT.nav.services, title: s.name });
      }
    });

    REJECTION_GUIDES.forEach((r) => {
      if (
        r.remarkTitle.en.toLowerCase().includes(q) ||
        r.remarkTitle.kn.toLowerCase().includes(q) ||
        r.rootCause.en.toLowerCase().includes(q)
      ) {
        matches.push({ id: r.id, page: 'rejections', categoryLabel: UI_TEXT.nav.rejections, title: r.remarkTitle });
      }
    });

    KARNATAKA_DISTRICTS.forEach((d) => {
      if (
        d.name.en.toLowerCase().includes(q) ||
        d.name.kn.toLowerCase().includes(q) ||
        d.headquarters.en.toLowerCase().includes(q)
      ) {
        matches.push({ id: d.id, page: 'districts', categoryLabel: UI_TEXT.nav.districts, title: d.name });
      }
    });

    SCHOLARSHIPS_DATA.forEach((sc) => {
      if (sc.name.en.toLowerCase().includes(q) || sc.name.kn.toLowerCase().includes(q)) {
        matches.push({ id: sc.id, page: 'scholarships', categoryLabel: UI_TEXT.nav.scholarships, title: sc.name });
      }
    });

    EXAMS_DATA.forEach((ex) => {
      if (ex.name.en.toLowerCase().includes(q) || ex.name.kn.toLowerCase().includes(q)) {
        matches.push({ id: ex.id, page: 'exams', categoryLabel: UI_TEXT.nav.exams, title: ex.name });
      }
    });

    return matches.slice(0, 8);
  }, [query]);

  // Direct Smart Service Shortcuts -> open exact relevant page!
  const smartShortcuts: Array<{
    page: PageId;
    targetId: string;
    label: { en: string; kn: string };
  }> = [
    { page: 'services', targetId: 'income-certificate', label: { en: 'Income Certificate', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ' } },
    { page: 'services', targetId: 'caste-certificate', label: { en: 'Caste Certificate', kn: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ' } },
    { page: 'services', targetId: 'residence-domicile', label: { en: 'Residence Certificate', kn: 'ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ' } },
    { page: 'services', targetId: 'ration-card', label: { en: 'Ration Card', kn: 'ರೇಷನ್ ಕಾರ್ಡ್' } },
    { page: 'services', targetId: 'e-khata', label: { en: 'e-Khata / e-Aasthi', kn: 'ಇ-ಖಾತಾ' } },
    { page: 'scholarships', targetId: 'ssp-post-matric', label: { en: 'SSP Scholarship', kn: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನ' } },
    { page: 'exams', targetId: 'kpsc', label: { en: 'KPSC Guidance', kn: 'KPSC ಮಾರ್ಗದರ್ಶನ' } },
    { page: 'exams', targetId: 'kea', label: { en: 'KEA Guidance', kn: 'KEA ಮಾರ್ಗದರ್ಶನ' } },
  ];

  const moduleCards: Array<{
    page: PageId;
    title: { en: string; kn: string };
    desc: { en: string; kn: string };
    meta: { en: string; kn: string };
    icon: typeof Building2;
  }> = [
    {
      page: 'services',
      title: UI_TEXT.nav.services,
      desc: {
        en: 'Income, Caste, Residence, Birth/Death, Ration Card, e-Khata & Bhoomi RTC checklists.',
        kn: 'ಆದಾಯ, ಜಾತಿ, ವಾಸಸ್ಥಳ, ಜನನ/ಮರಣ, ರೇಷನ್ ಕಾರ್ಡ್, ಇ-ಖಾತಾ ಮತ್ತು ಭೂಮಿ ಪಟ್ಟಿಗಳು.',
      },
      meta: { en: '9 Core Service Guides', kn: '9 ಪ್ರಮುಖ ಸೇವಾ ಮಾರ್ಗದರ್ಶಿ' },
      icon: Building2,
    },
    {
      page: 'districts',
      title: { en: 'All 31 Karnataka Districts', kn: 'ಎಲ್ಲಾ 31 ಕರ್ನಾಟಕ ಜಿಲ್ಲೆಗಳು' },
      desc: {
        en: 'All 31 Karnataka districts with taluk notes, civic centers & official NIC portals.',
        kn: 'ಎಲ್ಲಾ 31 ಕರ್ನಾಟಕ ಜಿಲ್ಲೆಗಳು, ತಾಲೂಕು ಮಾಹಿತಿ, ಸೇವಾ ಕೇಂದ್ರಗಳು ಮತ್ತು NIC ಪೋರ್ಟಲ್‌ಗಳು.',
      },
      meta: { en: '31 Districts Covered', kn: '31 ಜಿಲ್ಲೆಗಳ ಮಾಹಿತಿ' },
      icon: MapPin,
    },
    {
      page: 'scholarships',
      title: UI_TEXT.nav.scholarships,
      desc: {
        en: 'SSP Pre/Post-Matric, NSP, Minority Welfare (DOM) & Vidyasiri DBT guidance.',
        kn: 'SSP, NSP, ಅಲ್ಪಸಂಖ್ಯಾತರ (DOM) ಮತ್ತು ವಿದ್ಯಾಸಿರಿ ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗದರ್ಶನ.',
      },
      meta: { en: '5 Major Scholarship Tracks', kn: '5 ಪ್ರಮುಖ ವಿದ್ಯಾರ್ಥಿವೇತನ' },
      icon: GraduationCap,
    },
    {
      page: 'exams',
      title: UI_TEXT.nav.exams,
      desc: {
        en: 'KPSC, KEA, Police (KSP), UPSC, SSC, Banking (IBPS) & Railway exam rules.',
        kn: 'KPSC, KEA, ಪೊಲೀಸ್, UPSC, SSC, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ರೈಲ್ವೆ ಪರೀಕ್ಷಾ ನಿಯಮಗಳು.',
      },
      meta: { en: '7 Exam Boards Covered', kn: '7 ಪರೀಕ್ಷಾ ಮಂಡಳಿಗಳು' },
      icon: Award,
    },
    {
      page: 'status',
      title: UI_TEXT.nav.status,
      desc: {
        en: 'Official portal directory to check Nadakacheri, Seva Sindhu, SSP, Ahara & e-Khata.',
        kn: 'ನಾಡಕಚೇರಿ, ಸೇವಾ ಸಿಂಧು, SSP, ಆಹಾರ ಮತ್ತು ಇ-ಖಾತಾ ಅಧಿಕೃತ ಅರ್ಜಿ ಸ್ಥಿತಿ ಲಿಂಕ್‌ಗಳು.',
      },
      meta: { en: '9 Official Status Portals', kn: '9 ಅಧಿಕೃತ ಸ್ಥಿತಿ ಪೋರ್ಟಲ್‌ಗಳು' },
      icon: ExternalLink,
    },
    {
      page: 'rejections',
      title: UI_TEXT.nav.rejections,
      desc: {
        en: 'Fix name mismatches, NPCI failures, wrong taluk routing & missing income proofs.',
        kn: 'ಹೆಸರು ವ್ಯತ್ಯಾಸ, NPCI ವಿಫಲತೆ, ತಪ್ಪಾದ ತಾಲೂಕು ಮತ್ತು ದಾಖಲೆ ದೋಷ ಸರಿಪಡಿಸಿ.',
      },
      meta: { en: '6 Detailed Fix Guides', kn: '6 ವಿವರವಾದ ಪರಿಹಾರಗಳು' },
      icon: AlertTriangle,
    },
  ];

  return (
    <div className="space-y-8">
      {/* Personalized Citizen Welcome Strip (when logged in) OR Guest Notice */}
      {user && profile ? (
        <div className="rounded-2xl border border-cyan-200/80 bg-white/80 backdrop-blur-md px-5 py-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between shadow-xs">
          <div className="space-y-0.5">
            <p className="text-sm font-bold text-[#0B1E3D]">
              {lang === 'en' ? `Welcome, ${profile.fullName}` : `ಸ್ವಾಗತ, ${profile.fullName}`}
            </p>
            <p className="text-xs text-slate-600">
              {lang === 'en' ? 'Citizen ID:' : 'ನಾಗರಿಕ ID:'}{' '}
              <span className="font-mono font-semibold text-[#0891B2] tabular-nums">
                {profile.citizenCode}
              </span>{' '}
              · {profile.email}
            </p>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('dashboard')}
            className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#0B1E3D] px-4 py-2 text-xs font-semibold text-white hover:bg-[#16325C] whitespace-nowrap shrink-0"
          >
            <LayoutDashboard className="h-3.5 w-3.5 text-cyan-300" />
            <span>{t(UI_TEXT.nav.dashboard, lang)}</span>
          </button>
        </div>
      ) : (
        <DisclaimerBanner lang={lang} />
      )}

      {/* Premium Navy + Royal Blue + Cyan Hero Section */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0A192F] via-[#0F294A] to-[#1E3A8A] text-white shadow-sm">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="p-4 sm:p-8 lg:col-span-7 lg:p-10 flex flex-col justify-center space-y-5 sm:space-y-6">
            <div className="space-y-3">
              <p className="text-xs font-semibold text-cyan-300">
                {t(UI_TEXT.tagline, lang)}
              </p>
              <h1
                className="font-display font-bold tracking-tight text-white leading-[1.15]"
                style={{ fontSize: 'clamp(1.75rem, 3.2vw, 2.75rem)', textWrap: 'balance' }}
              >
                {t(UI_TEXT.home.heroTitle, lang)}
              </h1>
              <p className="max-w-2xl text-sm sm:text-base leading-relaxed text-slate-200">
                {t(UI_TEXT.home.heroSubtitle, lang)}
              </p>
            </div>

            {/* Global Instant Search */}
            <div className="relative max-w-2xl">
              <label htmlFor="home-search" className="sr-only">
                {t(UI_TEXT.actions.searchPlaceholder, lang)}
              </label>
              <div className="relative flex items-center">
                <Search className="pointer-events-none absolute left-3.5 h-4 w-4 text-slate-400" aria-hidden="true" />
                <input
                  id="home-search"
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t(UI_TEXT.actions.searchPlaceholder, lang)}
                  className="h-12 w-full rounded-xl border border-white/20 bg-white/95 backdrop-blur-md pl-10 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-500 focus:border-[#06B6D4] focus:outline-none focus:ring-2 focus:ring-[#06B6D4]"
                />
              </div>

              {query.trim().length > 0 && (
                <div className="mt-2 rounded-xl border border-slate-200 bg-white p-2 text-[#0F172A] shadow-xl">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-slate-100">
                      {searchResults.map((res) => (
                        <li key={`${res.page}-${res.id}`}>
                          <button
                            type="button"
                            onClick={() => {
                              setQuery('');
                              onNavigate(res.page, res.id);
                            }}
                            className="flex w-full items-center justify-between gap-3 rounded-lg px-3 py-2.5 text-left text-sm hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                          >
                            <div className="min-w-0">
                              <p className="font-medium text-[#0B1E3D] truncate">{t(res.title, lang)}</p>
                              <p className="text-xs text-slate-500">{t(res.categoryLabel, lang)}</p>
                            </div>
                            <ArrowRight className="h-4 w-4 shrink-0 text-[#0891B2]" aria-hidden="true" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p className="px-3 py-3 text-sm text-slate-600">{t(UI_TEXT.labels.noResults, lang)}</p>
                  )}
                </div>
              )}
            </div>

            {/* Smart Direct Service Buttons */}
            <div className="flex flex-wrap gap-2">
              {smartShortcuts.map((sc) => (
                <button
                  key={`${sc.page}-${sc.targetId}`}
                  type="button"
                  onClick={() => onNavigate(sc.page, sc.targetId)}
                  className="min-h-[38px] rounded-lg border border-white/15 bg-white/10 backdrop-blur-md px-3 py-1.5 text-xs font-medium text-cyan-100 transition-colors hover:bg-white/20 hover:text-white"
                >
                  {t(sc.label, lang)}
                </button>
              ))}
            </div>

            {/* Primary & Secondary Hero Actions */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-1">
              <button
                type="button"
                onClick={() => onNavigate('rejections')}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg bg-[#06B6D4] px-5 py-2.5 text-sm font-semibold text-[#0A192F] text-center transition-colors hover:bg-[#22D3EE] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>{t(UI_TEXT.home.ctaPrimary, lang)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('status')}
                className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 backdrop-blur-md px-5 py-2.5 text-sm font-semibold text-white text-center transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              >
                <span>{t(UI_TEXT.home.ctaSecondary, lang)}</span>
              </button>
              {!user && (
                <button
                  type="button"
                  onClick={() => onOpenAuth('register')}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-cyan-300/40 bg-transparent px-4 py-2.5 text-sm font-semibold text-cyan-200 text-center transition-colors hover:bg-white/10"
                >
                  <span>{t(UI_TEXT.actions.loginRegister, lang)}</span>
                </button>
              )}
            </div>
          </div>

          {/* Right Media Column */}
          <div className="relative min-h-[190px] sm:min-h-[240px] max-h-[240px] lg:max-h-none lg:col-span-5 bg-[#122B54]">
            {!heroImgFailed ? (
              <img
                src={civicHeroImg}
                alt={lang === 'en' ? 'Vidhana Soudha Bengaluru civic architecture' : 'ಬೆಂಗಳೂರು ವಿಧಾನಸೌಧ ಕಟ್ಟಡ'}
                referrerPolicy="no-referrer"
                onError={() => setHeroImgFailed(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[190px] items-center justify-center p-8 text-center">
                <div className="space-y-2">
                  <Building2 className="mx-auto h-10 w-10 text-cyan-300" aria-hidden="true" />
                  <p className="font-display text-lg font-semibold text-white">Karnataka Civic Guidance</p>
                </div>
              </div>
            )}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A192F]/75 via-transparent to-transparent lg:bg-gradient-to-r lg:from-[#0A192F]/55 lg:via-transparent" />
          </div>
        </div>

        {/* Full-Width 4-Column KPI Strip */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-t border-white/15 bg-[#0A192F]/70 backdrop-blur-md">
          <div className="border-b lg:border-b-0 border-r border-white/10 px-3.5 sm:px-5 py-3.5 sm:py-4">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">31</p>
            <p className="mt-0.5 text-xs text-slate-300">{t(UI_TEXT.home.metrics.districts, lang)}</p>
          </div>
          <div className="border-b lg:border-b-0 lg:border-r border-white/10 px-3.5 sm:px-5 py-3.5 sm:py-4">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">9</p>
            <p className="mt-0.5 text-xs text-slate-300">{t(UI_TEXT.home.metrics.services, lang)}</p>
          </div>
          <div className="border-r border-white/10 px-3.5 sm:px-5 py-3.5 sm:py-4">
            <p className="font-mono text-2xl font-semibold text-cyan-300 tabular-nums">6</p>
            <p className="mt-0.5 text-xs text-slate-300">{t(UI_TEXT.home.metrics.rejectionGuides, lang)}</p>
          </div>
          <div className="px-3.5 sm:px-5 py-3.5 sm:py-4">
            <p className="font-mono text-2xl font-semibold text-white tabular-nums">0</p>
            <p className="mt-0.5 text-xs text-slate-300">{t(UI_TEXT.home.metrics.guestAccess, lang)}</p>
          </div>
        </div>
      </section>

      {/* Guidance Modules Grid */}
      <section className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="font-display text-xl font-bold text-[#0B1E3D]">
            {t(UI_TEXT.home.quickCategoriesTitle, lang)}
          </h2>
          <button
            type="button"
            onClick={() => onNavigate('help')}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#0891B2] hover:text-[#0E7490] rounded"
          >
            <HelpCircle className="h-4 w-4" aria-hidden="true" />
            <span>{t(UI_TEXT.nav.help, lang)}</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {moduleCards.map((card) => {
            const Icon = card.icon;
            return (
              <button
                key={card.page}
                type="button"
                onClick={() => onNavigate(card.page)}
                className="group flex flex-col justify-between rounded-xl border border-slate-200 bg-white/90 backdrop-blur-xs p-5 text-left transition-all hover:border-[#0891B2] hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-cyan-50 to-blue-50 text-[#1D4ED8]">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <span className="text-xs font-medium text-slate-500">{t(card.meta, lang)}</span>
                  </div>
                  <h3 className="font-display text-base font-bold text-[#0B1E3D] group-hover:text-[#0891B2] transition-colors">
                    {t(card.title, lang)}
                  </h3>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {t(card.desc, lang)}
                  </p>
                </div>
                <div className="mt-4 flex items-center gap-1.5 text-xs font-semibold text-[#0891B2]">
                  <span>{t(UI_TEXT.actions.exploreAll, lang)}</span>
                  <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Spotlight Section: Common Rejection Fixes + Safety Commitment */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-100 pb-3">
            <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
              {t(UI_TEXT.home.spotlightTitle, lang)}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('rejections')}
              className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#0891B2] hover:text-[#0E7490] whitespace-nowrap"
            >
              {t(UI_TEXT.actions.exploreAll, lang)}
            </button>
          </div>

          <ul className="divide-y divide-slate-100">
            {REJECTION_GUIDES.slice(0, 4).map((guide) => (
              <li key={guide.id} className="py-3 first:pt-1 last:pb-1">
                <button
                  type="button"
                  onClick={() => onNavigate('rejections', guide.id)}
                  className="flex min-h-[44px] w-full items-start justify-between gap-3 text-left group rounded"
                >
                  <div className="space-y-1 min-w-0">
                    <p className="text-sm font-semibold text-[#0B1E3D] group-hover:text-[#0891B2] transition-colors">
                      {t(guide.remarkTitle, lang)}
                    </p>
                    <p className="text-xs text-slate-500">{t(guide.departmentContext, lang)}</p>
                  </div>
                  <ArrowRight className="mt-1 h-4 w-4 shrink-0 text-slate-400 group-hover:text-[#0891B2]" aria-hidden="true" />
                </button>
              </li>
            ))}
          </ul>
        </div>

        {/* Citizen Safety & Privacy Card */}
        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center gap-2.5 border-b border-slate-100 pb-3">
            <ShieldCheck className="h-5 w-5 text-[#0891B2] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
              {t(UI_TEXT.home.safetyCardTitle, lang)}
            </h2>
          </div>

          <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
            {UI_TEXT.home.safetyPoints.map((pt, i) => (
              <li key={i} className="flex items-start gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#0891B2] mt-0.5 tabular-nums">
                  0{i + 1}.
                </span>
                <span>{t(pt, lang)}</span>
              </li>
            ))}
          </ul>

          <div className="pt-2 flex flex-wrap gap-2">
            <ExternalPortalButton
              url="https://sevasindhu.karnataka.gov.in/"
              label="Seva Sindhu Official"
              lang={lang}
              variant="secondary"
            />
            <ExternalPortalButton
              url="https://nadakacheri.karnataka.gov.in/"
              label="Nadakacheri Official"
              lang={lang}
              variant="secondary"
            />
          </div>
        </div>
      </section>

      {/* Latest Government Notifications + FAQs Preview */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <div className="lg:col-span-7 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <Bell className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {t(UI_TEXT.home.notificationsPreviewTitle, lang)}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('notifications')}
              className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#0891B2] hover:text-[#0E7490] whitespace-nowrap"
            >
              {t(UI_TEXT.actions.exploreAll, lang)}
            </button>
          </div>

          <div className="space-y-3">
            {NOTIFICATIONS_DATA.slice(0, 3).map((item) => (
              <article
                key={item.id}
                className="rounded-lg border border-slate-200 bg-slate-50/50 p-3.5 sm:p-4 space-y-2"
              >
                <p className="text-xs text-slate-500">
                  {item.officialSource} · {item.dateLabel}
                </p>
                <h3 className="text-sm font-semibold text-[#0B1E3D] leading-snug">
                  {t(item.title, lang)}
                </h3>
                {isSafeExternalUrl(item.officialUrl) && (
                  <a
                    href={item.officialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-semibold text-[#0891B2] hover:text-[#0E7490]"
                  >
                    <span>{t(UI_TEXT.actions.openOfficialPortal, lang)}</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                )}
              </article>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5 rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div className="flex items-center gap-2">
              <HelpCircle className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {lang === 'en' ? 'Frequently Asked Questions' : 'ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೋತ್ತರಗಳು'}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('help')}
              className="inline-flex min-h-[36px] items-center text-sm font-medium text-[#0891B2] hover:text-[#0E7490] whitespace-nowrap"
            >
              {t(UI_TEXT.actions.exploreAll, lang)}
            </button>
          </div>

          <ul className="divide-y divide-slate-100">
            {HELP_FAQS.slice(0, 3).map((faq) => (
              <li key={faq.id} className="py-3 first:pt-1 last:pb-1 space-y-1">
                <p className="text-sm font-semibold text-[#0B1E3D]">{t(faq.question, lang)}</p>
                <p className="text-xs leading-relaxed text-slate-600 line-clamp-2">
                  {t(faq.answer, lang)}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}
