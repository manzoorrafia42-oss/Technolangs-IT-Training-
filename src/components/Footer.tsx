import { ArrowUp } from 'lucide-react';
import { CONTACT_INFO, COURSES } from '../data/siteData';

interface FooterProps {
  onNavigate: (sectionId: string) => void;
  onApplyCourse: (courseTitle: string) => void;
}

export function Footer({ onNavigate, onApplyCourse }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#060D21] text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-12">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          <div>
            <a
              href="#home"
              onClick={(e) => {
                e.preventDefault();
                onNavigate('home');
              }}
              className="font-display text-2xl font-bold tracking-tight text-white transition-colors hover:text-[#A5B4FC]"
            >
              Technolangs
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-slate-400">
              IT Training Institute &amp; Software House in D-Ground, Faisalabad,
              Pakistan. Practical technology learning and digital engineering.
            </p>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Institute
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[
                { id: 'schedule', label: 'Upcoming Training' },
                { id: 'about', label: 'About Us' },
                { id: 'services', label: 'Software Services' },
                { id: 'trainers', label: 'Our Trainers' },
                { id: 'gallery', label: 'Campus Gallery' },
                { id: 'bookmarks', label: 'Bookmarks & Feedback' },
              ].map((link) => (
                <li key={link.id}>
                  <a
                    href={`#${link.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      onNavigate(link.id);
                    }}
                    className="text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Training Courses
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COURSES.map((course) => (
                <li key={course.id}>
                  <button
                    type="button"
                    onClick={() => onApplyCourse(course.title)}
                    className="text-left text-slate-400 transition-colors hover:text-[#A5B4FC] cursor-pointer"
                  >
                    {course.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="font-display text-sm font-bold text-white">
              Location &amp; Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-400">
              <p>
                {CONTACT_INFO.addressLine1}
                <br />
                {CONTACT_INFO.addressLine2}
              </p>
              <p className="tabular-nums">{CONTACT_INFO.phonePlaceholder}</p>
              <p>{CONTACT_INFO.emailPlaceholder}</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="mt-4 text-sm font-semibold text-[#A5B4FC] transition-colors hover:text-white cursor-pointer"
            >
              View Location &amp; Inquiries
            </button>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
          <p className="text-xs text-slate-400">
            © {year} {CONTACT_INFO.instituteName}. Unverified details are marked
            as pending confirmation.
          </p>

          <button
            type="button"
            onClick={() => onNavigate('home')}
            aria-label="Back to top"
            className="inline-flex items-center gap-1.5 rounded-full border border-white/15 px-3.5 py-1.5 text-xs font-medium text-slate-300 transition-colors hover:border-white/35 hover:text-white whitespace-nowrap shrink-0 cursor-pointer"
          >
            Back to Top
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}
