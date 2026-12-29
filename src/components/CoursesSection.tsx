import { useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  Code2,
  Megaphone,
  Palette,
  Search,
  ShoppingBag,
} from 'lucide-react';
import { COURSES, Course } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

interface CoursesSectionProps {
  onSelectCourse: (course: Course) => void;
  onApplyCourse: (courseTitle: string) => void;
  savedBookmarkIds: string[];
  onToggleBookmark: (id: string) => void;
}

type CourseFilter = 'All' | Course['category'];
const FILTERS: CourseFilter[] = [
  'All',
  'Development',
  'Marketing',
  'Design & Commerce',
];

const COURSE_TO_BOOKMARK_ID: Record<string, string> = {
  'web-development': 'bm-web',
  'digital-marketing': 'bm-marketing',
  seo: 'bm-seo',
  'graphic-designing': 'bm-design',
  'shopify-dropshipping': 'bm-shopify',
};

function getCourseIcon(id: string) {
  switch (id) {
    case 'web-development':
      return Code2;
    case 'digital-marketing':
      return Megaphone;
    case 'seo':
      return Search;
    case 'graphic-designing':
      return Palette;
    default:
      return ShoppingBag;
  }
}

export function CoursesSection({
  onSelectCourse,
  onApplyCourse,
  savedBookmarkIds,
  onToggleBookmark,
}: CoursesSectionProps) {
  const [filter, setFilter] = useState<CourseFilter>('All');
  const { ref, isVisible } = useReveal();

  const filteredCourses =
    filter === 'All'
      ? COURSES
      : COURSES.filter((course) => course.category === filter);

  return (
    <section
      id="courses"
      className="border-b border-[#DCE2F3] bg-[#F5F7FD] py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
            Courses for your career path
          </h2>
          <div className="mx-auto mt-3 h-1 w-28 rounded-full bg-[#6E7FF3]" />
          <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
            Structured, hands-on training tracks designed for students,
            freelancers, and aspiring digital professionals.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Filter courses by category"
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
        >
          {FILTERS.map((item) => {
            const active = filter === item;
            const label = item === 'All' ? 'All Courses' : item;
            return (
              <button
                key={item}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setFilter(item)}
                className={`rounded-full px-5 py-2 text-xs font-semibold transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#0B1F5C] text-white shadow-[0_6px_16px_rgba(11,31,92,0.18)]'
                    : 'border border-[#DCE2F3] bg-white text-[#0B1F5C] hover:border-[#6E7FF3] hover:bg-[#F2F4FC]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {filteredCourses.map((course) => {
            const Icon = getCourseIcon(course.id);
            const bmId = COURSE_TO_BOOKMARK_ID[course.id];
            const isBookmarked = bmId ? savedBookmarkIds.includes(bmId) : false;

            return (
              <article
                key={course.id}
                className="card-soft card-soft-hover group flex flex-col overflow-hidden rounded-2xl p-3"
              >
                <div className="relative overflow-hidden rounded-xl bg-[#E8ECFB]">
                  <SafeImage
                    src={course.image || ''}
                    alt={`${course.title} training workspace at Technolangs`}
                    fallbackTitle={course.title}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  {bmId && (
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(bmId)}
                      aria-label={
                        isBookmarked
                          ? `Remove ${course.title} from bookmarks`
                          : `Bookmark ${course.title}`
                      }
                      className={`absolute right-2.5 top-2.5 inline-flex h-8 w-8 items-center justify-center rounded-full shadow-sm backdrop-blur-md transition-colors cursor-pointer ${
                        isBookmarked
                          ? 'bg-[#0B1F5C] text-white'
                          : 'bg-white/90 text-[#0B1F5C] hover:bg-white'
                      }`}
                    >
                      <Bookmark
                        className="h-4 w-4"
                        fill={isBookmarked ? 'currentColor' : 'none'}
                      />
                    </button>
                  )}
                </div>

                <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-4">
                  <div className="flex items-center gap-2 text-xs font-medium text-[#4E5EE0]">
                    <Icon className="h-3.5 w-3.5" strokeWidth={2} />
                    <span>{course.category}</span>
                    <span className="text-slate-300" aria-hidden="true">
                      ·
                    </span>
                    <span className="text-slate-500">Schedule on request</span>
                  </div>

                  <h3 className="mt-2 font-display text-xl font-bold text-[#0B1F5C]">
                    {course.title}
                  </h3>

                  <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
                    {course.shortDescription}
                  </p>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#EDF0F9] pt-4">
                    <button
                      type="button"
                      onClick={() => onSelectCourse(course)}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0B1F5C] transition-colors hover:text-[#4E5EE0] whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Learn More
                      <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => onApplyCourse(course.title)}
                      className="rounded-full bg-[#ECEEF8] px-3.5 py-1.5 text-xs font-semibold text-[#0B1F5C] transition-colors hover:bg-[#0B1F5C] hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <p className="mt-6 text-center text-xs text-slate-500">
          Course fees, batch timings, and exact durations are confirmed directly
          by the Technolangs admissions office upon inquiry.
        </p>
      </div>
    </section>
  );
}
