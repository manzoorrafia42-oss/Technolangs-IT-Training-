import { useCallback, useEffect, useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { AdmissionSection } from './components/AdmissionSection';
import { BookmarksFeedbackSection } from './components/BookmarksFeedbackSection';
import { ContactSection } from './components/ContactSection';
import { CourseDetailModal } from './components/CourseDetailModal';
import { CoursesSection } from './components/CoursesSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { TrainersSection } from './components/TrainersSection';
import { TrainingHubSection } from './components/TrainingHubSection';
import { WhyChooseUsSection } from './components/WhyChooseUsSection';
import { Course } from './data/siteData';

const TRACKED_SECTIONS = [
  'home',
  'schedule',
  'courses',
  'services',
  'about',
  'why-choose-us',
  'trainers',
  'testimonials',
  'gallery',
  'admissions',
  'contact',
  'bookmarks',
];

const BOOKMARKS_STORAGE_KEY = 'technolangs_bookmarks_v1';
const DEFAULT_BOOKMARKS = ['bm-training', 'bm-services', 'bm-helpdesk'];

export default function App() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [selectedCourseModal, setSelectedCourseModal] = useState<Course | null>(null);
  const [selectedAdmissionCourse, setSelectedAdmissionCourse] = useState<string>('');
  const [prefilledContactSubject, setPrefilledContactSubject] = useState<string>('');
  const [savedBookmarkIds, setSavedBookmarkIds] = useState<string[]>(() => {
    try {
      const raw = localStorage.getItem(BOOKMARKS_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) return parsed;
      }
    } catch {
      // Fallback to default bookmarks when storage is unavailable
    }
    return DEFAULT_BOOKMARKS;
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_STORAGE_KEY, JSON.stringify(savedBookmarkIds));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }, [savedBookmarkIds]);

  useEffect(() => {
    const observers: IntersectionObserver[] = [];

    TRACKED_SECTIONS.forEach((id) => {
      const el = document.getElementById(id);
      if (!el) return;
      const obs = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setActiveSection(id);
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0 }
      );
      obs.observe(el);
      observers.push(obs);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, []);

  const handleNavigate = useCallback((sectionId: string) => {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setActiveSection(sectionId);
  }, []);

  const handleApplyCourse = useCallback(
    (courseTitle: string) => {
      setSelectedAdmissionCourse(courseTitle);
      handleNavigate('admissions');
    },
    [handleNavigate]
  );

  const handleInquireService = useCallback(
    (serviceTitle: string) => {
      setPrefilledContactSubject(serviceTitle);
      handleNavigate('contact');
    },
    [handleNavigate]
  );

  const handleToggleBookmark = useCallback((id: string) => {
    setSavedBookmarkIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  }, []);

  return (
    <div className="min-h-screen overflow-x-clip bg-[#ECEEF8] text-[#0B1F5C]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-[#0B1F5C] focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
      >
        Skip to main content
      </a>

      <Navbar activeSection={activeSection} onNavigate={handleNavigate} />

      <main id="main-content">
        <HeroSection
          onNavigate={handleNavigate}
          onSelectCourse={setSelectedCourseModal}
          onInquireService={handleInquireService}
        />
        <TrainingHubSection
          onNavigate={handleNavigate}
          onApplyCourse={handleApplyCourse}
        />
        <CoursesSection
          onSelectCourse={setSelectedCourseModal}
          onApplyCourse={handleApplyCourse}
          savedBookmarkIds={savedBookmarkIds}
          onToggleBookmark={handleToggleBookmark}
        />
        <ServicesSection onInquireService={handleInquireService} />
        <AboutSection onNavigate={handleNavigate} />
        <WhyChooseUsSection />
        <TrainersSection />
        <TestimonialsSection onNavigate={handleNavigate} />
        <GallerySection />
        <AdmissionSection selectedCourse={selectedAdmissionCourse} />
        <ContactSection prefilledSubject={prefilledContactSubject} />
        <BookmarksFeedbackSection
          savedBookmarkIds={savedBookmarkIds}
          onToggleBookmark={handleToggleBookmark}
          onNavigate={handleNavigate}
          onApplyCourse={handleApplyCourse}
        />
      </main>

      <Footer onNavigate={handleNavigate} onApplyCourse={handleApplyCourse} />

      <CourseDetailModal
        course={selectedCourseModal}
        onClose={() => setSelectedCourseModal(null)}
        onApplyCourse={handleApplyCourse}
      />
    </div>
  );
}
