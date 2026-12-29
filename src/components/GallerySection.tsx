import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Expand, X } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';
import { SafeImage } from './SafeImage';

type GalleryFilter = 'All' | GalleryItem['category'];
const GALLERY_FILTERS: GalleryFilter[] = [
  'All',
  'Computer Labs',
  'Workshops',
  'Design & Dev',
  'E-Commerce',
];

export function GallerySection() {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const { ref, isVisible } = useReveal();

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const activeItem = activeIndex !== null ? visibleItems[activeIndex] : null;

  useEffect(() => {
    if (activeIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) =>
          prev === null ? null : (prev + 1) % visibleItems.length
        );
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + visibleItems.length) % visibleItems.length
        );
      }
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [activeIndex, visibleItems.length]);

  return (
    <section
      id="gallery"
      className="border-b border-[#DCE2F3] bg-white py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
              Campus &amp; Studio Gallery
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
              Inside our labs, workshops, and creative workspaces
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery images"
            className="flex flex-wrap items-center gap-2"
          >
            {GALLERY_FILTERS.map((cat) => {
              const active = filter === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => {
                    setFilter(cat);
                    setActiveIndex(null);
                  }}
                  className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#0B1F5C] text-white shadow-sm'
                      : 'border border-[#DCE2F3] bg-[#F5F7FD] text-[#0B1F5C] hover:border-[#6E7FF3]'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className="group relative flex flex-col overflow-hidden rounded-2xl border border-[#E1E6F5] bg-[#ECEEF8] text-left shadow-[0_6px_20px_rgba(11,31,92,0.06)] transition-all duration-200 hover:border-[#9AA9F6] hover:shadow-[0_12px_28px_rgba(11,31,92,0.12)] cursor-pointer"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <SafeImage
                  src={item.image}
                  alt={item.title}
                  fallbackTitle={item.title}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#060D21]/85 via-[#0B1F5C]/20 to-transparent" />
                <div className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#0B1F5C]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100">
                  <Expand className="h-4 w-4" />
                </div>
                <div className="absolute inset-x-0 bottom-0 p-5 text-white">
                  <div className="text-[11px] font-medium tracking-wide text-[#C7D2FE]">
                    {item.category}
                  </div>
                  <div className="mt-1 font-display text-lg font-bold leading-snug">
                    {item.title}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {activeItem && activeIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeItem.title}
          onClick={() => setActiveIndex(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#060D21]/90 p-4 backdrop-blur-sm"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-white/15 bg-[#0B1F5C] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-white/15 px-5 py-3.5 text-white">
              <div className="text-xs font-medium text-[#D0D9FA]">
                {activeItem.category} ·{' '}
                <span className="tabular-nums">
                  {activeIndex + 1} / {visibleItems.length}
                </span>
              </div>
              <button
                type="button"
                aria-label="Close lightbox"
                onClick={() => setActiveIndex(null)}
                className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 text-white/80 transition-colors hover:bg-white/10 hover:text-white cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="relative bg-[#060D21]">
              <SafeImage
                src={activeItem.image}
                alt={activeItem.title}
                fallbackTitle={activeItem.title}
                className="max-h-[65vh] w-full object-contain"
              />

              {visibleItems.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex(
                        (activeIndex - 1 + visibleItems.length) %
                          visibleItems.length
                      )
                    }
                    className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1F5C]/80 text-white transition-colors hover:bg-[#6E7FF3] cursor-pointer"
                  >
                    <ChevronLeft className="h-5 w-5" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() =>
                      setActiveIndex((activeIndex + 1) % visibleItems.length)
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#0B1F5C]/80 text-white transition-colors hover:bg-[#6E7FF3] cursor-pointer"
                  >
                    <ChevronRight className="h-5 w-5" />
                  </button>
                </>
              )}
            </div>

            <div className="p-5 sm:p-6 text-white">
              <h3 className="font-display text-xl font-bold">
                {activeItem.title}
              </h3>
              <p className="mt-1.5 text-sm text-[#D0D9FA]">
                {activeItem.caption}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
