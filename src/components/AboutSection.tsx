import { ArrowUpRight, Compass, Target } from 'lucide-react';
import { WORKSHOP_IMAGE } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface AboutSectionProps {
  onNavigate: (sectionId: string) => void;
}

export function AboutSection({ onNavigate }: AboutSectionProps) {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="about"
      className="border-b border-[#DCE2F3] bg-white py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          <div className="flex flex-col justify-center lg:col-span-6">
            <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
              About Technolangs
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
              Practical IT education paired with a working software house
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600">
              Located in D-Ground, Faisalabad, Pakistan, Technolangs IT Training
              Institute bridges classroom fundamentals and real industry
              execution. Instead of relying on theory alone, our programs focus
              on guided lab sessions, project reviews, and professional habits
              that prepare learners for employment, freelancing, and digital
              entrepreneurship.
            </p>
            <p className="mt-4 text-base leading-relaxed text-slate-600">
              Alongside our training tracks, our software house unit supports
              businesses with modern websites, e-commerce storefronts, custom
              software, UI/UX design, and digital marketing—keeping our
              instruction grounded in how digital teams actually work.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('services')}
                className="inline-flex items-center gap-1.5 text-[#0B1F5C] underline decoration-[#BAC5F2] underline-offset-4 transition-colors hover:text-[#4E5EE0] hover:decoration-[#4E5EE0] cursor-pointer"
              >
                Explore Software Services
                <ArrowUpRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('gallery')}
                className="inline-flex items-center gap-1.5 text-slate-600 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-[#0B1F5C] hover:decoration-[#0B1F5C] cursor-pointer"
              >
                View Campus Gallery
                <ArrowUpRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="h-full overflow-hidden rounded-2xl border border-[#E1E6F5] bg-[#ECEEF8] p-2.5 shadow-[0_10px_30px_rgba(11,31,92,0.07)]">
              <SafeImage
                src={WORKSHOP_IMAGE}
                alt="Collaborative workshop and software engineering seminar room at Technolangs"
                fallbackTitle="Training & Workshop Room"
                className="h-full w-full rounded-xl object-cover aspect-[16/10] lg:aspect-auto"
              />
            </div>
          </div>
        </div>

        {/* Mission & Vision Cards */}
        <div className="mt-10 grid grid-cols-1 gap-5 border-t border-[#E6EBF7] pt-8 md:grid-cols-2">
          <div className="rounded-2xl border border-[#E1E6F5] bg-[#F5F7FD] p-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#0B1F5C] text-white">
              <Target className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#07153D]">
              Our Mission
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              To deliver structured, hands-on IT training in Faisalabad that
              builds verifiable technical competence, practical confidence, and
              professional readiness—while building dependable web and software
              products for our clients.
            </p>
          </div>

          <div className="rounded-2xl border border-[#E1E6F5] bg-[#F5F7FD] p-7">
            <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#6E7FF3] text-white">
              <Compass className="h-5 w-5" strokeWidth={1.75} />
            </div>
            <h3 className="mt-5 font-display text-xl font-bold text-[#07153D]">
              Our Vision
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              To establish a trusted center for technology learning and digital
              engineering in D-Ground, Faisalabad—where aspiring developers,
              marketers, and designers grow alongside real-world software
              projects.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
