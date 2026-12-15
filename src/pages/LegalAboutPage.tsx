import { Info, Scale, ShieldCheck, Sparkles } from 'lucide-react';
import { DisclaimerBanner } from '../components/DisclaimerBanner';
import { UI_TEXT, t } from '../i18n/translations';
import { Language, PageId } from '../types';

interface LegalAboutPageProps {
  lang: Language;
  mode: 'about' | 'privacy' | 'terms';
  onNavigate: (page: PageId) => void;
  onReplayWelcome?: () => void;
}

export function LegalAboutPage({ lang, mode, onNavigate, onReplayWelcome }: LegalAboutPageProps) {
  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center gap-1 rounded-lg bg-slate-100 p-1 w-full sm:w-fit" role="tablist">
        {(['about', 'privacy', 'terms'] as const).map((tab) => {
          const active = mode === tab;
          return (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onNavigate(tab)}
              className={`min-h-[38px] rounded-md px-3.5 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2] ${
                active ? 'bg-white text-[#0B1E3D] shadow-xs' : 'text-slate-600 hover:text-[#0B1E3D]'
              }`}
            >
              {t(UI_TEXT.nav[tab], lang)}
            </button>
          );
        })}
      </div>

      <DisclaimerBanner lang={lang} />

      {mode === 'about' && (
        <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <Info className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
              {t(UI_TEXT.nav.about, lang)}
            </h1>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 max-w-3xl">
            <p>
              {lang === 'en'
                ? 'ARJIMITRA is an independent Karnataka-wide citizen guidance platform built to help residents, students, farmers, property owners, and job seekers understand official documentation rules before applying on government portals.'
                : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳು, ವಿದ್ಯಾರ್ಥಿಗಳು, ರೈತರು, ಆಸ್ತಿ ಮಾಲೀಕರು ಮತ್ತು ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿಗಳಿಗೆ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ದಾಖಲೆ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನೆರವಾಗುವ ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆಯಾಗಿದೆ.'}
            </p>
            <p>
              {lang === 'en'
                ? 'Every year, thousands of applications across Nadakacheri, Seva Sindhu, SSP, Ahara, BBMP e-Aasthi, KPSC, and KEA face rejection due to minor spelling mismatches, outdated taluk selections, or unseeded DBT bank accounts. ARJIMITRA organizes clear bilingual (Kannada + English) checklists so citizens can fix issues upfront.'
                : 'ಪ್ರತಿ ವರ್ಷ ಹೆಸರಿನ ಸಣ್ಣ ವ್ಯತ್ಯಾಸ, ತಪ್ಪು ತಾಲೂಕು ಆಯ್ಕೆ ಅಥವಾ ಬ್ಯಾಂಕ್ NPCI ಸೀಡಿಂಗ್ ಕೊರತೆಯಿಂದ ಸಾವಿರಾರು ಅರ್ಜಿಗಳು ತಿರಸ್ಕೃತಗೊಳ್ಳುತ್ತವೆ. ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.'}
            </p>
            <p className="font-semibold text-[#0B1E3D]">
              {lang === 'en'
                ? 'Independent Status: ARJIMITRA is NOT a government website, NOT a government agency, and does not charge fees or process official applications.'
                : 'ಸ್ವತಂತ್ರ ಸ್ಥಾನಮಾನ: ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ, ಸರ್ಕಾರಿ ಏಜೆನ್ಸಿಯೂ ಅಲ್ಲ ಮತ್ತು ಇಲ್ಲಿ ಯಾವುದೇ ಅರ್ಜಿ ಶುಲ್ಕವನ್ನು ಪಡೆಯಲಾಗುವುದಿಲ್ಲ.'}
            </p>
            <p className="text-slate-600">
              {lang === 'en'
                ? 'Platform Engineering & Maintenance: Powered by VR Tech Solutions.'
                : 'ವೇದಿಕೆ ನಿರ್ಮಾಣ ಮತ್ತು ನಿರ್ವಹಣೆ: Powered by VR Tech Solutions.'}
            </p>
            {onReplayWelcome && (
              <div className="pt-2">
                <button
                  type="button"
                  onClick={onReplayWelcome}
                  className="inline-flex min-h-[44px] w-full sm:w-auto items-center justify-center gap-2 rounded-lg border border-slate-200 bg-slate-50 px-4 py-2 text-xs sm:text-sm font-semibold text-[#0B1E3D] transition-colors hover:border-[#0891B2] hover:bg-cyan-50/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0891B2]"
                >
                  <Sparkles className="h-4 w-4 text-[#0891B2]" aria-hidden="true" />
                  <span>
                    {lang === 'en' ? 'View Welcome Intro Screen' : 'ಸ್ವಾಗತ ಪರಿಚಯ ಪರದೆಯನ್ನು ನೋಡಿ'}
                  </span>
                </button>
              </div>
            )}
          </div>
        </article>
      )}

      {mode === 'privacy' && (
        <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <ShieldCheck className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
              {t(UI_TEXT.nav.privacy, lang)}
            </h1>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 max-w-3xl">
            <p>
              {lang === 'en'
                ? 'ARJIMITRA is designed on a strict Zero Personal Data Collection principle with full guest access:'
                : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಸಂಪೂರ್ಣ ಅತಿಥಿ ಪ್ರವೇಶದೊಂದಿಗೆ ಕಟ್ಟುನಿಟ್ಟಾದ ಶೂನ್ಯ ವೈಯಕ್ತಿಕ ದತ್ತಾಂಶ ಸಂಗ್ರಹ ನೀತಿಯನ್ನು ಅನುಸರಿಸುತ್ತದೆ:'}
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {lang === 'en'
                  ? 'No account registration, mobile OTP verification, or login is required.'
                  : 'ಯಾವುದೇ ಖಾತೆ ನೋಂದಣಿ, ಮೊಬೈಲ್ OTP ಪರಿಶೀಲನೆ ಅಥವಾ ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'We never ask for or collect Aadhaar numbers, PAN numbers, passwords, bank account numbers, or scanned document uploads.'
                  : 'ನಾವು ಆಧಾರ್, ಪ್ಯಾನ್, ಪಾಸ್‌ವರ್ಡ್, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ ಅಥವಾ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ದಾಖಲೆಗಳನ್ನು ಎಂದಿಗೂ ಕೇಳುವುದಿಲ್ಲ.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Language preference (English/Kannada) and document checklist tick-marks are saved solely in your browser localStorage and never transmitted to any server.'
                  : 'ಭಾಷೆಯ ಆಯ್ಕೆ ಮತ್ತು ದಾಖಲೆ ಪಟ್ಟಿಯ ಗುರುತುಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ localStorage ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Clicking external links takes you directly to official .gov.in / .nic.in portals governed by their respective government privacy policies.'
                  : 'ಬಾಹ್ಯ ಲಿಂಕ್‌ಗಳನ್ನು ಕ್ಲಿಕ್ ಮಾಡಿದಾಗ ನೀವು ನೇರವಾಗಿ ಆಯಾ ಸರ್ಕಾರಿ .gov.in / .nic.in ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ಹೋಗುತ್ತೀರಿ.'}
              </li>
            </ul>
          </div>
        </article>
      )}

      {mode === 'terms' && (
        <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-8 space-y-5">
          <div className="flex items-center gap-2.5">
            <Scale className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
            <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
              {t(UI_TEXT.nav.terms, lang)}
            </h1>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 max-w-3xl">
            <p>
              {lang === 'en'
                ? 'By using ARJIMITRA, you acknowledge the following terms of citizen guidance use:'
                : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಬಳಸುವ ಮೂಲಕ ನೀವು ಈ ಕೆಳಗಿನ ಮಾರ್ಗದರ್ಶನ ನಿಯಮಗಳನ್ನು ಒಪ್ಪಿಕೊಳ್ಳುತ್ತೀರಿ:'}
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                {lang === 'en'
                  ? 'Informational Purpose Only: Checklists, timelines, and statutory fees shown here are indicative citizen guidance summaries. Government rules, fees, and portal URLs are subject to official notifications.'
                  : 'ಮಾಹಿತಿ ಉದ್ದೇಶಕ್ಕಾಗಿ ಮಾತ್ರ: ಇಲ್ಲಿ ತೋರಿಸಿರುವ ಪಟ್ಟಿಗಳು, ಅವಧಿ ಮತ್ತು ಶುಲ್ಕಗಳು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ. ಸರ್ಕಾರಿ ಅಧಿಸೂಚನೆಗಳಂತೆ ನಿಯಮಗಳು ಬದಲಾಗಬಹುದು.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'No Live Status Integration: ARJIMITRA does not claim to retrieve live government records or application status. Always verify status and final eligibility on official portals.'
                  : 'ನೈಜ ಸ್ಥಿತಿ ಲಭ್ಯವಿಲ್ಲ: ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಸರ್ಕಾರಿ ಡೇಟಾಬೇಸ್‌ನಿಂದ ನೇರ ಅರ್ಜಿ ಸ್ಥಿತಿ ಪಡೆಯುವುದಿಲ್ಲ. ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿಯೇ ಪರಿಶೀಲಿಸಿ.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'Citizen Responsibility: Users are responsible for verifying official circulars, closing dates, and eligibility criteria on the respective department website prior to fee payment.'
                  : 'ನಾಗರಿಕರ ಜವಾಬ್ದಾರಿ: ಶುಲ್ಕ ಪಾವತಿಸುವ ಮುನ್ನ ಸಂಬಂಧಿತ ಇಲಾಖೆಯ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ನಲ್ಲಿ ಕೊನೆಯ ದಿನಾಂಕ ಮತ್ತು ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸುವುದು ಬಳಕೆದಾರರ ಜವಾಬ್ದಾರಿಯಾಗಿದೆ.'}
              </li>
            </ul>
          </div>
        </article>
      )}
    </div>
  );
}
