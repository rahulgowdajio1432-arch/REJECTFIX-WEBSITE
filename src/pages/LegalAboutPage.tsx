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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Info className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
                {t(UI_TEXT.nav.about, lang)}
              </h1>
            </div>
            <span className="text-xs text-slate-500">
              {lang === 'en' ? 'Last Updated: December 2026' : 'ಕೊನೆಯ ನವೀಕರಣ: ಡಿಸೆಂಬರ್ 2026'}
            </span>
          </div>
          <div className="space-y-4 text-sm leading-relaxed text-slate-700 max-w-3xl">
            <p>
              {lang === 'en'
                ? 'ARJIMITRA (ಅರ್ಜಿಮಿತ್ರ) is an independent Karnataka-wide citizen guidance platform built to help residents, students, farmers, property owners, and job seekers understand official documentation rules before applying on government portals.'
                : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕರ್ನಾಟಕದ ನಿವಾಸಿಗಳು, ವಿದ್ಯಾರ್ಥಿಗಳು, ರೈತರು, ಆಸ್ತಿ ಮಾಲೀಕರು ಮತ್ತು ಉದ್ಯೋಗಾಕಾಂಕ್ಷಿಗಳಿಗೆ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ದಾಖಲೆ ನಿಯಮಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಲು ನೆರವಾಗುವ ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆಯಾಗಿದೆ.'}
            </p>
            <p>
              {lang === 'en'
                ? 'Every year, thousands of applications across Nadakacheri, Seva Sindhu, SSP, Ahara, BBMP e-Aasthi, KPSC, and KEA face rejection due to minor spelling mismatches, outdated taluk selections, or unseeded DBT bank accounts. ARJIMITRA organizes clear bilingual (Kannada + English) checklists so citizens can fix issues upfront.'
                : 'ಪ್ರತಿ ವರ್ಷ ಹೆಸರಿನ ಸಣ್ಣ ವ್ಯತ್ಯಾಸ, ತಪ್ಪು ತಾಲೂಕು ಆಯ್ಕೆ ಅಥವಾ ಬ್ಯಾಂಕ್ NPCI ಸೀಡಿಂಗ್ ಕೊರತೆಯಿಂದ ಸಾವಿರಾರು ಅರ್ಜಿಗಳು ತಿರಸ್ಕೃತಗೊಳ್ಳುತ್ತವೆ. ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕನ್ನಡ ಮತ್ತು ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಸರಳ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳನ್ನು ಒದಗಿಸುತ್ತದೆ.'}
            </p>
            <p className="font-semibold text-[#0B1E3D]">
              {lang === 'en'
                ? 'Independent Status: ARJIMITRA is NOT a government website, NOT a government agency, is not officially affiliated with any government department, and does not charge fees or process official applications.'
                : 'ಸ್ವತಂತ್ರ ಸ್ಥಾನಮಾನ: ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ, ಸರ್ಕಾರಿ ಏಜೆನ್ಸಿಯೂ ಅಲ್ಲ, ಯಾವುದೇ ಸರ್ಕಾರಿ ಇಲಾಖೆಯೊಂದಿಗೆ ಅಧಿಕೃತವಾಗಿ ಸಂಯೋಜಿತವಾಗಿಲ್ಲ ಮತ್ತು ಇಲ್ಲಿ ಯಾವುದೇ ಅರ್ಜಿ ಶುಲ್ಕವನ್ನು ಪಡೆಯಲಾಗುವುದಿಲ್ಲ.'}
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
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <ShieldCheck className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
                {t(UI_TEXT.nav.privacy, lang)}
              </h1>
            </div>
            <span className="text-xs text-slate-500">
              {lang === 'en' ? 'Last Updated: December 2026' : 'ಕೊನೆಯ ನವೀಕರಣ: ಡಿಸೆಂಬರ್ 2026'}
            </span>
          </div>

          <div className="space-y-5 text-sm leading-relaxed text-slate-700 max-w-3xl">
            <p>
              {lang === 'en'
                ? 'ARJIMITRA (ಅರ್ಜಿಮಿತ್ರ) minimizes data collection across both access modes and strictly NEVER collects Aadhaar numbers, PAN numbers, passwords/PINs of government portals, OTPs, bank account numbers, or uploaded documents.'
                : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಎರಡೂ ಬಳಕೆಯ ವಿಧಾನಗಳಲ್ಲಿ ದತ್ತಾಂಶ ಸಂಗ್ರಹವನ್ನು ಕನಿಷ್ಠಗೊಳಿಸುತ್ತದೆ ಮತ್ತು ಆಧಾರ್, ಪ್ಯಾನ್, ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಂಖ್ಯೆ ಅಥವಾ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ದಾಖಲೆಗಳನ್ನು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ.'}
            </p>

            <div className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 space-y-2">
              <h2 className="font-display text-base font-bold text-[#0B1E3D]">
                {lang === 'en' ? '1. Guest Mode (Default · No Login Required)' : '1. ಅತಿಥಿ ಮೋಡ್ (ಡಿಫಾಲ್ಟ್ · ಲಾಗಿನ್ ಅಗತ್ಯವಿಲ್ಲ)'}
              </h2>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li>
                  {lang === 'en'
                    ? 'You can browse all 12 portal modules, 31 districts, scholarships, exams, and rejection checklists without registering or sharing personal contact details.'
                    : 'ನೀವು ನೋಂದಣಿ ಮಾಡದೆ ಎಲ್ಲಾ 12 ವಿಭಾಗಗಳು, 31 ಜಿಲ್ಲೆಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪರೀಕ್ಷೆ ಮತ್ತು ತಿರಸ್ಕಾರ ಮಾರ್ಗದರ್ಶಿಗಳನ್ನು ಬಳಸಬಹುದು.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Language preference, welcome-screen dismissal, and document checklist tick-marks are stored locally in your browser (localStorage) where applicable and are not transmitted to ARJIMITRA servers.'
                    : 'ಭಾಷೆಯ ಆಯ್ಕೆ, ಸ್ವಾಗತ ಪರದೆ ಸ್ಥಿತಿ ಮತ್ತು ದಾಖಲೆ ಚೆಕ್‌ಲಿಸ್ಟ್ ಗುರುತುಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನ localStorage ನಲ್ಲಿ ಮಾತ್ರ ಸ್ಥಳೀಯವಾಗಿ ಉಳಿಯುತ್ತವೆ.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Browser storage is temporary and device-specific—clearing browser data or switching devices removes local checklist marks. You can also erase them anytime using "Clear Local Checklists" in Dashboard.'
                    : 'ಬ್ರೌಸರ್ ದತ್ತಾಂಶವು ಸಾಧನಕ್ಕೆ ಸೀಮಿತವಾಗಿದ್ದು ಶಾಶ್ವತವಾಗಿ ಉಳಿಯುವುದಿಲ್ಲ—ಬ್ರೌಸರ್ ಕ್ಯಾಶ್ ಅಳಿಸಿದರೆ ಅಥವಾ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ನಲ್ಲಿ "ಸ್ಥಳೀಯ ಚೆಕ್‌ಲಿಸ್ಟ್‌ಗಳನ್ನು ಅಳಿಸಿ" ಕ್ಲಿಕ್ ಮಾಡಿದರೆ ಅದು ಅಳಿಸಲ್ಪಡುತ್ತದೆ.'}
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-cyan-200/80 bg-cyan-50/40 p-4 space-y-2">
              <h2 className="font-display text-base font-bold text-[#0B1E3D]">
                {lang === 'en' ? '2. Optional Citizen Account (Firebase Authentication & Cloud Firestore)' : '2. ಐಚ್ಛಿಕ ನಾಗರಿಕ ಖಾತೆ (Firebase Authentication ಮತ್ತು Cloud Firestore)'}
              </h2>
              <p className="text-xs sm:text-sm text-slate-700">
                {lang === 'en'
                  ? 'If you voluntarily choose to register an optional ARJIMITRA Citizen Account, Firebase Authentication and Cloud Firestore store only the minimum data needed to sync your dashboard:'
                  : 'ನೀವು ಸ್ವಯಂಪ್ರೇರಿತವಾಗಿ ಐಚ್ಛಿಕ ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಖಾತೆಯನ್ನು ರಚಿಸಿದರೆ, ನಿಮ್ಮ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ ಸಿಂಕ್ ಮಾಡಲು ಕೇವಲ ಈ ಕೆಳಗಿನ ಕನಿಷ್ಠ ಮಾಹಿತಿ ಮಾತ್ರ ಸಂಗ್ರಹವಾಗುತ್ತದೆ:'}
              </p>
              <ul className="list-disc pl-5 space-y-1.5 text-xs sm:text-sm text-slate-700">
                <li>
                  {lang === 'en'
                    ? 'Stored Fields: Full Name, Email Address, generated Citizen ID (RFX-KA-...), Preferred Language & District, Saved Service IDs (up to 25), and Recently Viewed Guidance Keys (up to 15).'
                    : 'ಸಂಗ್ರಹಿಸುವ ಮಾಹಿತಿ: ಪೂರ್ಣ ಹೆಸರು, ಇಮೇಲ್ ವಿಳಾಸ, ನಾಗರಿಕ ID (RFX-KA-...), ಭಾಷೆ ಮತ್ತು ಜಿಲ್ಲಾ ಆಯ್ಕೆ, ಉಳಿಸಿದ ಸೇವೆಗಳ ID (ಗರಿಷ್ಠ 25) ಮತ್ತು ಇತ್ತೀಚೆಗೆ ನೋಡಿದ ಮಾರ್ಗದರ್ಶಿ ಕೀಗಳು (ಗರಿಷ್ಠ 15).'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Purpose & Protection: Used strictly to remember your bookmarked services and preferences across verified sessions. Access is isolated to your verified account owner UID via Firestore Security Rules—other citizens and guests cannot read or list your profile.'
                    : 'ಉದ್ದೇಶ ಮತ್ತು ರಕ್ಷಣೆ: ನಿಮ್ಮ ಬುಕ್‌ಮಾರ್ಕ್ ಮತ್ತು ಆದ್ಯತೆಗಳನ್ನು ಸಿಂಕ್ ಮಾಡಲು ಮಾತ್ರ ಬಳಸಲಾಗುತ್ತದೆ. ಇಮೇಲ್ ದೃಢೀಕರಣ ಮತ್ತು Firestore ನಿಯಮಗಳಿಂದ ನಿಮ್ಮ ಖಾತೆಗೆ ಮಾತ್ರ ಪ್ರವೇಶ ಸೀಮಿತವಾಗಿರುತ್ತದೆ.'}
                </li>
                <li>
                  {lang === 'en'
                    ? 'Deletion Rights: You can permanently delete your Cloud Firestore profile and Firebase Authentication account anytime from "My Dashboard → Delete Account & Cloud Data".'
                    : 'ಅಳಿಸುವಿಕೆಯ ಹಕ್ಕು: ನೀವು ಯಾವಾಗ ಬೇಕಾದರೂ "ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್ → ಖಾತೆ ಮತ್ತು ಕ್ಲೌಡ್ ದತ್ತಾಂಶ ಅಳಿಸಿ" ಮೂಲಕ ನಿಮ್ಮ ಖಾತೆ ಮತ್ತು ಕ್ಲೌಡ್ ದತ್ತಾಂಶವನ್ನು ಶಾಶ್ವತವಾಗಿ ಅಳಿಸಬಹುದು.'}
                </li>
              </ul>
            </div>

            <p className="text-xs text-slate-600">
              {lang === 'en'
                ? 'External Portal Links: Clicking official .gov.in / .nic.in links opens third-party government websites governed by their respective privacy policies.'
                : 'ಬಾಹ್ಯ ಸರ್ಕಾರಿ ಲಿಂಕ್‌ಗಳು: ಅಧಿಕೃತ .gov.in / .nic.in ಲಿಂಕ್‌ಗಳು ಆಯಾ ಸರ್ಕಾರಿ ಇಲಾಖೆಗಳ ಗೌಪ್ಯತಾ ನೀತಿಗಳಿಗೆ ಒಳಪಟ್ಟಿರುತ್ತವೆ.'}
            </p>
          </div>
        </article>
      )}

      {mode === 'terms' && (
        <article className="rounded-xl border border-slate-200 bg-white p-4 sm:p-8 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <Scale className="h-5 w-5 text-[#0891B2]" aria-hidden="true" />
              <h1 className="font-display text-2xl font-bold text-[#0B1E3D]">
                {t(UI_TEXT.nav.terms, lang)}
              </h1>
            </div>
            <span className="text-xs text-slate-500">
              {lang === 'en' ? 'Last Updated: December 2026' : 'ಕೊನೆಯ ನವೀಕರಣ: ಡಿಸೆಂಬರ್ 2026'}
            </span>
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
                  ? 'Independent Guidance Only: ARJIMITRA is not affiliated with the Government of Karnataka or Government of India. Checklists, timelines, and statutory fees shown here are indicative guidance summaries subject to official notifications.'
                  : 'ಸ್ವತಂತ್ರ ಮಾರ್ಗದರ್ಶನ ಮಾತ್ರ: ಅರ್ಜಿಮಿತ್ರವು ಕರ್ನಾಟಕ ಅಥವಾ ಕೇಂದ್ರ ಸರ್ಕಾರದೊಂದಿಗೆ ಸಂಯೋಜಿತವಾಗಿಲ್ಲ. ಇಲ್ಲಿನ ಪಟ್ಟಿಗಳು, ಅವಧಿ ಮತ್ತು ಶುಲ್ಕಗಳು ಮಾರ್ಗದರ್ಶನಕ್ಕಾಗಿ ಮಾತ್ರ.'}
              </li>
              <li>
                {lang === 'en'
                  ? 'No Live Status Integration: ARJIMITRA does not retrieve live government records or application status. Always verify status and final eligibility on official portals.'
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
