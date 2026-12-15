import { Language } from '../types';

export const UI_TEXT = {
  brand: {
    en: 'ARJIMITRA',
    kn: 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA)',
  },
  tagline: {
    en: 'Your Application. Your Rights. Your Guidance.',
    kn: 'ನಿಮ್ಮ ಅರ್ಜಿ. ನಿಮ್ಮ ಹಕ್ಕುಗಳು. ನಿಮ್ಮ ಮಾರ್ಗದರ್ಶನ.',
  },
  nonGovtShort: {
    en: 'Independent Citizen Guidance Platform · Not a Government Website',
    kn: 'ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆ · ಇದು ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್ ಅಲ್ಲ',
  },
  nonGovtBanner: {
    en: 'ARJIMITRA is an independent civic information guide for Karnataka citizens. We never collect Aadhaar, PAN, passwords, OTPs, bank details, or document uploads, and we never fetch live status directly—always use official .gov.in portals.',
    kn: 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕರ್ನಾಟಕ ನಾಗರಿಕರಿಗಾಗಿ ಇರುವ ಸ್ವತಂತ್ರ ಮಾಹಿತಿ ಮಾರ್ಗದರ್ಶಿಯಾಗಿದೆ. ನಾವು ಆಧಾರ್, ಪ್ಯಾನ್, ಪಾಸ್‌ವರ್ಡ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಎಂದಿಗೂ ಸಂಗ್ರಹಿಸುವುದಿಲ್ಲ ಮತ್ತು ನೇರ ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಪಡೆಯುವುದಿಲ್ಲ—ಯಾವಾಗಲೂ ಅಧಿಕೃತ .gov.in ಪೋರ್ಟಲ್ ಬಳಸಿ.',
  },
  nav: {
    home: { en: 'Home', kn: 'ಮುಖಪುಟ' },
    services: { en: 'Government Services', kn: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು' },
    districts: { en: 'Districts', kn: 'ಜಿಲ್ಲೆಗಳು' },
    scholarships: { en: 'Scholarships', kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ' },
    exams: { en: 'Exams & Recruitment', kn: 'ಪರೀಕ್ಷೆ ಮತ್ತು ನೇಮಕಾತಿ' },
    status: { en: 'Application Status', kn: 'ಅರ್ಜಿ ಸ್ಥಿತಿ' },
    rejections: { en: 'Rejection Help', kn: 'ತಿರಸ್ಕಾರ ಪರಿಹಾರ' },
    notifications: { en: 'Notifications', kn: 'ಪ್ರಕಟಣೆಗಳು' },
    help: { en: 'Help Center', kn: 'ಸಹಾಯ ಕೇಂದ್ರ' },
    dashboard: { en: 'My Dashboard', kn: 'ನನ್ನ ಡ್ಯಾಶ್‌ಬೋರ್ಡ್' },
    about: { en: 'About Us', kn: 'ನಮ್ಮ ಬಗ್ಗೆ' },
    privacy: { en: 'Privacy Policy', kn: 'ಗೌಪ್ಯತಾ ನೀತಿ' },
    terms: { en: 'Terms of Use', kn: 'ಬಳಕೆಯ ನಿಯಮಗಳು' },
  },
  navGroups: {
    primary: { en: 'Guidance Directory', kn: 'ಮಾರ್ಗದರ್ಶಿ ವಿಭಾಗಗಳು' },
    support: { en: 'Verification & Support', kn: 'ಪರಿಶೀಲನೆ ಮತ್ತು ಸಹಾಯ' },
    account: { en: 'Citizen Account', kn: 'ನಾಗರಿಕ ಖಾತೆ' },
    legal: { en: 'Transparency', kn: 'ಪಾರದರ್ಶಕತೆ' },
  },
  actions: {
    openOfficialPortal: { en: 'Apply on Official Portal', kn: 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ' },
    viewChecklist: { en: 'Open Full Service Guide', kn: 'ಸಂಪೂರ್ಣ ಸೇವಾ ಮಾರ್ಗದರ್ಶಿ ತೆರೆಯಿರಿ' },
    hideDetails: { en: 'Back to All Services', kn: 'ಎಲ್ಲಾ ಸೇವೆಗಳಿಗೆ ಹಿಂತಿರುಗಿ' },
    resetChecklist: { en: 'Clear Checks', kn: 'ಗುರುತು ತೆರವುಗೊಳಿಸಿ' },
    exploreAll: { en: 'Explore Directory', kn: 'ಸಂಪೂರ್ಣ ಪಟ್ಟಿ ನೋಡಿ' },
    searchPlaceholder: {
      en: 'Search Government Services, 31 districts, rejection fixes, scholarships, or exams...',
      kn: 'ಸರ್ಕಾರಿ ಸೇವೆಗಳು, 31 ಜಿಲ್ಲೆಗಳು, ತಿರಸ್ಕಾರ ಪರಿಹಾರ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಥವಾ ಪರೀಕ್ಷೆ ಹುಡುಕಿ...',
    },
    checkStatusOfficial: { en: 'Check Status on Official Portal', kn: 'ಅಧಿಕೃತ ಸೈಟ್‌ನಲ್ಲಿ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    switchToKn: { en: 'ಕನ್ನಡ', kn: 'ಕನ್ನಡ' },
    switchToEn: { en: 'English', kn: 'English' },
    guestModeLabel: { en: 'Guest Access · No Mandatory Login', kn: 'ಅತಿಥಿ ಪ್ರವೇಶ · ಕಡ್ಡಾಯ ಲಾಗಿನ್ ಇಲ್ಲ' },
    backToHome: { en: 'Back to Dashboard', kn: 'ಡ್ಯಾಶ್‌ಬೋರ್ಡ್‌ಗೆ ಹಿಂತಿರುಗಿ' },
    loginRegister: { en: 'Login / Register', kn: 'ಲಾಗಿನ್ / ನೋಂದಣಿ' },
    logout: { en: 'Logout', kn: 'ಲಾಗ್ ಔಟ್' },
    saveService: { en: 'Save Service', kn: 'ಸೇವೆ ಉಳಿಸಿ' },
    savedService: { en: 'Saved', kn: 'ಉಳಿಸಲಾಗಿದೆ' },
  },
  home: {
    heroTitle: {
      en: 'Fix Application Rejections Before You Re-Apply in Karnataka',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ಮರು ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮೊದಲು ಅರ್ಜಿ ತಿರಸ್ಕಾರಗಳನ್ನು ಸರಿಪಡಿಸಿ',
    },
    heroSubtitle: {
      en: 'Clear, step-by-step checklists, rejection remark explanations, all 31 district resources, scholarship rules, and direct links to official Karnataka & Central portals—with full guest access.',
      kn: 'ಸ್ಪಷ್ಟವಾದ ಹಂತ-ಹಂತದ ದಾಖಲೆ ಪಟ್ಟಿ, ತಿರಸ್ಕಾರ ಕಾರಣಗಳ ವಿವರಣೆ, ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳ ಮಾಹಿತಿ, ವಿದ್ಯಾರ್ಥಿವೇತನ ನಿಯಮಗಳು ಹಾಗೂ ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಪೋರ್ಟಲ್ ಲಿಂಕ್‌ಗಳು—ಸಂಪೂರ್ಣ ಅತಿಥಿ ಪ್ರವೇಶದೊಂದಿಗೆ.',
    },
    ctaPrimary: { en: 'Open Rejection Help Center', kn: 'ತಿರಸ್ಕಾರ ಪರಿಹಾರ ಕೇಂದ್ರ ತೆರೆಯಿರಿ' },
    ctaSecondary: { en: 'Browse Official Status Links', kn: 'ಅಧಿಕೃತ ಅರ್ಜಿ ಸ್ಥಿತಿ ಲಿಂಕ್ ನೋಡಿ' },
    metrics: {
      districts: { en: 'Karnataka Districts', kn: 'ಕರ್ನಾಟಕ ಜಿಲ್ಲೆಗಳು' },
      services: { en: 'Core Citizen Services', kn: 'ನಾಗರಿಕ ಸೇವೆಗಳು' },
      rejectionGuides: { en: 'Rejection Fix Guides', kn: 'ತಿರಸ್ಕಾರ ಪರಿಹಾರಗಳು' },
      guestAccess: { en: 'Sensitive Govt IDs Needed', kn: 'ಸೂಕ್ಷ್ಮ ಸರ್ಕಾರಿ ID ಅಗತ್ಯವಿಲ್ಲ' },
    },
    quickCategoriesTitle: { en: 'Citizen Guidance Modules', kn: 'ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವಿಭಾಗಗಳು' },
    spotlightTitle: { en: 'Most Common Rejection Fixes', kn: 'ಹೆಚ್ಚಾಗಿ ಕಂಡುಬರುವ ತಿರಸ್ಕಾರ ಪರಿಹಾರಗಳು' },
    notificationsPreviewTitle: { en: 'Recent Citizen Guidance Updates', kn: 'ಇತ್ತೀಚಿನ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ಮಾಹಿತಿ' },
    safetyCardTitle: { en: 'Citizen Data Safety Promise', kn: 'ನಾಗರಿಕ ದತ್ತಾಂಶ ಸುರಕ್ಷತಾ ಭರವಸೆ' },
    safetyPoints: [
      {
        en: 'Never enter Aadhaar, PAN, OTPs, bank numbers, or document uploads on guidance websites.',
        kn: 'ಮಾರ್ಗದರ್ಶಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಆಧಾರ್, ಪ್ಯಾನ್, OTP, ಬ್ಯಾಂಕ್ ವಿವರ ಅಥವಾ ದಾಖಲೆಗಳನ್ನು ಎಂದಿಗೂ ನಮೂದಿಸಬೇಡಿ.',
      },
      {
        en: 'Guest Mode saves checklist progress only in your browser; optional accounts sync only bookmarks, name, email, and preferences.',
        kn: 'ಅತಿಥಿ ಮೋಡ್‌ನಲ್ಲಿ ಚೆಕ್‌ಲಿಸ್ಟ್ ಗುರುತುಗಳು ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಮಾತ್ರ ಉಳಿಯುತ್ತವೆ; ಐಚ್ಛಿಕ ಖಾತೆಯಲ್ಲಿ ಕೇವಲ ಹೆಸರು, ಇಮೇಲ್ ಮತ್ತು ಉಳಿಸಿದ ಸೇವೆಗಳು ಸಿಂಕ್ ಆಗುತ್ತವೆ.',
      },
      {
        en: 'Always verify live application status exclusively on official .gov.in portals.',
        kn: 'ನಿಮ್ಮ ಅರ್ಜಿಯ ನೈಜ ಸ್ಥಿತಿಯನ್ನು ಯಾವಾಗಲೂ ಅಧಿಕೃತ .gov.in ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
      },
    ],
  },
  labels: {
    all: { en: 'All', kn: 'ಎಲ್ಲಾ' },
    eligibility: { en: 'Eligibility Criteria', kn: 'ಅರ್ಹತಾ ಮಾನದಂಡ' },
    documentsChecklist: { en: 'Document Readiness Checklist', kn: 'ದಾಖಲೆ ಸಿದ್ಧತಾ ಪಟ್ಟಿ' },
    applicationSteps: { en: 'Step-by-Step Application Flow', kn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಹಂತಗಳು' },
    commonRejections: { en: 'Common Rejection Causes', kn: 'ಸಾಮಾನ್ಯ ತಿರಸ್ಕಾರ ಕಾರಣಗಳು' },
    timeline: { en: 'Expected Timeline', kn: 'ನಿರೀಕ್ಷಿತ ಅವಧಿ' },
    fee: { en: 'Indicative Official Fee', kn: 'ಅಂದಾಜು ಅಧಿಕೃತ ಶುಲ್ಕ' },
    division: { en: 'Administrative Division', kn: 'ಆಡಳಿತ ವಿಭಾಗ' },
    taluks: { en: 'Major Taluks', kn: 'ಪ್ರಮುಖ ತಾಲೂಕುಗಳು' },
    civicCenters: { en: 'Local Facilitation Centers', kn: 'ಸ್ಥಳೀಯ ಸೇವಾ ಕೇಂದ್ರಗಳು' },
    requiredId: { en: 'Required Number / ID', kn: 'ಅಗತ್ಯವಿರುವ ಸಂಖ್ಯೆ / ID' },
    rootCause: { en: 'Why This Rejection Happens', kn: 'ತಿರಸ್ಕಾರಕ್ಕೆ ಪ್ರಮುಖ ಕಾರಣ' },
    fixSteps: { en: 'How to Fix Before Re-Applying', kn: 'ಮರು ಅರ್ಜಿಗೆ ಮುನ್ನ ಸರಿಪಡಿಸುವ ವಿಧಾನ' },
    appealChannel: { en: 'Escalation / Appeal Channel', kn: 'ಮೇಲ್ಮನವಿ / ದೂರು ವಿಭಾಗ' },
    noResults: { en: 'No matching items found. Try clearing filters or searching another term.', kn: 'ಯಾವುದೇ ಫಲಿತಾಂಶಗಳು ಕಂಡುಬಂದಿಲ್ಲ. ದಯವಿಟ್ಟು ಬೇರೆ ಪದವನ್ನು ಹುಡುಕಿ.' },
    savedLocally: { en: 'Saved in this browser (clearable anytime; subject to browser storage clearing).', kn: 'ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ (ಯಾವಾಗ ಬೇಕಾದರೂ ಅಳಿಸಬಹುದು).' },
  },
};

export function t(text: { en: string; kn: string }, lang: Language): string {
  return text[lang];
}
