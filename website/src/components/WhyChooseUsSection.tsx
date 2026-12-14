import { CheckCircle2, Droplets, Landmark, ShieldCheck, Ship, Sun, TrendingUp } from 'lucide-react';
import { useState } from 'react';
import { WHY_CHOOSE_PILLARS, WhyChoosePillar } from '../data/lagoonData';

type AudiencePerspective = 'investor' | 'guest';

function PillarIcon({ name, className }: { name: WhyChoosePillar['iconName']; className?: string }) {
  switch (name) {
    case 'landmark':
      return <Landmark className={className} aria-hidden="true" />;
    case 'ship':
      return <Ship className={className} aria-hidden="true" />;
    case 'shield':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'droplets':
      return <Droplets className={className} aria-hidden="true" />;
    case 'sun':
      return <Sun className={className} aria-hidden="true" />;
    case 'trending':
      return <TrendingUp className={className} aria-hidden="true" />;
  }
}

export default function WhyChooseUsSection() {
  const [perspective, setPerspective] = useState<AudiencePerspective>('investor');

  return (
    <section
      id="why-choose-us"
      className="relative border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Centerpiece Header + Interactive Audience Toggle */}
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              01 · Why Choose Us
            </p>
            <h2 className="mt-2 text-balance font-display text-4xl font-bold tracking-tight text-[#111827] sm:text-[2.75rem] sm:leading-[1.1]">
              Zero-Footprint Lagoon Luxury, Engineered to Marine Standards
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-zinc-600">
              Experience Sri Lanka&apos;s tranquil dry-zone lagoons aboard a custom-built, twin-hull marine aluminum sanctuary designed for ~10 guests (sized up to 12–15 persons with safety margin). Completely grid-independent with closed-loop water systems, an upper-deck mini bar, shaded lounge, pantry, and full washroom with zero overboard discharge.
            </p>
          </div>

          {/* Interactive Audience Perspective Switch */}
          <div
            role="group"
            aria-label="Select value perspective"
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-xs sm:inline-flex sm:w-auto sm:shrink-0"
          >
            <button
              type="button"
              onClick={() => setPerspective('investor')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-all duration-150 sm:px-4 sm:text-[13px] sm:whitespace-nowrap sm:shrink-0 ${
                perspective === 'investor'
                  ? 'bg-[#DC2626] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              For Investors &amp; Partners
            </button>
            <button
              type="button"
              onClick={() => setPerspective('guest')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-all duration-150 sm:px-4 sm:text-[13px] sm:whitespace-nowrap sm:shrink-0 ${
                perspective === 'guest'
                  ? 'bg-[#111827] text-white shadow-xs'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              For Charter Guests
            </button>
          </div>
        </div>

        {/* Asymmetric 12-Column Architectural Bento Grid */}
        <div className="mt-12 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-12">
          {WHY_CHOOSE_PILLARS.map((pillar, idx) => {
            const content = perspective === 'investor' ? pillar.investorAngle : pillar.guestAngle;
            const isHeroDarkCard = idx === 0;
            const isWideCard = idx === 0 || idx === 5;
            const colSpanClass = isWideCard ? 'lg:col-span-6' : 'lg:col-span-4';

            if (isHeroDarkCard) {
              return (
                <article
                  key={pillar.id}
                  className={`${colSpanClass} flex flex-col justify-between rounded-2xl border border-[#1F2937] bg-[#111827] p-7 text-white shadow-lg transition-all duration-200 hover:-translate-y-0.5`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-white/15 bg-white/8 text-[#EF4444]">
                        <PillarIcon name={pillar.iconName} className="h-5 w-5" />
                      </span>
                      <span className="font-mono-num text-xs font-semibold text-zinc-400">
                        Pillar {pillar.number}
                      </span>
                    </div>

                    <h3 className="mt-5 font-display text-2xl font-bold leading-snug text-white">
                      {pillar.title}
                    </h3>

                    <p className="mt-3 font-mono-num text-sm font-semibold text-[#FCA5A5]">
                      {content.headlineMetric}
                    </p>

                    <p className="mt-2.5 text-sm leading-relaxed text-zinc-300">{content.copy}</p>
                  </div>

                  <div className="mt-6 flex items-start gap-2.5 border-t border-white/12 pt-4">
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
                    <p className="text-xs font-medium text-zinc-200">{content.bullet}</p>
                  </div>
                </article>
              );
            }

            return (
              <article
                key={pillar.id}
                className={`${colSpanClass} flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-7 shadow-xs transition-all duration-200 hover:-translate-y-0.5 hover:border-[#DC2626]/45 hover:shadow-md`}
              >
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-100 bg-red-50 text-[#DC2626]">
                      <PillarIcon name={pillar.iconName} className="h-5 w-5" />
                    </span>
                    <span className="font-mono-num text-xs font-semibold text-zinc-400">
                      Pillar {pillar.number}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-xl font-bold leading-snug text-[#111827]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 font-mono-num text-sm font-semibold text-[#DC2626]">
                    {content.headlineMetric}
                  </p>

                  <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">{content.copy}</p>
                </div>

                <div className="mt-6 flex items-start gap-2.5 border-t border-zinc-100 pt-4">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#DC2626]" aria-hidden="true" />
                  <p className="text-xs font-medium text-zinc-700">{content.bullet}</p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Clean Architectural Summary Callout Strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-zinc-200 rounded-2xl border border-zinc-200 bg-white shadow-xs sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="p-6">
            <p className="text-xs font-semibold text-[#DC2626]">Hub-and-Spoke Scaling</p>
            <p className="mt-1.5 font-mono-num text-2xl font-bold text-[#111827]">1 Tug → 5 Units</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              One small motorized boat tows, provisions, and runs guest shuttles across an entire lagoon fleet.
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold text-[#DC2626]">Zero-Discharge Compliance</p>
            <p className="mt-1.5 font-mono-num text-2xl font-bold text-[#111827]">620 L Total Tankage</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              250 L pressurized fresh water + 220 L greywater + 150 L sealed blackwater retention.
            </p>
          </div>
          <div className="p-6">
            <p className="text-xs font-semibold text-[#DC2626]">Marine Aluminum Longevity</p>
            <p className="mt-1.5 font-mono-num text-2xl font-bold text-[#111827]">5083-H116 / H321</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              100% recyclable eco-hull with zero resin VOCs, copper-free bottom coat, and 4 watertight bays per hull.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
