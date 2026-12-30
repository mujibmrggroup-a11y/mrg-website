import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ChevronLeft, ChevronRight, Maximize2, Minimize2, X } from 'lucide-react';
import { SERVICES, type ServiceCategory, type ServiceItem } from '../data/mrgData';
import { filterServices } from '../utils/mrgFilters';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

import { getRoutePath } from '../routes';

interface ServicesSectionProps {
  onEnquireService: (serviceName: string) => void;
  onOpenServicePage?: (serviceId: string) => void;
}

const CATEGORY_TABS: Array<{ id: ServiceCategory; label: string }> = [
  { id: 'all', label: 'All Systems' },
  { id: 'waterproofing', label: 'Waterproofing' },
  { id: 'roofing', label: 'Thermal & Roofing' },
  { id: 'coatings', label: 'Coatings & Repairs' },
];

const ACCENT_STYLES = {
  green: {
    code: 'text-[#4B6E13]',
    link: 'text-[#4B6E13]',
    hoverIcon: 'group-hover:bg-[#6E9B24] group-hover:text-white',
    hoverBorder: 'hover:border-[#84B22E]',
    bar: 'bg-[#6E9B24]',
  },
  blue: {
    code: 'text-[#285C96]',
    link: 'text-[#285C96]',
    hoverIcon: 'group-hover:bg-[#4382C7] group-hover:text-white',
    hoverBorder: 'hover:border-[#64A1E0]',
    bar: 'bg-[#4382C7]',
  },
  amber: {
    code: 'text-[#9B540E]',
    link: 'text-[#9B540E]',
    hoverIcon: 'group-hover:bg-[#C2701A] group-hover:text-white',
    hoverBorder: 'hover:border-[#DE8D2E]',
    bar: 'bg-[#C2701A]',
  },
} as const;

