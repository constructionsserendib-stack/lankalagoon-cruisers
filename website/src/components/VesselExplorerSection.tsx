import { useState } from 'react';
import { ENGINEERING_IMAGES, MASTER_ENGINEERING_SPECS } from '../data/lagoonData';

type ExplorerTabId = 'lower' | 'upper' | 'hulls' | 'master';

function LowerFloorBlueprintFallbackSvg() {
  return (
    <svg viewBox="0 0 640 280" className="h-full w-full bg-[#111827]" role="img" aria-label="Lower Lounge Deck 3.0m by 6.0m architectural floor plan">
      <rect width="640" height="280" fill="#111827" />
      <rect x="40" y="34" width="560" height="212" rx="10" fill="rgba(255,255,255,0.04)" stroke="#EF4444" strokeWidth="1.5" />
      <rect x="52" y="44" width="75" height="192" rx="4" fill="rgba(255,255,255,0.06)" stroke="#9CA3AF" />
      <text x="89" y="144" textAnchor="middle" fill="#E5E7EB" fontSize="11">Back Bench</text>
      <rect x="148" y="44" width="210" height="36" rx="4" fill="rgba(220,38,38,0.18)" stroke="#EF4444" />
      <text x="253" y="66" textAnchor="middle" fill="#FCA5A5" fontSize="11">13-Step Stairs (Battery Under)</text>
      <rect x="148" y="96" width="80" height="70" rx="4" fill="rgba(255,255,255,0.08)" stroke="#E5E7EB" />
      <text x="188" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="11">Toilet</text>
      <rect x="234" y="96" width="76" height="70" rx="4" fill="rgba(255,255,255,0.08)" stroke="#E5E7EB" />
      <text x="272" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="11">Basin</text>
      <rect x="316" y="96" width="90" height="70" rx="4" fill="rgba(255,255,255,0.08)" stroke="#E5E7EB" />
      <text x="361" y="135" textAnchor="middle" fill="#FFFFFF" fontSize="11">Pantry</text>
      <rect x="424" y="114" width="160" height="118" rx="6" fill="rgba(220,38,38,0.16)" stroke="#EF4444" />
      <text x="504" y="168" textAnchor="middle" fill="#FCA5A5" fontSize="12" fontWeight="700">L-Sofa Lounge</text>
      <text x="504" y="186" textAnchor="middle" fill="#E5E7EB" fontSize="10">Pump + 24 L Tank Inside Base</text>
    </svg>
  );
}

function UpperSkybarFallbackSvg() {
  return (
    <svg viewBox="0 0 640 280" className="h-full w-full bg-[#111827]" role="img" aria-label="Upper Sky-Bar Deck 3.0m by 4.0m layout">
      <rect width="640" height="280" fill="#111827" />
      <rect x="90" y="36" width="460" height="208" rx="10" fill="rgba(255,255,255,0.04)" stroke="#EF4444" strokeWidth="1.8" />
      <rect x="115" y="54" width="150" height="58" rx="4" fill="rgba(255,255,255,0.08)" stroke="#9CA3AF" />
      <text x="190" y="88" textAnchor="middle" fill="#E5E7EB" fontSize="12">Stair Opening</text>
      <rect x="270" y="138" width="190" height="72" rx="6" fill="rgba(220,38,38,0.2)" stroke="#EF4444" strokeWidth="1.5" />
      <text x="365" y="172" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">Mini Bar Counter</text>
      <text x="365" y="190" textAnchor="middle" fill="#FCA5A5" fontSize="10">Solar Chiller + Grey Riser</text>
      <circle cx="295" cy="116" r="11" fill="#F8FAFC" opacity="0.85" />
      <circle cx="345" cy="116" r="11" fill="#F8FAFC" opacity="0.85" />
      <circle cx="395" cy="116" r="11" fill="#F8FAFC" opacity="0.85" />
      <text x="345" y="96" textAnchor="middle" fill="#D1D5DB" fontSize="10">3 Bar Stools</text>
    </svg>
  );
}

