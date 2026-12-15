import { ExamItem } from '../types';

export const EXAMS_DATA: ExamItem[] = [
  {
    id: 'kpsc',
    category: 'karnataka',
    name: { en: 'KPSC (KAS, FDA, SDA, Group C & Technical)', kn: 'ಕೆಪಿಎಸ್‌ಸಿ (KAS, FDA, SDA, ಗ್ರೂಪ್-ಸಿ ಮತ್ತು ತಾಂತ್ರಿಕ ಹುದ್ದೆಗಳು)' },
    conductingBody: { en: 'Karnataka Public Service Commission', kn: 'ಕರ್ನಾಟಕ ಲೋಕಸೇವಾ ಆಯೋಗ (KPSC)' },
    frequency: { en: 'Notification-based (Annual / Departmental)', kn: 'ಅಧಿಸೂಚನೆ ಆಧಾರಿತ (ವಾರ್ಷಿಕ / ಇಲಾಖಾವಾರು)' },
    eligibilitySummary: {
      en: 'Karnataka graduates / PUC / SSLC candidates depending on post; Kannada language paper & age relaxations per state rules.',
      kn: 'ಹುದ್ದೆಗನುಗುಣವಾಗಿ ಪದವಿ / ಪಿಯುಸಿ / ಎಸ್‌ಎಸ್‌ಎಲ್‌ಸಿ ವಿದ್ಯಾರ್ಹತೆ; ರಾಜ್ಯ ನಿಯಮದಂತೆ ಕನ್ನಡ ಪರೀಕ್ಷೆ ಮತ್ತು ವಯೋಮಿತಿ ಸಡಿಲಿಕೆ.',
    },
    keyPitfalls: [
      { en: 'Submitting expired OBC / EWS / 371(J) / Rural / Kannada Medium certificates past notification cut-off date.', kn: 'ಅಧಿಸೂಚನೆಯ ಕೊನೆಯ ದಿನಾಂಕದ ನಂತರದ ಅಥವಾ ಅವಧಿ ಮೀರಿದ ಜಾತಿ/ಗ್ರಾಮೀಣ/371(ಜೆ) ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸುವುದು.' },
      { en: 'Mismatch between SSLC marks card name and One-Time Registration (OTR) profile.', kn: 'SSLC ಅಂಕಪಟ್ಟಿಯಲ್ಲಿರುವ ಹೆಸರು ಮತ್ತು OTR ಪ್ರೊಫೈಲ್ ಹೆಸರಿನ ನಡುವೆ ವ್ಯತ್ಯಾಸ.' },
      { en: 'Missing Fee Receipt or incomplete final submit step after online payment.', kn: 'ಶುಲ್ಕ ಪಾವತಿಸಿದ ನಂತರ ಫೈನಲ್ ಸಬ್‌ಮಿಟ್ ಹಂತ ಪೂರ್ಣಗೊಳಿಸದಿರುವುದು.' },
    ],
    documentsRequired: [
      { en: 'SSLC Marks Card & Qualifying Degree/Diploma Certificates', kn: 'SSLC ಅಂಕಪಟ್ಟಿ ಮತ್ತು ವಿದ್ಯಾರ್ಹತೆ ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Reservation certificates (Caste-Income Form-F, Rural, Kannada Medium, 371J) valid on last date', kn: 'ಕೊನೆಯ ದಿನಾಂಕದಂದು ಮಾನ್ಯವಿರುವ ಮೀಸಲಾತಿ ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Recent passport photo & signature on plain white paper per pixel limits', kn: 'ಬಿಳಿ ಹಾಳೆಯ ಮೇಲಿನ ಸ್ಪಷ್ಟ ಸಹಿ ಮತ್ತು ಇತ್ತೀಚಿನ ಭಾವಚಿತ್ರ' },
    ],
    officialPortalName: 'KPSC Official Portal',
    officialPortalUrl: 'https://kpsc.kar.nic.in/',
  },
  {
    id: 'kea',
    category: 'karnataka',
    name: { en: 'KEA (KCET, PGCET, Village Accountant, PDO & Direct Recruitment)', kn: 'ಕೆಇಎ (KCET, PGCET, ಗ್ರಾಮ ಆಡಳಿತಾಧಿಕಾರಿ, PDO ನೇಮಕಾತಿ)' },
    conductingBody: { en: 'Karnataka Examinations Authority', kn: 'ಕರ್ನಾಟಕ ಪರೀಕ್ಷಾ ಪ್ರಾಧಿಕಾರ (KEA)' },
    frequency: { en: 'Annual Entrance + State Recruitment Drives', kn: 'ವಾರ್ಷಿಕ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಮತ್ತು ರಾಜ್ಯ ನೇಮಕಾತಿಗಳು' },
    eligibilitySummary: {
      en: 'Admissions to Engineering/Medical/PG plus direct recruitment for VAO, PDO, KMF, and state boards.',
      kn: 'ಇಂಜಿನಿಯರಿಂಗ್/ವೈದ್ಯಕೀಯ ಪ್ರವೇಶ ಪರೀಕ್ಷೆ ಹಾಗೂ ಗ್ರಾಮ ಆಡಳಿತಾಧಿಕಾರಿ, ಪಿಡಿಒ ಮುಂತಾದ ನೇಮಕಾತಿಗಳು.',
    },
    keyPitfalls: [
      { en: 'Claiming Karnataka Rural / Kannada Medium reservation without BEO counter-signature on study certificates.', kn: 'ಕ್ಷೇತ್ರ ಶಿಕ್ಷಣಾಧಿಕಾರಿ (BEO) ಮೇಲುರುಜು ಇಲ್ಲದ ಗ್ರಾಮೀಣ/ಕನ್ನಡ ಮಾಧ್ಯಮ ವ್ಯಾಸಂಗ ಪತ್ರ ಸಲ್ಲಿಸುವುದು.' },
      { en: 'Entering invalid RD number or failing document verification slot in SATS/KEA.', kn: 'ತಪ್ಪಾದ RD ಸಂಖ್ಯೆ ನಮೂದಿಸುವುದು ಅಥವಾ ದಾಖಲೆ ಪರಿಶೀಲನೆ ಹಂತ ತಪ್ಪಿಸಿಕೊಳ್ಳುವುದು.' },
    ],
    documentsRequired: [
      { en: 'SATS verified Study Certificates (minimum 7 years in Karnataka for CET)', kn: 'SATS ದೃಢೀಕೃತ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Valid RD numbers for Caste, Income, 371(J) certificates', kn: 'ಜಾತಿ, ಆದಾಯ, 371(ಜೆ) ಪ್ರಮಾಣಪತ್ರಗಳ ಮಾನ್ಯ RD ಸಂಖ್ಯೆಗಳು' },
      { en: 'BEO counter-signed Rural / Kannada Medium certificates (if claimed)', kn: 'BEO ಸಹಿ ಇರುವ ಗ್ರಾಮೀಣ / ಕನ್ನಡ ಮಾಧ್ಯಮ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    officialPortalName: 'KEA Official Portal',
    officialPortalUrl: 'https://cetonline.karnataka.gov.in/kea/',
  },
  {
    id: 'ksp-police',
    category: 'karnataka',
    name: { en: 'Karnataka State Police (Constable, PSI, KSRP, Armed)', kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ (PC, PSI, KSRP ನೇಮಕಾತಿ)' },
    conductingBody: { en: 'Karnataka State Police Recruitment Wing', kn: 'ಕರ್ನಾಟಕ ರಾಜ್ಯ ಪೊಲೀಸ್ ನೇಮಕಾತಿ ವಿಭಾಗ' },
    frequency: { en: 'Statewide Recruitment Notifications', kn: 'ರಾಜ್ಯವ್ಯಾಪಿ ನೇಮಕಾತಿ ಅಧಿಸೂಚನೆಗಳು' },
    eligibilitySummary: {
      en: 'PUC/12th for Civil/Armed Constable; Degree for PSI; strict physical endurance (ET/PST) and medical standards.',
      kn: 'ಪೊಲೀಸ್ ಕಾನ್ಸ್‌ಟೇಬಲ್‌ಗೆ ಪಿಯುಸಿ; ಪಿಎಸ್‌ಐ ಹುದ್ದೆಗೆ ಪದವಿ ಮತ್ತು ದೈಹಿಕ ಸಾಮರ್ಥ್ಯ ಪರೀಕ್ಷೆ ಕಡ್ಡಾಯ.',
    },
    keyPitfalls: [
      { en: 'Uploading thumb impression / signature in inverted or cropped format.', kn: 'ಹೆಬ್ಬೆಟ್ಟು ಗುರುತು ಅಥವಾ ಸಹಿಯನ್ನು ತಪ್ಪು ಅಳತೆ/ತಿರುಗಿಸಿದ ಸ್ಥಿತಿಯಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದು.' },
      { en: 'Applying under Ex-Servicemen / NCC / Sports without matching original discharge/merit records.', kn: 'ಮೂಲ ದಾಖಲೆಗಳಿಲ್ಲದೆ ವಿಶೇಷ ಮೀಸಲಾತಿ ವಿಭಾಗದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು.' },
    ],
    documentsRequired: [
      { en: 'SSLC, PUC / Graduation Certificates & Physical fitness readiness', kn: 'SSLC, ಪಿಯುಸಿ / ಪದವಿ ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Valid Caste / Income / Kalyana Karnataka 371J / Project Displaced certificates', kn: 'ಮಾನ್ಯ ಜಾತಿ / ಆದಾಯ / 371J ಪ್ರಮಾಣಪತ್ರಗಳು' },
    ],
    officialPortalName: 'KSP Recruitment Portal',
    officialPortalUrl: 'https://ksp.karnataka.gov.in/',
  },
  {
    id: 'upsc',
    category: 'central',
    name: { en: 'UPSC (Civil Services, CDS, NDA, CAPF)', kn: 'ಯುಪಿಎಸ್‌ಸಿ (IAS/IPS, CDS, NDA, CAPF)' },
    conductingBody: { en: 'Union Public Service Commission', kn: 'ಕೇಂದ್ರ ಲೋಕಸೇವಾ ಆಯೋಗ (UPSC)' },
    frequency: { en: 'Annual Calendar', kn: 'ವಾರ್ಷಿಕ ಪರೀಕ್ಷಾ ವೇಳಾಪಟ್ಟಿ' },
    eligibilitySummary: {
      en: 'National-level officer services; OTR mandatory before filling Prelims/DAF.',
      kn: 'ರಾಷ್ಟ್ರಮಟ್ಟದ ನಾಗರಿಕ ಸೇವೆಗಳು; ಪ್ರಿಲಿಮ್ಸ್ ಅರ್ಜಿಗೂ ಮುನ್ನ OTR ನೋಂದಣಿ ಕಡ್ಡಾಯ.',
    },
    keyPitfalls: [
      { en: 'Photo without applicant name & date printed if specified in the latest UPSC notification, or blurred face.', kn: 'ಇತ್ತೀಚಿನ UPSC ನಿಯಮದಂತೆ ಸ್ಪಷ್ಟ ಭಾವಚಿತ್ರ ಅಪ್‌ಲೋಡ್ ಮಾಡದಿರುವುದು.' },
      { en: 'Central OBC-NCL certificate format mismatch (Karnataka State Form-F is NOT valid for Central UPSC/SSC/RRB; obtain Central OBC format).', kn: 'ಕೇಂದ್ರ ಪರೀಕ್ಷೆಗಳಿಗೆ ರಾಜ್ಯದ ಪ್ರಮಾಣಪತ್ರ ಸಲ್ಲಿಸುವುದು (ಕೇಂದ್ರ ನಿಗದಿತ OBC-NCL/SC/ST ನಮೂನೆ ಕಡ್ಡಾಯ).' },
    ],
    documentsRequired: [
      { en: 'UPSC OTR Registration & Photo ID card', kn: 'UPSC OTR ನೋಂದಣಿ ಮತ್ತು ಫೋಟೋ ಗುರುತಿನ ಚೀಟಿ' },
      { en: 'Central Government format OBC-NCL / EWS / SC / ST Certificate', kn: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ನಮೂನೆಯ OBC-NCL / EWS / SC / ST ಪ್ರಮಾಣಪತ್ರ' },
    ],
    officialPortalName: 'UPSC Official Website',
    officialPortalUrl: 'https://upsc.gov.in/',
  },
  {
    id: 'ssc',
    category: 'central',
    name: { en: 'SSC (CGL, CHSL, MTS, GD Constable, JE)', kn: 'ಎಸ್‌ಎಸ್‌ಸಿ (CGL, CHSL, MTS, GD, JE ಪರೀಕ್ಷೆಗಳು)' },
    conductingBody: { en: 'Staff Selection Commission (KKR Region — Bengaluru)', kn: 'ಸಿಬ್ಬಂದಿ ನೇಮಕಾತಿ ಆಯೋಗ (SSC KKR ಬೆಂಗಳೂರು)' },
    frequency: { en: 'Annual Multi-Exam Calendar', kn: 'ವಾರ್ಷಿಕ ಪರೀಕ್ಷಾ ಕ್ಯಾಲೆಂಡರ್' },
    eligibilitySummary: {
      en: '10th/12th/Graduation level central clerical, inspector, and paramilitary recruitments.',
      kn: '10ನೇ, 12ನೇ ಮತ್ತು ಪದವಿ ಮಟ್ಟದ ಕೇಂದ್ರ ಸರ್ಕಾರಿ ಹುದ್ದೆಗಳ ನೇಮಕಾತಿ.',
    },
    keyPitfalls: [
      { en: 'Live webcam photo capture errors: wear no spectacles, face camera straight with plain background.', kn: 'ಲೈವ್ ಫೋಟೋ ತೆಗೆಯುವಾಗ ಕನ್ನಡಕ ಧರಿಸುವುದು ಅಥವಾ ಮಸುಕಾದ ಹಿನ್ನೆಲೆ ಇರುವುದು ತಿರಸ್ಕಾರಕ್ಕೆ ಕಾರಣವಾಗುತ್ತದೆ.' },
      { en: 'Using State OBC format instead of Central Govt OBC-NCL format before crucial date.', kn: 'ನಿರ್ಣಾಯಕ ದಿನಾಂಕದೊಳಗಿನ ಕೇಂದ್ರ OBC-NCL ನಮೂನೆ ಇಲ್ಲದಿರುವುದು.' },
    ],
    documentsRequired: [
      { en: 'SSC OTR Profile (ssc.gov.in)', kn: 'SSC OTR ಪ್ರೊಫೈಲ್' },
      { en: 'Central format Caste/EWS certificate & Educational marks cards', kn: 'ಕೇಂದ್ರ ನಮೂನೆಯ ಮೀಸಲಾತಿ ಮತ್ತು ಶೈಕ್ಷಣಿಕ ದಾಖಲೆಗಳು' },
    ],
    officialPortalName: 'SSC New Portal',
    officialPortalUrl: 'https://ssc.gov.in/',
  },
  {
    id: 'banking-ibps',
    category: 'banking',
    name: { en: 'Banking Exams (IBPS PO/Clerk/RRB & SBI)', kn: 'ಬ್ಯಾಂಕಿಂಗ್ ಪರೀಕ್ಷೆಗಳು (IBPS PO/Clerk/RRB ಮತ್ತು SBI)' },
    conductingBody: { en: 'IBPS & State Bank of India', kn: 'IBPS ಮತ್ತು ಸ್ಟೇಟ್ ಬ್ಯಾಂಕ್ ಆಫ್ ಇಂಡಿಯಾ' },
    frequency: { en: 'Annual Cycles (Regional Rural Banks include Karnataka Gramin Banks)', kn: 'ವಾರ್ಷಿಕ ಪರೀಕ್ಷೆಗಳು (ಕರ್ನಾಟಕ ಗ್ರಾಮೀಣ ಬ್ಯಾಂಕ್‌ಗಳೂ ಸೇರಿ)' },
    eligibilitySummary: {
      en: 'Graduate degree; Kannada language proficiency required for Karnataka Clerk & RRB state vacancies.',
      kn: 'ಪದವಿ ವಿದ್ಯಾರ್ಹತೆ; ಕರ್ನಾಟಕ ಕ್ಲರ್ಕ್ ಮತ್ತು RRB ಹುದ್ದೆಗಳಿಗೆ ಕನ್ನಡ ಭಾಷಾ ಜ್ಞಾನ ಅಗತ್ಯ.',
    },
    keyPitfalls: [
      { en: 'Handwritten declaration written in ALL CAPS or copied by someone else (must be in applicant handwriting in English on white paper).', kn: 'ಸ್ವಯಂ ಹಸ್ತಾಕ್ಷರ ಘೋಷಣೆಯನ್ನು (Handwritten Declaration) ಕ್ಯಾಪಿಟಲ್ ಅಕ್ಷರಗಳಲ್ಲಿ ಬರೆಯುವುದು ಅಥವಾ ಬೇರೆಯವರಿಂದ ಬರೆಸುವುದು.' },
      { en: 'Left thumb impression smudged or signature in capital letters.', kn: 'ಹೆಬ್ಬೆಟ್ಟು ಗುರುತು ಅಸ್ಪಷ್ಟವಾಗಿರುವುದು ಅಥವಾ ಸಹಿಯನ್ನು ಕ್ಯಾಪಿಟಲ್ ಅಕ್ಷರದಲ್ಲಿ ಹಾಕುವುದು.' },
    ],
    documentsRequired: [
      { en: 'Handwritten Declaration text scanned clearly per IBPS KB size', kn: 'ನಿಗದಿತ ಗಾತ್ರದಲ್ಲಿ ಸ್ಕ್ಯಾನ್ ಮಾಡಿದ ಹಸ್ತಾಕ್ಷರ ಘೋಷಣೆ' },
      { en: 'Photo, Signature, Left Thumb Impression & Degree certificate', kn: 'ಫೋಟೋ, ಸಹಿ, ಎಡಗೈ ಹೆಬ್ಬೆಟ್ಟು ಗುರುತು ಮತ್ತು ಪದವಿ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    officialPortalName: 'IBPS Official Portal',
    officialPortalUrl: 'https://www.ibps.in/',
  },
  {
    id: 'railway-rrb',
    category: 'railway',
    name: { en: 'Railway Recruitment (RRB Bengaluru / Hubballi — NTPC, ALP, Group D)', kn: 'ರೈಲ್ವೆ ನೇಮಕಾತಿ (RRB ಬೆಂಗಳೂರು / ಹುಬ್ಬಳ್ಳಿ — NTPC, ALP, ಗ್ರೂಪ್-ಡಿ)' },
    conductingBody: { en: 'Railway Recruitment Boards (RRB Bengaluru & SWR Hubballi)', kn: 'ರೈಲ್ವೆ ನೇಮಕಾತಿ ಮಂಡಳಿ (RRB ಬೆಂಗಳೂರು & ಹುಬ್ಬಳ್ಳಿ)' },
    frequency: { en: 'Annual RRB Calendar', kn: 'ವಾರ್ಷಿಕ RRB ನೇಮಕಾತಿ ಕ್ಯಾಲೆಂಡರ್' },
    eligibilitySummary: {
      en: '10th/ITI/Diploma/Degree vacancies across South Western Railway & Indian Railways.',
      kn: 'ನೈಋತ್ಯ ರೈಲ್ವೆ ಮತ್ತು ಭಾರತೀಯ ರೈಲ್ವೆಯಲ್ಲಿ 10ನೇ/ಐಟಿಐ/ಡಿಪ್ಲೊಮಾ/ಪದವಿ ಹುದ್ದೆಗಳು.',
    },
    keyPitfalls: [
      { en: 'Applying to multiple RRBs for the same CEN notification leads to automatic cancellation.', kn: 'ಒಂದೇ ಅಧಿಸೂಚನೆಗೆ ಒಂದಕ್ಕಿಂತ ಹೆಚ್ಚು RRB ವಲಯಗಳಿಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿದರೆ ಅರ್ಜಿ ರದ್ದಾಗುತ್ತದೆ.' },
      { en: 'Uploading selfies, goggles photos, or unreadable signatures.', kn: 'ಸೆಲ್ಫಿ ಫೋಟೋ, ಕನ್ನಡಕದ ಫೋಟೋ ಅಥವಾ ಅಸ್ಪಷ್ಟ ಸಹಿ ಅಪ್‌ಲೋಡ್ ಮಾಡುವುದು.' },
    ],
    documentsRequired: [
      { en: 'RRB Common Account Profile & Educational/ITI NCVT Certificates', kn: 'RRB ಖಾತೆ ಮತ್ತು ಶೈಕ್ಷಣಿಕ / ITI NCVT ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Central Govt format SC/ST/OBC-NCL/EWS & EBC certificate (if fee concession claimed)', kn: 'ಕೇಂದ್ರ ನಮೂನೆಯ ಮೀಸಲಾತಿ ಮತ್ತು ಶುಲ್ಕ ರಿಯಾಯಿತಿ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    officialPortalName: 'RRB Bengaluru',
    officialPortalUrl: 'https://www.rrbbnc.gov.in/',
  },
];
