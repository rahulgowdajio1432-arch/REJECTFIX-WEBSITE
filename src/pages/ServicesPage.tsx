import { ArrowLeft, Bookmark, CheckCircle2, ExternalLink, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ChecklistBox } from '../components/ChecklistBox';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { useAuth } from '../context/AuthContext';
import { GOVT_SERVICES } from '../data/services';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, ServiceCategory } from '../types';
import { isSafeExternalUrl } from '../utils/security';

interface ServicesPageProps {
  lang: Language;
  highlightId?: string | null;
  onSelectService?: (serviceId: string | null) => void;
  onOpenAuth?: (mode: 'login' | 'register') => void;
}

const CATEGORIES: Array<'all' | ServiceCategory> = ['all', 'certificates', 'property', 'welfare', 'transport'];

const CATEGORY_LABELS: Record<'all' | ServiceCategory, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  certificates: { en: 'Certificates', kn: 'ಪ್ರಮಾಣಪತ್ರಗಳು' },
  property: { en: 'Property & Land', kn: 'ಆಸ್ತಿ ಮತ್ತು ಭೂಮಿ' },
  welfare: { en: 'Ration & Pensions', kn: 'ರೇಷನ್ ಮತ್ತು ಪಿಂಚಣಿ' },
  transport: { en: 'Transport & RTO', kn: 'ಸಾರಿಗೆ ಮತ್ತು RTO' },
};

