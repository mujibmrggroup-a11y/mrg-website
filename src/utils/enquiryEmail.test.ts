import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildFormSubmitPayload,
  buildMailtoFallbackHref,
  DEFAULT_FORM_ENDPOINT,
} from './enquiryEmail';

const SAMPLE_SUBMISSION = {
  reference: 'MRG-20261229-001',
  submittedAt: '29 Dec 2026',
  name: 'Tariq Al Mansoori',
  company: 'Gulf Build LLC',
  email: 'tariq@gulfbuild.ae',
  phone: '+971 50 123 4567',
  service: 'Roof Waterproofing & GRS',
  sector: 'Commercial',
  message: 'Al Quoz warehouse 3,000 m2',
};

test('DEFAULT_FORM_ENDPOINT routes directly to info@mrggroup.ae over HTTPS', () => {
  assert.equal(DEFAULT_FORM_ENDPOINT, 'https://formsubmit.co/ajax/info@mrggroup.ae');
});

test('buildFormSubmitPayload builds expected FormSubmit fields including honeypot and reply-to', () => {
  const payload = buildFormSubmitPayload(SAMPLE_SUBMISSION, '');
  assert.ok(payload._subject.includes('MRG-20261229-001'));
  assert.equal(payload._replyto, 'tariq@gulfbuild.ae');
  assert.equal(payload._template, 'table');
  assert.equal(payload._honey, '');
  assert.equal(payload['Company / Consultant'], 'Gulf Build LLC');
  assert.equal(payload['Project Scope & Location'], 'Al Quoz warehouse 3,000 m2');
});

test('buildMailtoFallbackHref targets info@mrggroup.ae cleanly', () => {
  const href = buildMailtoFallbackHref('info@mrggroup.ae', SAMPLE_SUBMISSION);
  assert.ok(href.startsWith('mailto:info@mrggroup.ae?'));
  const url = new URL(href);
  assert.ok(url.searchParams.get('subject')?.includes('MRG-20261229-001'));
  assert.ok(url.searchParams.get('body')?.includes('Gulf Build LLC'));
});
