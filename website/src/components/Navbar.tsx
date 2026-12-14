import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_NAME } from '../data/lagoonData';

export type AppPage = 'showcase' | 'engineering' | 'team';

interface NavbarProps {
  currentPage: AppPage;
  onNavigatePage: (page: AppPage, sectionHash?: string) => void;
  onOpenDeckModal: () => void;
}

const SHOWCASE_LINKS = [
  { label: 'Why Us', href: '#why-choose-us' },
  { label: 'Experiences', href: '#experiences' },
  { label: 'Spaces', href: '#spaces' },
  { label: 'Build Cost', href: '#build-cost' },
];

export default function Navbar({
  currentPage,
  onNavigatePage,
  onOpenDeckModal,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handlePageClick = (e: React.MouseEvent<HTMLAnchorElement>, page: AppPage, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigatePage(page, href);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-zinc-200/90 bg-white/95 backdrop-blur-xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6 lg:gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => handlePageClick(e, 'showcase', '#top')}
          className="font-display text-xl font-bold tracking-tight text-[#111827] whitespace-nowrap shrink-0 sm:text-2xl focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
        >
          {BRAND_NAME}
        </a>

        {/* Zone 2: Concise single-line navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-6 text-[13px] font-semibold text-zinc-600 lg:flex xl:gap-7"
        >
          {SHOWCASE_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handlePageClick(e, 'showcase', link.href)}
              className="whitespace-nowrap shrink-0 py-1 transition-colors duration-150 hover:text-[#DC2626] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626]"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#engineering"
            onClick={(e) => handlePageClick(e, 'engineering', '#engineering')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
              currentPage === 'engineering'
                ? 'text-[#DC2626] underline decoration-[#DC2626] decoration-2 underline-offset-8'
                : 'hover:text-[#DC2626]'
            }`}
          >
            Engineering
          </a>
          <a
            href="#team"
            onClick={(e) => handlePageClick(e, 'team', '#team')}
            className={`whitespace-nowrap shrink-0 py-1 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#DC2626] ${
              currentPage === 'team'
                ? 'text-[#DC2626] underline decoration-[#DC2626] decoration-2 underline-offset-8'
                : 'hover:text-[#DC2626]'
            }`}
          >
            Our Team
          </a>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenDeckModal}
            className="hidden cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-xs whitespace-nowrap shrink-0 transition-all duration-150 hover:bg-[#B91C1C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#DC2626] sm:inline-flex sm:text-[13px]"
          >
            Request Investor Deck
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 cursor-pointer items-center justify-center rounded-xl border border-zinc-200 text-[#111827] transition-colors hover:bg-zinc-100 lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileMenuOpen && (
        <div className="max-h-[calc(100vh-68px)] overflow-y-auto border-t border-zinc-200/90 bg-white px-4 py-4 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {SHOWCASE_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={(e) => handlePageClick(e, 'showcase', link.href)}
                className="rounded-lg px-3 py-3 text-sm font-semibold text-[#111827] transition-colors hover:bg-zinc-100 hover:text-[#DC2626]"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#engineering"
              onClick={(e) => handlePageClick(e, 'engineering', '#engineering')}
              className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors hover:bg-zinc-100 ${
                currentPage === 'engineering' ? 'bg-red-50 text-[#DC2626]' : 'text-[#111827]'
              }`}
            >
              Engineering, Electrical, Security &amp; Water
            </a>
            <a
              href="#team"
              onClick={(e) => handlePageClick(e, 'team', '#team')}
              className={`rounded-lg px-3 py-3 text-sm font-semibold transition-colors hover:bg-zinc-100 ${
                currentPage === 'team' ? 'bg-red-50 text-[#DC2626]' : 'text-[#111827]'
              }`}
            >
              Our Team
            </a>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenDeckModal();
              }}
              className="mt-2 min-h-[44px] w-full cursor-pointer rounded-xl bg-[#DC2626] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#B91C1C]"
            >
              Request Investor Deck
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
