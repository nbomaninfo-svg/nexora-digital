import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, Send } from 'lucide-react';
import { CORE_SERVICES } from '../data/services';
import { TARGET_MARKETS } from '../data/agency';
import {
  WEB3FORMS_ENDPOINT,
  getWeb3FormsAccessKey,
  isWeb3FormsConfigured,
} from '../config/web3forms';

interface ContactSectionProps {
  selectedService: string;
  focusTrigger: number;
}

interface FormValues {
  fullName: string;
  email: string;
  businessName: string;
  country: string;
  websiteType: string;
  budgetRange: string;
  projectDetails: string;
}

type FormErrors = Partial<Record<keyof FormValues, string>>;

type SubmissionState =
  | { status: 'idle' }
  | { status: 'submitting' }
  | { status: 'success'; message: string }
  | { status: 'error'; message: string };

interface Web3FormsResponse {
  success: boolean;
  message?: string;
}

const BUDGET_OPTIONS = [
  'Prefer to discuss after scope review',
  'Under $1,000',
  '$1,000 – $2,500',
  '$2,500 – $5,000',
  '$5,000+',
];

const WEBSITE_TYPES = [
  ...CORE_SERVICES.map((s) => s.title),
  'Custom Website Project',
];

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function ContactSection({ selectedService, focusTrigger }: ContactSectionProps) {
  const nameInputRef = useRef<HTMLInputElement>(null);

  const [values, setValues] = useState<FormValues>({
    fullName: '',
    email: '',
    businessName: '',
    country: 'United States',
    websiteType: selectedService || WEBSITE_TYPES[0],
    budgetRange: '',
    projectDetails: '',
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submission, setSubmission] = useState<SubmissionState>({ status: 'idle' });

  useEffect(() => {
    if (selectedService && WEBSITE_TYPES.includes(selectedService)) {
      setValues((prev) => ({ ...prev, websiteType: selectedService }));
      setSubmission((prev) => (prev.status === 'success' ? { status: 'idle' } : prev));
    }
  }, [selectedService]);

  useEffect(() => {
    if (focusTrigger > 0) {
      const timer = window.setTimeout(() => {
        nameInputRef.current?.focus({ preventScroll: true });
      }, 350);
      return () => window.clearTimeout(timer);
    }
  }, [focusTrigger]);

  const validate = (data: FormValues): FormErrors => {
    const nextErrors: FormErrors = {};

    if (data.fullName.trim().length < 2) {
      nextErrors.fullName = 'Please enter your full name (at least 2 characters).';
    }
    if (!EMAIL_REGEX.test(data.email.trim())) {
      nextErrors.email = 'Please enter a valid email address.';
    }
    if (data.businessName.trim().length < 2) {
      nextErrors.businessName = 'Please enter your business or project name.';
    }
    if (!data.country.trim()) {
      nextErrors.country = 'Please select your country.';
    }
    if (!data.websiteType.trim()) {
      nextErrors.websiteType = 'Please select the type of website you need.';
    }
    if (data.projectDetails.trim().length < 15) {
      nextErrors.projectDetails =
        'Please share a brief overview of your goals and pages needed (at least 15 characters).';
    }

    return nextErrors;
  };

  const handleFieldChange = (field: keyof FormValues, value: string) => {
    setValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const updated = { ...prev };
        delete updated[field];
        return updated;
      });
    }
    if (submission.status === 'error') {
      setSubmission({ status: 'idle' });
    }
  };

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const validationErrors = validate(values);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});

    if (!isWeb3FormsConfigured()) {
      setSubmission({
        status: 'error',
        message:
          'Web3Forms access key is not configured yet. Add your real Web3Forms access key in src/config/web3forms.ts or set VITE_WEB3FORMS_ACCESS_KEY in your .env file.',
      });
      return;
    }

    setSubmission({ status: 'submitting' });

    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: getWeb3FormsAccessKey(),
          subject: `New Website Inquiry — ${values.businessName.trim()} (${values.websiteType.trim()})`,
          from_name: 'NEXORA DIGITAL Website',
          replyto: values.email.trim(),
          full_name: values.fullName.trim(),
          email: values.email.trim(),
          business_name: values.businessName.trim(),
          country: values.country.trim(),
          website_type: values.websiteType.trim(),
          budget: values.budgetRange.trim() || 'Not specified',
          project_details: values.projectDetails.trim(),
        }),
      });

      let result: Web3FormsResponse | null = null;
      try {
        result = (await response.json()) as Web3FormsResponse;
      } catch {
        result = null;
      }

      if (!response.ok || !result || result.success !== true) {
        const apiError =
          result?.message ||
          `Submission failed (status ${response.status}). Please verify your Web3Forms access key and try again.`;
        setSubmission({
          status: 'error',
          message: apiError,
        });
        return;
      }

      setSubmission({
        status: 'success',
        message:
          'Thank you. Your project inquiry has been sent successfully. We will review your details and get back to you by email.',
      });

      setValues((prev) => ({
        fullName: '',
        email: '',
        businessName: '',
        country: 'United States',
        websiteType: prev.websiteType || WEBSITE_TYPES[0],
        budgetRange: '',
        projectDetails: '',
      }));
    } catch {
      setSubmission({
        status: 'error',
        message:
          'Unable to reach Web3Forms right now. Please check your internet connection and try again.',
      });
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#060A14] py-20 text-slate-100 sm:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_55%_50%_at_15%_20%,rgba(37,99,235,0.14),transparent_65%),radial-gradient(ellipse_45%_45%_at_85%_85%,rgba(124,58,237,0.12),transparent_65%)]"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column: Conversion Framing */}
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold text-blue-400">Start a Project</p>
            <h2
              className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Let&apos;s Build Your Digital Future.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Tell us about your business, your goals, and the type of website you need. We
              prepare tailored scope recommendations for businesses across the United States,
              United Kingdom, Canada, and Australia.
            </p>

            <div className="mt-8 space-y-5 border-t border-white/10 pt-8">
              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  What to include in your brief
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  Share what your business offers, the pages or features you have in mind, and
                  any existing website URL if you are planning a redesign.
                </p>
              </div>

              <div>
                <h3 className="font-display text-sm font-semibold text-white">
                  International remote workflow
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                  Collaborating across {TARGET_MARKETS.join(', ')} with clear written milestones
                  and direct communication.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-xl border border-white/12 bg-[#0C1324] p-6 sm:p-8">
              {submission.status === 'success' ? (
                <div role="status" aria-live="polite" className="space-y-4">
                  <div className="flex items-start gap-3 text-emerald-400">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0" aria-hidden="true" />
                    <div>
                      <h3 className="font-display text-xl font-semibold text-white">
                        Inquiry Sent Successfully
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-slate-300">
                        {submission.message}
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => setSubmission({ status: 'idle' })}
                    className="mt-4 inline-flex min-h-[44px] items-center rounded-lg border border-white/15 bg-white/5 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-white/10 cursor-pointer"
                  >
                    Send Another Inquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  {submission.status === 'error' && (
                    <div
                      role="alert"
                      aria-live="assertive"
                      className="flex items-start gap-2.5 rounded-lg border border-red-500/30 bg-red-950/40 p-3.5 text-sm text-red-200"
                    >
                      <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-400" aria-hidden="true" />
                      <span>{submission.message}</span>
                    </div>
                  )}

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Full Name */}
                    <div>
                      <label
                        htmlFor="contact-fullName"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Full name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        ref={nameInputRef}
                        id="contact-fullName"
                        name="fullName"
                        type="text"
                        autoComplete="name"
                        required
                        disabled={submission.status === 'submitting'}
                        value={values.fullName}
                        onChange={(e) => handleFieldChange('fullName', e.target.value)}
                        aria-invalid={Boolean(errors.fullName)}
                        aria-describedby={errors.fullName ? 'error-fullName' : undefined}
                        placeholder="Alex Morgan"
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      />
                      {errors.fullName && (
                        <p
                          id="error-fullName"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Email <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        autoComplete="email"
                        required
                        disabled={submission.status === 'submitting'}
                        value={values.email}
                        onChange={(e) => handleFieldChange('email', e.target.value)}
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'error-email' : undefined}
                        placeholder="alex@company.com"
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      />
                      {errors.email && (
                        <p
                          id="error-email"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Business Name */}
                    <div>
                      <label
                        htmlFor="contact-businessName"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Business name <span className="text-blue-400">*</span>
                      </label>
                      <input
                        id="contact-businessName"
                        name="businessName"
                        type="text"
                        autoComplete="organization"
                        required
                        disabled={submission.status === 'submitting'}
                        value={values.businessName}
                        onChange={(e) => handleFieldChange('businessName', e.target.value)}
                        aria-invalid={Boolean(errors.businessName)}
                        aria-describedby={errors.businessName ? 'error-businessName' : undefined}
                        placeholder="Northbridge Services"
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      />
                      {errors.businessName && (
                        <p
                          id="error-businessName"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.businessName}
                        </p>
                      )}
                    </div>

                    {/* Country */}
                    <div>
                      <label
                        htmlFor="contact-country"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Country <span className="text-blue-400">*</span>
                      </label>
                      <select
                        id="contact-country"
                        name="country"
                        disabled={submission.status === 'submitting'}
                        value={values.country}
                        onChange={(e) => handleFieldChange('country', e.target.value)}
                        aria-invalid={Boolean(errors.country)}
                        aria-describedby={errors.country ? 'error-country' : undefined}
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      >
                        {TARGET_MARKETS.map((market) => (
                          <option key={market} value={market}>
                            {market}
                          </option>
                        ))}
                        <option value="Other">Other</option>
                      </select>
                      {errors.country && (
                        <p
                          id="error-country"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.country}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    {/* Website Type Required */}
                    <div>
                      <label
                        htmlFor="contact-websiteType"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Website type required <span className="text-blue-400">*</span>
                      </label>
                      <select
                        id="contact-websiteType"
                        name="websiteType"
                        disabled={submission.status === 'submitting'}
                        value={values.websiteType}
                        onChange={(e) => handleFieldChange('websiteType', e.target.value)}
                        aria-invalid={Boolean(errors.websiteType)}
                        aria-describedby={errors.websiteType ? 'error-websiteType' : undefined}
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      >
                        {WEBSITE_TYPES.map((type) => (
                          <option key={type} value={type}>
                            {type}
                          </option>
                        ))}
                      </select>
                      {errors.websiteType && (
                        <p
                          id="error-websiteType"
                          className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                        >
                          <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                          {errors.websiteType}
                        </p>
                      )}
                    </div>

                    {/* Project Budget Range (Optional) */}
                    <div>
                      <label
                        htmlFor="contact-budgetRange"
                        className="block text-sm font-medium text-slate-200"
                      >
                        Project budget range <span className="text-slate-400">(optional)</span>
                      </label>
                      <select
                        id="contact-budgetRange"
                        name="budgetRange"
                        disabled={submission.status === 'submitting'}
                        value={values.budgetRange}
                        onChange={(e) => handleFieldChange('budgetRange', e.target.value)}
                        className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                      >
                        <option value="">Select a range (optional)</option>
                        {BUDGET_OPTIONS.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {/* Project Details */}
                  <div>
                    <label
                      htmlFor="contact-projectDetails"
                      className="block text-sm font-medium text-slate-200"
                    >
                      Project details <span className="text-blue-400">*</span>
                    </label>
                    <textarea
                      id="contact-projectDetails"
                      name="projectDetails"
                      rows={4}
                      required
                      disabled={submission.status === 'submitting'}
                      value={values.projectDetails}
                      onChange={(e) => handleFieldChange('projectDetails', e.target.value)}
                      aria-invalid={Boolean(errors.projectDetails)}
                      aria-describedby={errors.projectDetails ? 'error-projectDetails' : undefined}
                      placeholder="Describe your business, target customers, required pages, and any design preferences..."
                      className="mt-1.5 block w-full rounded-lg border border-white/15 bg-[#060A14] px-3.5 py-2.5 text-sm text-white placeholder-slate-500 transition-colors focus:border-blue-500 focus:outline-none disabled:opacity-60"
                    />
                    {errors.projectDetails && (
                      <p
                        id="error-projectDetails"
                        className="mt-1.5 flex items-center gap-1.5 text-xs text-red-300"
                      >
                        <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {errors.projectDetails}
                      </p>
                    )}
                  </div>

                  <div className="pt-1">
                    <button
                      type="submit"
                      disabled={submission.status === 'submitting'}
                      aria-busy={submission.status === 'submitting'}
                      className="inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 active:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60 cursor-pointer"
                    >
                      {submission.status === 'submitting' ? (
                        <>
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          Sending Inquiry...
                        </>
                      ) : (
                        <>
                          <Send className="h-4 w-4" aria-hidden="true" />
                          Let&apos;s Build Your Digital Future.
                        </>
                      )}
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
