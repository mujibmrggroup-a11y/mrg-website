import { useState } from 'react';
import { GOVERNMENT_CLIENTS, PRIVATE_CLIENTS, type ClientLogo } from '../data/mrgData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

type ClientFilter = 'all' | 'government' | 'private';

const FILTER_TABS: Array<{ id: ClientFilter; label: string; count: number }> = [
  { id: 'all', label: 'All Clients', count: GOVERNMENT_CLIENTS.length + PRIVATE_CLIENTS.length },
  { id: 'government', label: 'Government & Authorities', count: GOVERNMENT_CLIENTS.length },
  { id: 'private', label: 'Private Sector', count: PRIVATE_CLIENTS.length },
];

function ClientLogoGrid({ items }: { items: ClientLogo[] }) {
  return (
    <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-5 lg:grid-cols-6">
      {items.map((client) => (
        <div
          key={client.id}
          className="group flex h-20 items-center justify-center rounded-xl border border-[#E6ECE7] bg-white p-3.5 shadow-arch-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD6CE] hover:shadow-arch sm:h-24"
        >
          <ResilientImage
            src={client.logo}
            alt={client.alt}
            className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.04]"
            containerClassName="flex h-full w-full items-center justify-center"
            fallbackTitle="MRG Client"
          />
        </div>
      ))}
    </div>
  );
}

export function ClientsSection() {
  const [filter, setFilter] = useState<ClientFilter>('all');
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="clients"
      className="scroll-mt-16 border-b border-[#DCE3DE] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base ${
          reveal.visible ? 'reveal-visible' : 'reveal-hidden'
        } mx-auto max-w-7xl px-5 sm:px-6 lg:px-10`}
      >
        {/* Header + crisp underline filter tabs */}
        <div className="flex flex-col gap-6 border-b border-[#DCE3DE] pb-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="text-xs font-semibold tracking-wide text-[#285C96]">
              Trusted Across the Emirates
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111E2B]">
              Government &amp; private sector clients
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A5E70] sm:text-base">
              Selected authorities, master developers, main contractors, and commercial
              operators served by MRG Group across the UAE since 2008.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter client organizations"
            className="flex flex-wrap items-center gap-6 shrink-0"
          >
            {FILTER_TABS.map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(tab.id)}
                  className={`relative pb-3 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#111E2B] after:absolute after:bottom-[-1px] after:left-0 after:h-[2px] after:w-full after:bg-[#111E2B]'
                      : 'text-[#627688] hover:text-[#111E2B]'
                  }`}
                >
                  {tab.label}{' '}
                  <span className="ml-1 font-mono text-xs font-normal text-[#8091A0] tabular-nums">
                    {tab.count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Client logo grids */}
        <div className="mt-10 space-y-10">
          {(filter === 'all' || filter === 'government') && (
            <div>
              {filter === 'all' && (
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-xs font-semibold tracking-wide text-[#4B6E13]">
                    Government &amp; Semi-Government Entities
                  </h3>
                  <span className="font-mono text-xs text-[#8091A0] tabular-nums">
                    {GOVERNMENT_CLIENTS.length} organizations
                  </span>
                </div>
              )}
              <ClientLogoGrid items={GOVERNMENT_CLIENTS} />
            </div>
          )}

          {(filter === 'all' || filter === 'private') && (
            <div>
              {filter === 'all' && (
                <div className="mb-4 flex items-baseline justify-between gap-4">
                  <h3 className="text-xs font-semibold tracking-wide text-[#285C96]">
                    Private Developers, Consultants &amp; Contractors
                  </h3>
                  <span className="font-mono text-xs text-[#8091A0] tabular-nums">
                    {PRIVATE_CLIENTS.length} organizations
                  </span>
                </div>
              )}
              <ClientLogoGrid items={PRIVATE_CLIENTS} />
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
