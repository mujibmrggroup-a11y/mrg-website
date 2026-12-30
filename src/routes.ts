import { COMPANY_INFO, SERVICES } from './data/mrgData';

export const SITE_ORIGIN = 'https://mrg-website-ashen.vercel.app';

export type PageRoute =
  | 'home'
  | 'systems'
  | 'service'
  | 'suppliers'
  | 'about'
  | 'projects'
  | 'organizations'
  | 'contact';

export interface RouteMatch {
  route: PageRoute;
  serviceId?: string;
}

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  priority: string;
  schemaType: 'Organization' | 'CollectionPage' | 'AboutPage' | 'Service' | 'ContactPage';
  serviceId?: string;
}

export function getRoutePath(route: PageRoute, serviceId?: string): string {
  switch (route) {
    case 'home':
      return '/';
    case 'systems':
      return '/systems/';
    case 'service':
      return serviceId ? `/services/${serviceId}/` : '/systems/';
    case 'suppliers':
      return '/suppliers/';
    case 'about':
      return '/about/';
    case 'projects':
      return '/projects/';
    case 'organizations':
      return '/organizations/';
    case 'contact':
      return '/contact/';
  }
}

export function parsePathname(pathname: string): RouteMatch {
  const normalized = pathname.replace(/\/+$/, '') || '/';
  if (normalized === '/') return { route: 'home' };
  if (normalized === '/systems' || normalized === '/services') return { route: 'systems' };
  if (normalized === '/suppliers') return { route: 'suppliers' };
  if (normalized === '/about') return { route: 'about' };
  if (normalized === '/projects') return { route: 'projects' };
  if (normalized === '/organizations' || normalized === '/clients') {
    return { route: 'organizations' };
  }
  if (normalized === '/contact') return { route: 'contact' };

  const serviceMatch = normalized.match(/^\/services\/([a-z0-9-]+)$/i);
  if (serviceMatch) {
    const slug = serviceMatch[1].toLowerCase();
    if (SERVICES.some((s) => s.id === slug)) {
      return { route: 'service', serviceId: slug };
    }
  }

  return { route: 'home' };
}

export const ALL_ROUTES: RouteMeta[] = [
  {
    path: '/',
    title: 'MRG Waterproofing & Flooring — Insulation & Waterproofing, Dubai',
    description:
      'M R G Insulation Works L.L.C (MRG Waterproofing & Flooring). DCL-certified waterproofing, GRS roof insulation, GRP lining, polyurea coating, and industrial flooring specialists in the UAE since 2008.',
    priority: '1.0',
    schemaType: 'Organization',
  },
  {
    path: '/systems/',
    title: 'Waterproofing & Insulation Systems | MRG Waterproofing & Flooring',
    description:
      'Explore MRG Waterproofing & Flooring’s ten specialized building envelope divisions: GRS roofing, substructure tanking, industrial flooring, wet areas, foam concrete, GRP tank lining, pools, polyurea, EIFS, and metal roofs.',
    priority: '0.9',
    schemaType: 'CollectionPage',
  },
  {
    path: '/suppliers/',
    title: 'Materials & Suppliers | MRG Waterproofing & Flooring',
    description:
      'Complete list of 16 main manufacturers and 6 additional material suppliers whose waterproofing, insulation, PU foam, membrane, coating, and grout systems MRG installs across the UAE.',
    priority: '0.8',
    schemaType: 'CollectionPage',
  },
  {
    path: '/about/',
    title: 'About MRG Waterproofing & Flooring | Approvals & Team',
    description:
      'Established in Dubai in 2008. View M R G Insulation Works L.L.C’s BS EN 14315-1:2013 & DCL #CL16020394 certification, mission, and organization structure.',
    priority: '0.8',
    schemaType: 'AboutPage',
  },
  {
    path: '/projects/',
    title: 'UAE Project Portfolio & Register | MRG Waterproofing & Flooring',
    description:
      'Browse MRG Waterproofing & Flooring’s featured UAE projects, selected ongoing and recent developments, and searchable register of 394 completed and ongoing waterproofing and insulation contracts.',
    priority: '0.9',
    schemaType: 'CollectionPage',
  },
  {
    path: '/organizations/',
    title: 'Organizations on Projects | MRG Waterproofing & Flooring',
    description:
      'Developers, main contractors, engineers, consultants, and public authorities associated with projects across MRG Waterproofing & Flooring’s UAE portfolio.',
    priority: '0.8',
    schemaType: 'CollectionPage',
  },
  {
    path: '/contact/',
    title: 'Contact & BOQ Quote Request | MRG Waterproofing & Flooring',
    description:
      'Request a BOQ estimate, technical submittal, or site inspection from M R G Insulation Works L.L.C, Warehouse 10, Al Hadi Compound, 13C Street, Al Quoz Industrial Area 3, Dubai, P.O. Box 234675.',
    priority: '0.9',
    schemaType: 'ContactPage',
  },
  ...SERVICES.map((service): RouteMeta => ({
    path: `/services/${service.id}/`,
    title: `${service.name} | ${COMPANY_INFO.brandName}`,
    description: `${service.summary} ${service.standards.join(' · ')}. Delivered across the UAE by ${COMPANY_INFO.legalName}.`,
    priority: '0.8',
    schemaType: 'Service',
    serviceId: service.id,
  })),
];