function HullHatchesFallbackSvg() {
  return (
    <svg viewBox="0 0 640 260" className="h-full w-full bg-[#111827]" role="img" aria-label="Hull A and Hull B watertight compartments H1 to H8">
      <rect width="640" height="260" fill="#111827" />
      <text x="24" y="24" fill="#F8FAFC" fontSize="12" fontWeight="700">Hull A (Stair Side)</text>
      <rect x="24" y="34" width="592" height="56" rx="6" fill="none" stroke="#4B5563" />
      {[
        { x: 46, label: 'H1', sub: 'Aft Bay', color: '#D97706' },
        { x: 186, label: 'H2 grey', sub: '220 L Tank', color: '#D97706' },
        { x: 326, label: 'H3 fresh', sub: '125 L Tank', color: '#D97706' },
        { x: 486, label: 'H4', sub: 'Top End', color: '#EF4444' },
      ].map((h) => (
        <g key={h.label}>
          <rect x={h.x} y="44" width="106" height="36" rx="5" fill="rgba(255,255,255,0.06)" stroke={h.color} strokeWidth="1.5" />
          <text x={h.x + 53} y="60" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">{h.label}</text>
          <text x={h.x + 53} y="73" textAnchor="middle" fill="#9CA3AF" fontSize="9">{h.sub}</text>
        </g>
      ))}
      <rect x="424" y="102" width="130" height="52" rx="6" fill="rgba(220,38,38,0.18)" stroke="#EF4444" />
      <text x="489" y="126" textAnchor="middle" fill="#FCA5A5" fontSize="10.5" fontWeight="700">Pump Locker</text>
      <text x="489" y="141" textAnchor="middle" fill="#E5E7EB" fontSize="9.5">Under L-Sofa</text>

      <rect x="24" y="166" width="592" height="56" rx="6" fill="none" stroke="#4B5563" />
      {[
        { x: 46, label: 'H5', sub: 'Aft Bay', color: '#D97706' },
        { x: 186, label: 'H6 black', sub: '150 L Tank', color: '#D97706' },
        { x: 326, label: 'H7 fresh', sub: '125 L Tank', color: '#D97706' },
        { x: 486, label: 'H8', sub: 'Top End', color: '#EF4444' },
      ].map((h) => (
        <g key={h.label}>
          <rect x={h.x} y="176" width="106" height="36" rx="5" fill="rgba(255,255,255,0.06)" stroke={h.color} strokeWidth="1.5" />
          <text x={h.x + 53} y="192" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">{h.label}</text>
          <text x={h.x + 53} y="205" textAnchor="middle" fill="#9CA3AF" fontSize="9">{h.sub}</text>
        </g>
      ))}
      <text x="24" y="244" fill="#F8FAFC" fontSize="12" fontWeight="700">Hull B (Washroom Side) · Amber: Side Panel · Red: Top End Hatch</text>
    </svg>
  );
}

