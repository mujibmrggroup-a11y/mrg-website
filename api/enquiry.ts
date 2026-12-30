import {
  buildEnquiryEmailContent,
  validateServerEnquiry,
} from '../src/utils/enquiryEmail';

interface VercelApiRequest {
  method?: string;
  body?: unknown;
}

interface VercelApiResponse {
  status: (code: number) => VercelApiResponse;
  json: (payload: Record<string, unknown>) => void;
}

export default async function handler(
  req: VercelApiRequest,
  res: VercelApiResponse
) {
  if (req.method !== 'POST') {
    res.status(405).json({ ok: false, error: 'Method not allowed.' });
    return;
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
      return;
    }
  }

  const parsed = validateServerEnquiry(
    body as Record<string, unknown> | null | undefined
  );
  if (!parsed.ok) {
    res.status(400).json({ ok: false, error: parsed.error });
    return;
  }

  if (parsed.isBot) {
    res.status(200).json({ ok: true });
    return;
  }

  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    res.status(503).json({
      ok: false,
      error: 'Email service is not configured yet. Set RESEND_API_KEY in Vercel.',
    });
    return;
  }

  const toEmail = process.env.ENQUIRY_TO_EMAIL?.trim() || 'info@mrggroup.ae';
  const fromEmail =
    process.env.ENQUIRY_FROM_EMAIL?.trim() ||
    'MRG Group Website <onboarding@resend.dev>';

  const { subject, text, html } = buildEnquiryEmailContent(parsed.data);

  try {
    const resendRes = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: fromEmail,
        to: [toEmail],
        reply_to: parsed.data.email,
        subject,
        text,
        html,
      }),
    });

    if (!resendRes.ok) {
      const detail = await resendRes.text();
      console.error('Resend API error:', resendRes.status, detail);
      res.status(502).json({
        ok: false,
        error: 'Unable to deliver email at the moment. Please try again shortly.',
      });
      return;
    }

    res.status(200).json({ ok: true, reference: parsed.data.reference });
  } catch (err) {
    console.error('Enquiry send failure:', err);
    res.status(502).json({
      ok: false,
      error: 'Network error while sending enquiry. Please email info@mrggroup.ae directly.',
    });
  }
}
