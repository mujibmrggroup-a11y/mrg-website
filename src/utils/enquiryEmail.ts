import type { EnquirySubmission } from '../data/mrgData';

export const DEFAULT_FORM_ENDPOINT = 'https://formsubmit.co/ajax/info@mrggroup.ae';

export function buildFormSubmitPayload(
  submission: EnquirySubmission,
  honeypot: string
): Record<string, string> {
  return {
    _subject: `[MRG Enquiry ${submission.reference}] ${submission.service}`,
    _replyto: submission.email,
    _template: 'table',
    _captcha: 'false',
    _honey: honeypot,
    Reference: submission.reference,
    Name: submission.name,
    'Company / Consultant': submission.company,
    Email: submission.email,
    Phone: submission.phone,
    'Required System': submission.service,
    'Project Sector': submission.sector,
    'Project Scope & Location': submission.message,
  };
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
