import { ExternalLink, ShieldAlert } from 'lucide-react';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';
import { isSafeExternalUrl } from '../utils/security';

interface ExternalPortalButtonProps {
  url: string;
  label?: string;
  lang: Language;
  variant?: 'primary' | 'secondary';
}

export function ExternalPortalButton({
  url,
  label,
  lang,
  variant = 'primary',
}: ExternalPortalButtonProps) {
  const baseClass =
    'inline-flex min-h-[44px] max-w-full w-full sm:w-auto items-center justify-center gap-2 rounded-lg px-4 py-2 text-xs sm:text-sm font-medium text-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]';
  const styleClass =
    variant === 'primary'
      ? 'bg-[#0891B2] text-white hover:bg-[#0E7490]'
      : 'border border-slate-200 bg-white text-[#0B1E3D] hover:bg-slate-50 hover:border-slate-300';

  if (!isSafeExternalUrl(url)) {
    return (
      <span
        role="status"
        className="inline-flex min-h-[44px] max-w-full w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-xs font-medium text-amber-800"
      >
        <ShieldAlert className="h-4 w-4 shrink-0" aria-hidden="true" />
        <span>{lang === 'en' ? 'Invalid Portal URL' : 'ಅಮಾನ್ಯ ಪೋರ್ಟಲ್ ಲಿಂಕ್'}</span>
      </span>
    );
  }

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} ${styleClass}`}
    >
      <span className="min-w-0 break-words leading-snug">{label ?? t(UI_TEXT.actions.openOfficialPortal, lang)}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
