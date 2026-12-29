import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  ExternalLink,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { CONTACT_INFO } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface ContactSectionProps {
  prefilledSubject: string;
}

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type ContactErrors = Partial<Record<keyof ContactFormState, string>>;

const SOCIAL_LINKS = [
  { label: 'Facebook', note: 'Official Facebook page link to be provided.' },
  { label: 'Instagram', note: 'Official Instagram profile link to be provided.' },
  { label: 'LinkedIn', note: 'Official LinkedIn page link to be provided.' },
  { label: 'YouTube', note: 'Official YouTube channel link to be provided.' },
];

export function ContactSection({ prefilledSubject }: ContactSectionProps) {
  const { ref, isVisible } = useReveal();
  const [form, setForm] = useState<ContactFormState>({
    name: '',
    email: '',
    subject: prefilledSubject || '',
    message: '',
  });
  const [errors, setErrors] = useState<ContactErrors>({});
  const [validatedSummary, setValidatedSummary] = useState<{
    name: string;
    subject: string;
  } | null>(null);
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  useEffect(() => {
    if (prefilledSubject) {
      setForm((prev) => ({
        ...prev,
        subject: `Service Inquiry: ${prefilledSubject}`,
      }));
      setValidatedSummary(null);
    }
  }, [prefilledSubject]);

  const validate = (): ContactErrors => {
    const next: ContactErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your name.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (form.subject.trim().length < 3) {
      next.subject = 'Please add a subject for your inquiry.';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    setErrors({});
    setValidatedSummary({
      name: form.name.trim(),
      subject: form.subject.trim(),
    });
  };

  const handleReset = () => {
    setValidatedSummary(null);
    setForm({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" className="bg-white py-12 lg:py-16">
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="max-w-2xl">
          <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
            Contact Us
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
            Get in touch with Technolangs
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
            Direct phone, email, and exact street address details will be added
            once verified by Technolangs administration.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          <div className="flex flex-col gap-6 lg:col-span-5">
            <div className="rounded-2xl border border-[#E1E6F5] bg-[#F5F7FD] p-6">
              <h3 className="font-display text-lg font-bold text-[#07153D]">
                {CONTACT_INFO.instituteName}
              </h3>
              <p className="mt-0.5 text-xs font-medium text-slate-500">
                {CONTACT_INFO.subdivision}
              </p>

              <dl className="mt-5 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      General Area
                    </dt>
                    <dd className="mt-0.5 text-[#0B1F5C]">
                      {CONTACT_INFO.addressLine2}
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {CONTACT_INFO.addressLine1}
                      </span>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Phone
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {CONTACT_INFO.phonePlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Email
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {CONTACT_INFO.emailPlaceholder}
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
                  <div>
                    <dt className="text-xs font-semibold text-slate-500">
                      Office Hours
                    </dt>
                    <dd className="mt-0.5 text-slate-700">
                      {CONTACT_INFO.hoursPlaceholder}
                    </dd>
                  </div>
                </div>
              </dl>

              <div className="mt-6 border-t border-[#E1E6F5] pt-5">
                <div className="text-xs font-semibold text-slate-500">
                  Social Channels
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {SOCIAL_LINKS.map((social) => (
                    <button
                      key={social.label}
                      type="button"
                      onClick={() => setSocialNotice(social.note)}
                      className="rounded-full border border-[#D4DCF5] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0B1F5C] transition-colors hover:border-[#6E7FF3] hover:bg-[#ECEEF8] cursor-pointer"
                    >
                      {social.label}
                    </button>
                  ))}
                </div>
                {socialNotice && (
                  <p
                    role="status"
                    className="mt-3 text-xs leading-relaxed text-slate-600"
                  >
                    {socialNotice}
                  </p>
                )}
              </div>
            </div>

            {/* Honest Location Verification Card (No fake map pin or unverified exact street) */}
            <div className="overflow-hidden rounded-2xl border border-[#DCE2F3] bg-[#0B1F5C] bg-linear-to-br from-[#0B1F5C] via-[#132E82] to-[#2B43AD] p-6 text-white shadow-[0_10px_28px_rgba(11,31,92,0.12)]">
              <div className="flex items-start gap-3">
                <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white/15 text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <div className="text-xs font-medium text-[#C7D2FE]">
                    Google Maps Verification
                  </div>
                  <h3 className="mt-0.5 font-display text-lg font-bold text-white">
                    D-Ground, Faisalabad
                  </h3>
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-[#DDE4FC] sm:text-sm">
                An exact building pin is intentionally omitted until the
                institute&rsquo;s verified street address is confirmed. Use the
                link below to view the general D-Ground area on Google Maps.
              </p>

              <a
                href={CONTACT_INFO.mapsSearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8]"
              >
                Search D-Ground on Google Maps
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="card-soft h-full rounded-2xl p-6 sm:p-8">
              {validatedSummary ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex h-full flex-col items-start justify-center py-6"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EEF1FC] text-[#4E5EE0]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#07153D]">
                    Details Validated (Not Sent)
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
                    Your inquiry from{' '}
                    <span className="font-semibold text-[#0B1F5C]">
                      {validatedSummary.name}
                    </span>{' '}
                    regarding{' '}
                    <span className="font-semibold text-[#0B1F5C]">
                      {validatedSummary.subject}
                    </span>{' '}
                    passed validation, but{' '}
                    <span className="font-semibold text-[#0B1F5C]">
                      it has not been delivered
                    </span>{' '}
                    because this preview is not yet connected to Technolangs&rsquo;
                    live email server.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setValidatedSummary(null)}
                      className="rounded-full border border-[#CFD7F0] px-5 py-2.5 text-sm font-semibold text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] cursor-pointer"
                    >
                      Edit Details
                    </button>
                    <button
                      type="button"
                      onClick={handleReset}
                      className="rounded-full bg-[#0B1F5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163182] cursor-pointer"
                    >
                      Clear Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-[#EDF0F9] pb-4">
                    <h3 className="font-display text-xl font-bold text-[#07153D]">
                      Contact Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      For general questions, campus visits, or software house
                      project discussions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="cnt-name"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Full Name
                      </label>
                      <input
                        id="cnt-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Your name"
                        aria-invalid={Boolean(errors.name)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 focus:border-[#6E7FF3] focus:outline-none ${
                          errors.name
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      />
                      {errors.name && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="cnt-email"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Email Address
                      </label>
                      <input
                        id="cnt-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 focus:border-[#6E7FF3] focus:outline-none ${
                          errors.email
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      />
                      {errors.email && (
                        <p className="mt-1 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="cnt-subject"
                      className="block text-xs font-semibold text-[#0B1F5C]"
                    >
                      Subject
                    </label>
                    <input
                      id="cnt-subject"
                      type="text"
                      value={form.subject}
                      onChange={(e) => {
                        setForm({ ...form, subject: e.target.value });
                        if (errors.subject) setErrors({ ...errors, subject: undefined });
                      }}
                      placeholder="e.g. Website Development Project, Course Question"
                      aria-invalid={Boolean(errors.subject)}
                      className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 focus:border-[#6E7FF3] focus:outline-none ${
                        errors.subject
                          ? 'border-red-400 bg-red-50/40'
                          : 'border-[#CFD7F0] bg-[#FAFBFD]'
                      }`}
                    />
                    {errors.subject && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.subject}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="cnt-message"
                      className="block text-xs font-semibold text-[#0B1F5C]"
                    >
                      Message
                    </label>
                    <textarea
                      id="cnt-message"
                      rows={5}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Tell us how we can help..."
                      aria-invalid={Boolean(errors.message)}
                      className={`mt-1.5 w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 focus:border-[#6E7FF3] focus:outline-none ${
                        errors.message
                          ? 'border-red-400 bg-red-50/40'
                          : 'border-[#CFD7F0] bg-[#FAFBFD]'
                      }`}
                    />
                    {errors.message && (
                      <p className="mt-1 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p className="flex items-start gap-2 rounded-xl bg-[#F2F4FC] px-3.5 py-2.5 text-xs text-slate-600">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4E5EE0]" />
                    <span>
                      Preview form: inputs are validated locally only. Connect a
                      backend or email service before launch to receive live
                      messages.
                    </span>
                  </p>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F5C] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4E5EE0] cursor-pointer sm:w-auto"
                  >
                    Validate Message
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
