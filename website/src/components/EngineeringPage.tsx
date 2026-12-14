import { ArrowLeft, ArrowUpRight, Droplets, Lock, Sun, Wrench } from 'lucide-react';
import { BRAND_NAME, COMPANY_NAME } from '../data/lagoonData';
import SafetySecuritySection from './SafetySecuritySection';
import SolarElectricalSection from './SolarElectricalSection';
import VesselExplorerSection from './VesselExplorerSection';
import WaterManagementSection from './WaterManagementSection';

interface EngineeringPageProps {
  onBackToShowcase: () => void;
  onRequestDeckModal: (context?: string) => void;
}

const JUMP_SECTIONS = [
  { id: 'eng-structural', label: '01. Naval Engineering & Hulls', icon: Wrench },
  { id: 'eng-water', label: '02. Water Management (620 L)', icon: Droplets },
  { id: 'eng-electrical', label: '03. Solar & Electrical', icon: Sun },
  { id: 'eng-safety', label: '04. Security, Safety & ISO', icon: Lock },
];

export default function EngineeringPage({
  onBackToShowcase,
  onRequestDeckModal,
}: EngineeringPageProps) {
  const scrollToSection = (sectionId: string) => {
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div id="engineering" className="bg-white">
      {/* Page Hero & Quick Engineering Navigation */}
      <section className="border-b border-zinc-200 bg-white pt-8 pb-12 sm:pt-14 sm:pb-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={onBackToShowcase}
              className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-[#FAFAFA] px-3.5 py-2 text-xs font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
            >
              <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Back to {BRAND_NAME} Overview</span>
            </button>

            <p className="text-xs font-semibold text-zinc-500">
              {COMPANY_NAME} · Technical Systems &amp; Survey Pack
            </p>
          </div>

          <div className="mt-6 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
                Technical Blueprint · Naval, Electrical, Security &amp; Water
              </p>
              <h1 className="mt-2 max-w-3xl text-balance font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-5xl">
                Engineering, Electrical, Security &amp; Water Management
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-zinc-600 sm:text-base">
                Detailed structural hull specs, closed-loop 620 L water routing, 900 W solar power architecture, physical hatch security, and marine ISO certification standards kept organized in one dedicated dossier.
              </p>
            </div>

            <button
              type="button"
              onClick={() =>
                onRequestDeckModal('Technical & Survey Inquiry: Requesting full CAD, Electrical & Stability Dossier')
              }
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-xs font-bold text-white shadow-sm whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C] sm:w-auto lg:self-auto"
            >
              <span>Request Engineering Dossier</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Interactive Section Jump Buttons */}
          <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {JUMP_SECTIONS.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => scrollToSection(item.id)}
                  className="flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border border-zinc-200 bg-[#FAFAFA] px-4 py-3 text-left text-xs font-bold text-[#111827] shadow-xs transition-all duration-150 hover:border-[#DC2626] hover:bg-white hover:text-[#DC2626]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-red-50 text-[#DC2626]">
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 01: Naval Engineering, 3D Renders & Hull Bays */}
      <VesselExplorerSection />

      {/* 02: Water Management & Zero-Discharge Plumbing */}
      <WaterManagementSection />

      {/* 03: Off-Grid Solar & 25.6 V Electrical Architecture */}
      <SolarElectricalSection />

      {/* 04: Security, Deck Safety & ISO Compliance */}
      <SafetySecuritySection />
    </div>
  );
}
