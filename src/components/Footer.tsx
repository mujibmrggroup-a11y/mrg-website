import { COMPANY_INFO, MEDIA_ASSETS, SERVICES } from '../data/mrgData';
import type { PageRoute } from '../App';

interface FooterProps {
  onNavigate: (route: PageRoute) => void;
  onSelectService: (serviceName: string) => void;
}

export function Footer({ onNavigate, onSelectService }: FooterProps) {
  return (
    <footer className="bg-gradient-to-br from-[#0E1821] via-[#132433] to-[#1D3219] text-slate-300">
      <div aria-hidden="true" className="h-1 w-full bg-mrg-tricolor" />
      <div className="mx-auto max-w-7xl px-5 py-14 sm:px-6 lg:px-10 lg:py-16">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">
          <div className="sm:col-span-2 lg:col-span-4">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              aria-label={COMPANY_INFO.brandName}
              className="inline-flex items-center transition-opacity duration-150 hover:opacity-90 cursor-pointer"
            >
              <img
                src={MEDIA_ASSETS.logoTransparent}
                alt="MRG Group"
                className="h-11 w-auto object-contain brightness-110 sm:h-12"
              />
            </button>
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
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left text-slate-300/85 transition-colors hover:text-white cursor-pointer"
                  >
                    {service.name}
                  </button>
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
                  <button
                    type="button"
                    onClick={() => onSelectService(service.name)}
                    className="text-left text-slate-300/85 transition-colors hover:text-white cursor-pointer"
                  >
                    {service.name}
                  </button>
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
                {COMPANY_INFO.addressCompound}
                <br />
                {COMPANY_INFO.addressLine1}
                <br />
                {COMPANY_INFO.addressLine2}
                <br />
                Dubai, UAE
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
            © {new Date().getFullYear()} {COMPANY_INFO.legalName} All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            <button type="button" onClick={() => onNavigate('systems')} className="hover:text-white transition-colors cursor-pointer">Systems</button>
            <button type="button" onClick={() => onNavigate('about')} className="hover:text-white transition-colors cursor-pointer">About</button>
            <button type="button" onClick={() => onNavigate('projects')} className="hover:text-white transition-colors cursor-pointer">Projects</button>
            <button type="button" onClick={() => onNavigate('organizations')} className="hover:text-white transition-colors cursor-pointer">Organizations</button>
            <button type="button" onClick={() => onNavigate('contact')} className="hover:text-white transition-colors cursor-pointer">Contact</button>
          </div>
        </div>
      </div>
    </footer>
  );
}
