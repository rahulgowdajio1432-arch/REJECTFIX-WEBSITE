import { ArrowRight, Building2, Compass, Languages, ShieldCheck } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { useState } from 'react';
import citizenServicesImg from '../assets/images/citizen_digital_services_1797354499644.webp';
import { Language } from '../types';

interface WelcomeIntroScreenProps {
  lang: Language;
  onToggleLang: () => void;
  onGetStarted: () => void;
  onExploreServices: () => void;
}

const FLOATING_MOTES = [
  { id: 1, left: '8%', top: '18%', size: 6, delay: '0s', duration: '9s' },
  { id: 2, left: '22%', top: '72%', size: 8, delay: '1.4s', duration: '11s' },
  { id: 3, left: '38%', top: '14%', size: 5, delay: '2.2s', duration: '10s' },
  { id: 4, left: '64%', top: '20%', size: 7, delay: '0.8s', duration: '12s' },
  { id: 5, left: '82%', top: '34%', size: 6, delay: '3.1s', duration: '9.5s' },
  { id: 6, left: '75%', top: '78%', size: 8, delay: '1.9s', duration: '11.5s' },
  { id: 7, left: '14%', top: '46%', size: 4, delay: '2.7s', duration: '10.5s' },
  { id: 8, left: '90%', top: '62%', size: 5, delay: '0.5s', duration: '10s' },
];

