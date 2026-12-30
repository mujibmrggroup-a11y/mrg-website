import type { MouseEvent } from 'react';
import { COMPANY_INFO, MEDIA_ASSETS, SERVICES } from '../data/mrgData';
import { getRoutePath, type PageRoute } from '../routes';

interface FooterProps {
  onNavigate: (route: PageRoute, serviceId?: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const handleLink = (
    e: MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    serviceId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, serviceId);
  };

  return (
    <footer className="bg-gradient-to-br from-[#0E1821] via-[#132433] to-[#1D3219] text-slate-300">
      <div aria-hidden="true" className="h-1 w-full bg-mrg-tricolor" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <a
              href={getRoutePath('home')}
              onClick={(e) => handleLink(e, 'home')}
              aria-label={COMPANY_INFO.brandName}
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-90"
            >
              <img
                src={MEDIA_ASSETS.logoTransparent}
                alt={COMPANY_INFO.brandName}
                className="h-11 w-auto object-contain brightness-110 sm:h-12"
              />
            </a>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-slate-300">
              {COMPANY_INFO.legalName} Specialist waterproofing, thermal insulation,
              GRP tank lining, and industrial flooring contractor serving the UAE since{' '}
              {COMPANY_INFO.foundedYear}.
            </p>
            <p className="mt-4 font-mono text-xs text-[#C7E68A] tabular-nums">
              {COMPANY_INFO.certificationCode} · DCL #{COMPANY_INFO.dclLicense}
            </p>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Core Systems
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(0, 5).map((service) => (
                <li key={service.id}>
                  <a
                    href={getRoutePath('service', service.id)}
                    onClick={(e) => handleLink(e, 'service', service.id)}
                    className="text-left text-slate-300/85 transition-colors hover:text-white"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Specialized Coatings
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {SERVICES.slice(5).map((service) => (
                <li key={service.id}>
                  <a
                    href={getRoutePath('service', service.id)}
                    onClick={(e) => handleLink(e, 'service', service.id)}
                    className="text-left text-slate-300/85 transition-colors hover:text-white"
                  >
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold tracking-wide text-white">
              Contact
            </h3>
            <div className="mt-4 space-y-2.5 text-sm text-slate-300/85">
              <p>
                {COMPANY_INFO.addressLine1}, {COMPANY_INFO.addressCompound}
                <br />
                13C Street, {COMPANY_INFO.addressLine2}
                <br />
                {COMPANY_INFO.poBox}
              </p>
              <p>
                <a href={COMPANY_INFO.phoneHref} className="font-mono text-xs hover:text-white tabular-nums">
                  {COMPANY_INFO.phone}
                </a>
              </p>
              <p>
                <a href={COMPANY_INFO.emailHref} className="hover:text-white">
                  {COMPANY_INFO.email}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/12 pt-8 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © 2026 {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <a href={getRoutePath('systems')} onClick={(e) => handleLink(e, 'systems')} className="hover:text-white transition-colors">Systems</a>
            <a href={getRoutePath('suppliers')} onClick={(e) => handleLink(e, 'suppliers')} className="hover:text-white transition-colors">Suppliers</a>
            <a href={getRoutePath('about')} onClick={(e) => handleLink(e, 'about')} className="hover:text-white transition-colors">About</a>
            <a href={getRoutePath('projects')} onClick={(e) => handleLink(e, 'projects')} className="hover:text-white transition-colors">Projects</a>
            <a href={getRoutePath('organizations')} onClick={(e) => handleLink(e, 'organizations')} className="hover:text-white transition-colors">Organizations</a>
            <a href={getRoutePath('contact')} onClick={(e) => handleLink(e, 'contact')} className="hover:text-white transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
