import { ArrowLeft } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { ChecklistBox } from '../components/ChecklistBox';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { useAuth } from '../context/AuthContext';
import { EXAMS_DATA } from '../data/exams';
import { UI_TEXT, t } from '../i18n/translations';
import { ExamCategory, Language, PageId } from '../types';

interface ExamsPageProps {
  lang: Language;
  highlightId?: string | null;
  onSelectExam?: (id: string | null) => void;
  onNavigate?: (page: PageId, targetId?: string) => void;
}

const CATEGORIES: Array<'all' | ExamCategory> = ['all', 'karnataka', 'central', 'banking', 'railway'];

const CATEGORY_LABELS: Record<'all' | ExamCategory, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  karnataka: { en: 'Karnataka (KPSC / KEA / Police)', kn: 'ಕರ್ನಾಟಕ (KPSC / KEA / ಪೊಲೀಸ್)' },
  central: { en: 'Central (UPSC / SSC)', kn: 'ಕೇಂದ್ರ (UPSC / SSC)' },
  banking: { en: 'Banking (IBPS / SBI)', kn: 'ಬ್ಯಾಂಕಿಂಗ್ (IBPS / SBI)' },
  railway: { en: 'Railway (RRB)', kn: 'ರೈಲ್ವೆ (RRB)' },
};

export function ExamsPage({ lang, highlightId, onSelectExam, onNavigate }: ExamsPageProps) {
  const { user, recordRecentItem } = useAuth();
  const [category, setCategory] = useState<'all' | ExamCategory>('all');
  const [focusedId, setFocusedId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    setFocusedId(highlightId ?? null);
  }, [highlightId]);

  useEffect(() => {
    if (focusedId && user) {
      void recordRecentItem(`exam:${focusedId}`);
    }
  }, [focusedId, user, recordRecentItem]);

  const filtered = useMemo(() => {
    if (focusedId) {
      return EXAMS_DATA.filter((ex) => ex.id === focusedId);
    }
    return EXAMS_DATA.filter((ex) => category === 'all' || ex.category === category);
  }, [category, focusedId]);

  return (
    <div className="space-y-6">
      {focusedId && (
        <button
          type="button"
          onClick={() => {
            setFocusedId(null);
            onSelectExam?.(null);
          }}
          className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-slate-200 bg-white px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#0B1E3D] hover:bg-slate-50"
        >
          <ArrowLeft className="h-4 w-4 text-[#0891B2]" />
          <span>{lang === 'en' ? 'View All Exams & Recruitment' : 'ಎಲ್ಲಾ ಪರೀಕ್ಷೆಗಳನ್ನು ನೋಡಿ'}</span>
        </button>
      )}

      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.exams, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Application guidance for KPSC, KEA, Karnataka Police, UPSC, SSC, Banking, and Railway exams—focusing on OTR accuracy, State vs Central certificate formats, and photo/signature compliance.',
              kn: 'KPSC, KEA, ಕರ್ನಾಟಕ ಪೊಲೀಸ್, UPSC, SSC, ಬ್ಯಾಂಕಿಂಗ್ ಮತ್ತು ರೈಲ್ವೆ ಪರೀಕ್ಷೆಗಳಿಗೆ ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ—OTR ನಿಖರತೆ, ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ಪ್ರಮಾಣಪತ್ರ ನಮೂನೆ ಹಾಗೂ ಫೋಟೋ ನಿಯಮಗಳು.',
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
        {filtered.map((exam) => (
          <article
            key={exam.id}
            className={`rounded-xl border bg-white p-4 sm:p-6 space-y-5 ${
              focusedId === exam.id ? 'border-[#0891B2]' : 'border-slate-200'
            }`}
          >
            <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
              <div className="space-y-1.5 max-w-3xl">
                <p className="text-xs text-slate-500">
                  {t(exam.conductingBody, lang)} · {t(exam.frequency, lang)}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFocusedId(exam.id);
                    onSelectExam?.(exam.id);
                  }}
                  className="text-left"
                >
                  <h2 className="font-display text-lg sm:text-xl font-bold text-[#0B1E3D] hover:text-[#0891B2]">
                    {t(exam.name, lang)}
                  </h2>
                </button>
                <p className="text-sm text-slate-600">{t(exam.eligibilitySummary, lang)}</p>
              </div>
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-2 w-full md:w-auto">
                <ExternalPortalButton
                  url={exam.officialPortalUrl}
                  label={exam.officialPortalName}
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
                  {lang === 'en' ? 'Check Application / Exam Status' : 'ಅರ್ಜಿ / ಪರೀಕ್ಷೆ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ'}
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 border-t border-slate-100 pt-5">
              <div className="lg:col-span-6">
                <ChecklistBox
                  storageKey={`exam_${exam.id}`}
                  items={exam.documentsRequired}
                  lang={lang}
                />
              </div>

              <div className="lg:col-span-6">
                <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-4 space-y-2">
                  <h3 className="text-sm font-semibold text-[#0B1E3D]">
                    {lang === 'en' ? 'Common Exam Form Rejection Pitfalls' : 'ಪರೀಕ್ಷಾ ಅರ್ಜಿ ತಿರಸ್ಕಾರವಾಗುವ ಸಾಮಾನ್ಯ ತಪ್ಪುಗಳು'}
                  </h3>
                  <ul className="space-y-2 text-xs leading-relaxed text-slate-700 list-disc pl-4">
                    {exam.keyPitfalls.map((pit, idx) => (
                      <li key={idx}>{t(pit, lang)}</li>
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
