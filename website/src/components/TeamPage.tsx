import { ArrowLeft, ArrowUpRight, Mail } from 'lucide-react';
import { useState } from 'react';
import {
  BRAND_NAME,
  COMPANY_NAME,
  INQUIRY_EMAIL,
  TEAM_MEMBERS,
  TeamMember,
} from '../data/lagoonData';

interface TeamPageProps {
  onBackToShowcase: () => void;
  onRequestDeckModal: (context?: string) => void;
}

function MemberSmallAvatar({ member }: { member: TeamMember }) {
  const [imgFailed, setImgFailed] = useState(false);

  if (member.avatarSrc && !imgFailed) {
    return (
      <img
        src={member.avatarSrc}
        alt={member.name}
        referrerPolicy="no-referrer"
        onError={() => setImgFailed(true)}
        className={`h-12 w-12 shrink-0 rounded-full border border-zinc-200 object-cover ${
          member.avatarPosition ?? 'object-top'
        }`}
      />
    );
  }

  return (
    <div
      className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br ${member.accentBg} font-display text-xs font-bold text-white`}
      aria-hidden="true"
    >
      {member.initials}
    </div>
  );
}

export default function TeamPage({ onBackToShowcase, onRequestDeckModal }: TeamPageProps) {
  return (
    <section className="min-h-[calc(100vh-140px)] bg-[#FAFAFA] py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Top Breadcrumb + Back Action */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToShowcase}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-xl border border-zinc-200 bg-white px-3.5 py-2 text-xs font-semibold text-[#111827] shadow-xs transition-colors hover:border-[#DC2626] hover:text-[#DC2626]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to {BRAND_NAME}</span>
          </button>

          <p className="text-xs font-semibold text-zinc-500">
            {COMPANY_NAME} · Our Team
          </p>
        </div>

        {/* Compact Header */}
        <div className="mt-6 border-b border-zinc-200 pb-5">
          <p className="text-xs font-semibold tracking-wider text-[#DC2626] uppercase">
            Our Team · 10 Members
          </p>
          <h1 className="mt-1.5 font-display text-3xl font-bold tracking-tight text-[#111827] sm:text-4xl">
            The Team Behind {BRAND_NAME}
          </h1>
        </div>

        {/* Compact 2-Column Member Cards (Avatar + Name Only) */}
        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
          {TEAM_MEMBERS.map((member) => (
            <article
              key={member.id}
              className="flex items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 shadow-xs transition-colors hover:border-[#DC2626]/50"
            >
              <div className="flex min-w-0 items-center gap-3.5">
                <MemberSmallAvatar member={member} />
                <div className="min-w-0">
                  <h2 className="truncate font-display text-sm font-bold text-[#111827]">
                    {member.name}
                  </h2>
                  <p className="text-[11px] font-medium text-zinc-500">Team Member</p>
                </div>
              </div>

              <span className="font-mono-num shrink-0 text-xs font-semibold text-[#DC2626]">
                {String(member.order).padStart(2, '0')}
              </span>
            </article>
          ))}
        </div>

        {/* Compact Team Contact CTA */}
        <div className="mt-8 flex flex-col justify-between gap-4 rounded-2xl border border-[#1F2937] bg-[#111827] p-5 text-white shadow-md sm:flex-row sm:flex-wrap sm:items-center">
          <div>
            <p className="text-xs font-semibold text-[#EF4444]">Direct Team Contact</p>
            <p className="mt-0.5 text-sm font-bold text-white">
              Reach out to {COMPANY_NAME} regarding a pilot build or fleet partnership.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
            <a
              href={`mailto:${INQUIRY_EMAIL}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl border border-white/20 px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:border-[#EF4444]/60 hover:bg-white/10 sm:w-auto"
            >
              <Mail className="h-3.5 w-3.5 shrink-0 text-[#EF4444]" aria-hidden="true" />
              <span className="break-all sm:break-normal">{INQUIRY_EMAIL}</span>
            </a>
            <button
              type="button"
              onClick={() => onRequestDeckModal('Direct inquiry for the Serandib Constructions team')}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-[#DC2626] px-4 py-2 text-xs font-bold text-white shadow-xs transition-colors hover:bg-[#B91C1C] sm:w-auto"
            >
              <span>Contact Team</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
