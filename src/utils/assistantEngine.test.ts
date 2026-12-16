import assert from 'node:assert/strict';
import { describe, test } from 'node:test';
import { KARNATAKA_DISTRICTS } from '../data/districts';
import {
  answerCitizenQuery,
  createAssistantWelcomeReply,
  isApprovedOfficialPortalUrl,
} from './assistantEngine';

describe('isApprovedOfficialPortalUrl', () => {
  test('accepts approved HTTPS official government and exam portals only', () => {
    assert.equal(isApprovedOfficialPortalUrl('https://sevasindhu.karnataka.gov.in/'), true);
    assert.equal(isApprovedOfficialPortalUrl('https://bengaluruurban.nic.in/'), true);
    assert.equal(isApprovedOfficialPortalUrl('https://www.ibps.in/'), true);
  });

  test('rejects insecure HTTP or unapproved third-party URLs', () => {
    assert.equal(isApprovedOfficialPortalUrl('http://sevasindhu.karnataka.gov.in/'), false);
    assert.equal(isApprovedOfficialPortalUrl('https://example.com/fake-portal'), false);
    assert.equal(isApprovedOfficialPortalUrl('javascript:alert(1)'), false);
  });
});

describe('answerCitizenQuery', () => {
  test('blocks sensitive citizen PII such as Aadhaar, PAN, phone, bank, or OTP', () => {
    const enRes = answerCitizenQuery('My Aadhaar is 1234 5678 9012 check status', 'en');
    assert.equal(enRes.matchedTopic, 'pii-blocked');

    const knRes = answerCitizenQuery('ನನ್ನ PAN ABCDE1234F ಪರಿಶೀಲಿಸಿ', 'kn');
    assert.equal(knRes.matchedTopic, 'pii-blocked');
  });

  test('answers verified Karnataka services in English and Kannada', () => {
    const enService = answerCitizenQuery('How to apply for Income Certificate?', 'en');
    assert.equal(enService.matchedTopic, 'service');
    assert.ok(enService.portalLinks.some((l) => l.url.includes('nadakacheri.karnataka.gov.in')));
    assert.ok(enService.navActions.some((a) => a.page === 'services' && a.targetId === 'income-certificate'));

    const knService = answerCitizenQuery('ಇ-ಖಾತಾ ಅರ್ಜಿ ದಾಖಲೆಗಳು ಯಾವುವು?', 'kn');
    assert.equal(knService.matchedTopic, 'service');
    assert.ok(knService.portalLinks.some((l) => l.url.includes('bbmpeaasthi.karnataka.gov.in')));
  });

  test('answers all 31 Karnataka districts including aliases and Kannada names', () => {
    for (const d of KARNATAKA_DISTRICTS) {
      const res = answerCitizenQuery(d.name.en, 'en');
      assert.equal(res.matchedTopic, 'district');
      assert.ok(res.portalLinks.some((l) => l.url === d.officialPortalUrl));
    }

    const aliasRes = answerCitizenQuery('Mysore civic centers', 'en');
    assert.equal(aliasRes.matchedTopic, 'district');
    assert.ok(aliasRes.portalLinks.some((l) => l.url === 'https://mysore.nic.in/'));

    const knDist = answerCitizenQuery('ವಿಜಯನಗರ ಜಿಲ್ಲೆ', 'kn');
    assert.equal(knDist.matchedTopic, 'district');
    assert.ok(knDist.portalLinks.some((l) => l.url === 'https://vijayanagara.nic.in/'));
  });

  test('answers scholarship, exam, status, rejection, and helpline queries accurately', () => {
    const rej = answerCitizenQuery('SSP scholarship payment failed NPCI bank seeding', 'en');
    assert.equal(rej.matchedTopic, 'rejection');
    assert.ok(rej.navActions.some((a) => a.page === 'rejections'));

    const status = answerCitizenQuery('Track Nadakacheri RD number status', 'en');
    assert.equal(status.matchedTopic, 'status');
    assert.ok(status.portalLinks.some((l) => l.url.includes('nadakacheri.karnataka.gov.in')));

    const exam = answerCitizenQuery('KPSC KAS document pitfalls', 'en');
    assert.equal(exam.matchedTopic, 'exam');
    assert.ok(exam.portalLinks.some((l) => l.url.includes('kpsc.kar.nic.in')));

    const helpline = answerCitizenQuery('toll free helpline number 1902', 'en');
    assert.equal(helpline.matchedTopic, 'helpline');
    assert.ok(helpline.bullets.some((b) => b.includes('1902')));
  });

  test('returns honest non-fabricated fallback for unlisted topics', () => {
    const unknown = answerCitizenQuery('Mars rocket launch license fee', 'en');
    assert.equal(unknown.matchedTopic, 'fallback');
    assert.ok(unknown.portalLinks.length > 0);
  });

  test('welcome reply respects optional preferredDistrict without altering state', () => {
    const welcome = createAssistantWelcomeReply('en', 'udupi');
    assert.equal(welcome.matchedTopic, 'greeting');
    assert.ok(welcome.note?.includes('Udupi'));
  });
});
