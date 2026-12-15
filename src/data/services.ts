import { ServiceItem } from '../types';

export const GOVT_SERVICES: ServiceItem[] = [
  {
    id: 'income-certificate',
    category: 'certificates',
    name: { en: 'Income Certificate', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ' },
    department: { en: 'Revenue Department (Nadakacheri / Atalji Kendra)', kn: 'ಕಂದಾಯ ಇಲಾಖೆ (ನಾಡಕಚೇರಿ / ಅಟಲ್‌ಜಿ ಕೇಂದ್ರ)' },
    summary: {
      en: 'Official certification of annual household income required for scholarships, fee concessions, and reservation categories.',
      kn: 'ವಿದ್ಯಾರ್ಥಿವೇತನ, ಶುಲ್ಕ ರಿಯಾಯಿತಿ ಮತ್ತು ಮೀಸಲಾತಿ ಸೌಲಭ್ಯಗಳಿಗಾಗಿ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ದೃಢೀಕರಿಸುವ ಅಧಿಕೃತ ಪತ್ರ.',
    },
    timeline: { en: '7 – 21 working days (Sakala)', kn: '7 – 21 ಕಾರ್ಯದಿನಗಳು (ಸಕಾಲ)' },
    feeEstimate: { en: '₹15 – ₹40 (Official statutory fee)', kn: '₹15 – ₹40 (ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಶುಲ್ಕ)' },
    eligibility: [
      { en: 'Permanent or current resident of Karnataka within the applied Taluk/Hobli.', kn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸುವ ತಾಲೂಕು/ಹೋಬಳಿ ವ್ಯಾಪ್ತಿಯ ಕರ್ನಾಟಕ ನಿವಾಸಿಯಾಗಿರಬೇಕು.' },
      { en: 'Applicant family members must be accurately declared in Kutumba / Ration Card.', kn: 'ಕುಟುಂಬದ ಸದಸ್ಯರ ವಿವರಗಳು ಕುಟುಂಬ ತಂತ್ರಾಂಶ / ರೇಷನ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಸರಿಯಾಗಿರಬೇಕು.' },
    ],
    documents: [
      { en: 'Filled application form / self-declaration of annual income', kn: 'ಭರ್ತಿ ಮಾಡಿದ ಅರ್ಜಿ ನಮೂನೆ / ವಾರ್ಷಿಕ ಆದಾಯ ಸ್ವಯಂ ಘೋಷಣೆ' },
      { en: 'Ration Card or Kutumba ID reference copy', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ಕುಟುಂಬ ID ವಿವರ' },
      { en: 'Identity & Address proof (Voter ID / Driving Licence / Utility Bill)', kn: 'ಗುರುತು ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ (ಮತದಾರರ ಗುರುತಿನ ಚೀಟಿ / ವಿದ್ಯುತ್ ಬಿಲ್)' },
      { en: 'Salary slip or Form-16 (if salaried) / RTC copy (if agricultural income)', kn: 'ವೇತನ ಪತ್ರ / ಫಾರ್ಮ್-16 (ಉದ್ಯೋಗಿಗಳಾದರೆ) ಅಥವಾ ಪಹಣಿ/RTC (ಕೃಷಿ ಆದಾಯವಿದ್ದರೆ)' },
    ],
    steps: [
      { en: 'Verify your Ration Card and Kutumba family details match your current address.', kn: 'ನಿಮ್ಮ ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಕುಟುಂಬ ವಿವರಗಳು ಪ್ರಸ್ತುತ ವಿಳಾಸಕ್ಕೆ ಹೊಂದಿಕೆಯಾಗುತ್ತವೆಯೇ ಖಚಿತಪಡಿಸಿ.' },
      { en: 'Visit Nadakacheri portal, Seva Sindhu, or nearest GramaOne / KarnatakaOne center.', kn: 'ನಾಡಕಚೇರಿ ಪೋರ್ಟಲ್, ಸೇವಾ ಸಿಂಧು ಅಥವಾ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ / ಕರ್ನಾಟಕ ಒನ್ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ.' },
      { en: 'Submit application and keep the RD / Sakala acknowledgement number safely.', kn: 'ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ನಂತರ RD / ಸಕಾಲ ಸ್ವೀಕೃತಿ ಸಂಖ್ಯೆಯನ್ನು ಸುರಕ್ಷಿತವಾಗಿ ಇಟ್ಟುಕೊಳ್ಳಿ.' },
      { en: 'Cooperate with Village Accountant / Revenue Inspector field verification if requested.', kn: 'ಗ್ರಾಮ ಲೆಕ್ಕಾಧಿಕಾರಿ ಅಥವಾ ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಸ್ಥಳ ಪರಿಶೀಲನೆಗೆ ಸಹಕರಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Address mismatch between Ration Card and applied Hobli/Ward.', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ವಿಳಾಸ ಮತ್ತು ಅರ್ಜಿ ಸಲ್ಲಿಸಿದ ಹೋಬಳಿ/ವಾರ್ಡ್ ನಡುವೆ ವ್ಯತ್ಯಾಸ.' },
      { en: 'Incomplete family members list or missing salaried parent income proof.', kn: 'ಕುಟುಂಬ ಸದಸ್ಯರ ವಿವರ ಅಪೂರ್ಣ ಅಥವಾ ವೇತನದಾರ ಪೋಷಕರ ಆದಾಯ ದಾಖಲೆ ಕೊರತೆ.' },
      { en: 'Blurry or unreadable scanned self-declaration.', kn: 'ಸ್ಪಷ್ಟವಾಗಿ ಕಾಣದ ಸ್ವಯಂ ಘೋಷಣೆ ಸ್ಕ್ಯಾನ್ ಪ್ರತಿ.' },
    ],
    rejectionSolutions: [
      {
        reason: { en: 'Address mismatch between Ration Card and applied Hobli/Ward', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ಹೋಬಳಿ/ವಾರ್ಡ್ ವಿಳಾಸ ವ್ಯತ್ಯಾಸ' },
        solution: { en: 'Update current residence proof or select the exact Hobli matching your Ration Card/Voter ID jurisdiction.', kn: 'ನಿಮ್ಮ ರೇಷನ್ ಕಾರ್ಡ್ ಅಥವಾ ಮತದಾರರ ಚೀಟಿ ವಿಳಾಸಕ್ಕೆ ಸರಿಹೊಂದುವ ಹೋಬಳಿ ಆಯ್ಕೆ ಮಾಡಿ.' },
      },
      {
        reason: { en: 'Salaried parent Form-16 or salary slip missing', kn: 'ವೇತನದಾರ ಪೋಷಕರ ಫಾರ್ಮ್-16 ಅಥವಾ ವೇತನ ಪತ್ರ ಕೊರತೆ' },
        solution: { en: 'Attach the last 3 months salary slip, Form-16, or agricultural RTC copies before re-applying.', kn: 'ಮರು ಅರ್ಜಿಗೂ ಮುನ್ನ ಕಳೆದ 3 ತಿಂಗಳ ವೇತನ ಪತ್ರ, ಫಾರ್ಮ್-16 ಅಥವಾ ಕೃಷಿ RTC ಲಗತ್ತಿಸಿ.' },
      },
    ],
    officialPortalName: 'Nadakacheri Karnataka',
    officialPortalUrl: 'https://nadakacheri.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Nadakacheri / Sakala Status', kn: 'ನಾಡಕಚೇರಿ / ಸಕಾಲ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    statusCheckUrl: 'https://nadakacheri.karnataka.gov.in/AJSK/',
  },
  {
    id: 'caste-certificate',
    category: 'certificates',
    name: { en: 'Caste & Caste-Income Certificate', kn: 'ಜಾತಿ ಮತ್ತು ಜಾತಿ-ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ' },
    department: { en: 'Revenue Department (Nadakacheri)', kn: 'ಕಂದಾಯ ಇಲಾಖೆ (ನಾಡಕಚೇರಿ)' },
    summary: {
      en: 'Official SC, ST, Category-1, 2A, 2B, 3A, 3B, or EWS certification used for education, scholarships, and state recruitment.',
      kn: 'ಶಿಕ್ಷಣ, ವಿದ್ಯಾರ್ಥಿವೇತನ ಮತ್ತು ಸರ್ಕಾರಿ ನೇಮಕಾತಿಗಳಿಗೆ ಅಗತ್ಯವಿರುವ ಎಸ್‌ಸಿ, ಎಸ್‌ಟಿ, ಪ್ರವರ್ಗ-1, 2ಎ, 2ಬಿ, 3ಎ, 3ಬಿ ಅಥವಾ EWS ಪ್ರಮಾಣಪತ್ರ.',
    },
    timeline: { en: '21 working days (Sakala)', kn: '21 ಕಾರ್ಯದಿನಗಳು (ಸಕಾಲ)' },
    feeEstimate: { en: '₹15 – ₹40 (Official statutory fee)', kn: '₹15 – ₹40 (ಅಧಿಕೃತ ಸರ್ಕಾರಿ ಶುಲ್ಕ)' },
    eligibility: [
      { en: 'Applicant must belong to a notified Caste/Category in Karnataka state schedules.', kn: 'ಅರ್ಜಿದಾರರು ಕರ್ನಾಟಕ ರಾಜ್ಯದ ಅಧಿಸೂಚಿತ ಜಾತಿ/ಪ್ರವರ್ಗ ಪಟ್ಟಿಗೆ ಸೇರಿರಬೇಕು.' },
      { en: '2A/2B/3A/3B non-creamy layer status requires combined family income below ₹8 Lakh.', kn: '2ಎ/2ಬಿ/3ಎ/3ಬಿ ಮೀಸಲಾತಿಗೆ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹8 ಲಕ್ಷದ ಒಳಗಿರಬೇಕು.' },
    ],
    documents: [
      { en: 'School Transfer Certificate (TC) or Study Certificate showing caste', kn: 'ಜಾತಿ ನಮೂದಾಗಿರುವ ಶಾಲಾ ವರ್ಗಾವಣೆ ಪತ್ರ (TC) ಅಥವಾ ವ್ಯಾಸಂಗ ಪ್ರಮಾಣಪತ್ರ' },
      { en: 'Father or blood relative old Caste Certificate (if available)', kn: 'ತಂದೆ ಅಥವಾ ರಕ್ತ ಸಂಬಂಧಿಗಳ ಹಳೆಯ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಲಭ್ಯವಿದ್ದಲ್ಲಿ)' },
      { en: 'Ration Card & Address Proof within the same Taluk', kn: 'ಅದೇ ತಾಲೂಕಿನ ರೇಷನ್ ಕಾರ್ಡ್ ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ' },
      { en: 'Family Income declaration / Salary or Land records', kn: 'ಕುಟುಂಬ ಆದಾಯ ಘೋಷಣೆ / ವೇತನ ಅಥವಾ ಭೂ ದಾಖಲೆ' },
    ],
    steps: [
      { en: 'Confirm exact caste spelling in your school TC matches the Karnataka Gazette list.', kn: 'ನಿಮ್ಮ ಶಾಲಾ ಟಿಸಿಯಲ್ಲಿರುವ ಜಾತಿಯ ಹೆಸರು ರಾಜ್ಯ ಗೆಜೆಟ್ ಪಟ್ಟಿಗೆ ಹೊಂದಿಕೆಯಾಗುತ್ತದೆಯೇ ಪರಿಶೀಲಿಸಿ.' },
      { en: 'Apply via Nadakacheri / Seva Sindhu selecting the correct form (e.g. Form-D for SC/ST, Form-E/F for OBC).', kn: 'ನಾಡಕಚೇರಿ / ಸೇವಾ ಸಿಂಧು ಮೂಲಕ ಸೂಕ್ತ ನಮೂನೆ (SC/ST ಅಥವಾ OBC) ಆಯ್ಕೆ ಮಾಡಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
      { en: 'Note your RD number and track verification through Revenue Inspector & Tahsildar.', kn: 'RD ಸಂಖ್ಯೆಯನ್ನು ಬರೆದಿಟ್ಟುಕೊಳ್ಳಿ ಮತ್ತು ಕಂದಾಯ ನಿರೀಕ್ಷಕರ ಪರಿಶೀಲನೆ ಗಮನಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Sub-caste spelling in School TC does not match official Gazette category.', kn: 'ಶಾಲಾ ಟಿಸಿಯಲ್ಲಿನ ಉಪಜಾತಿ ಹೆಸರು ಅಧಿಕೃತ ಪಟ್ಟಿಗೆ ಹೊಂದಾಣಿಕೆಯಾಗದಿರುವುದು.' },
      { en: 'Applying for OBC certificate without attaching parent income proof.', kn: 'ಪೋಷಕರ ಆದಾಯ ದಾಖಲೆ ಇಲ್ಲದೆ ಪ್ರವರ್ಗ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು.' },
    ],
    rejectionSolutions: [
      {
        reason: { en: 'Sub-caste spelling discrepancy in School TC', kn: 'ಶಾಲಾ ಟಿಸಿಯಲ್ಲಿ ಉಪಜಾತಿ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸ' },
        solution: { en: 'Provide father or paternal blood relative old Caste Certificate plus school study record to corroborate notified sub-caste.', kn: 'ತಂದೆ ಅಥವಾ ರಕ್ತ ಸಂಬಂಧಿಗಳ ಹಳೆಯ ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ ಮತ್ತು ಶಾಲಾ ದಾಖಲೆ ಲಗತ್ತಿಸಿ.' },
      },
    ],
    officialPortalName: 'Nadakacheri Karnataka',
    officialPortalUrl: 'https://nadakacheri.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Caste/Income Status', kn: 'ಜಾತಿ/ಆದಾಯ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    statusCheckUrl: 'https://nadakacheri.karnataka.gov.in/AJSK/',
  },
  {
    id: 'residence-domicile',
    category: 'certificates',
    name: { en: 'Residence / Domicile Certificate', kn: 'ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ (Domicile)' },
    department: { en: 'Revenue Department (Nadakacheri)', kn: 'ಕಂದಾಯ ಇಲಾಖೆ (ನಾಡಕಚೇರಿ)' },
    summary: {
      en: 'Proves continuous residence in Karnataka or a specific district/taluk for admissions, recruitment, and welfare schemes.',
      kn: 'ಶಿಕ್ಷಣ ಪ್ರವೇಶ, ನೇಮಕಾತಿ ಮತ್ತು ಕಲ್ಯಾಣ ಯೋಜನೆಗಳಿಗೆ ಕರ್ನಾಟಕ ಅಥವಾ ನಿರ್ದಿಷ್ಟ ತಾಲೂಕಿನ ನಿರಂತರ ವಾಸಸ್ಥಳವನ್ನು ದೃಢೀಕರಿಸುವ ಪತ್ರ.',
    },
    timeline: { en: '7 – 15 working days', kn: '7 – 15 ಕಾರ್ಯದಿನಗಳು' },
    feeEstimate: { en: '₹15 – ₹40 (Official fee)', kn: '₹15 – ₹40 (ಅಧಿಕೃತ ಶುಲ್ಕ)' },
    eligibility: [
      { en: 'Continuous stay in Karnataka for the required statutory duration (commonly 7–10 years for domicile).', kn: 'ನಿಯಮಾನುಸಾರ ಕರ್ನಾಟಕದಲ್ಲಿ ನಿಗದಿತ ಅವಧಿ (ಸಾಮಾನ್ಯವಾಗಿ 7–10 ವರ್ಷ) ನಿರಂತರ ವಾಸ.' },
    ],
    documents: [
      { en: 'School study certificates covering years of stay in Karnataka', kn: 'ಕರ್ನಾಟಕದಲ್ಲಿ ವ್ಯಾಸಂಗ ಮಾಡಿದ ಶಾಲಾ ಪ್ರಮಾಣಪತ್ರಗಳು' },
      { en: 'Ration card, Voter ID, or Property tax / Electricity bill', kn: 'ರೇಷನ್ ಕಾರ್ಡ್, ಮತದಾರರ ಚೀಟಿ ಅಥವಾ ಆಸ್ತಿ ತೆರಿಗೆ / ವಿದ್ಯುತ್ ಬಿಲ್' },
      { en: 'Rental agreement with owner proof (for tenants)', kn: 'ಬಾಡಿಗೆದಾರರಾಗಿದ್ದರೆ ಮನೆ ಬಾಡಿಗೆ ಕರಾರು ಪತ್ರ' },
    ],
    steps: [
      { en: 'Gather continuous address proofs across the required years.', kn: 'ಅಗತ್ಯವಿರುವ ವರ್ಷಗಳ ನಿರಂತರ ವಿಳಾಸ ದಾಖಲೆಗಳನ್ನು ಒಟ್ಟುಗೂಡಿಸಿ.' },
      { en: 'Submit online via Nadakacheri or Seva Sindhu under Residence Certificate.', kn: 'ನಾಡಕಚೇರಿ ಅಥವಾ ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ವಾಸಸ್ಥಳ ಪ್ರಮಾಣಪತ್ರ ವಿಭಾಗದಲ್ಲಿ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Recent rental agreement submitted without historical proof of multi-year stay.', kn: 'ಹಲವು ವರ್ಷಗಳ ವಾಸಸ್ಥಳದ ಹಳೆಯ ದಾಖಲೆಗಳಿಲ್ಲದೆ ಕೇವಲ ಹೊಸ ಬಾಡಿಗೆ ಕರಾರು ಸಲ್ಲಿಸುವುದು.' },
    ],
    rejectionSolutions: [
      {
        reason: { en: 'Missing multi-year continuous stay evidence', kn: 'ಹಲವು ವರ್ಷಗಳ ನಿರಂತರ ವಾಸದ ದಾಖಲೆ ಕೊರತೆ' },
        solution: { en: 'Attach sequential school study certificates, old electricity bills, or previous rental agreements covering the full statutory duration.', kn: 'ಪೂರ್ಣ ಅವಧಿಯನ್ನು ತೋರಿಸುವ ಶಾಲಾ ವ್ಯಾಸಂಗ ಪತ್ರ ಅಥವಾ ಹಳೆಯ ವಿದ್ಯುತ್ ಬಿಲ್‌ಗಳನ್ನು ಸೇರಿಸಿ.' },
      },
    ],
    officialPortalName: 'Seva Sindhu Karnataka',
    officialPortalUrl: 'https://sevasindhu.karnataka.gov.in/',
    statusCheckLabel: { en: 'Track on Seva Sindhu', kn: 'ಸೇವಾ ಸಿಂಧುವಿನಲ್ಲಿ ಸ್ಥಿತಿ ನೋಡಿ' },
    statusCheckUrl: 'https://sevasindhu.karnataka.gov.in/',
  },
  {
    id: 'birth-death-certificate',
    category: 'certificates',
    name: { en: 'Birth & Death Certificate', kn: 'ಜನನ ಮತ್ತು ಮರಣ ಪ್ರಮಾಣಪತ್ರ' },
    department: { en: 'Chief Registrar of Births & Deaths (e-JanMa / BBMP / ULB)', kn: 'ಜನನ-ಮರಣ ನೋಂದಣಿ ಇಲಾಖೆ (ಇ-ಜನ್ಮ / ಪಾಲಿಕೆ)' },
    summary: {
      en: 'Registration, digital download, and name-addition/correction guidance for births and deaths across urban and rural Karnataka.',
      kn: 'ಕರ್ನಾಟಕದ ನಗರ ಮತ್ತು ಗ್ರಾಮೀಣ ಭಾಗಗಳಲ್ಲಿ ಜನನ-ಮರಣ ನೋಂದಣಿ, ಡಿಜಿಟಲ್ ಪ್ರತಿ ಪಡೆಯುವುದು ಹಾಗೂ ಹೆಸರು ಸೇರ್ಪಡೆ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: '7 – 15 working days (delayed >1 yr requires court/magistrate order)', kn: '7 – 15 ಕಾರ್ಯದಿನಗಳು (1 ವರ್ಷ ಮೀರಿದರೆ ತಡವಾದ ನೋಂದಣಿ ಆದೇಶ ಅಗತ್ಯ)' },
    feeEstimate: { en: 'Free within 21 days; nominal late fee after 21 days', kn: '21 ದಿನಗಳೊಳಗೆ ಉಚಿತ; ನಂತರ ನಿಯಮಾನುಸಾರ ವಿಳಂಬ ಶುಲ್ಕ' },
    eligibility: [
      { en: 'Events occurring within Karnataka hospitals, municipal wards, or gram panchayats.', kn: 'ಕರ್ನಾಟಕದ ಆಸ್ಪತ್ರೆಗಳು, ನಗರ ವಾರ್ಡ್ ಅಥವಾ ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯಲ್ಲಿ ನಡೆದ ಘಟನೆಗಳು.' },
    ],
    documents: [
      { en: 'Hospital Birth / Death Discharge Summary or Form-1 / Form-2', kn: 'ಆಸ್ಪತ್ರೆಯ ಜನನ/ಮರಣ ವರದಿ ಅಥವಾ ನಮೂನೆ-1 / ನಮೂನೆ-2' },
      { en: 'Parents ID & Marriage/Address proof (for child name inclusion)', kn: 'ಮಗುವಿನ ಹೆಸರು ಸೇರ್ಪಡೆಗೆ ಪೋಷಕರ ಗುರುತು ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ' },
      { en: 'Medical cause of death certificate (for death registration)', kn: 'ಮರಣ ನೋಂದಣಿಗೆ ವೈದ್ಯಕೀಯ ಕಾರಣ ಪ್ರಮಾಣಪತ್ರ' },
    ],
    steps: [
      { en: 'Check whether the hospital has already uploaded the event to e-JanMa or BBMP portal.', kn: 'ಆಸ್ಪತ್ರೆಯು ಈಗಾಗಲೇ ಇ-ಜನ್ಮ ಅಥವಾ ಬಿಬಿಎಂಪಿ ಪೋರ್ಟಲ್‌ಗೆ ವಿವರ ಅಪ್‌ಲೋಡ್ ಮಾಡಿದೆಯೇ ಪರಿಶೀಲಿಸಿ.' },
      { en: 'For BBMP Bengaluru limits use BBMP e-JanMa; for rest of Karnataka use ejanma.karnataka.gov.in.', kn: 'ಬಿಬಿಎಂಪಿ ವ್ಯಾಪ್ತಿಗೆ BBMP ಪೋರ್ಟಲ್ ಹಾಗೂ ರಾಜ್ಯದ ಇತರ ಭಾಗಗಳಿಗೆ e-JanMa ಪೋರ್ಟಲ್ ಬಳಸಿ.' },
      { en: 'For delayed registration beyond 1 year, submit Non-Availability Certificate and Tahsildar/Magistrate order.', kn: '1 ವರ್ಷದ ನಂತರದ ನೋಂದಣಿಗೆ ಅಲಭ್ಯತಾ ಪತ್ರ ಮತ್ತು ತಹಶೀಲ್ದಾರ್ ಆದೇಶ ಸಲ್ಲಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Mismatch between hospital discharge record and parent name spelling.', kn: 'ಆಸ್ಪತ್ರೆ ವರದಿ ಮತ್ತು ಪೋಷಕರ ದಾಖಲೆಗಳಲ್ಲಿನ ಹೆಸರಿನ ಅಕ್ಷರ ವ್ಯತ್ಯಾಸ.' },
      { en: 'Applying directly without Magistrate order for events older than 1 year.', kn: '1 ವರ್ಷ ಹಳೆಯ ಘಟನೆಗೆ ತಹಶೀಲ್ದಾರ್/ಮ್ಯಾಜಿಸ್ಟ್ರೇಟ್ ಆದೇಶವಿಲ್ಲದೆ ಅರ್ಜಿ ಸಲ್ಲಿಸುವುದು.' },
    ],
    officialPortalName: 'e-JanMa Karnataka',
    officialPortalUrl: 'https://ejanma.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check e-JanMa Status', kn: 'ಇ-ಜನ್ಮ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    statusCheckUrl: 'https://ejanma.karnataka.gov.in/',
  },
  {
    id: 'ration-card',
    category: 'welfare',
    name: { en: 'Ration Card (New / Correction / Member Add)', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ (ಹೊಸದು / ತಿದ್ದುಪಡಿ / ಸದಸ್ಯರ ಸೇರ್ಪಡೆ)' },
    department: { en: 'Food, Civil Supplies & Consumer Affairs (Ahara)', kn: 'ಆಹಾರ ಮತ್ತು ನಾಗರಿಕ ಸರಬರಾಜು ಇಲಾಖೆ (ಆಹಾರ)' },
    summary: {
      en: 'Guidance for BPL/APL ration card eligibility, member addition/deletion, e-KYC completion, and common cancellation prevention.',
      kn: 'ಬಿಪಿಎಲ್/ಎಪಿಎಲ್ ರೇಷನ್ ಕಾರ್ಡ್ ಅರ್ಹತೆ, ಸದಸ್ಯರ ಸೇರ್ಪಡೆ/ತಿದ್ದುಪಡಿ, ಇ-ಕೆವೈಸಿ ಮತ್ತು ಕಾರ್ಡ್ ರದ್ದತಿ ತಡೆಯುವ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: '15 – 30 working days (when application window is open)', kn: '15 – 30 ಕಾರ್ಯದಿನಗಳು (ಅರ್ಜಿ ವಿಂಡೋ ತೆರೆದಿರುವಾಗ)' },
    feeEstimate: { en: '₹50 – ₹100 at authorized service centers', kn: 'ಅಧಿಕೃತ ಸೇವಾ ಕೇಂದ್ರಗಳಲ್ಲಿ ₹50 – ₹100' },
    eligibility: [
      { en: 'Karnataka resident family not listed on any other active ration card.', kn: 'ಬೇರೆ ಯಾವುದೇ ಸಕ್ರಿಯ ರೇಷನ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಹೆಸರಿಲ್ಲದ ಕರ್ನಾಟಕದ ಕುಟುಂಬ.' },
      { en: 'BPL (PHH) requires annual family income below ₹1.20 Lakh and compliance with asset rules.', kn: 'ಬಿಪಿಎಲ್ ಕಾರ್ಡ್‌ಗೆ ಕುಟುಂಬದ ವಾರ್ಷಿಕ ಆದಾಯ ₹1.20 ಲಕ್ಷದ ಒಳಗಿರಬೇಕು.' },
    ],
    documents: [
      { en: 'Income Certificate (for PHH / BPL priority card)', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ (ಬಿಪಿಎಲ್ ಕಾರ್ಡ್‌ಗೆ)' },
      { en: 'Birth Certificate (for adding children under 6 years)', kn: '6 ವರ್ಷದೊಳಗಿನ ಮಕ್ಕಳ ಸೇರ್ಪಡೆಗೆ ಜನನ ಪ್ರಮಾಣಪತ್ರ' },
      { en: 'Current residence proof & valid mobile number for Food Inspector check', kn: 'ಪ್ರಸ್ತುತ ವಿಳಾಸ ದಾಖಲೆ ಮತ್ತು ಆಹಾರ ನಿರೀಕ್ಷಕರ ಪರಿಶೀಲನೆಗೆ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ' },
    ],
    steps: [
      { en: 'Check Ahara portal announcements to confirm whether new BPL/APL or correction window is open.', kn: 'ಹೊಸ ಕಾರ್ಡ್ ಅಥವಾ ತಿದ್ದುಪಡಿ ಆಯ್ಕೆ ಸಕ್ರಿಯವಾಗಿದೆಯೇ ಎಂದು ಆಹಾರ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.' },
      { en: 'Visit nearest GramaOne, KarnatakaOne, or Fair Price Shop for biometric e-KYC if pending.', kn: 'ಬಯೋಮೆಟ್ರಿಕ್ ಇ-ಕೆವೈಸಿ ಬಾಕಿ ಇದ್ದರೆ ಹತ್ತಿರದ ನ್ಯಾಯಬೆಲೆ ಅಂಗಡಿ ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಭೇಟಿ ನೀಡಿ.' },
    ],
    commonRejections: [
      { en: 'Applicant already linked to parents or spouse old ration card.', kn: 'ಅರ್ಜಿದಾರರ ಹೆಸರು ಈಗಾಗಲೇ ಹಳೆಯ ರೇಷನ್ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಸೇರಿರುವುದು.' },
      { en: 'Incomplete e-KYC of family members causing temporary suspension.', kn: 'ಕುಟುಂಬ ಸದಸ್ಯರ ಇ-ಕೆವೈಸಿ ಪೂರ್ಣಗೊಳ್ಳದ ಕಾರಣ ಕಾರ್ಡ್ ಸ್ಥಗಿತಗೊಳ್ಳುವುದು.' },
    ],
    rejectionSolutions: [
      {
        reason: { en: 'Member still active on parent/previous family card', kn: 'ಹಳೆಯ ಕುಟುಂಬ ಕಾರ್ಡ್‌ನಲ್ಲಿ ಹೆಸರು ಉಳಿದಿರುವುದು' },
        solution: { en: 'First request member deletion from the previous card at the Fair Price Shop/Taluk Food Office before adding to the new card.', kn: 'ಮೊದಲು ಹಳೆಯ ಕಾರ್ಡ್‌ನಿಂದ ಹೆಸರು ತೆಗೆದುಹಾಕಿದ ನಂತರ ಹೊಸ ಕಾರ್ಡ್‌ಗೆ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.' },
      },
    ],
    officialPortalName: 'Ahara Karnataka',
    officialPortalUrl: 'https://ahara.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Ration Card Status', kn: 'ರೇಷನ್ ಕಾರ್ಡ್ ಸ್ಥಿತಿ ನೋಡಿ' },
    statusCheckUrl: 'https://ahara.karnataka.gov.in/',
  },
  {
    id: 'e-khata',
    category: 'property',
    name: { en: 'e-Khata (BBMP e-Aasthi & Rural e-Swathu)', kn: 'ಇ-ಖಾತಾ (ಬಿಬಿಎಂಪಿ ಇ-ಆಸ್ತಿ ಮತ್ತು ಗ್ರಾಮೀಣ ಇ-ಸ್ವತ್ತು)' },
    department: { en: 'BBMP / Urban Development / RDPR Karnataka', kn: 'ಬಿಬಿಎಂಪಿ / ನಗರಾಭಿವೃದ್ಧಿ / ಗ್ರಾಮೀಣಾಭಿವೃದ್ಧಿ ಇಲಾಖೆ' },
    summary: {
      en: 'Digital property khata guidance for Bengaluru BBMP limits (e-Aasthi), urban local bodies (e-Aasthi), and Gram Panchayats (e-Swathu Form 9 & 11B).',
      kn: 'ಬೆಂಗಳೂರು ಬಿಬಿಎಂಪಿ (ಇ-ಆಸ್ತಿ), ನಗರಸಭೆ ಮತ್ತು ಗ್ರಾಮ ಪಂಚಾಯಿತಿ ವ್ಯಾಪ್ತಿಯ (ಇ-ಸ್ವತ್ತು ನಮೂನೆ 9 & 11B) ಡಿಜಿಟಲ್ ಖಾತಾ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: '15 – 30 working days after ARO / PDO verification', kn: 'ARO / PDO ಪರಿಶೀಲನೆಯ ನಂತರ 15 – 30 ಕಾರ್ಯದಿನಗಳು' },
    feeEstimate: { en: 'Statutory mutation fee / ₹125 – ₹500 depending on property value & ULB', kn: 'ಆಸ್ತಿ ಮೌಲ್ಯ ಹಾಗೂ ಸ್ಥಳೀಯ ಸಂಸ್ಥೆ ನಿಯಮದಂತೆ ಅಧಿಕೃತ ಶುಲ್ಕ' },
    eligibility: [
      { en: 'Registered property owner with valid Sale Deed / Gift Deed / Partition Deed and up-to-date property tax.', kn: 'ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ / ದಾನಪತ್ರ ಮತ್ತು ಪ್ರಸ್ತುತ ಆಸ್ತಿ ತೆರಿಗೆ ಪಾವತಿಸಿದ ಮಾಲೀಕರು.' },
    ],
    documents: [
      { en: 'Registered Sale Deed / Mother Deed & Encumbrance Certificate (EC)', kn: 'ನೋಂದಾಯಿತ ಕ್ರಯಪತ್ರ ಮತ್ತು ಋಣಭಾರ ರಾಹಿತ್ಯ ಪತ್ರ (EC)' },
      { en: 'Latest Property Tax Paid Receipt & SAS / PID number', kn: 'ಇತ್ತೀಚಿನ ಆಸ್ತಿ ತೆರಿಗೆ ರಶೀದಿ ಮತ್ತು SAS / PID ಸಂಖ್ಯೆ' },
      { en: 'BESCOM / Electricity Meter RR number & property photograph', kn: 'ವಿದ್ಯುತ್ ಮೀಟರ್ RR ಸಂಖ್ಯೆ ಮತ್ತು ಆಸ್ತಿಯ ಭಾವಚಿತ್ರ' },
      { en: 'DC Conversion order / Layout approval (for A-Khata / Form 9 eligibility)', kn: 'ಜಿಲ್ಲಾಧಿಕಾರಿ ಭೂ ಪರಿವರ್ತನೆ ಆದೇಶ / ಬಡಾವಣೆ ಅನುಮೋದನೆ' },
    ],
    steps: [
      { en: 'Identify authority: BBMP limits -> bbmpeaasthi.karnataka.gov.in; Urban municipal limits -> eaasthi; Gram Panchayat -> eswathu.karnataka.gov.in.', kn: 'ವ್ಯಾಪ್ತಿ ಗುರುತಿಸಿ: ಬಿಬಿಎಂಪಿ -> ಇ-ಆಸ್ತಿ; ನಗರಸಭೆ -> ಇ-ಆಸ್ತಿ; ಗ್ರಾಮ ಪಂಚಾಯಿತಿ -> ಇ-ಸ್ವತ್ತು ಪೋರ್ಟಲ್.' },
      { en: 'Verify draft e-Khata details (owner name, site dimensions, ward/survey number) before final e-KYC.', kn: 'ಅಂತಿಮ ದೃಢೀಕರಣಕ್ಕೂ ಮುನ್ನ ಕರಡು ಇ-ಖಾತಾದಲ್ಲಿ ಮಾಲೀಕರ ಹೆಸರು, ಅಳತೆ ಮತ್ತು ಸರ್ವೆ ನಂಬರ್ ಪರಿಶೀಲಿಸಿ.' },
      { en: 'Resolve any property tax arrears or owner name spelling variance with ARO/PDO.', kn: 'ತೆರಿಗೆ ಬಾಕಿ ಅಥವಾ ಹೆಸರಿನ ವ್ಯತ್ಯಾಸವಿದ್ದರೆ ಸಂಬಂಧಿತ ಅಧಿಕಾರಿಯ ಬಳಿ ಸರಿಪಡಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Property tax arrears unpaid or mismatch in built-up/site area.', kn: 'ಆಸ್ತಿ ತೆರಿಗೆ ಬಾಕಿ ಉಳಿದಿರುವುದು ಅಥವಾ ನಿವೇಶನದ ಅಳತೆಯಲ್ಲಿ ವ್ಯತ್ಯಾಸ.' },
      { en: 'Missing DC conversion / layout plan for Form-9 (A-Khata) requests.', kn: 'ಫಾರ್ಮ್-9 / ಎ-ಖಾತಾ ಅರ್ಜಿಗೆ ಭೂ ಪರಿವರ್ತನೆ ಅಥವಾ ಲೇಔಟ್ ಅನುಮೋದನೆ ಇಲ್ಲದಿರುವುದು.' },
    ],
    officialPortalName: 'BBMP e-Aasthi / e-Swathu',
    officialPortalUrl: 'https://bbmpeaasthi.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Draft / Final e-Khata', kn: 'ಇ-ಖಾತಾ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    statusCheckUrl: 'https://bbmpeaasthi.karnataka.gov.in/',
  },
  {
    id: 'bhoomi-rtc',
    category: 'property',
    name: { en: 'Land Records (Pahani / RTC & Mutation)', kn: 'ಭೂ ದಾಖಲೆಗಳು (ಪಹಣಿ / RTC ಮತ್ತು ಮ್ಯುಟೇಶನ್)' },
    department: { en: 'Revenue Department — Bhoomi Monitoring Cell', kn: 'ಕಂದಾಯ ಇಲಾಖೆ — ಭೂಮಿ ಕೇಂದ್ರ' },
    summary: {
      en: 'Access agricultural RTC (Pahani), check mutation status (MR), and fix survey or owner name discrepancies through Bhoomi.',
      kn: 'ಕೃಷಿ ಜಮೀನಿನ ಪಹಣಿ (RTC), ಮ್ಯುಟೇಶನ್ ಸ್ಥಿತಿ ಪರಿಶೀಲನೆ ಮತ್ತು ಹೆಸರು/ಸರ್ವೆ ತಿದ್ದುಪಡಿ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: 'Instant view online; Mutation takes 15 – 30 days', kn: 'ಆನ್‌ಲೈನ್ ವೀಕ್ಷಣೆ ತಕ್ಷಣ; ಮ್ಯುಟೇಶನ್ 15 – 30 ದಿನಗಳು' },
    feeEstimate: { en: '₹15 per i-RTC signed copy', kn: 'ಡಿಜಿಟಲ್ i-RTC ಪ್ರತಿಗೆ ₹15' },
    eligibility: [
      { en: 'Any citizen can view RTC; mutation requests require registered deed or inheritance family tree.', kn: 'ಯಾರು ಬೇಕಾದರೂ RTC ನೋಡಬಹುದು; ಮ್ಯುಟೇಶನ್‌ಗೆ ನೋಂದಾಯಿತ ಪತ್ರ ಅಥವಾ ವಂಶವೃಕ್ಷ ಅಗತ್ಯ.' },
    ],
    documents: [
      { en: 'District, Taluk, Hobli, Village, and Survey Number / Hissa Number', kn: 'ಜಿಲ್ಲೆ, ತಾಲೂಕು, ಹೋಬಳಿ, ಗ್ರಾಮ ಮತ್ತು ಸರ್ವೆ / ಹಿಸ್ಸಾ ಸಂಖ್ಯೆ' },
      { en: 'Registered deed / Death certificate + Genealogical tree (for Pavathi Khata)', kn: 'ನೋಂದಾಯಿತ ಪತ್ರ ಅಥವಾ ಪೌತಿ ಖಾತಾಕ್ಕೆ ವಂಶವೃಕ್ಷ ಮತ್ತು ಮರಣ ಪತ್ರ' },
    ],
    steps: [
      { en: 'Verify Survey and Hissa details on landrecords.karnataka.gov.in before filing mutation.', kn: 'ಮ್ಯುಟೇಶನ್ ಸಲ್ಲಿಸುವ ಮುನ್ನ landrecords.karnataka.gov.in ನಲ್ಲಿ ಸರ್ವೆ ಮತ್ತು ಹಿಸ್ಸಾ ವಿವರ ಖಚಿತಪಡಿಸಿ.' },
      { en: 'For inheritance (Pavathi Khata), obtain Genealogical Tree (Vamshavruksha) from Nadakacheri first.', kn: 'ಪೌತಿ ಖಾತಾ ಬದಲಾವಣೆಗೆ ಮೊದಲು ನಾಡಕಚೇರಿಯಿಂದ ವಂಶವೃಕ್ಷ ಪಡೆಯಿರಿ.' },
    ],
    commonRejections: [
      { en: '11E Sketch missing when subdividing an agricultural survey parcel.', kn: 'ಜಮೀನು ವಿಭಾಗ ಮಾಡುವಾಗ 11E ನಕ್ಷೆ (ಸ್ಕೆಚ್) ಲಗತ್ತಿಸದಿರುವುದು.' },
      { en: 'Pending court stay or bank loan charge recorded in column 11 of RTC.', kn: 'RTC ಕಾಲಂ 11ರಲ್ಲಿ ಬ್ಯಾಂಕ್ ಸಾಲ ಅಥವಾ ನ್ಯಾಯಾಲಯದ ತಡೆಯಾಜ್ಞೆ ಇರುವುದು.' },
    ],
    officialPortalName: 'Bhoomi Land Records',
    officialPortalUrl: 'https://landrecords.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Mutation / RTC Status', kn: 'ಮ್ಯುಟೇಶನ್ / RTC ಸ್ಥಿತಿ ನೋಡಿ' },
    statusCheckUrl: 'https://landrecords.karnataka.gov.in/',
  },
  {
    id: 'driving-licence',
    category: 'transport',
    name: { en: 'Driving Licence & Vehicle RC Services', kn: 'ಚಾಲನಾ ಪರವಾನಗಿ (DL) ಮತ್ತು ವಾಹನ RC ಸೇವೆಗಳು' },
    department: { en: 'Transport Department (Parivahan / Sarathi)', kn: 'ಸಾರಿಗೆ ಇಲಾಖೆ (ಪರಿವಾಹನ್ / ಸಾರಥಿ)' },
    summary: {
      en: 'Guidance for Learner Licence, DL renewal, address change, and RC hypothecation termination via official Parivahan.',
      kn: 'ಕಲಿಕಾ ಪರವಾನಗಿ, ಡಿಎಲ್ ನವೀಕರಣ, ವಿಳಾಸ ಬದಲಾವಣೆ ಮತ್ತು ವಾಹನ RC ಸಾಲ ರದ್ದತಿಗೆ ಅಧಿಕೃತ ಪರಿವಾಹನ್ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: '7 – 20 working days', kn: '7 – 20 ಕಾರ್ಯದಿನಗಳು' },
    feeEstimate: { en: '₹200 – ₹900 as per Parivahan fee chart', kn: 'ಪರಿವಾಹನ್ ಶುಲ್ಕ ಪಟ್ಟಿಯಂತೆ ₹200 – ₹900' },
    eligibility: [
      { en: 'Minimum age 18 years for LMV/MCWG; 16 years for gearless 50cc with parent consent.', kn: 'LMV/MCWG ಪರವಾನಗಿಗೆ ಕನಿಷ್ಠ 18 ವರ್ಷ ವಯಸ್ಸು.' },
    ],
    documents: [
      { en: 'Age & Address proof (Passport / Voter ID / Birth Certificate)', kn: 'ವಯಸ್ಸು ಮತ್ತು ವಿಳಾಸದ ದಾಖಲೆ' },
      { en: 'Form 1A Medical Certificate (mandatory for applicants aged 40+ or commercial DL)', kn: '40 ವರ್ಷ ಮೇಲ್ಪಟ್ಟವರಿಗೆ ಫಾರ್ಮ್-1A ವೈದ್ಯಕೀಯ ಪ್ರಮಾಣಪತ್ರ' },
      { en: 'Bank NOC & Form 35 (for RC Hypothecation cancellation)', kn: 'ವಾಹನ ಸಾಲ ಮುಕ್ತಾಯಕ್ಕೆ ಬ್ಯಾಂಕ್ NOC ಮತ್ತು ಫಾರ್ಮ್-35' },
    ],
    steps: [
      { en: 'Select Karnataka state on sarathi.parivahan.gov.in (for DL) or vahan.parivahan.gov.in (for RC).', kn: 'ಡಿಎಲ್‌ಗೆ sarathi.parivahan.gov.in ಮತ್ತು ಆರ್‌ಸಿಗೆ vahan.parivahan.gov.in ನಲ್ಲಿ ಕರ್ನಾಟಕ ಆಯ್ಕೆ ಮಾಡಿ.' },
      { en: 'Ensure name and date of birth match your existing RTO records before paying fee.', kn: 'ಶುಲ್ಕ ಪಾವತಿಗೂ ಮುನ್ನ ಹೆಸರು ಮತ್ತು ಜನ್ಮ ದಿನಾಂಕ RTO ದಾಖಲೆಯೊಂದಿಗೆ ಹೊಂದಿಕೆಯಾಗಿದೆಯೇ ನೋಡಿ.' },
    ],
    commonRejections: [
      { en: 'Form 1A medical certificate missing doctor registration stamp/signature.', kn: 'ಫಾರ್ಮ್-1A ವೈದ್ಯಕೀಯ ಪತ್ರದಲ್ಲಿ ವೈದ್ಯರ ಸಹಿ ಮತ್ತು ನೋಂದಣಿ ಮುದ್ರೆ ಇಲ್ಲದಿರುವುದು.' },
      { en: 'Photo/signature uploaded with dark background or wrong dimensions.', kn: 'ಫೋಟೋ ಅಥವಾ ಸಹಿ ಅಸ್ಪಷ್ಟ ಹಿನ್ನೆಲೆ ಅಥವಾ ತಪ್ಪು ಅಳತೆಯಲ್ಲಿ ಅಪ್‌ಲೋಡ್ ಆಗಿರುವುದು.' },
    ],
    officialPortalName: 'Parivahan Sewa',
    officialPortalUrl: 'https://parivahan.gov.in/',
    statusCheckLabel: { en: 'Check DL / RC Status', kn: 'DL / RC ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸಿ' },
    statusCheckUrl: 'https://parivahan.gov.in/',
  },
  {
    id: 'social-pensions',
    category: 'welfare',
    name: { en: 'Social Security Pensions & Senior Citizen Card', kn: 'ಸಾಮಾಜಿಕ ಭದ್ರತಾ ಪಿಂಚಣಿ ಮತ್ತು ಹಿರಿಯ ನಾಗರಿಕರ ಗುರುತಿನ ಚೀಟಿ' },
    department: { en: 'Directorate of Social Security & Empowerment of Differently Abled', kn: 'ಸಾಮಾಜಿಕ ಭದ್ರತೆ ಮತ್ತು ಪಿಂಚಣಿ ನಿರ್ದೇಶನಾಲಯ' },
    summary: {
      en: 'Guidance for Sandhya Suraksha, Old Age Pension, Widow Pension (Adharsha/Destitute), Disability Pension, and Senior Citizen ID.',
      kn: 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ, ವೃದ್ಧಾಪ್ಯ ವೇತನ, ವಿಧವಾ ವೇತನ, ಅಂಗವಿಕಲರ ಪಿಂಚಣಿ ಹಾಗೂ ಹಿರಿಯ ನಾಗರಿಕರ ಕಾರ್ಡ್ ಮಾರ್ಗದರ್ಶನ.',
    },
    timeline: { en: '30 – 45 days after Tahsildar sanction', kn: 'ತಹಶೀಲ್ದಾರ್ ಮಂಜೂರಾತಿ ನಂತರ 30 – 45 ದಿನಗಳು' },
    feeEstimate: { en: 'Free / Nominal center fee at GramaOne', kn: 'ಉಚಿತ / ಗ್ರಾಮ ಒನ್‌ನಲ್ಲಿ ನಿಯಮಿತ ಸೇವಾ ಶುಲ್ಕ' },
    eligibility: [
      { en: 'Age 60+ (Senior Citizen Card / Sandhya Suraksha), BPL / income limit compliance, or valid UDID disability %.', kn: '60+ ವಯಸ್ಸು, ಬಿಪಿಎಲ್/ಆದಾಯ ಮಿತಿ ಅರ್ಹತೆ ಅಥವಾ ಮಾನ್ಯ UDID ಅಂಗವೈಕಲ್ಯ ಪ್ರಮಾಣ.' },
    ],
    documents: [
      { en: 'Age proof (Voter ID / Birth record / School record)', kn: 'ವಯಸ್ಸಿನ ದಾಖಲೆ (ಮತದಾರರ ಚೀಟಿ / ಜನನ ದಾಖಲೆ)' },
      { en: 'Income & BPL Ration Card reference', kn: 'ಆದಾಯ ಮತ್ತು ಬಿಪಿಎಲ್ ರೇಷನ್ ಕಾರ್ಡ್ ವಿವರ' },
      { en: 'UDID card (for disability pension) or Death certificate of spouse (for widow pension)', kn: 'UDID ಕಾರ್ಡ್ (ಅಂಗವಿಕಲರಿಗೆ) ಅಥವಾ ಪತಿಯ ಮರಣ ಪತ್ರ (ವಿಧವಾ ಪಿಂಚಣಿಗೆ)' },
    ],
    steps: [
      { en: 'Ensure your bank account is active and DBT/NPCI seeded at your bank branch.', kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಖಾತೆ ಸಕ್ರಿಯವಾಗಿರುವುದನ್ನು ಮತ್ತು NPCI/DBT ಲಿಂಕ್ ಆಗಿರುವುದನ್ನು ಬ್ಯಾಂಕ್‌ನಲ್ಲಿ ಖಚಿತಪಡಿಸಿ.' },
      { en: 'Apply via Seva Sindhu or GramaOne with Village Accountant verification.', kn: 'ಸೇವಾ ಸಿಂಧು ಅಥವಾ ಗ್ರಾಮ ಒನ್ ಮೂಲಕ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ ಗ್ರಾಮ ಲೆಕ್ಕಾಧಿಕಾರಿ ಪರಿಶೀಲನೆ ಪೂರ್ಣಗೊಳಿಸಿ.' },
    ],
    commonRejections: [
      { en: 'Bank account inactive or DBT not enabled causing payment bounce.', kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ನಿಷ್ಕ್ರಿಯವಾಗಿದ್ದರೆ ಅಥವಾ DBT ಸಕ್ರಿಯವಿಲ್ಲದಿದ್ದರೆ ಪಿಂಚಣಿ ಜಮೆಯಾಗುವುದಿಲ್ಲ.' },
    ],
    officialPortalName: 'Seva Sindhu Karnataka',
    officialPortalUrl: 'https://sevasindhu.karnataka.gov.in/',
    statusCheckLabel: { en: 'Check Pension Application Status', kn: 'ಪಿಂಚಣಿ ಅರ್ಜಿ ಸ್ಥಿತಿ ನೋಡಿ' },
    statusCheckUrl: 'https://sevasindhu.karnataka.gov.in/',
  },
];
