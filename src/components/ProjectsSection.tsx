import { useEffect, useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  COMPLETED_PROJECTS,
  DEVELOPER_PROJECTS,
  FEATURED_PROJECTS,
  ONGOING_PROJECTS,
  PROJECT_REGISTER,
  PROJECT_SCOPES,
  type ProjectRecord,
  type ProjectStatus,
} from '../data/mrgData';
import { countProjectsByScope, filterProjects } from '../utils/mrgFilters';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

type StatusTab = 'all' | ProjectStatus;
const PAGE_SIZE = 24;

interface ProjectsSectionProps {
  externalSearchQuery?: { term: string; nonce: number } | null;
}

export function ProjectsSection({ externalSearchQuery }: ProjectsSectionProps) {
  const [statusTab, setStatusTab] = useState<StatusTab>('completed');
  const [selectedScope, setSelectedScope] = useState<'All' | ProjectRecord['scopeGroup']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);
  const reveal = useReveal<HTMLDivElement>();

  useEffect(() => {
    if (!externalSearchQuery) return;
    setStatusTab('all');
    setSelectedScope('All');
    setSearchQuery(externalSearchQuery.term);
    setVisibleCount(PAGE_SIZE);
  }, [externalSearchQuery]);

  const statusPool = useMemo(() => {
    if (statusTab === 'completed') return COMPLETED_PROJECTS;
    if (statusTab === 'ongoing') return ONGOING_PROJECTS;
    return PROJECT_REGISTER;
  }, [statusTab]);

  const scopeCounts = useMemo(() => countProjectsByScope(statusPool), [statusPool]);

  const filteredProjects = useMemo(
    () => filterProjects(statusPool, selectedScope, searchQuery),
    [statusPool, selectedScope, searchQuery]
  );

  const displayedProjects = useMemo(
    () => filteredProjects.slice(0, visibleCount),
    [filteredProjects, visibleCount]
  );

  const hasMore = filteredProjects.length > displayedProjects.length;
  const hasActiveFilters = selectedScope !== 'All' || searchQuery.trim().length > 0;

  const primaryProjects = FEATURED_PROJECTS.slice(0, 2);
  const galleryProjects = FEATURED_PROJECTS.slice(2);

  const handleStatusChange = (tab: StatusTab) => {
    setStatusTab(tab);
    setSelectedScope('All');
    setVisibleCount(PAGE_SIZE);
  };

  const handleScopeChange = (scope: 'All' | ProjectRecord['scopeGroup']) => {
    setSelectedScope(scope);
    setVisibleCount(PAGE_SIZE);
  };

  const handleSearchChange = (value: string) => {
    setSearchQuery(value);
    setVisibleCount(PAGE_SIZE);
  };

  return (
    <section
      id="projects"
      className="scroll-mt-16 border-b border-[#DCE3DE] bg-gradient-to-b from-[#EFF4F7] via-[#F5F7F4] to-white py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base ${
          reveal.visible ? 'reveal-visible' : 'reveal-hidden'
        } mx-auto max-w-7xl px-5 sm:px-6 lg:px-10`}
      >
        {/* Section header */}
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wide text-[#9B540E]">
            Verified Track Record
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#132230]">
            Full UAE project portfolio &amp; register
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4A5E70] sm:text-base">
            Explore verified MRG project case studies, clean project cards pending photo
            permission, 18 major developer developments, and the complete register of{' '}
            {COMPLETED_PROJECTS.length} completed and {ONGOING_PROJECTS.length} ongoing
            projects documented across Dubai, Sharjah, Abu Dhabi, Ajman, Fujairah, and UAQ.
          </p>
        </div>

        {/* 2 Elevated Landmark Cards (verified owned photos per assets-register.csv) */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {primaryProjects.map((item, idx) => {
            const orgColor = idx === 0 ? 'text-[#285C96]' : 'text-[#4B6E13]';
            const hoverBorder =
              idx === 0 ? 'hover:border-[#64A1E0]' : 'hover:border-[#84B22E]';
            return (
              <TiltCard
                key={item.id}
                maxTilt={3.2}
                className={`group flex flex-col rounded-2xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F7FAF7] p-3 shadow-arch shadow-arch-hover ${hoverBorder}`}
              >
                {item.approvedToPublish && (
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#132230]">
                    <ResilientImage
                      src={item.image}
                      alt={item.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      containerClassName="h-full w-full"
                      fallbackTitle={item.title}
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0E1821]/30 via-transparent to-transparent"
                    />
                  </div>
                )}
                <div className="relative z-20 flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-xs text-[#627688]">
                    <span>{item.location}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.scope}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.status}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#132230]">
                    {item.title}
                  </h3>
                  <p className={`mt-1 text-xs font-semibold ${orgColor}`}>
                    {item.organization}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5E70]">
                    {item.detail}
                  </p>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Remaining 8 legacy portfolio entries — images gated pending written origin/permission confirmation */}
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {galleryProjects.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col justify-between overflow-hidden rounded-xl border border-[#DCE3DE] bg-white p-4 shadow-arch-sm"
            >
              {item.approvedToPublish && (
                <div className="mb-3 aspect-[16/10] w-full overflow-hidden rounded-lg bg-[#132230]">
                  <ResilientImage
                    src={item.image}
                    alt={item.imageAlt}
                    className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                    containerClassName="h-full w-full"
                    fallbackTitle={item.title}
                  />
                </div>
              )}
              <div className="flex flex-1 flex-col">
                <p className="text-[11px] font-medium text-[#627688]">
                  {item.location} · {item.status}
                </p>
                <h3 className="mt-1.5 font-display text-sm font-bold leading-snug text-[#132230]">
                  {item.title}
                </h3>
                <p className="mt-1 text-[11px] font-semibold text-[#285C96]">
                  {item.scope}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#4A5E70]">
                  {item.detail}
                </p>
              </div>
              {!item.approvedToPublish && (
                <p className="mt-3 border-t border-[#EDF1EE] pt-2 text-[10px] text-[#8091A0]">
                  Image hidden pending copyright confirmation
                </p>
              )}
            </article>
          ))}
        </div>

        {/* Selected Ongoing & Recent Developments (clean cards, no outbound website links) */}
        <div className="mt-12 rounded-2xl border border-[#DCE3DE] bg-white p-6 shadow-arch-sm sm:p-8">
          <div className="flex flex-col gap-2 border-b border-[#E6ECE7] pb-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
                Ongoing &amp; Recent Developments
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#132230]">
                Selected developer projects across the UAE
              </h3>
            </div>
            <p className="text-xs text-[#627688]">
              18 major community, hospitality, retail, and infrastructure developments
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
            {DEVELOPER_PROJECTS.map((proj) => (
              <article
                key={proj.id}
                className="flex flex-col justify-between rounded-xl border border-[#E6ECE7] bg-[#F8FAF8] p-4"
              >
                <div>
                  <div className="flex items-start justify-between gap-3">
                    <h4 className="font-display text-sm font-bold leading-snug text-[#132230]">
                      {proj.name}
                    </h4>
                    <span className="shrink-0 text-[11px] font-medium text-[#4B6E13]">
                      {proj.status}
                    </span>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#285C96]">
                    {proj.developer}
                  </p>
                  <p className="mt-2 text-xs text-[#4A5E70]">{proj.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Elevated Rounded Complete Project Register (376 Completed + 18 Ongoing) */}
        <div id="project-register" className="mt-14 scroll-mt-24 overflow-hidden rounded-2xl border border-[#DCE3DE] bg-white shadow-arch">
          <div aria-hidden="true" className="h-1 w-full bg-mrg-tricolor" />
          <div className="flex flex-col gap-5 border-b border-[#DCE3DE] bg-gradient-to-r from-white to-[#F5F7F4] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#132230]">
                Official Project Register
              </h3>
              <p className="mt-0.5 text-xs text-[#627688] tabular-nums">
                Showing {displayedProjects.length} of {filteredProjects.length} matching records
                {statusTab === 'all' ? ` (${PROJECT_REGISTER.length} total)` : ''}
              </p>
            </div>

            <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
              <div
                role="tablist"
                aria-label="Filter by project status"
                className="flex items-center gap-4"
              >
                {[
                  { id: 'completed' as const, label: 'Completed', count: COMPLETED_PROJECTS.length },
                  { id: 'ongoing' as const, label: 'Ongoing', count: ONGOING_PROJECTS.length },
                  { id: 'all' as const, label: 'All', count: PROJECT_REGISTER.length },
                ].map((tab) => {
                  const active = statusTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => handleStatusChange(tab.id)}
                      className={`relative pb-2 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                        active
                          ? 'text-[#111E2B] after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-full after:bg-[#111E2B]'
                          : 'text-[#627688] hover:text-[#111E2B]'
                      }`}
                    >
                      {tab.label}
                      <span className="ml-1 font-mono text-[11px] opacity-70 tabular-nums">
                        {tab.count}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div className="relative w-full sm:w-72 lg:w-80">
                <label htmlFor="project-search" className="sr-only">
                  Search projects, clients, consultants, or locations
                </label>
                <Search
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#627688]"
                  aria-hidden="true"
                />
                <input
                  id="project-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => handleSearchChange(e.target.value)}
                  placeholder="Search client, consultant, or city"
                  className="min-h-[42px] w-full rounded-lg border border-[#CBD6CE] bg-white py-2 pl-10 pr-10 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#627688] focus:border-[#4382C7] focus:outline-none"
                />
                {searchQuery && (
                  <button
                    type="button"
                    aria-label="Clear search query"
                    onClick={() => handleSearchChange('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#627688] hover:bg-[#F1F4F2] hover:text-[#132230] cursor-pointer"
                  >
                    <X className="h-4 w-4" />
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Scrollable touch-friendly scope filter controls */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-[#DCE3DE] bg-[#F5F7F4] px-5 py-3 sm:px-6">
            {PROJECT_SCOPES.filter((scope) => scope === 'All' || (scopeCounts[scope] ?? 0) > 0).map(
              (scope) => {
                const active = selectedScope === scope;
                return (
                  <button
                    key={scope}
                    type="button"
                    aria-pressed={active}
                    onClick={() => handleScopeChange(scope)}
                    className={`min-h-[34px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#111E2B] text-white'
                        : 'bg-white text-[#4A5E70] border border-[#DCE3DE] hover:border-[#111E2B] hover:text-[#111E2B]'
                    }`}
                  >
                    {scope} ({scopeCounts[scope] ?? 0})
                  </button>
                );
              }
            )}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedScope('All');
                  setSearchQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                className="ml-auto min-h-[34px] px-2 text-xs font-semibold text-[#285C96] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
              >
                Reset filters
              </button>
            )}
          </div>

          {/* Empty state */}
          {filteredProjects.length === 0 ? (
            <div className="px-6 py-14 text-center">
              <p className="text-sm font-semibold text-[#132230]">
                No matching projects found
              </p>
              <p className="mt-1 text-xs text-[#627688]">
                Try another search term or clear the scope filter to view all records.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedScope('All');
                  setSearchQuery('');
                  setVisibleCount(PAGE_SIZE);
                }}
                className="mt-4 min-h-[42px] rounded-full border border-[#CBD6CE] bg-white px-5 py-2 text-xs font-semibold text-[#132230] shadow-arch-sm hover:border-[#111E2B] cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <>
              {/* Phone & small tablet stacked card layout */}
              <div className="grid grid-cols-1 gap-3.5 bg-[#F5F7F4]/70 p-4 sm:grid-cols-2 md:hidden">
                {displayedProjects.map((project) => (
                  <article
                    key={project.id}
                    className="rounded-xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F9FBF9] p-4 shadow-arch-sm"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs">
                      <span className="font-mono font-medium text-[#627688] tabular-nums">
                        {project.id}
                      </span>
                      <span className="text-[#4A5E70]">{project.location}</span>
                    </div>
                    <h4 className="mt-2 font-display text-sm font-bold leading-snug text-[#132230]">
                      {project.name}
                    </h4>
                    <p className="mt-1.5 text-xs font-semibold text-[#4B6E13]">
                      {project.scope}
                    </p>
                    <dl className="mt-3 space-y-1 border-t border-[#E6ECE7] pt-3 text-xs text-[#4A5E70]">
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#627688]">Client</dt>
                        <dd className="text-right font-medium text-[#334657]">{project.client}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#627688]">Consultant</dt>
                        <dd className="text-right text-[#4A5E70]">{project.consultant}</dd>
                      </div>
                      <div className="flex justify-between gap-3">
                        <dt className="text-[#627688]">Period</dt>
                        <dd className="text-right font-mono text-[11px] text-[#627688]">
                          {project.period}
                        </dd>
                      </div>
                    </dl>
                  </article>
                ))}
              </div>

              {/* Desktop full reference table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[820px] border-collapse text-left text-sm">
                  <thead>
                    <tr className="border-b border-[#DCE3DE] bg-white text-xs font-semibold text-[#4A5E70]">
                      <th scope="col" className="px-6 py-3.5">Ref</th>
                      <th scope="col" className="px-4 py-3.5">Project</th>
                      <th scope="col" className="px-4 py-3.5">Client</th>
                      <th scope="col" className="px-4 py-3.5">Consultant</th>
                      <th scope="col" className="px-4 py-3.5">Scope</th>
                      <th scope="col" className="px-6 py-3.5 text-right">Location</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#EDF1EE]">
                    {displayedProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="transition-colors duration-100 hover:bg-[#F5F8F3]"
                      >
                        <td className="px-6 py-3.5 font-mono text-xs text-[#627688] tabular-nums whitespace-nowrap">
                          {project.id}
                        </td>
                        <td className="px-4 py-3.5 font-medium text-[#132230]">
                          {project.name}
                        </td>
                        <td className="px-4 py-3.5 text-[#334657]">
                          {project.client}
                        </td>
                        <td className="px-4 py-3.5 text-[#4A5E70]">
                          {project.consultant}
                        </td>
                        <td className="px-4 py-3.5 text-xs font-semibold text-[#285C96] whitespace-nowrap">
                          {project.scope}
                        </td>
                        <td className="px-6 py-3.5 text-right text-xs text-[#4A5E70] whitespace-nowrap">
                          {project.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* Clean pagination bar */}
              {(hasMore || displayedProjects.length > PAGE_SIZE) && (
                <div className="flex flex-wrap items-center justify-center gap-3 border-t border-[#E6ECE7] bg-[#FAFBFA] px-5 py-4">
                  {hasMore && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount((prev) => prev + PAGE_SIZE)}
                      className="min-h-[42px] rounded-full bg-[#111E2B] px-6 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#22394E] cursor-pointer"
                    >
                      Load more ({filteredProjects.length - displayedProjects.length} remaining)
                    </button>
                  )}
                  {displayedProjects.length > PAGE_SIZE && (
                    <button
                      type="button"
                      onClick={() => setVisibleCount(PAGE_SIZE)}
                      className="min-h-[42px] rounded-full border border-[#DCE3DE] bg-white px-5 py-2 text-xs font-medium text-[#4A5E70] transition-colors hover:border-[#111E2B] hover:text-[#111E2B] cursor-pointer"
                    >
                      Show first {PAGE_SIZE}
                    </button>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </section>
  );
}
