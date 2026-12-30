import { useState, useEffect, type MouseEvent } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_INFO, MEDIA_ASSETS } from '../data/mrgData';
import { getRoutePath, type PageRoute } from '../routes';

interface HeaderProps {
  currentPage: PageRoute;
  onNavigate: (route: PageRoute) => void;
  onRequestQuote: () => void;
}

const NAV_LINKS: Array<{ label: string; route: PageRoute }> = [
  { label: 'Home', route: 'home' },
  { label: 'Systems', route: 'systems' },
  { label: 'Suppliers', route: 'suppliers' },
  { label: 'About', route: 'about' },
  { label: 'Projects', route: 'projects' },
  { label: 'Organizations', route: 'organizations' },
  { label: 'Contact', route: 'contact' },
];

export function Header({ currentPage, onNavigate, onRequestQuote }: HeaderProps) {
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
  }, [currentPage]);

  const handleLinkClick = (e: MouseEvent<HTMLAnchorElement>, route: PageRoute) => {
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const isNavActive = (route: PageRoute) =>
    currentPage === route || (route === 'systems' && currentPage === 'service');

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-200 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-arch-sm border-b border-[#DCE3DE]'
          : 'bg-white border-b border-[#E5EAE6]'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-6 px-5 sm:px-6 lg:px-10">
        {/* Zone 1: Official MRG Waterproofing & Flooring Logo */}
        <a
          href={getRoutePath('home')}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label={COMPANY_INFO.brandName}
          className="flex items-center shrink-0 focus-visible:rounded-md"
        >
          <img
            src={MEDIA_ASSETS.logo}
            alt={COMPANY_INFO.brandName}
            className="h-9 w-auto object-contain sm:h-10"
          />
        </a>

        {/* Zone 2: Real <a href> navigation links for HTTP 200 crawlable pages */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium text-[#334657]"
        >
          {NAV_LINKS.map((link) => {
            const active = isNavActive(link.route);
            return (
              <a
                key={link.route}
                href={getRoutePath(link.route)}
                aria-current={active ? 'page' : undefined}
                onClick={(e) => handleLinkClick(e, link.route)}
                className={`relative py-1 transition-colors duration-150 whitespace-nowrap shrink-0 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:rounded-full after:bg-gradient-to-r after:from-[#6E9B24] after:via-[#4382C7] after:to-[#C2701A] after:transition-[width] after:duration-200 ${
                  active
                    ? 'font-semibold text-[#111E2B] after:w-full'
                    : 'hover:text-[#132230] after:w-0 hover:after:w-full'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={getRoutePath('contact')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              onRequestQuote();
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-full bg-[#111E2B] px-5 py-2 text-sm font-semibold text-white transition-all duration-150 hover:bg-[#22394E] hover:-translate-y-0.5 hover:shadow-arch active:translate-y-0 whitespace-nowrap shrink-0"
          >
            Request Quote
          </a>

          <button
            type="button"
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-navigation"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-[#DCE3DE] bg-white text-[#132230] shadow-arch-sm transition-colors hover:bg-[#F5F7F4] lg:hidden cursor-pointer"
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
          className="border-t border-[#DCE3DE] bg-gradient-to-b from-white to-[#F5F7F4] px-5 py-4 shadow-arch lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => {
              const active = isNavActive(link.route);
              return (
                <a
                  key={link.route}
                  href={getRoutePath(link.route)}
                  aria-current={active ? 'page' : undefined}
                  onClick={(e) => handleLinkClick(e, link.route)}
                  className={`flex min-h-[46px] w-full items-center rounded-lg px-3 text-left text-base font-medium transition-colors ${
                    active
                      ? 'bg-white font-semibold text-[#111E2B] shadow-arch-sm'
                      : 'text-[#132230] hover:bg-white hover:text-[#4B6E13]'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </div>
          <a
            href={getRoutePath('contact')}
            onClick={(e) => {
              if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
              e.preventDefault();
              setMobileMenuOpen(false);
              onRequestQuote();
            }}
            className="mt-4 inline-flex min-h-[48px] w-full items-center justify-center rounded-full bg-[#111E2B] px-5 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#22394E]"
          >
            Request Quote
          </a>
        </nav>
      )}
    </header>
  );
}
