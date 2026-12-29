import { ArrowRight, MessageSquareText } from 'lucide-react';
import { useReveal } from '../hooks/useReveal';

interface TestimonialsSectionProps {
  onNavigate?: (sectionId: string) => void;
}

export function TestimonialsSection({ onNavigate }: TestimonialsSectionProps) {
  const { ref, isVisible } = useReveal();

  const handleJump = (sectionId: string) => {
    if (onNavigate) {
      onNavigate(sectionId);
      return;
    }
    const target = document.getElementById(sectionId);
    if (target) target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="testimonials"
      className="border-b border-[#DCE2F3] bg-[#F5F7FD] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
            Student Testimonials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
            Verified student feedback
          </h2>
          <div className="mx-auto mt-3 h-1 w-24 rounded-full bg-[#6E7FF3]" />
        </div>

        <div className="card-soft mx-auto mt-8 max-w-3xl rounded-2xl p-8 text-center sm:p-10">
          <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EEF1FC] text-[#4E5EE0]">
            <MessageSquareText className="h-6 w-6" strokeWidth={1.75} />
          </div>
          <h3 className="mt-4 font-display text-xl font-bold text-[#07153D] sm:text-2xl">
            Verified reviews will be published here soon
          </h3>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Technolangs only features authentic feedback approved by graduates
            and students. No sample names or fabricated reviews are displayed.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => handleJump('courses')}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F5C] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163182] cursor-pointer"
            >
              Explore Courses
              <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => handleJump('bookmarks')}
              className="inline-flex items-center rounded-full border border-[#CFD7F0] bg-[#FAFBFD] px-5 py-2.5 text-sm font-semibold text-[#0B1F5C] transition-colors hover:border-[#6E7FF3] hover:bg-white cursor-pointer"
            >
              Share Feedback
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
