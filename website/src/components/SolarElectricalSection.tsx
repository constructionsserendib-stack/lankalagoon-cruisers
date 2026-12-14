import { BatteryCharging, Cpu, Sun, Zap } from 'lucide-react';
import { useState } from 'react';
import {
  ELECTRICAL_CIRCUIT_ZONES,
  ELECTRICAL_PLAN_SUMMARY,
  ENGINEERING_IMAGES,
  ElectricalCircuitZone,
} from '../data/lagoonData';

type ElectricalView = 'upper-roof' | 'lower-floor';

function ElectricalFallbackSvg({ view }: { view: ElectricalView }) {
  if (view === 'upper-roof') {
    return (
      <svg viewBox="0 0 640 380" className="h-auto w-full bg-[#141414]" role="img" aria-label="Upper floor and 900W solar roof electrical schematic">
        <rect width="640" height="380" fill="#141414" />
        <text x="28" y="28" fill="#F8FAFC" fontSize="13" fontWeight="700">Upper floor</text>
        <rect x="28" y="38" width="584" height="126" rx="8" fill="none" stroke="#334155" />
        <rect x="64" y="50" width="110" height="34" rx="4" fill="none" stroke="#64748B" />
        <text x="119" y="71" textAnchor="middle" fill="#E2E8F0" fontSize="11">Stair opening</text>
        <rect x="182" y="50" width="32" height="28" rx="4" fill="#374151" stroke="#9CA3AF" />
        <text x="198" y="68" textAnchor="middle" fill="#F3F4F6" fontSize="10" fontWeight="700">E4</text>
        <circle cx="290" cy="76" r="12" fill="#78350F" stroke="#F59E0B" />
        <text x="290" y="80" textAnchor="middle" fill="#FDE68A" fontSize="10">L3</text>
        <circle cx="480" cy="76" r="12" fill="#78350F" stroke="#F59E0B" />
        <text x="480" y="80" textAnchor="middle" fill="#FDE68A" fontSize="10">L3</text>
        <circle cx="130" cy="112" r="12" fill="#78350F" stroke="#F59E0B" />
        <text x="130" y="116" textAnchor="middle" fill="#FDE68A" fontSize="10">L3</text>
        <rect x="360" y="110" width="190" height="42" rx="6" fill="none" stroke="#475569" />
        <text x="394" y="135" fill="#34D399" fontSize="11" fontWeight="700">Cooler</text>
        <text x="454" y="135" fill="#A5B4FC" fontSize="10.5">AC · U · U</text>
        <text x="515" y="135" fill="#CBD5E1" fontSize="10">Mini bar</text>

        <text x="28" y="192" fill="#F8FAFC" fontSize="13" fontWeight="700">Roof plan (900 W Solar · 5.6 m²)</text>
        <rect x="28" y="204" width="584" height="142" rx="8" fill="none" stroke="#475569" strokeDasharray="5 4" />
        {[82, 232, 382].map((x, idx) => (
          <g key={x}>
            <rect x={x} y="222" width="130" height="72" rx="6" fill="#7C2D12" stroke="#EA580C" strokeWidth="1.4" />
            <text x={x + 65} y="254" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">300 W</text>
            <text x={x + 65} y="274" textAnchor="middle" fill="#FDBA74" fontSize="11">Panel {idx + 1}</text>
          </g>
        ))}
        <circle cx="566" cy="242" r="12" fill="#78350F" stroke="#F59E0B" />
        <text x="566" y="246" textAnchor="middle" fill="#FDE68A" fontSize="10" fontWeight="700">NL</text>
        <circle cx="566" cy="284" r="12" fill="#7F1D1D" stroke="#F87171" />
        <text x="566" y="288" textAnchor="middle" fill="#FECACA" fontSize="10" fontWeight="700">LT</text>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 640 360" className="h-auto w-full bg-[#141414]" role="img" aria-label="Lower floor battery bay, MPPT, inverter, DP, and pump trunk electrical schematic">
      <rect width="640" height="360" fill="#141414" />
      <text x="28" y="28" fill="#F8FAFC" fontSize="13" fontWeight="700">Lower floor · MPPT, 5.12 kWh Battery Bay &amp; Cable Trunk</text>
      <rect x="28" y="46" width="584" height="278" rx="8" fill="none" stroke="#334155" />
      <rect x="190" y="64" width="132" height="44" rx="6" fill="#7C2D12" stroke="#EA580C" />
      <text x="256" y="84" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Battery bay</text>
      <text x="256" y="99" textAnchor="middle" fill="#FDBA74" fontSize="9.5">MPPT, 1500W Inverter</text>
      <rect x="330" y="64" width="144" height="44" rx="5" fill="none" stroke="#64748B" />
      <text x="416" y="90" textAnchor="middle" fill="#E2E8F0" fontSize="11">AL · EL · Stairs</text>
      <rect x="484" y="64" width="44" height="44" rx="5" fill="#7C2D12" stroke="#EA580C" />
      <text x="506" y="90" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">DP</text>
      <rect x="190" y="138" width="90" height="106" rx="5" fill="none" stroke="#475569" />
      <text x="235" y="228" textAnchor="middle" fill="#F8FAFC" fontSize="11">Toilet (L1)</text>
      <rect x="290" y="138" width="94" height="106" rx="5" fill="none" stroke="#475569" />
      <text x="337" y="228" textAnchor="middle" fill="#F8FAFC" fontSize="11">Basin (2×L1)</text>
      <rect x="394" y="138" width="94" height="106" rx="5" fill="none" stroke="#475569" />
      <text x="441" y="228" textAnchor="middle" fill="#F8FAFC" fontSize="11">Pantry · Fridge</text>
      <rect x="502" y="198" width="96" height="114" rx="6" fill="none" stroke="#475569" />
      <text x="550" y="218" textAnchor="middle" fill="#CBD5E1" fontSize="10.5">L-sofa (AC · U)</text>
      <rect x="514" y="258" width="72" height="42" rx="5" fill="#065F46" stroke="#10B981" />
      <text x="550" y="283" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">Pump</text>
      <path d="M506 108 L506 279 L514 279" fill="none" stroke="#EA580C" strokeWidth="2.5" />
    </svg>
  );
}

export default function SolarElectricalSection() {
  const [schematicView, setSchematicView] = useState<ElectricalView>('upper-roof');
  const [activeZoneId, setActiveZoneId] = useState<ElectricalCircuitZone['id']>('roof');
  const [imgFailed, setImgFailed] = useState<Record<ElectricalView, boolean>>({
    'upper-roof': false,
    'lower-floor': false,
  });

  const activeZone =
    ELECTRICAL_CIRCUIT_ZONES.find((z) => z.id === activeZoneId) ?? ELECTRICAL_CIRCUIT_ZONES[0];

  return (
    <section
      id="eng-electrical"
      className="border-b border-zinc-200 bg-white py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              03 · Off-Grid Solar &amp; 25.6 V Electrical Architecture
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              900 W Solar Canopy &amp; 5.12 kWh Silent Marine Power System
            </h2>
          </div>
        </div>

        {/* Clean 60-30-10 Electrical Highlights */}
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500">Installed Solar Array</span>
              <Sun className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-mono-num text-3xl font-bold text-[#111827]">900 W</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              3 × 300 W roof panels across 5.6 m² (+13% margin over 2.5 kWh/day)
            </p>
          </div>

          <div className="rounded-2xl border border-[#B91C1C] bg-[#DC2626] p-5 text-white shadow-md">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-red-100">Battery Bank &amp; Autonomy</span>
              <BatteryCharging className="h-4 w-4 text-white" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-mono-num text-3xl font-bold text-white">5.12 kWh</p>
            <p className="mt-1.5 text-xs leading-relaxed text-red-50">
              25.6 V system · 4.61 kWh usable energy · 1.8 days autonomy without sun
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500">Inverter &amp; Guest Outlets</span>
              <Zap className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-mono-num text-3xl font-bold text-[#111827]">1,500 W</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              3 × 230 V double sockets (AC) + 6 × USB / 12 V points (U) across decks
            </p>
          </div>

          <div className="rounded-2xl border border-zinc-200 bg-[#FAFAFA] p-5 shadow-xs">
            <div className="flex items-center justify-between">
              <span className="text-xs font-semibold text-zinc-500">Total System Weight</span>
              <Cpu className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
            </div>
            <p className="mt-2.5 font-mono-num text-3xl font-bold text-[#111827]">140 kg</p>
            <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
              Lightweight balanced load (sized for 10 guests, 12-person safety margin)
            </p>
          </div>
        </div>

        {/* Interactive Schematic + Sizing Table Split */}
        <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Uploaded Electrical Floor Schematics */}
          <div className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-[#111827]">
                  Deck-by-Deck Electrical &amp; Solar Schematic
                </h3>
                <p className="mt-0.5 text-xs text-zinc-500">
                  Switch between the Roof/Upper Sky-Bar array and Lower Deck MPPT/Trunk layout
                </p>
              </div>

              <div className="grid w-full grid-cols-2 rounded-lg border border-zinc-200 bg-[#FAFAFA] p-1 sm:inline-flex sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSchematicView('upper-roof')}
                  className={`min-h-[40px] cursor-pointer rounded-md px-2.5 py-1.5 text-center text-xs font-bold transition-colors sm:px-3 sm:whitespace-nowrap ${
                    schematicView === 'upper-roof'
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-600 hover:text-[#111827]'
                  }`}
                >
                  Upper &amp; 900 W Roof
                </button>
                <button
                  type="button"
                  onClick={() => setSchematicView('lower-floor')}
                  className={`min-h-[40px] cursor-pointer rounded-md px-2.5 py-1.5 text-center text-xs font-bold transition-colors sm:px-3 sm:whitespace-nowrap ${
                    schematicView === 'lower-floor'
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-600 hover:text-[#111827]'
                  }`}
                >
                  Lower &amp; Battery Bay
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-zinc-800 bg-[#141414]">
              {!imgFailed[schematicView] ? (
                <img
                  src={
                    schematicView === 'upper-roof'
                      ? ENGINEERING_IMAGES.electricalUpperRoof
                      : ENGINEERING_IMAGES.electricalLowerFloor
                  }
                  alt={
                    schematicView === 'upper-roof'
                      ? 'Upper floor mini bar cooler, AC/USB outlets, L3 lights, E4 extinguisher and 3x300W solar roof plan with NL and LT'
                      : 'Lower floor battery bay with MPPT and inverter, DP distribution panel, cable trunk to L-sofa pump, fridge, L1/L2 lights, AL and EL'
                  }
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setImgFailed((prev) => ({ ...prev, [schematicView]: true }))
                  }
                  className="h-auto w-full object-contain"
                />
              ) : (
                <ElectricalFallbackSvg view={schematicView} />
              )}
            </div>

            {/* Interactive Circuit Zone Cards */}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {ELECTRICAL_CIRCUIT_ZONES.map((zone) => {
                const isSelected = zone.id === activeZoneId;
                return (
                  <button
                    key={zone.id}
                    type="button"
                    onClick={() => setActiveZoneId(zone.id)}
                    className={`cursor-pointer rounded-xl border p-3 text-left transition-all duration-150 ${
                      isSelected
                        ? 'border-[#DC2626] bg-[#DC2626] text-white shadow-xs'
                        : 'border-zinc-200 bg-[#FAFAFA] text-[#111827] hover:bg-white'
                    }`}
                  >
                    <p className={`text-[11px] font-bold ${isSelected ? 'text-red-100' : 'text-[#DC2626]'}`}>
                      {zone.badge}
                    </p>
                    <p className="mt-1 text-xs font-bold leading-snug">{zone.title}</p>
                  </button>
                );
              })}
            </div>

            <div className="mt-4 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4">
              <div className="flex flex-wrap items-baseline justify-between gap-2">
                <p className="text-sm font-bold text-[#111827]">{activeZone.title}</p>
                <span className="font-mono-num text-xs font-semibold text-[#DC2626]">
                  {activeZone.badge}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                {activeZone.summary}
              </p>
              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 text-xs font-semibold text-[#111827]">
                {activeZone.nodes.map((node, idx) => (
                  <span key={node}>
                    {idx > 0 && <span className="mr-2 text-[#DC2626]" aria-hidden="true">·</span>}
                    {node}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Option A Recommended Electrical Plan Summary Table */}
          <div className="flex flex-col justify-between rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs lg:col-span-5">
            <div>
              <p className="text-xs font-bold text-[#DC2626]">
                Engineering Specification · Option A (Recommended)
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#111827]">
                Electrical Plan Sizing Summary
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-600">
                Designed for 10 guests at a time (sized for 12-person load profile) under 4.5 peak sun hours and 70% system derate assumptions.
              </p>

              <dl className="mt-5 divide-y divide-zinc-200 border-t border-b border-zinc-200">
                {ELECTRICAL_PLAN_SUMMARY.map((row) => (
                  <div
                    key={row.item}
                    className={`flex items-center justify-between gap-4 py-2.5 ${
                      row.highlight ? 'bg-red-50/70 px-2 -mx-2 rounded-md' : ''
                    }`}
                  >
                    <dt className="text-xs font-medium text-zinc-600">{row.item}</dt>
                    <dd className="font-mono-num text-right text-xs font-bold text-[#111827]">
                      {row.value}{' '}
                      <span className="font-normal text-zinc-500">{row.unit}</span>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            <div className="mt-5 rounded-xl bg-[#111827] p-4 text-white">
              <p className="text-xs font-bold text-[#EF4444]">
                ISO 10133 ELV DC &amp; Lightning Protection
              </p>
              <p className="mt-1 text-xs leading-relaxed text-zinc-300">
                Battery bay stays isolated under the lowest stairs away from hull water tanks, feeding always-on fire/heat alarms (AL) and emergency lighting (EL), while roof lightning terminal (LT) bonds safely.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
