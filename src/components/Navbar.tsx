import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  activeSection: string;
  onNavigate: (sectionId: string) => void;
}

const NAV_LINKS = [
  { id: 'schedule', label: 'Schedule' },
  { id: 'courses', label: 'Courses' },
  { id: 'services', label: 'Services' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
];

export function Navbar({ activeSection, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (id: string) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'border-b border-[#D8DFF4] bg-white/95 backdrop-blur-md shadow-[0_2px_16px_rgba(11,31,92,0.06)]'
          : 'border-b border-[#DDE2F2] bg-white/85 backdrop-blur-md'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-8 px-4 sm:px-6 lg:px-8">
        {/* Zone 1: Single-element brand wordmark */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('home');
          }}
          className="font-display text-xl font-bold tracking-tight text-[#0B1F5C] transition-colors hover:text-[#4E5EE0] whitespace-nowrap shrink-0"
        >
          Technolangs
        </a>

        {/* Zone 2: 5 concise single-line nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`nav-link-underline text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'is-active text-[#0B1F5C]'
                    : 'text-slate-600 hover:text-[#0B1F5C]'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleLinkClick('admissions')}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#0B1F5C] px-5 py-2 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#163182] whitespace-nowrap shrink-0 cursor-pointer"
          >
            Apply Now
          </button>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#D8DFF4] text-[#0B1F5C] transition-colors hover:bg-[#ECEEF8] md:hidden cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#D8DFF4] bg-white md:hidden">
          <nav
            aria-label="Mobile navigation"
            className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6"
          >
            {[
              ...NAV_LINKS,
              { id: 'trainers', label: 'Trainers' },
              { id: 'gallery', label: 'Gallery' },
              { id: 'bookmarks', label: 'Bookmarks & Feedback' },
            ].map((link) => (
              <a
                key={link.id}
                href={`#${link.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.id);
                }}
                className={`rounded-lg px-3 py-3 text-base font-medium transition-colors ${
                  activeSection === link.id
                    ? 'bg-[#ECEEF8] text-[#0B1F5C]'
                    : 'text-slate-700 hover:bg-[#F4F6FD] hover:text-[#0B1F5C]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <div className="mt-3 border-t border-[#E3E8F6] pt-3">
              <button
                type="button"
                onClick={() => handleLinkClick('admissions')}
                className="w-full rounded-full bg-[#0B1F5C] px-4 py-3 text-center text-sm font-semibold text-white transition-colors hover:bg-[#163182] cursor-pointer"
              >
                Apply Now
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
