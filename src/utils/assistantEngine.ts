import { KARNATAKA_DISTRICTS } from '../data/districts';
import { EXAMS_DATA } from '../data/exams';
import { HELP_FAQS, OFFICIAL_HELPLINES } from '../data/helpFaqs';
import { NOTIFICATIONS_DATA } from '../data/notifications';
import { REJECTION_GUIDES } from '../data/rejections';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { GOVT_SERVICES } from '../data/services';
import { STATUS_PORTALS } from '../data/statusPortals';
import { t } from '../i18n/translations';
import { BiText, Language, PageId } from '../types';
import { detectSensitiveCitizenPii, isSafeExternalUrl } from './security';

export interface AssistantPortalLink {
  label: string;
  url: string;
}

export interface AssistantNavAction {
  label: string;
  page: PageId;
  targetId?: string;
}

export interface AssistantReply {
  id: string;
  title: string;
  body: string;
  bullets: string[];
  note?: string;
  portalLinks: AssistantPortalLink[];
  navActions: AssistantNavAction[];
  matchedTopic:
    | 'greeting'
    | 'pii-blocked'
    | 'service'
    | 'district'
    | 'scholarship'
    | 'exam'
    | 'status'
    | 'rejection'
    | 'notification'
    | 'helpline'
    | 'faq'
    | 'fallback';
}

export interface AssistantStarterPrompt {
  id: string;
  label: BiText;
  query: BiText;
}