export function ServicesSection({
  onEnquireService,
  onOpenServicePage,
}: ServicesSectionProps) {
  const [category, setCategory] = useState<ServiceCategory>('all');
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const headingReveal = useReveal<HTMLDivElement>();

  const visibleServices = useMemo(
    () => filterServices(SERVICES, category),
    [category]
  );

  const featuredServices = visibleServices.filter((s) => s.featured);
  const catalogServices =
    category === 'all'
      ? visibleServices.filter((s) => !s.featured)
      : visibleServices;

  const activeIndex = activeService
    ? SERVICES.findIndex((s) => s.id === activeService.id)
    : -1;

  const handleStepService = (direction: -1 | 1) => {
    if (activeIndex < 0) return;
    const nextIndex = (activeIndex + direction + SERVICES.length) % SERVICES.length;
    setGalleryIndex(0);
    setActiveService(SERVICES[nextIndex]);
  };

  useEffect(() => {
    setGalleryIndex(0);
  }, [activeService]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (activeService) {
      if (!dialog.open) {
        dialog.showModal();
      }
      const prevOverflow = document.body.style.overflow;
      document.body.style.overflow = 'hidden';
      return () => {
        document.body.style.overflow = prevOverflow;
      };
    }

    if (dialog.open) {
      dialog.close();
    }
    setIsFullscreen(false);
  }, [activeService]);

  return (
    <section
      id="systems"
      className="scroll-mt-16 border-b border-[#DCE3DE] bg-gradient-to-b from-[#EFF4F7] via-[#F6F8F5] to-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-10">
        {/* Section header + interactive filter tabs */}
        <div
          ref={headingReveal.ref}
          className={`reveal-base ${
            headingReveal.visible ? 'reveal-visible' : 'reveal-hidden'
          } flex flex-col gap-6 border-b border-[#DCE3DE] pb-9 lg:flex-row lg:items-end lg:justify-between`}
        >
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
              Core Capabilities
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#132230]">
              Ten specialized building envelope divisions
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A5E70] sm:text-base">
              Real 3D system cutaways and site photography straight from MRG Waterproofing &amp; Flooring’s
              ten waterproofing, insulation, and coating divisions across the UAE.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter engineering systems"
            className="flex flex-wrap lg:flex-nowrap items-center gap-5 shrink-0"
          >
            {CATEGORY_TABS.map((tab) => {
              const isActive = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setCategory(tab.id)}
                  className={`relative pb-2.5 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'text-[#111E2B] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111E2B]'
                      : 'text-[#627688] hover:text-[#111E2B]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Featured 3D cutaway & site photography cards */}
        {category === 'all' && featuredServices.length > 0 && (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-12 items-stretch">
            {featuredServices.map((service, idx) => {
              const accent = ACCENT_STYLES[service.accent];
              const isContain = service.imageFit === 'contain';
              return (
                <TiltCard
                  key={service.id}
                  asButton
                  maxTilt={3.2}
                  onClick={() => setActiveService(service)}
                  className={`group flex flex-col rounded-2xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F7FAF7] p-3 shadow-arch shadow-arch-hover ${accent.hoverBorder} ${
                    idx === 0 ? 'md:col-span-2 lg:col-span-6' : 'lg:col-span-3'
                  }`}
                >
                  <div
                    className={`relative h-[220px] sm:h-[250px] lg:h-[272px] w-full overflow-hidden rounded-xl ${
                      isContain
                        ? 'bg-white border border-[#E6ECE7] p-3'
                        : 'bg-[#132230]'
                    }`}
                  >
                    <ResilientImage
                      src={service.image}
                      alt={service.imageAlt}
                      className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] ${
                        isContain ? 'object-contain mix-blend-multiply' : 'object-cover'
                      }`}
                      containerClassName="h-full w-full"
                      fallbackTitle={service.name}
                    />
                  </div>

                  <div className="relative z-20 flex flex-1 flex-col justify-between p-4 sm:p-5">
                    <div>
                      <div className="flex items-center justify-between gap-4 text-xs">
                        <span className={`font-mono font-semibold tabular-nums ${accent.code}`}>
                          {service.index} · {service.code}
                        </span>
                        <span
                          className={`inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#F1F4F2] text-[#4A5E70] transition-all duration-200 ${accent.hoverIcon}`}
                        >
                          <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                        </span>
                      </div>
                      <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#132230]">
                        {service.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#4A5E70]">
                        {service.summary}
                      </p>
                    </div>

                    <a
                      href={getRoutePath('service', service.id)}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (
                          !onOpenServicePage ||
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return;
                        }
                        e.preventDefault();
                        onOpenServicePage(service.id);
                      }}
                      className={`mt-5 inline-flex w-fit items-center gap-1 text-xs font-semibold hover:underline ${accent.link}`}
                    >
                      <span>Open specification page</span>
                      <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </a>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        )}

        {/* Organized rounded 3D cards with authentic mrggroup.ae thumbnails */}
        <div
          className={`${
            category === 'all' ? 'mt-8' : 'mt-10'
          } grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-2`}
        >
          {catalogServices.map((service) => {
            const accent = ACCENT_STYLES[service.accent];
            return (
              <TiltCard
                key={service.id}
                asButton
                maxTilt={2.6}
                onClick={() => setActiveService(service)}
                className={`group flex flex-col sm:flex-row items-stretch gap-4 rounded-2xl border border-[#DCE3DE] bg-gradient-to-br from-white via-white to-[#F4F7F6] p-3.5 shadow-arch-sm shadow-arch-hover ${accent.hoverBorder}`}
              >
                <div className="relative z-20 aspect-[4/3] sm:aspect-auto sm:w-44 lg:w-48 shrink-0 overflow-hidden rounded-xl bg-[#F1F5F4] border border-[#E6ECE7]">
                  <ResilientImage
                    src={service.image}
                    alt={service.imageAlt}
                    className={`h-full w-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.05] ${
                      service.imageFit === 'contain' ? 'object-contain p-2 bg-white' : 'object-cover'
                    }`}
                    containerClassName="h-full w-full"
                    fallbackTitle={service.name}
                  />
                </div>

                <div className="relative z-20 flex flex-1 flex-col justify-between px-1 py-1 sm:pr-2">
                  <div>
                    <div className="flex items-center justify-between gap-3">
                      <span className={`font-mono text-xs font-semibold tabular-nums ${accent.code}`}>
                        {service.index}. {service.code}
                      </span>
                      <span
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#F1F4F2] text-[#4A5E70] transition-all duration-200 ${accent.hoverIcon}`}
                      >
                        <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-base font-bold text-[#132230] lg:text-[17px]">
                      {service.name}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4A5E70]">
                      {service.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 text-xs text-[#627688]">
                    <span>{service.standards[0]}</span>
                    <a
                      href={getRoutePath('service', service.id)}
                      onClick={(e) => {
                        e.stopPropagation();
                        if (
                          !onOpenServicePage ||
                          e.metaKey ||
                          e.ctrlKey ||
                          e.shiftKey ||
                          e.altKey ||
                          e.button !== 0
                        ) {
                          return;
                        }
                        e.preventDefault();
                        onOpenServicePage(service.id);
                      }}
                      className={`font-semibold hover:underline shrink-0 ${accent.link}`}
                    >
                      Full page →
                    </a>
                  </div>
                </div>
              </TiltCard>
            );
          })}
        </div>

        <p className="mt-6 text-xs text-[#627688] tabular-nums">
          Showing {visibleServices.length} of {SERVICES.length} engineering divisions. Select any card to inspect full imagery, substrates, and standards.
        </p>
      </div>

      {/* Fully responsive system specification viewer */}
      <dialog
        ref={dialogRef}
        aria-label={activeService ? `${activeService.name} specifications` : 'System specifications'}
        onCancel={() => setActiveService(null)}
        onClick={(e) => {
          if (e.target === dialogRef.current) {
            setActiveService(null);
          }
        }}
        className={`m-0 p-0 bg-white text-[#111E2B] shadow-arch-lg backdrop:bg-[#0B151F]/80 backdrop:backdrop-blur-sm transition-all duration-200 open:flex open:flex-col ${
          isFullscreen
            ? 'h-[100dvh] w-screen max-h-none max-w-none rounded-none border-0'
            : 'h-[100dvh] w-full max-h-none max-w-none rounded-none border-0 sm:m-auto sm:h-[min(88dvh,760px)] sm:w-[calc(100%-3rem)] sm:max-w-5xl sm:rounded-2xl sm:border sm:border-[#DCE3DE]'
        }`}
      >
        {activeService && (
          <>
            {/* Top accent hairline */}
            <div aria-hidden="true" className="h-1 w-full shrink-0 bg-mrg-tricolor" />

            {/* Sticky header — always reachable on phone, laptop, and desktop */}
            <div className="flex shrink-0 items-center justify-between gap-3 border-b border-[#E6ECE7] bg-white px-4 py-3 sm:px-6 sm:py-4">
              <div className="min-w-0">
                <p className={`font-mono text-[11px] font-semibold tabular-nums sm:text-xs ${ACCENT_STYLES[activeService.accent].code}`}>
                  {activeService.index} · {activeService.code} · System {activeIndex + 1} of {SERVICES.length}
                </p>
                <h3 className="truncate font-display text-base font-bold text-[#111E2B] sm:text-xl">
                  {activeService.name}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
                <button
                  type="button"
                  aria-label={isFullscreen ? 'Exit full screen view' : 'Expand to full screen'}
                  onClick={() => setIsFullscreen((prev) => !prev)}
                  className="hidden sm:inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3DE] bg-white text-[#4A5E70] transition-colors hover:border-[#111E2B] hover:text-[#111E2B] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111E2B]/30 cursor-pointer"
                >
                  {isFullscreen ? <Minimize2 className="h-4 w-4" /> : <Maximize2 className="h-4 w-4" />}
                </button>
                <button
                  type="button"
                  aria-label="Close specification dialog"
                  onClick={() => setActiveService(null)}
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#DCE3DE] bg-white text-[#111E2B] transition-colors hover:border-[#111E2B] hover:bg-[#F5F7F4] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#111E2B]/30 cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Fluid scrollable body: stacked on phones/tablets, spacious 2-column split on laptop/desktop */}
            <div className="flex min-h-0 flex-1 flex-col overflow-y-auto lg:flex-row lg:overflow-hidden">
              {(() => {
                const activeSlide =
                  activeService.gallery[galleryIndex] ?? activeService.gallery[0];
                const slideIsContain = activeSlide?.fit === 'contain';
                return (
                  <div
                    className={`relative flex shrink-0 flex-col lg:w-[50%] lg:min-h-0 ${
                      isFullscreen ? 'lg:w-[54%]' : ''
                    } border-b border-[#E6ECE7] bg-[#F8FAF8] lg:border-b-0 lg:border-r`}
                  >
                    <div
                      className={`relative flex w-full items-center justify-center ${
                        slideIsContain
                          ? 'aspect-[16/10] bg-white p-4 sm:p-6 lg:aspect-auto lg:min-h-0 lg:flex-1'
                          : 'aspect-[16/10] bg-[#0E1821] lg:aspect-auto lg:min-h-0 lg:flex-1'
                      }`}
                    >
                      <ResilientImage
                        src={activeSlide?.src ?? activeService.image}
                        alt={activeSlide?.alt ?? activeService.imageAlt}
                        loading="eager"
                        className={`h-full w-full ${
                          slideIsContain
                            ? 'object-contain mix-blend-multiply'
                            : 'object-cover'
                        }`}
                        containerClassName="flex h-full w-full items-center justify-center"
                        fallbackTitle={activeService.name}
                      />
                    </div>

                    {/* Caption + multi-photo thumbnail selector from mrggroup.ae service pages */}
                    <div className="flex shrink-0 flex-col gap-2.5 border-t border-[#E6ECE7] bg-white px-4 py-3 sm:px-5">
                      <p className="text-xs font-medium text-[#4A5E70]">
                        {activeSlide?.caption}
                      </p>
                      {activeService.gallery.length > 1 && (
                        <div
                          className="flex items-center gap-2 overflow-x-auto pb-0.5"
                          role="tablist"
                          aria-label={`${activeService.name} photos`}
                        >
                          {activeService.gallery.map((photo, idx) => {
                            const selected = idx === galleryIndex;
                            return (
                              <button
                                key={photo.src}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                aria-label={`Show photo ${idx + 1}: ${photo.caption}`}
                                onClick={() => setGalleryIndex(idx)}
                                className={`relative h-14 w-20 shrink-0 overflow-hidden rounded-lg border-2 transition-all cursor-pointer ${
                                  selected
                                    ? 'border-[#111E2B] opacity-100'
                                    : 'border-[#DCE3DE] opacity-70 hover:opacity-100'
                                }`}
                              >
                                <ResilientImage
                                  src={photo.src}
                                  alt={photo.alt}
                                  loading="eager"
                                  className={`h-full w-full ${
                                    photo.fit === 'contain'
                                      ? 'object-contain bg-white p-0.5'
                                      : 'object-cover'
                                  }`}
                                  containerClassName="h-full w-full"
                                  fallbackTitle={activeService.name}
                                />
                              </button>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>
                );
              })()}

              {/* Technical specification column (scrolls smoothly independently on desktop) */}
              <div className="flex min-h-0 flex-1 flex-col lg:overflow-y-auto">
                <div className="p-5 sm:p-7 lg:p-8">
                  <p className="text-[15px] leading-relaxed text-[#334657] sm:text-base">
                    {activeService.description}
                  </p>

                  {activeService.warranty && (
                    <div className="mt-5 rounded-xl border border-[#DCE3DE] bg-[#F3F8EB] px-4 py-3.5 text-sm">
                      <p className="font-semibold text-[#111E2B]">
                        {activeService.warranty}
                      </p>
                      {activeService.approvals && (
                        <p className="mt-1 text-xs text-[#4A5E70]">
                          Authority submissions: {activeService.approvals.join(' · ')}
                        </p>
                      )}
                    </div>
                  )}

                  {/* Key advantages pulled from mrggroup.ae service pages */}
                  <div className="mt-5 rounded-xl border border-[#E6ECE7] bg-white p-4 sm:p-5">
                    <h4 className="text-xs font-semibold tracking-wide text-[#111E2B]">
                      Key Advantages
                    </h4>
                    <ul className="mt-3 space-y-2 text-sm text-[#4A5E70]">
                      {activeService.advantages.map((item) => (
                        <li key={item} className="flex items-baseline gap-2.5">
                          <span aria-hidden="true" className="text-[#9B540E] font-semibold">•</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    <div className="rounded-xl border border-[#E6ECE7] bg-[#F6F8F5] p-4 sm:p-5">
                      <h4 className="text-xs font-semibold tracking-wide text-[#111E2B]">
                        Typical Substrates
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#4A5E70]">
                        {activeService.substrates.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5">
                            <span aria-hidden="true" className="text-[#6E9B24] font-semibold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="rounded-xl border border-[#E6ECE7] bg-[#F2F6FA] p-4 sm:p-5">
                      <h4 className="text-xs font-semibold tracking-wide text-[#111E2B]">
                        Standards &amp; QA
                      </h4>
                      <ul className="mt-3 space-y-2 text-sm text-[#4A5E70]">
                        {activeService.standards.map((item) => (
                          <li key={item} className="flex items-baseline gap-2.5">
                            <span aria-hidden="true" className="text-[#4382C7] font-semibold">•</span>
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Sticky bottom bar with prev/next browsing and quote handoff */}
            <div className="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[#E6ECE7] bg-[#FAFBFA] px-4 py-3 sm:px-6 sm:py-4">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  aria-label="Previous system"
                  onClick={() => handleStepService(-1)}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DCE3DE] bg-white px-3.5 text-xs font-medium text-[#334657] transition-colors hover:border-[#111E2B] hover:text-[#111E2B] cursor-pointer"
                >
                  <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                  <span className="hidden sm:inline">Previous</span>
                </button>
                <button
                  type="button"
                  aria-label="Next system"
                  onClick={() => handleStepService(1)}
                  className="inline-flex h-10 items-center gap-1 rounded-full border border-[#DCE3DE] bg-white px-3.5 text-xs font-medium text-[#334657] transition-colors hover:border-[#111E2B] hover:text-[#111E2B] cursor-pointer"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="flex items-center gap-2.5">
                <a
                  href={getRoutePath('service', activeService.id)}
                  onClick={(e) => {
                    if (
                      !onOpenServicePage ||
                      e.metaKey ||
                      e.ctrlKey ||
                      e.shiftKey ||
                      e.altKey ||
                      e.button !== 0
                    ) {
                      return;
                    }
                    e.preventDefault();
                    const id = activeService.id;
                    setActiveService(null);
                    onOpenServicePage(id);
                  }}
                  className="hidden sm:inline-flex min-h-[42px] items-center justify-center rounded-full border border-[#DCE3DE] bg-white px-5 py-2 text-sm font-medium text-[#334657] transition-colors hover:border-[#111E2B] hover:text-[#111E2B]"
                >
                  Open full page
                </a>
                <button
                  type="button"
                  onClick={() => {
                    const name = activeService.name;
                    setActiveService(null);
                    onEnquireService(name);
                  }}
                  className="inline-flex min-h-[42px] items-center justify-center rounded-full bg-[#111E2B] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#22394E] active:translate-y-0 sm:px-6 cursor-pointer whitespace-nowrap"
                >
                  Request Quote
                </button>
              </div>
            </div>
          </>
        )}
      </dialog>
    </section>
  );
}