export default function VesselExplorerSection() {
  const [activeTab, setActiveTab] = useState<ExplorerTabId>('lower');
  const [failedImgs, setFailedImgs] = useState<Record<string, boolean>>({});

  const markFailed = (key: string) => {
    setFailedImgs((prev) => ({ ...prev, [key]: true }));
  };

  return (
    <section id="eng-structural" className="border-b border-zinc-200 bg-[#FAFAFA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              01 · Naval Engineering, Deck Blueprints &amp; Hull Structure
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Twin-Hull 5083 Aluminum Architecture &amp; Rendered Elevations
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Vessel engineering tabs"
            className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xs sm:inline-flex sm:w-auto sm:flex-wrap"
          >
            {(
              [
                { id: 'lower', label: '1. Lower Deck (18 m²)' },
                { id: 'upper', label: '2. Upper Sky-Bar (12 m²)' },
                { id: 'hulls', label: '3. Twin-Hull 5083 Alloy' },
                { id: 'master', label: '4. Master Spec Table' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={activeTab === tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3 py-2 text-center text-xs font-semibold transition-colors duration-150 sm:whitespace-nowrap sm:shrink-0 ${
                  activeTab === tab.id
                    ? 'bg-[#DC2626] text-white shadow-xs'
                    : 'text-zinc-600 hover:bg-zinc-50 hover:text-[#111827]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
          {activeTab === 'lower' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.lowerInt ? (
                    <img
                      src={ENGINEERING_IMAGES.lowerInteriorRender}
                      alt="Lower deck washroom, basin, galley pantry, and L-sofa seating render"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('lowerInt')}
                      className="h-56 w-full object-cover sm:h-64"
                    />
                  ) : (
                    <div className="h-56 sm:h-64">
                      <LowerFloorBlueprintFallbackSvg />
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Enclosed Washroom, Wash Basin &amp; Galley Pantry
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.stairs ? (
                    <img
                      src={ENGINEERING_IMAGES.staircaseRender}
                      alt="Isometric starboard render showing 13-step timber staircase, solar panels, and lifebuoys"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('stairs')}
                      className="h-56 w-full object-cover sm:h-64"
                    />
                  ) : (
                    <div className="flex h-56 flex-col items-center justify-center p-6 text-center text-white sm:h-64">
                      <p className="font-mono-num text-2xl font-bold text-[#FCA5A5]">13 Steps · 46°</p>
                      <p className="mt-1 text-xs text-white/80">
                        0.75 m width · 2.14 m height · 2.16 m run · 16.46 cm riser
                      </p>
                      <p className="mt-3 text-xs text-[#EF4444]">
                        Isolated Battery Bay Under Lowest Steps
                      </p>
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    13-Step Staircase (Battery Bay Isolated Underneath)
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827] sm:col-span-2">
                  {!failedImgs.portElev ? (
                    <img
                      src={ENGINEERING_IMAGES.portElevationRender}
                      alt="Lower deck L-sofa lounge, galley window, vertical louver slats, and twin hull profile"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('portElev')}
                      className="h-56 w-full object-cover"
                    />
                  ) : (
                    <div className="h-56">
                      <LowerFloorBlueprintFallbackSvg />
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Port Elevation · L-Sofa Concealed Pump Locker &amp; Vertical Timber Slats
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-bold text-[#DC2626]">
                    Lower Lounge Deck · 3.0 m × 6.0 m (18.0 m²)
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-[#111827]">
                    Zero Engine Clutter, Full Resort-Grade Lower Deck
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Every square centimeter of the 18.0 m² main deck is dedicated to guest hospitality. The L-sofa base discreetly houses the freshwater pump, inline mesh filter, isolation/check valves, and 24 L pressure tank via an outer access door—while lightweight roll-up bamboo and timber side shades drop down on demand for midday sun or spray protection.
                  </p>
                </div>

                <dl className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {[
                    { k: 'Deck Dimensions', v: '3.0 m (W) × 6.0 m (L) = 18.0 m²' },
                    { k: 'Hospitality Zones', v: 'L-Sofa, Back Bench, Pantry, WC & Basin' },
                    { k: 'Side Shading', v: 'Retractable Bamboo / Timber Roll-Up Shades' },
                    { k: 'Concealed Utility Bay', v: 'Pump, Filter, Valves & 24 L Tank in L-Sofa' },
                    { k: 'Staircase Geometry', v: '13 Steps · 0.75 m W · 2.14 m H · 46°' },
                    { k: 'Electrical Isolation', v: 'Dedicated Battery Bay Under Lowest Stairs' },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-xs font-medium text-zinc-500">{row.k}</dt>
                      <dd className="font-mono-num text-right text-xs font-semibold text-[#111827]">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'upper' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827] sm:col-span-2">
                  {!failedImgs.upperSky ? (
                    <img
                      src={ENGINEERING_IMAGES.upperSkybarRender}
                      alt="Upper 3m x 4m sky-bar deck with bar counter, 3 bar stools, perimeter safety rails, and pitched roof"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('upperSky')}
                      className="h-64 w-full object-cover sm:h-72"
                    />
                  ) : (
                    <div className="h-64 sm:h-72">
                      <UpperSkybarFallbackSvg />
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    Covered 3.0 m × 4.0 m Upper Sky-Bar Deck with Bar Stools &amp; Perimeter Rails
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.roofPlan ? (
                    <img
                      src={ENGINEERING_IMAGES.roofPlanRender}
                      alt="Elevated top plan view showing rooftop solar panels and deck footprint"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('roofPlan')}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div className="h-44">
                      <UpperSkybarFallbackSvg />
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2 text-xs font-medium text-white">
                    Roof Solar Panels &amp; Canopy Coverage
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.sternView ? (
                    <img
                      src={ENGINEERING_IMAGES.sternElevationRender}
                      alt="Stern view render showing aft deck lifebuoy, stair entrance, and upper sky-bar"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('sternView')}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <div className="h-44">
                      <UpperSkybarFallbackSvg />
                    </div>
                  )}
                  <div className="bg-[#111827] px-4 py-2 text-xs font-medium text-white">
                    Stern Elevation &amp; Perimeter Safety Rails
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-bold text-[#DC2626]">
                    Upper Sky-Bar Deck · 3.0 m × 4.0 m (12.0 m²)
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-[#111827]">
                    360° Elevated Lagoon Views &amp; Solar Sky-Bar Service
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Rising 2.14 meters above the lower deck, the covered 12.0 m² sky-bar creates an elevated vantage point over mangrove canopies for birdwatching safaris and sunset sundowners—complete with roll-up bamboo/timber side blinds for instant shade and a pitched solar roof powering bar chillers and lighting.
                  </p>
                </div>

                <dl className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {[
                    { k: 'Upper Deck Area', v: '3.0 m × 4.0 m (12.0 m²)' },
                    { k: 'Inter-Deck Clearance', v: '2.14 m Structural Headroom' },
                    { k: 'Bar & Plumbing', v: 'Mini-Bar Counter, Stools & Grey Riser' },
                    { k: 'Weather Enclosure', v: 'Lightweight Roll-Up Bamboo / Timber Shades' },
                    { k: 'Canopy System', v: 'Pitched Solar Array (Silent DC Power)' },
                    { k: 'Safety Compliance', v: 'Perimeter Rails + Upper Extinguisher E4' },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-4 py-3">
                      <dt className="text-xs font-medium text-zinc-500">{row.k}</dt>
                      <dd className="font-mono-num text-right text-xs font-semibold text-[#111827]">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'hulls' && (
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827] sm:col-span-2">
                  {!failedImgs.hullHatches ? (
                    <img
                      src={ENGINEERING_IMAGES.hullHatches}
                      alt="Hull A and Hull B watertight compartment and hatch layout H1 to H8"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('hullHatches')}
                      className="h-auto w-full object-contain"
                    />
                  ) : (
                    <HullHatchesFallbackSvg />
                  )}
                  <div className="bg-[#111827] px-4 py-2.5 text-xs font-medium text-white">
                    8 Lockable Service Hatches: Side Panels (H1–H3, H5–H7) + Top End Hatches (H4, H8)
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.starboardHull ? (
                    <img
                      src={ENGINEERING_IMAGES.starboardElevationRender}
                      alt="6.0 m LOA starboard side render showing twin 5083 aluminum hulls"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('starboardHull')}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <HullHatchesFallbackSvg />
                  )}
                  <div className="bg-[#111827] px-4 py-2 text-xs font-medium text-white">
                    6.0 m LOA Starboard Twin-Hull Profile
                  </div>
                </div>

                <div className="overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
                  {!failedImgs.bowHull ? (
                    <img
                      src={ENGINEERING_IMAGES.bowElevationRender}
                      alt="Twin-hull front bow render showing 3.0 m overall beam and hull spacing"
                      referrerPolicy="no-referrer"
                      onError={() => markFailed('bowHull')}
                      className="h-44 w-full object-cover"
                    />
                  ) : (
                    <HullHatchesFallbackSvg />
                  )}
                  <div className="bg-[#111827] px-4 py-2 text-xs font-medium text-white">
                    Bow Section &amp; 3.0 m Beam Spacing
                  </div>
                </div>
              </div>

              <div className="flex flex-col justify-between lg:col-span-5">
                <div>
                  <p className="text-xs font-bold text-[#DC2626]">
                    Naval Scantlings · Welded 5083-H116 / H321 Aluminum
                  </p>
                  <h3 className="mt-2 font-display text-3xl font-bold text-[#111827]">
                    Multi-Decade Aluminum Hulls With 45%–55% Reserve Buoyancy
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                    Each 6.0 m catamaran hull is divided into 4 sealed watertight bays with dedicated electric + manual bilge pickups (ISO 15083), 5–6 heavy transverse cross-beams, sacrificial zinc/aluminum anodes, and a copper-free foul-release bottom coat that sheds zero microplastics.
                  </p>
                </div>

                <dl className="mt-6 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                  {[
                    { k: 'Individual Hull Sizing', v: '6.0 m LOA × 0.70–0.80 m B × 0.85–1.00 m D' },
                    { k: 'Combined Hull Volume', v: '~6.5 – 8.0 m³ (45%–55% Reserve Buoyancy)' },
                    { k: 'Loaded Displacement', v: '3,725 – 5,675 kg (12–15 Safety Margin)' },
                    { k: 'Shell Plate Scantlings', v: '5–6 mm Bottom / 4–5 mm Sides & Bulkheads' },
                    { k: 'Cross-Deck Structure', v: '5–6 Transverse Aluminum I-Beams / Girders' },
                    { k: 'Hull Alloy Weight', v: '~900 – 1,300 kg Net (~1,030–1,480 kg Purchased)' },
                  ].map((row) => (
                    <div key={row.k} className="flex items-center justify-between gap-4 py-2.5">
                      <dt className="text-xs font-medium text-zinc-500">{row.k}</dt>
                      <dd className="font-mono-num text-right text-xs font-semibold text-[#111827]">
                        {row.v}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          )}

          {activeTab === 'master' && (
            <div>
              <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 sm:flex-row sm:items-end">
                <div>
                  <p className="text-xs font-bold text-[#DC2626]">
                    Master Engineering &amp; Technical Specifications · All 9 Vessel Systems
                  </p>
                  <h3 className="mt-1.5 font-display text-2xl font-bold text-[#111827] sm:text-3xl">
                    Verified Specification &amp; Operational Investor Value
                  </h3>
                </div>
                <p className="font-mono-num text-xs font-semibold text-[#DC2626]">
                  10 Pax Normal · 12–15 Pax Safety Margin
                </p>
              </div>

              <div className="mt-5 overflow-hidden rounded-xl border border-zinc-200">
                <div className="hidden grid-cols-12 bg-[#111827] px-5 py-3 text-xs font-bold tracking-wide text-white md:grid">
                  <div className="col-span-3">System / Category</div>
                  <div className="col-span-5 text-[#FCA5A5]">Verified Specification</div>
                  <div className="col-span-4 text-zinc-300">Operational &amp; Investor Value</div>
                </div>

                <div className="divide-y divide-zinc-200 bg-white">
                  {MASTER_ENGINEERING_SPECS.map((row) => (
                    <div
                      key={row.system}
                      className="grid grid-cols-1 gap-3 px-5 py-4 transition-colors hover:bg-[#FAFAFA] md:grid-cols-12 md:items-start md:gap-5"
                    >
                      <div className="md:col-span-3">
                        <p className="text-sm font-bold text-[#111827]">{row.system}</p>
                      </div>
                      <div className="md:col-span-5">
                        <p className="mb-0.5 text-[11px] font-bold text-[#DC2626] md:hidden">
                          Verified Specification
                        </p>
                        <p className="font-mono-num text-xs leading-relaxed text-zinc-700">
                          {row.specification}
                        </p>
                      </div>
                      <div className="md:col-span-4">
                        <p className="mb-0.5 text-[11px] font-bold text-[#111827] md:hidden">
                          Operational &amp; Investor Value
                        </p>
                        <p className="text-xs leading-relaxed font-medium text-zinc-600">
                          {row.investorValue}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
