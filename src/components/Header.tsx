import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/mrgData';

interface HeaderProps {
  onRequestQuote: () => void;
}

const NAV_LINKS = [
  { label: 'Systems', href: '#systems' },
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Clients', href: '#clients' },
  { label: 'Contact', href: '#contact' },
] as const;

export function Header({ onRequestQuote }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(docHeight > 0 ? Math.min(1, Math.max(0, y / docHeight)) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-arch-sm border-b border-[#DCE3DE]'
          : 'bg-white border-b border-[#E5EAE6]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-10">
        {/* Zone 1: Official MRG Group Logo */}
        <a
          href="#top"
          aria-label={COMPANY_INFO.brandName}
          className="flex items-center shrink-0 focus-visible:rounded-md"
        >
          <img
            src={MEDIA_ASSETS.logo}
            alt="MRG Group"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Zone 2: 5 concise single-line text nav links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#334657]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 hover:text-[#132230] transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:w-0 after:rounded-full after:bg-gradient-to-r after:from-[#6E9B24] after:via-[#4382C7] after:to-[#C2701A] after:transition-[width] after:duration-200 hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onRequestQuote}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#111E2B] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#22394E] hover:-translate-y-0.5 hover:shadow-arch active:translate-y-0 whitespace-nowrap shrink-0 cursor-pointer"
          >
            Request Quote
          </button>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3DE] bg-white text-[#132230] shadow-arch-sm transition-colors hover:bg-[#F5F7F4] md:hidden cursor-pointer"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Subtle MRG tricolor scroll progress hairline */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 left-0 h-[2.5px] w-full origin-left bg-mrg-tricolor transition-transform duration-75"
        style={{ transform: `scaleX(${progress.toFixed(4)})` }}
      />

      {mobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-[#DCE3DE] bg-gradient-to-b from-white to-[#F5F7F4] px-5 py-4 shadow-arch md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="flex min-h-[46px] items-center rounded-lg px-3 text-base font-medium text-[#132230] transition-colors hover:bg-white hover:text-[#4B6E13]"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onRequestQuote();
            }}
            className="mt-4 min-h-[48px] w-full rounded-full bg-[#111E2B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#22394E] cursor-pointer"
          >
            Request Quote
          </button>
        </nav>
      )}
    </header>
  );
}
