import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomeOverview } from './components/HomeOverview';
import { ServicesSection } from './components/ServicesSection';
import { CompanyStandardsSection } from './components/CompanyStandardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/mrgData';

export type PageRoute =
  | 'home'
  | 'systems'
  | 'about'
  | 'projects'
  | 'organizations'
  | 'contact';

const VALID_ROUTES: readonly PageRoute[] = [
  'home',
  'systems',
  'about',
  'projects',
  'organizations',
  'contact',
];

function parseHashRoute(hash: string): PageRoute {
  const cleaned = hash.replace(/^#\/?/, '').trim().toLowerCase();
  if (cleaned === '' || cleaned === 'top') return 'home';
  if (VALID_ROUTES.includes(cleaned as PageRoute)) {
    return cleaned as PageRoute;
  }
  return 'home';
}

export default function App() {
  const [currentPage, setCurrentPage] = useState<PageRoute>(() =>
    typeof window === 'undefined' ? 'home' : parseHashRoute(window.location.hash)
  );
  const [selectedService, setSelectedService] = useState<string>(SERVICES[0].name);
  const [externalProjectSearch, setExternalProjectSearch] = useState<{
    term: string;
    nonce: number;
  } | null>(null);

  useEffect(() => {
    const onHashChange = () => {
      setCurrentPage(parseHashRoute(window.location.hash));
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((route: PageRoute, scrollTargetId?: string) => {
    const targetHash = route === 'home' ? '#/' : `#/${route}`;
    if (window.location.hash !== targetHash) {
      window.location.hash = targetHash;
    }
    setCurrentPage(route);

    if (scrollTargetId) {
      window.setTimeout(() => {
        const el = document.getElementById(scrollTargetId);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    }
  }, []);

  const goToContact = useCallback(
    (serviceName?: string) => {
      if (serviceName) {
        setSelectedService(serviceName);
      }
      navigate('contact');
    },
    [navigate]
  );

  const handleFilterProjects = useCallback(
    (term: string) => {
      setExternalProjectSearch({ term, nonce: Date.now() });
      navigate('projects', 'project-register');
    },
    [navigate]
  );

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Header
        currentPage={currentPage}
        onNavigate={(route) => navigate(route)}
        onRequestQuote={() => goToContact()}
      />
      <main className="flex-1">
        {currentPage === 'home' && (
          <HomeOverview
            onNavigate={(route) => navigate(route)}
            onRequestQuote={() => goToContact()}
          />
        )}
        {currentPage === 'systems' && (
          <ServicesSection onEnquireService={goToContact} />
        )}
        {currentPage === 'about' && <CompanyStandardsSection />}
        {currentPage === 'projects' && (
          <ProjectsSection externalSearchQuery={externalProjectSearch} />
        )}
        {currentPage === 'organizations' && (
          <ClientsSection onFilterProjects={handleFilterProjects} />
        )}
        {currentPage === 'contact' && (
          <ContactSection selectedService={selectedService} />
        )}
      </main>
      <Footer
        onNavigate={(route) => navigate(route)}
        onSelectService={goToContact}
      />
    </div>
  );
}
