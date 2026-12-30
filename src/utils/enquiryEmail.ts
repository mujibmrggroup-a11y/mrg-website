import type { EnquirySubmission } from '../data/mrgData';

export interface ServerEnquiryPayload {
  reference?: unknown;
  name?: unknown;
  company?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  sector?: unknown;
  message?: unknown;
  botField?: unknown;
}

export interface ValidatedEnquiry {
  reference: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  service: string;
  sector: string;
  message: string;
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function escapeHtml(input: string): string {
  return input
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== 'string') return '';
  return value.trim().slice(0, maxLen);
}

export function validateServerEnquiry(
  payload: ServerEnquiryPayload | null | undefined
):
  | { ok: true; isBot: true }
  | { ok: true; isBot: false; data: ValidatedEnquiry }
  | { ok: false; error: string } {
  if (!payload || typeof payload !== 'object') {
    return { ok: false, error: 'Invalid request body.' };
  }

  if (cleanString(payload.botField, 200).length > 0) {
    return { ok: true, isBot: true };
  }

  const name = cleanString(payload.name, 120);
  const email = cleanString(payload.email, 160);
  const service = cleanString(payload.service, 140);
  const message = cleanString(payload.message, 4000);
  const company = cleanString(payload.company, 160) || 'Not specified';
  const phone = cleanString(payload.phone, 40) || 'Not provided';
  const sector = cleanString(payload.sector, 80) || 'Commercial';
  const reference = cleanString(payload.reference, 40) || 'MRG-WEB';

  if (name.length < 2) {
    return { ok: false, error: 'Please provide your full name.' };
  }
  if (!EMAIL_RE.test(email)) {
    return { ok: false, error: 'Please provide a valid email address.' };
  }
  if (!service) {
    return { ok: false, error: 'Please select a required system.' };
  }
  if (message.length < 8) {
    return { ok: false, error: 'Please include brief project scope details.' };
  }

  return {
    ok: true,
    isBot: false,
    data: { reference, name, company, email, phone, service, sector, message },
  };
}

export function buildEnquiryEmailContent(data: ValidatedEnquiry): {
  subject: string;
  text: string;
  html: string;
} {
  const subject = `[MRG Enquiry ${data.reference}] ${data.service}`;
  const text = [
    `New Technical Enquiry — ${data.reference}`,
    '',
    `Name: ${data.name}`,
    `Company / Consultant: ${data.company}`,
    `Email: ${data.email}`,
    `Phone: ${data.phone}`,
    `Required System: ${data.service}`,
    `Project Sector: ${data.sector}`,
    '',
    'Project Scope & Location:',
    data.message,
  ].join('\n');

  const html = `
    <div style="font-family: Arial, sans-serif; color: #111E2B; max-width: 600px; margin: 0 auto; border: 1px solid #DCE3DE; border-radius: 12px; overflow: hidden;">
      <div style="height: 4px; background: linear-gradient(90deg, #6E9B24 0%, #4382C7 50%, #C2701A 100%);"></div>
      <div style="padding: 24px;">
        <p style="margin: 0 0 6px; font-size: 12px; color: #4B6E13; font-weight: 600;">MRG GROUP WEBSITE ENQUIRY</p>
        <h2 style="margin: 0 0 18px; font-size: 20px; color: #111E2B;">${escapeHtml(data.service)}</h2>
        <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
          <tr><td style="padding: 6px 0; color: #627688; width: 160px;">Reference</td><td style="padding: 6px 0; font-weight: 600;">${escapeHtml(data.reference)}</td></tr>
          <tr><td style="padding: 6px 0; color: #627688;">Name</td><td style="padding: 6px 0;">${escapeHtml(data.name)}</td></tr>
          <tr><td style="padding: 6px 0; color: #627688;">Company / Consultant</td><td style="padding: 6px 0;">${escapeHtml(data.company)}</td></tr>
          <tr><td style="padding: 6px 0; color: #627688;">Email</td><td style="padding: 6px 0;"><a href="mailto:${escapeHtml(data.email)}" style="color: #285C96;">${escapeHtml(data.email)}</a></td></tr>
          <tr><td style="padding: 6px 0; color: #627688;">Phone</td><td style="padding: 6px 0;">${escapeHtml(data.phone)}</td></tr>
          <tr><td style="padding: 6px 0; color: #627688;">Project Sector</td><td style="padding: 6px 0;">${escapeHtml(data.sector)}</td></tr>
        </table>
        <div style="margin-top: 18px; padding: 14px 16px; background: #F5F7F4; border-radius: 8px;">
          <p style="margin: 0 0 6px; font-size: 12px; font-weight: 600; color: #111E2B;">Project Scope &amp; Location</p>
          <p style="margin: 0; font-size: 14px; line-height: 1.55; white-space: pre-wrap; color: #334657;">${escapeHtml(data.message)}</p>
        </div>
      </div>
    </div>
  `.trim();

  return { subject, text, html };
}

export function buildMailtoFallbackHref(
  recipient: string,
  submission: EnquirySubmission
): string {
  const subject = `[MRG Enquiry ${submission.reference}] ${submission.service}`;
  const body = [
    `Reference: ${submission.reference}`,
    `Name: ${submission.name}`,
    `Company / Consultant: ${submission.company}`,
    `Email: ${submission.email}`,
    `Phone: ${submission.phone}`,
    `Required System: ${submission.service}`,
    `Project Sector: ${submission.sector}`,
    '',
    'Project Scope & Location:',
    submission.message,
  ].join('\n');

  return `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
