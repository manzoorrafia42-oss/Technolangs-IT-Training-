import { Code2, Megaphone, Palette, ShoppingBag } from 'lucide-react';
import { TRAINER_PROFILES, TrainerProfile } from '../data/siteData';
import { useReveal } from '../hooks/useReveal';

function getDepartmentIcon(iconKey: TrainerProfile['iconKey']) {
  switch (iconKey) {
    case 'code':
      return Code2;
    case 'megaphone':
      return Megaphone;
    case 'palette':
      return Palette;
    default:
      return ShoppingBag;
  }
}

export function TrainersSection() {
  const { ref, isVisible } = useReveal();

  return (
    <section
      id="trainers"
      className="border-b border-[#DCE2F3] bg-white py-12 lg:py-16"
    >
      <div
        ref={ref}
        className={`mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 reveal-ready ${
          isVisible ? 'is-visible' : ''
        }`}
      >
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold tracking-wide text-[#4E5EE0]">
              Our Trainers
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#07153D] sm:text-4xl">
              Faculty &amp; instructional tracks
            </h2>
          </div>
          <p className="max-w-md text-xs leading-relaxed text-slate-600 sm:text-sm">
            Verified individual trainer profiles, photos, and credentials will
            be published once confirmed by Technolangs administration.
          </p>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {TRAINER_PROFILES.map((dept) => {
            const Icon = getDepartmentIcon(dept.iconKey);
            return (
              <article
                key={dept.id}
                className="card-soft card-soft-hover group flex h-full flex-col rounded-2xl p-6"
              >
                <div className="flex items-center justify-between">
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EEF1FC] text-[#0B1F5C] transition-colors duration-200 group-hover:bg-[#0B1F5C] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.85} />
                  </div>
                  <span className="font-display text-sm font-bold text-[#6E7FF3] tabular-nums">
                    {dept.departmentCode}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-bold text-[#07153D]">
                  {dept.role}
                </h3>
                <p className="mt-1 text-xs font-medium text-[#4E5EE0]">
                  {dept.specialty}
                </p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">
                  {dept.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-[#EDF0F9] pt-4 text-xs text-slate-500">
                  {dept.focusAreas.map((area, idx) => (
                    <span key={area} className="inline-flex items-center gap-2">
                      <span>{area}</span>
                      {idx < dept.focusAreas.length - 1 && (
                        <span aria-hidden="true">·</span>
                      )}
                    </span>
                  ))}
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
