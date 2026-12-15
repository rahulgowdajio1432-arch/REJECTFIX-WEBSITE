import { ShieldAlert } from 'lucide-react';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';

interface DisclaimerBannerProps {
  lang: Language;
  compact?: boolean;
}

export function DisclaimerBanner({ lang, compact = false }: DisclaimerBannerProps) {
  return (
    <div
      role="note"
      className={`rounded-xl border border-cyan-200/80 bg-cyan-50/70 text-[#0B1E3D] ${
        compact ? 'px-4 py-3' : 'px-5 py-4'
      }`}
    >
      <div className="flex items-start gap-3">
        <ShieldAlert className="mt-0.5 h-5 w-5 shrink-0 text-[#0891B2]" aria-hidden="true" />
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#0B1E3D]">
            {t(UI_TEXT.nonGovtShort, lang)}
          </p>
          {!compact && (
            <p className="text-xs leading-relaxed text-slate-700">
              {t(UI_TEXT.nonGovtBanner, lang)}
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
