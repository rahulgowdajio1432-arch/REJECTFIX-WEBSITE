import { FaqItem } from '../types';

export const HELP_FAQS: FaqItem[] = [
  {
    id: 'faq-non-govt',
    topic: 'general',
    question: {
      en: 'Is ARJIMITRA a Government of Karnataka website?',
      kn: 'ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಕರ್ನಾಟಕ ಸರ್ಕಾರದ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್ ಆಗಿದೆಯೇ?',
    },
    answer: {
      en: 'No. ARJIMITRA is an independent citizen guidance platform created to explain document checklists, rejection reasons, and official procedures in simple English and Kannada. You must always submit applications and check live status on official .gov.in portals.',
      kn: 'ಇಲ್ಲ. ಅರ್ಜಿಮಿತ್ರ (ARJIMITRA) ಒಂದು ಸ್ವತಂತ್ರ ನಾಗರಿಕ ಮಾರ್ಗದರ್ಶನ ವೇದಿಕೆಯಾಗಿದೆ. ಅರ್ಜಿ ಸಲ್ಲಿಕೆ ಮತ್ತು ನೈಜ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆಗಾಗಿ ನೀವು ಯಾವಾಗಲೂ ಅಧಿಕೃತ .gov.in ಪೋರ್ಟಲ್‌ಗಳನ್ನೇ ಬಳಸಬೇಕು.',
    },
  },
  {
    id: 'faq-guest-access',
    topic: 'privacy',
    question: {
      en: 'Why does ARJIMITRA not ask for login, Aadhaar, PAN, or document uploads?',
      kn: 'ಅರ್ಜಿಮಿತ್ರದಲ್ಲಿ ಲಾಗಿನ್, ಆಧಾರ್, ಪ್ಯಾನ್ ಅಥವಾ ದಾಖಲೆ ಅಪ್‌ಲೋಡ್ ಏಕೆ ಕೇಳಲಾಗುವುದಿಲ್ಲ?',
    },
    answer: {
      en: 'For citizen data protection and safety. Sensitive identifiers like Aadhaar, PAN, OTPs, passwords, and bank details should only ever be entered on verified official government websites—never on third-party informational portals.',
      kn: 'ನಾಗರಿಕರ ಗೌಪ್ಯತೆ ಮತ್ತು ಸುರಕ್ಷತೆಗಾಗಿ. ಆಧಾರ್, ಪ್ಯಾನ್, OTP, ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರಗಳನ್ನು ಅಧಿಕೃತ ಸರ್ಕಾರಿ ವೆಬ್‌ಸೈಟ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ನಮೂದಿಸಬೇಕು.',
    },
  },
  {
    id: 'faq-sakala',
    topic: 'sakala',
    question: {
      en: 'What is Sakala in Karnataka and how does it help if my certificate is delayed?',
      kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ "ಸಕಾಲ" (Sakala) ಎಂದರೇನು ಮತ್ತು ಅರ್ಜಿ ವಿಳಂಬವಾದರೆ ಅದು ಹೇಗೆ ಸಹಾಯ ಮಾಡುತ್ತದೆ?',
    },
    answer: {
      en: 'The Karnataka Guarantee of Services to Citizens Act (Sakala) fixes statutory delivery deadlines (e.g., 7–21 working days for certificates). If your application crosses the due date without decision, you can file a Sakala appeal or call the Sakala helpline 080-44554455 / 1902.',
      kn: 'ಸಕಾಲ ಕಾಯ್ದೆಯಡಿ ನಾಗರಿಕ ಸೇವೆಗಳಿಗೆ ನಿಗದಿತ ಕಾಲಮಿತಿ ಇರುತ್ತದೆ (ಉದಾ: 7–21 ಕಾರ್ಯದಿನಗಳು). ನಿಗದಿತ ಅವಧಿ ಮೀರಿದರೆ ಸಕಾಲ ಮೇಲ್ಮನವಿ ಸಲ್ಲಿಸಬಹುದು ಅಥವಾ 080-44554455 / 1902 ಸಹಾಯವಾಣಿಗೆ ಕರೆ ಮಾಡಬಹುದು.',
    },
  },
  {
    id: 'faq-reapply',
    topic: 'rejections',
    question: {
      en: 'Should I immediately submit the exact same documents again after a rejection?',
      kn: 'ಅರ್ಜಿ ತಿರಸ್ಕೃತಗೊಂಡ ತಕ್ಷಣ ಅದೇ ದಾಖಲೆಗಳನ್ನು ಮತ್ತೆ ಅಪ್‌ಲೋಡ್ ಮಾಡಬಹುದೇ?',
    },
    answer: {
      en: 'No. Re-applying without fixing the rejection remark usually causes a second rejection and wastes statutory fees. First read the Village Accountant / RI / Nodal Officer remark, fix the underlying mismatch (address, name, NPCI, or missing enclosure), and then re-apply.',
      kn: 'ಬೇಡ. ತಿರಸ್ಕಾರಕ್ಕೆ ಕಾರಣವಾದ ತಪ್ಪನ್ನು ಸರಿಪಡಿಸದೆ ಮರು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದರೆ ಮತ್ತೆ ತಿರಸ್ಕೃತಗೊಳ್ಳುತ್ತದೆ. ಮೊದಲು ಅಧಿಕಾರಿಗಳ ಷರಾ ಓದಿ, ತಪ್ಪನ್ನು ಸರಿಪಡಿಸಿದ ನಂತರವೇ ಹೊಸ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
    },
  },
  {
    id: 'faq-rd-number',
    topic: 'rejections',
    question: {
      en: 'What is an RD Number on Karnataka certificates and how long is it valid?',
      kn: 'ಕರ್ನಾಟಕದ ಪ್ರಮಾಣಪತ್ರಗಳಲ್ಲಿರುವ RD ಸಂಖ್ಯೆ ಎಂದರೇನು ಮತ್ತು ಅದರ ಮಾನ್ಯತೆ ಎಷ್ಟು?',
    },
    answer: {
      en: 'An RD Number (Revenue Department unique number starting with RD...) is printed on digitally signed Nadakacheri certificates. SC/ST Caste certificates generally have permanent validity once issued in digital RD format, whereas Income and OBC Non-Creamy Layer certificates are typically valid for 5 years (or 1 year for specific schemes—check scheme rules).',
      kn: 'ನಾಡಕಚೇರಿ ಪ್ರಮಾಣಪತ್ರಗಳ ಮೇಲೆ RD... ಎಂದು ಆರಂಭವಾಗುವ ವಿಶಿಷ್ಟ ಸಂಖ್ಯೆ ಇರುತ್ತದೆ. ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರವು ಸಾಮಾನ್ಯವಾಗಿ ಶಾಶ್ವತ ಮಾನ್ಯತೆ ಹೊಂದಿರುತ್ತದೆ; ಆದಾಯ ಮತ್ತು ಪ್ರವರ್ಗ ಪ್ರಮಾಣಪತ್ರಗಳು ಸಾಮಾನ್ಯವಾಗಿ 5 ವರ್ಷ (ಕೆಲ ಯೋಜನೆಗಳಿಗೆ 1 ವರ್ಷ) ಮಾನ್ಯತೆ ಹೊಂದಿರುತ್ತವೆ.',
    },
  },
];

