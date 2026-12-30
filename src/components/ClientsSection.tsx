import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import {
  ORGANIZATION_GROUPS,
  type OrganizationCategory,
  type ProjectOrganization,
} from '../data/mrgData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';

interface ClientsSectionProps {
  onFilterProjects: (searchQuery: string) => void;
}

type OrgFilter = 'all' | OrganizationCategory;

const ACCENT_DOT = {
  green: 'bg-[#6E9B24]',
  blue: 'bg-[#4382C7]',
  amber: 'bg-[#C2701A]',
} as const;

const ACCENT_LABEL = {
  green: 'text-[#4B6E13]',
  blue: 'text-[#285C96]',
  amber: 'text-[#9B540E]',
} as const;

const TOTAL_ORGANIZATIONS = ORGANIZATION_GROUPS.reduce(
  (sum, group) => sum + group.items.length,
  0
);

function OrganizationCard({
  org,
  onSelect,
}: {
  org: ProjectOrganization;
  onSelect: (query: string) => void;
}) {
  const showLogo = Boolean(org.approvedToPublish && org.logo);
  const darkBg = Boolean(org.darkLogoBg);

  const href = `/projects/?q=${encodeURIComponent(org.projectSearchQuery)}`;

  return (
    <a
      href={href}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
        e.preventDefault();
        onSelect(org.projectSearchQuery);
      }}
      className="group flex h-full w-full flex-col justify-between rounded-xl border border-[#DCE3DE] bg-white px-4 py-4 text-left shadow-arch-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-[#111E2B]/40 hover:shadow-arch"
    >
      <div>
        {showLogo && org.logo && (
          <div
            className={`mb-3 flex h-16 w-full items-center justify-center rounded-lg border px-3 py-2 ${
              darkBg
                ? 'border-[#132230] bg-[#132230]'
                : 'border-[#EDF1EE] bg-white'
            }`}
          >
            <ResilientImage
              src={org.logo}
              alt={org.alt}
              className={`max-h-full max-w-full object-contain ${
                darkBg ? '' : 'mix-blend-multiply'
              }`}
              containerClassName="flex h-full w-full items-center justify-center"
              fallbackTitle={org.name}
            />
          </div>
        )}
        <span className="block text-sm font-semibold leading-snug text-[#132230] group-hover:text-[#111E2B]">
          {org.name}
        </span>
        {org.needsLegalConfirmation && (
          <span className="mt-1 block text-[11px] text-[#627688]">
            Exact legal entity pending confirmation
          </span>
        )}
      </div>

      <span className="mt-3 inline-flex items-center gap-1 text-[11px] font-medium text-[#285C96] group-hover:text-[#111E2B]">
        <span>View matching projects</span>
        <ArrowUpRight className="h-3 w-3 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" aria-hidden="true" />
      </span>
    </a>
  );
}

export function ClientsSection({ onFilterProjects }: ClientsSectionProps) {
  const [filter, setFilter] = useState<OrgFilter>('all');
  const reveal = useReveal<HTMLDivElement>();

  const visibleGroups =
    filter === 'all'
      ? ORGANIZATION_GROUPS
      : ORGANIZATION_GROUPS.filter((g) => g.id === filter);

  return (
    <section
      id="organizations"
      className="scroll-mt-16 border-b border-[#DCE3DE] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base ${
          reveal.visible ? 'reveal-visible' : 'reveal-hidden'
        } mx-auto max-w-7xl px-5 sm:px-6 lg:px-10`}
      >
        {/* Header + underline filter tabs */}
        <div className="flex flex-col gap-6 border-b border-[#DCE3DE] pb-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold tracking-wide text-[#285C96]">
              Project Ecosystem Across the UAE
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#111E2B]">
              Organizations on projects we have worked on
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#4A5E70] sm:text-base">
              Developers, main contractors, engineers, consultants, and public authorities
              associated with projects across MRG Waterproofing &amp; Flooring’s UAE portfolio. Select any
              organization to filter matching entries in the project register above.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter organizations by role"
            className="flex flex-wrap items-center gap-x-6 gap-y-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={filter === 'all'}
              onClick={() => setFilter('all')}
              className={`relative pb-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                filter === 'all'
                  ? 'text-[#111E2B] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111E2B]'
                  : 'text-[#627688] hover:text-[#111E2B]'
              }`}
            >
              All Groups
              <span className="ml-1.5 font-mono text-xs font-normal text-[#8091A0] tabular-nums">
                {TOTAL_ORGANIZATIONS}
              </span>
            </button>

            {ORGANIZATION_GROUPS.map((group) => {
              const active = filter === group.id;
              return (
                <button
                  key={group.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(group.id)}
                  className={`relative pb-2.5 text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'text-[#111E2B] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111E2B]'
                      : 'text-[#627688] hover:text-[#111E2B]'
                  }`}
                >
                  {group.shortLabel}
                  <span className="ml-1.5 font-mono text-xs font-normal text-[#8091A0] tabular-nums">
                    {group.items.length}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Grouped static HTML text lists (zero unapproved logos or government emblems) */}
        <div className="mt-10 space-y-10">
          {visibleGroups.map((group) => (
            <div key={group.id}>
              <div className="mb-4 flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                <div>
                  <h3 className={`flex items-center gap-2 text-sm font-bold ${ACCENT_LABEL[group.accent]}`}>
                    <span
                      aria-hidden="true"
                      className={`h-2 w-2 rounded-full ${ACCENT_DOT[group.accent]}`}
                    />
                    <span>{group.title}</span>
                  </h3>
                  <p className="mt-1 text-xs text-[#627688]">{group.description}</p>
                </div>
                <span className="font-mono text-xs text-[#8091A0] tabular-nums shrink-0">
                  {group.items.length} organizations
                </span>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {group.items.map((org) => (
                  <OrganizationCard
                    key={org.id}
                    org={org}
                    onSelect={onFilterProjects}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 border-t border-[#E6ECE7] pt-5 text-xs leading-relaxed text-[#627688]">
          All organization trademarks and emblems belong to their respective owners and are
          shown solely for factual project identification. Listing an organization indicates
          involvement on a shared project and does not imply endorsement, sponsorship, or
          formal approval.
        </p>
      </div>
    </section>
  );
}
