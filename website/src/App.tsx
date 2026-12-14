import { useEffect, useState } from 'react';
import BuildCostSection from './components/BuildCostSection';
import CharterPackagesSection from './components/CharterPackagesSection';
import ComparisonMatrixSection from './components/ComparisonMatrixSection';
import EngineeringPage from './components/EngineeringPage';
import Footer from './components/Footer';
import HeroSection from './components/HeroSection';
import InvestorDeckModal from './components/InvestorDeckModal';
import MarketOpportunitySection from './components/MarketOpportunitySection';
import Navbar, { AppPage } from './components/Navbar';
import SpacesOverviewSection from './components/SpacesOverviewSection';
import TeamPage from './components/TeamPage';
import WhyChooseUsSection from './components/WhyChooseUsSection';
import { CharterPackage } from './data/lagoonData';

const ENGINEERING_HASHES = new Set([
  '#engineering',
  '#eng-structural',
  '#eng-water',
  '#eng-electrical',
  '#eng-safety',
]);

function resolvePageFromHash(hash: string): AppPage {
  if (hash === '#team') return 'team';
  if (ENGINEERING_HASHES.has(hash)) return 'engineering';
  return 'showcase';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<AppPage>(() =>
    typeof window !== 'undefined' ? resolvePageFromHash(window.location.hash) : 'showcase'
  );

  const [deckModalOpen, setDeckModalOpen] = useState(false);
  const [modalContext, setModalContext] = useState('');

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentPage(resolvePageFromHash(window.location.hash));
    };
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const navigateToPage = (page: AppPage, sectionHash?: string) => {
    setCurrentPage(page);

    if (page === 'team') {
      if (window.location.hash !== '#team') {
        window.history.pushState(null, '', '#team');
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    if (page === 'engineering') {
      const targetHash = sectionHash && ENGINEERING_HASHES.has(sectionHash)
        ? sectionHash
        : '#engineering';
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
      if (targetHash === '#engineering') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        requestAnimationFrame(() => {
          const el = document.querySelector(targetHash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        });
      }
      return;
    }

    if (sectionHash && sectionHash !== '#top') {
      window.history.pushState(null, '', sectionHash);
      requestAnimationFrame(() => {
        const el = document.querySelector(sectionHash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        }
      });
    } else {
      window.history.pushState(null, '', '#top');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openModalWithContext = (context = '') => {
    setModalContext(context);
    setDeckModalOpen(true);
  };

  const handleInquirePackage = (pkg: CharterPackage) => {
    openModalWithContext(`Charter Package Inquiry: ${pkg.title} (${pkg.timeWindow})`);
  };

  return (
    <div className="min-h-screen bg-white text-[#111827]">
      <Navbar
        currentPage={currentPage}
        onNavigatePage={navigateToPage}
        onOpenDeckModal={() => openModalWithContext('')}
      />

      <main>
        {currentPage === 'team' ? (
          <TeamPage
            onBackToShowcase={() => navigateToPage('showcase', '#top')}
            onRequestDeckModal={openModalWithContext}
          />
        ) : currentPage === 'engineering' ? (
          <EngineeringPage
            onBackToShowcase={() => navigateToPage('showcase', '#top')}
            onRequestDeckModal={openModalWithContext}
          />
        ) : (
          <>
            <HeroSection />
            <WhyChooseUsSection />
            <CharterPackagesSection onInquirePackage={handleInquirePackage} />
            <SpacesOverviewSection onNavigatePage={navigateToPage} />
            <MarketOpportunitySection />
            <BuildCostSection
              onRequestBuildBreakdown={(summary) => openModalWithContext(summary)}
            />
            <ComparisonMatrixSection />
          </>
        )}
      </main>

      <Footer
        onNavigatePage={navigateToPage}
        onOpenDeckModal={() => openModalWithContext('')}
      />

      <InvestorDeckModal
        isOpen={deckModalOpen}
        initialContext={modalContext}
        onClose={() => setDeckModalOpen(false)}
      />
    </div>
  );
}
