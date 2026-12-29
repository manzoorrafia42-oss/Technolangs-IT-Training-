import { useMemo, useState } from 'react';
import {
  ArrowRight,
  CalendarClock,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { ACTION_REQUIRED_NOTICES, COURSES } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

interface TrainingHubSectionProps {
  onNavigate: (sectionId: string) => void;
  onApplyCourse: (courseTitle: string) => void;
}

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const MONTH_NAMES = [
  'January',
  'February',
  'March',
  'April',
  'May',
  'June',
  'July',
  'August',
  'September',
  'October',
  'November',
  'December',
];

export function TrainingHubSection({
  onNavigate,
  onApplyCourse,
}: TrainingHubSectionProps) {
  const { ref, isVisible } = useReveal();
  const today = useMemo(() => new Date(), []);
  const [viewYear, setViewYear] = useState(today.getFullYear());
  const [viewMonth, setViewMonth] = useState(today.getMonth());

  const daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  const firstWeekday = new Date(viewYear, viewMonth, 1).getDay();

  const calendarCells = useMemo(() => {
    const cells: (number | null)[] = [];
    for (let i = 0; i < firstWeekday; i++) cells.push(null);
    for (let d = 1; d <= daysInMonth; d++) cells.push(d);
    return cells;
  }, [daysInMonth, firstWeekday]);

  const changeMonth = (delta: number) => {
    const d = new Date(viewYear, viewMonth + delta, 1);
    setViewYear(d.getFullYear());
    setViewMonth(d.getMonth());
  };

  return (
    <section
      id="schedule"
      className="border-b border-[#DCE2F3] bg-[#ECEEF8] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left & Center: Upcoming Training Calendar + Clean Empty-State Schedule */}
          <div className="lg:col-span-8">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#07153D] sm:text-3xl">
              Upcoming Training
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Verified start dates and class timings are posted here once
              confirmed by Technolangs.
            </p>

            <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-12">
              {/* Navigable Month Calendar (no fake scheduled dates) */}
              <div className="card-soft rounded-2xl p-5 md:col-span-5">
                <div className="flex items-center justify-between">
                  <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() => changeMonth(-1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] cursor-pointer"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <div className="text-sm font-semibold text-[#0B1F5C]">
                    {MONTH_NAMES[viewMonth]} {viewYear}
                  </div>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => changeMonth(1)}
                    className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] cursor-pointer"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="mt-3 grid grid-cols-7 text-center text-[11px] font-medium text-slate-400">
                  {WEEKDAYS.map((wd, idx) => (
                    <div key={`${wd}-${idx}`} className="py-1">
                      {wd}
                    </div>
                  ))}
                </div>

                <div className="mt-1 grid grid-cols-7 gap-y-1 text-center text-xs">
                  {calendarCells.map((day, idx) => {
                    if (day === null) return <div key={`empty-${idx}`} />;
                    const isToday =
                      day === today.getDate() &&
                      viewMonth === today.getMonth() &&
                      viewYear === today.getFullYear();
                    return (
                      <div
                        key={day}
                        aria-current={isToday ? 'date' : undefined}
                        className={`mx-auto flex h-8 w-8 items-center justify-center rounded-lg tabular-nums ${
                          isToday
                            ? 'bg-[#0B1F5C] font-bold text-white shadow-sm'
                            : 'text-slate-600'
                        }`}
                      >
                        {day}
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Clean Honest Schedule Status Card */}
              <div className="card-soft flex flex-col justify-between rounded-2xl p-6 md:col-span-7">
                <div>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1FC] text-[#4E5EE0]">
                    <CalendarClock className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <h3 className="mt-4 font-display text-xl font-bold text-[#07153D]">
                    Upcoming batches will be announced soon
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-600">
                    No unverified dates or timings are listed here. Select a
                    course below to prepare an admission inquiry for the next
                    available cohort.
                  </p>
                </div>

                <div className="mt-5 flex flex-wrap gap-2 border-t border-[#EDF0F9] pt-4">
                  {COURSES.map((course) => (
                    <button
                      key={course.id}
                      type="button"
                      onClick={() => onApplyCourse(course.title)}
                      className="rounded-full border border-[#D4DCF5] bg-[#F5F7FD] px-3.5 py-1.5 text-xs font-semibold text-[#0B1F5C] transition-colors hover:border-[#0B1F5C] hover:bg-[#0B1F5C] hover:text-white cursor-pointer"
                    >
                      {course.title}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Right: Action Required / Important Reminders */}
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-bold tracking-tight text-[#07153D] sm:text-3xl">
              Action Required
            </h2>
            <p className="mt-1 text-xs text-slate-600 sm:text-sm">
              Key next steps and quick links for prospective students.
            </p>

            <div className="mt-5 space-y-3">
              {ACTION_REQUIRED_NOTICES.map((notice) => (
                <button
                  key={notice.id}
                  type="button"
                  onClick={() =>
                    notice.coursePrefill
                      ? onApplyCourse(notice.coursePrefill)
                      : onNavigate(notice.targetSection)
                  }
                  className={`group flex w-full items-center justify-between gap-3 rounded-xl px-5 py-4 text-left transition-all duration-150 cursor-pointer ${
                    notice.urgent
                      ? 'border border-[#F2BAC7] bg-[#FAD1DA] text-[#07153D] shadow-[0_6px_18px_rgba(224,87,112,0.12)] hover:bg-[#F7C3CF]'
                      : 'card-soft card-soft-hover text-[#07153D]'
                  }`}
                >
                  <div>
                    <div className="text-sm font-bold leading-snug">
                      {notice.title}
                    </div>
                    <div
                      className={`mt-1 text-xs ${
                        notice.urgent ? 'text-[#6A1B2E]' : 'text-slate-500'
                      }`}
                    >
                      {notice.subtitle}
                    </div>
                  </div>
                  <ArrowRight
                    className={`h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 ${
                      notice.urgent ? 'text-[#8C1D3A]' : 'text-[#6E7FF3]'
                    }`}
                  />
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
