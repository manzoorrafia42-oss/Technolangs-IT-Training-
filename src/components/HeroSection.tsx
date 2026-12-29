import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Bookmark,
  BookOpen,
  Briefcase,
  CalendarDays,
  GraduationCap,
  Headphones,
  Images,
  Search,
  Send,
  Users,
  X,
} from 'lucide-react';
import { COURSES, Course, HERO_IMAGE, SERVICES } from '../data/siteData';
import { SafeImage } from './SafeImage';

interface HeroSectionProps {
  onNavigate: (sectionId: string) => void;
  onSelectCourse: (course: Course) => void;
  onInquireService: (serviceTitle: string) => void;
}

const QUICK_ACCESS_TILES = [
  { id: 'courses', label: 'Our Courses', icon: GraduationCap, bg: 'text-[#4E5EE0]' },
  { id: 'admissions', label: 'Admissions', icon: BookOpen, bg: 'text-[#1D3F9E]' },
  { id: 'services', label: 'Software House', icon: Briefcase, bg: 'text-[#0B1F5C]' },
  { id: 'schedule', label: 'Schedule', icon: CalendarDays, bg: 'text-[#6E7FF3]' },
  { id: 'gallery', label: 'Lab Gallery', icon: Images, bg: 'text-[#3962D6]' },
  { id: 'trainers', label: 'Our Trainers', icon: Users, bg: 'text-[#4E5EE0]' },
  { id: 'bookmarks', label: 'Bookmarks', icon: Bookmark, bg: 'text-[#0B1F5C]' },
  { id: 'contact', label: 'Contact Desk', icon: Headphones, bg: 'text-[#4E5EE0]' },
];

