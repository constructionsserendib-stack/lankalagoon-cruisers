import { Droplets, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import { ENGINEERING_IMAGES } from '../data/lagoonData';

type WaterViewMode = 'both-diagrams' | 'interactive';
type PlumbingLayer = 'all' | 'fresh' | 'grey' | 'black';

function InteractivePlumbingSchematic({
  layer,
  onSelectLayer,
}: {
  layer: PlumbingLayer;
  onSelectLayer: (layer: PlumbingLayer) => void;
}) {
  const showFresh = layer === 'all' || layer === 'fresh';
  const showGrey = layer === 'all' || layer === 'grey';
  const showBlack = layer === 'all' || layer === 'black';

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="grid w-full grid-cols-2 gap-1 rounded-lg border border-zinc-200 bg-[#FAFAFA] p-1 sm:inline-flex sm:w-auto sm:flex-wrap">
          {(
            [
              { id: 'all', label: 'All Lines (620 L)' },
              { id: 'fresh', label: 'Fresh Supply (250 L)' },
              { id: 'grey', label: 'Grey Drain (220 L)' },
              { id: 'black', label: 'Black Holding (150 L)' },
            ] as const
          ).map((btn) => (
            <button
              key={btn.id}
              type="button"
              onClick={() => onSelectLayer(btn.id)}
              className={`min-h-[40px] cursor-pointer rounded-md px-2.5 py-1.5 text-center text-xs font-semibold transition-colors sm:whitespace-nowrap ${
                layer === btn.id
                  ? 'bg-[#DC2626] text-white'
                  : 'text-zinc-600 hover:bg-white hover:text-[#111827]'
              }`}
            >
              {btn.label}
            </button>
          ))}
        </div>
        <span className="font-mono-num text-[11px] font-semibold text-[#DC2626]">
          ISO 8099 Zero Overboard Discharge
        </span>
      </div>

      <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#111827] p-3">
        <svg
          viewBox="0 0 720 390"
          className="h-auto w-full"
          role="img"
          aria-label="Color-coded zero-discharge tank and plumbing schematic across Hull A and Hull B"
        >
          <rect x="24" y="20" width="672" height="86" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.25)" strokeDasharray="5 4" />
          <text x="38" y="39" fill="#FCA5A5" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            HULL B (Washroom &amp; Galley Side · Hatches H5–H8)
          </text>

          <rect x="42" y="48" width="128" height="44" rx="7" fill="#1F2937" stroke="#9CA3AF" strokeWidth="1.2" />
          <text x="106" y="68" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">H5 · Aft Bay</text>
          <text x="106" y="83" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Watertight / Side Panel</text>

          <rect x="190" y="48" width="150" height="44" rx="7" fill={showBlack ? '#B91C1C' : '#374151'} stroke="#EF4444" strokeWidth="1.6" />
          <text x="265" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">H6 · 150 L Blackwater</text>
          <text x="265" y="83" textAnchor="middle" fill="#FECACA" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Sealed + Shore Pump-Out</text>

          <rect x="360" y="48" width="150" height="44" rx="7" fill={showFresh ? '#0284C7' : '#374151'} stroke="#38BDF8" strokeWidth="1.6" />
          <text x="435" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">H7 · 125 L Fresh B</text>
          <text x="435" y="83" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Check + Shutoff Valve</text>

          <rect x="530" y="48" width="146" height="44" rx="7" fill="#1F2937" stroke="#F87171" strokeWidth="1.4" />
          <text x="603" y="68" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">H8 · Bow End Hatch</text>
          <text x="603" y="83" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Opened From Above</text>

          <rect x="60" y="132" width="110" height="52" rx="7" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.25)" />
          <text x="115" y="156" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">Enclosed Toilet</text>
          <text x="115" y="172" textAnchor="middle" fill="#D1D5DB" fontSize="9.5">Anti-siphon loop</text>

          <rect x="190" y="132" width="110" height="52" rx="7" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.25)" />
          <text x="245" y="156" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">Wash Basin</text>
          <text x="245" y="172" textAnchor="middle" fill="#D1D5DB" fontSize="9.5">Marine trap + check</text>

          <rect x="320" y="132" width="115" height="52" rx="7" fill="rgba(255,255,255,0.07)" stroke="rgba(255,255,255,0.25)" />
          <text x="377" y="156" textAnchor="middle" fill="#F8FAFC" fontSize="11" fontWeight="700">Galley Pantry</text>
          <text x="377" y="172" textAnchor="middle" fill="#D1D5DB" fontSize="9.5">Fresh + grey drain</text>

          <rect x="245" y="206" width="150" height="44" rx="7" fill="rgba(220,38,38,0.16)" stroke="#FCA5A5" strokeDasharray="4 3" />
          <text x="320" y="226" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">Upper Sky-Bar Sink</text>
          <text x="320" y="241" textAnchor="middle" fill="#FEE2E2" fontSize="9.5">Riser supply + grey return</text>

          <rect x="468" y="132" width="212" height="118" rx="9" fill={showFresh ? 'rgba(220,38,38,0.16)' : 'rgba(255,255,255,0.05)'} stroke="#EF4444" strokeWidth="1.6" />
          <text x="574" y="154" textAnchor="middle" fill="#FCA5A5" fontSize="11" fontWeight="700">L-Sofa Pump Locker</text>
          <text x="574" y="173" textAnchor="middle" fill="#F8FAFC" fontSize="10">Inline Mesh Filter → 12/24V Pump</text>
          <text x="574" y="191" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">24 L Pre-Charged Pressure Tank</text>
          <text x="574" y="210" textAnchor="middle" fill="#D1D5DB" fontSize="9.5">Manifold + Isolation / Check Valves</text>
          <text x="574" y="232" textAnchor="middle" fill="#9CA3AF" fontSize="9" fontFamily="IBM Plex Mono, monospace">Outer side access · Original seat height</text>

          <rect x="24" y="280" width="672" height="86" rx="14" fill="rgba(255,255,255,0.04)" stroke="rgba(255,255,255,0.25)" strokeDasharray="5 4" />
          <text x="38" y="299" fill="#FCA5A5" fontSize="11" fontWeight="700" fontFamily="Plus Jakarta Sans, sans-serif">
            HULL A (Stair Side · Hatches H1–H4 · Battery Bay Isolated Under Lowest Stairs)
          </text>

          <rect x="42" y="308" width="128" height="44" rx="7" fill="#1F2937" stroke="#9CA3AF" strokeWidth="1.2" />
          <text x="106" y="328" textAnchor="middle" fill="#F8FAFC" fontSize="10.5" fontWeight="700">H1 · Aft Bay</text>
          <text x="106" y="343" textAnchor="middle" fill="#9CA3AF" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Watertight / Side Panel</text>

          <rect x="190" y="308" width="150" height="44" rx="7" fill={showGrey ? '#4B5563' : '#1F2937'} stroke="#E5E7EB" strokeWidth="1.6" />
          <text x="265" y="328" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">H2 · 220 L Greywater</text>
          <text x="265" y="343" textAnchor="middle" fill="#E5E7EB" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Vent + Shore Pump-Out</text>

          <rect x="360" y="308" width="150" height="44" rx="7" fill={showFresh ? '#0284C7' : '#374151'} stroke="#38BDF8" strokeWidth="1.6" />
          <text x="435" y="328" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">H3 · 125 L Fresh A</text>
          <text x="435" y="343" textAnchor="middle" fill="#BAE6FD" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Check + Shutoff Valve</text>

          <rect x="530" y="308" width="146" height="44" rx="7" fill="#1F2937" stroke="#F87171" strokeWidth="1.4" />
          <text x="603" y="328" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">H4 · Bow End Hatch</text>
          <text x="603" y="343" textAnchor="middle" fill="#FCA5A5" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">Opened From Above</text>

          <path
            d="M 115 132 L 115 112 L 265 112 L 265 92"
            fill="none"
            stroke="#EF4444"
            strokeWidth={showBlack ? 3.5 : 1.5}
            opacity={showBlack ? 1 : 0.2}
          />
          <path
            d="M 245 184 L 245 308 M 377 184 L 377 264 L 265 264 L 265 308 M 320 250 L 320 264"
            fill="none"
            stroke="#E5E7EB"
            strokeDasharray="6 4"
            strokeWidth={showGrey ? 2.6 : 1.2}
            opacity={showGrey ? 0.95 : 0.2}
          />
          <path
            d="M 435 92 L 435 114 L 550 114 L 550 132 M 435 308 L 435 266 L 550 266 L 550 250 M 468 190 L 444 190 L 444 118 L 125 118 L 125 132 M 245 118 L 245 132 M 377 118 L 377 132 M 444 190 L 444 228 L 395 228"
            fill="none"
            stroke="#38BDF8"
            strokeWidth={showFresh ? 2.6 : 1.2}
            opacity={showFresh ? 0.95 : 0.2}
          />
        </svg>
      </div>
    </div>
  );
}

