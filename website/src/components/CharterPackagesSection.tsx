import { ArrowRight, CheckCircle2, Compass } from 'lucide-react';
import { useState } from 'react';
import { CHARTER_PACKAGES, CharterPackage } from '../data/lagoonData';

interface CharterPackagesSectionProps {
  onInquirePackage: (pkg: CharterPackage) => void;
}

export default function CharterPackagesSection({
  onInquirePackage,
}: CharterPackagesSectionProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="experiences" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              02 · Curated Day-Out Charter Packages
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Three High-Demand Guest Experiences Per Vessel Per Day
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Structured around calm morning wildlife windows, shaded midday family charters, and elevated upper-deck sunset sundowners.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-3">
          {CHARTER_PACKAGES.map((pkg) => {
            const hasFailed = failedImages[pkg.id];
            return (
              <article
                key={pkg.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-[#FAFAFA] shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/40 hover:shadow-md"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#111827]">
                    {!hasFailed ? (
                      <img
                        src={pkg.imageSrc}
                        alt={pkg.imageAlt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({ ...prev, [pkg.id]: true }))
                        }
                        className="h-full w-full object-cover"
                      />
                    ) : (
                      <div className="flex h-full flex-col items-center justify-center p-6 text-center text-white">
                        <Compass className="h-9 w-9 text-[#EF4444]" aria-hidden="true" />
                        <p className="mt-2 font-mono-num text-xs font-semibold text-[#FCA5A5]">
                          {pkg.timeWindow}
                        </p>
                        <p className="mt-1 font-display text-2xl font-bold">{pkg.title}</p>
                      </div>
                    )}
                  </div>

                  <div className="p-6">
                    <p className="font-mono-num text-xs font-semibold text-[#DC2626]">
                      {pkg.timeWindow}
                      <span className="mx-2 text-zinc-300" aria-hidden="true">
                        ·
                      </span>
                      {pkg.idealGuests}
                    </p>

                    <h3 className="mt-2 font-display text-2xl font-bold leading-snug text-[#111827]">
                      {pkg.title}
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                      {pkg.description}
                    </p>

                    <ul className="mt-4 space-y-1.5 border-t border-zinc-200 pt-4">
                      {pkg.highlights.map((item) => (
                        <li key={item} className="flex items-center gap-2 text-xs font-medium text-zinc-700">
                          <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-zinc-200 bg-white px-6 py-4">
                  <div>
                    <p className="text-[11px] font-semibold text-zinc-500">Charter Window</p>
                    <p className="font-mono-num text-xs font-bold text-[#111827]">
                      {pkg.timeWindow}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onInquirePackage(pkg)}
                    className="inline-flex min-h-[40px] cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C]"
                  >
                    <span>Inquire</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
