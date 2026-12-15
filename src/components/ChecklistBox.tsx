import { Check, RotateCcw } from 'lucide-react';
import { useEffect, useState } from 'react';
import { UI_TEXT, t } from '../i18n/translations';
import { BiText, Language } from '../types';
import { parseChecklistStorage } from '../utils/security';

interface ChecklistBoxProps {
  storageKey: string;
  items: BiText[];
  lang: Language;
  title?: string;
}

export function ChecklistBox({ storageKey, items, lang, title }: ChecklistBoxProps) {
  const fullKey = `rejectfix_chk_${storageKey}`;
  const [checked, setChecked] = useState<Record<number, boolean>>(() => {
    try {
      return parseChecklistStorage(localStorage.getItem(fullKey));
    } catch {
      return {};
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(fullKey, JSON.stringify(checked));
    } catch {
      // Ignore storage quota errors
    }
  }, [checked, fullKey]);

  const toggleItem = (idx: number) => {
    setChecked((prev) => ({ ...prev, [idx]: !prev[idx] }));
  };

  const resetAll = () => {
    setChecked({});
  };

  const completedCount = items.filter((_, i) => checked[i]).length;

  return (
    <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h4 className="text-sm font-semibold text-[#0B1E3D]">
            {title ?? t(UI_TEXT.labels.documentsChecklist, lang)}
          </h4>
          <span className="font-mono text-xs text-slate-500 tabular-nums">
            {completedCount}/{items.length}
          </span>
        </div>
        {completedCount > 0 && (
          <button
            type="button"
            onClick={resetAll}
            className="inline-flex min-h-[36px] items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium text-slate-600 transition-colors hover:bg-slate-200/70 hover:text-[#0B1E3D] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] whitespace-nowrap shrink-0"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{t(UI_TEXT.actions.resetChecklist, lang)}</span>
          </button>
        )}
      </div>

      <ul className="space-y-2">
        {items.map((item, idx) => {
          const isChecked = Boolean(checked[idx]);
          return (
            <li key={idx}>
              <button
                type="button"
                onClick={() => toggleItem(idx)}
                aria-pressed={isChecked}
                className={`flex min-h-[44px] w-full items-start gap-3 rounded-lg border px-3 py-2.5 text-left text-xs sm:text-sm transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                  isChecked
                    ? 'border-[#0891B2]/40 bg-cyan-50/60 text-[#0B1E3D]'
                    : 'border-slate-200 bg-white text-slate-700 hover:border-slate-300'
                }`}
              >
                <span
                  className={`mt-0.5 flex h-5 w-5 sm:h-4 sm:w-4 shrink-0 items-center justify-center rounded border transition-colors ${
                    isChecked
                      ? 'border-[#0891B2] bg-[#0891B2] text-white'
                      : 'border-slate-300 bg-white'
                  }`}
                  aria-hidden="true"
                >
                  {isChecked && <Check className="h-3 w-3 stroke-[2.5]" />}
                </span>
                <span className={`min-w-0 break-words leading-relaxed ${isChecked ? 'line-through decoration-slate-400/70 text-slate-600' : ''}`}>
                  {t(item, lang)}
                </span>
              </button>
            </li>
          );
        })}
      </ul>
      <p className="mt-2.5 text-xs text-slate-500">{t(UI_TEXT.labels.savedLocally, lang)}</p>
    </div>
  );
}