export default function WaterManagementSection() {
  const [viewMode, setViewMode] = useState<WaterViewMode>('both-diagrams');
  const [plumbingLayer, setPlumbingLayer] = useState<PlumbingLayer>('all');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImgs((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="eng-water" className="border-b border-zinc-200 bg-white py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              02 · Water Management &amp; Zero-Discharge Plumbing
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              620 L Balanced Hull Tankage &amp; Closed-Loop Lagoon Protection
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Water management schematic view selector"
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-1 shadow-xs sm:inline-flex sm:w-auto"
          >
            {(
              [
                { id: 'both-diagrams', label: '1. Both Water Schematics' },
                { id: 'interactive', label: '2. Interactive Line Filter' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`min-h-[44px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors sm:px-3.5 sm:whitespace-nowrap sm:shrink-0 ${
                  viewMode === tab.id
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-white hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Summary KPI Bar */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <p className="text-xs font-semibold text-zinc-500">Fresh Water Supply</p>
            <p className="mt-2 font-mono-num text-3xl font-bold text-[#111827]">250 L</p>
            <p className="mt-1 text-xs text-zinc-600">2 × 125 L baffled tanks (H3 &amp; H7)</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <p className="text-xs font-semibold text-zinc-500">Grey Water Retention</p>
            <p className="mt-2 font-mono-num text-3xl font-bold text-[#111827]">220 L</p>
            <p className="mt-1 text-xs text-zinc-600">Basin, pantry &amp; bar drain into H2</p>
          </div>
          <div className="rounded-2xl border border-[#B91C1C] bg-[#DC2626] p-5 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-red-100">Black Water Holding</span>
              <Droplets className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono-num text-3xl font-bold text-white">150 L</p>
            <p className="mt-1 text-xs text-red-50">Sealed tank in H6 + shore pump-out</p>
          </div>
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500">Pressurization Locker</span>
              <ShieldCheck className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
            </div>
            <p className="mt-2 font-mono-num text-3xl font-bold text-[#111827]">24 L Tank</p>
            <p className="mt-1 text-xs text-zinc-600">12/24V pump + filter hidden in L-sofa</p>
          </div>
        </div>

        {/* Schematic Viewer + Detailed Spec List */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 shadow-xs sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {viewMode === 'both-diagrams' ? (
              <div className="grid grid-cols-1 gap-4">
                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#141414]">
                  {!failedImgs.flow1 ? (
                    <img
                      src={ENGINEERING_IMAGES.plumbingFlow1}
                      alt="Water management schematic showing Hull A and Hull B tanks, stairs, back bench, toilet, basin, pantry, upstairs bar, L-sofa pump and 24L pressure tank"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('flow1')}
                      className="h-auto w-full object-contain"
                    />
                  ) : (
                    <div className="p-4 bg-white">
                      <InteractivePlumbingSchematic layer={plumbingLayer} onSelectLayer={setPlumbingLayer} />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111827] px-4 py-2.5 text-xs text-white">
                    <span>Full Deck-to-Hull Plumbing Layout (Stair Side Hull A &amp; Washroom Side Hull B)</span>
                    <span className="font-mono-num font-semibold text-[#FCA5A5]">250 L Fresh · 220 L Grey · 150 L Black</span>
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-800 bg-[#141414]">
                  {!failedImgs.flow2 ? (
                    <img
                      src={ENGINEERING_IMAGES.plumbingFlow2}
                      alt="Water supply, grey drain, and toilet waste routing between Hull A and Hull B with 24L pressure tank and pump"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('flow2')}
                      className="h-auto w-full object-contain"
                    />
                  ) : (
                    <div className="p-4 bg-white">
                      <InteractivePlumbingSchematic layer={plumbingLayer} onSelectLayer={setPlumbingLayer} />
                    </div>
                  )}
                  <div className="flex flex-wrap items-center justify-between gap-2 bg-[#111827] px-4 py-2.5 text-xs text-white">
                    <span>Color-Coded Line Routing: Fresh Supply, Grey Drain &amp; Sealed Toilet Waste</span>
                    <span className="font-mono-num font-semibold text-[#FCA5A5]">Zero Lagoon Contamination</span>
                  </div>
                </div>
              </div>
            ) : (
              <div className="rounded-xl border border-zinc-200 bg-white p-4">
                <InteractivePlumbingSchematic layer={plumbingLayer} onSelectLayer={setPlumbingLayer} />
              </div>
            )}
          </div>

          <div className="flex flex-col justify-between rounded-xl border border-zinc-200 bg-white p-6 lg:col-span-4">
            <div>
              <p className="text-xs font-bold text-[#DC2626]">
                ISO 8099-1 / -2 Retention Engineering
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#111827]">
                Symmetrical Hull Weight &amp; Shore Pump-Out
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-zinc-600">
                Baffled marine HDPE/LLDPE tanks sit across midship bays H2/H3 (Hull A) and H6/H7 (Hull B) to keep twin-hull trim level as tanks fill and empty. Deck-edge fillers and pump-outs use color-coded marine fittings with odor-filtered charcoal vents.
              </p>

              <dl className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {[
                  { k: 'Hull A · Hatch H2', v: '220 L Greywater Tank' },
                  { k: 'Hull A · Hatch H3', v: '125 L Fresh Water A' },
                  { k: 'Hull B · Hatch H6', v: '150 L Blackwater Tank' },
                  { k: 'Hull B · Hatch H7', v: '125 L Fresh Water B' },
                  { k: 'L-Sofa Utility Bay', v: 'Pump + Mesh Filter + 24 L Tank' },
                  { k: 'Bilge Pickups (ISO 15083)', v: 'All 8 Watertight Bays (H1–H8)' },
                ].map((row) => (
                  <div key={row.k} className="flex items-center justify-between gap-3 py-2.5">
                    <dt className="text-xs font-medium text-zinc-500">{row.k}</dt>
                    <dd className="font-mono-num text-right text-xs font-semibold text-[#111827]">
                      {row.v}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 rounded-xl bg-[#111827] p-4 text-white">
              <p className="text-xs font-bold text-[#EF4444]">Zero Overboard Guarantee</p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                Every sink, wash basin, bar drain, and enclosed marine toilet routes strictly into sealed hull tanks for scheduled onshore vacuum pump-out.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