export function WelcomeIntroScreen({
  lang,
  onToggleLang,
  onGetStarted,
  onExploreServices,
}: WelcomeIntroScreenProps) {
  const prefersReducedMotion = useReducedMotion();
  const [exiting, setExiting] = useState<'home' | 'services' | null>(null);
  const [imgFailed, setImgFailed] = useState(false);

  const handleAction = (target: 'home' | 'services') => {
    if (exiting) return;
    setExiting(target);
    const delay = prefersReducedMotion ? 40 : 280;
    window.setTimeout(() => {
      if (target === 'home') {
        onGetStarted();
      } else {
        onExploreServices();
      }
    }, delay);
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
      animate={
        exiting
          ? prefersReducedMotion
            ? { opacity: 0 }
            : { opacity: 0, y: -14 }
          : { opacity: 1, y: 0 }
      }
      transition={{ duration: prefersReducedMotion ? 0.05 : 0.35, ease: [0.16, 1, 0.3, 1] }}
      className="relative min-h-[100dvh] w-full overflow-x-clip bg-gradient-to-br from-[#061124] via-[#0B1E3D] to-[#133878] text-white flex flex-col justify-between"
      role="region"
      aria-label="Welcome to ARJIMITRA"
    >
      {/* Ambient Radial Glow & Subtle Geometric Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="welcome-glow-orb absolute -top-28 left-1/2 -translate-x-1/2 h-[420px] w-[420px] sm:h-[560px] sm:w-[560px] rounded-full bg-radial from-[#06B6D4]/25 via-[#1D4ED8]/15 to-transparent blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-[380px] w-[380px] rounded-full bg-radial from-[#2563EB]/25 via-[#06B6D4]/10 to-transparent blur-3xl" />
        <div className="absolute top-1/3 -left-24 h-[300px] w-[300px] rounded-full bg-radial from-[#0891B2]/20 to-transparent blur-3xl" />

        {/* Subtle Civic Architectural Grid Lines */}
        <div
          className="absolute inset-0 opacity-[0.07]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(255,255,255,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.45) 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />

        {/* Subtle Floating Light Particles */}
        {FLOATING_MOTES.map((mote) => (
          <span
            key={mote.id}
            className="welcome-particle absolute rounded-full bg-cyan-200/45"
            style={{
              left: mote.left,
              top: mote.top,
              width: `${mote.size}px`,
              height: `${mote.size}px`,
              animationDelay: mote.delay,
              animationDuration: mote.duration,
            }}
          />
        ))}
      </div>

      {/* Top Bar: Platform Context + Language Toggle */}
      <header className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pt-4 sm:px-8 sm:pt-6 flex items-center justify-between gap-3">
        <p className="text-xs sm:text-sm font-medium text-cyan-200/90 min-w-0 truncate">
          {lang === 'en'
            ? 'Karnataka Citizen Services & Application Guidance Portal'
            : 'ಕರ್ನಾಟಕ ನಾಗರಿಕ ಸೇವೆಗಳು ಮತ್ತು ಅರ್ಜಿ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆ'}
        </p>

        <button
          type="button"
          onClick={onToggleLang}
          aria-label={lang === 'en' ? 'Switch language to Kannada' : 'Switch language to English'}
          className="inline-flex min-h-[40px] shrink-0 items-center gap-1.5 rounded-lg border border-white/20 bg-white/10 backdrop-blur-md px-3 py-1.5 text-xs sm:text-sm font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] whitespace-nowrap"
        >
          <Languages className="h-4 w-4 text-cyan-300 shrink-0" aria-hidden="true" />
          <span>{lang === 'en' ? 'ಕನ್ನಡ' : 'English'}</span>
        </button>
      </header>

      {/* Main Centered Welcome Experience */}
      <main className="relative z-10 mx-auto w-full max-w-[1160px] flex-1 flex flex-col justify-center px-4 py-6 sm:px-8 sm:py-8">
        {/* Centered Animated ARJIMITRA Shield & Brand Lockup */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 14, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-center text-center space-y-3 mb-6 sm:mb-8"
        >
          <div className="relative flex items-center justify-center">
            <div
              aria-hidden="true"
              className="welcome-shield-halo absolute h-24 w-24 sm:h-28 sm:w-28 rounded-full bg-radial from-cyan-400/35 via-blue-500/15 to-transparent blur-xl"
            />
            <div className="relative flex h-20 w-20 sm:h-24 sm:w-24 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-md shadow-xl">
              <svg
                viewBox="0 0 48 48"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
                className="h-12 w-12 sm:h-14 sm:w-14"
              >
                <defs>
                  <linearGradient id="welcomeShieldGrad" x1="8" y1="4" x2="40" y2="44" gradientUnits="userSpaceOnUse">
                    <stop offset="0%" stopColor="#1D4ED8" />
                    <stop offset="55%" stopColor="#0891B2" />
                    <stop offset="100%" stopColor="#22D3EE" />
                  </linearGradient>
                </defs>
                <path
                  d="M24 4L7 11V23.2C7 33.4 14.3 42.3 24 44.8C33.7 42.3 41 33.4 41 23.2V11L24 4Z"
                  fill="url(#welcomeShieldGrad)"
                  stroke="rgba(255,255,255,0.45)"
                  strokeWidth="1.5"
                />
                <motion.path
                  d="M16.5 24.5L21.5 29.5L32 18.5"
                  stroke="#FFFFFF"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  initial={prefersReducedMotion ? false : { pathLength: 0, opacity: 0 }}
                  animate={{ pathLength: 1, opacity: 1 }}
                  transition={{ duration: prefersReducedMotion ? 0 : 0.65, delay: 0.2, ease: 'easeOut' }}
                />
              </svg>
            </div>
          </div>

          <div className="space-y-1">
            <h1 className="font-display text-2xl sm:text-4xl font-extrabold tracking-tight text-white">
              ARJIMITRA{' '}
              <span className="font-bold text-cyan-300">· ಅರ್ಜಿಮಿತ್ರ</span>
            </h1>
            <p className="text-xs sm:text-sm font-medium tracking-wide text-cyan-200/95">
              Your Application. Your Rights. Your Guidance.
            </p>
            {lang === 'kn' && (
              <p className="text-xs text-slate-200">
                ನಿಮ್ಮ ಅರ್ಜಿ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶನ.
              </p>
            )}
          </div>
        </motion.div>

        {/* Two-Column Editorial Welcome Showcase */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: prefersReducedMotion ? 0 : 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-4 sm:p-7 lg:p-8"
        >
          {/* Left: Bilingual Welcome Copy & CTAs */}
          <div className="lg:col-span-7 space-y-5 text-center lg:text-left">
            <div className="space-y-2.5">
              <p className="text-sm sm:text-base font-semibold text-cyan-300">
                {lang === 'en'
                  ? 'Welcome to ARJIMITRA · ಅರ್ಜಿಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ'
                  : 'ಅರ್ಜಿಮಿತ್ರಕ್ಕೆ ಸ್ವಾಗತ · Welcome to ARJIMITRA'}
              </p>
              <h2
                className="font-display font-bold text-white leading-[1.18]"
                style={{ fontSize: 'clamp(1.375rem, 2.8vw, 2.15rem)', textWrap: 'balance' }}
              >
                {lang === 'en'
                  ? 'Clear Guidance for Karnataka Certificates, Scholarships, Exams & Application Fixes'
                  : 'ಕರ್ನಾಟಕ ಪ್ರಮಾಣಪತ್ರಗಳು, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪರೀಕ್ಷೆಗಳು ಮತ್ತು ಅರ್ಜಿ ತಿರಸ್ಕಾರ ಪರಿಹಾರಕ್ಕೆ ಸ್ಪಷ್ಟ ಮಾರ್ಗದರ್ಶನ'}
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-slate-200 max-w-2xl mx-auto lg:mx-0">
                {lang === 'en'
                  ? 'Check document readiness across all 31 Karnataka districts, understand official rejection remarks before re-applying, and navigate directly to verified government portals—with full guest access.'
                  : 'ಎಲ್ಲಾ 31 ಕರ್ನಾಟಕ ಜಿಲ್ಲೆಗಳ ದಾಖಲೆ ಸಿದ್ಧತೆ ಪರಿಶೀಲಿಸಿ, ಮರು ಅರ್ಜಿಗೆ ಮುನ್ನ ತಿರಸ್ಕಾರ ಕಾರಣಗಳನ್ನು ಅರ್ಥಮಾಡಿಕೊಳ್ಳಿ ಮತ್ತು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್‌ಗಳಿಗೆ ನೇರವಾಗಿ ತಲುಪಿ—ಅತಿಥಿ ಪ್ರವೇಶದೊಂದಿಗೆ.'}
              </p>
            </div>

            {/* Primary & Secondary Action Buttons */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <button
                type="button"
                onClick={() => handleAction('home')}
                disabled={exiting !== null}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#06B6D4] to-[#22D3EE] px-6 py-3 text-sm sm:text-base font-bold text-[#061124] shadow-lg shadow-cyan-500/20 transition-transform hover:scale-[1.01] active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white disabled:opacity-70"
              >
                <span>{lang === 'en' ? 'Get Started / ಪ್ರಾರಂಭಿಸಿ' : 'ಪ್ರಾರಂಭಿಸಿ / Get Started'}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => handleAction('services')}
                disabled={exiting !== null}
                className="inline-flex min-h-[48px] w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-white/25 bg-white/10 px-5 py-3 text-sm sm:text-base font-semibold text-white transition-colors hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] disabled:opacity-70"
              >
                <Compass className="h-4 w-4 shrink-0 text-cyan-300" aria-hidden="true" />
                <span>{lang === 'en' ? 'Explore Services / ಸೇವೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ' : 'ಸೇವೆಗಳನ್ನು ವೀಕ್ಷಿಸಿ / Explore Services'}</span>
              </button>
            </div>

            {/* Guest Access + Independent Disclaimer */}
            <div className="pt-2 space-y-1.5 border-t border-white/10 text-xs text-slate-300">
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-3 gap-y-1 text-cyan-200 font-medium">
                <span className="inline-flex items-center gap-1.5">
                  <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-cyan-300" aria-hidden="true" />
                  {lang === 'en' ? 'Guest Access Available · No Mandatory Login' : 'ಅತಿಥಿ ಪ್ರವೇಶ ಲಭ್ಯ · ಕಡ್ಡಾಯ ಲಾಗಿನ್ ಇಲ್ಲ'}
                </span>
                <span aria-hidden="true">·</span>
                <span>{lang === 'en' ? '31 Districts · 12 Guidance Modules' : '31 ಜಿಲ್ಲೆಗಳು · 12 ವಿಭಾಗಗಳು'}</span>
              </div>
              <p className="text-[11px] sm:text-xs leading-relaxed text-slate-300/90">
                {lang === 'en'
                  ? 'An independent citizen guidance platform. Not an official government website.'
                  : 'ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆ. ಇದು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ.'}
              </p>
            </div>
          </div>

          {/* Right: Visual Representing Citizens Accessing Digital Services */}
          <div className="lg:col-span-5">
            <div className="relative overflow-hidden rounded-xl border border-white/15 bg-[#0A1B38] aspect-[4/3]">
              {!imgFailed ? (
                <img
                  src={citizenServicesImg}
                  alt={
                    lang === 'en'
                      ? 'Karnataka citizens reviewing official application checklists and digital civic guidance'
                      : 'ಕರ್ನಾಟಕ ನಾಗರಿಕರು ಅರ್ಜಿ ದಾಖಲೆ ಪಟ್ಟಿ ಮತ್ತು ಡಿಜಿಟಲ್ ಮಾರ್ಗದರ್ಶನವನ್ನು ಪರಿಶೀಲಿಸುತ್ತಿರುವುದು'
                  }
                  referrerPolicy="no-referrer"
                  onError={() => setImgFailed(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full items-center justify-center p-6 text-center bg-gradient-to-br from-[#0B1E3D] to-[#1D4ED8]">
                  <div className="space-y-2">
                    <Building2 className="mx-auto h-10 w-10 text-cyan-300" aria-hidden="true" />
                    <p className="font-display text-sm font-semibold text-white">
                      {lang === 'en' ? 'Digital Citizen Guidance' : 'ಡಿಜಿಟಲ್ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ'}
                    </p>
                  </div>
                </div>
              )}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#061124]/85 via-[#061124]/20 to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-3.5 sm:p-4">
                <p className="text-xs font-medium text-white leading-snug">
                  {lang === 'en'
                    ? 'Step-by-step checklists for Nadakacheri, Seva Sindhu, SSP, e-Khata, KPSC & KEA'
                    : 'ನಾಡಕಚೇರಿ, ಸೇವಾ ಸಿಂಧು, SSP, ಇ-ಖಾತಾ, KPSC ಮತ್ತು KEA ಅರ್ಜಿಗಳಿಗೆ ಹಂತ-ಹಂತದ ಮಾರ್ಗದರ್ಶಿ'}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </main>

      {/* Discreet Bottom Attribution */}
      <footer className="relative z-10 mx-auto w-full max-w-[1200px] px-4 pb-4 pt-2 sm:px-8 sm:pb-6 flex flex-col sm:flex-row items-center justify-between gap-1.5 text-[11px] sm:text-xs text-slate-300/80 text-center">
        <span>
          {lang === 'en'
            ? 'ARJIMITRA (ಅರ್ಜಿಮಿತ್ರ) · Karnataka Citizen Guidance'
            : 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) · ಕರ್ನಾಟಕ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ'}
        </span>
        <span className="font-medium text-cyan-200/90">
          {lang === 'en' ? 'Powered by VR Tech Solutions' : 'Powered by VR Tech Solutions'}
        </span>
      </footer>
    </motion.div>
  );
}
