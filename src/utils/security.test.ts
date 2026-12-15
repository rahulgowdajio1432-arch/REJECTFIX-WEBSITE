import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import { EXAMS_DATA } from '../data/exams';
import { NOTIFICATIONS_DATA } from '../data/notifications';
import { REJECTION_GUIDES } from '../data/rejections';
import { SCHOLARSHIPS_DATA } from '../data/scholarships';
import { GOVT_SERVICES } from '../data/services';
import { STATUS_PORTALS } from '../data/statusPortals';
import { UI_TEXT } from '../i18n/translations';
import {
  clearLocalCitizenChecklists,
  detectSensitiveCitizenPii,
  generateCitizenCode,
  isSafeExternalUrl,
  parseChecklistStorage,
} from './security';

describe('isSafeExternalUrl', () => {
  test('accepts strict HTTPS URLs', () => {
    assert.equal(isSafeExternalUrl('https://sevasindhu.karnataka.gov.in/'), true);
    assert.equal(isSafeExternalUrl('  https://nadakacheri.karnataka.gov.in/AJSK/  '), true);
  });

  test('rejects insecure HTTP and dangerous schemes', () => {
    assert.equal(isSafeExternalUrl('http://sevasindhu.karnataka.gov.in/'), false);
    assert.equal(isSafeExternalUrl('javascript:alert(1)'), false);
    assert.equal(isSafeExternalUrl('data:text/html,<script>alert(1)</script>'), false);
    assert.equal(isSafeExternalUrl('vbscript:msgbox(1)'), false);
    assert.equal(isSafeExternalUrl('file:///etc/passwd'), false);
    assert.equal(isSafeExternalUrl(''), false);
    assert.equal(isSafeExternalUrl('not-a-url'), false);
  });
});

describe('parseChecklistStorage', () => {
  test('parses valid numeric-key boolean checklist records', () => {
    assert.deepEqual(parseChecklistStorage('{"0":true,"2":false,"5":true}'), {
      0: true,
      2: false,
      5: true,
    });
  });

  test('falls back safely on corrupted, array, or malicious payloads', () => {
    assert.deepEqual(parseChecklistStorage(null), {});
    assert.deepEqual(parseChecklistStorage(''), {});
    assert.deepEqual(parseChecklistStorage('{broken json'), {});
    assert.deepEqual(parseChecklistStorage('[true,false]'), {});
    assert.deepEqual(
      parseChecklistStorage('{"__proto__":true,"0":"yes","1":true,"9999":true}'),
      { 1: true }
    );
  });
});

describe('detectSensitiveCitizenPii', () => {
  test('blocks Aadhaar, PAN, IFSC, phone numbers, bank accounts, and OTP strings', () => {
    assert.equal(detectSensitiveCitizenPii('My Aadhaar is 1234 5678 9012'), true);
    assert.equal(detectSensitiveCitizenPii('Aadhaar 1234-5678-9012'), true);
    assert.equal(detectSensitiveCitizenPii('PAN ABCDE1234F rejected'), true);
    assert.equal(detectSensitiveCitizenPii('IFSC SBIN0001234 failed'), true);
    assert.equal(detectSensitiveCitizenPii('Call me on 9876543210'), true);
    assert.equal(detectSensitiveCitizenPii('Account 12345678901234'), true);
    assert.equal(detectSensitiveCitizenPii('OTP: 482910 not working'), true);
  });

  test('allows general non-PII guidance questions', () => {
    assert.equal(
      detectSensitiveCitizenPii(
        'What documents are required when BBMP e-Khata draft shows wrong built-up area?'
      ),
      false
    );
    assert.equal(detectSensitiveCitizenPii('Mysuru'), false);
  });
});

