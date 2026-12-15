import { ChevronDown, ChevronUp, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { ChecklistBox } from '../components/ChecklistBox';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { GOVT_SERVICES } from '../data/services';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, ServiceCategory } from '../types';

interface ServicesPageProps {
  lang: Language;
  highlightId?: string | null;
}

const CATEGORIES: Array<'all' | ServiceCategory> = ['all', 'certificates', 'property', 'welfare', 'transport'];

const CATEGORY_LABELS: Record<'all' | ServiceCategory, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  certificates: { en: 'Certificates', kn: 'ಪ್ರಮಾಣಪತ್ರಗಳು' },
  property: { en: 'Property & Land', kn: 'ಆಸ್ತಿ ಮತ್ತು ಭೂಮಿ' },
  welfare: { en: 'Ration & Pensions', kn: 'ರೇಷನ್ ಮತ್ತು ಪಿಂಚಣಿ' },
  transport: { en: 'Transport & RTO', kn: 'ಸಾರಿಗೆ ಮತ್ತು RTO' },
};

export function ServicesPage({ lang, highlightId }: ServicesPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<'all' | ServiceCategory>('all');
  const [expandedId, setExpandedId] = useState<string | null>(highlightId ?? GOVT_SERVICES[0].id);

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

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.services, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Document checklists, Sakala timelines, application steps, and common rejection causes for Karnataka citizen certificates, e-Khata, Ration Cards, and RTO services.',
              kn: 'ಕರ್ನಾಟಕ ನಾಗರಿಕ ಪ್ರಮಾಣಪತ್ರಗಳು, ಇ-ಖಾತಾ, ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಸಾರಿಗೆ ಸೇವೆಗಳಿಗೆ ದಾಖಲೆ ಪಟ್ಟಿ, ಸಕಾಲ ಅವಧಿ, ಅರ್ಜಿ ಹಂತಗಳು ಮತ್ತು ತಿರಸ್ಕಾರ ಕಾರಣಗಳು.',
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
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1" role="tablist">
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setCategory(cat)}
                className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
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
        <div className="space-y-4">
          {filtered.map((srv) => {
            const isOpen = expandedId === srv.id;
            return (
              <article
                key={srv.id}
                className={`rounded-xl border bg-white transition-colors ${
                  isOpen ? 'border-[#0891B2]' : 'border-slate-200'
                }`}
              >
                <div className="p-5 sm:p-6">
                  <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                    <div className="space-y-1.5 max-w-3xl">
                      <p className="text-xs text-slate-500">
                        {t(CATEGORY_LABELS[srv.category], lang)} · {t(srv.department, lang)}
                      </p>
                      <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1E3D]">
                        {t(srv.name, lang)}
                      </h2>
                      <p className="text-sm leading-relaxed text-slate-600">
                        {t(srv.summary, lang)}
                      </p>
                      <p className="pt-1 text-xs text-slate-500">
                        <span className="font-semibold text-slate-700">{t(UI_TEXT.labels.timeline, lang)}:</span>{' '}
                        {t(srv.timeline, lang)} ·{' '}
                        <span className="font-semibold text-slate-700">{t(UI_TEXT.labels.fee, lang)}:</span>{' '}
                        {t(srv.feeEstimate, lang)}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                      <button
                        type="button"
                        onClick={() => setExpandedId(isOpen ? null : srv.id)}
                        aria-expanded={isOpen}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-sm font-medium text-[#0B1E3D] hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
                      >
                        <span>
                          {isOpen
                            ? t(UI_TEXT.actions.hideDetails, lang)
                            : t(UI_TEXT.actions.viewChecklist, lang)}
                        </span>
                        {isOpen ? (
                          <ChevronUp className="h-4 w-4" aria-hidden="true" />
                        ) : (
                          <ChevronDown className="h-4 w-4" aria-hidden="true" />
                        )}
                      </button>

                      <ExternalPortalButton
                        url={srv.officialPortalUrl}
                        label={srv.officialPortalName}
                        lang={lang}
                      />
                      <button
                        type="button"
                        onClick={() => { window.location.hash = 'status'; }}
                        className="inline-flex min-h-[42px] items-center justify-center rounded-lg border border-[#0891B2] bg-cyan-50 px-4 py-2 text-sm font-semibold text-[#0B1E3D] hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                      >
                        {lang === 'en' ? 'Check Application Status' : 'ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ'}
                      </button>
                    </div>
                  </div>

                  {isOpen && (
                    <div className="mt-6 border-t border-slate-100 pt-6 grid grid-cols-1 lg:grid-cols-12 gap-6">
                      <div className="lg:col-span-6 space-y-5">
                        <ChecklistBox
                          storageKey={`srv_${srv.id}`}
                          items={srv.documents}
                          lang={lang}
                        />

                        <div className="space-y-2">
                          <h3 className="text-sm font-semibold text-[#0B1E3D]">
                            {t(UI_TEXT.labels.eligibility, lang)}
                          </h3>
                          <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                            {srv.eligibility.map((item, idx) => (
                              <li key={idx}>{t(item, lang)}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="lg:col-span-6 space-y-5">
                        <div className="space-y-2">
                          <h3 className="text-sm font-semibold text-[#0B1E3D]">
                            {t(UI_TEXT.labels.applicationSteps, lang)}
                          </h3>
                          <ol className="space-y-2 text-sm text-slate-700">
                            {srv.steps.map((step, idx) => (
                              <li key={idx} className="flex items-start gap-2.5">
                                <span className="font-mono text-xs font-semibold text-[#0891B2] mt-0.5 tabular-nums">
                                  0{idx + 1}.
                                </span>
                                <span>{t(step, lang)}</span>
                              </li>
                            ))}
                          </ol>
                        </div>

                        <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 space-y-2">
                          <h3 className="text-sm font-semibold text-[#0B1E3D]">
                            {t(UI_TEXT.labels.commonRejections, lang)}
                          </h3>
                          <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                            {srv.commonRejections.map((rej, idx) => (
                              <li key={idx}>{t(rej, lang)}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