export function HeroSection({
  onNavigate,
  onSelectCourse,
  onInquireService,
}: HeroSectionProps) {
  const [query, setQuery] = useState('');
  const [searchFocused, setSearchFocused] = useState(false);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];

    const matchedCourses = COURSES.filter(
      (c) =>
        c.title.toLowerCase().includes(q) ||
        c.category.toLowerCase().includes(q) ||
        c.shortDescription.toLowerCase().includes(q)
    ).map((c) => ({
      id: `c-${c.id}`,
      title: c.title,
      kind: 'Course',
      detail: c.category,
      action: () => onSelectCourse(c),
    }));

    const matchedServices = SERVICES.filter(
      (s) =>
        s.title.toLowerCase().includes(q) ||
        s.description.toLowerCase().includes(q)
    ).map((s) => ({
      id: `s-${s.id}`,
      title: s.title,
      kind: 'Software Service',
      detail: 'Software House',
      action: () => onInquireService(s.title),
    }));

    return [...matchedCourses, ...matchedServices].slice(0, 6);
  }, [query, onSelectCourse, onInquireService]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchResults.length > 0) {
      searchResults[0].action();
      setQuery('');
      setSearchFocused(false);
    } else if (query.trim()) {
      onNavigate('courses');
      setSearchFocused(false);
    }
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[#DCE2F3] bg-[#ECEEF8] bg-linear-to-br from-[#F2F4FC] via-[#E8ECFA] to-[#DCE3FA]"
    >
      {/* Decorative soft periwinkle orbs & dot matrix matching reference palette */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-linear-to-br from-[#7B8DF5]/55 to-[#5C6FEF]/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-10 left-[46%] h-40 w-40 rounded-full bg-linear-to-tr from-[#6E7FF3]/40 to-[#A6B2FB]/35"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-6 top-56 hidden h-20 w-16 bg-dot-matrix opacity-70 lg:block"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-8 right-6 hidden h-16 w-16 bg-dot-matrix opacity-60 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8 lg:pb-12 lg:pt-12">
        {/* Main Hero Split */}
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-8">
          {/* Left Copy & Search Hub */}
          <div className="relative z-10 lg:col-span-6">
            <p className="inline-flex items-center gap-2 rounded-md bg-white/85 px-3 py-1.5 text-xs font-semibold tracking-wide text-[#0B1F5C] shadow-sm shadow-[#0B1F5C]/5 border border-white">
              <GraduationCap className="h-3.5 w-3.5 text-[#4E5EE0]" />
              Technolangs · D-Ground, Faisalabad
            </p>

            <h1 className="mt-5 font-display text-[clamp(2.3rem,4.6vw,3.75rem)] font-bold leading-[1.08] tracking-tight text-[#07153D]">
              Build Your Future with Technology
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#33446D] sm:text-base">
              Welcome to Technolangs IT Training Institute &amp; Software House.
              Your central hub in Faisalabad for practical IT courses, workshops,
              and modern software engineering services.
            </p>

            {/* Interactive Search Bar (matching reference hub style) */}
            <div className="relative mt-6 max-w-lg">
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-full border border-white bg-white px-4 py-2 shadow-[0_8px_24px_rgba(11,31,92,0.08)] transition-shadow focus-within:ring-2 focus-within:ring-[#6E7FF3]/50"
              >
                <Search className="h-4 w-4 shrink-0 text-[#6E7FF3]" />
                <input
                  type="text"
                  value={query}
                  onFocus={() => setSearchFocused(true)}
                  onBlur={() => setTimeout(() => setSearchFocused(false), 180)}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search courses, SEO, Shopify, software services..."
                  aria-label="Search Technolangs courses and services"
                  className="mx-3 w-full bg-transparent text-sm text-[#0B1F5C] placeholder:text-slate-400 focus:outline-none"
                />
                {query && (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => setQuery('')}
                    className="mr-1 inline-flex h-7 w-7 items-center justify-center rounded-full text-slate-400 hover:bg-slate-100 hover:text-[#0B1F5C] cursor-pointer"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
                <button
                  type="submit"
                  aria-label="Submit search"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ECEEF8] text-[#0B1F5C] transition-colors hover:bg-[#0B1F5C] hover:text-white cursor-pointer"
                >
                  <Send className="h-3.5 w-3.5" />
                </button>
              </form>

              {searchFocused && query.trim() && (
                <div className="absolute left-0 right-0 top-full z-30 mt-2 overflow-hidden rounded-2xl border border-[#DCE2F3] bg-white shadow-xl shadow-[#0B1F5C]/12">
                  {searchResults.length > 0 ? (
                    <ul className="divide-y divide-[#F0F2FA]">
                      {searchResults.map((res) => (
                        <li key={res.id}>
                          <button
                            type="button"
                            onMouseDown={(e) => {
                              e.preventDefault();
                              res.action();
                              setQuery('');
                              setSearchFocused(false);
                            }}
                            className="flex w-full items-center justify-between px-4 py-3 text-left transition-colors hover:bg-[#F4F6FD] cursor-pointer"
                          >
                            <div>
                              <div className="text-sm font-semibold text-[#0B1F5C]">
                                {res.title}
                              </div>
                              <div className="text-xs text-slate-500">
                                {res.kind} · {res.detail}
                              </div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-[#6E7FF3]" />
                          </button>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <div className="px-4 py-3 text-xs text-slate-500">
                      No exact match found. Try searching &ldquo;Web&rdquo;,
                      &ldquo;SEO&rdquo;, &ldquo;Shopify&rdquo;, or &ldquo;Design&rdquo;.
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3.5">
              <button
                type="button"
                onClick={() => onNavigate('courses')}
                className="inline-flex items-center gap-2 rounded-full bg-[#0B1F5C] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#163182] whitespace-nowrap shrink-0 cursor-pointer"
              >
                Explore Courses
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('admissions')}
                className="inline-flex items-center rounded-full border border-[#C6D0F0] bg-white/90 px-6 py-2.5 text-sm font-semibold text-[#0B1F5C] transition-colors hover:border-[#6E7FF3] hover:bg-white whitespace-nowrap shrink-0 cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </div>

          {/* Right Curved Framed Photo */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto overflow-hidden rounded-[2rem] border-4 border-white/90 bg-[#0B1F5C] shadow-[0_18px_50px_rgba(11,31,92,0.16)] lg:rounded-bl-[5rem]">
              <SafeImage
                src={HERO_IMAGE}
                alt="Students collaborating inside the Technolangs IT training computer lab"
                fallbackTitle="Technolangs Training Lab"
                loading="eager"
                className="aspect-[16/10] w-full object-cover"
              />
              <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-linear-to-t from-[#060D21]/80 to-transparent" />
              <div className="pointer-events-none absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs font-medium text-white">
                <span>5 Core Courses · 5 Software Services</span>
                <span className="hidden sm:inline text-[#C9D3FC]">
                  Lab-First Training
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* 8-Tile Frosted Quick-Access Strip (matching reference hub tiles) */}
        <div className="relative z-10 mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-8">
          {QUICK_ACCESS_TILES.map((tile) => {
            const Icon = tile.icon;
            return (
              <button
                key={tile.id}
                type="button"
                onClick={() => onNavigate(tile.id)}
                className="group flex flex-col items-center justify-center rounded-2xl border border-white/85 bg-white/75 px-3 py-4 text-center backdrop-blur-md shadow-[0_6px_18px_rgba(11,31,92,0.06)] transition-all duration-150 hover:-translate-y-0.5 hover:bg-white hover:shadow-[0_10px_24px_rgba(11,31,92,0.11)] cursor-pointer"
              >
                <span
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#F2F4FC] transition-colors group-hover:bg-[#E4E9FB] ${tile.bg}`}
                >
                  <Icon className="h-5 w-5" strokeWidth={1.85} />
                </span>
                <span className="mt-2.5 text-xs font-semibold leading-tight text-[#0B1F5C]">
                  {tile.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
}
