import { ScholarshipItem } from '../types';

export const SCHOLARSHIPS_DATA: ScholarshipItem[] = [
  {
    id: 'ssp-post-matric',
    category: 'state',
    name: { en: 'SSP Post-Matric Scholarship (Karnataka)', kn: 'SSP ಮೆಟ್ರಿಕ್ ನಂತರದ ವಿದ್ಯಾರ್ಥಿವೇತನ (ಕರ್ನಾಟಕ)' },
    provider: { en: 'Social Welfare, Backward Classes, Tribal & Minority Depts via SSP', kn: 'ಸಮಾಜ ಕಲ್ಯಾಣ, ಹಿಂದುಳಿದ ವರ್ಗ, ಪರಿಶಿಷ್ಟ ವರ್ಗ ಮತ್ತು ಅಲ್ಪಸಂಖ್ಯಾತರ ಇಲಾಖೆ (SSP)' },
    amountOrBenefit: { en: 'Fee reimbursement + Vidyasiri / maintenance allowance per course', kn: 'ಕೋರ್ಸ್ ಅನುಸಾರ ಶುಲ್ಕ ಮರುಪಾವತಿ + ವಿದ್ಯಾಸಿರಿ / ನಿರ್ವಹಣಾ ಭತ್ಯೆ' },
    statusLabel: { en: 'Annual Renewal & Fresh Cycles', kn: 'ವಾರ್ಷಿಕ ನವೀಕರಣ ಮತ್ತು ಹೊಸ ಅರ್ಜಿ' },
    eligibility: [
      { en: 'Karnataka domicile students studying PUC, Degree, Diploma, PG, Engineering, Medical, or ITI.', kn: 'ಪಿಯುಸಿ, ಪದವಿ, ಡಿಪ್ಲೊಮಾ, ಸ್ನಾತಕೋತ್ತರ, ಇಂಜಿನಿಯರಿಂಗ್, ವೈದ್ಯಕೀಯ ಅಥವಾ ಐಟಿಐ ಓದುತ್ತಿರುವ ಕರ್ನಾಟಕ ವಿದ್ಯಾರ್ಥಿಗಳು.' },
      { en: 'Valid Caste and Income certificate (RD number) within department income limits.', kn: 'ಇಲಾಖೆಯ ಆದಾಯ ಮಿತಿಯೊಳಗಿನ ಮಾನ್ಯ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ).' },
      { en: 'Minimum previous year attendance and pass/promotion eligibility per scheme rules.', kn: 'ಯೋಜನೆ ನಿಯಮದಂತೆ ಹಿಂದಿನ ವರ್ಷದ ಕನಿಷ್ಠ ಹಾಜರಾತಿ ಮತ್ತು ಉತ್ತೀರ್ಣ ಅರ್ಹತೆ.' },
    ],
    documents: [
      { en: 'SSP Student ID & College/University Registration (SATS / UUCMS ID)', kn: 'SSP ವಿದ್ಯಾರ್ಥಿ ID ಮತ್ತು ಕಾಲೇಜು/ವಿಶ್ವವಿದ್ಯಾಲಯ ನೋಂದಣಿ ಸಂಖ್ಯೆ (UUCMS / SATS)' },
      { en: 'Valid Caste & Income Certificate RD Number (issued in Karnataka)', kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ನೀಡಲಾದ ಮಾನ್ಯ ಜಾತಿ ಮತ್ತು ಆದಾಯ ಪ್ರಮಾಣಪತ್ರದ RD ಸಂಖ್ಯೆ' },
      { en: 'Fee Receipt & Hostel/Bonafide verification (if hostel resident)', kn: 'ಶುಲ್ಕ ರಶೀದಿ ಮತ್ತು ಹಾಸ್ಟೆಲ್/ಬೋನಫೈಡ್ ದೃಢೀಕರಣ (ಹಾಸ್ಟೆಲ್ ವಿದ್ಯಾರ್ಥಿಗಳಾಗಿದ್ದರೆ)' },
      { en: 'Bank account seeded with NPCI / DBT (verify at bank branch)', kn: 'NPCI / DBT ಲಿಂಕ್ ಆಗಿರುವ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ (ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿ)' },
    ],
    rejectionPrevention: [
      { en: 'Ensure name on College UUCMS/SATS matches SSLC marks card and e-KYC record exactly.', kn: 'ಕಾಲೇಜು UUCMS/SATS ನಲ್ಲಿರುವ ಹೆಸರು SSLC ಅಂಕಪಟ್ಟಿ ಮತ್ತು e-KYC ದಾಖಲೆಗೆ ಸಂಪೂರ್ಣ ಹೊಂದಿಕೆಯಾಗಬೇಕು.' },
      { en: 'Verify NPCI mapper status at your bank before e-Attestation.', kn: 'ಇ-ದೃಢೀಕರಣಕ್ಕೂ ಮುನ್ನ ನಿಮ್ಮ ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ NPCI ಮ್ಯಾಪಿಂಗ್ ಸಕ್ರಿಯವಾಗಿದೆಯೇ ಖಚಿತಪಡಿಸಿ.' },
      { en: 'Complete e-Attestation at your college nodal officer desk before portal cutoff.', kn: 'ಪೋರ್ಟಲ್ ಕೊನೆಯ ದಿನಾಂಕದೊಳಗೆ ಕಾಲೇಜಿನ ನೋಡಲ್ ಅಧಿಕಾರಿಯಿಂದ ಇ-ಅಟೆಸ್ಟೇಶನ್ ಪೂರ್ಣಗೊಳಿಸಿ.' },
    ],
    officialPortalName: 'SSP Post-Matric Portal',
    officialPortalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
  },
  {
    id: 'ssp-pre-matric',
    category: 'state',
    name: { en: 'SSP Pre-Matric Scholarship (Class 1 to 10)', kn: 'SSP ಮೆಟ್ರಿಕ್ ಪೂರ್ವ ವಿದ್ಯಾರ್ಥಿವೇತನ (1ರಿಂದ 10ನೇ ತರಗತಿ)' },
    provider: { en: 'Government of Karnataka (SC/ST/OBC/Minority Welfare)', kn: 'ಕರ್ನಾಟಕ ಸರ್ಕಾರ (ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ/ಒಬಿಸಿ/ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ)' },
    amountOrBenefit: { en: 'Annual tuition & maintenance support (Day Scholar / Hosteller)', kn: 'ವಾರ್ಷಿಕ ಶಾಲಾ ಮತ್ತು ನಿರ್ವಹಣಾ ಸಹಾಯಧನ' },
    statusLabel: { en: 'School-verified SATS Integration', kn: 'ಶಾಲೆಯ SATS ಆಧಾರಿತ ಪರಿಶೀಲನೆ' },
    eligibility: [
      { en: 'Students enrolled in Classes 1–10 in recognized Karnataka schools with valid SATS ID.', kn: 'ಮಾನ್ಯತೆ ಪಡೆದ ಕರ್ನಾಟಕ ಶಾಲೆಗಳಲ್ಲಿ 1–10ನೇ ತರಗತಿ ಓದುತ್ತಿರುವ SATS ID ಹೊಂದಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು.' },
    ],
    documents: [
      { en: 'Student SATS ID from school', kn: 'ಶಾಲೆಯಿಂದ ಪಡೆದ ವಿದ್ಯಾರ್ಥಿ SATS ID' },
      { en: 'Parent/Student valid RD number for Caste & Income Certificate', kn: 'ಪೋಷಕರ ಅಥವಾ ವಿದ್ಯಾರ್ಥಿಯ ಮಾನ್ಯ ಜಾತಿ/ಆದಾಯ RD ಸಂಖ್ಯೆ' },
      { en: 'Parent or Joint Bank account active for DBT', kn: 'DBT ಸಕ್ರಿಯವಿರುವ ಪೋಷಕರ ಅಥವಾ ಜಂಟಿ ಬ್ಯಾಂಕ್ ಖಾತೆ' },
    ],
    rejectionPrevention: [
      { en: 'Ask school headmaster/teacher to update SATS student caste & parent details before applying.', kn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ಮುನ್ನ ಶಾಲೆಯ SATS ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಜಾತಿ ಮತ್ತು ಪೋಷಕರ ವಿವರ ನವೀಕರಿಸಲು ತಿಳಿಸಿ.' },
    ],
    officialPortalName: 'SSP Pre-Matric Portal',
    officialPortalUrl: 'https://ssp.karnataka.gov.in/',
  },
  {
    id: 'nsp-scholarships',
    category: 'central',
    name: { en: 'NSP Central & AICTE Scholarships (National Scholarship Portal)', kn: 'NSP ಕೇಂದ್ರ ಮತ್ತು AICTE ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್' },
    provider: { en: 'Ministry of Electronics & IT / Central Ministries', kn: 'ಕೇಂದ್ರ ಸರ್ಕಾರದ ವಿವಿಧ ಸಚಿವಾಲಯಗಳು (NSP)' },
    amountOrBenefit: { en: 'Central Sector Scheme, Pragati, Saksham, Merit-cum-Means & NMMS', kn: 'ಸೆಂಟ್ರಲ್ ಸೆಕ್ಟರ್, ಪ್ರಗತಿ, ಸಕ್ಷಮ್, NMMS ಮತ್ತು ಮೆರಿಟ್ ವಿದ್ಯಾರ್ಥಿವೇತನ' },
    statusLabel: { en: 'OTR (One-Time Registration) Mandatory', kn: 'OTR ಏಕಕಾಲಿಕ ನೋಂದಣಿ ಕಡ್ಡಾಯ' },
    eligibility: [
      { en: 'Meritorious students meeting ministry-specific 12th percentile, technical course, or disability criteria.', kn: 'ಆಯಾ ಸಚಿವಾಲಯದ ಅಂಕ, ತಾಂತ್ರಿಕ ಕೋರ್ಸ್ ಅಥವಾ ಅರ್ಹತಾ ನಿಯಮಗಳನ್ನು ಪೂರೈಸುವ ವಿದ್ಯಾರ್ಥಿಗಳು.' },
    ],
    documents: [
      { en: 'NSP OTR ID (One-Time Registration number)', kn: 'NSP OTR ಗುರುತಿನ ಸಂಖ್ಯೆ' },
      { en: 'Institute Bonafide Certificate & Fee Structure', kn: 'ಸಂಸ್ಥೆಯ ಬೋನಫೈಡ್ ಪತ್ರ ಮತ್ತು ಶುಲ್ಕ ವಿವರ' },
      { en: 'Previous academic marks cards & Income/Caste certificates', kn: 'ಹಿಂದಿನ ತರಗತಿ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಆದಾಯ/ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    rejectionPrevention: [
      { en: 'Complete NSP Face Authentication / OTR verification carefully; never create duplicate OTR profiles.', kn: 'NSP OTR ದೃಢೀಕರಣವನ್ನು ಸರಿಯಾಗಿ ಪೂರ್ಣಗೊಳಿಸಿ; ಎರಡು ಬಾರಿ ನೋಂದಣಿ ಮಾಡಬೇಡಿ.' },
      { en: 'Confirm your institute has renewed its AISHE/UDISE profile on NSP before final submission.', kn: 'ನಿಮ್ಮ ಕಾಲೇಜು/ಶಾಲೆಯ AISHE/UDISE ಪ್ರೊಫೈಲ್ NSP ನಲ್ಲಿ ನವೀಕರಣಗೊಂಡಿದೆಯೇ ಖಚಿತಪಡಿಸಿ.' },
    ],
    officialPortalName: 'National Scholarship Portal',
    officialPortalUrl: 'https://scholarships.gov.in/',
  },
  {
    id: 'minority-dom',
    category: 'minority',
    name: { en: 'Karnataka Minority Welfare Scholarships (DOM)', kn: 'ಕರ್ನಾಟಕ ಅಲ್ಪಸಂಖ್ಯಾತರ ಕಲ್ಯಾಣ ವಿದ್ಯಾರ್ಥಿವೇತನ (DOM)' },
    provider: { en: 'Directorate of Minorities, Govt of Karnataka', kn: 'ಅಲ್ಪಸಂಖ್ಯಾತರ ನಿರ್ದೇಶನಾಲಯ, ಕರ್ನಾಟಕ ಸರ್ಕಾರ' },
    amountOrBenefit: { en: 'Pre-Matric, Post-Matric, M.Phil/PhD Fellowship & Overseas Support', kn: 'ಮೆಟ್ರಿಕ್ ಪೂರ್ವ, ನಂತರ, ಸಂಶೋಧನಾ ಮತ್ತು ವಿದೇಶಿ ಶಿಕ್ಷಣ ನೆರವು' },
    statusLabel: { en: 'Applications via SSP / DOM', kn: 'SSP ಮತ್ತು DOM ಪೋರ್ಟಲ್ ಮೂಲಕ ಅರ್ಜಿ' },
    eligibility: [
      { en: 'Karnataka domicile students belonging to Muslim, Christian, Jain, Buddhist, Sikh, or Parsi communities.', kn: 'ಮುಸ್ಲಿಂ, ಕ್ರಿಶ್ಚಿಯನ್, ಜೈನ, ಬೌದ್ಧ, ಸಿಖ್ ಅಥವಾ ಪಾರ್ಸಿ ಸಮುದಾಯದ ಕರ್ನಾಟಕ ವಿದ್ಯಾರ್ಥಿಗಳು.' },
      { en: 'Family annual income within scheme ceiling (₹1L Pre-Matric / ₹2L–₹2.5L Post-Matric).', kn: 'ನಿಗದಿತ ಕುಟುಂಬ ಆದಾಯ ಮಿತಿಯೊಳಗಿರಬೇಕು.' },
    ],
    documents: [
      { en: 'Minority Income & Caste/Community Certificate (Form-G / RD Number)', kn: 'ಅಲ್ಪಸಂಖ್ಯಾತರ ಆದಾಯ ಮತ್ತು ಸಮುದಾಯ ಪ್ರಮಾಣಪತ್ರ (RD ಸಂಖ್ಯೆ)' },
      { en: 'Previous marks sheet & Institution verification on SSP', kn: 'ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಕಾಲೇಜು ಪರಿಶೀಲನೆ' },
    ],
    rejectionPrevention: [
      { en: 'Do not confuse OBC 2B certificate validity with expired income certificate; renew if older than scheme rule.', kn: 'ಅವಧಿ ಮೀರಿದ ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಬಳಸಬೇಡಿ; ಹಣಕಾಸು ವರ್ಷದ ಮಾನ್ಯತೆ ಪರಿಶೀಲಿಸಿ.' },
    ],
    officialPortalName: 'Directorate of Minorities',
    officialPortalUrl: 'https://dom.karnataka.gov.in/',
  },
  {
    id: 'vidyasiri-hostel',
    category: 'special',
    name: { en: 'Vidyasiri Food & Accommodation + Prize Money', kn: 'ವಿದ್ಯಾಸಿರಿ ಭೋಜನ-ವಸತಿ ಮತ್ತು ಪ್ರೋತ್ಸಾಹಧನ ಯೋಜನೆ' },
    provider: { en: 'Backward Classes & Social Welfare Departments', kn: 'ಹಿಂದುಳಿದ ವರ್ಗಗಳ ಮತ್ತು ಸಮಾಜ ಕಲ್ಯಾಣ ಇಲಾಖೆ' },
    amountOrBenefit: { en: '₹1,500/month (10 months) Vidyasiri + ₹20,000–₹35,000 First-Class Prize Money', kn: 'ತಿಂಗಳಿಗೆ ₹1,500 (10 ತಿಂಗಳು) ವಿದ್ಯಾಸಿರಿ + ಪ್ರಥಮ ದರ್ಜೆ ಪ್ರೋತ್ಸಾಹಧನ' },
    statusLabel: { en: 'Integrated in SSP & SWD Portals', kn: 'SSP ಮತ್ತು ಸಮಾಜ ಕಲ್ಯಾಣ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಲಭ್ಯ' },
    eligibility: [
      { en: 'Vidyasiri: Post-matric rural students staying >5km from college who did not receive govt hostel seat.', kn: 'ವಿದ್ಯಾಸಿರಿ: ಕಾಲೇಜಿನಿಂದ 5 ಕಿ.ಮೀ.ಗಿಂತ ದೂರದ ಗ್ರಾಮೀಣ ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸರ್ಕಾರಿ ಹಾಸ್ಟೆಲ್ ಸಿಗದಿದ್ದರೆ.' },
      { en: 'Prize Money: SC/ST students passing SSLC/PUC/Degree/PG in first attempt with first class.', kn: 'ಪ್ರೋತ್ಸಾಹಧನ: ಮೊದಲ ಪ್ರಯತ್ನದಲ್ಲಿ ಪ್ರಥಮ ದರ್ಜೆಯಲ್ಲಿ ಉತ್ತೀರ್ಣರಾದ ಎಸ್‌ಸಿ/ಎಸ್‌ಟಿ ವಿದ್ಯಾರ್ಥಿಗಳು.' },
    ],
    documents: [
      { en: 'Distance declaration / Rural study proof (for Vidyasiri)', kn: 'ದೂರ ಮತ್ತು ಗ್ರಾಮೀಣ ವ್ಯಾಸಂಗ ದೃಢೀಕರಣ (ವಿದ್ಯಾಸಿರಿಗಾಗಿ)' },
      { en: 'First-attempt marks card & Caste certificate (for Prize Money)', kn: 'ಮೊದಲ ಪ್ರಯತ್ನದ ಅಂಕಪಟ್ಟಿ ಮತ್ತು ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಪ್ರೋತ್ಸಾಹಧನಕ್ಕಾಗಿ)' },
    ],
    rejectionPrevention: [
      { en: 'Applicants already staying in a Government/Aided Hostel cannot claim Vidyasiri concurrently.', kn: 'ಸರ್ಕಾರಿ ಅಥವಾ ಅನುದಾನಿತ ಹಾಸ್ಟೆಲ್‌ನಲ್ಲಿ ವಾಸವಿರುವ ವಿದ್ಯಾರ್ಥಿಗಳು ವಿದ್ಯಾಸಿರಿಗೆ ಅರ್ಹರಲ್ಲ.' },
    ],
    officialPortalName: 'Social Welfare Department KA',
    officialPortalUrl: 'https://swdservices.karnataka.gov.in/',
  },
];
