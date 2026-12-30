import type { MouseEvent } from 'react';
import { ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  FEATURED_PROJECTS,
  MAIN_SUPPLIERS,
  ONGOING_PROJECTS,
  SERVICES,
} from '../data/mrgData';
import { getRoutePath, type PageRoute } from '../routes';
import { HeroSection } from './HeroSection';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface HomeOverviewProps {
  onNavigate: (route: PageRoute, serviceId?: string) => void;
  onRequestQuote: () => void;
}

const FEATURED_SYSTEM_PREVIEW = SERVICES.slice(0, 3);
const FEATURED_PROJECT_PREVIEW = FEATURED_PROJECTS.slice(0, 2);

export function HomeOverview({ onNavigate, onRequestQuote }: HomeOverviewProps) {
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
    <>
      <HeroSection
        onRequestQuote={onRequestQuote}
        onExploreProjects={() => onNavigate('projects')}
      />

      {/* Systems snapshot */}
      <section className="border-b border-[#DCE3DE] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-[#E6ECE7] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
                Core Capabilities
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.12] text-[#132230]">
                Waterproofing, thermal roofing &amp; coatings
              </h2>
            </div>
            <a
              href={getRoutePath('systems')}
              onClick={(e) => handleLink(e, 'systems')}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#111E2B] hover:text-[#285C96] whitespace-nowrap shrink-0"
            >
              <span>View all 10 systems</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
            {FEATURED_SYSTEM_PREVIEW.map((service) => {
              const isContain = service.imageFit === 'contain';
              return (
                <a
                  key={service.id}
                  href={getRoutePath('service', service.id)}
                  onClick={(e) => handleLink(e, 'service', service.id)}
                  className="group flex flex-col rounded-2xl border border-[#DCE3DE] bg-white p-3 shadow-arch-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#84B22E] hover:shadow-arch"
                >
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden rounded-xl ${
                      isContain ? 'border border-[#E6ECE7] bg-white p-3' : 'bg-[#132230]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className={`h-full w-full transition-transform duration-500 group-hover:scale-[1.04] ${
                        isContain ? 'object-contain mix-blend-multiply' : 'object-cover'
                      }`}
                      containerClassName="h-full w-full"
                      fallbackTitle={service.name}
                    />
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-4">
                    <div>
                      <p className="font-mono text-xs font-semibold text-[#4B6E13] tabular-nums">
                        {service.index} · {service.code}
                      </p>
                      <h3 className="mt-1.5 font-display text-lg font-bold text-[#132230]">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5E70]">
                        {service.summary}
                      </p>
                    </div>
                    <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#285C96]">
                      <span>Open specification page</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Featured projects snapshot */}
      <section className="border-b border-[#DCE3DE] bg-gradient-to-b from-[#EFF4F7] to-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 border-b border-[#DCE3DE] pb-6 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-xl">
              <p className="text-xs font-semibold tracking-wide text-[#9B540E]">
                Verified Track Record
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.6rem,2.8vw,2.25rem)] font-bold leading-[1.12] text-[#132230]">
                Selected UAE projects
              </h2>
              <p className="mt-2 text-sm text-[#4A5E70]">
                {COMPLETED_PROJECTS.length} completed and {ONGOING_PROJECTS.length} ongoing
                packages recorded in our full project register.
              </p>
            </div>
            <a
              href={getRoutePath('projects')}
              onClick={(e) => handleLink(e, 'projects')}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#111E2B] hover:text-[#285C96] whitespace-nowrap shrink-0"
            >
              <span>View all projects &amp; register</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
            {FEATURED_PROJECT_PREVIEW.map((item) => (
              <TiltCard
                key={item.id}
                maxTilt={2.6}
                className="group flex flex-col rounded-2xl border border-[#DCE3DE] bg-white p-3 shadow-arch-sm shadow-arch-hover hover:border-[#64A1E0]"
              >
                {item.approvedToPublish && (
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#132230]">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      containerClassName="h-full w-full"
                      fallbackTitle={item.title}
                    />
                  </div>
                )}
                <div className="relative z-20 p-4">
                  <p className="text-xs text-[#627688]">
                    {item.location} · {item.scope} · {item.status}
                  </p>
                  <h3 className="mt-1.5 font-display text-lg font-bold text-[#132230]">
                    <a
                      href={getRoutePath('projects')}
                      onClick={(e) => handleLink(e, 'projects')}
                      className="hover:text-[#285C96]"
                    >
                      {item.title}
                    </a>
                  </h3>
                  <p className="mt-1 text-xs font-semibold text-[#285C96]">
                    {item.organization}
                  </p>
                </div>
              </TiltCard>
            ))}
          </div>
        </div>
      </section>

      {/* Materials and systems we use — each supplier shown once on Home, text-only until written permission */}
      <section className="border-b border-[#DCE3DE] bg-white py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
                Procurement &amp; Specifications
              </p>
              <h2 className="mt-1.5 font-display text-[clamp(1.5rem,2.5vw,2rem)] font-bold text-[#132230]">
                Materials and systems we use
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#4A5E70]">
                MRG installs waterproofing, insulation and coating materials from established
                manufacturers and UAE suppliers, selected to match the project specification.
              </p>
            </div>
            <a
              href={getRoutePath('about')}
              onClick={(e) => handleLink(e, 'about')}
              className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#111E2B] hover:text-[#285C96] whitespace-nowrap shrink-0"
            >
              <span>View grouped materials</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {MAIN_SUPPLIERS.map((supplier) => {
              const showLogo = Boolean(supplier.approvedToPublish && supplier.logo);
              return (
                <div
                  key={supplier.id}
                  className="flex flex-col justify-between rounded-xl border border-[#DCE3DE] bg-[#FAFBFA] p-5"
                >
                  <div>
                    {showLogo && supplier.logo && (
                      <div className="mb-3 flex h-14 items-center">
                        <ResilientImage
                          src={supplier.logo}
                          alt={supplier.alt}
                          className="max-h-full max-w-[140px] object-contain mix-blend-multiply"
                          containerClassName="flex h-full items-center"
                          fallbackTitle={supplier.displayName}
                        />
                      </div>
                    )}
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[#132230]">
                        {supplier.displayName}
                      </h3>
                      {supplier.website && (
                        <a
                          href={supplier.website}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1 text-[11px] font-medium text-[#285C96] hover:underline"
                        >
                          <span>Official site</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-[#4A5E70]">
                      {supplier.materials}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
          <p className="mt-5 text-xs text-[#627688]">
            Supplier names are shown as text pending written logo permission. Manufacturer
            “Approved applicator” labels appear only after current certificates are supplied.
          </p>
        </div>
      </section>

      {/* Clean quote CTA banner */}
      <section className="bg-[#EFF4F7] py-14 sm:py-16">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-5 sm:px-6 md:flex-row md:items-center lg:px-10">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-bold text-[#132230] sm:text-3xl">
              Planning a roofing, tanking, or flooring package?
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#4A5E70] sm:text-base">
              Share your BOQ or site location with our Al Quoz 3 engineering office for a
              technical submittal and quotation.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={getRoutePath('contact')}
              onClick={(e) => {
                if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                e.preventDefault();
                onRequestQuote();
              }}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full bg-[#111E2B] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#22394E] whitespace-nowrap"
            >
              Request Quote
            </a>
            <a
              href={getRoutePath('organizations')}
              onClick={(e) => handleLink(e, 'organizations')}
              className="inline-flex min-h-[46px] items-center justify-center rounded-full border border-[#CBD6CE] bg-white px-5 py-2.5 text-sm font-medium text-[#132230] transition-colors hover:border-[#111E2B] whitespace-nowrap"
            >
              View Organizations
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