export const ASSISTANT_STARTER_PROMPTS: AssistantStarterPrompt[] = [
  {
    id: 'starter-income',
    label: { en: 'Income Certificate', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ' },
    query: { en: 'How to apply for Income Certificate and required documents?', kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ಅರ್ಜಿ ಮತ್ತು ಅಗತ್ಯ ದಾಖಲೆಗಳು ಯಾವುವು?' },
  },
  {
    id: 'starter-rejection',
    label: { en: 'SSP / NPCI Fix', kn: 'SSP / NPCI ಪರಿಹಾರ' },
    query: { en: 'Why does SSP scholarship fail due to NPCI bank seeding?', kn: 'SSP ವಿದ್ಯಾರ್ಥಿವೇತನ NPCI ಬ್ಯಾಂಕ್ ಸೀಡಿಂಗ್ ಸಮಸ್ಯೆ ಏಕೆ ಬರುತ್ತದೆ?' },
  },
  {
    id: 'starter-status',
    label: { en: 'Check Status', kn: 'ಅರ್ಜಿ ಸ್ಥಿತಿ' },
    query: { en: 'Where can I check my application status officially?', kn: 'ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ಅಧಿಕೃತವಾಗಿ ಎಲ್ಲಿ ಪರಿಶೀಲಿಸಬಹುದು?' },
  },
  {
    id: 'starter-district',
    label: { en: 'District Info', kn: 'ಜಿಲ್ಲಾ ಮಾಹಿತಿ' },
    query: { en: 'Show Bengaluru Urban district civic centers and portal', kn: 'ಬೆಂಗಳೂರು ನಗರ ಜಿಲ್ಲೆಯ ಸೇವಾ ಕೇಂದ್ರಗಳು ಮತ್ತು ಪೋರ್ಟಲ್ ತೋರಿಸಿ' },
  },
  {
    id: 'starter-exam',
    label: { en: 'KPSC & KEA Exams', kn: 'KPSC ಮತ್ತು KEA ಪರೀಕ್ಷೆ' },
    query: { en: 'What documents and mistakes should I check for KPSC and KEA?', kn: 'KPSC ಮತ್ತು KEA ಪರೀಕ್ಷೆಗಳಿಗೆ ಬೇಕಾದ ದಾಖಲೆಗಳು ಮತ್ತು ತಪ್ಪುಗಳು ಯಾವುವು?' },
  },
  {
    id: 'starter-helpline',
    label: { en: 'Official Helplines', kn: 'ಅಧಿಕೃತ ಸಹಾಯವಾಣಿ' },
    query: { en: 'Official Karnataka citizen helpline numbers', kn: 'ಕರ್ನಾಟಕ ಅಧಿಕೃತ ನಾಗರಿಕ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು' },
  },
];

const DISTRICT_ALIASES: Record<string, string[]> = {
  'bengaluru-urban': ['bangalore', 'bengaluru', 'bbmp', 'bangaloreone', 'yelahanka', 'anekal'],
  'bengaluru-rural': ['bangalore rural', 'devanahalli', 'doddaballapura', 'hosakote', 'nelamangala'],
  mysuru: ['mysore', 'nanjangud', 'hunsur', 'narasipura'],
  'dakshina-kannada': ['mangalore', 'mangaluru', 'mangaloreone', 'bantwal', 'puttur', 'belthangady', 'sullia', 'moodabidri', 'kadaba', 'mulki', 'ullal'],
  belagavi: ['belgaum', 'gokak', 'athani', 'chikkodi', 'bailhongal'],
  dharwad: ['hubli', 'hubballi', 'kalghatgi', 'kundgol'],
  kalaburagi: ['gulbarga', 'aland', 'chittapur', 'sedam', 'jewargi', '371j', '371(j)', 'kalyana karnataka'],
  ballari: ['bellary', 'siruguppa', 'sandur', 'kampli', 'kurugodu'],
  vijayanagara: ['hosapete', 'hospet', 'hagaribommanahalli', 'harapanahalli', 'hadagali', 'kudligi', 'kotturu', '31st district'],
  shivamogga: ['shimoga', 'bhadravati', 'sagara', 'shikaripura', 'thirthahalli', 'malnad'],
  tumakuru: ['tumkur', 'sira', 'tiptur', 'gubbi', 'kunigal'],
  udupi: ['kundapura', 'karkala', 'brahmavara', 'byndoor', 'kaup', 'hebri'],
  hassan: ['arsikere', 'channarayapatna', 'holenarasipura', 'sakleshpur'],
  mandya: ['maddur', 'malavalli', 'pandavapura', 'srirangapatna'],
  davanagere: ['harihara', 'channagiri', 'honnali', 'jagalur', 'nyamathi'],
  vijayapura: ['bijapur', 'indi', 'sindagi', 'bagewadi', 'muddebihal', 'tikota', 'talikoti'],
  bagalkot: ['jamkhandi', 'mudhol', 'badami', 'ilkal', 'guledgudda', 'rabkavi'],
  bidar: ['bhalki', 'basavakalyan', 'aurad', 'humnabad'],
  raichur: ['sindhanur', 'manvi', 'devadurga', 'lingasugur', 'maski', 'sirwar'],
  koppal: ['gangavathi', 'kushtagi', 'yelburga', 'kanakagiri', 'karatagi', 'kuknoor'],
  gadag: ['betageri', 'ron', 'shirahatti', 'mundargi', 'nargund', 'gajendragad', 'lakshmeshwar'],
  haveri: ['ranebennur', 'byadgi', 'hirekerur', 'savanur', 'rattihalli'],
  'uttara-kannada': ['karwar', 'sirsi', 'kumta', 'bhatkal', 'dandeli', 'crz'],
  chikkamagaluru: ['chikmagalur', 'kadur', 'tarikere', 'mudigere', 'koppa', 'kalasa', 'ajjampura'],
  chitradurga: ['challakere', 'hiriyur', 'holalkere', 'hosadurga'],
  kolar: ['bangarapet', 'kgf', 'robertsonpet', 'malur', 'mulbagal'],
  chikkaballapura: ['chikkaballapur', 'chintamani', 'gauribidanur', 'sidlaghatta', 'bagepalli', 'chelur'],
  ramanagara: ['channapatna', 'kanakapura', 'magadi', 'harohalli'],
  kodagu: ['coorg', 'madikeri', 'virajpet', 'somwarpet', 'kushalnagar', 'ponnampet', 'jama', 'bane'],
  chamarajanagara: ['chamrajnagar', 'chamarajanagar', 'kollegal', 'gundlupet', 'yelandur', 'hanur'],
  yadgir: ['shahapur', 'shorapur', 'gurmitkal', 'hunasagi', 'wadagera'],
};

const EXTRA_KEYWORDS: Record<string, string[]> = {
  'income-certificate': ['income', 'aadaaya', 'adaya', 'salary', 'form 16', 'ಆದಾಯ', 'ಪ್ರಮಾಣಪತ್ರ', 'nadakacheri'],
  'caste-certificate': ['caste', 'jati', 'jaati', 'sc', 'st', 'obc', 'ews', '2a', '2b', '3a', '3b', 'category', 'form d', 'form e', 'form f', 'ಜಾತಿ', 'ಪ್ರವರ್ಗ'],
  'residence-domicile': ['residence', 'domicile', 'vasasthala', 'stay', 'ವಾಸಸ್ಥಳ', 'ನಿವಾಸ'],
  'birth-death-certificate': ['birth', 'death', 'ejanma', 'e-janma', 'janma', 'marana', 'hospital', 'ಜನನ', 'ಮರಣ', 'ಇ-ಜನ್ಮ'],
  'ration-card': ['ration', 'ahara', 'bpl', 'apl', 'phh', 'antyodaya', 'ekyc', 'e-kyc', 'fair price', 'ರೇಷನ್', 'ಆಹಾರ', 'ಇ-ಕೆವೈಸಿ'],
  'e-khata': ['khata', 'ekhata', 'e-khata', 'eaasthi', 'e-aasthi', 'eswathu', 'e-swathu', 'property', 'form 9', '11b', 'pid', 'ಖಾತಾ', 'ಇ-ಖಾತಾ', 'ಇ-ಆಸ್ತಿ', 'ಇ-ಸ್ವತ್ತು', 'ಆಸ್ತಿ'],
  'bhoomi-rtc': ['bhoomi', 'rtc', 'pahani', 'mutation', 'survey', 'hissa', '11e', 'pavathi', 'land', 'ಭೂಮಿ', 'ಪಹಣಿ', 'ಮ್ಯುಟೇಶನ್', 'ಜಮೀನು'],
  'driving-licence': ['driving licence', 'driving license', 'learner licence', 'learner license', 'dl', 'vehicle rc', 'parivahan', 'sarathi', 'vahan', 'rto', 'hypothecation', 'ವಾಹನ', 'ಚಾಲನಾ', 'ಪರಿವಾಹನ್'],
  'social-pensions': ['pension', 'sandhya', 'suraksha', 'widow pension', 'old age pension', 'disability pension', 'udid', 'senior citizen', 'ಪಿಂಚಣಿ', 'ಸಂಧ್ಯಾ ಸುರಕ್ಷಾ', 'ವೃದ್ಧಾಪ್ಯ', 'ವಿಧವಾ', 'ಹಿರಿಯ ನಾಗರಿಕ'],
  'ssp-post-matric': ['ssp', 'post matric', 'post-matric', 'scholarship', 'uucms', 'e-attestation', 'ವಿದ್ಯಾರ್ಥಿವೇತನ'],
  'ssp-pre-matric': ['pre matric', 'pre-matric', 'sats', 'class 1', 'class 10', 'school scholarship', 'ಮೆಟ್ರಿಕ್ ಪೂರ್ವ'],
  'nsp-scholarships': ['nsp', 'national scholarship', 'otr', 'aicte', 'pragati', 'saksham', 'nmms', 'central scholarship'],
  'minority-dom': ['minority', 'dom', 'muslim', 'christian', 'jain', 'buddhist', 'sikh', 'parsi', 'ಅಲ್ಪಸಂಖ್ಯಾತರ'],
  'vidyasiri-hostel': ['vidyasiri', 'hostel', 'prize money', 'food and accommodation', 'ವಿದ್ಯಾಸಿರಿ', 'ಪ್ರೋತ್ಸಾಹಧನ'],
  kpsc: ['kpsc', 'kas', 'fda', 'sda', 'group c', 'ಕೆಪಿಎಸ್‌ಸಿ'],
  kea: ['kea', 'kcet', 'cet', 'pgcet', 'vao', 'village accountant', 'pdo', 'beo', 'ಕೆಇಎ'],
  'ksp-police': ['police', 'ksp', 'psi', 'constable', 'ksrp', 'ಪೊಲೀಸ್'],
  upsc: ['upsc', 'ias', 'ips', 'cds', 'nda', 'capf', 'ಯುಪಿಎಸ್‌ಸಿ'],
  ssc: ['ssc', 'cgl', 'chsl', 'mts', 'gd', 'kkr', 'ಎಸ್‌ಎಸ್‌ಸಿ'],
  'banking-ibps': ['bank', 'banking', 'ibps', 'sbi', 'clerk', 'po', 'gramin', 'handwritten declaration', 'ಬ್ಯಾಂಕಿಂಗ್'],
  'railway-rrb': ['railway', 'rrb', 'ntpc', 'alp', 'group d', 'hubballi', 'swr', 'ರೈಲ್ವೆ'],
  'rej-name-mismatch': ['name mismatch', 'spelling', 'initial', 'gazette', 'affidavit', 'ಹೆಸರು ವ್ಯತ್ಯಾಸ', 'ಹೆಸರಿನ ವ್ಯತ್ಯಾಸ'],
  'rej-ssp-npci': ['npci', 'dbt', 'bank seeding', 'mapper', 'payment failed', 'ಸೀಡಿಂಗ್'],
  'rej-jurisdiction-ward': ['wrong hobli', 'wrong taluk', 'wrong ward', 'jurisdiction', 'ವ್ಯಾಪ್ತಿ', 'ತಪ್ಪಾದ ಹೋಬಳಿ', 'ತಪ್ಪಾದ ತಾಲೂಕು'],
  'rej-income-proof': ['income proof', 'salary slip', 'non-creamy', 'form-f', 'ವೇತನ ಪತ್ರ'],
  'rej-ekhata-mismatch': ['tax arrears', 'dimension mismatch', 'sale deed', 'ತೆರಿಗೆ ಬಾಕಿ', 'ಅಳತೆ ವ್ಯತ್ಯಾಸ'],
  'rej-exam-photo-cert': ['photo', 'signature', 'goggles', 'central obc', 'ಫೋಟೋ', 'ಸಹಿ'],
};

const STOP_WORDS = new Set([
  'a', 'an', 'the', 'is', 'are', 'was', 'what', 'which', 'where', 'when', 'how', 'why',
  'for', 'to', 'of', 'in', 'on', 'and', 'or', 'my', 'me', 'i', 'can', 'do', 'does',
  'need', 'needed', 'required', 'show', 'tell', 'give', 'about', 'with', 'get', 'apply',
  'please', 'help', 'info', 'information', 'details', 'guide', 'karnataka',
  'ಯಾವುದು', 'ಯಾವುವು', 'ಹೇಗೆ', 'ಎಲ್ಲಿ', 'ಏಕೆ', 'ಬಗ್ಗೆ', 'ಮಾಹಿತಿ', 'ನನಗೆ', 'ದಯವಿಟ್ಟು', 'ತೋರಿಸಿ', 'ಹೇಳಿ',
]);

const OFFICIAL_HOST_ALLOWLIST = new Set([
  'ibps.in',
  'www.ibps.in',
]);

export function isApprovedOfficialPortalUrl(url: string): boolean {
  if (!isSafeExternalUrl(url)) return false;
  try {
    const parsed = new URL(url.trim());
    const host = parsed.hostname.toLowerCase();
    return (
      host.endsWith('.gov.in') ||
      host.endsWith('.nic.in') ||
      OFFICIAL_HOST_ALLOWLIST.has(host)
    );
  } catch {
    return false;
  }
}

function normalizeText(text: string): string {
  return text
    .toLowerCase()
    .replace(/[?!.,;:'"()[\]{}]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function tokenizeQuery(text: string): string[] {
  const norm = normalizeText(text);
  if (!norm) return [];
  return norm
    .split(' ')
    .filter((tok) => tok.length >= 2 && !STOP_WORDS.has(tok));
}

function scoreWeightedMatch(
  rawQuery: string,
  tokens: string[],
  primaryFields: string[],
  secondaryFields: string[],
  keywords: string[] = []
): number {
  const normQuery = normalizeText(rawQuery);
  const primaryText = normalizeText(primaryFields.join(' '));
  const secondaryText = normalizeText(secondaryFields.join(' '));
  let score = 0;

  // Strong boost if query matches or contains the primary item name/title
  for (const field of primaryFields) {
    const normField = normalizeText(field);
    if (normField.length >= 3 && normQuery.includes(normField)) {
      score += 24;
    }
  }
  if (normQuery.length >= 4 && primaryText.includes(normQuery)) {
    score += 22;
  } else if (normQuery.length >= 4 && secondaryText.includes(normQuery)) {
    score += 10;
  }

  for (const kw of keywords) {
    const normKw = normalizeText(kw);
    if (!normKw) continue;
    if (normQuery.includes(normKw)) {
      score += normKw.includes(' ') ? 14 : 9;
    }
  }

  for (const tok of tokens) {
    if (primaryText.includes(tok)) {
      score += tok.length >= 5 ? 8 : 5;
    } else if (secondaryText.includes(tok)) {
      score += tok.length >= 5 ? 4 : 2;
    }
  }

  return score;
}

function filterSafePortalLinks(links: AssistantPortalLink[]): AssistantPortalLink[] {
  const seen = new Set<string>();
  const valid: AssistantPortalLink[] = [];
  for (const link of links) {
    if (!isApprovedOfficialPortalUrl(link.url)) continue;
    if (seen.has(link.url)) continue;
    seen.add(link.url);
    valid.push(link);
  }
  return valid;
}

function isGreetingQuery(rawQuery: string): boolean {
  const norm = normalizeText(rawQuery);
  return /^(hi|hello|hey|namaste|namaskara|vanakkam|ನಮಸ್ಕಾರ|ಹಲೋ|ಹಾಯ್|start|menu|what can you do)(\s|$)/.test(
    norm
  );
}

function isHelplineIntent(rawQuery: string): boolean {
  const norm = normalizeText(rawQuery);
  return /(helpline|phone number|contact number|toll free|toll-free|call center|janaspandana|1902|1967|44554455|35254757|ಸಹಾಯವಾಣಿ|ದೂರವಾಣಿ)/.test(
    norm
  );
}

function isStatusIntent(rawQuery: string): boolean {
  const norm = normalizeText(rawQuery);
  return /(status|track|check application|rd number|sakala|acknowledgement|ಸ್ಥಿತಿ|ಪರಿಶೀಲನೆ|ಪರಿಶೀಲಿಸಿ|ಟ್ರ್ಯಾಕ್)/.test(
    norm
  );
}

function isRejectionIntent(rawQuery: string): boolean {
  const norm = normalizeText(rawQuery);
  return /(reject|rejection|rejected|failed|failure|fix|error|mismatch|appeal|reason|ತಿರಸ್ಕಾರ|ತಿರಸ್ಕೃತ|ವಿಫಲ|ತಪ್ಪು|ಪರಿಹಾರ|ಮೇಲ್ಮನವಿ)/.test(
    norm
  );
}

function isAllDistrictsOverviewIntent(rawQuery: string): boolean {
  const norm = normalizeText(rawQuery);
  return /(all 31|31 district|district list|list of districts|divisions|ಎಲ್ಲಾ 31|31 ಜಿಲ್ಲೆ|ಜಿಲ್ಲೆಗಳ ಪಟ್ಟಿ)/.test(
    norm
  );
}

function makeReplyId(): string {
  return `ast-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function createAssistantWelcomeReply(lang: Language, preferredDistrictId?: string): AssistantReply {
  const preferredDistrict = preferredDistrictId
    ? KARNATAKA_DISTRICTS.find((d) => d.id === preferredDistrictId)
    : undefined;

  const note = preferredDistrict
    ? lang === 'en'
      ? `Saved district preference: ${preferredDistrict.name.en} (${preferredDistrict.officialPortalLabel}). Ask about any Karnataka district anytime.`
      : `ನಿಮ್ಮ ಆದ್ಯತೆಯ ಜಿಲ್ಲೆ: ${preferredDistrict.name.kn} (${preferredDistrict.officialPortalLabel}). ಯಾವುದೇ ಜಿಲ್ಲೆಯ ಬಗ್ಗೆ ಕೇಳಬಹುದು.`
    : lang === 'en'
      ? 'Uses only verified ARJIMITRA records. Never enter Aadhaar, PAN, OTP, passwords, or bank numbers.'
      : 'ಕೇವಲ ದೃಢೀಕೃತ ಅರ್ಜಿಮಿತ್ರ ಮಾಹಿತಿ ಮಾತ್ರ. ಆಧಾರ್, ಪ್ಯಾನ್, OTP, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ವಿವರ ನಮೂದಿಸಬೇಡಿ.';

  return {
    id: makeReplyId(),
    matchedTopic: 'greeting',
    title:
      lang === 'en'
        ? 'ARJIMITRA Citizen Information Assistant'
        : 'ಅರ್ಜಿಮಿತ್ರ ನಾಗರಿಕ ಮಾಹಿತಿ ಸಹಾಯಕ',
    body:
      lang === 'en'
        ? 'Ask in English or Kannada about Karnataka citizen services, rejection fixes, scholarships, exams, all 31 districts, or official status portals.'
        : 'ಕರ್ನಾಟಕದ ಸರ್ಕಾರಿ ಸೇವೆಗಳು, ತಿರಸ್ಕಾರ ಪರಿಹಾರ, ವಿದ್ಯಾರ್ಥಿವೇತನ, ಪರೀಕ್ಷೆಗಳು, ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳು ಅಥವಾ ಅಧಿಕೃತ ಸ್ಥಿತಿ ಪೋರ್ಟಲ್‌ಗಳ ಬಗ್ಗೆ ಕನ್ನಡ ಅಥವಾ ಇಂಗ್ಲಿಷ್‌ನಲ್ಲಿ ಕೇಳಿ.',
    bullets:
      lang === 'en'
        ? [
            '9 core services: Income, Caste, Residence, Birth/Death, Ration Card, e-Khata, Bhoomi RTC, Driving Licence & Pensions',
            '6 rejection resolution guides & 9 official status check portals',
            '5 scholarship tracks (SSP, NSP, DOM, Vidyasiri), 7 exam boards & all 31 districts',
          ]
        : [
            '9 ಪ್ರಮುಖ ಸೇವೆಗಳು: ಆದಾಯ, ಜಾತಿ, ವಾಸಸ್ಥಳ, ಜನನ/ಮರಣ, ರೇಷನ್ ಕಾರ್ಡ್, ಇ-ಖಾತಾ, ಭೂಮಿ, ಡಿಎಲ್ ಮತ್ತು ಪಿಂಚಣಿ',
            '6 ತಿರಸ್ಕಾರ ಪರಿಹಾರ ಮಾರ್ಗದರ್ಶಿಗಳು ಮತ್ತು 9 ಅಧಿಕೃತ ಸ್ಥಿತಿ ಪೋರ್ಟಲ್‌ಗಳು',
            '5 ವಿದ್ಯಾರ್ಥಿವೇತನ ಯೋಜನೆಗಳು, 7 ಪರೀಕ್ಷಾ ಮಂಡಳಿಗಳು ಮತ್ತು ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳು',
          ],
    note,
    portalLinks: filterSafePortalLinks([
      { label: 'Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
      { label: 'Nadakacheri', url: 'https://nadakacheri.karnataka.gov.in/' },
    ]),
    navActions: [
      {
        label: lang === 'en' ? 'Browse All Services' : 'ಎಲ್ಲಾ ಸೇವೆಗಳನ್ನು ನೋಡಿ',
        page: 'services',
      },
      {
        label: lang === 'en' ? 'Rejection Help Center' : 'ತಿರಸ್ಕಾರ ಪರಿಹಾರ ಕೇಂದ್ರ',
        page: 'rejections',
      },
    ],
  };
}

export function answerCitizenQuery(
  rawQuery: string,
  lang: Language,
  preferredDistrictId?: string
): AssistantReply {
  const trimmed = rawQuery.trim();

  if (!trimmed) {
    return createAssistantWelcomeReply(lang, preferredDistrictId);
  }

  // Strict PII guard: block Aadhaar, PAN, IFSC, phone numbers, bank accounts, and OTPs
  if (detectSensitiveCitizenPii(trimmed)) {
    return {
      id: makeReplyId(),
      matchedTopic: 'pii-blocked',
      title:
        lang === 'en'
          ? 'Safety Warning: Sensitive Information Blocked'
          : 'ಸುರಕ್ಷತಾ ಎಚ್ಚರಿಕೆ: ವೈಯಕ್ತಿಕ ವಿವರಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲಾಗಿದೆ',
      body:
        lang === 'en'
          ? 'For your safety, do NOT enter Aadhaar numbers, PAN, mobile numbers, bank account/IFSC numbers, passwords, or OTPs here. Enter sensitive details only on official .gov.in websites.'
          : 'ನಿಮ್ಮ ಸುರಕ್ಷತೆಗಾಗಿ ಇಲ್ಲಿ ಆಧಾರ್, ಪ್ಯಾನ್, ಮೊಬೈಲ್ ಸಂಖ್ಯೆ, ಬ್ಯಾಂಕ್/IFSC ವಿವರ, ಪಾಸ್‌ವರ್ಡ್ ಅಥವಾ OTP ನಮೂದಿಸಬೇಡಿ. ಸೂಕ್ಷ್ಮ ವಿವರಗಳನ್ನು ಅಧಿಕೃತ .gov.in ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಬಳಸಿ.',
      bullets:
        lang === 'en'
          ? [
              'Ask general questions without personal numbers (e.g., "Documents required for Income Certificate").',
              'Verify live status only on official Karnataka/Central portals listed below.',
            ]
          : [
              'ವೈಯಕ್ತಿಕ ಸಂಖ್ಯೆಗಳಿಲ್ಲದೆ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆ ಕೇಳಿ (ಉದಾ: "ಆದಾಯ ಪ್ರಮಾಣಪತ್ರಕ್ಕೆ ಬೇಕಾದ ದಾಖಲೆಗಳು").',
              'ನೈಜ ಸ್ಥಿತಿಯನ್ನು ಕೆಳಗಿನ ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳಲ್ಲಿ ಮಾತ್ರ ಪರಿಶೀಲಿಸಿ.',
            ],
      portalLinks: filterSafePortalLinks([
        { label: 'Seva Sindhu Official', url: 'https://sevasindhu.karnataka.gov.in/' },
        { label: 'Nadakacheri Official', url: 'https://nadakacheri.karnataka.gov.in/' },
      ]),
      navActions: [
        {
          label: lang === 'en' ? 'Open Privacy Policy' : 'ಗೌಪ್ಯತಾ ನೀತಿ ನೋಡಿ',
          page: 'privacy',
        },
      ],
    };
  }

  if (isGreetingQuery(trimmed)) {
    return createAssistantWelcomeReply(lang, preferredDistrictId);
  }

  if (isHelplineIntent(trimmed)) {
    return {
      id: makeReplyId(),
      matchedTopic: 'helpline',
      title:
        lang === 'en'
          ? 'Official Karnataka Citizen Helplines'
          : 'ಕರ್ನಾಟಕ ಅಧಿಕೃತ ನಾಗರಿಕ ಸಹಾಯವಾಣಿಗಳು',
      body:
        lang === 'en'
          ? 'Verified toll-free and official citizen grievance support numbers listed in ARJIMITRA:'
          : 'ಅರ್ಜಿಮಿತ್ರದಲ್ಲಿರುವ ಅಧಿಕೃತ ನಾಗರಿಕ ಸಹಾಯವಾಣಿ ಸಂಖ್ಯೆಗಳು:',
      bullets: OFFICIAL_HELPLINES.map(
        (line) => `${t(line.name, lang)}: ${line.number} (${t(line.hours, lang)})`
      ),
      portalLinks: filterSafePortalLinks([
        { label: 'Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
        { label: 'SSP Karnataka', url: 'https://ssp.postmatric.karnataka.gov.in/' },
        { label: 'Ahara Portal', url: 'https://ahara.karnataka.gov.in/' },
      ]),
      navActions: [
        {
          label: lang === 'en' ? 'Open Help Center & FAQs' : 'ಸಹಾಯ ಕೇಂದ್ರ ಮತ್ತು FAQ ತೆರೆಯಿರಿ',
          page: 'help',
        },
      ],
    };
  }

  if (isAllDistrictsOverviewIntent(trimmed)) {
    const counts = {
      Bengaluru: KARNATAKA_DISTRICTS.filter((d) => d.division === 'Bengaluru').length,
      Mysuru: KARNATAKA_DISTRICTS.filter((d) => d.division === 'Mysuru').length,
      Belagavi: KARNATAKA_DISTRICTS.filter((d) => d.division === 'Belagavi').length,
      Kalaburagi: KARNATAKA_DISTRICTS.filter((d) => d.division === 'Kalaburagi').length,
    };
    return {
      id: makeReplyId(),
      matchedTopic: 'district',
      title:
        lang === 'en'
          ? 'All 31 Karnataka Districts Directory'
          : 'ಎಲ್ಲಾ 31 ಕರ್ನಾಟಕ ಜಿಲ್ಲೆಗಳ ಮಾಹಿತಿ',
      body:
        lang === 'en'
          ? 'ARJIMITRA covers all 31 districts of Karnataka (including Vijayanagara) across 4 administrative divisions with taluk notes, civic centers, and official .nic.in links.'
          : 'ಅರ್ಜಿಮಿತ್ರವು 4 ಆಡಳಿತ ವಿಭಾಗಗಳಲ್ಲಿ ಕರ್ನಾಟಕದ ಎಲ್ಲಾ 31 ಜಿಲ್ಲೆಗಳ (ವಿಜಯನಗರ ಸೇರಿ) ತಾಲೂಕು, ಸೇವಾ ಕೇಂದ್ರ ಮತ್ತು ಅಧಿಕೃತ .nic.in ಮಾಹಿತಿಯನ್ನು ಒಳಗೊಂಡಿದೆ.',
      bullets:
        lang === 'en'
          ? [
              `Bengaluru Division: ${counts.Bengaluru} districts`,
              `Mysuru Division: ${counts.Mysuru} districts`,
              `Belagavi Division: ${counts.Belagavi} districts`,
              `Kalaburagi Division: ${counts.Kalaburagi} districts (incl. 371(J) guidance)`,
            ]
          : [
              `ಬೆಂಗಳೂರು ವಿಭಾಗ: ${counts.Bengaluru} ಜಿಲ್ಲೆಗಳು`,
              `ಮೈಸೂರು ವಿಭಾಗ: ${counts.Mysuru} ಜಿಲ್ಲೆಗಳು`,
              `ಬೆಳಗಾವಿ ವಿಭಾಗ: ${counts.Belagavi} ಜಿಲ್ಲೆಗಳು`,
              `ಕಲಬುರಗಿ ವಿಭಾಗ: ${counts.Kalaburagi} ಜಿಲ್ಲೆಗಳು (371(J) ಮಾರ್ಗದರ್ಶನ ಸಹಿತ)`,
            ],
      note:
        lang === 'en'
          ? 'Ask by any district or major taluk name (for example: "Mysuru", "Dakshina Kannada", "Vijayanagara", "Belagavi").'
          : 'ಯಾವುದೇ ಜಿಲ್ಲೆ ಅಥವಾ ತಾಲೂಕು ಹೆಸರನ್ನು ಕೇಳಿ (ಉದಾ: "ಮೈಸೂರು", "ದಕ್ಷಿಣ ಕನ್ನಡ", "ವಿಜಯನಗರ", "ಬೆಳಗಾವಿ").',
      portalLinks: filterSafePortalLinks([
        { label: 'Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
        { label: 'Nadakacheri', url: 'https://nadakacheri.karnataka.gov.in/' },
      ]),
      navActions: [
        {
          label: lang === 'en' ? 'Open 31 Districts Directory' : '31 ಜಿಲ್ಲೆಗಳ ವಿಭಾಗ ತೆರೆಯಿರಿ',
          page: 'districts',
        },
      ],
    };
  }

  const tokens = tokenizeQuery(trimmed);
  const rejectionBonus = isRejectionIntent(trimmed) ? 10 : 0;
  const statusBonus = isStatusIntent(trimmed) ? 10 : 0;

  type Candidate = {
    score: number;
    build: () => AssistantReply;
  };
  const candidates: Candidate[] = [];

  // 1. Rejection Guides
  for (const guide of REJECTION_GUIDES) {
    const baseScore = scoreWeightedMatch(
      trimmed,
      tokens,
      [guide.remarkTitle.en, guide.remarkTitle.kn, guide.departmentContext.en, guide.departmentContext.kn],
      [
        guide.rootCause.en,
        guide.rootCause.kn,
        ...guide.correctionSteps.map((s) => s.en),
        ...guide.correctionSteps.map((s) => s.kn),
      ],
      EXTRA_KEYWORDS[guide.id] ?? []
    );
    const score = baseScore > 0 ? baseScore + rejectionBonus : 0;

    if (score >= 8) {
      candidates.push({
        score,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'rejection',
          title: t(guide.remarkTitle, lang),
          body: `${t(guide.departmentContext, lang)} — ${t(guide.rootCause, lang)}`,
          bullets: [
            ...guide.correctionSteps.slice(0, 3).map((step) => t(step, lang)),
            `${lang === 'en' ? 'Appeal / Escalation' : 'ಮೇಲ್ಮನವಿ'}: ${t(guide.appealChannel, lang)}`,
          ],
          note:
            lang === 'en'
              ? 'Fix the mismatch first before re-applying to avoid repeat rejection.'
              : 'ಮತ್ತೆ ತಿರಸ್ಕಾರವಾಗುವುದನ್ನು ತಪ್ಪಿಸಲು ಮೊದಲು ದೋಷವನ್ನು ಸರಿಪಡಿಸಿ ನಂತರ ಅರ್ಜಿ ಸಲ್ಲಿಸಿ.',
          portalLinks: filterSafePortalLinks([
            { label: guide.officialPortalName, url: guide.officialPortalUrl },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'Open Full Rejection Fix' : 'ಸಂಪೂರ್ಣ ಪರಿಹಾರ ನೋಡಿ',
              page: 'rejections',
              targetId: guide.id,
            },
          ],
        }),
      });
    }
  }

  // 2. Status Portals
  for (const portal of STATUS_PORTALS) {
    const baseScore = scoreWeightedMatch(
      trimmed,
      tokens,
      [portal.serviceName.en, portal.serviceName.kn, portal.portalName],
      [
        portal.requiredIdentifier.en,
        portal.requiredIdentifier.kn,
        portal.instructions.en,
        portal.instructions.kn,
      ],
      EXTRA_KEYWORDS[portal.id.replace('status-', '')] ?? []
    );
    const score = baseScore > 0 ? baseScore + statusBonus : 0;

    if (score >= 9) {
      candidates.push({
        score,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'status',
          title: t(portal.serviceName, lang),
          body: t(portal.instructions, lang),
          bullets: [
            `${lang === 'en' ? 'Required Number / ID' : 'ಅಗತ್ಯ ಸಂಖ್ಯೆ / ID'}: ${t(portal.requiredIdentifier, lang)} (${portal.identifierExample})`,
            `${lang === 'en' ? 'Official Portal' : 'ಅಧಿಕೃತ ಪೋರ್ಟಲ್'}: ${portal.portalName}`,
          ],
          note:
            lang === 'en'
              ? 'ARJIMITRA never checks live status directly—use only the official portal link below.'
              : 'ಅರ್ಜಿಮಿತ್ರ ನೇರವಾಗಿ ಅರ್ಜಿ ಸ್ಥಿತಿಯನ್ನು ತೋರಿಸುವುದಿಲ್ಲ—ಕೆಳಗಿನ ಅಧಿಕೃತ ಪೋರ್ಟಲ್ ಮಾತ್ರ ಬಳಸಿ.',
          portalLinks: filterSafePortalLinks([
            { label: portal.portalName, url: portal.officialStatusUrl },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'All 9 Official Status Portals' : 'ಎಲ್ಲಾ 9 ಸ್ಥಿತಿ ಪೋರ್ಟಲ್‌ಗಳು',
              page: 'status',
            },
          ],
        }),
      });
    }
  }

  // 3. Government Services (9 core services)
  for (const svc of GOVT_SERVICES) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [svc.name.en, svc.name.kn, svc.department.en, svc.department.kn],
      [
        svc.summary.en,
        svc.summary.kn,
        ...svc.documents.map((d) => d.en),
        ...svc.documents.map((d) => d.kn),
        ...svc.commonRejections.map((r) => r.en),
        ...svc.commonRejections.map((r) => r.kn),
      ],
      EXTRA_KEYWORDS[svc.id] ?? []
    );

    if (score >= 8) {
      candidates.push({
        score: score + 2,
        build: () => {
          const links: AssistantPortalLink[] = [
            { label: svc.officialPortalName, url: svc.officialPortalUrl },
          ];
          if (svc.statusCheckUrl && svc.statusCheckLabel) {
            links.push({ label: t(svc.statusCheckLabel, lang), url: svc.statusCheckUrl });
          }

          return {
            id: makeReplyId(),
            matchedTopic: 'service',
            title: t(svc.name, lang),
            body: `${t(svc.department, lang)} — ${t(svc.summary, lang)}`,
            bullets: [
              `${lang === 'en' ? 'Timeline' : 'ಅವಧಿ'}: ${t(svc.timeline, lang)} · ${lang === 'en' ? 'Fee' : 'ಶುಲ್ಕ'}: ${t(svc.feeEstimate, lang)}`,
              `${lang === 'en' ? 'Key documents' : 'ಪ್ರಮುಖ ದಾಖಲೆಗಳು'}: ${svc.documents
                .slice(0, 3)
                .map((d) => t(d, lang))
                .join('; ')}`,
              ...(svc.commonRejections[0]
                ? [
                    `${lang === 'en' ? 'Avoid rejection' : 'ತಿರಸ್ಕಾರ ತಪ್ಪಿಸಲು'}: ${t(
                      svc.commonRejections[0],
                      lang
                    )}`,
                  ]
                : []),
            ],
            portalLinks: filterSafePortalLinks(links),
            navActions: [
              {
                label: lang === 'en' ? 'Open Full Checklist & Steps' : 'ಪೂರ್ಣ ಪಟ್ಟಿ ಮತ್ತು ಹಂತಗಳು',
                page: 'services',
                targetId: svc.id,
              },
            ],
          };
        },
      });
    }
  }

  // 4. Scholarships (5 tracks)
  for (const sch of SCHOLARSHIPS_DATA) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [sch.name.en, sch.name.kn, sch.provider.en, sch.provider.kn],
      [
        sch.amountOrBenefit.en,
        sch.amountOrBenefit.kn,
        ...sch.eligibility.map((e) => e.en),
        ...sch.documents.map((d) => d.en),
        ...sch.rejectionPrevention.map((p) => p.en),
      ],
      EXTRA_KEYWORDS[sch.id] ?? []
    );

    if (score >= 8) {
      candidates.push({
        score: score + 2,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'scholarship',
          title: t(sch.name, lang),
          body: `${t(sch.provider, lang)} — ${t(sch.amountOrBenefit, lang)}`,
          bullets: [
            ...sch.eligibility.slice(0, 2).map((el) => `${lang === 'en' ? 'Eligibility' : 'ಅರ್ಹತೆ'}: ${t(el, lang)}`),
            ...sch.documents.slice(0, 2).map((doc) => `${lang === 'en' ? 'Document' : 'ದಾಖಲೆ'}: ${t(doc, lang)}`),
            ...(sch.rejectionPrevention[0]
              ? [`${lang === 'en' ? 'Key tip' : 'ಮುಖ್ಯ ಸಲಹೆ'}: ${t(sch.rejectionPrevention[0], lang)}`]
              : []),
          ],
          note:
            lang === 'en'
              ? 'Check exact scheme closing dates directly on the official scholarship portal.'
              : 'ನಿಖರ ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಅಧಿಕೃತ ವಿದ್ಯಾರ್ಥಿವೇತನ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
          portalLinks: filterSafePortalLinks([
            { label: sch.officialPortalName, url: sch.officialPortalUrl },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'Open Scholarship Guide' : 'ವಿದ್ಯಾರ್ಥಿವೇತನ ಮಾರ್ಗದರ್ಶಿ',
              page: 'scholarships',
              targetId: sch.id,
            },
          ],
        }),
      });
    }
  }

  // 5. Exams (7 boards)
  for (const ex of EXAMS_DATA) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [ex.name.en, ex.name.kn, ex.conductingBody.en, ex.conductingBody.kn],
      [
        ex.eligibilitySummary.en,
        ex.eligibilitySummary.kn,
        ...ex.keyPitfalls.map((k) => k.en),
        ...ex.documentsRequired.map((d) => d.en),
      ],
      EXTRA_KEYWORDS[ex.id] ?? []
    );

    if (score >= 8) {
      candidates.push({
        score: score + 2,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'exam',
          title: t(ex.name, lang),
          body: `${t(ex.conductingBody, lang)} — ${t(ex.eligibilitySummary, lang)}`,
          bullets: [
            ...ex.documentsRequired
              .slice(0, 2)
              .map((doc) => `${lang === 'en' ? 'Required' : 'ಅಗತ್ಯ ದಾಖಲೆ'}: ${t(doc, lang)}`),
            ...ex.keyPitfalls
              .slice(0, 2)
              .map((pit) => `${lang === 'en' ? 'Avoid mistake' : 'ತಪ್ಪು ತಪ್ಪಿಸಿ'}: ${t(pit, lang)}`),
          ],
          note:
            lang === 'en'
              ? 'Always read the official recruitment notification PDF before paying exam fees.'
              : 'ಪರೀಕ್ಷಾ ಶುಲ್ಕ ಪಾವತಿಸುವ ಮುನ್ನ ಅಧಿಕೃತ ಅಧಿಸೂಚನೆ PDF ಓದಿ.',
          portalLinks: filterSafePortalLinks([
            { label: ex.officialPortalName, url: ex.officialPortalUrl },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'Open Exam Guide' : 'ಪರೀಕ್ಷಾ ಮಾರ್ಗದರ್ಶಿ ನೋಡಿ',
              page: 'exams',
              targetId: ex.id,
            },
          ],
        }),
      });
    }
  }

  // 6. All 31 Districts (with major taluk and spelling alias lookup)
  for (const dist of KARNATAKA_DISTRICTS) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [
        dist.name.en,
        dist.name.kn,
        dist.headquarters.en,
        dist.headquarters.kn,
        ...dist.majorTaluks.map((tk) => tk.en),
        ...dist.majorTaluks.map((tk) => tk.kn),
      ],
      [
        dist.division,
        dist.civicCenters.en,
        dist.civicCenters.kn,
        dist.localNotes.en,
        dist.localNotes.kn,
      ],
      DISTRICT_ALIASES[dist.id] ?? []
    );

    if (score >= 8) {
      candidates.push({
        score: score + 1,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'district',
          title: `${t(dist.name, lang)} (${lang === 'en' ? `${dist.division} Division` : `${dist.division} ವಿಭಾಗ`})`,
          body: t(dist.localNotes, lang),
          bullets: [
            `${lang === 'en' ? 'Headquarters' : 'ಕೇಂದ್ರ ಸ್ಥಾನ'}: ${t(dist.headquarters, lang)} · ${lang === 'en' ? 'Taluks' : 'ತಾಲೂಕುಗಳು'}: ${dist.talukCount}`,
            `${lang === 'en' ? 'Major Taluks' : 'ಪ್ರಮುಖ ತಾಲೂಕುಗಳು'}: ${dist.majorTaluks.map((tk) => t(tk, lang)).join(', ')}`,
            `${lang === 'en' ? 'Facilitation Centers' : 'ಸೇವಾ ಕೇಂದ್ರಗಳು'}: ${t(dist.civicCenters, lang)}`,
          ],
          portalLinks: filterSafePortalLinks([
            { label: dist.officialPortalLabel, url: dist.officialPortalUrl },
            { label: 'Nadakacheri', url: 'https://nadakacheri.karnataka.gov.in/' },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'Open District Details' : 'ಜಿಲ್ಲಾ ವಿವರ ತೆರೆಯಿರಿ',
              page: 'districts',
              targetId: dist.id,
            },
          ],
        }),
      });
    }
  }

  // 7. Notifications
  for (const notif of NOTIFICATIONS_DATA) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [notif.title.en, notif.title.kn, notif.officialSource],
      [notif.summary.en, notif.summary.kn]
    );

    if (score >= 9) {
      candidates.push({
        score,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'notification',
          title: t(notif.title, lang),
          body: t(notif.summary, lang),
          bullets: [t(notif.actionNote, lang)],
          portalLinks: filterSafePortalLinks([
            { label: notif.officialSource, url: notif.officialUrl },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'All Guidance Updates' : 'ಎಲ್ಲಾ ಪ್ರಕಟಣೆಗಳು',
              page: 'notifications',
            },
          ],
        }),
      });
    }
  }

  // 8. FAQs
  for (const faq of HELP_FAQS) {
    const score = scoreWeightedMatch(
      trimmed,
      tokens,
      [faq.question.en, faq.question.kn],
      [faq.answer.en, faq.answer.kn]
    );

    if (score >= 9) {
      candidates.push({
        score,
        build: () => ({
          id: makeReplyId(),
          matchedTopic: 'faq',
          title: t(faq.question, lang),
          body: t(faq.answer, lang),
          bullets: [],
          portalLinks: filterSafePortalLinks([
            { label: 'Seva Sindhu', url: 'https://sevasindhu.karnataka.gov.in/' },
            { label: 'Nadakacheri', url: 'https://nadakacheri.karnataka.gov.in/' },
          ]),
          navActions: [
            {
              label: lang === 'en' ? 'Open Help Center' : 'ಸಹಾಯ ಕೇಂದ್ರ ತೆರೆಯಿರಿ',
              page: 'help',
            },
          ],
        }),
      });
    }
  }

  if (candidates.length > 0) {
    candidates.sort((a, b) => b.score - a.score);
    const best = candidates[0].build();

    // If there is a second strong distinct action/guide, surface one extra quick nav button
    if (candidates.length > 1 && candidates[1].score >= candidates[0].score - 4) {
      const second = candidates[1].build();
      if (second.navActions[0] && second.navActions[0].page !== best.navActions[0]?.page) {
        best.navActions = [...best.navActions, second.navActions[0]].slice(0, 2);
      }
      if (second.portalLinks[0]) {
        best.portalLinks = filterSafePortalLinks([
          ...best.portalLinks,
          second.portalLinks[0],
        ]).slice(0, 3);
      }
    }

    return best;
  }

  // Honest fallback when information is not in ARJIMITRA's verified dataset
  return {
    id: makeReplyId(),
    matchedTopic: 'fallback',
    title:
      lang === 'en'
        ? 'Information Needs Official Confirmation'
        : 'ಈ ಮಾಹಿತಿಗೆ ಅಧಿಕೃತ ದೃಢೀಕರಣ ಅಗತ್ಯವಿದೆ',
    body:
      lang === 'en'
        ? 'ARJIMITRA does not have a verified guide matching that exact query, and we never guess government rules, deadlines, or fees. Please verify directly on an official portal or call 1902.'
        : 'ನಿಮ್ಮ ಪ್ರಶ್ನೆಗೆ ನಿಖರವಾಗಿ ಹೊಂದಿಕೆಯಾಗುವ ದೃಢೀಕೃತ ಮಾಹಿತಿ ಅರ್ಜಿಮಿತ್ರದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. ನಾವು ಸರ್ಕಾರಿ ನಿಯಮಗಳು, ಶುಲ್ಕ ಅಥವಾ ಕೊನೆಯ ದಿನಾಂಕಗಳನ್ನು ಊಹಿಸುವುದಿಲ್ಲ—ದಯವಿಟ್ಟು ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಅಥವಾ 1902 ಸಹಾಯವಾಣಿಯಲ್ಲಿ ಪರಿಶೀಲಿಸಿ.',
    bullets:
      lang === 'en'
        ? [
            'Try searching a specific service (Income, Caste, e-Khata, Ration Card, Bhoomi RTC, Driving Licence).',
            'Or ask by district name (any of the 31 Karnataka districts), SSP/NSP scholarship, or KPSC/KEA/UPSC exam.',
          ]
        : [
            'ನಿರ್ದಿಷ್ಟ ಸೇವೆ (ಆದಾಯ, ಜಾತಿ, ಇ-ಖಾತಾ, ರೇಷನ್ ಕಾರ್ಡ್, ಭೂಮಿ, ಡಿಎಲ್) ಹೆಸರನ್ನು ಕೇಳಿ.',
            'ಅಥವಾ 31 ಜಿಲ್ಲೆಗಳು, SSP/NSP ವಿದ್ಯಾರ್ಥಿವೇತನ ಅಥವಾ KPSC/KEA ಪರೀಕ್ಷೆಯ ಬಗ್ಗೆ ಕೇಳಿ.',
          ],
    portalLinks: filterSafePortalLinks([
      { label: 'Seva Sindhu Official', url: 'https://sevasindhu.karnataka.gov.in/' },
      { label: 'Nadakacheri Official', url: 'https://nadakacheri.karnataka.gov.in/' },
    ]),
    navActions: [
      {
        label: lang === 'en' ? 'Browse Services Directory' : 'ಸೇವೆಗಳ ಪಟ್ಟಿ ನೋಡಿ',
        page: 'services',
      },
      {
        label: lang === 'en' ? 'Help Center & Helplines' : 'ಸಹಾಯ ಕೇಂದ್ರ',
        page: 'help',
      },
    ],
  };
}
