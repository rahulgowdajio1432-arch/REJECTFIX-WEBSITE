import { ArrowLeft } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ChecklistBox } from '../components/ChecklistBox';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { useAuth } from '../context/AuthContext';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId, ScholarshipCategory } from '../types';

interface ScholarshipsPageProps {
  lang: Language;
  highlightId?: string | null;
  onSelectScholarship?: (id: string | null) => void;
  onNavigate?: (page: PageId, targetId?: string) => void;
}

const CATEGORIES: Array<'all' | ScholarshipCategory> = ['all', 'state', 'central', 'minority', 'special'];

const CATEGORY_LABELS: Record<'all' | ScholarshipCategory, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  state: { en: 'SSP State Schemes', kn: 'SSP ರಾಜ್ಯ ಯೋಜನೆಗಳು' },
  central: { en: 'NSP Central Schemes', kn: 'NSP ಕೇಂದ್ರ ಯೋಜನೆಗಳು' },
  minority: { en: 'Minority Welfare', kn: 'ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ' },
  special: { en: 'Vidyasiri & Prize Money', kn: 'ವಿದ್ಯಾಸಿರಿ ಮತ್ತು ಪ್ರೋತ್ಸಾಹಧನ' },
};

export function ScholarshipsPage({
  lang,
  highlightId,
  onSelectScholarship,
  onNavigate,
}: ScholarshipsPageProps) {
  const { user, recordRecentItem } = useAuth();
  const [category, setCategory] = useState<'all' | ScholarshipCategory>('all');
  const [focusedId, setFocusedId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    setFocusedId(highlightId ?? null);
  }, [highlightId]);

  useEffect(() => {
    if (focusedId && user) {
      void recordRecentItem(`scholarship:${focusedId}`);
    }
  }, [focusedId, user, recordRecentItem]);

  const filtered = useMemo(() => {
    if (focusedId) {
      return SCHOLARSHIPS_DATA.filter((item) => item.id === focusedId);
    }
    return SCHOLARSHIPS_DATA.filter((item) => category === 'all' || item.category === category);
  }, [category, focusedId]);

  return (
    <div className="space-y-6">
      {focusedId && (
        <button
          type="button"
          onClick={() => {
            setFocusedId(null);
            onSelectScholarship?.(null);
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4 text-[#0891B2]" />
          <span>{lang === 'en' ? 'View All Scholarships' : 'ಎಲ್ಲಾ ವಿದ್ಯಾರ್ಥಿವೇತನಗಳನ್ನು ನೋಡಿ'}</span>
        </button>
      )}

      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.scholarships, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Guidance for Karnataka SSP (Pre-Matric & Post-Matric), National Scholarship Portal (NSP), Minority Welfare (DOM), and Vidyasiri schemes—with NPCI bank seeding and e-Attestation checklists.',
              kn: 'ಕರ್ನಾಟಕ SSP (ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ಮತ್ತು ನಂತರ), ರಾಷ್ಟ್ರೀಯ ವಿದ್ಯಾರ್ಥಿವೇತನ (NSP), ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ (DOM) ಹಾಗೂ ವಿದ್ಯಾಸಿರಿ ಯೋಜನೆಗಳ ಮಾರ್ಗದರ್ಶನ.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} compact />

      {!focusedId && (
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
      )}

      <div className="space-y-5">
        {filtered.map((item) => (
          <article
            key={item.id}
            className={`rounded-xl border bg-white p-4 sm:p-6 space-y-5 ${
              focusedId === item.id ? 'border-[#0891B2]' : 'border-slate-200'
            }`}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs text-slate-500">
                  {t(item.provider, lang)} · {t(item.statusLabel, lang)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFocusedId(item.id);
                    onSelectScholarship?.(item.id);
                  }}
                  className="text-left hover:text-[#0891B2] transition-colors"
                >
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1E3D] hover:text-[#0891B2]">
                    {t(item.name, lang)}
                  </h2>
                </button>
                <p className="text-sm font-medium text-[#0891B2]">
                  {t(item.amountOrBenefit, lang)}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full md:w-auto">
                <ExternalPortalButton
                  url={item.officialPortalUrl}
                  label={item.officialPortalName}
                  lang={lang}
                />
                <button
                  type="button"
                  onClick={() => {
                    if (onNavigate) {
                      onNavigate('status');
                    } else {
                      window.location.hash = 'status';
                    }
                  }}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center rounded-lg border border-[#0891B2] bg-cyan-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1E3D] text-center hover:bg-cyan-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                >
                  {lang === 'en' ? 'Check Application Status' : 'ಅರ್ಜಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-slate-100 pt-5">
              <div className="lg:col-span-6">
                <ChecklistBox
                  storageKey={`sch_${item.id}`}
                  items={item.documents}
                  lang={lang}
                />
              </div>

              <div className="lg:col-span-6 space-y-4">
                <div className="space-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1E3D]">
                    {t(UI_TEXT.labels.eligibility, lang)}
                  </h3>
                  <ul className="space-y-1.5 text-sm text-slate-600 list-disc pl-5">
                    {item.eligibility.map((el, i) => (
                      <li key={i}>{t(el, lang)}</li>
                    ))}
                  </ul>
                </div>

                <div className="rounded-xl border border-cyan-200/80 bg-cyan-50/50 p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1E3D]">
                    {lang === 'en' ? 'Prevent Scholarship Rejections' : 'ವಿದ್ಯಾರ್ಥಿವೇತನ ತಿರಸ್ಕಾರ ತಡೆಯಲು ಕ್ರಮಗಳು'}
                  </h3>
                  <ul className="space-y-1.5 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                    {item.rejectionPrevention.map((tip, i) => (
                      <li key={i}>{t(tip, lang)}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
