import { KeyRound, ShieldAlert, ShieldCheck } from 'lucide-react';
import { useState } from 'react';
import {
  ENGINEERING_IMAGES,
  INVESTOR_GROUND_REALITIES,
  INVESTOR_REGULATORY_FIT,
  ISO_STANDARDS,
  SAFETY_STATIONS,
} from '../data/lagoonData';

function SafetyFloorFallbackSvg({ view }: { view: 'lower' | 'upper' }) {
  if (view === 'upper') {
    return (
      <svg viewBox="0 0 640 260" className="h-auto w-full bg-[#111827]" role="img" aria-label="Upper floor safety station layout">
        <rect width="640" height="260" fill="#111827" />
        <text x="36" y="34" fill="#F8FAFC" fontSize="14" fontWeight="700">Upper floor</text>
        <rect x="36" y="54" width="568" height="148" fill="none" stroke="#475569" />
        <rect x="64" y="72" width="160" height="48" fill="none" stroke="#64748B" />
        <text x="144" y="100" textAnchor="middle" fill="#CBD5E1" fontSize="12">Stair opening</text>
        <rect x="240" y="72" width="42" height="36" rx="5" fill="#7F1D1D" stroke="#F87171" />
        <text x="261" y="95" textAnchor="middle" fill="#FECACA" fontSize="12" fontWeight="700">E4</text>
        <rect x="228" y="142" width="176" height="44" fill="none" stroke="#64748B" />
        <text x="316" y="168" textAnchor="middle" fill="#CBD5E1" fontSize="12">Mini bar</text>
        <text x="36" y="232" fill="#94A3B8" fontSize="11">E = extinguisher · E4 located at upper stair head adjacent to mini bar</text>
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 640 280" className="h-auto w-full bg-[#111827]" role="img" aria-label="Lower floor safety station layout">
      <rect width="640" height="280" fill="#111827" />
      <rect x="64" y="16" width="210" height="32" rx="6" fill="#14532D" stroke="#22C55E" />
      <text x="169" y="36" textAnchor="middle" fill="#DCFCE7" fontSize="11" fontWeight="700">Boarding entrance + ladder</text>
      <text x="530" y="36" fill="#F8FAFC" fontSize="14" fontWeight="700">Lower floor</text>
      <rect x="28" y="60" width="584" height="198" fill="none" stroke="#475569" />
      <rect x="176" y="66" width="290" height="38" fill="none" stroke="#64748B" />
      <text x="394" y="90" textAnchor="middle" fill="#CBD5E1" fontSize="12">Stairs</text>
      <rect x="184" y="71" width="34" height="28" rx="4" fill="#78350F" stroke="#F59E0B" />
      <text x="201" y="90" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">AL</text>
      <rect x="304" y="71" width="34" height="28" rx="4" fill="#78350F" stroke="#F59E0B" />
      <text x="321" y="90" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">EL</text>
      <rect x="196" y="114" width="102" height="72" fill="none" stroke="#64748B" />
      <text x="247" y="154" textAnchor="middle" fill="#CBD5E1" fontSize="12">Toilet</text>
      <rect x="306" y="114" width="90" height="72" fill="none" stroke="#64748B" />
      <text x="351" y="154" textAnchor="middle" fill="#CBD5E1" fontSize="12">Basin</text>
      <rect x="404" y="114" width="96" height="72" fill="none" stroke="#64748B" />
      <text x="452" y="132" textAnchor="middle" fill="#CBD5E1" fontSize="11">Pantry</text>
      <rect x="435" y="144" width="34" height="28" rx="4" fill="#78350F" stroke="#F59E0B" />
      <text x="452" y="162" textAnchor="middle" fill="#FDE68A" fontSize="11" fontWeight="700">AL</text>
      <rect x="136" y="118" width="34" height="28" rx="4" fill="#7F1D1D" stroke="#F87171" />
      <text x="153" y="137" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="700">E1</text>
      <rect x="404" y="200" width="38" height="28" rx="4" fill="#7F1D1D" stroke="#F87171" />
      <text x="423" y="218" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="700">FB</text>
      <rect x="456" y="200" width="38" height="28" rx="4" fill="#7F1D1D" stroke="#F87171" />
      <text x="475" y="218" textAnchor="middle" fill="#FECACA" fontSize="11" fontWeight="700">E3</text>
      <rect x="64" y="142" width="42" height="30" rx="4" fill="#1E3A8A" stroke="#60A5FA" />
      <text x="85" y="161" textAnchor="middle" fill="#DBEAFE" fontSize="11" fontWeight="700">LB1</text>
      <rect x="64" y="200" width="42" height="30" rx="4" fill="#1E3A8A" stroke="#60A5FA" />
      <text x="85" y="219" textAnchor="middle" fill="#DBEAFE" fontSize="11" fontWeight="700">LJ</text>
      <rect x="570" y="142" width="40" height="30" rx="4" fill="#1E3A8A" stroke="#60A5FA" />
      <text x="590" y="161" textAnchor="middle" fill="#DBEAFE" fontSize="11" fontWeight="700">LB2</text>
      <rect x="514" y="176" width="98" height="82" fill="none" stroke="#64748B" />
      <text x="563" y="220" textAnchor="middle" fill="#CBD5E1" fontSize="12">L-sofa</text>
    </svg>
  );
}

const VESSEL_SECURITY_CONTROLS = [
  {
    code: 'H1–H8 LOCKS',
    title: 'Lockable Hull Service Hatches',
    detail: 'All 6 outer hull side inspection panels (H1–H3, H5–H7) and 2 bow/stern top end hatches (H4, H8) are gasketed and key-lockable.',
  },
  {
    code: 'ISOLATED BAY',
    title: 'Secured Battery & Electrical Locker',
    detail: '25.6 V / 5.12 kWh battery bank, MPPT, inverter, and distribution panel sit locked under the lowest steps—isolated from guest walkways and water bays.',
  },
  {
    code: 'AL · EL · NL',
    title: '24/7 Alarms, Emergency & Nav Lights',
    detail: 'Always-on thermal/fire alarms (AL), battery-backed emergency lighting (EL), masthead navigation light (NL), and lightning terminal (LT).',
  },
  {
    code: 'PERIMETER',
    title: 'Controlled Boarding & Guardrails',
    detail: 'Full upper/lower safety railings, gated side boarding entrance with swim ladder, and 8-compartment watertight integrity with bilge monitoring.',
  },
];

export default function SafetySecuritySection() {
  const [safetyDeckView, setSafetyDeckView] = useState<'lower' | 'upper'>('lower');
  const [safetyImgFailed, setSafetyImgFailed] = useState<Record<'lower' | 'upper', boolean>>({
    lower: false,
    upper: false,
  });

  return (
    <section id="eng-safety" className="border-b border-zinc-200 bg-[#FAFAFA] py-16 sm:py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
              04 · Marine Safety, Vessel Security &amp; Regulatory Compliance
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
              Access Security, Life-Saving Stations &amp; ISO / SLTDA Alignment
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-zinc-600">
            Lockable hull compartments, isolated power lockers, always-on alarms, and 10 international marine ISO &amp; ABYC standards supporting DGMS &amp; SLTDA survey approval.
          </p>
        </div>

        {/* Vessel Access Security & Asset Protection Strip */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {VESSEL_SECURITY_CONTROLS.map((ctrl, idx) => (
            <div
              key={ctrl.code}
              className={`rounded-2xl border p-5 ${
                idx === 0
                  ? 'border-[#1F2937] bg-[#111827] text-white shadow-md'
                  : 'border-zinc-200 bg-white text-[#111827] shadow-xs'
              }`}
            >
              <div className="flex items-center justify-between gap-2">
                <span
                  className={`font-mono-num text-[11px] font-bold ${
                    idx === 0 ? 'text-[#EF4444]' : 'text-[#DC2626]'
                  }`}
                >
                  {ctrl.code}
                </span>
                {idx === 0 ? (
                  <KeyRound className="h-4 w-4 text-[#EF4444]" aria-hidden="true" />
                ) : (
                  <ShieldCheck className="h-4 w-4 text-[#DC2626]" aria-hidden="true" />
                )}
              </div>
              <h3
                className={`mt-2 font-display text-base font-bold ${
                  idx === 0 ? 'text-white' : 'text-[#111827]'
                }`}
              >
                {ctrl.title}
              </h3>
              <p
                className={`mt-1.5 text-xs leading-relaxed ${
                  idx === 0 ? 'text-zinc-300' : 'text-zinc-600'
                }`}
              >
                {ctrl.detail}
              </p>
            </div>
          ))}
        </div>

        {/* Mapped Safety Stations + Uploaded Safety Schematics */}
        <div className="mt-8 grid grid-cols-1 gap-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="text-base font-bold text-[#111827]">
                Mapped Vessel Safety &amp; Alarm Schematic
              </h3>
              <div className="grid w-full grid-cols-2 gap-1 rounded-xl border border-zinc-200 bg-[#FAFAFA] p-1 sm:inline-flex sm:w-auto">
                <button
                  type="button"
                  onClick={() => setSafetyDeckView('lower')}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3 py-1.5 text-center text-xs font-semibold transition-colors ${
                    safetyDeckView === 'lower'
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-600 hover:text-[#111827]'
                  }`}
                >
                  Lower Floor Plan
                </button>
                <button
                  type="button"
                  onClick={() => setSafetyDeckView('upper')}
                  className={`min-h-[40px] cursor-pointer rounded-lg px-3 py-1.5 text-center text-xs font-semibold transition-colors ${
                    safetyDeckView === 'upper'
                      ? 'bg-[#DC2626] text-white'
                      : 'text-zinc-600 hover:text-[#111827]'
                  }`}
                >
                  Upper Floor Plan
                </button>
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl border border-zinc-200 bg-[#111827]">
              {!safetyImgFailed[safetyDeckView] ? (
                <img
                  src={
                    safetyDeckView === 'lower'
                      ? ENGINEERING_IMAGES.safetyLower
                      : ENGINEERING_IMAGES.safetyUpper
                  }
                  alt={
                    safetyDeckView === 'lower'
                      ? 'Lower floor safety layout showing E1, E3, FB, AL, EL, LJ, LB1, LB2 and boarding entrance with ladder'
                      : 'Upper floor safety layout showing stair opening, E4 extinguisher, and mini bar'
                  }
                  referrerPolicy="no-referrer"
                  onError={() =>
                    setSafetyImgFailed((prev) => ({ ...prev, [safetyDeckView]: true }))
                  }
                  className="h-auto w-full object-contain"
                />
              ) : (
                <SafetyFloorFallbackSvg view={safetyDeckView} />
              )}
            </div>

            <p className="mt-3 text-xs text-zinc-600">
              Legend: <span className="font-mono-num font-semibold text-[#111827]">E1/E3/E4</span> Fire Extinguishers ·{' '}
              <span className="font-mono-num font-semibold text-[#111827]">FB</span> Fire Blanket ·{' '}
              <span className="font-mono-num font-semibold text-[#111827]">AL</span> Alarms ·{' '}
              <span className="font-mono-num font-semibold text-[#111827]">EL</span> Emergency Light ·{' '}
              <span className="font-mono-num font-semibold text-[#111827]">LJ</span> Lifejackets ·{' '}
              <span className="font-mono-num font-semibold text-[#111827]">LB1/LB2</span> Lifebuoys
            </p>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:col-span-6">
            {SAFETY_STATIONS.map((station) => (
              <div
                key={station.code}
                className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono-num text-xs font-bold text-[#DC2626]">
                    {station.code}
                  </span>
                  <span className="font-mono-num text-[11px] font-semibold text-zinc-500">
                    {station.standard}
                  </span>
                </div>
                <p className="mt-1 text-sm font-bold text-[#111827]">{station.name}</p>
                <p className="mt-1 text-xs leading-relaxed text-zinc-600">
                  {station.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* 10 ISO & ABYC Standards Grid */}
        <div className="mt-8 rounded-2xl border border-[#1F2937] bg-[#111827] p-6 text-white shadow-md sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/12 pb-4">
            <div>
              <h3 className="font-display text-2xl font-bold text-white">
                10 Applicable Marine Construction, Stability &amp; Safety Standards
              </h3>
              <p className="mt-1 text-xs text-zinc-300">
                Built for transparent Directorate of Merchant Shipping (DGMS) &amp; naval architect verification
              </p>
            </div>
            <ShieldAlert className="h-6 w-6 text-[#EF4444]" aria-hidden="true" />
          </div>

          <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-5">
            {ISO_STANDARDS.map((iso) => (
              <div
                key={iso.code}
                className="rounded-xl border border-white/10 bg-white/[0.04] p-3.5"
              >
                <p className="font-mono-num text-xs font-bold text-[#EF4444]">{iso.code}</p>
                <p className="mt-1 text-xs font-bold text-white">{iso.title}</p>
                <p className="mt-1 text-[11px] leading-relaxed text-zinc-300">{iso.scope}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Sri Lankan Regulatory & SLTDA Institutional Backing */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-4">
          {INVESTOR_REGULATORY_FIT.map((card, index) => {
            const isPrimary = index === 0;
            return (
              <div
                key={card.id}
                className={`rounded-2xl border p-5 ${
                  isPrimary
                    ? 'border-[#B91C1C] bg-[#DC2626] text-white shadow-md'
                    : 'border-zinc-200 bg-white text-[#111827] shadow-xs'
                }`}
              >
                <p
                  className={`font-mono-num text-[11px] font-semibold ${
                    isPrimary ? 'text-red-100' : 'text-[#DC2626]'
                  }`}
                >
                  0{index + 1} · Alignment
                </p>
                <h3
                  className={`mt-1.5 font-display text-lg font-bold leading-snug ${
                    isPrimary ? 'text-white' : 'text-[#111827]'
                  }`}
                >
                  {card.title}
                </h3>
                <p
                  className={`mt-2 text-xs leading-relaxed ${
                    isPrimary ? 'text-red-50' : 'text-zinc-600'
                  }`}
                >
                  {card.summary}
                </p>
              </div>
            );
          })}
        </div>

        {/* Investor Ground Reality & Operational Due Diligence */}
        <div className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-xs sm:p-8">
          <div className="flex flex-col justify-between gap-3 border-b border-zinc-100 pb-5 sm:flex-row sm:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
                Transparent Risk &amp; Operational Readiness
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#111827]">
                Investor Ground Reality &amp; Pre-Launch Due Diligence
              </h3>
            </div>
            <p className="max-w-md text-xs leading-relaxed text-zinc-600">
              Candid operational checkpoints investors should budget alongside fabrication CapEx before lagoon launch.
            </p>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {INVESTOR_GROUND_REALITIES.map((item, idx) => (
              <div
                key={item.id}
                className="rounded-xl border border-zinc-200 bg-[#FAFAFA] p-5"
              >
                <p className="font-mono-num text-xs font-bold text-[#DC2626]">
                  Checkpoint 0{idx + 1}
                </p>
                <h4 className="mt-1.5 font-display text-lg font-bold text-[#111827]">
                  {item.title}
                </h4>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{item.summary}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
