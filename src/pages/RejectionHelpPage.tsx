import { AlertTriangle, FileCheck2, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import deskChecklistImg from '../assets/images/document_checklist_desk_1797344876404.webp';
import { ChecklistBox } from '../components/ChecklistBox';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { useAuth } from '../context/AuthContext';
import { REJECTION_GUIDES } from '../data/rejections';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';

interface RejectionHelpPageProps {
  lang: Language;
  highlightId?: string | null;
  onNavigate?: (page: PageId, targetId?: string) => void;
}

type RejectionCat = 'all' | 'certificates' | 'scholarships' | 'property' | 'exams';

const CAT_LABELS: Record<RejectionCat, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  certificates: { en: 'Certificates', kn: 'ಪ್ರಮಾಣಪತ್ರಗಳು' },
  scholarships: { en: 'SSP / Scholarships', kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ' },
  property: { en: 'e-Khata / Property', kn: 'ಇ-ಖಾತಾ / ಆಸ್ತಿ' },
  exams: { en: 'Exams', kn: 'ಪರೀಕ್ಷೆಗಳು' },
};

export function RejectionHelpPage({ lang, highlightId, onNavigate }: RejectionHelpPageProps) {
  const { user, recordRecentItem } = useAuth();
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<RejectionCat>('all');
  const [imgFailed, setImgFailed] = useState(false);

  useEffect(() => {
    if (highlightId && user) {
      void recordRecentItem(`rejection:${highlightId}`);
    }
  }, [highlightId, user, recordRecentItem]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return REJECTION_GUIDES.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchQuery =
        !q ||
        item.remarkTitle.en.toLowerCase().includes(q) ||
        item.remarkTitle.kn.toLowerCase().includes(q) ||
        item.rootCause.en.toLowerCase().includes(q) ||
        item.departmentContext.en.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, category]);

  return (
    <div className="space-y-6">
      {/* Editorial Intro Split */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-12 lg:items-stretch">
          <div className="p-4 sm:p-8 lg:col-span-7 flex flex-col justify-center space-y-3">
            <p className="text-xs font-medium text-[#0891B2]">
              {t(UI_TEXT.nav.rejections, lang)}
            </p>
            <h1 className="font-display text-xl sm:text-3xl font-bold text-[#0B1E3D]" style={{ textWrap: 'balance' }}>
              {lang === 'en'
                ? 'Understand Why Your Application Was Rejected and Fix It Properly'
                : 'ನಿಮ್ಮ ಅರ್ಜಿ ಏಕೆ ತಿರಸ್ಕೃತಗೊಂಡಿದೆ ಎಂದು ತಿಳಿದು ಸರಿಯಾಗಿ ಸರಿಪಡಿಸಿ'}
            </h1>
            <p className="text-sm leading-relaxed text-slate-600">
              {lang === 'en'
                ? 'Search official rejection remarks—from name spelling mismatches and wrong hobli selection to SSP NPCI bank seeding failures—and complete the corrective checklist before paying fees again.'
                : 'ಹೆಸರಿನ ವ್ಯತ್ಯಾಸ, ತಪ್ಪಾದ ಹೋಬಳಿ ಆಯ್ಕೆ, SSP ಬ್ಯಾಂಕ್ NPCI ವಿಫಲತೆ ಅಥವಾ ಇ-ಖಾತಾ ದೋಷಗಳಂತಹ ತಿರಸ್ಕಾರ ಕಾರಣಗಳನ್ನು ಹುಡುಕಿ, ಮರು ಅರ್ಜಿಗೆ ಮುನ್ನ ದಾಖಲೆ ಸಿದ್ಧತೆ ಪೂರ್ಣಗೊಳಿಸಿ.'}
            </p>
          </div>
          <div className="relative min-h-[180px] sm:min-h-[200px] max-h-[240px] lg:max-h-none lg:col-span-5 bg-slate-100">
            {!imgFailed ? (
              <img
                src={deskChecklistImg}
                alt={lang === 'en' ? 'Organized document review desk' : 'ದಾಖಲೆ ಪರಿಶೀಲನೆ ಮೇಜು'}
                referrerPolicy="no-referrer"
                onError={() => setImgFailed(true)}
                className="h-full w-full object-cover lg:h-full"
              />
            ) : (
              <div className="flex h-full min-h-[180px] items-center justify-center p-6 text-slate-500">
                <FileCheck2 className="h-10 w-10 text-[#0891B2]" aria-hidden="true" />
              </div>
            )}
          </div>
        </div>
      </section>

      <DisclaimerBanner lang={lang} compact />

      {/* Search & Category Tabs */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search remark (Name mismatch, NPCI, Hobli, e-Khata, Photo)...'
                : 'ತಿರಸ್ಕಾರ ಕಾರಣ ಹುಡುಕಿ (ಹೆಸರು, NPCI, ಹೋಬಳಿ, ಇ-ಖಾತಾ)...'
            }
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist">
          {(['all', 'certificates', 'scholarships', 'property', 'exams'] as RejectionCat[]).map((cat) => {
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
                {t(CAT_LABELS[cat], lang)}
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
        <div className="space-y-5">
          {filtered.map((guide) => (
            <article
              key={guide.id}
              className={`rounded-xl border bg-white p-4 sm:p-6 space-y-5 ${
                highlightId === guide.id ? 'border-[#0891B2]' : 'border-slate-200'
              }`}
            >
              <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
                <div className="space-y-1.5 max-w-3xl">
                  <p className="text-xs text-slate-500">
                    {t(CAT_LABELS[guide.category], lang)} · {t(guide.departmentContext, lang)}
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      if (user) void recordRecentItem(`rejection:${guide.id}`);
                    }}
                    className="flex items-start gap-2.5 text-left rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                  >
                    <AlertTriangle className="mt-1 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
                    <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1E3D] hover:text-[#0891B2]">
                      {t(guide.remarkTitle, lang)}
                    </h2>
                  </button>
                </div>
                <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full md:w-auto">
                  <ExternalPortalButton
                    url={guide.officialPortalUrl}
                    label={guide.officialPortalName}
                    lang={lang}
                    variant="secondary"
                  />
                  <button
                    type="button"
                    onClick={() => {
                      if (onNavigate) {
                        onNavigate('status');
                      } else {
                        window.location.hash = 'status';
                        window.scrollTo({ top: 0, behavior: 'smooth' });
                      }
                    }}
                    className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg border border-[#0891B2] bg-cyan-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1E3D] text-center hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                  >
                    {lang === 'en' ? 'Check Application Status' : 'ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ'}
                  </button>
                </div>
              </div>

              <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-1">
                <h3 className="text-xs font-semibold text-[#0B1E3D]">
                  {t(UI_TEXT.labels.rootCause, lang)}
                </h3>
                <p className="text-sm leading-relaxed text-slate-700">
                  {t(guide.rootCause, lang)}
                </p>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-6 space-y-4">
                  <h3 className="text-sm font-semibold text-[#0B1E3D]">
                    {t(UI_TEXT.labels.fixSteps, lang)}
                  </h3>
                  <ol className="space-y-2.5 text-sm text-slate-700">
                    {guide.correctionSteps.map((step, i) => (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="font-mono text-xs font-semibold text-[#0891B2] mt-0.5 tabular-nums">
                          0{i + 1}.
                        </span>
                        <span>{t(step, lang)}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="pt-2 text-xs text-slate-600">
                    <span className="font-semibold text-[#0B1E3D]">{t(UI_TEXT.labels.appealChannel, lang)}:</span>{' '}
                    {t(guide.appealChannel, lang)}
                  </p>
                </div>

                <div className="lg:col-span-6">
                  <ChecklistBox
                    storageKey={`rej_${guide.id}`}
                    items={guide.checklist}
                    lang={lang}
                    title={lang === 'en' ? 'Re-Application Readiness Checklist' : 'ಮರು ಅರ್ಜಿ ಸಿದ್ಧತಾ ಪಟ್ಟಿ'}
                  />
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
