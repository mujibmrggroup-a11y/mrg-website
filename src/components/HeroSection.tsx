import { ArrowRight } from 'lucide-react';
import { COMPANY_INFO, COMPANY_STATS, MEDIA_ASSETS } from '../data/mrgData';
import { ResilientImage } from './ResilientImage';
import { TiltCard } from './TiltCard';

interface HeroSectionProps {
  onRequestQuote: () => void;
  onExploreProjects?: () => void;
}

const STAT_ACCENT_CLASS = {
  green: 'from-white to-[#C7E68A]',
  blue: 'from-white to-[#A8D0F5]',
  amber: 'from-white to-[#F5C98E]',
} as const;

export function HeroSection({ onRequestQuote, onExploreProjects }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="relative bg-gradient-to-b from-[#F5F7F4] via-[#F5F7F4] to-[#EFF4F7]"
    >
      {/* Main Hero Canvas using official Downtown Dubai banner from mrggroup.ae */}
      <div className="relative min-h-[520px] sm:min-h-[560px] lg:min-h-[620px] flex items-end lg:items-center overflow-hidden bg-[#0E1821] text-white">
        <ResilientImage
          src={MEDIA_ASSETS.hero}
          alt="Downtown Dubai skyline at twilight — MRG Waterproofing & Flooring"
          loading="eager"
          className="absolute inset-0 h-full w-full object-cover object-center"
          containerClassName="absolute inset-0 h-full w-full"
          fallbackTitle="MRG Waterproofing & Flooring"
        />

        {/* Atmospheric MRG-harmonized contrast scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0C171F]/92 via-[#122636]/76 to-[#214521]/28"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0C171F]/95 via-transparent to-[#0C171F]/40"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 pt-16 pb-24 sm:px-6 sm:pb-28 lg:px-10 lg:py-28">
          <div className="max-w-3xl">
            <p className="hero-enter mb-4 text-sm font-medium tracking-[0.02em] text-slate-200">
              <span>{COMPANY_INFO.legalName}</span>
              <span aria-hidden="true" className="mx-2 text-[#84B22E]">·</span>
              <span>Dubai, UAE</span>
            </p>

            <h1 className="hero-enter-delay-1 font-display text-[clamp(2rem,4.3vw,3.65rem)] font-bold leading-[1.06] tracking-[-0.025em] text-white">
              Engineered waterproofing and thermal envelope systems
            </h1>

            <p className="hero-enter-delay-2 mt-5 max-w-xl text-[15px] leading-[1.68] text-slate-100/92 sm:text-base lg:text-[17px]">
              Delivering DCL-certified roof insulation, below-ground tanking, GRP tank lining,
              and industrial flooring for government, commercial, and residential developments
              across the United Arab Emirates since 2008.
            </p>

            <div className="hero-enter-delay-3 mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href="/contact/"
                onClick={(e) => {
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onRequestQuote();
                }}
                className="group inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#111E2B] shadow-[0_12px_28px_-10px_rgba(0,0,0,0.45)] transition-all duration-200 hover:bg-[#F1F5F8] hover:-translate-y-0.5 active:translate-y-0 sm:w-auto whitespace-nowrap shrink-0"
              >
                <span>Request Engineering Quote</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" aria-hidden="true" />
              </a>

              <a
                href="/projects/"
                onClick={(e) => {
                  if (!onExploreProjects) return;
                  if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
                  e.preventDefault();
                  onExploreProjects();
                }}
                className="inline-flex min-h-[48px] w-full items-center justify-center rounded-full border border-white/35 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-sm transition-all duration-200 hover:border-white/70 hover:bg-white/20 sm:w-auto whitespace-nowrap shrink-0"
              >
                Explore Project Register
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Elevated 3D overlapping Stats Deck with MRG tricolor top edge */}
      <div className="relative z-20 mx-auto -mt-12 max-w-7xl px-4 pb-6 sm:-mt-14 sm:px-6 lg:px-10">
        <TiltCard
          dark
          maxTilt={1.5}
          className="rounded-2xl border border-white/15 bg-gradient-to-br from-[#0E1B24] via-[#13293A] to-[#1D3520] shadow-arch-lg"
        >
          <div aria-hidden="true" className="h-1 w-full bg-mrg-tricolor" />
          <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-y lg:divide-y-0 divide-white/10">
            {COMPANY_STATS.map((stat) => (
              <div key={stat.label} className="px-5 py-6 sm:px-7 sm:py-7 lg:px-8 lg:py-8">
                <p
                  className={`font-display text-2xl font-bold tracking-tight bg-gradient-to-b ${STAT_ACCENT_CLASS[stat.accent]} bg-clip-text text-transparent tabular-nums sm:text-[2rem]`}
                >
                  {stat.value}
                </p>
                <p className="mt-1.5 text-xs leading-snug text-slate-300 sm:text-sm">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </TiltCard>
      </div>
    </section>
  );
}