export function ServicesPage({
  lang,
  highlightId,
  onSelectService,
  onOpenAuth,
}: ServicesPageProps) {
  const { user, profile, toggleSavedService, recordRecentItem } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [activeId, setActiveId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    setActiveId(highlightId ?? null);
  }, [highlightId]);

  const activeService = useMemo(
    () => GOVT_SERVICES.find((s) => s.id === activeId) ?? null,
    [activeId]
  );

  useEffect(() => {
    if (activeService && user) {
      void recordRecentItem(`service:${activeService.id}`);
    }
  }, [activeService, user, recordRecentItem]);

  const openService = (id: string) => {
    setActiveId(id);
    onSelectService?.(id);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const closeService = () => {
    setActiveId(null);
    onSelectService?.(null);
  };

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return GOVT_SERVICES.filter((srv) => {
      const matchCat = category === 'all' || srv.category === category;
      const matchQuery =
        !q ||
        srv.name.en.toLowerCase().includes(q) ||
        srv.name.kn.toLowerCase().includes(q) ||
        srv.summary.en.toLowerCase().includes(q) ||
        srv.department.en.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, category]);

  // Dedicated Service Guidance Page when a specific service is opened
  if (activeService) {
    const isSaved = profile?.savedServiceIds.includes(activeService.id) ?? false;

    const handleSaveClick = () => {
      if (!user) {
        onOpenAuth?.('login');
        return;
      }
      void toggleSavedService(activeService.id);
    };

    return (
      <div className="space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <button
            type="button"
            onClick={closeService}
            className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50"
          >
            <ArrowLeft className="h-4 w-4 text-[#0891B2]" />
            <span>{t(UI_TEXT.actions.hideDetails, lang)}</span>
          </button>

          <button
            type="button"
            onClick={handleSaveClick}
            className={`inline-flex min-h-[40px] items-center gap-2 rounded-lg border px-4 py-1.5 text-xs sm:text-sm font-semibold transition-colors ${
              isSaved
                ? 'border-[#0891B2] bg-cyan-50 text-[#0891B2]'
                : 'border-slate-200 bg-white text-[#0B1E3D] hover:border-[#0891B2]'
            }`}
          >
            <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#0891B2]' : ''}`} />
            <span>{isSaved ? t(UI_TEXT.actions.savedService, lang) : t(UI_TEXT.actions.saveService, lang)}</span>
          </button>
        </div>

        <DisclaimerBanner lang={lang} compact />

        {/* 1. Service Information Header */}
        <section className="rounded-2xl border border-slate-200 bg-gradient-to-br from-[#0B1E3D] to-[#1E3A8A] p-4 sm:p-8 text-white space-y-4">
          <p className="text-xs font-medium text-cyan-300">
            {t(UI_TEXT.nav.services, lang)} / {t(CATEGORY_LABELS[activeService.category], lang)} · {t(activeService.department, lang)}
          </p>
          <h1 className="font-display text-xl sm:text-3xl font-bold text-white">
            {t(activeService.name, lang)}
          </h1>
          <p className="max-w-3xl text-sm sm:text-base leading-relaxed text-slate-200">
            {t(activeService.summary, lang)}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 max-w-2xl">
            <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-3">
              <p className="text-[11px] text-cyan-200">{t(UI_TEXT.labels.timeline, lang)}</p>
              <p className="text-sm font-semibold text-white">{t(activeService.timeline, lang)}</p>
            </div>
            <div className="rounded-xl border border-white/15 bg-white/10 backdrop-blur-md px-4 py-3">
              <p className="text-[11px] text-cyan-200">{t(UI_TEXT.labels.fee, lang)}</p>
              <p className="text-sm font-semibold text-white">{t(activeService.feeEstimate, lang)}</p>
            </div>
          </div>

          {/* 5. Official Apply Link & 6. Check Application Status Link */}
          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5 sm:gap-3 pt-2">
            <ExternalPortalButton
              url={activeService.officialPortalUrl}
              label={`${t(UI_TEXT.actions.openOfficialPortal, lang)} (${activeService.officialPortalName})`}
              lang={lang}
            />
            {activeService.statusCheckUrl && isSafeExternalUrl(activeService.statusCheckUrl) && (
              <a
                href={activeService.statusCheckUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white text-center hover:bg-white/20"
              >
                <span className="min-w-0 break-words leading-snug">
                  {activeService.statusCheckLabel
                    ? t(activeService.statusCheckLabel, lang)
                    : t(UI_TEXT.actions.checkStatusOfficial, lang)}
                </span>
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </a>
            )}
          </div>
        </section>

        {/* 2. Eligibility & 3. Required Documents */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 space-y-6">
            <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                01. {t(UI_TEXT.labels.eligibility, lang)}
              </h2>
              <ul className="space-y-2 text-sm text-slate-700 list-disc pl-5">
                {activeService.eligibility.map((item, idx) => (
                  <li key={idx}>{t(item, lang)}</li>
                ))}
              </ul>
            </section>

            <section className="rounded-xl border border-slate-200 bg-white p-4 sm:p-6 space-y-4">
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                02. {t(UI_TEXT.labels.applicationSteps, lang)}
              </h2>
              <ol className="space-y-2.5 text-sm text-slate-700">
                {activeService.steps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-[#0891B2] mt-0.5 tabular-nums">
                      0{idx + 1}.
                    </span>
                    <span>{t(step, lang)}</span>
                  </li>
                ))}
              </ol>
            </section>
          </div>

          {/* 3. Required Documents Checklist & 7. Rejection Reasons and Solutions */}
          <div className="lg:col-span-6 space-y-6">
            <ChecklistBox
              storageKey={`srv_${activeService.id}`}
              items={activeService.documents}
              lang={lang}
              title={`03. ${t(UI_TEXT.labels.documentsChecklist, lang)}`}
            />

            <section className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 sm:p-6 space-y-3">
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                04. {lang === 'en' ? 'Rejection Reasons & Solutions' : 'ತಿರಸ್ಕಾರ ಕಾರಣಗಳು ಮತ್ತು ಪರಿಹಾರಗಳು'}
              </h2>
              {activeService.rejectionSolutions && activeService.rejectionSolutions.length > 0 ? (
                <div className="space-y-3">
                  {activeService.rejectionSolutions.map((rs, idx) => (
                    <div key={idx} className="rounded-lg border border-amber-200 bg-white p-3.5 space-y-1.5">
                      <p className="text-xs font-bold text-[#0B1E3D]">{t(rs.reason, lang)}</p>
                      <p className="flex items-start gap-2 text-xs leading-relaxed text-slate-700">
                        <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#0891B2]" />
                        <span>{t(rs.solution, lang)}</span>
                      </p>
                    </div>
                  ))}
                </div>
              ) : (
                <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                  {activeService.commonRejections.map((rej, idx) => (
                    <li key={idx}>{t(rej, lang)}</li>
                  ))}
                </ul>
              )}
            </section>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.services, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Select any Karnataka government service below to open its dedicated guidance page—including eligibility, document checklists, official apply & status links, and rejection solutions.',
              kn: 'ಸಂಪೂರ್ಣ ಅರ್ಹತೆ, ದಾಖಲೆ ಪಟ್ಟಿ, ಅಧಿಕೃತ ಅರ್ಜಿ ಮತ್ತು ಸ್ಥಿತಿ ಲಿಂಕ್‌ಗಳು ಹಾಗೂ ತಿರಸ್ಕಾರ ಪರಿಹಾರಗಳನ್ನು ನೋಡಲು ಕೆಳಗಿನ ಯಾವುದೇ ಸರ್ಕಾರಿ ಸೇವೆಯನ್ನು ಆಯ್ಕೆ ಮಾಡಿ.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} compact />

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'en' ? 'Search Income, Caste, e-Khata, Ration Card...' : 'ಆದಾಯ, ಜಾತಿ, ಇ-ಖಾತಾ, ರೇಷನ್ ಕಾರ್ಡ್ ಹುಡುಕಿ...'}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`min-h-[38px] rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                  active ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600 hover:text-[#0B1E3D]'
                }`}
              >
                {t(CATEGORY_LABELS[cat], lang)}
              </button>
            );
          })}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t(UI_TEXT.labels.noResults, lang)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((srv) => {
            const isSaved = profile?.savedServiceIds.includes(srv.id) ?? false;
            return (
              <article
                key={srv.id}
                className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-6 transition-colors hover:border-[#0891B2]"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="text-xs text-slate-500 min-w-0">
                      {t(CATEGORY_LABELS[srv.category], lang)} · {t(srv.department, lang)}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        if (!user) {
                          onOpenAuth?.('login');
                          return;
                        }
                        void toggleSavedService(srv.id);
                      }}
                      aria-label={isSaved ? 'Remove from saved services' : 'Save service'}
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-400 hover:bg-slate-50 hover:text-[#0891B2] -mr-2 -mt-2"
                    >
                      <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-[#0891B2] text-[#0891B2]' : ''}`} />
                    </button>
                  </div>

                  <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                    {t(srv.name, lang)}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-600">
                    {t(srv.summary, lang)}
                  </p>
                  <p className="text-xs text-slate-500 pt-1">
                    {t(srv.timeline, lang)} · {t(srv.feeEstimate, lang)}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100 flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openService(srv.id)}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg bg-[#0B1E3D] px-4 py-2 text-xs sm:text-sm font-semibold text-white text-center hover:bg-[#16325C]"
                  >
                    {t(UI_TEXT.actions.viewChecklist, lang)}
                  </button>

                  <ExternalPortalButton
                    url={srv.officialPortalUrl}
                    label={srv.officialPortalName}
                    lang={lang}
                    variant="secondary"
                  />
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
