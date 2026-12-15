import { Bell } from 'lucide-react';
import { useMemo, useState } from 'react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { ExternalPortalButton } from '../components/ExternalPortalButton';
import { NOTIFICATIONS_DATA } from '../data/notifications';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';

interface NotificationsPageProps {
  lang: Language;
}

type NotifCat = 'all' | 'services' | 'scholarships' | 'exams' | 'alerts';

const CAT_LABELS: Record<NotifCat, { en: string; kn: string }> = {
  all: UI_TEXT.labels.all,
  services: { en: 'Services', kn: 'ಸೇವೆಗಳು' },
  scholarships: { en: 'Scholarships', kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ' },
  exams: { en: 'Exams', kn: 'ಪರೀಕ್ಷೆಗಳು' },
  alerts: { en: 'Citizen Alerts', kn: 'ನಾಗರಿಕ ಸೂಚನೆ' },
};

export function NotificationsPage({ lang }: NotificationsPageProps) {
  const [category, setCategory] = useState<NotifCat>('all');

  const filtered = useMemo(() => {
    return NOTIFICATIONS_DATA.filter((n) => category === 'all' || n.category === category);
  }, [category]);

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0B1E3D]">
          {t(UI_TEXT.nav.notifications, lang)}
        </h1>
        <p className="text-sm text-slate-600 max-w-3xl">
          {t(
            {
              en: 'Citizen guidance summaries for Karnataka portal updates, scholarship cycles, e-KYC advisories, and exam documentation notices. Always confirm exact deadlines on the linked official portal.',
              kn: 'ಕರ್ನಾಟಕ ಪೋರ್ಟಲ್ ನವೀಕರಣಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಇ-ಕೆವೈಸಿ ಸೂಚನೆಗಳು ಮತ್ತು ಪರೀಕ್ಷಾ ಮಾರ್ಗಸೂಚಿಗಳ ಸಾರಾಂಶ. ನಿಖರ ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ದೃಢಪಡಿಸಿಕೊಳ್ಳಿ.',
            },
            lang
          )}
        </p>
      </div>

      <DisclaimerBanner lang={lang} compact />

      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist">
        {(['all', 'services', 'scholarships', 'exams', 'alerts'] as NotifCat[]).map((cat) => {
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

      <div className="space-y-4">
        {filtered.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between gap-4 rounded-xl border border-slate-200 bg-white p-4 sm:p-5 sm:flex-row sm:items-center"
          >
            <div className="space-y-1.5 max-w-3xl min-w-0">
              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs text-slate-500">
                <Bell className="h-3.5 w-3.5 shrink-0 text-[#0891B2]" aria-hidden="true" />
                <span>{t(CAT_LABELS[item.category], lang)}</span>
                <span aria-hidden="true">·</span>
                <span>{item.officialSource}</span>
                <span aria-hidden="true">·</span>
                <span>{item.dateLabel}</span>
              </div>
              <h2 className="font-display text-lg font-bold text-[#0B1E3D]">
                {t(item.title, lang)}
              </h2>
              <p className="text-sm leading-relaxed text-slate-600">
                {t(item.summary, lang)}
              </p>
              <p className="text-xs font-medium text-[#0891B2]">
                {t(item.actionNote, lang)}
              </p>
            </div>

            <ExternalPortalButton
              url={item.officialUrl}
              label={item.officialSource}
              lang={lang}
              variant="secondary"
            />
          </article>
        ))}
      </div>
    </div>
  );
}
