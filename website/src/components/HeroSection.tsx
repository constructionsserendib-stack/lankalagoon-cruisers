import { ArrowDownRight, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { useState } from 'react';
import { COMPANY_NAME, SKETCHUP_RENDERS } from '../data/lagoonData';

const HERO_CREDENTIALS = [
  { label: 'Capacity & Margin', value: '10-Guest Capacity', detail: '12–15 person safety margin' },
  { label: 'Lagoon Protection', value: '100% Zero Discharge', detail: 'Sealed grey & blackwater tanks' },
  { label: 'Structural Alloy', value: 'Marine 5083 Aluminum', detail: '4 watertight bays per hull' },
  { label: 'Certification Path', value: 'SLTDA & ISO Compliant', detail: '10 marine & DGMS standards' },
];

function CatamaranRenderFallbackSvg({ angleTitle, slideId }: { angleTitle: string; slideId: string }) {
  const isBowView = slideId === 'bow-elevation';
  const isTopView = slideId === 'roof-plan';
  return (
    <svg
      viewBox="0 0 640 400"
      className="h-full w-full"
      role="img"
      aria-label={angleTitle}
    >
      <defs>
        <linearGradient id="skyBg" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#1F2937" />
          <stop offset="65%" stopColor="#111827" />
          <stop offset="100%" stopColor="#090D16" />
        </linearGradient>
      </defs>
      <rect width="640" height="400" fill="url(#skyBg)" />
      {/* Subtle architectural blueprint grid */}
      <g stroke="rgba(255,255,255,0.05)" strokeWidth="1">
        {Array.from({ length: 15 }).map((_, i) => (
          <line key={`v-${i}`} x1={(i + 1) * 40} y1="0" x2={(i + 1) * 40} y2="400" />
        ))}
        {Array.from({ length: 9 }).map((_, i) => (
          <line key={`h-${i}`} x1="0" y1={(i + 1) * 40} x2="640" y2={(i + 1) * 40} />
        ))}
      </g>

      {isBowView ? (
        <g>
          {/* Twin Hull Bow Section */}
          <path d="M210 230 Q210 315 245 322 Q280 315 280 230 Z" fill="#1F2937" stroke="#EF4444" strokeWidth="2" />
          <path d="M360 230 Q360 315 395 322 Q430 315 430 230 Z" fill="#1F2937" stroke="#EF4444" strokeWidth="2" />
          <rect x="200" y="218" width="240" height="14" rx="2" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="215" y="160" width="210" height="58" fill="rgba(146,64,14,0.65)" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="215" y="148" width="210" height="12" fill="#92400E" stroke="#FCA5A5" strokeWidth="1.5" />
          {/* Upper rails & solar pitched roof */}
          <rect x="220" y="108" width="200" height="40" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
          <polygon points="198,108 320,80 442,108" fill="#374151" stroke="#EF4444" strokeWidth="2" />
          <text x="320" y="355" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            3.00 m OVERALL BEAM · 2.20–2.30 m HULL SPACING
          </text>
        </g>
      ) : isTopView ? (
        <g>
          {/* Top Plan View */}
          <rect x="140" y="128" width="360" height="46" rx="22" fill="#1F2937" stroke="#EF4444" strokeWidth="2" />
          <rect x="140" y="226" width="360" height="46" rx="22" fill="#1F2937" stroke="#EF4444" strokeWidth="2" />
          <rect x="190" y="124" width="270" height="152" rx="6" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="195" y="128" width="210" height="144" rx="4" fill="#374151" stroke="#FCA5A5" strokeWidth="2" />
          <line x1="195" y1="200" x2="405" y2="200" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="5 4" />
          <text x="320" y="325" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontFamily="IBM Plex Mono, monospace">
            6.00 m × 3.00 m (18.0 m²) LOWER · 3.00 m × 4.00 m (12.0 m²) UPPER
          </text>
        </g>
      ) : (
        <g>
          {/* Side/Isometric 3D Double-Deck Profile */}
          <line x1="40" y1="292" x2="600" y2="292" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="6 4" />
          <path d="M120 264 H510 L495 314 Q315 322 135 314 Z" fill="#1F2937" stroke="#EF4444" strokeWidth="2" />
          <rect x="135" y="250" width="360" height="14" rx="2" fill="#92400E" stroke="#F59E0B" strokeWidth="1.5" />
          <rect x="165" y="168" width="165" height="82" fill="#78350F" stroke="#F59E0B" strokeWidth="1.5" />
          {Array.from({ length: 8 }).map((_, idx) => (
            <line key={idx} x1={178 + idx * 14} y1="176" x2={178 + idx * 14} y2="244" stroke="#F59E0B" strokeWidth="2" />
          ))}
          <line x1="330" y1="168" x2="418" y2="250" stroke="#FCA5A5" strokeWidth="4" />
          <line x1="330" y1="154" x2="418" y2="236" stroke="#E2E8F0" strokeWidth="2" />
          <rect x="422" y="216" width="66" height="34" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="436" y="226" width="44" height="24" rx="3" fill="#F8FAFC" opacity="0.85" />
          <rect x="155" y="156" width="220" height="12" rx="2" fill="#92400E" stroke="#FCA5A5" strokeWidth="1.5" />
          <rect x="160" y="114" width="210" height="42" fill="none" stroke="#E2E8F0" strokeWidth="1.5" />
          <rect x="235" y="124" width="70" height="32" fill="#B45309" stroke="#FCA5A5" strokeWidth="1.2" />
          <circle cx="220" cy="134" r="5" fill="#F8FAFC" />
          <circle cx="220" cy="148" r="5" fill="#F8FAFC" />
          <polygon points="140,104 265,84 390,104 390,112 140,112" fill="#374151" stroke="#EF4444" strokeWidth="2" />
          <line x1="165" y1="112" x2="165" y2="156" stroke="#F8FAFC" strokeWidth="3" />
          <line x1="365" y1="112" x2="365" y2="156" stroke="#F8FAFC" strokeWidth="3" />
        </g>
      )}
    </svg>
  );
}

export default function HeroSection() {
  const [activeSlideIdx, setActiveSlideIdx] = useState(0);
  const [failedSlides, setFailedSlides] = useState<Record<string, boolean>>({});

  const currentSlide = SKETCHUP_RENDERS[activeSlideIdx] ?? SKETCHUP_RENDERS[0];
  const isFailed = failedSlides[currentSlide.id];

  const handlePrev = () => {
    setActiveSlideIdx((prev) => (prev - 1 + SKETCHUP_RENDERS.length) % SKETCHUP_RENDERS.length);
  };

  const handleNext = () => {
    setActiveSlideIdx((prev) => (prev + 1) % SKETCHUP_RENDERS.length);
  };

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-zinc-200 bg-white pt-12 pb-16 text-[#111827] sm:pt-16 sm:pb-20"
    >
      {/* Subtle architectural hairline grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(220,38,38,0.035) 1px, transparent 1px), linear-gradient(to bottom, rgba(220,38,38,0.035) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Hero Proposition */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
                {COMPANY_NAME}
                <span className="mx-2 text-zinc-300" aria-hidden="true">
                  /
                </span>
                Sri Lanka Dry-Zone Lagoon Initiative
              </p>

              <h1 className="mt-4 max-w-xl text-balance font-display text-[clamp(2.25rem,3.8vw,3.4rem)] leading-[1.07] font-bold tracking-tight text-[#111827]">
                Own Sri Lanka’s Untapped Lagoons Without Buying Coastal Land
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-600 sm:text-[17px]">
                A 10-passenger, solar-assisted, 5083 marine-aluminum double-deck catamaran engineered to be towed—delivering zero-land-cost luxury charters, silent eco-cruises, and elevated sky-bar hospitality.
              </p>

              <p className="mt-6 border-t border-zinc-200 pt-5 font-mono-num text-xs leading-relaxed text-zinc-600">
                10-Guest Capacity (12–15 Margin)
                <span className="mx-2 text-[#DC2626]" aria-hidden="true">·</span>
                Zero Overboard Discharge
                <span className="mx-2 text-[#DC2626]" aria-hidden="true">·</span>
                Marine 5083 Aluminum
                <span className="mx-2 text-[#DC2626]" aria-hidden="true">·</span>
                SLTDA &amp; ISO
              </p>
            </div>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5">
              <a
                href="#why-choose-us"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white shadow-sm whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:w-auto"
              >
                <span>Explore Spaces &amp; Benefits</span>
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href="#build-cost"
                className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-zinc-300 bg-white px-5 py-3 text-sm font-semibold text-[#111827] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#DC2626] hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:w-auto"
              >
                <Layers className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                <span>View Build Cost &amp; BOM</span>
              </a>
            </div>
          </div>

          {/* Right Interactive Vessel Showcase & 3D CAD Carousel */}
          <div className="flex flex-col justify-between lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-zinc-200 bg-[#111827] shadow-lg">
              <div className="relative aspect-[16/9] w-full bg-[#18181B]">
                {!isFailed ? (
                  <img
                    src={currentSlide.src}
                    alt={currentSlide.angleTitle}
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedSlides((prev) => ({ ...prev, [currentSlide.id]: true }))
                    }
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <CatamaranRenderFallbackSvg
                    angleTitle={currentSlide.angleTitle}
                    slideId={currentSlide.id}
                  />
                )}

                <div className="pointer-events-none absolute inset-x-3 top-1/2 flex -translate-y-1/2 items-center justify-between">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous vessel showcase view"
                    className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#111827]/80 text-white backdrop-blur-md transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next vessel showcase view"
                    className="pointer-events-auto inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-[#111827]/80 text-white backdrop-blur-md transition-colors hover:border-[#DC2626] hover:bg-[#DC2626]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#111827]/95 via-[#111827]/65 to-transparent px-4 pt-12 pb-3.5">
                  <div className="flex items-baseline justify-between gap-3">
                    <p className="text-xs font-bold text-[#FCA5A5] sm:text-sm">
                      {currentSlide.angleTitle}
                    </p>
                    <span className="font-mono-num text-[11px] text-white/85 shrink-0">
                      {activeSlideIdx + 1} / {SKETCHUP_RENDERS.length}
                    </span>
                  </div>
                  <p className="mt-0.5 hidden text-xs text-zinc-200 sm:block">{currentSlide.caption}</p>
                </div>
              </div>

              <div className="grid grid-cols-4 gap-1.5 border-t border-white/10 bg-[#090D16] p-2.5 sm:grid-cols-6">
                {SKETCHUP_RENDERS.map((slide, idx) => {
                  const isActive = idx === activeSlideIdx;
                  return (
                    <button
                      key={slide.id}
                      type="button"
                      onClick={() => setActiveSlideIdx(idx)}
                      title={slide.angleTitle}
                      aria-label={`View ${slide.label}`}
                      className={`group relative cursor-pointer overflow-hidden rounded-lg border transition-all duration-150 ${
                        isActive
                          ? 'border-[#DC2626] ring-2 ring-[#DC2626]'
                          : 'border-white/15 opacity-75 hover:border-white/50 hover:opacity-100'
                      }`}
                    >
                      <div className="aspect-[16/10] w-full bg-[#18181B]">
                        <img
                          src={slide.src}
                          alt={slide.label}
                          referrerPolicy="no-referrer"
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <span
                        className={`block truncate px-1 py-0.5 text-center text-[9px] font-semibold ${
                          isActive ? 'bg-[#DC2626] text-white' : 'bg-[#111827] text-zinc-300'
                        }`}
                      >
                        {slide.label}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Credential Strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-[#FAFAFA] sm:grid-cols-2 sm:divide-y-0 sm:divide-x lg:grid-cols-4">
          {HERO_CREDENTIALS.map((item) => (
            <div key={item.label} className="px-5 py-4">
              <p className="text-xs font-semibold text-[#DC2626]">{item.label}</p>
              <p className="mt-1 font-mono-num text-lg font-semibold text-[#111827]">{item.value}</p>
              <p className="mt-0.5 text-xs text-zinc-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
