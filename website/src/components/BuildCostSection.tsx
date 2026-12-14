import { ArrowUpRight, CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { useState } from 'react';
import {
  BATCH_UNIT_BUILD_COST_LKR,
  BUILD_COST_LINE_ITEMS,
  LKR_PER_USD,
  SHARED_TUG_COST_LKR,
  SINGLE_UNIT_BUILD_COST_LKR,
} from '../data/lagoonData';

interface BuildCostSectionProps {
  onRequestBuildBreakdown: (summary: string) => void;
}

function RetractableShadePreviewSvg({ shadesDown }: { shadesDown: boolean }) {
  return (
    <svg
      viewBox="0 0 480 260"
      className="h-auto w-full rounded-xl border border-zinc-800 bg-[#111827]"
      role="img"
      aria-label={
        shadesDown
          ? 'Double-deck catamaran with lightweight bamboo and timber side shades rolled down for sun and breeze protection'
          : 'Double-deck catamaran with lightweight bamboo and timber side shades rolled up for open 360 degree lagoon views'
      }
    >
      <rect width="480" height="260" fill="#111827" />
      <line x1="20" y1="212" x2="460" y2="212" stroke="#EF4444" strokeWidth="1.5" strokeDasharray="6 4" />

      {/* Twin Aluminum Hull */}
      <path d="M88 190 H392 L380 228 Q240 234 100 228 Z" fill="#1F2937" stroke="#EF4444" strokeWidth="1.8" />
      {/* Lower Deck Platform */}
      <rect x="98" y="178" width="284" height="12" rx="2" fill="#92400E" stroke="#F59E0B" strokeWidth="1.2" />

      {/* Lower Deck Columns & Roof / Upper Deck Support */}
      <rect x="116" y="106" width="6" height="72" fill="#E2E8F0" />
      <rect x="240" y="106" width="6" height="72" fill="#E2E8F0" />
      <rect x="358" y="106" width="6" height="72" fill="#E2E8F0" />
      <rect x="108" y="98" width="264" height="10" rx="2" fill="#92400E" stroke="#FCA5A5" strokeWidth="1.2" />

      {/* Upper Sky-Bar Columns & Pitched Solar Roof */}
      <rect x="128" y="42" width="5" height="56" fill="#E2E8F0" />
      <rect x="348" y="42" width="5" height="56" fill="#E2E8F0" />
      <polygon points="104,42 240,22 376,42 376,48 104,48" fill="#374151" stroke="#EF4444" strokeWidth="1.5" />

      {/* Lower Deck Bamboo / Timber Roll-Up Shade */}
      {shadesDown ? (
        <g>
          {/* Rolled down woven bamboo slats on lower deck */}
          <rect x="124" y="108" width="114" height="62" rx="3" fill="#D97706" fillOpacity="0.88" stroke="#FCD34D" strokeWidth="1.2" />
          {Array.from({ length: 9 }).map((_, idx) => (
            <line
              key={`l-slat-${idx}`}
              x1="126"
              y1={114 + idx * 6.5}
              x2="236"
              y2={114 + idx * 6.5}
              stroke="#78350F"
              strokeWidth="1.4"
            />
          ))}
          <rect x="248" y="108" width="108" height="62" rx="3" fill="#D97706" fillOpacity="0.88" stroke="#FCD34D" strokeWidth="1.2" />
          {Array.from({ length: 9 }).map((_, idx) => (
            <line
              key={`r-slat-${idx}`}
              x1="250"
              y1={114 + idx * 6.5}
              x2="354"
              y2={114 + idx * 6.5}
              stroke="#78350F"
              strokeWidth="1.4"
            />
          ))}
          {/* Upper sky-bar side shade rolled halfway down */}
          <rect x="135" y="48" width="210" height="34" rx="3" fill="#D97706" fillOpacity="0.85" stroke="#FCD34D" strokeWidth="1.2" />
          {Array.from({ length: 5 }).map((_, idx) => (
            <line
              key={`u-slat-${idx}`}
              x1="137"
              y1={53 + idx * 6}
              x2="343"
              y2={53 + idx * 6}
              stroke="#78350F"
              strokeWidth="1.4"
            />
          ))}
        </g>
      ) : (
        <g>
          {/* Compact rolled-up bamboo cylinders neatly stowed at top */}
          <rect x="124" y="108" width="114" height="10" rx="5" fill="#F59E0B" stroke="#FCD34D" strokeWidth="1.2" />
          <rect x="248" y="108" width="108" height="10" rx="5" fill="#F59E0B" stroke="#FCD34D" strokeWidth="1.2" />
          <rect x="135" y="48" width="210" height="9" rx="4.5" fill="#F59E0B" stroke="#FCD34D" strokeWidth="1.2" />
        </g>
      )}

      {/* Lower & Upper Safety Railings */}
      <line x1="116" y1="146" x2="364" y2="146" stroke="#CBD5E1" strokeWidth="1.4" />
      <line x1="116" y1="162" x2="364" y2="162" stroke="#CBD5E1" strokeWidth="1.4" />
      <line x1="128" y1="74" x2="353" y2="74" stroke="#CBD5E1" strokeWidth="1.4" />

      <text x="240" y="248" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontFamily="IBM Plex Mono, monospace">
        {shadesDown
          ? 'SHADES DOWN · BLOCKS GLARE, SPRAY & EVENING WIND'
          : 'SHADES ROLLED UP · 360° OPEN LAGOON PANORAMA'}
      </text>
    </svg>
  );
}

export default function BuildCostSection({ onRequestBuildBreakdown }: BuildCostSectionProps) {
  const [buildMode, setBuildMode] = useState<'single' | 'batch'>('single');
  const [includeTug, setIncludeTug] = useState<boolean>(false);
  const [shadesDown, setShadesDown] = useState<boolean>(true);

  const unitCostLkr =
    buildMode === 'single' ? SINGLE_UNIT_BUILD_COST_LKR : BATCH_UNIT_BUILD_COST_LKR;
  const totalWithOptionalTugLkr = unitCostLkr + (includeTug ? SHARED_TUG_COST_LKR : 0);
  const unitCostUsd = Math.round(unitCostLkr / LKR_PER_USD);
  const totalWithTugUsd = Math.round(totalWithOptionalTugLkr / LKR_PER_USD);

  const formatLkr = (n: number) => `LKR ${n.toLocaleString('en-US')}`;

  return (
    <section
      id="build-cost"
      className="border-b border-zinc-200 bg-[#FAFAFA] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              05 · Economical Investor CapEx &amp; Turnkey BOM
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Affordable Vessel Build Cost &amp; Lightweight Bamboo Side Shades
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-zinc-600">
              Calculated directly from the 5083 marine-aluminum hull scantlings, 620 L zero-discharge plumbing, Option A 900 W solar kit, ISO safety layout, and local Sri Lankan marine yard fabrication.
            </p>
          </div>

          <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-white p-1 shadow-xs sm:inline-flex sm:w-auto sm:shrink-0">
            <button
              type="button"
              onClick={() => setBuildMode('single')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors sm:px-3.5 sm:whitespace-nowrap ${
                buildMode === 'single'
                  ? 'bg-[#111827] text-white'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              1-Unit Pilot Build
            </button>
            <button
              type="button"
              onClick={() => setBuildMode('batch')}
              className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors sm:px-3.5 sm:whitespace-nowrap ${
                buildMode === 'batch'
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-600 hover:text-[#111827]'
              }`}
            >
              3–5 Unit Batch (-9.3%)
            </button>
          </div>
        </div>

        {/* Main Split: BOM Cost Table + Retractable Bamboo Shades Showcase */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Itemized Cost Breakdown */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-7">
            <div>
              {/* Total Summary Strip */}
              <div className="flex flex-wrap items-center justify-between gap-4 rounded-xl bg-[#111827] p-5 text-white">
                <div>
                  <p className="text-xs font-semibold text-[#EF4444]">
                    {buildMode === 'single'
                      ? 'Turnkey Single Cruiser Build Cost'
                      : 'Batch Per-Cruiser Build Cost (3–5 Units)'}
                  </p>
                  <p className="mt-1 font-mono-num text-3xl font-bold text-white">
                    {formatLkr(unitCostLkr)}
                  </p>
                  <p className="mt-0.5 font-mono-num text-xs text-zinc-300">
                    ~USD {unitCostUsd.toLocaleString('en-US')} per 10-passenger vessel (at LKR {LKR_PER_USD}/USD)
                  </p>
                </div>

                <div className="w-full text-left sm:w-auto sm:text-right">
                  <button
                    type="button"
                    onClick={() => setIncludeTug((prev) => !prev)}
                    className={`min-h-[44px] w-full cursor-pointer rounded-xl border px-3.5 py-2 text-xs font-semibold transition-colors sm:w-auto ${
                      includeTug
                        ? 'border-[#DC2626] bg-[#DC2626] text-white'
                        : 'border-white/25 bg-white/8 text-white hover:bg-white/15'
                    }`}
                  >
                    {includeTug
                      ? 'Shared Tug Included (+LKR 1.85M)'
                      : '+ Add Shared Tow Tug (LKR 1.85M)'}
                  </button>
                  {includeTug && (
                    <p className="mt-1.5 font-mono-num text-xs font-semibold text-[#FCA5A5]">
                      Total w/ Tug: {formatLkr(totalWithOptionalTugLkr)} (~USD{' '}
                      {totalWithTugUsd.toLocaleString('en-US')})
                    </p>
                  )}
                </div>
              </div>

              {/* Visual Cost Proportion Bar */}
              <div className="mt-5 flex h-2.5 w-full overflow-hidden rounded-full bg-zinc-100">
                {BUILD_COST_LINE_ITEMS.map((item) => (
                  <div
                    key={item.id}
                    style={{ width: `${item.sharePercent}%`, backgroundColor: item.colorHex }}
                    title={`${item.category}: ${item.sharePercent}%`}
                  />
                ))}
              </div>

              {/* 6-Row BOM Table */}
              <div className="mt-4 divide-y divide-zinc-200 rounded-xl border border-zinc-200 bg-[#FAFAFA]">
                {BUILD_COST_LINE_ITEMS.map((item) => {
                  const cost = buildMode === 'single' ? item.singleUnitLkr : item.batchUnitLkr;
                  return (
                    <div key={item.id} className="flex flex-col justify-between gap-2 p-4 sm:flex-row sm:items-start">
                      <div className="flex items-start gap-3">
                        <span
                          className="mt-1.5 h-3 w-3 shrink-0 rounded-xs"
                          style={{ backgroundColor: item.colorHex }}
                          aria-hidden="true"
                        />
                        <div>
                          <p className="text-sm font-bold text-[#111827]">{item.category}</p>
                          <p className="mt-0.5 text-xs leading-relaxed text-zinc-600">
                            {item.specSummary}
                          </p>
                        </div>
                      </div>

                      <div className="shrink-0 pl-6 sm:pl-4 sm:text-right">
                        <p className="font-mono-num text-sm font-bold text-[#111827]">
                          {formatLkr(cost)}
                        </p>
                        <p className="font-mono-num text-[11px] font-semibold text-[#DC2626]">
                          {item.sharePercent}% · ~USD {Math.round(cost / LKR_PER_USD).toLocaleString('en-US')}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-3 pt-2">
              <p className="text-xs text-zinc-500">
                Compare vs. LKR 35M–80M+ for coastal land purchase + concrete resort cabana construction.
              </p>
              <button
                type="button"
                onClick={() =>
                  onRequestBuildBreakdown(
                    `BOM Inquiry: ${
                      buildMode === 'single' ? 'Single Pilot Unit (LKR 5.35M)' : '3–5 Unit Batch Build (LKR 4.85M/unit)'
                    }${includeTug ? ' + Shared Support Tug (LKR 1.85M)' : ''}`
                  )
                }
                className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold text-white shadow-xs whitespace-nowrap transition-colors hover:bg-[#B91C1C] sm:w-auto"
              >
                <span>Request Detailed Yard BOQ</span>
                <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Right: Retractable Lightweight Bamboo / Timber Side Shades Feature */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-3">
                <p className="text-xs font-semibold text-[#DC2626]">
                  All-Weather Modular Comfort · ~28 kg Total
                </p>
                <span className="font-mono-num text-xs font-bold text-[#111827]">
                  LKR 140,000 / vessel
                </span>
              </div>

              <h3 className="mt-2 font-display text-2xl font-bold text-[#111827]">
                Lightweight Retractable Bamboo &amp; Timber Side Shades
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-zinc-600">
                Instead of heavy glass enclosures that trap heat and require power-hungry AC, slim woven bamboo and treated timber-slat roll-up blinds mount cleanly along the perimeter rails—moving up or down in seconds.
              </p>

              {/* Interactive Shade Toggle */}
              <div className="mt-4 grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() => setShadesDown(false)}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors ${
                    !shadesDown
                      ? 'border-[#111827] bg-[#111827] text-white'
                      : 'border-zinc-200 bg-[#FAFAFA] text-[#111827] hover:bg-zinc-100'
                  }`}
                >
                  <ChevronUp className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Roll Shades Up</span>
                </button>
                <button
                  type="button"
                  onClick={() => setShadesDown(true)}
                  className={`flex min-h-[44px] cursor-pointer items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-center text-xs font-semibold transition-colors ${
                    shadesDown
                      ? 'border-[#DC2626] bg-[#DC2626] text-white'
                      : 'border-zinc-200 bg-[#FAFAFA] text-[#111827] hover:bg-zinc-100'
                  }`}
                >
                  <ChevronDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Roll Shades Down</span>
                </button>
              </div>

              <div className="mt-3">
                <RetractableShadePreviewSvg shadesDown={shadesDown} />
              </div>

              <ul className="mt-4 space-y-2 border-t border-zinc-100 pt-4">
                {[
                  'Blocks harsh midday dry-zone glare & cross-breeze lagoon spray',
                  'Breathable natural weave keeps cabins cool with zero AC drain on the 5.12 kWh solar battery',
                  'Ultra-light ~28 kg total weight preserves twin-hull reserve buoyancy',
                  'Locally crafted in Sri Lanka for low upfront CapEx and fast replacement',
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2 text-xs font-medium text-zinc-700">
                    <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#DC2626]" aria-hidden="true" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
