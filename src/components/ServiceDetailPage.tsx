import { ArrowLeft, ArrowRight, ExternalLink } from 'lucide-react';
import { ALL_SUPPLIERS, SERVICES, type ServiceItem } from '../data/mrgData';
import { getRoutePath, type PageRoute } from '../routes';
import { ResilientImage } from './ResilientImage';

interface ServiceDetailPageProps {
  service: ServiceItem;
  onNavigate: (route: PageRoute, serviceId?: string) => void;
  onEnquireService: (serviceName: string) => void;
}

export function ServiceDetailPage({
  service,
  onNavigate,
  onEnquireService,
}: ServiceDetailPageProps) {
  const index = SERVICES.findIndex((s) => s.id === service.id);
  const prevService = SERVICES[(index - 1 + SERVICES.length) % SERVICES.length];
  const nextService = SERVICES[(index + 1) % SERVICES.length];

  const matchingSuppliers = service.suppliers
    .map((name) =>
      ALL_SUPPLIERS.find(
        (s) =>
          s.displayName.toLowerCase() === name.toLowerCase() ||
          s.legalName.toLowerCase() === name.toLowerCase()
      )
    )
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    route: PageRoute,
    serviceId?: string
  ) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    onNavigate(route, serviceId);
  };

  return (
    <section className="border-b border-[#DCE3DE] bg-gradient-to-b from-[#EFF4F7] via-[#F9FBF9] to-white py-12 sm:py-16 lg:py-20">
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        <a
          href={getRoutePath('systems')}
          onClick={(e) => handleLinkClick(e, 'systems')}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#285C96] hover:text-[#111E2B]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>All 10 engineering systems</span>
        </a>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <p className="font-mono text-xs font-semibold text-[#4B6E13] tabular-nums">
              Division {service.index} · {service.code}
            </p>
            <h1 className="mt-2 font-display text-[clamp(1.9rem,3.5vw,2.9rem)] font-bold leading-[1.08] tracking-[-0.02em] text-[#111E2B]">
              {service.name}
            </h1>
            <p className="mt-4 text-base leading-[1.7] text-[#334657] sm:text-lg">
              {service.description}
            </p>

            {service.warranty && (
              <div className="mt-6 rounded-xl border border-[#DCE3DE] bg-[#F3F8EB] px-5 py-4">
                <p className="text-sm font-bold text-[#111E2B]">{service.warranty}</p>
                {service.approvals && (
                  <p className="mt-1 text-xs text-[#4A5E70]">
                    Authority submissions: {service.approvals.join(' · ')}
                  </p>
                )}
              </div>
            )}

            <div className="mt-6 rounded-2xl border border-[#DCE3DE] bg-white p-6 shadow-arch-sm">
              <h2 className="font-display text-base font-bold text-[#111E2B]">
                Key Advantages
              </h2>
              <ul className="mt-3 space-y-2.5 text-sm leading-relaxed text-[#334657]">
                {service.advantages.map((item) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span aria-hidden="true" className="font-bold text-[#9B540E]">•</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#DCE3DE] bg-[#F6F8F5] p-6">
                <h2 className="font-display text-sm font-bold text-[#111E2B]">
                  Typical Substrates
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#4A5E70]">
                  {service.substrates.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="font-bold text-[#6E9B24]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#DCE3DE] bg-[#F2F6FA] p-6">
                <h2 className="font-display text-sm font-bold text-[#111E2B]">
                  Standards &amp; QA
                </h2>
                <ul className="mt-3 space-y-2 text-sm text-[#4A5E70]">
                  {service.standards.map((item) => (
                    <li key={item} className="flex items-baseline gap-2">
                      <span aria-hidden="true" className="font-bold text-[#4382C7]">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {matchingSuppliers.length > 0 && (
              <div className="mt-5 rounded-2xl border border-[#DCE3DE] bg-white p-6 shadow-arch-sm">
                <h2 className="font-display text-sm font-bold text-[#111E2B]">
                  Materials &amp; suppliers used for this system
                </h2>
                <p className="mt-1 text-xs text-[#627688]">
                  Selected to match the project specification. Third-party logos remain hidden until written permission is recorded.
                </p>
                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {matchingSuppliers.map((supplier) => (
                    <div
                      key={supplier.id}
                      className="rounded-xl border border-[#E6ECE7] bg-[#F8FAF8] p-3.5"
                    >
                      <div className="flex items-start justify-between gap-2">
                        <p className="text-sm font-semibold text-[#132230]">
                          {supplier.displayName}
                        </p>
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
                      <p className="mt-1 text-xs text-[#4A5E70]">{supplier.materials}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href={`/contact/?service=${encodeURIComponent(service.name)}`}
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onEnquireService(service.name);
                }}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-[#111E2B] px-6 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#22394E]"
              >
                Request Quote for {service.shortName}
              </a>
              <a
                href={getRoutePath('projects')}
                onClick={(e) => handleLinkClick(e, 'projects')}
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-[#CBD6CE] bg-white px-5 py-3 text-sm font-medium text-[#132230] transition-colors hover:border-[#111E2B]"
              >
                View Project Register
              </a>
            </div>
          </div>

          {/* Right column: genuine MRG 3D cutaways & site photos */}
          <div className="space-y-4 lg:col-span-5">
            {service.gallery.map((photo) => {
              const isContain = photo.fit === 'contain';
              return (
                <figure
                  key={photo.src}
                  className="overflow-hidden rounded-2xl border border-[#DCE3DE] bg-white p-2.5 shadow-arch-sm"
                >
                  <div
                    className={`aspect-[16/10] w-full overflow-hidden rounded-xl ${
                      isContain ? 'bg-white p-2' : 'bg-[#132230]'
                    }`}
                  >
                    <ResilientImage
                      src={photo.src}
                      alt={photo.alt}
                      className={`h-full w-full ${
                        isContain ? 'object-contain mix-blend-multiply' : 'object-cover'
                      }`}
                      containerClassName="h-full w-full"
                      fallbackTitle={service.name}
                    />
                  </div>
                  <figcaption className="px-2 pt-2.5 pb-1 text-xs font-medium text-[#4A5E70]">
                    {photo.caption}
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </div>

        {/* Prev / Next real links */}
        <nav
          aria-label="Adjacent engineering systems"
          className="mt-12 flex flex-col justify-between gap-4 border-t border-[#DCE3DE] pt-6 sm:flex-row sm:items-center"
        >
          <a
            href={getRoutePath('service', prevService.id)}
            onClick={(e) => handleLinkClick(e, 'service', prevService.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#132230] hover:text-[#285C96]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>
              {prevService.index} · {prevService.name}
            </span>
          </a>

          <a
            href={getRoutePath('service', nextService.id)}
            onClick={(e) => handleLinkClick(e, 'service', nextService.id)}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#132230] hover:text-[#285C96]"
          >
            <span>
              {nextService.index} · {nextService.name}
            </span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </section>
  );
}
