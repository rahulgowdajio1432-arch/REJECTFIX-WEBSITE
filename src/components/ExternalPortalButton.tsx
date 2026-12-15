import { ExternalLink } from 'lucide-react';
import { UI_TEXT, t } from '../i18n/translations';
import { Language } from '../types';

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
    'inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0';
  const styleClass =
    variant === 'primary'
      ? 'bg-[#0891B2] text-white hover:bg-[#0E7490]'
      : 'border border-slate-200 bg-white text-[#0B1E3D] hover:bg-slate-50 hover:border-slate-300';

  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${baseClass} ${styleClass}`}
    >
      <span className="truncate max-w-[230px]">{label ?? t(UI_TEXT.actions.openOfficialPortal, lang)}</span>
      <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
    </a>
  );
}
