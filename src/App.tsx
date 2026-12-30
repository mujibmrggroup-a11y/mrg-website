import { useCallback, useEffect, useState } from 'react';
import { Header } from './components/Header';
import { HomeOverview } from './components/HomeOverview';
import { ServicesSection } from './components/ServicesSection';
import { ServiceDetailPage } from './components/ServiceDetailPage';
import { SuppliersPage } from './components/SuppliersPage';
import { CompanyStandardsSection } from './components/CompanyStandardsSection';
import { ProjectsSection } from './components/ProjectsSection';
import { ClientsSection } from './components/ClientsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { SERVICES } from './data/mrgData';
import {
  ALL_ROUTES,
  getRoutePath,
  parsePathname,
  type PageRoute,
  type RouteMatch,
} from './routes';

export type { PageRoute };

interface AppProps {
  initialPath?: string;
  initialSearch?: string;
}

function getInitialSearchTerm(search: string): string {
  try {
    const params = new URLSearchParams(search);
    return params.get('q')?.trim() || '';
  } catch {
    return '';
  }
}

function getInitialServiceName(search: string): string {
  try {
    const params = new URLSearchParams(search);
    const param = params.get('service')?.trim();
    if (param && SERVICES.some((s) => s.name === param)) {
      return param;
    }
  } catch {
    // ignore malformed query string
  }
  return SERVICES[0].name;
}

export default function App({ initialPath, initialSearch }: AppProps = {}) {
  const [routeMatch, setRouteMatch] = useState<RouteMatch>(() => {
    if (initialPath !== undefined) return parsePathname(initialPath);
    if (typeof window === 'undefined') return { route: 'home' };
    return parsePathname(window.location.pathname);
  });

  const [selectedService, setSelectedService] = useState<string>(() => {
    const search =
      initialSearch !== undefined
        ? initialSearch
        : typeof window === 'undefined'
        ? ''
        : window.location.search;
    return getInitialServiceName(search);
  });

  const [externalProjectSearch, setExternalProjectSearch] = useState<{
    term: string;
    nonce: number;
  } | null>(() => {
    const search =
      initialSearch !== undefined
        ? initialSearch
        : typeof window === 'undefined'
        ? ''
        : window.location.search;
    const term = getInitialSearchTerm(search);
    return term ? { term, nonce: 1 } : null;
  });

  // Keep document.title synchronized on client-side SPA transitions
  useEffect(() => {
    const path = getRoutePath(routeMatch.route, routeMatch.serviceId);
    const meta = ALL_ROUTES.find((r) => r.path === path);
    if (meta && typeof document !== 'undefined') {
      document.title = meta.title;
    }
  }, [routeMatch]);

  useEffect(() => {
    const onPopState = () => {
      setRouteMatch(parsePathname(window.location.pathname));
      const term = getInitialSearchTerm(window.location.search);
      if (term) {
        setExternalProjectSearch({ term, nonce: Date.now() });
      }
      const svc = getInitialServiceName(window.location.search);
      setSelectedService(svc);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const navigate = useCallback(
    (
      route: PageRoute,
      options?: { serviceId?: string; scrollTargetId?: string; search?: string }
    ) => {
      const targetPath = getRoutePath(route, options?.serviceId);
      const targetUrl = `${targetPath}${options?.search ?? ''}`;

      if (
        typeof window !== 'undefined' &&
        `${window.location.pathname}${window.location.search}` !== targetUrl
      ) {
        window.history.pushState({}, '', targetUrl);
      }

      setRouteMatch({ route, serviceId: options?.serviceId });

      if (options?.scrollTargetId) {
        window.setTimeout(() => {
          const el = document.getElementById(options.scrollTargetId!);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }, 60);
      } else if (typeof window !== 'undefined') {
        window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
      }
    },
    []
  );

  const goToContact = useCallback(
    (serviceName?: string) => {
      if (serviceName) {
        setSelectedService(serviceName);
        navigate('contact', {
          search: `?service=${encodeURIComponent(serviceName)}`,
        });
      } else {
        navigate('contact');
      }
    },
    [navigate]
  );

  const handleFilterProjects = useCallback(
    (term: string) => {
      setExternalProjectSearch({ term, nonce: Date.now() });
      navigate('projects', {
        search: `?q=${encodeURIComponent(term)}`,
        scrollTargetId: 'project-register',
      });
    },
    [navigate]
  );

  const activeService =
    routeMatch.route === 'service'
      ? SERVICES.find((s) => s.id === routeMatch.serviceId) ?? SERVICES[0]
      : null;

  return (
    <div className="flex min-h-screen flex-col bg-[#F8F9FA] text-[#0F172A]">
      <Header
        currentPage={routeMatch.route}
        onNavigate={(route) => navigate(route)}
        onRequestQuote={() => goToContact()}
      />
      <main className="flex-1">
        {routeMatch.route === 'home' && (
          <HomeOverview
            onNavigate={(route, serviceId) => navigate(route, { serviceId })}
            onRequestQuote={() => goToContact()}
          />
        )}
        {routeMatch.route === 'systems' && (
          <ServicesSection
            onOpenServicePage={(serviceId) => navigate('service', { serviceId })}
            onEnquireService={goToContact}
          />
        )}
        {routeMatch.route === 'service' && activeService && (
          <ServiceDetailPage
            service={activeService}
            onNavigate={(route, serviceId) => navigate(route, { serviceId })}
            onEnquireService={goToContact}
          />
        )}
        {routeMatch.route === 'suppliers' && <SuppliersPage />}
        {routeMatch.route === 'about' && <CompanyStandardsSection />}
        {routeMatch.route === 'projects' && (
          <ProjectsSection externalSearchQuery={externalProjectSearch} />
        )}
        {routeMatch.route === 'organizations' && (
          <ClientsSection onFilterProjects={handleFilterProjects} />
        )}
        {routeMatch.route === 'contact' && (
          <ContactSection selectedService={selectedService} />
        )}
      </main>
      <Footer
        onNavigate={(route, serviceId) => navigate(route, { serviceId })}
      />
    </div>
  );
}
