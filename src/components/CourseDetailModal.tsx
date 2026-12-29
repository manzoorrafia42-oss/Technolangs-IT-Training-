import { useEffect } from 'react';
import { ArrowRight, CheckCircle2, Clock, FileText, X } from 'lucide-react';
import { Course } from '../data/siteData';

interface CourseDetailModalProps {
  course: Course | null;
  onClose: () => void;
  onApplyCourse: (courseTitle: string) => void;
}

export function CourseDetailModal({
  course,
  onClose,
  onApplyCourse,
}: CourseDetailModalProps) {
  useEffect(() => {
    if (!course) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [course, onClose]);

  if (!course) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D21]/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="course-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-[#DCE2F3] bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E8ECFA] bg-white/95 px-6 py-4 backdrop-blur-sm">
          <div className="text-xs font-semibold text-[#4E5EE0]">
            {course.category} · Technolangs Course Outline
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close course details"
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE2F3] text-slate-500 transition-colors hover:bg-[#ECEEF8] hover:text-[#0B1F5C] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="p-6 sm:p-8">
          <h3
            id="course-modal-title"
            className="font-display text-2xl font-bold text-[#07153D] sm:text-3xl"
          >
            {course.title}
          </h3>
          <p className="mt-3 text-sm leading-relaxed text-slate-600 sm:text-base">
            {course.fullDescription}
          </p>

          <div className="mt-6 grid grid-cols-1 gap-4 rounded-xl border border-[#E1E6F5] bg-[#F5F7FD] p-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
              <div>
                <div className="text-xs font-semibold text-[#0B1F5C]">
                  Duration &amp; Batch Schedule
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {course.durationNote}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <FileText className="mt-0.5 h-4 w-4 shrink-0 text-[#4E5EE0]" />
              <div>
                <div className="text-xs font-semibold text-[#0B1F5C]">
                  Fee Details
                </div>
                <div className="mt-0.5 text-xs text-slate-600">
                  {course.feeNote}
                </div>
              </div>
            </div>
          </div>

          <div className="mt-7">
            <h4 className="font-display text-base font-bold text-[#07153D]">
              Core Topics Covered
            </h4>
            <ul className="mt-3 space-y-2.5">
              {course.topics.map((topic) => (
                <li
                  key={topic}
                  className="flex items-start gap-2.5 text-sm text-slate-700"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#6E7FF3]" />
                  <span>{topic}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7">
            <h4 className="font-display text-base font-bold text-[#07153D]">
              Practical Learning Outcomes
            </h4>
            <ul className="mt-3 space-y-2">
              {course.outcomes.map((outcome) => (
                <li
                  key={outcome}
                  className="flex items-start gap-2.5 text-sm text-slate-600"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0B1F5C]" />
                  <span>{outcome}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-7 rounded-xl bg-[#F2F4FC] px-4 py-3 text-xs text-slate-700">
            <span className="font-semibold text-[#0B1F5C]">Ideal for: </span>
            {course.idealFor}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-end gap-3 border-t border-[#E8ECFA] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="rounded-full border border-[#CFD7F0] px-5 py-2.5 text-sm font-medium text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] cursor-pointer"
            >
              Close
            </button>
            <button
              type="button"
              onClick={() => {
                const title = course.title;
                onClose();
                onApplyCourse(title);
              }}
              className="inline-flex items-center gap-2 rounded-full bg-[#0B1F5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#4E5EE0] cursor-pointer"
            >
              Apply for {course.title}
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
