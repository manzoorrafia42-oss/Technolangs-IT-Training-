import { FormEvent, useState } from 'react';
import {
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  GraduationCap,
  Headphones,
  Megaphone,
  Palette,
  Plus,
  Search,
  ShoppingBag,
  X,
} from 'lucide-react';
import { BOOKMARK_OPTIONS, BookmarkOption } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface BookmarksFeedbackSectionProps {
  savedBookmarkIds: string[];
  onToggleBookmark: (id: string) => void;
  onNavigate: (sectionId: string) => void;
  onApplyCourse: (courseTitle: string) => void;
}

function getBookmarkIcon(key: BookmarkOption['iconKey']) {
  switch (key) {
    case 'graduation':
      return GraduationCap;
    case 'briefcase':
      return Briefcase;
    case 'help':
      return Headphones;
    case 'code':
      return Code2;
    case 'megaphone':
      return Megaphone;
    case 'search':
      return Search;
    case 'palette':
      return Palette;
    default:
      return ShoppingBag;
  }
}

export function BookmarksFeedbackSection({
  savedBookmarkIds,
  onToggleBookmark,
  onNavigate,
  onApplyCourse,
}: BookmarksFeedbackSectionProps) {
  const { ref, isVisible } = useReveal();
  const [manageOpen, setManageOpen] = useState(false);
  const [feedback, setFeedback] = useState('');
  const [feedbackError, setFeedbackError] = useState('');
  const [feedbackSubmitted, setFeedbackSubmitted] = useState(false);

  const visibleBookmarks = BOOKMARK_OPTIONS.filter((opt) =>
    savedBookmarkIds.includes(opt.id)
  );

  const handleFeedbackSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (feedback.trim().length < 5) {
      setFeedbackError('Please enter at least a brief suggestion or comment.');
      return;
    }
    setFeedbackError('');
    setFeedbackSubmitted(true);
    setFeedback('');
  };

  return (
    <section
      id="bookmarks"
      className="border-t border-[#DCE2F3] bg-[#ECEEF8] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          {/* My Training Bookmarks */}
          <div className="lg:col-span-7">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#07153D] sm:text-3xl">
              My Training Bookmarks
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Pin your favorite courses or quick links—saved locally in your
              browser.
            </p>

            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => setManageOpen(true)}
                className="card-soft card-soft-hover flex items-center gap-3.5 rounded-xl px-5 py-4 text-left text-sm font-bold text-[#07153D] cursor-pointer"
              >
                <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#E8ECFB] text-[#0B1F5C]">
                  <Plus className="h-5 w-5" />
                </span>
                <span>Add / Remove</span>
              </button>

              {visibleBookmarks.map((opt) => {
                const Icon = getBookmarkIcon(opt.iconKey);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() =>
                      opt.courseTitle
                        ? onApplyCourse(opt.courseTitle)
                        : onNavigate(opt.targetSection)
                    }
                    className="card-soft card-soft-hover flex items-center gap-3.5 rounded-xl px-5 py-4 text-left text-sm font-bold text-[#07153D] cursor-pointer"
                  >
                    <span className="inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0B1F5C] text-white">
                      <Icon className="h-4 w-4" strokeWidth={1.85} />
                    </span>
                    <span className="truncate">{opt.label}</span>
                  </button>
                );
              })}

              {visibleBookmarks.length === 0 && (
                <div className="card-soft flex items-center gap-2 rounded-xl px-5 py-4 text-xs text-slate-500">
                  <Bookmark className="h-4 w-4 text-[#6E7FF3]" />
                  No bookmarks pinned yet. Click Add / Remove to choose shortcuts.
                </div>
              )}
            </div>
          </div>

          {/* Feedback Box */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#07153D] sm:text-3xl">
              Feedback
            </h2>
            <p className="mt-1 text-xs text-slate-600">
              Share ideas for workshops, course topics, or improvements.
            </p>

            {feedbackSubmitted ? (
              <div
                role="status"
                aria-live="polite"
                className="card-soft mt-6 rounded-xl p-6"
              >
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#0B1F5C]">
                  <CheckCircle2 className="h-5 w-5 text-[#4E5EE0]" />
                  Feedback validated (not sent)
                </div>
                <p className="mt-2 text-xs leading-relaxed text-slate-600">
                  This preview is not yet connected to a live inbox or backend,
                  so your note was validated locally and not transmitted.
                </p>
                <button
                  type="button"
                  onClick={() => setFeedbackSubmitted(false)}
                  className="mt-4 rounded-full bg-[#0B1F5C] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#163182] cursor-pointer"
                >
                  Write Another Note
                </button>
              </div>
            ) : (
              <form onSubmit={handleFeedbackSubmit} noValidate className="mt-6">
                <label htmlFor="hub-feedback" className="sr-only">
                  Share feedback on Technolangs programs
                </label>
                <textarea
                  id="hub-feedback"
                  rows={4}
                  value={feedback}
                  onChange={(e) => {
                    setFeedback(e.target.value);
                    if (feedbackError) setFeedbackError('');
                  }}
                  placeholder="Let us know how we can improve our training programs!"
                  className={`w-full resize-y rounded-xl border bg-white p-4 text-sm text-[#07153D] placeholder:text-slate-400 shadow-[0_4px_16px_rgba(11,31,92,0.05)] focus:border-[#6E7FF3] focus:outline-none ${
                    feedbackError ? 'border-red-400' : 'border-[#CFD7F0]'
                  }`}
                />
                {feedbackError && (
                  <p className="mt-1.5 text-xs font-medium text-red-600">
                    {feedbackError}
                  </p>
                )}
                <p className="mt-2 text-[11px] text-slate-500">
                  Local preview only — connect a backend to collect submissions.
                </p>
                <button
                  type="submit"
                  className="mt-3 rounded-full bg-[#0B1F5C] px-5 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#163182] cursor-pointer"
                >
                  Validate Feedback
                </button>
              </form>
            )}
          </div>
        </div>
      </div>

      {/* Add/Remove Bookmarks Modal */}
      {manageOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Manage training bookmarks"
          onClick={() => setManageOpen(false)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D21]/65 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md rounded-2xl border border-[#DCE2F3] bg-white p-6 shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#E8ECFA] pb-3">
              <h3 className="font-display text-lg font-bold text-[#07153D]">
                Customize Bookmarks
              </h3>
              <button
                type="button"
                aria-label="Close bookmarks manager"
                onClick={() => setManageOpen(false)}
                className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-500 hover:bg-[#ECEEF8] hover:text-[#0B1F5C] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-2 max-h-[60vh] overflow-y-auto">
              {BOOKMARK_OPTIONS.map((opt) => {
                const selected = savedBookmarkIds.includes(opt.id);
                const Icon = getBookmarkIcon(opt.iconKey);
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => onToggleBookmark(opt.id)}
                    className={`flex w-full items-center justify-between rounded-xl border px-4 py-3 text-left text-sm font-medium transition-colors cursor-pointer ${
                      selected
                        ? 'border-[#6E7FF3] bg-[#F2F4FC] text-[#0B1F5C]'
                        : 'border-[#E5E9F6] bg-white text-slate-700 hover:bg-[#F7F8FD]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon className="h-4 w-4 text-[#4E5EE0]" />
                      {opt.label}
                    </span>
                    <span
                      className={`inline-flex h-5 w-5 items-center justify-center rounded-md border ${
                        selected
                          ? 'border-[#0B1F5C] bg-[#0B1F5C] text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {selected && <Check className="h-3.5 w-3.5" />}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setManageOpen(false)}
                className="rounded-lg bg-[#0B1F5C] px-5 py-2 text-sm font-semibold text-white hover:bg-[#163182] cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
