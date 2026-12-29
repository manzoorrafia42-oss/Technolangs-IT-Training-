import { FormEvent, useEffect, useState } from 'react';
import {
  AlertCircle,
  CalendarDays,
  CheckCircle2,
  ClipboardCheck,
  Send,
} from 'lucide-react';
import { COURSES } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface AdmissionSectionProps {
  selectedCourse: string;
}

interface AdmissionFormState {
  name: string;
  phone: string;
  email: string;
  course: string;
  message: string;
}

type FormErrors = Partial<Record<keyof AdmissionFormState, string>>;

export function AdmissionSection({ selectedCourse }: AdmissionSectionProps) {
  const { ref, isVisible } = useReveal();

  const [form, setForm] = useState<AdmissionFormState>({
    name: '',
    phone: '',
    email: '',
    course: selectedCourse || COURSES[0].title,
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [validatedRecord, setValidatedRecord] = useState<{
    name: string;
    course: string;
  } | null>(null);

  useEffect(() => {
    if (selectedCourse) {
      setForm((prev) => ({ ...prev, course: selectedCourse }));
      setValidatedRecord(null);
    }
  }, [selectedCourse]);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    const digitsOnly = form.phone.replace(/\D/g, '');
    if (digitsOnly.length < 10) {
      next.phone = 'Please enter a valid phone number (at least 10 digits).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.course.trim()) {
      next.course = 'Please select a course.';
    }
    if (form.message.trim().length < 10) {
      next.message =
        'Please add a short message or question (at least 10 characters).';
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
    setValidatedRecord({
      name: form.name.trim(),
      course: form.course,
    });
  };

  const handleReset = () => {
    setValidatedRecord(null);
    setForm({
      name: '',
      phone: '',
      email: '',
      course: form.course,
      message: '',
    });
  };

  return (
    <section
      id="admissions"
      className="relative overflow-hidden bg-[#0B1F5C] bg-linear-to-br from-[#0B1F5C] via-[#102975] to-[#1D3B99] bg-navy-grid py-12 text-white lg:py-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#6E7FF3]/25 blur-2xl"
      />
      <div
        ref={ref}
        className={`relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-semibold tracking-wide text-[#C7D2FE]">
              Admissions Inquiry
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Start your learning journey at Technolangs
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[#D8E0FC] sm:text-base">
              Prepare your course inquiry below to request batch schedules,
              syllabus guidance, and fee details from the D-Ground, Faisalabad
              admissions desk.
            </p>

            <div className="mt-6 space-y-5 border-t border-white/15 pt-6">
              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#C7D2FE]">
                  <CalendarDays className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Upcoming Batch Timings
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#C7D2FE]">
                    Batch start dates and morning or evening slots will be
                    announced directly by Technolangs administration.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5">
                <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#C7D2FE]">
                  <ClipboardCheck className="h-5 w-5" strokeWidth={1.7} />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-white">
                    Simple Counseling Process
                  </h3>
                  <p className="mt-1 text-xs leading-relaxed text-[#C7D2FE]">
                    Share your background and preferred course so the admissions
                    team can guide you on the right starting level and fees.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/20 bg-white p-6 text-[#07153D] shadow-2xl shadow-[#060D21]/30 sm:p-8">
              {validatedRecord ? (
                <div
                  role="status"
                  aria-live="polite"
                  className="flex flex-col items-start py-4"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#ECEEF8] text-[#4E5EE0]">
                    <CheckCircle2 className="h-6 w-6" />
                  </div>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#07153D]">
                    Inquiry Validated (Not Sent)
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-slate-600">
                    The admission form for{' '}
                    <span className="font-semibold text-[#0B1F5C]">
                      {validatedRecord.name}
                    </span>{' '}
                    ({validatedRecord.course}) passed validation, but{' '}
                    <span className="font-semibold text-[#0B1F5C]">
                      it has not been delivered
                    </span>{' '}
                    because this site is not yet connected to a live admissions
                    email or backend endpoint.
                  </p>
                  <div className="mt-6 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setValidatedRecord(null)}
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
                <form onSubmit={handleSubmit} noValidate className="space-y-4">
                  <div className="border-b border-[#EDF0F9] pb-3.5">
                    <h3 className="font-display text-xl font-bold text-[#07153D]">
                      Admission Inquiry Form
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      All fields are required.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adm-name"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Student Name
                      </label>
                      <input
                        id="adm-name"
                        type="text"
                        autoComplete="name"
                        value={form.name}
                        onChange={(e) => {
                          setForm({ ...form, name: e.target.value });
                          if (errors.name) setErrors({ ...errors, name: undefined });
                        }}
                        placeholder="Enter your full name"
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? 'adm-name-err' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 transition-colors focus:border-[#6E7FF3] focus:outline-none ${
                          errors.name
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      />
                      {errors.name && (
                        <p id="adm-name-err" className="mt-1 text-xs font-medium text-red-600">
                          {errors.name}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="adm-phone"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Phone Number
                      </label>
                      <input
                        id="adm-phone"
                        type="tel"
                        autoComplete="tel"
                        value={form.phone}
                        onChange={(e) => {
                          setForm({ ...form, phone: e.target.value });
                          if (errors.phone) setErrors({ ...errors, phone: undefined });
                        }}
                        placeholder="Your phone number"
                        aria-invalid={Boolean(errors.phone)}
                        aria-describedby={errors.phone ? 'adm-phone-err' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 transition-colors focus:border-[#6E7FF3] focus:outline-none ${
                          errors.phone
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      />
                      {errors.phone && (
                        <p id="adm-phone-err" className="mt-1 text-xs font-medium text-red-600">
                          {errors.phone}
                        </p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="adm-email"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Email
                      </label>
                      <input
                        id="adm-email"
                        type="email"
                        autoComplete="email"
                        value={form.email}
                        onChange={(e) => {
                          setForm({ ...form, email: e.target.value });
                          if (errors.email) setErrors({ ...errors, email: undefined });
                        }}
                        placeholder="you@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? 'adm-email-err' : undefined}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 transition-colors focus:border-[#6E7FF3] focus:outline-none ${
                          errors.email
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      />
                      {errors.email && (
                        <p id="adm-email-err" className="mt-1 text-xs font-medium text-red-600">
                          {errors.email}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="adm-course"
                        className="block text-xs font-semibold text-[#0B1F5C]"
                      >
                        Interested Course
                      </label>
                      <select
                        id="adm-course"
                        value={form.course}
                        onChange={(e) => {
                          setForm({ ...form, course: e.target.value });
                          if (errors.course) setErrors({ ...errors, course: undefined });
                        }}
                        aria-invalid={Boolean(errors.course)}
                        className={`mt-1.5 w-full rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] transition-colors focus:border-[#6E7FF3] focus:outline-none ${
                          errors.course
                            ? 'border-red-400 bg-red-50/40'
                            : 'border-[#CFD7F0] bg-[#FAFBFD]'
                        }`}
                      >
                        {COURSES.map((course) => (
                          <option key={course.id} value={course.title}>
                            {course.title}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="adm-message"
                      className="block text-xs font-semibold text-[#0B1F5C]"
                    >
                      Message
                    </label>
                    <textarea
                      id="adm-message"
                      rows={4}
                      value={form.message}
                      onChange={(e) => {
                        setForm({ ...form, message: e.target.value });
                        if (errors.message) setErrors({ ...errors, message: undefined });
                      }}
                      placeholder="Share your goals, preferred timing, or questions about the course..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? 'adm-message-err' : undefined}
                      className={`mt-1.5 w-full resize-y rounded-xl border px-3.5 py-2.5 text-sm text-[#07153D] placeholder:text-slate-400 transition-colors focus:border-[#6E7FF3] focus:outline-none ${
                        errors.message
                          ? 'border-red-400 bg-red-50/40'
                          : 'border-[#CFD7F0] bg-[#FAFBFD]'
                      }`}
                    />
                    {errors.message && (
                      <p id="adm-message-err" className="mt-1 text-xs font-medium text-red-600">
                        {errors.message}
                      </p>
                    )}
                  </div>

                  <p className="flex items-start gap-2 rounded-xl bg-[#F2F4FC] px-3.5 py-2.5 text-xs text-slate-600">
                    <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#4E5EE0]" />
                    <span>
                      Preview form: inputs are validated locally only. Connect a
                      backend or email service before launch to receive live
                      admission inquiries.
                    </span>
                  </p>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#0B1F5C] px-7 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#4E5EE0] cursor-pointer sm:w-auto"
                  >
                    Validate Admission Inquiry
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
