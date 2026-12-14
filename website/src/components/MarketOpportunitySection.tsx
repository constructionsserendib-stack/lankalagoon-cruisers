import { MapPin } from 'lucide-react';
import { useState } from 'react';
import {
  DRY_ZONE_LAGOON_SITES,
  MONTHLY_ARRIVALS_2026,
  WATER_SUPPLY_SEGMENTS,
  WaterSupplySegment,
} from '../data/lagoonData';

function WaterSupplyDonut({
  segments,
  selectedId,
  onSelect,
}: {
  segments: WaterSupplySegment[];
  selectedId: WaterSupplySegment['id'];
  onSelect: (id: WaterSupplySegment['id']) => void;
}) {
  const radius = 64;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  const activeSegment = segments.find((s) => s.id === selectedId) ?? segments[1];

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row">
      <div className="relative h-44 w-44 shrink-0">
        <svg viewBox="0 0 160 160" className="h-full w-full -rotate-90" role="img" aria-label="Waterfront hotel inventory donut chart">
          <circle cx="80" cy="80" r={radius} fill="none" stroke="rgba(17,24,39,0.08)" strokeWidth="22" />
          {segments.map((seg) => {
            const strokeLength = (seg.shareOfWaterPercent / 100) * circumference;
            const dashOffset = -(cumulativePercent / 100) * circumference;
            cumulativePercent += seg.shareOfWaterPercent;
            const isSelected = seg.id === selectedId;

            return (
              <circle
                key={seg.id}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={seg.color}
                strokeWidth={isSelected ? 26 : 20}
                strokeDasharray={`${strokeLength} ${circumference}`}
                strokeDashoffset={dashOffset}
                onClick={() => onSelect(seg.id)}
                className="cursor-pointer transition-all duration-200 hover:opacity-90"
              />
            );
          })}
        </svg>
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center text-center">
          <span className="font-mono-num text-2xl font-bold text-[#111827]">
            {activeSegment.shareOfWaterPercent}%
          </span>
          <span className="max-w-[90px] text-[11px] font-semibold leading-tight text-zinc-600">
            {activeSegment.label}
          </span>
        </div>
      </div>

      <div className="flex-1 space-y-2.5 w-full">
        {segments.map((segment) => {
          const isSelected = segment.id === selectedId;
          return (
            <button
              key={segment.id}
              type="button"
              onClick={() => onSelect(segment.id)}
              className={`flex w-full cursor-pointer flex-wrap items-center justify-between gap-2 rounded-xl border px-4 py-2.5 text-left transition-all duration-150 ${
                isSelected
                  ? 'border-[#DC2626] bg-white shadow-xs'
                  : 'border-zinc-200 bg-white/70 hover:bg-white'
              }`}
            >
              <span className="flex items-center gap-2.5 text-xs font-bold text-[#111827] sm:text-sm">
                <span
                  className="h-3 w-3 shrink-0 rounded-xs"
                  style={{ backgroundColor: segment.color }}
                  aria-hidden="true"
                />
                {segment.label}
              </span>
              <span className="font-mono-num text-xs font-semibold text-[#111827]">
                {segment.shareOfWaterPercent}% ({segment.estimatedRooms.toLocaleString()} rooms)
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

export default function MarketOpportunitySection() {
  const [selectedSegmentId, setSelectedSegmentId] = useState<WaterSupplySegment['id']>('lagoon');
  const [hoveredMonth, setHoveredMonth] = useState<string>('Nov');
  const [selectedLagoonId, setSelectedLagoonId] = useState<string>(DRY_ZONE_LAGOON_SITES[0].id);

  const activeLagoon =
    DRY_ZONE_LAGOON_SITES.find((site) => site.id === selectedLagoonId) ?? DRY_ZONE_LAGOON_SITES[0];

  const activeSegment =
    WATER_SUPPLY_SEGMENTS.find((seg) => seg.id === selectedSegmentId) ?? WATER_SUPPLY_SEGMENTS[1];
  const maxArrival = Math.max(...MONTHLY_ARRIVALS_2026.map((m) => m.arrivals));
  const highlightedMonth =
    MONTHLY_ARRIVALS_2026.find((m) => m.month === hoveredMonth) ??
    MONTHLY_ARRIVALS_2026[MONTHLY_ARRIVALS_2026.length - 1];

  return (
    <section id="opportunity" className="border-b border-zinc-200 bg-white py-20 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              04 · 2026 Market Opportunity
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Record 2026 Arrivals Meet a Massive Lagoon Supply Gap
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            While inbound arrivals surge past 2 million, 84.5% of Sri Lanka’s water-oriented hospitality crowds open ocean beaches—leaving calm dry-zone lagoons largely untapped.
          </p>
        </div>

        {/* Clean 60-30-10 KPI Strip */}
        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
          <div className="rounded-2xl border border-[#B91C1C] bg-[#DC2626] p-6 text-white shadow-md">
            <p className="text-xs font-semibold text-red-100">Jan–Nov 2026 Arrivals</p>
            <p className="mt-2 font-mono-num text-3xl font-bold tracking-tight text-white">
              2,082,843
            </p>
            <p className="mt-2 text-sm leading-relaxed text-red-50">
              Fueled by a record-breaking November 2026 intake of{' '}
              <span className="font-mono-num font-bold text-white">220,539</span> visitors and tracking toward{' '}
              <span className="font-mono-num font-bold text-white">2.4M+</span> full-year.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 shadow-xs">
            <p className="text-xs font-semibold text-[#DC2626]">Experiential Demand Shift</p>
            <p className="mt-2 font-mono-num text-3xl font-bold tracking-tight text-[#111827]">
              72% Leisure
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Nearly three-quarters of inbound visitors actively seek slow, nature-based, experiential water journeys away from crowded coastal roads.
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 shadow-xs">
            <p className="text-xs font-semibold text-[#DC2626]">The Lagoon Deficit</p>
            <p className="mt-2 font-mono-num text-3xl font-bold tracking-tight text-[#111827]">
              8.4% Water Share
            </p>
            <p className="mt-2 text-sm leading-relaxed text-zinc-600">
              Out of <span className="font-mono-num font-semibold text-[#111827]">59,578</span> registered rooms (<span className="font-mono-num font-semibold text-[#111827]">76.6%</span> water-oriented), lagoon supply holds just{' '}
              <span className="font-mono-num font-semibold text-[#DC2626]">~6.4%</span> of national rooms.
            </p>
          </div>
        </div>

        {/* Charts Split */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {/* Interactive Monthly Bar Chart */}
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 lg:col-span-5">
            <div className="flex items-start justify-between gap-4">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  2026 Monthly Arrival Momentum
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Hover or tap any bar to inspect monthly volume
                </p>
              </div>
              <div className="text-right">
                <p className="font-mono-num text-lg font-bold text-[#111827]">
                  {highlightedMonth.arrivals.toLocaleString()}
                </p>
                <p className="text-xs font-semibold text-[#DC2626]">{highlightedMonth.month} 2026</p>
              </div>
            </div>

            <div className="mt-6 flex h-44 items-end gap-1 border-b border-zinc-200 pb-2 sm:gap-2">
              {MONTHLY_ARRIVALS_2026.map((point) => {
                const heightPct = Math.round((point.arrivals / maxArrival) * 100);
                const isSelected = highlightedMonth.month === point.month;
                return (
                  <button
                    key={point.month}
                    type="button"
                    onMouseEnter={() => setHoveredMonth(point.month)}
                    onFocus={() => setHoveredMonth(point.month)}
                    onClick={() => setHoveredMonth(point.month)}
                    aria-label={`${point.month} 2026: ${point.arrivals.toLocaleString()} arrivals`}
                    className="group flex h-full flex-1 cursor-pointer flex-col items-center justify-end gap-1.5 focus-visible:outline-2 focus-visible:outline-[#DC2626]"
                  >
                    <div
                      style={{ height: `${heightPct}%` }}
                      className={`w-full rounded-t-md transition-all duration-150 ${
                        point.highlight
                          ? 'bg-[#DC2626]'
                          : isSelected
                          ? 'bg-[#111827]'
                          : 'bg-zinc-300 group-hover:bg-red-300'
                      }`}
                    />
                  </button>
                );
              })}
            </div>
            <div className="mt-2 flex gap-1 sm:gap-2">
              {MONTHLY_ARRIVALS_2026.map((point) => (
                <span
                  key={point.month}
                  className={`flex-1 text-center font-mono-num text-[9px] sm:text-[11px] ${
                    highlightedMonth.month === point.month
                      ? 'font-bold text-[#111827]'
                      : 'text-zinc-500'
                  }`}
                >
                  {point.month}
                </span>
              ))}
            </div>
          </div>

          {/* Interactive Donut & Supply Gap Breakdown */}
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 lg:col-span-7">
            <div>
              <h3 className="text-base font-bold text-[#111827]">
                The Water-Front Inventory Split (45,637 Water-Zone Rooms)
              </h3>
              <p className="mt-0.5 text-xs text-zinc-500">
                76.6% of Sri Lanka’s 59,578 rooms are in water zones—click a segment to inspect the lagoon deficit
              </p>
            </div>

            <div className="mt-5">
              <WaterSupplyDonut
                segments={WATER_SUPPLY_SEGMENTS}
                selectedId={selectedSegmentId}
                onSelect={setSelectedSegmentId}
              />
            </div>

            <div className="mt-5 border-t border-zinc-200 pt-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-[#111827]">{activeSegment.label}</p>
                <p className="font-mono-num text-xs font-semibold text-[#DC2626]">
                  ~{activeSegment.estimatedRooms.toLocaleString()} rooms · {activeSegment.shareOfNationalPercent}% of national rooms
                </p>
              </div>
              <p className="mt-1.5 text-sm leading-relaxed text-zinc-600">{activeSegment.summary}</p>
              <p className="mt-2 text-xs font-bold text-[#111827]">
                Strategic takeaway:{' '}
                <span className="font-medium text-zinc-600">{activeSegment.investorTakeaway}</span>
              </p>
            </div>
          </div>
        </div>

        {/* Target Dry-Zone Lagoon Deployment Hubs (Excluding Mannar & Puttalam) */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-4 border-b border-zinc-200 pb-5 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
                Priority Site Selection · Excluding Mannar &amp; Puttalam
              </p>
              <h3 className="mt-1.5 font-display text-2xl font-bold text-[#111827]">
                Best Dry-Zone Lagoons in Sri Lanka for Deployment
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-600">
              Mannar and Puttalam are excluded due to high ecological sensitivity and conservation constraints. The four hubs below offer strong sunshine, calm waters, and high tourism appeal.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {DRY_ZONE_LAGOON_SITES.map((site) => {
              const isSelected = site.id === activeLagoon.id;
              return (
                <button
                  key={site.id}
                  type="button"
                  onClick={() => setSelectedLagoonId(site.id)}
                  className={`cursor-pointer rounded-xl border p-4 text-left transition-all duration-150 ${
                    isSelected
                      ? 'border-[#DC2626] bg-[#DC2626] text-white shadow-sm'
                      : 'border-zinc-200 bg-white text-[#111827] hover:border-[#DC2626]/50'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`text-[11px] font-semibold ${
                        isSelected ? 'text-red-100' : 'text-[#DC2626]'
                      }`}
                    >
                      {site.province}
                    </span>
                    <MapPin
                      className={`h-3.5 w-3.5 shrink-0 ${
                        isSelected ? 'text-red-100' : 'text-zinc-400'
                      }`}
                      aria-hidden="true"
                    />
                  </div>
                  <p className="mt-1.5 font-display text-base font-bold">{site.name}</p>
                  <p
                    className={`mt-1 font-mono-num text-[11px] font-medium ${
                      isSelected ? 'text-red-50' : 'text-zinc-500'
                    }`}
                  >
                    {site.scaleMetric}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="mt-4 grid grid-cols-1 gap-5 rounded-xl border border-zinc-200 bg-white p-5 sm:grid-cols-2">
            <div>
              <p className="text-xs font-bold text-[#DC2626]">Tourism &amp; Environmental Fit</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                {activeLagoon.highlights}
              </p>
            </div>
            <div>
              <p className="text-xs font-bold text-[#111827]">Site Diligence &amp; Operational Check</p>
              <p className="mt-1 text-sm leading-relaxed text-zinc-700">
                {activeLagoon.diligenceNote}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
