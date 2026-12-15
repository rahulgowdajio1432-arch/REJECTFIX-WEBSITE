import { ExternalLink, Info, Search } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { STATUS_PORTALS } from '../data/statusPortals';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';
import { isSafeExternalUrl } from '../utils/security';

interface StatusDirectoryPageProps {
  lang: Language;
}

type StatusCategory = 'all' | 'citizen' | 'scholarship' | 'land' | 'exam';

const CAT_LABELS: Record<StatusCategory, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  citizen: { en: 'Certificates & Ration', kn: 'ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ರೇಷನ್' },
  scholarship: { en: 'Scholarships', kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ' },
  land: { en: 'Land & e-Khata', kn: 'ಭೂಮಿ ಮತ್ತು ಇ-ಖಾತಾ' },
  exam: { en: 'Exams', kn: 'ಪರೀಕ್ಷೆಗಳು' },
};

export function StatusDirectoryPage({ lang }: StatusDirectoryPageProps) {
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<StatusCategory>('all');

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return STATUS_PORTALS.filter((item) => {
      const matchCat = category === 'all' || item.category === category;
      const matchQuery =
        !q ||
        item.serviceName.en.toLowerCase().includes(q) ||
        item.serviceName.kn.toLowerCase().includes(q) ||
        item.portalName.toLowerCase().includes(q);
      return matchCat && matchQuery;
    });
  }, [search, category]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.status, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Direct directory of official Government of Karnataka and Central status checking portals. ARJIMITRA does not fetch live application status or collect application numbers—click below to check safely on official .gov.in websites.',
              kn: 'ಕರ್ನಾಟಕ ಮತ್ತು ಕೇಂದ್ರ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಅರ್ಜಿ ಸ್ಥಿತಿ ಪೋರ್ಟಲ್‌ಗಳ ನೇರ ಪಟ್ಟಿ. ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ನೇರವಾಗಿ ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಪಡೆಯುವುದಿಲ್ಲ—ಕೆಳಗಿನ ಅಧಿಕೃತ .gov.in ಲಿಂಕ್‌ಗಳ ಮೂಲಕ ಸುರಕ್ಷಿತವಾಗಿ ಪರಿಶೀಲಿಸಿ.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} />

      <div className="flex items-start gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3.5 text-xs leading-relaxed text-slate-700">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-[#0891B2]" aria-hidden="true" />
        <p>
          {lang === 'en'
            ? 'Before opening an official status portal, keep your Acknowledgement Number, RD Number, or Sakala GSC Number ready. Always check the browser address bar ends in .gov.in or .nic.in.'
            : 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ತೆರೆಯುವ ಮುನ್ನ ನಿಮ್ಮ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆ, RD ಸಂಖ್ಯೆ ಅಥವಾ ಸಕಾಲ GSC ಸಂಖ್ಯೆಯನ್ನು ಸಿದ್ಧವಾಗಿಟ್ಟುಕೊಳ್ಳಿ. ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ .gov.in ಅಥವಾ .nic.in ನಿಂದ ಕೊನೆಗೊಳ್ಳುತ್ತದೆಯೇ ಪರಿಶೀಲಿಸಿ.'}
        </p>
      </div>

      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={lang === 'en' ? 'Search portal (Nadakacheri, SSP, Ahara, Bhoomi)...' : 'ಪೋರ್ಟಲ್ ಹುಡುಕಿ (ನಾಡಕಚೇರಿ, SSP, ಆಹಾರ, ಭೂಮಿ)...'}
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist">
          {(['all', 'citizen', 'scholarship', 'land', 'exam'] as StatusCategory[]).map((cat) => {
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
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filtered.map((portal) => (
            <article
              key={portal.id}
              className="flex flex-col justify-between rounded-xl border border-slate-200 bg-white p-4 sm:p-5 space-y-4"
            >
              <div className="space-y-2 min-w-0">
                <p className="font-mono text-xs text-[#0891B2] break-words">{portal.portalName}</p>
                <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                  {t(portal.serviceName, lang)}
                </h2>
                <p className="text-xs text-slate-600 break-words">
                  <span className="font-semibold text-slate-700">{t(UI_TEXT.labels.requiredId, lang)}:</span>{' '}
                  {t(portal.requiredIdentifier, lang)}{' '}
                  <span className="font-mono text-slate-500 break-all">({portal.identifierExample})</span>
                </p>
                <p className="text-sm leading-relaxed text-slate-600">
                  {t(portal.instructions, lang)}
                </p>
              </div>

              <div className="pt-2 border-t border-slate-100">
                {isSafeExternalUrl(portal.officialStatusUrl) && (
                  <a
                    href={portal.officialStatusUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] w-full sm:w-auto max-w-full items-center justify-center gap-2 rounded-lg bg-[#0B1E3D] px-4 py-2 text-xs sm:text-sm font-medium text-white text-center transition-colors hover:bg-[#16325C] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                  >
                    <span className="min-w-0 break-words leading-snug">{t(UI_TEXT.actions.checkStatusOfficial, lang)}</span>
                    <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </a>
                )}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
