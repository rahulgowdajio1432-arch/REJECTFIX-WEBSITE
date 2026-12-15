interface BrandLogoProps {
  compact?: boolean;
  darkText?: boolean;
}

export function BrandLogo({ compact = false, darkText = true }: BrandLogoProps) {
  return (
    <span className="inline-flex items-center gap-2 sm:gap-2.5 shrink-0">
      <svg
        width="32"
        height="32"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="h-7 w-7 sm:h-8 sm:w-8 shrink-0"
      >
        <defs>
          <linearGradient id="arjimitraShieldGrad" x1="4" y1="3" x2="32" y2="33" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#0B1E3D" />
            <stop offset="55%" stopColor="#1D4ED8" />
            <stop offset="100%" stopColor="#06B6D4" />
          </linearGradient>
        </defs>
        <path
          d="M18 3L5 8.2V17.4C5 25.1 10.5 31.8 18 33.8C25.5 31.8 31 25.1 31 17.4V8.2L18 3Z"
          fill="url(#arjimitraShieldGrad)"
        />
        <path
          d="M12.5 18.2L16.3 22L24 13.8"
          stroke="#FFFFFF"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      {!compact && (
        <span className="inline-flex flex-col leading-none">
          <span
            className={`font-display text-sm sm:text-lg font-extrabold tracking-tight whitespace-nowrap ${
              darkText ? 'text-[#0B1E3D]' : 'text-white'
            }`}
          >
            ARJIMITRA
          </span>
          <span
            className={`mt-0.5 text-[9px] sm:text-[10px] font-semibold tracking-normal whitespace-nowrap ${
              darkText ? 'text-[#0891B2]' : 'text-cyan-300'
            }`}
          >
            ಅರ್ಜಿಮಿತ್ರ
          </span>
        </span>
      )}
    </span>
  );
}
