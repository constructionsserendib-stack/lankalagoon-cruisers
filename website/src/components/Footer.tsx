import { ArrowUpRight, Mail } from 'lucide-react';
import { BRAND_NAME, COMPANY_NAME, INQUIRY_EMAIL } from '../data/lagoonData';
import { AppPage } from './Navbar';

interface FooterProps {
  onNavigatePage: (page: AppPage, sectionHash?: string) => void;
  onOpenDeckModal: () => void;
}

export default function Footer({ onNavigatePage, onOpenDeckModal }: FooterProps) {
  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, page: AppPage, href: string) => {
    e.preventDefault();
    onNavigatePage(page, href);
  };

  return (
    <footer className="bg-[#111827] text-zinc-50">
      {/* Conversion CTA Band */}
      <div className="border-b border-white/10 py-16 sm:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div>
            <p className="text-xs font-semibold tracking-wider text-[#EF4444] uppercase">
              {COMPANY_NAME} · 5083 Marine Aluminum Fabrication &amp; Charter Structuring
            </p>
            <h2 className="mt-2 max-w-2xl text-balance font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Launch a Zero-Land Lagoon Cruiser Pilot or Multi-Unit Fleet
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-300">
              Request the complete CapEx build schedule, ISO scantling drawings, and dry-zone lagoon deployment dossier directly from our engineering and investor relations desk.
            </p>
          </div>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center sm:gap-3.5 shrink-0">
            <button
              type="button"
              onClick={onOpenDeckModal}
              className="inline-flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#DC2626] px-5 py-3 text-sm font-bold text-white shadow-md whitespace-nowrap shrink-0 transition-colors hover:bg-[#B91C1C] sm:w-auto"
            >
              <span>Request Investor Deck</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </button>

            <a
              href={`mailto:${INQUIRY_EMAIL}`}
              className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-white/20 px-4 py-3 text-sm font-semibold text-white transition-colors hover:border-[#EF4444]/60 hover:bg-white/6 sm:w-auto"
            >
              <Mail className="h-4 w-4 shrink-0 text-[#EF4444]" aria-hidden="true" />
              <span className="break-all sm:break-normal">{INQUIRY_EMAIL}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Quiet Footer */}
      <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 py-8 text-xs text-zinc-400 sm:flex-row sm:items-center sm:px-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
          <span className="font-display text-base font-bold text-white">{BRAND_NAME}</span>
          <span aria-hidden="true">·</span>
          <span>Engineered by {COMPANY_NAME}</span>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap items-center gap-5">
          <a
            href="#why-choose-us"
            onClick={(e) => handleLink(e, 'showcase', '#why-choose-us')}
            className="transition-colors hover:text-[#EF4444]"
          >
            Why Choose Us
          </a>
          <a
            href="#experiences"
            onClick={(e) => handleLink(e, 'showcase', '#experiences')}
            className="transition-colors hover:text-[#EF4444]"
          >
            Experiences
          </a>
          <a
            href="#spaces"
            onClick={(e) => handleLink(e, 'showcase', '#spaces')}
            className="transition-colors hover:text-[#EF4444]"
          >
            Living Spaces
          </a>
          <a
            href="#opportunity"
            onClick={(e) => handleLink(e, 'showcase', '#opportunity')}
            className="transition-colors hover:text-[#EF4444]"
          >
            2026 Market Gap
          </a>
          <a
            href="#build-cost"
            onClick={(e) => handleLink(e, 'showcase', '#build-cost')}
            className="transition-colors hover:text-[#EF4444]"
          >
            Build Cost
          </a>
          <a
            href="#engineering"
            onClick={(e) => handleLink(e, 'engineering', '#engineering')}
            className="font-semibold text-[#FCA5A5] transition-colors hover:text-white"
          >
            Engineering, Electrical &amp; Water
          </a>
          <a
            href="#team"
            onClick={(e) => handleLink(e, 'team', '#team')}
            className="font-semibold text-[#EF4444] transition-colors hover:text-white"
          >
            Our Team
          </a>
        </nav>

        <p>© {new Date().getFullYear()} {COMPANY_NAME}. All rights reserved.</p>
      </div>
    </footer>
  );
}