export const OFFICIAL_HELPLINES = [
  {
    name: { en: 'Karnataka Janaspandana / Citizen Helpline', kn: 'ಕರ್ನಾಟಕ ಜನಸ್ಪಂದನ / ನಾಗರಿಕ ಸಹಾಯವಾಣಿ' },
    number: '1902',
    hours: { en: 'Statewide Integrated Citizen Grievance & Sakala Support', kn: 'ರಾಜ್ಯವ್ಯಾಪಿ ನಾಗರಿಕ ದೂರು ಮತ್ತು ಸಕಾಲ ಸಹಾಯ' },
  },
  {
    name: { en: 'Seva Sindhu & KarnatakaOne Helpdesk', kn: 'ಸೇವಾ ಸಿಂಧು ಮತ್ತು ಕರ್ನಾಟಕ ಒನ್ ಸಹಾಯವಾಣಿ' },
    number: '080-44554455',
    hours: { en: 'Mon – Sat · 8:00 AM – 8:00 PM', kn: 'ಸೋಮವಾರ – ಶನಿವಾರ · ಬೆಳಿಗ್ಗೆ 8:00 – ರಾತ್ರಿ 8:00' },
  },
  {
    name: { en: 'SSP Scholarship Helpline (Karnataka)', kn: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಸಹಾಯವಾಣಿ' },
    number: '080-35254757',
    hours: { en: 'Working Days · Office Hours', kn: 'ಕಚೇರಿ ಕೆಲಸದ ದಿನಗಳು' },
  },
  {
    name: { en: 'Ahara / Ration Card Helpline', kn: 'ಆಹಾರ / ರೇಷನ್ ಕಾರ್ಡ್ ಸಹಾಯವಾಣಿ' },
    number: '1967 / 1800-425-9339',
    hours: { en: 'Toll-Free Food & Civil Supplies Support', kn: 'ಉಚಿತ ಆಹಾರ ಮತ್ತು ನಾಗರಿಕ ಸರಬರಾಜು ಸಹಾಯವಾಣಿ' },
  },
];
