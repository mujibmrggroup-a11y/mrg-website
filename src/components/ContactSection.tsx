import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy } from 'lucide-react';
import {
  COMPANY_INFO,
  SECTORS,
  SERVICES,
  type EnquirySubmission,
} from '../data/mrgData';
import {
  createEnquiryReference,
  validateEnquiryForm,
  type EnquiryFormValues,
} from '../utils/mrgFilters';
import {
  buildFormSubmitPayload,
  buildMailtoFallbackHref,
  DEFAULT_FORM_ENDPOINT,
} from '../utils/enquiryEmail';
import { useReveal } from '../hooks/useReveal';
import { TiltCard } from './TiltCard';

interface ContactSectionProps {
  selectedService: string;
}

const STORAGE_KEY = 'mrg_group_enquiries_v1';

const EMPTY_FORM: EnquiryFormValues = {
  name: '',
  company: '',
  email: '',
  phone: '',
  service: SERVICES[0].name,
  sector: SECTORS[0],
  message: '',
};

function loadSavedEnquiries(): EnquirySubmission[] {
  if (typeof window === 'undefined' || typeof localStorage === 'undefined') {
    return [];
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function ContactSection({ selectedService }: ContactSectionProps) {
  const [values, setValues] = useState<EnquiryFormValues>({
    ...EMPTY_FORM,
    service: selectedService || SERVICES[0].name,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof EnquiryFormValues, string>>>({});
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [savedEnquiries, setSavedEnquiries] = useState<EnquirySubmission[]>(loadSavedEnquiries);
  const [latestReceipt, setLatestReceipt] = useState<EnquirySubmission | null>(null);
  const [botField, setBotField] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<{ message: string; mailtoHref: string } | null>(null);
  const reveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (selectedService) {
      setValues((prev) => ({ ...prev, service: selectedService }));
      setLatestReceipt(null);
    }
  }, [selectedService]);

  const handleCopy = async (label: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 1800);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isSubmitting) return;

    const result = validateEnquiryForm(values);
    if (!result.valid) {
      setErrors(result.errors);
      return;
    }

    setErrors({});
    setSubmitError(null);

    const submission: EnquirySubmission = {
      reference: createEnquiryReference(new Date(), savedEnquiries.length + 1),
      submittedAt: new Date().toLocaleDateString('en-GB', {
        day: '2-digit',
        month: 'short',
        year: 'numeric',
      }),
      name: values.name.trim(),
      company: values.company.trim() || 'Not specified',
      email: values.email.trim(),
      phone: values.phone.trim() || 'Not provided',
      service: values.service,
      sector: values.sector,
      message: values.message.trim(),
    };

    setIsSubmitting(true);
    try {
      const endpoint =
        (import.meta.env.VITE_FORM_ENDPOINT as string | undefined)?.trim() ||
        DEFAULT_FORM_ENDPOINT;

      const response = await fetch(endpoint, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(buildFormSubmitPayload(submission, botField)),
      });

      const contentType = response.headers.get('content-type') || '';
      const resultBody = contentType.includes('application/json')
        ? ((await response.json()) as { success?: string | boolean; message?: string })
        : null;

      if (
        !response.ok ||
        resultBody?.success === false ||
        resultBody?.success === 'false'
      ) {
        throw new Error(resultBody?.message || `HTTP ${response.status}`);
      }

      const updated = [submission, ...savedEnquiries].slice(0, 5);
      setSavedEnquiries(updated);
      setLatestReceipt(submission);
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      } catch {
        // Ignore storage quota errors
      }

      setBotField('');
      setValues({
        ...EMPTY_FORM,
        service: values.service,
      });
    } catch {
      setSubmitError({
        message:
          'We could not submit your enquiry online right now. Please send it directly to info@mrggroup.ae using the button below.',
        mailtoHref: buildMailtoFallbackHref(COMPANY_INFO.email, submission),
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-16 bg-gradient-to-b from-white via-[#F6F8F5] to-[#EDF3F6] py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base ${
          reveal.visible ? 'reveal-visible' : 'reveal-hidden'
        } mx-auto max-w-7xl px-5 sm:px-6 lg:px-10`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left column: Organized HQ & contact cards */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
              Direct Engineering Desk
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.35rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#132230]">
              Request a BOQ estimate or site inspection
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#4A5E70]">
              Send tender drawings, waterproofing schedules, or repair details to our
              Al Quoz 3 engineering office. We prepare technical submittals and quotations
              for contractors, consultants, and building owners across the UAE.
            </p>

            <div className="mt-8 space-y-3.5">
              <TiltCard
                maxTilt={1.8}
                className="rounded-xl border border-[#DCE3DE] bg-gradient-to-br from-white to-[#F3F8EB] p-5 shadow-arch-sm"
              >
                <div className="relative z-20">
                  <p className="text-xs font-semibold text-[#4B6E13]">Headquarters</p>
                  <p className="mt-1 text-sm font-medium text-[#132230]">
                    {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressCompound}, 13C Street, {COMPANY_INFO.addressLine2}
                    <br />
                    {COMPANY_INFO.poBox}
                  </p>
                </div>
              </TiltCard>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE3DE] bg-white p-4 shadow-arch-sm transition-transform duration-150 hover:-translate-y-0.5">
                  <div>
                    <p className="text-xs font-medium text-[#627688]">Office Telephone</p>
                    <a
                      href={COMPANY_INFO.phoneHref}
                      className="mt-0.5 block font-mono text-sm font-medium text-[#132230] hover:text-[#285C96] tabular-nums"
                    >
                      {COMPANY_INFO.phone}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy office telephone number"
                    onClick={() => handleCopy('phone', COMPANY_INFO.phone)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCE3DE] bg-[#F5F7F4] text-[#4A5E70] transition-colors hover:border-[#6E9B24] hover:bg-white hover:text-[#4B6E13] cursor-pointer"
                  >
                    {copiedField === 'phone' ? <Check className="h-4 w-4 text-[#4B6E13]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>

                <div className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE3DE] bg-white p-4 shadow-arch-sm transition-transform duration-150 hover:-translate-y-0.5">
                  <div>
                    <p className="text-xs font-medium text-[#627688]">Project Desk Mobile</p>
                    <a
                      href={COMPANY_INFO.mobileHref}
                      className="mt-0.5 block font-mono text-sm font-medium text-[#132230] hover:text-[#285C96] tabular-nums"
                    >
                      {COMPANY_INFO.mobile}
                    </a>
                  </div>
                  <button
                    type="button"
                    aria-label="Copy mobile number"
                    onClick={() => handleCopy('mobile', COMPANY_INFO.mobile)}
                    className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCE3DE] bg-[#F5F7F4] text-[#4A5E70] transition-colors hover:border-[#4382C7] hover:bg-white hover:text-[#285C96] cursor-pointer"
                  >
                    {copiedField === 'mobile' ? <Check className="h-4 w-4 text-[#285C96]" /> : <Copy className="h-4 w-4" />}
                  </button>
                </div>
              </div>

              <div className="flex items-center justify-between gap-4 rounded-xl border border-[#DCE3DE] bg-white p-4 shadow-arch-sm transition-transform duration-150 hover:-translate-y-0.5">
                <div className="min-w-0">
                  <p className="text-xs font-medium text-[#627688]">Tenders &amp; Email</p>
                  <a
                    href={COMPANY_INFO.emailHref}
                    className="mt-0.5 block truncate text-sm font-medium text-[#132230] hover:text-[#9B540E]"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
                <button
                  type="button"
                  aria-label="Copy email address"
                  onClick={() => handleCopy('email', COMPANY_INFO.email)}
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#DCE3DE] bg-[#F5F7F4] text-[#4A5E70] transition-colors hover:border-[#C2701A] hover:bg-white hover:text-[#9B540E] cursor-pointer"
                >
                  {copiedField === 'email' ? <Check className="h-4 w-4 text-[#9B540E]" /> : <Copy className="h-4 w-4" />}
                </button>
              </div>

              <div className="rounded-xl border border-[#DCE3DE] bg-white/95 p-4 text-xs text-[#4A5E70] shadow-arch-sm">
                <p className="font-semibold text-[#132230]">Office Hours</p>
                <p className="mt-1">{COMPANY_INFO.hoursWeekday}</p>
                <p className="mt-0.5">{COMPANY_INFO.hoursSaturday}</p>
                <p className="mt-2 font-mono text-[#627688] tabular-nums">
                  Fax: {COMPANY_INFO.fax}
                </p>
              </div>
            </div>
          </div>

          {/* Right column: Elevated Rounded Enquiry Form */}
          <div className="lg:col-span-7">
            <div className="overflow-hidden rounded-2xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F7FAF7] shadow-arch-lg">
              <div aria-hidden="true" className="h-1.5 w-full bg-mrg-tricolor" />
              <div className="p-6 sm:p-8 lg:p-10">
                {latestReceipt && (
                  <div
                    role="status"
                    aria-live="polite"
                    className="mb-7 rounded-xl border border-[#84B22E]/40 bg-gradient-to-r from-[#F3F8EB] to-white p-5 shadow-arch-sm"
                  >
                    <p className="font-mono text-xs font-semibold text-[#4B6E13] tabular-nums">
                      Enquiry logged · Ref {latestReceipt.reference}
                    </p>
                    <h3 className="mt-1 font-display text-base font-bold text-[#132230]">
                      Thank you, {latestReceipt.name}.
                    </h3>
                    <p className="mt-1 text-sm text-[#4A5E70]">
                      Your request for <span className="font-medium text-[#132230]">{latestReceipt.service}</span> has been submitted to our engineering desk. For urgent tenders with drawings, email{' '}
                      <a href={COMPANY_INFO.emailHref} className="text-[#285C96] underline">
                        {COMPANY_INFO.email}
                      </a>.
                    </p>
                  </div>
                )}

                {submitError && (
                  <div
                    role="alert"
                    className="mb-7 rounded-xl border border-red-200 bg-red-50/90 p-5 text-sm text-red-900 shadow-arch-sm"
                  >
                    <p className="font-semibold">Submission did not go through</p>
                    <p className="mt-1 text-red-800">{submitError.message}</p>
                    <a
                      href={submitError.mailtoHref}
                      className="mt-3 inline-flex min-h-[40px] items-center justify-center rounded-full bg-[#111E2B] px-5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#22394E]"
                    >
                      Open in Email Client ({COMPANY_INFO.email})
                    </a>
                  </div>
                )}

                <form
                  onSubmit={handleSubmit}
                  noValidate
                  className="space-y-5"
                >
                  <p className="hidden" aria-hidden="true">
                    <label>
                      Don’t fill this out if you’re human:
                      <input
                        name="botField"
                        tabIndex={-1}
                        autoComplete="off"
                        value={botField}
                        onChange={(e) => setBotField(e.target.value)}
                      />
                    </label>
                  </p>
                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-name" className="block text-xs font-semibold text-[#132230]">
                        Full Name <span className="text-[#4B6E13]">*</span>
                      </label>
                      <input
                        id="enquiry-name"
                        name="name"
                        type="text"
                        required
                        value={values.name}
                        onChange={(e) => setValues((prev) => ({ ...prev, name: e.target.value }))}
                        aria-invalid={Boolean(errors.name)}
                        placeholder="e.g. Tariq Al Mansoori"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#94A39B] focus:border-[#4382C7] focus:outline-none"
                      />
                      {errors.name && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-company" className="block text-xs font-semibold text-[#132230]">
                        Company / Consultant
                      </label>
                      <input
                        id="enquiry-company"
                        name="company"
                        type="text"
                        value={values.company}
                        onChange={(e) => setValues((prev) => ({ ...prev, company: e.target.value }))}
                        placeholder="Contracting or consulting firm"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#94A39B] focus:border-[#4382C7] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-email" className="block text-xs font-semibold text-[#132230]">
                        Business Email <span className="text-[#4B6E13]">*</span>
                      </label>
                      <input
                        id="enquiry-email"
                        name="email"
                        type="email"
                        required
                        value={values.email}
                        onChange={(e) => setValues((prev) => ({ ...prev, email: e.target.value }))}
                        aria-invalid={Boolean(errors.email)}
                        placeholder="name@company.ae"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#94A39B] focus:border-[#4382C7] focus:outline-none"
                      />
                      {errors.email && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-phone" className="block text-xs font-semibold text-[#132230]">
                        Phone Number
                      </label>
                      <input
                        id="enquiry-phone"
                        name="phone"
                        type="tel"
                        value={values.phone}
                        onChange={(e) => setValues((prev) => ({ ...prev, phone: e.target.value }))}
                        aria-invalid={Boolean(errors.phone)}
                        placeholder="+971 50 000 0000"
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#94A39B] focus:border-[#4382C7] focus:outline-none"
                      />
                      {errors.phone && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label htmlFor="enquiry-service" className="block text-xs font-semibold text-[#132230]">
                        Required System <span className="text-[#4B6E13]">*</span>
                      </label>
                      <select
                        id="enquiry-service"
                        name="service"
                        value={values.service}
                        onChange={(e) => setValues((prev) => ({ ...prev, service: e.target.value }))}
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm focus:border-[#4382C7] focus:outline-none"
                      >
                        {SERVICES.map((service) => (
                          <option key={service.id} value={service.name}>
                            {service.name}
                          </option>
                        ))}
                      </select>
                      {errors.service && (
                        <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                          {errors.service}
                        </p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="enquiry-sector" className="block text-xs font-semibold text-[#132230]">
                        Project Sector
                      </label>
                      <select
                        id="enquiry-sector"
                        name="sector"
                        value={values.sector}
                        onChange={(e) => setValues((prev) => ({ ...prev, sector: e.target.value }))}
                        className="mt-1.5 min-h-[46px] w-full rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm focus:border-[#4382C7] focus:outline-none"
                      >
                        {SECTORS.map((sector) => (
                          <option key={sector} value={sector}>
                            {sector}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label htmlFor="enquiry-message" className="block text-xs font-semibold text-[#132230]">
                      Project Scope &amp; Location <span className="text-[#4B6E13]">*</span>
                    </label>
                    <textarea
                      id="enquiry-message"
                      name="message"
                      rows={4}
                      required
                      value={values.message}
                      onChange={(e) => setValues((prev) => ({ ...prev, message: e.target.value }))}
                      aria-invalid={Boolean(errors.message)}
                      placeholder="Include Emirate/plot area, approximate surface area (m²), and expected start date."
                      className="mt-1.5 w-full resize-y rounded-lg border border-[#CBD6CE] bg-white px-3.5 py-2.5 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#94A39B] focus:border-[#4382C7] focus:outline-none"
                    />
                    {errors.message && (
                      <p role="alert" className="mt-1 text-xs font-medium text-red-700">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                    <p className="text-xs text-[#627688]">
                      Fields marked with * are required.
                    </p>
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="min-h-[48px] w-full rounded-full bg-[#111E2B] px-7 py-3 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#22394E] hover:-translate-y-0.5 hover:shadow-arch active:translate-y-0 disabled:opacity-60 disabled:pointer-events-none sm:w-auto whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {isSubmitting ? 'Sending Enquiry…' : 'Submit Technical Enquiry'}
                    </button>
                  </div>
                </form>

                {savedEnquiries.length > 0 && (
                  <div className="mt-8 border-t border-[#DCE3DE] pt-6">
                    <h3 className="text-xs font-semibold text-[#4A5E70]">
                      Recent Enquiries Saved on This Device
                    </h3>
                    <ul className="mt-3 space-y-2 text-xs">
                      {savedEnquiries.map((entry) => (
                        <li
                          key={entry.reference}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-[#E6ECE7] bg-white px-4 py-3 shadow-arch-sm"
                        >
                          <div className="text-[#132230]">
                            <span className="font-mono font-semibold text-[#285C96] tabular-nums">
                              {entry.reference}
                            </span>
                            <span aria-hidden="true" className="mx-2 text-[#CBD6CE]">·</span>
                            <span className="font-medium">{entry.service}</span>
                          </div>
                          <span className="text-[#627688] tabular-nums">{entry.submittedAt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
