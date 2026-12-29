import {
  Briefcase,
  FolderGit2,
  Laptop,
  TrendingUp,
  Users,
} from 'lucide-react';
import { WHY_CHOOSE_PILLARS } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

const PILLAR_ICONS = [Laptop, Users, Briefcase, FolderGit2, TrendingUp];

export function WhyChooseUsSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="why-choose-us"
      className="border-b border-[#DCE2F3] bg-[#ECEEF8] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
              Why Choose Technolangs
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
              Built around how real technical skills are developed
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
            Every track balances structured classroom direction with practical
            execution, ensuring learners finish with habits they can actually
            apply.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-6">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[idx];
            const isSecondRowWide = idx >= 3;
            return (
              <div
                key={pillar.number}
                className={`card-soft card-soft-hover group rounded-2xl p-7 ${
                  isSecondRowWide ? 'lg:col-span-3' : 'lg:col-span-2'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8ECFB] text-[#0B1F5C] transition-colors duration-200 group-hover:bg-[#0B1F5C] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.75} />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#6E7FF3] tabular-nums">
                    {pillar.number}
                  </span>
                </div>
                <h3 className="mt-6 font-display text-xl font-bold text-[#07153D]">
                  {pillar.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-[15px]">
                  {pillar.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
