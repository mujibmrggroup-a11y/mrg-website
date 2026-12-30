import {
  COMPANY_INFO,
  CORE_PILLARS,
  MATERIAL_PARTNERS,
  MISSION_VISION,
} from '../data/mrgData';
import { useReveal } from '../hooks/useReveal';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

const PILLAR_ACCENT = {
  green: { num: 'text-[#4B6E13]', border: 'hover:border-[#84B22E]', dot: 'from-[#6E9B24] to-[#84B22E]' },
  blue: { num: 'text-[#285C96]', border: 'hover:border-[#64A1E0]', dot: 'from-[#4382C7] to-[#64A1E0]' },
  amber: { num: 'text-[#9B540E]', border: 'hover:border-[#DE8D2E]', dot: 'from-[#C2701A] to-[#DE8D2E]' },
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
        {/* Top split: Company history + 3D certification card */}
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

            <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2">
              <TiltCard
                maxTilt={2.2}
                className="rounded-xl border border-[#DCE3DE] bg-gradient-to-br from-white to-[#F3F8EB] p-6 shadow-arch-sm shadow-arch-hover hover:border-[#84B22E]"
              >
                <div className="relative z-20">
                  <h3 className="font-display text-base font-bold text-[#132230]">
                    Mission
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
            </div>
          </div>

          {/* Elevated 3D MRG certification specification sheet */}
          <aside id="standards" className="scroll-mt-24 lg:col-span-5">
            <TiltCard
              dark
              maxTilt={3}
              className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0F1E2B] via-[#1C3D5A] to-[#2B4A17] text-white shadow-arch-lg"
            >
              <div aria-hidden="true" className="h-1.5 w-full bg-mrg-tricolor" />
              <div className="relative z-20 p-7 sm:p-8">
                <p className="text-xs font-semibold tracking-wide text-[#C7E68A]">
                  Compliance &amp; Certification
                </p>
                <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-white tabular-nums sm:text-[1.75rem]">
                  {COMPANY_INFO.certificationCode}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-slate-200">
                  Certified for thermal insulating products for buildings — in-situ formed
                  spray rigid polyurethane (PUR) and polyisocyanurate (PIR) foam systems
                  adhering to Dubai Municipality Green Building Regulations.
                </p>

                <dl className="mt-7 divide-y divide-white/12 rounded-xl border border-white/10 bg-white/[0.05] px-5 text-sm">
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">DCL Certificate</dt>
                    <dd className="font-mono font-medium text-white tabular-nums">
                      {COMPANY_INFO.dclLicense}
                    </dd>
                  </div>
                  <div className="flex items-center justify-between gap-4 py-3.5">
                    <dt className="text-slate-300">Authority</dt>
                    <dd className="text-right text-slate-100">Dubai Central Laboratory</dd>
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
              </div>
            </TiltCard>
          </aside>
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

        {/* Approved Material & System Partners elevated deck */}
        <div className="mt-12 rounded-2xl border border-[#DCE3DE] bg-gradient-to-r from-white via-[#F6F9F5] to-white p-6 shadow-arch sm:p-8">
          <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between">
            <h3 className="font-display text-base font-bold text-[#132230]">
              Approved Material &amp; System Partners
            </h3>
            <p className="text-xs text-[#627688]">
              Direct manufacturer alignment across waterproofing, insulation, and coatings
            </p>
          </div>

          <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-4 lg:grid-cols-7">
            {MATERIAL_PARTNERS.map((partner) => (
              <div
                key={partner.name}
                className="group flex flex-col items-center justify-between rounded-xl border border-[#E6ECE7] bg-white px-3.5 py-4 text-center shadow-arch-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#CBD6CE] hover:shadow-arch"
              >
                <div className="flex h-16 w-full items-center justify-center">
                  <ResilientImage
                    src={partner.logo}
                    alt={`${partner.name} — approved material partner`}
                    className="max-h-full max-w-full object-contain mix-blend-multiply transition-transform duration-200 group-hover:scale-[1.05]"
                    containerClassName="flex h-full w-full items-center justify-center"
                    fallbackTitle={partner.name}
                  />
                </div>
                <span className="mt-2.5 text-[11px] font-medium text-[#627688] leading-snug">
                  {partner.specialty}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
