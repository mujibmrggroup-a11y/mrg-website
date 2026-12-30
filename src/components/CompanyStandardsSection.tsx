import { ExternalLink } from 'lucide-react';
import {
  AUTHORITY_APPROVALS,
  COMPANY_INFO,
  CORE_PILLARS,
  MAIN_SUPPLIERS,
  MISSION_VISION,
  ORGANIZATION_STRUCTURE,
  OTHER_SUPPLIERS,
  SECTORS_WE_SERVE,
  SUPPLIER_GROUPS,
} from '../data/mrgData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

const PILLAR_ACCENT = {
  green: { num: 'text-[#4B6E13]', border: 'hover:border-[#84B22E]', bar: 'bg-[#6E9B24]' },
  blue: { num: 'text-[#285C96]', border: 'hover:border-[#64A1E0]', bar: 'bg-[#4382C7]' },
  amber: { num: 'text-[#9B540E]', border: 'hover:border-[#DE8D2E]', bar: 'bg-[#C2701A]' },
} as const;

export function CompanyStandardsSection() {
  const reveal = useReveal<HTMLDivElement>();

  return (
    <section
      id="about"
      className="scroll-mt-16 border-b border-[#DCE3DE] bg-gradient-to-b from-white via-[#F9FBF9] to-[#EFF4F7] py-16 sm:py-20 lg:py-24"
    >
      <div
        ref={reveal.ref}
        className={`reveal-base ${
          reveal.visible ? 'reveal-visible' : 'reveal-hidden'
        } mx-auto max-w-7xl px-5 sm:px-6 lg:px-10`}
      >
        {/* Top split: Company history + Mission / Vision / Core Values + DCL & Authority Approvals */}
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-wide text-[#285C96]">
              About MRG Group
            </p>
            <h2 className="mt-2 font-display text-[clamp(1.7rem,3vw,2.5rem)] font-bold leading-[1.12] tracking-[-0.02em] text-[#132230]">
              Established in Dubai in 2008 to solve complex building protection
            </h2>
            <p className="mt-5 max-w-2xl text-[15px] leading-[1.7] text-[#334657] sm:text-base">
              {COMPANY_INFO.legalName} (MRG) is a full-service specialist engineering
              contractor delivering waterproofing, thermal insulation, GRP tank lining, and
              protective flooring across all seven Emirates. Our engineers and long-tenured
              site applicators bridge architectural specification and site execution — so
              consultant submittals, flood tests, and municipal inspections pass cleanly on
              the first review.
            </p>

            {/* Mission, Core Values, and Vision (from about.aspx, ourmission.aspx, corevalues.aspx, ourvision.aspx) */}
            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TiltCard
                maxTilt={2.2}
                className="rounded-xl border border-[#DCE3DE] bg-gradient-to-br from-white to-[#F3F8EB] p-6 shadow-arch-sm shadow-arch-hover hover:border-[#84B22E]"
              >
                <div className="relative z-20">
                  <h3 className="font-display text-base font-bold text-[#132230]">
                    Our Mission
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5E70]">
                    {MISSION_VISION.mission}
                  </p>
                </div>
              </TiltCard>

              <TiltCard
                maxTilt={2.2}
                className="rounded-xl border border-[#DCE3DE] bg-gradient-to-br from-white to-[#FDF6EE] p-6 shadow-arch-sm shadow-arch-hover hover:border-[#DE8D2E]"
              >
                <div className="relative z-20">
                  <h3 className="font-display text-base font-bold text-[#132230]">
                    Core Values
                  </h3>
                  <ul className="mt-2.5 space-y-2 text-sm text-[#4A5E70]">
                    {MISSION_VISION.coreValues.map((value, idx) => {
                      const barColor =
                        idx % 3 === 0
                          ? 'bg-[#6E9B24]'
                          : idx % 3 === 1
                          ? 'bg-[#4382C7]'
                          : 'bg-[#C2701A]';
                      return (
                        <li key={value} className="flex items-center gap-2.5">
                          <span aria-hidden="true" className={`h-1.5 w-3 rounded-full ${barColor}`} />
                          <span>{value}</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              </TiltCard>

              <div className="rounded-xl border border-[#DCE3DE] bg-gradient-to-br from-white to-[#F1F6FB] p-6 shadow-arch-sm sm:col-span-2">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <h3 className="font-display text-base font-bold text-[#132230]">
                    Our Vision — Six Guiding Standards
                  </h3>
                  <span className="text-xs text-[#627688]">mrggroup.ae</span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                  {MISSION_VISION.visionPillars.map((pillar, idx) => (
                    <div
                      key={pillar}
                      className="flex items-center gap-2 rounded-lg border border-[#E6ECE7] bg-white px-3.5 py-2.5 text-sm font-medium text-[#132230]"
                    >
                      <span className="font-mono text-xs text-[#285C96] tabular-nums">
                        0{idx + 1}
                      </span>
                      <span>{pillar}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Elevated 3D MRG certification & Authority Approvals sheet */}
          <aside id="standards" className="scroll-mt-24 lg:col-span-5">
            <TiltCard
              dark
              maxTilt={3}
              className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0F1E2B] via-[#1C3D5A] to-[#2B4A17] text-white shadow-arch-lg"
            >
              <div aria-hidden="true" className="h-1.5 w-full bg-mrg-tricolor" />
              <div className="relative z-20 p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#C7E68A]">
                  Compliance &amp; Approvals
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-[1.75rem]">
                  {COMPANY_INFO.certificationCode}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Certified for thermal insulating products for buildings — in-situ formed
                  spray rigid polyurethane (PUR) and polyisocyanurate (PIR) foam systems
                  adhering to Dubai Municipality Green Building Regulations.
                </p>

                <dl className="mt-6 divide-y divide-white/12 rounded-xl border border-white/10 bg-white/[0.05] px-5 text-sm">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">DCL Certificate</dt>
                    <dd className="font-mono font-medium text-white tabular-nums">
                      {COMPANY_INFO.dclLicense}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">GRS Warranty</dt>
                    <dd className="text-right font-medium text-[#C7E68A]">25 Years Leakage</dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">Operating Since</dt>
                    <dd className="font-mono font-medium text-white tabular-nums">
                      {COMPANY_INFO.foundedYear}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">Coverage</dt>
                    <dd className="text-right text-slate-100">UAE Nationwide</dd>
                  </div>
                </dl>

                <div className="mt-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-300">
                    Authority Approvals
                  </p>
                  <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
                    {AUTHORITY_APPROVALS.map((auth) => (
                      <div
                        key={auth.name}
                        className="rounded-lg border border-white/10 bg-white/[0.05] px-3 py-2.5"
                      >
                        <p className="text-xs font-semibold text-white">{auth.name}</p>
                        <p className="mt-0.5 text-[11px] text-slate-300">{auth.code}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </TiltCard>
          </aside>
        </div>

        {/* 3 Sectors We Serve (Commercial, Government, Townhouses from default.aspx) */}
        <div className="mt-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
                Sectors We Serve
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-[#132230]">
                Built for commercial, civic, and residential developments
              </h3>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {SECTORS_WE_SERVE.map((sector) => {
              const acc = PILLAR_ACCENT[sector.accent];
              return (
                <TiltCard
                  key={sector.id}
                  maxTilt={2.8}
                  className={`group flex flex-col overflow-hidden rounded-2xl border border-[#DCE3DE] bg-white p-3 shadow-arch shadow-arch-hover ${acc.border}`}
                >
                  <div className="aspect-[16/10] w-full overflow-hidden rounded-xl bg-[#132230]">
                    <ResilientImage
                      src={sector.image}
                      alt={sector.imageAlt}
                      className="h-full w-full object-cover transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04]"
                      containerClassName="h-full w-full"
                      fallbackTitle={sector.title}
                    />
                  </div>
                  <div className="relative z-20 flex flex-1 flex-col p-4">
                    <h4 className="font-display text-lg font-bold text-[#132230]">
                      {sector.title}
                    </h4>
                    <p className={`mt-0.5 text-xs font-semibold ${acc.num}`}>
                      {sector.subtitle}
                    </p>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#4A5E70]">
                      {sector.description}
                    </p>
                  </div>
                </TiltCard>
              );
            })}
          </div>
        </div>

        {/* 4 Elevated rounded Execution Pillar cards */}
        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {CORE_PILLARS.map((pillar) => {
            const acc = PILLAR_ACCENT[pillar.accent];
            return (
              <TiltCard
                key={pillar.title}
                maxTilt={3}
                className={`rounded-xl border border-[#DCE3DE] bg-gradient-to-b from-white to-[#F7F9F8] p-6 shadow-arch-sm shadow-arch-hover ${acc.border}`}
              >
                <div className="relative z-20">
                  <p className={`font-mono text-xs font-semibold tabular-nums ${acc.num}`}>
                    {pillar.index}
                  </p>
                  <h3 className="mt-2 font-display text-lg font-bold text-[#132230]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#4A5E70]">
                    {pillar.description}
                  </p>
                </div>
              </TiltCard>
            );
          })}
        </div>

        {/* Clean, responsive Organization Structure (sourced from ourteam.aspx) */}
        <div id="team" className="mt-12 scroll-mt-24 rounded-2xl border border-[#DCE3DE] bg-white p-6 shadow-arch sm:p-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-end sm:justify-between border-b border-[#E6ECE7] pb-5">
            <div>
              <p className="text-xs font-semibold tracking-wide text-[#285C96]">
                Our Team &amp; Organization
              </p>
              <h3 className="mt-1 font-display text-xl font-bold text-[#132230]">
                Dedicated management, QA/QC, and specialist site crews
              </h3>
            </div>
            <p className="text-xs text-[#627688]">
              Structured across engineering, procurement, operations &amp; field execution
            </p>
          </div>

          <div className="mt-6 flex flex-col items-center">
            {/* Top leadership node */}
            <div className="rounded-xl bg-[#111E2B] px-6 py-3 text-center text-white shadow-arch-sm">
              <p className="text-[11px] uppercase tracking-[0.12em] text-slate-300">Executive Leadership</p>
              <p className="mt-0.5 font-display text-base font-bold">{ORGANIZATION_STRUCTURE.topRole}</p>
            </div>

            <div aria-hidden="true" className="h-5 w-px bg-[#CBD6CE]" />

            {/* Four operational divisions */}
            <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {ORGANIZATION_STRUCTURE.divisions.map((div) => {
                const acc = PILLAR_ACCENT[div.accent];
                return (
                  <div
                    key={div.head}
                    className="flex flex-col rounded-xl border border-[#DCE3DE] bg-[#F8FAF8] p-4 shadow-arch-sm"
                  >
                    <div className="flex items-center gap-2">
                      <span aria-hidden="true" className={`h-2 w-2 rounded-full ${acc.bar}`} />
                      <h4 className="font-display text-sm font-bold text-[#132230]">
                        {div.head}
                      </h4>
                    </div>
                    <ul className="mt-3 space-y-1.5 text-xs font-medium text-[#334657]">
                      {div.roles.map((role) => (
                        <li
                          key={role}
                          className="rounded-md border border-[#E6ECE7] bg-white px-3 py-1.5"
                        >
                          {role}
                        </li>
                      ))}
                    </ul>
                    {div.notes && (
                      <p className="mt-3 text-[11px] text-[#627688]">
                        {div.notes.join(' · ')}
                      </p>
                    )}
                  </div>
                );
              })}
            </div>

            <div aria-hidden="true" className="h-5 w-px bg-[#CBD6CE]" />

            {/* Field execution chain */}
            <div className="w-full rounded-xl border border-[#DCE3DE] bg-[#F3F7F9] p-4 sm:p-5">
              <div className="flex flex-col items-center gap-2 text-center sm:flex-row sm:justify-center sm:gap-3">
                <span className="rounded-full bg-[#111E2B] px-3.5 py-1 text-xs font-semibold text-white">
                  {ORGANIZATION_STRUCTURE.siteChain[0]}
                </span>
                <span aria-hidden="true" className="text-xs text-[#627688]">→</span>
                <span className="rounded-full border border-[#CBD6CE] bg-white px-3.5 py-1 text-xs font-semibold text-[#132230]">
                  {ORGANIZATION_STRUCTURE.siteChain[1]}
                </span>
              </div>
              <div className="mt-4 grid grid-cols-2 gap-2.5 sm:grid-cols-4">
                {ORGANIZATION_STRUCTURE.fieldCrew.map((crew) => (
                  <div
                    key={crew}
                    className="rounded-lg border border-[#DCE3DE] bg-white px-3 py-2.5 text-center text-xs font-medium text-[#334657]"
                  >
                    {crew}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Materials and systems we use — grouped by buyer category, logos hidden until permission is recorded */}
        <div
          id="materials"
          className="mt-12 scroll-mt-24 rounded-2xl border border-[#DCE3DE] bg-gradient-to-b from-white via-[#F9FBF9] to-white p-6 shadow-arch sm:p-8"
        >
          <div className="border-b border-[#E6ECE7] pb-5">
            <p className="text-xs font-semibold tracking-wide text-[#4B6E13]">
              Procurement &amp; Specifications
            </p>
            <h3 className="mt-1.5 font-display text-xl font-bold text-[#132230] sm:text-2xl">
              Materials and systems we use
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[#4A5E70]">
              MRG installs waterproofing, insulation and coating materials from established
              manufacturers and UAE suppliers, selected to match the project specification.
            </p>
          </div>

          <div className="mt-8 space-y-8">
            {SUPPLIER_GROUPS.map((group) => {
              const items = MAIN_SUPPLIERS.filter((s) => s.groups.includes(group));
              return (
                <div key={group}>
                  <h4 className="mb-3 font-display text-sm font-bold text-[#132230]">
                    {group}
                  </h4>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                    {items.map((supplier) => {
                      const showLogo = Boolean(supplier.approvedToPublish && supplier.logo);
                      return (
                        <div
                          key={`${group}-${supplier.id}`}
                          className="flex flex-col justify-between rounded-xl border border-[#DCE3DE] bg-white p-4 shadow-arch-sm"
                        >
                          <div>
                            {showLogo && supplier.logo && (
                              <div className="mb-3 flex h-12 items-center">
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
                              <p className="font-display text-sm font-bold text-[#132230]">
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
                            <p className="mt-0.5 text-[11px] text-[#627688]">
                              {supplier.legalName}
                            </p>
                            <p className="mt-2 text-xs leading-relaxed text-[#4A5E70]">
                              {supplier.materials}
                            </p>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              );
            })}

            <div className="border-t border-[#E6ECE7] pt-6">
              <h4 className="mb-3 font-display text-sm font-bold text-[#132230]">
                Other material suppliers
              </h4>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {OTHER_SUPPLIERS.map((supplier) => (
                  <div
                    key={supplier.id}
                    className="rounded-xl border border-[#E6ECE7] bg-[#F8FAF8] p-4"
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
                          <span>Site</span>
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-[#4A5E70]">{supplier.materials}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <p className="mt-6 border-t border-[#E6ECE7] pt-4 text-xs leading-relaxed text-[#627688]">
            Third-party manufacturer logos remain hidden until written permission is recorded.
            An “Approved applicator” label is added only after the current manufacturer certificate is supplied.
          </p>
        </div>
      </div>
    </section>
  );
}
