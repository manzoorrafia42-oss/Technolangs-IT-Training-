import {
  ArrowRight,
  CheckCircle2,
  Code,
  Cpu,
  Layers,
  ShoppingCart,
  TrendingUp,
} from 'lucide-react';
import { SERVICES } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface ServicesSectionProps {
  onInquireService: (serviceTitle: string) => void;
}

const SERVICE_ICONS = [Code, ShoppingCart, Cpu, Layers, TrendingUp];

export function ServicesSection({ onInquireService }: ServicesSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="services"
      className="border-b border-[#DCE2F3] bg-[#ECEEF8] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        {/* Centered Header + Periwinkle Underline matching reference design */}
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
            Software House Services
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
            Digital solutions built for real businesses
          </h2>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#6E7FF3]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Alongside our IT training institute, our software house delivers
            modern websites, online stores, custom software, UI/UX design, and
            growth campaigns.
          </p>
        </div>

        {/* Balanced 3 + 2 Grid: zero squished cards, zero awkward stretched rows */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[idx];
            const isSecondRowWide = idx >= 3;

            return (
              <article
                key={service.id}
                className={`card-soft card-soft-hover group flex h-full flex-col rounded-2xl p-7 ${
                  isSecondRowWide
                    ? idx === 4
                      ? 'md:col-span-2 lg:col-span-3'
                      : 'lg:col-span-3'
                    : 'lg:col-span-2'
                }`}
              >
                {/* Top Icon & Number Row */}
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EEF1FC] text-[#0B1F5C] transition-colors duration-200 group-hover:bg-[#0B1F5C] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <span className="font-display text-sm font-bold text-[#6E7FF3] tabular-nums">
                    {service.number}
                  </span>
                </div>

                {/* Title & Copy */}
                <h3 className="mt-5 font-display text-xl font-bold text-[#07153D] sm:text-[22px]">
                  {service.title}
                </h3>
                <p className="mt-1.5 text-sm font-medium text-[#4E5EE0]">
                  {service.tagline}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  {service.description}
                </p>

                {/* Clean Structured Deliverables List */}
                <ul
                  className={`mt-5 gap-2.5 text-sm text-[#1E2E5C] ${
                    isSecondRowWide
                      ? 'grid grid-cols-1 sm:grid-cols-2'
                      : 'flex flex-col'
                  }`}
                >
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <CheckCircle2
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#6E7FF3]"
                        strokeWidth={2}
                      />
                      <span className="text-[13px] font-medium leading-snug">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>

                {/* Evenly Aligned Action Footer */}
                <div className="mt-auto pt-6">
                  <div className="border-t border-[#EDF0F9] pt-5">
                    <button
                      type="button"
                      onClick={() => onInquireService(service.title)}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#F1F4FC] px-5 py-2.5 text-sm font-semibold text-[#0B1F5C] transition-colors duration-150 hover:bg-[#0B1F5C] hover:text-white cursor-pointer sm:w-auto"
                    >
                      Discuss Project
                      <ArrowRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Royal Navy Consultation Banner */}
        <div className="mt-8 flex flex-col items-start justify-between gap-5 rounded-2xl bg-[#0B1F5C] bg-linear-to-r from-[#0B1F5C] via-[#122B7A] to-[#2644AD] px-6 py-6 text-white shadow-[0_14px_36px_rgba(11,31,92,0.16)] sm:flex-row sm:items-center sm:px-8">
          <div className="max-w-xl">
            <h3 className="font-display text-xl font-bold text-white sm:text-2xl">
              Have a project idea or need a custom web solution?
            </h3>
            <p className="mt-1.5 text-sm text-[#D8E0FC]">
              Share your requirements with our software house team in D-Ground,
              Faisalabad for a tailored plan and consultation.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onInquireService('Custom Project Consultation')}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Start a Project
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </section>
  );
}