describe('clearLocalCitizenChecklists', () => {
  test('clears rejectfix_chk_* entries while keeping language and welcome keys', () => {
    const store = new Map<string, string>([
      ['rejectfix_chk_srv_income', '{"0":true}'],
      ['rejectfix_chk_sch_ssp', '{"1":true}'],
      ['rejectfix_lang', 'kn'],
      ['arjimitra_welcome_seen', '1'],
    ]);

    const prevWindow = globalThis.window;
    Object.defineProperty(globalThis, 'window', {
      configurable: true,
      value: {
        localStorage: {
          get length() {
            return store.size;
          },
          key(index: number) {
            return Array.from(store.keys())[index] ?? null;
          },
          removeItem(key: string) {
            store.delete(key);
          },
        },
      },
    });

    try {
      const removed = clearLocalCitizenChecklists();
      assert.equal(removed, 2);
      assert.equal(store.has('rejectfix_chk_srv_income'), false);
      assert.equal(store.has('rejectfix_chk_sch_ssp'), false);
      assert.equal(store.get('rejectfix_lang'), 'kn');
      assert.equal(store.get('arjimitra_welcome_seen'), '1');
    } finally {
      Object.defineProperty(globalThis, 'window', {
        configurable: true,
        value: prevWindow,
      });
    }
  });
});

describe('generateCitizenCode', () => {
  test('preserves deterministic RFX-KA- format without PII', () => {
    const codeA = generateCitizenCode('firebaseUidTest123');
    const codeB = generateCitizenCode('firebaseUidTest123');
    assert.equal(codeA, codeB);
    assert.match(codeA, /^RFX-KA-[A-Z0-9]{4,10}$/);
  });
});

describe('ARJIMITRA portal data & bilingual integrity', () => {
  test('covers all 31 Karnataka districts with safe HTTPS NIC/official URLs', () => {
    assert.equal(KARNATAKA_DISTRICTS.length, 31);
    const divisions = new Set(KARNATAKA_DISTRICTS.map((d) => d.division));
    assert.equal(divisions.size, 4);
    for (const d of KARNATAKA_DISTRICTS) {
      assert.ok(d.name.en.length > 1);
      assert.ok(d.name.kn.length > 1);
      assert.equal(isSafeExternalUrl(d.officialPortalUrl), true);
    }
  });

  test('validates services, scholarships, exams, rejections, notifications, and status URLs', () => {
    assert.equal(GOVT_SERVICES.length, 9);
    assert.equal(SCHOLARSHIPS_DATA.length, 5);
    assert.equal(EXAMS_DATA.length, 7);
    assert.equal(REJECTION_GUIDES.length, 6);
    assert.equal(STATUS_PORTALS.length, 9);
    assert.ok(NOTIFICATIONS_DATA.length >= 3);

    for (const s of GOVT_SERVICES) {
      assert.equal(isSafeExternalUrl(s.officialPortalUrl), true);
      if (s.statusCheckUrl) assert.equal(isSafeExternalUrl(s.statusCheckUrl), true);
    }
    for (const sc of SCHOLARSHIPS_DATA) {
      assert.equal(isSafeExternalUrl(sc.officialPortalUrl), true);
    }
    for (const ex of EXAMS_DATA) {
      assert.equal(isSafeExternalUrl(ex.officialPortalUrl), true);
    }
    for (const r of REJECTION_GUIDES) {
      assert.equal(isSafeExternalUrl(r.officialPortalUrl), true);
    }
    for (const st of STATUS_PORTALS) {
      assert.equal(isSafeExternalUrl(st.officialStatusUrl), true);
    }
    for (const n of NOTIFICATIONS_DATA) {
      assert.equal(isSafeExternalUrl(n.officialUrl), true);
    }
  });

  test('preserves ARJIMITRA bilingual brand identity', () => {
    assert.equal(UI_TEXT.brand.en, 'ARJIMITRA');
    assert.ok(UI_TEXT.brand.kn.includes('ಅರ್ಜಿಮಿತ್ರ'));
    assert.equal(UI_TEXT.tagline.en, 'Your Application. Your Rights. Your Guidance.');
  });
});
