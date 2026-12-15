import { RejectionGuide } from '../types';

export const REJECTION_GUIDES: RejectionGuide[] = [
  {
    id: 'rej-name-mismatch',
    category: 'certificates',
    remarkTitle: {
      en: 'Applicant / Parent Name Mismatch Across Documents',
      kn: 'ದಾಖಲೆಗಳ ನಡುವೆ ಅರ್ಜಿದಾರರ ಅಥವಾ ಪೋಷಕರ ಹೆಸರಿನ ವ್ಯತ್ಯಾಸ',
    },
    departmentContext: {
      en: 'Nadakacheri (Caste, Income, Residence) & Seva Sindhu',
      kn: 'ನಾಡಕಚೇರಿ (ಜಾತಿ, ಆದಾಯ, ವಾಸಸ್ಥಳ) ಮತ್ತು ಸೇವಾ ಸಿಂಧು',
    },
    rootCause: {
      en: 'Initials, spacing, or spelling differs between School TC, Ration Card, Voter ID, or Kutumba record (e.g., "Ramesh K" vs "K Ramesh" or missing father surname).',
      kn: 'ಶಾಲಾ ಟಿಸಿ, ರೇಷನ್ ಕಾರ್ಡ್, ಮತದಾರರ ಚೀಟಿ ಅಥವಾ ಕುಟುಂಬ ದಾಖಲೆಯಲ್ಲಿ ಇನಿಶಿಯಲ್, ಸ್ಪೇಸ್ ಅಥವಾ ಅಕ್ಷರಗಳಲ್ಲಿ ವ್ಯತ್ಯಾಸವಿರುವುದು.',
    },
    correctionSteps: [
      { en: 'Identify which document holds the canonical spelling (usually SSLC Marks Card for students).', kn: 'ಯಾವ ದಾಖಲೆಯಲ್ಲಿ ಸರಿಯಾದ ಹೆಸರಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿ (ವಿದ್ಯಾರ್ಥಿಗಳಿಗೆ ಸಾಮಾನ್ಯವಾಗಿ SSLC ಅಂಕಪಟ್ಟಿ).' },
      { en: 'If Ration Card/Kutumba has wrong spelling, request correction via Ahara / Nadakacheri Kutumba desk first.', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ಕುಟುಂಬ ತಂತ್ರಾಂಶದಲ್ಲಿ ತಪ್ಪಿದ್ದರೆ ಮೊದಲು ಆಹಾರ/ಕುಟುಂಬ ಕೇಂದ್ರದಲ್ಲಿ ತಿದ್ದುಪಡಿ ಸಲ್ಲಿಸಿ.' },
      { en: 'Attach a notary affidavit or Gazette name-change copy if historical records cannot be altered.', kn: 'ಹಳೆಯ ದಾಖಲೆ ತಿದ್ದುಪಡಿ ಸಾಧ್ಯವಾಗದಿದ್ದರೆ ನೋಟರಿ ಅಫಿಡವಿಟ್ ಅಥವಾ ಗೆಜೆಟ್ ಪ್ರತಿಯನ್ನು ಲಗತ್ತಿಸಿ.' },
      { en: 'Re-apply only after the base ID record reflects the updated spelling.', kn: 'ಮೂಲ ದಾಖಲೆ ನವೀಕರಣಗೊಂಡ ನಂತರವೇ ಹೊಸ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    checklist: [
      { en: 'SSLC / Birth Certificate verified for canonical spelling', kn: 'SSLC ಅಥವಾ ಜನನ ಪ್ರಮಾಣಪತ್ರದಲ್ಲಿ ಸರಿಯಾದ ಹೆಸರು ಪರಿಶೀಲನೆ' },
      { en: 'Ration Card & Kutumba member spelling aligned', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಕುಟುಂಬ ಸದಸ್ಯರ ಹೆಸರು ಹೊಂದಾಣಿಕೆ' },
      { en: 'Affidavit / Supporting proof ready if initials expanded', kn: 'ಇನಿಶಿಯಲ್ ವಿಸ್ತರಣೆ ಇದ್ದರೆ ಪೂರಕ ಅಫಿಡವಿಟ್ ಸಿದ್ಧತೆ' },
    ],
    appealChannel: {
      en: 'Nadakacheri / Tahsildar Office or Sakala Appeal (Toll-Free 1902)',
      kn: 'ತಹಶೀಲ್ದಾರ್ ಕಚೇರಿ ಅಥವಾ ಸಕಾಲ ಮೇಲ್ಮನವಿ (ಸಹಾಯವಾಣಿ 1902)',
    },
    officialPortalUrl: 'https://nadakacheri.karnataka.gov.in/',
    officialPortalName: 'Nadakacheri Portal',
  },
  {
    id: 'rej-ssp-npci',
    category: 'scholarships',
    remarkTitle: {
      en: 'SSP Scholarship Payment Failed / NPCI Bank Seeding Not Found',
      kn: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಪಾವತಿ ವಿಫಲ / NPCI ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಇಲ್ಲದಿರುವುದು',
    },
    departmentContext: {
      en: 'SSP Post-Matric, Pre-Matric & Vidyasiri DBT',
      kn: 'SSP ಮೆಟ್ರಿಕ್ ನಂತರದ, ಪೂರ್ವ ಮತ್ತು ವಿದ್ಯಾಸಿರಿ DBT',
    },
    rootCause: {
      en: 'Even if your bank account is active, DBT fails if NPCI mapper is not seeded to that specific bank branch, or if the account is dormant/minor KYC restricted.',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿದ್ದರೂ, ಖಾತೆಗೆ NPCI ಮ್ಯಾಪಿಂಗ್ ಆಗದಿದ್ದರೆ ಅಥವಾ KYC ಬಾಕಿ ಇದ್ದರೆ DBT ಹಣ ಜಮೆಯಾಗುವುದಿಲ್ಲ.',
    },
    correctionSteps: [
      { en: 'Visit your bank branch in person (India Post Payments Bank / SBI / Canara / local bank) with passbook.', kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಶಾಖೆಗೆ ಪಾಸ್‌ಬುಕ್ ಸಮೇತ ಖುದ್ದಾಗಿ ಭೇಟಿ ನೀಡಿ.' },
      { en: 'Request "DBT / NPCI Aadhaar Seeding Form" (not just mobile SMS alert linking).', kn: 'ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ "DBT / NPCI ಮ್ಯಾಪಿಂಗ್ ಸೀಡಿಂಗ್" ಮಾಡಲು ವಿನಂತಿಸಿ (ಕೇವಲ ಎಸ್‌ಎಂಎಸ್ ಲಿಂಕ್ ಅಲ್ಲ).' },
      { en: 'Wait 48–72 hours after bank confirmation, then click "Update Bank / Check Seeding" inside official SSP login.', kn: 'ಬ್ಯಾಂಕ್ ದೃಢೀಕರಣದ 48–72 ಗಂಟೆಗಳ ನಂತರ ಅಧಿಕೃತ SSP ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಸೀಡಿಂಗ್ ಸ್ಥಿತಿ ಮರು-ಪರಿಶೀಲಿಸಿ.' },
    ],
    checklist: [
      { en: 'Account is active (make 1 small deposit/withdrawal if dormant >6 months)', kn: 'ಖಾತೆ ಸಕ್ರಿಯವಾಗಿದೆ (6 ತಿಂಗಳಿಂದ ಬಳಸದಿದ್ದರೆ ಒಂದು ಸಣ್ಣ ವಹಿವಾಟು ನಡೆಸಿ)' },
      { en: 'Minor-to-Major KYC upgraded if student turned 18', kn: 'ವಿದ್ಯಾರ್ಥಿಗೆ 18 ವರ್ಷ ತುಂಬಿದ್ದರೆ ಅಪ್ರಾಪ್ತ ಖಾತೆಯನ್ನು ಪ್ರಾಪ್ತ ಖಾತೆಯಾಗಿ ನವೀಕರಿಸಿ' },
      { en: 'NPCI mapper confirmed active at bank branch counter', kn: 'ಬ್ಯಾಂಕ್ ಶಾಖೆಯಲ್ಲಿ NPCI ಮ್ಯಾಪಿಂಗ್ ದೃಢಪಡಿಸಲಾಗಿದೆ' },
    ],
    appealChannel: {
      en: 'SSP Helpline (080-35254757) & District Social/BC Welfare Officer',
      kn: 'SSP ಸಹಾಯವಾಣಿ (080-35254757) ಮತ್ತು ಜಿಲ್ಲಾ ಕಲ್ಯಾಣಾಧಿಕಾರಿ ಕಚೇರಿ',
    },
    officialPortalUrl: 'https://ssp.postmatric.karnataka.gov.in/',
    officialPortalName: 'SSP Post-Matric Portal',
  },
  {
    id: 'rej-jurisdiction-ward',
    category: 'certificates',
    remarkTitle: {
      en: 'Wrong Hobli / Taluk / Ward Jurisdiction Selected',
      kn: 'ತಪ್ಪಾದ ಹೋಬಳಿ / ತಾಲೂಕು / ವಾರ್ಡ್ ವ್ಯಾಪ್ತಿ ಆಯ್ಕೆ',
    },
    departmentContext: {
      en: 'Nadakacheri, Birth/Death & BBMP/ULB Services',
      kn: 'ನಾಡಕಚೇರಿ, ಜನನ-ಮರಣ ಮತ್ತು ನಗರ/ಪಂಚಾಯಿತಿ ಸೇವೆಗಳು',
    },
    rootCause: {
      en: 'Karnataka created several new taluks (e.g., Yelahanka, Brahmavara, Hanur, Harohalli, Vijayanagara district taluks). Applications routed to old taluk/hobli get rejected by Village Accountant.',
      kn: 'ಹೊಸ ತಾಲೂಕು ಮತ್ತು ಜಿಲ್ಲೆಗಳ ರಚನೆಯ ನಂತರ ಹಳೆಯ ತಾಲೂಕು/ಹೋಬಳಿ ಆಯ್ಕೆ ಮಾಡಿದರೆ ಗ್ರಾಮ ಲೆಕ್ಕಾಧಿಕಾರಿ ಅರ್ಜಿಯನ್ನು ತಿರಸ್ಕರಿಸುತ್ತಾರೆ.',
    },
    correctionSteps: [
      { en: 'Verify your current village/ward mapping on your district NIC or Nadakacheri taluk locator.', kn: 'ನಿಮ್ಮ ಗ್ರಾಮ ಅಥವಾ ವಾರ್ಡ್ ಪ್ರಸ್ತುತ ಯಾವ ತಾಲೂಕು/ಹೋಬಳಿಗೆ ಸೇರಿದೆ ಎಂಬುದನ್ನು ಖಚಿತಪಡಿಸಿ.' },
      { en: 'Ensure your address proof clearly shows the same ward/village name.', kn: 'ನಿಮ್ಮ ವಿಳಾಸ ದಾಖಲೆಯಲ್ಲೂ ಅದೇ ವಾರ್ಡ್ ಅಥವಾ ಗ್ರಾಮದ ಹೆಸರಿದೆಯೇ ನೋಡಿ.' },
      { en: 'Submit a fresh application selecting the exact updated Taluk and Hobli.', kn: 'ಸರಿಯಾದ ನೂತನ ತಾಲೂಕು ಮತ್ತು ಹೋಬಳಿ ಆಯ್ಕೆ ಮಾಡಿ ಹೊಸ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    checklist: [
      { en: 'Confirmed latest Taluk & Hobli (post-reorganization)', kn: 'ಪ್ರಸ್ತುತ ತಾಲೂಕು ಮತ್ತು ಹೋಬಳಿ ಹೆಸರು ಖಚಿತಪಡಿಸಲಾಗಿದೆ' },
      { en: 'Address proof matches selected village/ward', kn: 'ವಿಳಾಸದ ದಾಖಲೆ ಆಯ್ಕೆ ಮಾಡಿದ ಗ್ರಾಮ/ವಾರ್ಡ್‌ಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆ' },
    ],
    appealChannel: {
      en: 'Local Nadakacheri / Atalji Janasnehi Kendra Supervisor',
      kn: 'ಸ್ಥಳೀಯ ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಜನಸ್ನೇಹಿ ಕೇಂದ್ರ ಮೇಲ್ವಿಚಾರಕರು',
    },
    officialPortalUrl: 'https://nadakacheri.karnataka.gov.in/',
    officialPortalName: 'Nadakacheri Portal',
  },
  {
    id: 'rej-income-proof',
    category: 'certificates',
    remarkTitle: {
      en: 'Insufficient Income Proof / Salaried Parent Salary Slip Missing',
      kn: 'ಅಪೂರ್ಣ ಆದಾಯ ದಾಖಲೆ / ವೇತನದಾರ ಪೋಷಕರ ವೇತನ ಪತ್ರ ಕೊರತೆ',
    },
    departmentContext: {
      en: 'Income Certificate & OBC Non-Creamy Layer (Form-F)',
      kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು OBC ನಾನ್-ಕ್ರೀಮಿ ಲೇಯರ್ (ಫಾರ್ಮ್-F)',
    },
    rootCause: {
      en: 'Declaring low annual income without attaching parent Form-16, employer salary certificate, or agricultural RTC when family members are employed or hold land.',
      kn: 'ಕುಟುಂಬ ಸದಸ್ಯರು ಉದ್ಯೋಗ ಅಥವಾ ಕೃಷಿ ಜಮೀನು ಹೊಂದಿದ್ದರೂ ಫಾರ್ಮ್-16, ವೇತನ ಪತ್ರ ಅಥವಾ RTC ಲಗತ್ತಿಸದೆ ಕಡಿಮೆ ಆದಾಯ ನಮೂದಿಸುವುದು.',
    },
    correctionSteps: [
      { en: 'Collect parent Form-16 or last 3 months salary certificate (if employed in private/govt sector).', kn: 'ಪೋಷಕರು ಉದ್ಯೋಗದಲ್ಲಿದ್ದರೆ ಫಾರ್ಮ್-16 ಅಥವಾ ಕಳೆದ 3 ತಿಂಗಳ ವೇತನ ಪ್ರಮಾಣಪತ್ರ ಪಡೆಯಿರಿ.' },
      { en: 'Include agricultural RTC copies if family owns farmland in Karnataka.', kn: 'ಕುಟುಂಬದ ಹೆಸರಿನಲ್ಲಿ ಕೃಷಿ ಜಮೀನಿದ್ದರೆ RTC ಪ್ರತಿಗಳನ್ನು ಲಗತ್ತಿಸಿ.' },
      { en: 'Ensure total declared family income matches documentary evidence honestly.', kn: 'ಘೋಷಿಸಿದ ಒಟ್ಟು ಕುಟುಂಬದ ಆದಾಯವು ದಾಖಲೆಗಳಿಗೆ ಸರಿಯಾಗಿ ಹೊಂದಿಕೆಯಾಗುವಂತೆ ನೋಡಿಕೊಳ್ಳಿ.' },
    ],
    checklist: [
      { en: 'Parent income source declared accurately', kn: 'ಪೋಷಕರ ಆದಾಯದ ಮೂಲವನ್ನು ನಿಖರವಾಗಿ ಘೋಷಿಸಲಾಗಿದೆ' },
      { en: 'Salary certificate / Form-16 / RTC attached as applicable', kn: 'ಅನ್ವಯವಾಗುವ ವೇತನ ಪತ್ರ / ಫಾರ್ಮ್-16 / RTC ಲಗತ್ತಿಸಲಾಗಿದೆ' },
      { en: 'Self-declaration signed clearly by applicant/parent', kn: 'ಸ್ವಯಂ ಘೋಷಣೆ ಪತ್ರಕ್ಕೆ ಸ್ಪಷ್ಟ ಸಹಿ ಮಾಡಲಾಗಿದೆ' },
    ],
    appealChannel: {
      en: 'Assistant Commissioner (AC) Sub-Division Appeal against Tahsildar order',
      kn: 'ತಹಶೀಲ್ದಾರ್ ಆದೇಶದ ವಿರುದ್ಧ ಉಪವಿಭಾಗಾಧಿಕಾರಿ (AC) ಕಚೇರಿಗೆ ಮೇಲ್ಮನವಿ',
    },
    officialPortalUrl: 'https://nadakacheri.karnataka.gov.in/',
    officialPortalName: 'Nadakacheri Portal',
  },
  {
    id: 'rej-ekhata-mismatch',
    category: 'property',
    remarkTitle: {
      en: 'e-Khata / e-Swathu Rejected Due to Tax Arrears or Deed Dimension Mismatch',
      kn: 'ತೆರಿಗೆ ಬಾಕಿ ಅಥವಾ ಕ್ರಯಪತ್ರದ ಅಳತೆ ವ್ಯತ್ಯಾಸದಿಂದ ಇ-ಖಾತಾ ತಿರಸ್ಕಾರ',
    },
    departmentContext: {
      en: 'BBMP e-Aasthi, Municipal e-Aasthi & Rural e-Swathu',
      kn: 'ಬಿಬಿಎಂಪಿ ಇ-ಆಸ್ತಿ, ನಗರ ಇ-ಆಸ್ತಿ ಮತ್ತು ಗ್ರಾಮೀಣ ಇ-ಸ್ವತ್ತು',
    },
    rootCause: {
      en: 'Property area in Sale Deed differs from tax assessment record, previous year property tax is unpaid, or DC conversion/layout approval is missing for Form-9.',
      kn: 'ಕ್ರಯಪತ್ರದಲ್ಲಿರುವ ಅಳತೆ ಮತ್ತು ತೆರಿಗೆ ರಶೀದಿಯ ಅಳತೆಯಲ್ಲಿ ವ್ಯತ್ಯಾಸ, ತೆರಿಗೆ ಬಾಕಿ, ಅಥವಾ ಫಾರ್ಮ್-9ಗೆ ಭೂ ಪರಿವರ್ತನೆ ಆದೇಶ ಇಲ್ಲದಿರುವುದು.',
    },
    correctionSteps: [
      { en: 'Clear all pending property tax arrears and download the latest paid receipt.', kn: 'ಎಲ್ಲಾ ಬಾಕಿ ಆಸ್ತಿ ತೆರಿಗೆಯನ್ನು ಪಾವತಿಸಿ ಇತ್ತೀಚಿನ ರಶೀದಿ ಪಡೆಯಿರಿ.' },
      { en: 'Compare built-up and site sq.ft/sq.m across Sale Deed, EC, and SAS tax receipt.', kn: 'ಕ್ರಯಪತ್ರ, EC ಮತ್ತು ತೆರಿಗೆ ರಶೀದಿಯಲ್ಲಿರುವ ನಿವೇಶನ/ಕಟ್ಟಡದ ಅಳತೆಯನ್ನು ಹೋಲಿಸಿ ನೋಡಿ.' },
      { en: 'Visit Ward ARO (BBMP) or Gram Panchayat PDO with original Mother Deed & Conversion Order to update draft record.', kn: 'ಮೂಲ ಪತ್ರ ಮತ್ತು ಪರಿವರ್ತನೆ ಆದೇಶದೊಂದಿಗೆ ವಾರ್ಡ್ ARO ಅಥವಾ ಪಂಚಾಯಿತಿ PDO ಬಳಿ ಕರಡು ತಿದ್ದುಪಡಿ ಮಾಡಿಸಿ.' },
    ],
    checklist: [
      { en: 'Zero property tax arrears up to current financial year', kn: 'ಪ್ರಸಕ್ತ ಸಾಲಿನವರೆಗೆ ಆಸ್ತಿ ತೆರಿಗೆ ಸಂಪೂರ್ಣ ಪಾವತಿಯಾಗಿದೆ' },
      { en: 'Sale Deed, EC, and Tax PID dimensions match', kn: 'ಕ್ರಯಪತ್ರ, EC ಮತ್ತು ತೆರಿಗೆ PID ಅಳತೆಗಳು ಹೊಂದಾಣಿಕೆಯಾಗುತ್ತವೆ' },
      { en: 'Electricity meter RR number and property photo ready', kn: 'ವಿದ್ಯುತ್ RR ಸಂಖ್ಯೆ ಮತ್ತು ಆಸ್ತಿ ಫೋಟೋ ಸಿದ್ಧವಿದೆ' },
    ],
    appealChannel: {
      en: 'BBMP Joint Commissioner / Executive Officer (Taluk Panchayat for e-Swathu)',
      kn: 'ಬಿಬಿಎಂಪಿ ಜಂಟಿ ಆಯುಕ್ತರು / ತಾಲೂಕು ಪಂಚಾಯಿತಿ ಕಾರ್ಯನಿರ್ವಾಹಕ ಅಧಿಕಾರಿ (ಇ-ಸ್ವತ್ತು)',
    },
    officialPortalUrl: 'https://bbmpeaasthi.karnataka.gov.in/',
    officialPortalName: 'BBMP e-Aasthi',
  },
  {
    id: 'rej-exam-photo-cert',
    category: 'exams',
    remarkTitle: {
      en: 'Exam Application Rejected: Photo/Signature Spec or Invalid Certificate Format',
      kn: 'ಪರೀಕ್ಷಾ ಅರ್ಜಿ ತಿರಸ್ಕಾರ: ಫೋಟೋ/ಸಹಿ ದೋಷ ಅಥವಾ ತಪ್ಪಾದ ಪ್ರಮಾಣಪತ್ರ ನಮೂನೆ',
    },
    departmentContext: {
      en: 'KPSC, KEA, SSC, UPSC, IBPS & RRB',
      kn: 'KPSC, KEA, SSC, UPSC, IBPS ಮತ್ತು RRB',
    },
    rootCause: {
      en: 'Submitting Karnataka State OBC Form-F for Central exams (UPSC/SSC/RRB), blurred signature, dark photo background, or certificate issued after application closing date.',
      kn: 'ಕೇಂದ್ರ ಪರೀಕ್ಷೆಗಳಿಗೆ ರಾಜ್ಯದ OBC ಪತ್ರ ಸಲ್ಲಿಸುವುದು, ಅಸ್ಪಷ್ಟ ಸಹಿ/ಫೋಟೋ ಅಥವಾ ಕೊನೆಯ ದಿನಾಂಕದ ನಂತರ ಪಡೆದ ಪ್ರಮಾಣಪತ್ರ ಬಳಸುವುದು.',
    },
    correctionSteps: [
      { en: 'Check whether the exam is State (needs Karnataka Form-D/E/F + RD No.) or Central (needs Central OBC-NCL/EWS format).', kn: 'ಪರೀಕ್ಷೆ ರಾಜ್ಯ ಮಟ್ಟದ್ದೇ (RD ಸಂಖ್ಯೆ ಅಗತ್ಯ) ಅಥವಾ ಕೇಂದ್ರ ಮಟ್ಟದ್ದೇ (ಕೇಂದ್ರ ನಮೂನೆ ಅಗತ್ಯ) ಎಂದು ಪರಿಶೀಲಿಸಿ.' },
      { en: 'Use plain white background for photo without sunglasses, caps, or glare.', kn: 'ಕನ್ನಡಕ, ಟೋಪಿ ಇಲ್ಲದೆ ಬಿಳಿ ಹಿನ್ನೆಲೆಯಲ್ಲಿ ಸ್ಪಷ್ಟ ಭಾವಚಿತ್ರ ತೆಗೆಸಿ.' },
      { en: 'Use official modification/correction window immediately if announced by KPSC/KEA/SSC.', kn: 'ಆಯೋಗವು ತಿದ್ದುಪಡಿ ವಿಂಡೋ ನೀಡಿದ ತಕ್ಷಣ ಅಗತ್ಯ ಬದಲಾವಣೆ ಮಾಡಿ.' },
    ],
    checklist: [
      { en: 'Correct State vs Central certificate format confirmed', kn: 'ರಾಜ್ಯ ಮತ್ತು ಕೇಂದ್ರ ಪ್ರಮಾಣಪತ್ರ ನಮೂನೆ ಖಚಿತಪಡಿಸಲಾಗಿದೆ' },
      { en: 'Photo & Signature clear, upright, within KB limits', kn: 'ಫೋಟೋ ಮತ್ತು ಸಹಿ ಸ್ಪಷ್ಟವಾಗಿ ಹಾಗೂ ನಿಗದಿತ KB ಗಾತ್ರದಲ್ಲಿದೆ' },
      { en: 'Certificate issue date is on or before closing cut-off', kn: 'ಪ್ರಮಾಣಪತ್ರ ದಿನಾಂಕವು ಅರ್ಜಿ ಕೊನೆಯ ದಿನಾಂಕದ ಒಳಗಿದೆ' },
    ],
    appealChannel: {
      en: 'Official Exam Commission Helpdesk / Correction Window Notice',
      kn: 'ಅಧಿಕೃತ ಪರೀಕ್ಷಾ ಮಂಡಳಿ ಸಹಾಯವಾಣಿ / ತಿದ್ದುಪಡಿ ಅಧಿಸೂಚನೆ',
    },
    officialPortalUrl: 'https://kpsc.kar.nic.in/',
    officialPortalName: 'KPSC Portal',
  },
];
