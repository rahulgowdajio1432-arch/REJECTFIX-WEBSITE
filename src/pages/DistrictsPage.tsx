import { MapPin, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import { UI_TEXT, t } from '../i18n/translations';
import { DivisionName, Language } from '../types';

interface DistrictsPageProps {
  lang: Language;
  highlightId?: string | null;
}

const DIVISIONS: Array<'all' | DivisionName> = ['all', 'Bengaluru', 'Mysuru', 'Belagavi', 'Kalaburagi'];

const DIVISION_LABELS: Record<'all' | DivisionName, { en: string; kn: string }> = {
  all: { en: 'All 31 Districts', kn: 'ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳು' },
  Bengaluru: { en: 'Bengaluru Division', kn: 'ಬೆಂಗಳೂರು ವಿಭಾಗ' },
  Mysuru: { en: 'Mysuru Division', kn: 'ಮೈಸೂರು ವಿಭಾಗ' },
  Belagavi: { en: 'Belagavi Division', kn: 'ಬೆಳಗಾವಿ ವಿಭಾಗ' },
  Kalaburagi: { en: 'Kalaburagi Division', kn: 'ಕಲಬುರಗಿ ವಿಭಾಗ' },
};

export function DistrictsPage({ lang, highlightId }: DistrictsPageProps) {
  const [search, setSearch] = useState('');
  const [division, setDivision] = useState<'all' | DivisionName>('all');
  const [selectedId, setSelectedId] = useState<string | null>(highlightId ?? null);

  useEffect(() => {
    setSelectedId(highlightId ?? null);
  }, [highlightId]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    return KARNATAKA_DISTRICTS.filter((d) => {
      const matchDivision = division === 'all' || d.division === division;
      const matchQuery =
        !q ||
        d.name.en.toLowerCase().includes(q) ||
        d.name.kn.toLowerCase().includes(q) ||
        d.headquarters.en.toLowerCase().includes(q) ||
        d.majorTaluks.some((tl) => tl.en.toLowerCase().includes(q) || tl.kn.toLowerCase().includes(q));
      return matchDivision && matchQuery;
    });
  }, [search, division]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.districts, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Complete citizen directory for all 31 districts of Karnataka—covering administrative divisions, major taluks, local facilitation centers, and official district NIC portals.',
              kn: 'ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳ ಸಂಪೂರ್ಣ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶಿ—ಆಡಳಿತ ವಿಭಾಗಗಳು, ಪ್ರಮುಖ ತಾಲೂಕುಗಳು, ಸೇವಾ ಕೇಂದ್ರಗಳು ಮತ್ತು ಅಧಿಕೃತ ಜಿಲ್ಲಾ NIC ಪೋರ್ಟಲ್‌ಗಳು.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} compact />

      {/* Search & Division Filter Bar */}
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="relative flex-1 max-w-md">
          <Search className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" aria-hidden="true" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={
              lang === 'en'
                ? 'Search district, headquarters, or taluk...'
                : 'ಜಿಲ್ಲೆ, ಕೇಂದ್ರ ಅಥವಾ ತಾಲೂಕು ಹುಡುಕಿ...'
            }
            className="h-11 w-full rounded-lg border border-slate-200 bg-white pl-9 pr-4 text-base sm:text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#0891B2] focus:outline-none focus:ring-2 focus:ring-[#0891B2]"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist" aria-label="Administrative Division Filter">
          {DIVISIONS.map((div) => {
            const active = division === div;
            return (
              <button
                key={div}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setDivision(div)}
                className={`min-h-[38px] rounded-md px-3 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                  active ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600 hover:text-[#0B1E3D]'
                }`}
              >
                {t(DIVISION_LABELS[div], lang)}
              </button>
            );
          })}
        </div>
      </div>

      <p className="font-mono text-xs text-slate-500 tabular-nums">
        {lang === 'en'
          ? `Showing ${filtered.length} of ${KARNATAKA_DISTRICTS.length} districts`
          : `ಒಟ್ಟು ${KARNATAKA_DISTRICTS.length} ಜಿಲ್ಲೆಗಳಲ್ಲಿ ${filtered.length} ತೋರಿಸಲಾಗುತ್ತಿದೆ`}
      </p>

      {filtered.length === 0 ? (
        <div className="rounded-xl border border-slate-200 bg-white p-8 text-center text-sm text-slate-600">
          {t(UI_TEXT.labels.noResults, lang)}
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filtered.map((district) => {
            const isExpanded = selectedId === district.id;
            return (
              <article
                key={district.id}
                className={`flex flex-col justify-between rounded-xl border bg-white p-4 sm:p-5 transition-colors ${
                  isExpanded ? 'border-[#0891B2]' : 'border-slate-200'
                }`}
              >
                <div className="space-y-3">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <p className="text-xs text-slate-500">
                        {t(DIVISION_LABELS[district.division], lang)} ·{' '}
                        <span className="font-mono tabular-nums">{district.talukCount}</span>{' '}
                        {lang === 'en' ? 'Taluks' : 'ತಾಲೂಕುಗಳು'}
                      </p>
                      <h2 className="mt-0.5 font-display text-lg font-bold text-[#0B1E3D]">
                        {t(district.name, lang)}
                      </h2>
                    </div>
                    <MapPin className="h-5 w-5 shrink-0 text-[#0891B2]" aria-hidden="true" />
                  </div>

                  <p className="text-xs text-slate-600">
                    <span className="font-semibold text-slate-700">
                      {lang === 'en' ? 'HQ:' : 'ಜಿಲ್ಲಾ ಕೇಂದ್ರ:'}
                    </span>{' '}
                    {t(district.headquarters, lang)}
                  </p>

                  <div className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-700">
                      {t(UI_TEXT.labels.taluks, lang)}:
                    </span>{' '}
                    {district.majorTaluks.map((tl) => t(tl, lang)).join(', ')}
                  </div>

                  <p className="text-xs text-slate-600 leading-relaxed">
                    <span className="font-semibold text-slate-700">
                      {t(UI_TEXT.labels.civicCenters, lang)}:
                    </span>{' '}
                    {t(district.civicCenters, lang)}
                  </p>

                  {isExpanded && (
                    <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-xs leading-relaxed text-slate-700">
                      {t(district.localNotes, lang)}
                    </div>
                  )}
                </div>

                <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:flex-wrap sm:items-center sm:justify-between gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedId(isExpanded ? null : district.id)}
                    className="inline-flex min-h-[42px] w-full sm:w-auto items-center justify-center rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-[#0B1E3D] hover:bg-slate-50 hover:text-[#0891B2] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                  >
                    {isExpanded
                      ? t(UI_TEXT.actions.hideDetails, lang)
                      : lang === 'en'
                      ? 'Local Filing Notes'
                      : 'ಸ್ಥಳೀಯ ಅರ್ಜಿ ಸೂಚನೆ'}
                  </button>

                  <ExternalPortalButton
                    url={district.officialPortalUrl}
                    label={district.officialPortalLabel}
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
