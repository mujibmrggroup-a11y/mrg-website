import test from 'node:test';
import assert from 'node:assert/strict';
import {
  buildEnquiryEmailContent,
  buildMailtoFallbackHref,
  escapeHtml,
  validateServerEnquiry,
} from './enquiryEmail';

test('escapeHtml neutralizes HTML injection characters', () => {
  const escaped = escapeHtml(`<script>alert("x&y")</script>'`);
  assert.equal(
    escaped,
    '&lt;script&gt;alert(&quot;x&amp;y&quot;)&lt;/script&gt;&#39;'
  );
});

test('validateServerEnquiry handles honeypot bots, invalid inputs, and valid submissions', () => {
  const bot = validateServerEnquiry({ botField: 'http://spam.example' });
  assert.deepEqual(bot, { ok: true, isBot: true });

  const invalid = validateServerEnquiry({
    name: 'A',
    email: 'bad-email',
    service: '',
    message: 'hi',
  });
  assert.equal(invalid.ok, false);

  const valid = validateServerEnquiry({
    reference: 'MRG-20261229-001',
    name: 'Tariq Al Mansoori',
    company: 'Gulf Build LLC',
    email: 'tariq@gulfbuild.ae',
    phone: '+971 50 123 4567',
    service: 'Roof Waterproofing & GRS',
    sector: 'Commercial',
    message: 'Requesting BOQ quote for 4,200 m2 GRS roofing in Al Quoz.',
  });
  assert.equal(valid.ok, true);
  if (valid.ok && !valid.isBot) {
    assert.equal(valid.data.company, 'Gulf Build LLC');
    assert.equal(valid.data.email, 'tariq@gulfbuild.ae');
  }
});

test('buildEnquiryEmailContent produces escaped HTML and plain text email content', () => {
  const content = buildEnquiryEmailContent({
    reference: 'MRG-20261229-002',
    name: 'Tariq <script>',
    company: 'Gulf Build & Co',
    email: 'tariq@gulfbuild.ae',
    phone: '+971 50 123 4567',
    service: 'Substructure Waterproofing',
    sector: 'Commercial',
    message: 'Raft tanking 1,500 m2',
  });

  assert.ok(content.subject.includes('MRG-20261229-002'));
  assert.ok(content.text.includes('Raft tanking 1,500 m2'));
  assert.ok(!content.html.includes('<script>'));
  assert.ok(content.html.includes('&lt;script&gt;'));
  assert.ok(content.html.includes('Gulf Build &amp; Co'));
});

test('buildMailtoFallbackHref targets info@mrggroup.ae cleanly', () => {
  const href = buildMailtoFallbackHref('info@mrggroup.ae', {
    reference: 'MRG-20261229-003',
    submittedAt: '29 Dec 2026',
    name: 'Tariq Al Mansoori',
    company: 'Gulf Build LLC',
    email: 'tariq@gulfbuild.ae',
    phone: '+971 50 123 4567',
    service: 'Roof Waterproofing & GRS',
    sector: 'Commercial',
    message: 'Al Quoz warehouse 3,000 m2',
  });

  assert.ok(href.startsWith('mailto:info@mrggroup.ae?'));
  const url = new URL(href);
  assert.ok(url.searchParams.get('subject')?.includes('MRG-20261229-003'));
  assert.ok(url.searchParams.get('body')?.includes('Gulf Build LLC'));
});
