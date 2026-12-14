import { ArrowRight, CheckCircle2, Droplets, Expand, Lock, Sun, Wrench, X } from 'lucide-react';
import { useState } from 'react';
import { ENGINEERING_IMAGES, RenderSlide, SKETCHUP_RENDERS } from '../data/lagoonData';
import { AppPage } from './Navbar';

interface SpacesOverviewSectionProps {
  onNavigatePage: (page: AppPage, sectionHash?: string) => void;
}

export default function SpacesOverviewSection({ onNavigatePage }: SpacesOverviewSectionProps) {
  const [activeDeck, setActiveDeck] = useState<'lower' | 'upper'>('lower');
  const [lightboxSlide, setLightboxSlide] = useState<RenderSlide | null>(null);
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImgs((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="spaces" className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              03 · Two-Deck Living Spaces &amp; Full Render Gallery
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Step Aboard: Designed for Comfort First
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Deck living space switcher"
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-xs sm:inline-flex sm:w-auto sm:shrink-0"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeDeck === 'lower'}
              onClick={() => setActiveDeck('lower')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors sm:px-4 sm:whitespace-nowrap ${
                activeDeck === 'lower'
                  ? 'bg-[#DC2626] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              Lower Lounge Deck (18 m²)
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={activeDeck === 'upper'}
              onClick={() => setActiveDeck('upper')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors sm:px-4 sm:whitespace-nowrap ${
                activeDeck === 'upper'
                  ? 'bg-[#111827] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              Upper Sky-Bar Deck (12 m²)
            </button>
          </div>
        </div>

        {/* Clean Two-Deck Visual Card */}
        <div className="mt-8 grid grid-cols-1 items-stretch gap-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {activeDeck === 'lower' ? (
              <>
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.lowerLounge ? (
                    <img
                      src={ENGINEERING_IMAGES.portLoungeRender}
                      alt="Lower deck L-sofa lounge, galley pantry counter, and open lagoon access"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('lowerLounge')}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  ) : (
                    <div className="flex h-60 items-center justify-center p-6 text-center text-sm font-semibold text-white sm:h-72">
                      18 m² Lower Lounge &amp; L-Sofa Deck
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Shaded L-Sofa Lounge &amp; Pantry Access
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.lowerWashroom ? (
                    <img
                      src={ENGINEERING_IMAGES.lowerInteriorRender}
                      alt="Enclosed private washroom vanity basin, mirror, and galley preparation counter"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('lowerWashroom')}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  ) : (
                    <div className="flex h-60 items-center justify-center p-6 text-center text-sm font-semibold text-white sm:h-72">
                      Enclosed Washroom &amp; Galley Counter
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Private Washroom, Basin &amp; Pantry Counter
                  </div>
                </div>
              </>
            ) : (
              <>
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.upperSkybar ? (
                    <img
                      src={ENGINEERING_IMAGES.upperSkybarRender}
                      alt="Upper sky-bar deck with elevated counter, 3 bar stools, and 360 degree lagoon view"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('upperSkybar')}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  ) : (
                    <div className="flex h-60 items-center justify-center p-6 text-center text-sm font-semibold text-white sm:h-72">
                      12 m² Upper Sky-Bar Lounge
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Elevated Sky-Bar Counter &amp; Three Bar Stools
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.upperOverall ? (
                    <img
                      src={ENGINEERING_IMAGES.architecturalRender}
                      alt="Full twin-hull double-deck floating cruiser floating calmly near dry-zone lagoon shore"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('upperOverall')}
                      className="h-60 w-full object-cover sm:h-72"
                    />
                  ) : (
                    <div className="flex h-60 items-center justify-center p-6 text-center text-sm font-semibold text-white sm:h-72">
                      Twin-Hull Lagoon Sanctuary Overview
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Solar Canopy Roof &amp; Calm Lagoon Stability
                  </div>
                </div>
              </>
            )}
          </div>

          <div className="flex flex-col justify-between lg:col-span-5">
            {activeDeck === 'lower' ? (
              <div>
                <p className="text-xs font-bold text-[#DC2626]">
                  Main Social Deck · 18.0 m² Open Footprint
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                  Relaxed Lounge, Private Washroom &amp; Refreshment Pantry
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  With no noisy engines cluttering the floor, the entire 3.0 m × 6.0 m lower deck stays open for up to 10 guests—featuring a cushioned L-sofa, rear bench, enclosed marine toilet with vanity mirror, fresh-water pantry, and roll-down bamboo shades for instant sun cover.
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-zinc-100 pt-4">
                  {[
                    'Step straight onboard via side entrance and swim ladder',
                    'Fresh pressurized water at the wash basin & pantry sink',
                    'Quiet timber stairs lead safely up to the rooftop lounge',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-zinc-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ) : (
              <div>
                <p className="text-xs font-bold text-[#DC2626]">
                  Elevated Rooftop Lounge · 12.0 m² Shaded Viewpoint
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                  360° Mangrove Panoramas &amp; Whisper-Quiet Solar Bar
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                  Seated comfortably above the tree line, the covered 3.0 m × 4.0 m upper deck gives birdwatchers, families, and sunset guests unobstructed lagoon sightlines—equipped with a chilled mini-bar counter, bar stools, warm ambient lights, and full perimeter rails.
                </p>

                <ul className="mt-5 space-y-2.5 border-t border-zinc-100 pt-4">
                  {[
                    'Roof solar panels silently chill beverages with zero generator fumes',
                    'Surrounded by sturdy guardrails and warm evening deck lighting',
                    'Ideal elevation for wildlife photography and sunset dining',
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-xs font-medium text-zinc-700">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="mt-6 border-t border-zinc-200 pt-5">
              <button
                type="button"
                onClick={() => onNavigatePage('engineering', '#eng-structural')}
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#111827] px-5 py-3 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#DC2626]"
              >
                <span>Inspect Technical Blueprints &amp; Vessel Systems</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* All 11 Vessel Views & Lifestyle Preview — Visible At-a-Glance Gallery */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-zinc-100 pb-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
                Complete Architectural &amp; Lifestyle Gallery
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#111827]">
                All {SKETCHUP_RENDERS.length} Vessel Views — Promo, Interior, Deck &amp; Elevations
              </h3>
            </div>
            <p className="text-xs text-zinc-500">Tap any render to inspect full resolution</p>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
            {SKETCHUP_RENDERS.map((slide) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setLightboxSlide(slide)}
                className="group cursor-pointer overflow-hidden rounded-xl border border-zinc-200 bg-[#111827] text-left transition-all duration-150 hover:-translate-y-0.5 hover:border-[#DC2626]"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden">
                  <img
                    src={slide.src}
                    alt={slide.angleTitle}
                    referrerPolicy="no-referrer"
                    className="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
                  />
                  <span className="absolute right-2 bottom-2 inline-flex h-6 w-6 items-center justify-center rounded-md bg-[#111827]/80 text-white opacity-0 transition-opacity group-hover:opacity-100">
                    <Expand className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </div>
                <div className="px-3 py-2">
                  <p className="truncate text-xs font-bold text-white">{slide.label}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Dedicated Doorway Strip to the Engineering, Electrical, Security & Water Page */}
        <div className="mt-8 rounded-2xl border border-[#1F2937] bg-[#111827] p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-white/12 pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
                Dedicated Technical Dossier
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-white">
                Engineering, Electrical, Security &amp; Water Management
              </h3>
            </div>
            <button
              type="button"
              onClick={() => onNavigatePage('engineering', '#engineering')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-bold text-white whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C] sm:w-auto"
            >
              <span>Open Full Technical Page</span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                hash: '#eng-structural',
                icon: Wrench,
                title: 'Naval Engineering',
                metric: '5083 Aluminum · 8 Bays',
                desc: 'Hull scantlings, reserve buoyancy & 9-system spec table.',
              },
              {
                hash: '#eng-water',
                icon: Droplets,
                title: 'Water Management',
                metric: '620 L Zero-Discharge',
                desc: 'Dual 125 L fresh, 220 L grey & 150 L sealed blackwater.',
              },
              {
                hash: '#eng-electrical',
                icon: Sun,
                title: 'Solar & Electrical',
                metric: '900 W · 5.12 kWh Bank',
                desc: '25.6 V off-grid circuits, MPPT, inverter & sizing specs.',
              },
              {
                hash: '#eng-safety',
                icon: Lock,
                title: 'Security & Safety',
                metric: 'Locks · Alarms · 10 ISO',
                desc: 'Lockable hull bays, fire/bilge safety & SLTDA compliance.',
              },
            ].map((card) => {
              const Icon = card.icon;
              return (
                <button
                  key={card.hash}
                  type="button"
                  onClick={() => onNavigatePage('engineering', card.hash)}
                  className="group cursor-pointer rounded-xl border border-white/12 bg-white/[0.04] p-4 text-left transition-all duration-150 hover:border-[#EF4444]/70 hover:bg-white/[0.08]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#DC2626]/20 text-[#EF4444]">
                      <Icon className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-zinc-400 transition-transform group-hover:translate-x-0.5 group-hover:text-[#EF4444]"
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-3 font-display text-base font-bold text-white">{card.title}</p>
                  <p className="mt-0.5 font-mono-num text-[11px] font-semibold text-[#FCA5A5]">
                    {card.metric}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">{card.desc}</p>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Render Zoom Lightbox */}
      {lightboxSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#111827]/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={lightboxSlide.angleTitle}
          onClick={() => setLightboxSlide(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-zinc-700 bg-[#111827] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-white/10 px-5 py-3.5 text-white">
              <div>
                <p className="text-xs font-semibold text-[#EF4444]">{lightboxSlide.label}</p>
                <p className="text-sm font-bold">{lightboxSlide.angleTitle}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxSlide(null)}
                aria-label="Close render preview"
                className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-white/15 bg-white/10 text-white transition-colors hover:bg-[#DC2626]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <img
              src={lightboxSlide.src}
              alt={lightboxSlide.angleTitle}
              referrerPolicy="no-referrer"
              className="max-h-[75vh] w-full bg-[#090D16] object-contain"
            />
            <div className="border-t border-white/10 px-5 py-3 text-xs text-zinc-300">
              {lightboxSlide.caption}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
