'use client';

import { useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  Loader2,
  Mail,
  MessageCircle,
} from 'lucide-react';
import {
  BUDGET_OPTIONS,
  getWhatsAppUrl,
  SERVICES,
  STUDIO_CONTACT,
} from '@/lib/data';

interface ContactSectionProps {
  initialService?: string;
  initialBrief?: string;
}

interface FormState {
  full_name: string;
  email: string;
  phone: string;
  company_name: string;
  service_required: string;
  project_budget: string;
  project_details: string;
  honeypot: string;
}

export default function ContactSection({
  initialService = '',
  initialBrief = '',
}: ContactSectionProps) {
  const [form, setForm] = useState<FormState>({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service_required: initialService || SERVICES[0].title,
    project_budget: BUDGET_OPTIONS[1],
    project_details: initialBrief || '',
    honeypot: '',
  });

  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [feedbackMessage, setFeedbackMessage] = useState('');
  const [referenceId, setReferenceId] = useState('');

  const validateClient = (): Record<string, string> => {
    const errors: Record<string, string> = {};
    if (form.full_name.trim().length < 2) {
      errors.full_name = 'Please enter your full name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errors.email = 'Please enter a valid business email address.';
    }
    if (!/^[+\d\s().-]{7,30}$/.test(form.phone.trim())) {
      errors.phone = 'Please enter a valid phone or WhatsApp number.';
    }
    if (form.company_name.trim().length < 1) {
      errors.company_name = 'Please enter your company or brand name.';
    }
    if (form.project_details.trim().length < 10) {
      errors.project_details = 'Please share a brief overview (at least 10 characters).';
    }
    return errors;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'submitting') return;

    const errors = validateClient();
    setFieldErrors(errors);
    if (Object.keys(errors).length > 0) {
      setStatus('error');
      setFeedbackMessage('Please check the highlighted fields before submitting.');
      return;
    }

    setStatus('submitting');
    setFeedbackMessage('');

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await response.json();

      if (!response.ok || !data.ok) {
        if (data.fieldErrors) {
          setFieldErrors(data.fieldErrors);
        }
        setStatus('error');
        setFeedbackMessage(
          data.error || 'Submission failed. Your details have been preserved—please try again.'
        );
        return;
      }

      setStatus('success');
      setReferenceId(data.referenceId || '');
      setFeedbackMessage(data.message);
      setFieldErrors({});
      setForm({
        full_name: '',
        email: '',
        phone: '',
        company_name: '',
        service_required: SERVICES[0].title,
        project_budget: BUDGET_OPTIONS[1],
        project_details: '',
        honeypot: '',
      });
    } catch {
      setStatus('error');
      setFeedbackMessage(
        'Network error while sending your enquiry. Your details are preserved—please retry or chat with us on WhatsApp.'
      );
    }
  };

  const whatsappLink = getWhatsAppUrl();

  const emailSubject = encodeURIComponent(
    `Project Enquiry — ${form.service_required || 'Falcon Media Agency'}`
  );
  const emailBody = encodeURIComponent(
    `Name: ${form.full_name || '[Your Name]'}\nCompany: ${
      form.company_name || '[Your Company]'
    }\nService: ${form.service_required}\nBudget: ${form.project_budget}\n\nProject Details:\n${
      form.project_details || '[Brief overview]'
    }`
  );

  return (
    <section id="contact" className="bg-[#060608] py-16 sm:py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Copy & Direct Channels */}
          <div className="lg:col-span-5">
            <p className="text-xs font-medium tracking-[0.18em] text-blue-400 uppercase">
              Start a Project
            </p>
            <h2 className="font-display mt-3 text-[clamp(1.85rem,3.5vw,3rem)] font-bold tracking-tight text-white text-balance">
              LET&apos;S BUILD SOMETHING POWERFUL.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300 sm:text-base">
              Have a vision? Let&apos;s turn it into something extraordinary.
            </p>

            {/* Direct WhatsApp & Email Enquiry Cards */}
            <div className="mt-8 space-y-4 sm:mt-10">
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex min-h-[68px] items-center justify-between gap-4 rounded-xl border border-[#25D366]/35 bg-[#0a120d] p-4 transition-colors active:bg-[#101c15] hover:border-[#25D366] sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[#25D366]/30 bg-[#060608] text-[#25D366]">
                    <MessageCircle className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">
                      Chat on WhatsApp · Instant Enquiry
                    </p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">
                      {STUDIO_CONTACT.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight
                  className="h-4 w-4 shrink-0 text-[#25D366] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>

              <a
                href={`mailto:${STUDIO_CONTACT.email}?subject=${emailSubject}&body=${emailBody}`}
                className="flex min-h-[68px] items-center justify-between gap-4 rounded-xl border border-white/10 bg-[#0d0d12] p-4 transition-colors active:bg-[#12121a] hover:border-blue-500/60 sm:p-5"
              >
                <div className="flex min-w-0 items-center gap-3.5 sm:gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-white/10 bg-[#060608] text-blue-400">
                    <Mail className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-zinc-400">Direct Email Enquiry</p>
                    <p className="mt-0.5 truncate text-sm font-semibold text-white">
                      {STUDIO_CONTACT.email}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400" aria-hidden="true" />
              </a>

              <div className="rounded-xl border border-white/[0.08] bg-[#0a0a0e] p-4 text-xs leading-relaxed text-zinc-400 sm:p-5">
                <p className="font-semibold text-zinc-200">Response Standard</p>
                <p className="mt-1">
                  Every project enquiry is synced securely and reviewed by a senior
                  strategist {STUDIO_CONTACT.responseSla.toLowerCase()}.
                </p>
              </div>
            </div>
          </div>

          {/* Right Lead Capture Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-xl border border-white/10 bg-[#0d0d12] p-5 sm:p-8 lg:p-10"
            >
              {/* Hidden Honeypot Anti-Spam Field */}
              <div aria-hidden="true" className="sr-only">
                <label htmlFor="company_website_hp">Leave this field blank</label>
                <input
                  id="company_website_hp"
                  name="honeypot"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.honeypot}
                  onChange={(e) => setForm({ ...form, honeypot: e.target.value })}
                />
              </div>

              {status === 'success' && (
                <div
                  role="status"
                  className="mb-6 flex items-start gap-3 rounded-lg border border-emerald-500/40 bg-emerald-950/30 p-4 text-sm text-emerald-200"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">
                      Enquiry Received {referenceId ? `(${referenceId})` : ''}
                    </p>
                    <p className="mt-1 text-emerald-200/90">{feedbackMessage}</p>
                  </div>
                </div>
              )}

              {status === 'error' && feedbackMessage && (
                <div
                  role="alert"
                  className="mb-6 flex items-start gap-3 rounded-lg border border-red-500/40 bg-red-950/30 p-4 text-sm text-red-200"
                >
                  <AlertCircle
                    className="mt-0.5 h-5 w-5 shrink-0 text-red-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="font-semibold text-white">Submission Issue</p>
                    <p className="mt-1 text-red-200/90">{feedbackMessage}</p>
                  </div>
                </div>
              )}

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="full_name"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Full Name *
                  </label>
                  <input
                    id="full_name"
                    name="full_name"
                    type="text"
                    autoComplete="name"
                    required
                    value={form.full_name}
                    onChange={(e) => setForm({ ...form, full_name: e.target.value })}
                    placeholder="Alex Mercer"
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none sm:text-sm"
                  />
                  {fieldErrors.full_name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.full_name}</p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Business Email *
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    inputMode="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    placeholder="alex@company.com"
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none sm:text-sm"
                  />
                  {fieldErrors.email && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.email}</p>
                  )}
                </div>

                {/* Phone */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Phone / WhatsApp *
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    inputMode="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="+91 70420 96788"
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none sm:text-sm"
                  />
                  {fieldErrors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.phone}</p>
                  )}
                </div>

                {/* Company Name */}
                <div>
                  <label
                    htmlFor="company_name"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Company Name *
                  </label>
                  <input
                    id="company_name"
                    name="company_name"
                    type="text"
                    autoComplete="organization"
                    required
                    value={form.company_name}
                    onChange={(e) => setForm({ ...form, company_name: e.target.value })}
                    placeholder="Company or Brand"
                    className="mt-2 min-h-[46px] w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none sm:text-sm"
                  />
                  {fieldErrors.company_name && (
                    <p className="mt-1.5 text-xs text-red-400">{fieldErrors.company_name}</p>
                  )}
                </div>

                {/* Service Required */}
                <div>
                  <label
                    htmlFor="service_required"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Service Required *
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="service_required"
                      name="service_required"
                      value={form.service_required}
                      onChange={(e) =>
                        setForm({ ...form, service_required: e.target.value })
                      }
                      className="min-h-[46px] w-full appearance-none rounded-lg border border-white/10 bg-[#060608] py-3 pr-10 pl-4 text-base text-white focus:border-blue-500 focus:outline-none sm:text-sm"
                    >
                      {SERVICES.map((s) => (
                        <option key={s.id} value={s.title} className="bg-[#0e0e12] text-white">
                          {s.title}
                        </option>
                      ))}
                      <option
                        value="Full-Service Growth Retainer"
                        className="bg-[#0e0e12] text-white"
                      >
                        Full-Service Growth Retainer
                      </option>
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>

                {/* Project Budget */}
                <div>
                  <label
                    htmlFor="project_budget"
                    className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                  >
                    Project Budget *
                  </label>
                  <div className="relative mt-2">
                    <select
                      id="project_budget"
                      name="project_budget"
                      value={form.project_budget}
                      onChange={(e) => setForm({ ...form, project_budget: e.target.value })}
                      className="min-h-[46px] w-full appearance-none rounded-lg border border-white/10 bg-[#060608] py-3 pr-10 pl-4 text-base text-white focus:border-blue-500 focus:outline-none sm:text-sm"
                    >
                      {BUDGET_OPTIONS.map((budget) => (
                        <option key={budget} value={budget} className="bg-[#0e0e12] text-white">
                          {budget}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      className="pointer-events-none absolute top-1/2 right-3.5 h-4 w-4 -translate-y-1/2 text-zinc-400"
                      aria-hidden="true"
                    />
                  </div>
                </div>
              </div>

              {/* Project Details */}
              <div className="mt-5">
                <label
                  htmlFor="project_details"
                  className="block text-xs font-semibold tracking-wider text-zinc-300 uppercase"
                >
                  Project Details *
                </label>
                <textarea
                  id="project_details"
                  name="project_details"
                  rows={4}
                  required
                  value={form.project_details}
                  onChange={(e) => setForm({ ...form, project_details: e.target.value })}
                  placeholder="Tell us about your objectives, timeline, and key deliverables..."
                  className="mt-2 w-full rounded-lg border border-white/10 bg-[#060608] px-4 py-3 text-base text-white placeholder-zinc-600 focus:border-blue-500 focus:outline-none sm:text-sm"
                />
                {fieldErrors.project_details && (
                  <p className="mt-1.5 text-xs text-red-400">{fieldErrors.project_details}</p>
                )}
              </div>

              <div className="mt-6 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
                <p className="text-xs text-zinc-500">
                  Google Sheets CRM integrated · Spam protected
                </p>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-md bg-blue-600 px-7 py-3.5 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors active:bg-blue-700 hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === 'submitting' ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                      <span>Submitting Brief...</span>
                    </>
                  ) : (
                    <>
                      <span>Submit Enquiry</span>
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
