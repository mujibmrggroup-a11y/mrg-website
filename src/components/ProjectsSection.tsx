import { useMemo, useState } from 'react';
import { Search, X } from 'lucide-react';
import {
  FEATURED_PROJECTS,
  PROJECT_REGISTER,
  PROJECT_SCOPES,
  type ProjectRecord,
} from '../data/mrgData';
import { countProjectsByScope, filterProjects } from '../utils/mrgFilters';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

export function ProjectsSection() {
  const [selectedScope, setSelectedScope] = useState<'All' | ProjectRecord['scopeGroup']>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const reveal = useReveal<HTMLDivElement>();

  const scopeCounts = useMemo(() => countProjectsByScope(PROJECT_REGISTER), []);
  const filteredProjects = useMemo(
    () => filterProjects(PROJECT_REGISTER, selectedScope, searchQuery),
    [selectedScope, searchQuery]
  );

  const hasActiveFilters = selectedScope !== 'All' || searchQuery.trim().length > 0;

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
            Selected UAE project register
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-[#4A5E70] sm:text-base">
            Documented commercial, utility, civic, hospitality, and private residential
            packages delivered for Dubai, Sharjah, Abu Dhabi, and Umm Al Quwain authorities.
          </p>
        </div>

        {/* 3 Elevated 3D Landmark Cards using actual mrggroup.ae 3D renders & photos */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {FEATURED_PROJECTS.map((item, idx) => {
            const clientColor =
              idx === 0
                ? 'text-[#4B6E13]'
                : idx === 1
                ? 'text-[#285C96]'
                : 'text-[#9B540E]';
            const hoverBorder =
              idx === 0
                ? 'hover:border-[#84B22E]'
                : idx === 1
                ? 'hover:border-[#64A1E0]'
                : 'hover:border-[#DE8D2E]';
            return (
              <TiltCard
                key={item.id}
                maxTilt={3.2}
                className={`group flex flex-col rounded-2xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F7FAF7] p-3 shadow-arch shadow-arch-hover ${hoverBorder}`}
              >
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
                <div className="relative z-20 flex flex-1 flex-col p-4 sm:p-5">
                  <p className="text-xs text-[#627688]">
                    <span>{item.location}</span>
                    <span aria-hidden="true" className="mx-1.5">·</span>
                    <span>{item.scope}</span>
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-[#132230]">
                    {item.title}
                  </h3>
                  <p className={`mt-1 text-xs font-semibold ${clientColor}`}>
                    {item.client}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#4A5E70]">
                    {item.detail}
                  </p>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Elevated Rounded Project Reference Ledger */}
        <div className="mt-14 overflow-hidden rounded-2xl border border-[#DCE3DE] bg-white shadow-arch">
          <div aria-hidden="true" className="h-1 w-full bg-mrg-tricolor" />
          <div className="flex flex-col gap-5 border-b border-[#DCE3DE] bg-gradient-to-r from-white to-[#F5F7F4] p-5 sm:p-6 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h3 className="font-display text-lg font-bold text-[#132230]">
                Project Reference Ledger
              </h3>
              <p className="mt-0.5 text-xs text-[#627688] tabular-nums">
                Showing {filteredProjects.length} of {PROJECT_REGISTER.length} selected records
              </p>
            </div>

            <div className="relative w-full lg:max-w-xs">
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
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search client, consultant, or city"
                className="min-h-[44px] w-full rounded-lg border border-[#CBD6CE] bg-white py-2.5 pl-10 pr-10 text-sm text-[#132230] shadow-arch-sm placeholder:text-[#627688] focus:border-[#4382C7] focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  aria-label="Clear search query"
                  onClick={() => setSearchQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-[#627688] hover:bg-[#F1F4F2] hover:text-[#132230] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>
          </div>

          {/* Scrollable touch-friendly scope filter controls */}
          <div className="flex flex-wrap items-center gap-1.5 border-b border-[#DCE3DE] bg-[#F5F7F4] px-5 py-3 sm:px-6">
            {PROJECT_SCOPES.map((scope) => {
              const active = selectedScope === scope;
              return (
                <button
                  key={scope}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setSelectedScope(scope)}
                  className={`min-h-[36px] rounded-full px-3.5 py-1.5 text-xs font-medium transition-all duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#111E2B] text-white'
                      : 'bg-white text-[#4A5E70] border border-[#DCE3DE] hover:border-[#111E2B] hover:text-[#111E2B]'
                  }`}
                >
                  {scope} ({scopeCounts[scope] ?? 0})
                </button>
              );
            })}

            {hasActiveFilters && (
              <button
                type="button"
                onClick={() => {
                  setSelectedScope('All');
                  setSearchQuery('');
                }}
                className="ml-auto min-h-[38px] px-2 text-xs font-semibold text-[#285C96] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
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
                Try another search term or clear the scope filter to view all selected records.
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedScope('All');
                  setSearchQuery('');
                }}
                className="mt-4 min-h-[42px] rounded-lg border border-[#CBD6CE] bg-white px-4 py-2 text-xs font-semibold text-[#132230] shadow-arch-sm hover:border-[#6E9B24] cursor-pointer"
              >
                Show all projects
              </button>
            </div>
          ) : (
            <>
              {/* Phone & small tablet stacked card layout (zero horizontal scrolling!) */}
              <div className="grid grid-cols-1 gap-3.5 bg-[#F5F7F4]/70 p-4 sm:grid-cols-2 md:hidden">
                {filteredProjects.map((project) => (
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
                    </dl>
                  </article>
                ))}
              </div>

              {/* Desktop full reference table */}
              <div className="hidden overflow-x-auto md:block">
                <table className="w-full min-w-[760px] border-collapse text-left text-sm">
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
                    {filteredProjects.map((project) => (
                      <tr
                        key={project.id}
                        className="transition-colors duration-100 hover:bg-[#F5F8F3]"
                      >
                        <td className="px-6 py-4 font-mono text-xs text-[#627688] tabular-nums whitespace-nowrap">
                          {project.id}
                        </td>
                        <td className="px-4 py-4 font-medium text-[#132230]">
                          {project.name}
                        </td>
                        <td className="px-4 py-4 text-[#334657]">
                          {project.client}
                        </td>
                        <td className="px-4 py-4 text-[#4A5E70]">
                          {project.consultant}
                        </td>
                        <td className="px-4 py-4 text-xs font-semibold text-[#285C96] whitespace-nowrap">
                          {project.scope}
                        </td>
                        <td className="px-6 py-4 text-right text-xs text-[#4A5E70] whitespace-nowrap">
                          {project.location}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
