import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WORKSHOP_INFO } from '../data/workshopData';
import { BrandMark } from './BrandMark';

const NAV_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#standard', label: 'Our Standard' },
  { href: '#reviews', label: 'Reviews' },
];

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 12);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
      <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        isScrolled || mobileMenuOpen
          ? 'bg-[#E9EBEE]/92 backdrop-blur-md border-b border-[#D9DDE3]'
          : 'bg-[#E9EBEE]/85 backdrop-blur-sm border-b border-transparent'
      }`}
    >


      <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 md:h-[68px] flex items-center justify-between gap-6">
        <a
          href="#top"
          aria-label="Calder Motor Works home"
          onClick={handleNavClick}
          className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] rounded-md"
        >
          <BrandMark variant="light" showSubtext={false} />
        </a>

        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#525B66] hover:text-[#111418] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] rounded"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-5 shrink-0">
          <a
            href={WORKSHOP_INFO.phoneHref}
            className="text-sm font-medium text-[#111418] hover:text-[#1A56DB] transition-colors tabular-nums whitespace-nowrap shrink-0"
          >
            {WORKSHOP_INFO.phoneDisplay}
          </a>
          <a
            href="#book"
            className="inline-flex items-center justify-center rounded-full bg-[#111418] hover:bg-[#1A56DB] text-white px-5 py-2 text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB] focus-visible:ring-offset-2"
          >
            Book a Bay
          </a>
        </div>

        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
          className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[#D8DFE8] bg-white/80 text-[#111418] hover:bg-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1A56DB]"
        >
          {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <div
          id="mobile-nav-drawer"
          className="md:hidden bg-[#FFFFFF] border-t border-[#E2E6EC] px-5 pt-3 pb-6 shadow-sm"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col divide-y divide-[#E2E6EC]">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleNavClick}
                className="py-3.5 text-base font-medium text-[#111418] hover:text-[#1A56DB] transition-colors"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="mt-5 pt-4 border-t border-[#E2E6EC] flex flex-col gap-3">
            <a
              href={WORKSHOP_INFO.phoneHref}
              className="inline-flex items-center justify-center w-full py-3 rounded-lg border border-[#E2E6EC] bg-[#F5F6F8] text-sm font-medium text-[#111418] tabular-nums"
            >
              Call {WORKSHOP_INFO.phoneDisplay}
            </a>
            <a
              href="#book"
              onClick={handleNavClick}
              className="inline-flex items-center justify-center w-full py-3.5 rounded-full bg-[#111418] hover:bg-[#1A56DB] text-white text-sm font-medium transition-colors"
            >
              Book a Bay
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
