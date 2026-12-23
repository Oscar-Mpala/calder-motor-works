import { WORKSHOP_INFO } from '../data/workshopData';
import { BrandMark } from './BrandMark';

const FOOTER_LINKS = [
  { href: '#services', label: 'Services' },
  { href: '#estimator', label: 'Estimator' },
  { href: '#standard', label: 'Our Standard' },
  { href: '#book', label: 'Book a Bay' },
];

export function Footer() {
  return (
    <footer className="bg-[#121417] border-t border-[#252A31] text-[#9BA3AE] py-8 sm:py-9">
      <div className="max-w-7xl mx-auto px-5 sm:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-7 md:gap-8 pb-6 border-b border-[#252A31]">
          {/* Column 1: Brand */}
          <div className="md:col-span-5">
            <a href="#top" aria-label="Back to top">
              <BrandMark variant="dark" showSubtext={true} />
            </a>
            <p className="mt-3 text-sm leading-relaxed text-[#9BA3AE] max-w-sm">
              Independent auto repair, fixed-menu servicing, brakes, and suspension at{' '}
              {WORKSHOP_INFO.shortAddress}.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="md:col-span-3">
            <p className="text-xs font-medium text-[#F4F6F8] mb-2.5">Workshop</p>
            <ul className="space-y-2 text-sm">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="hover:text-[#F4F6F8] transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Direct Contact & Hours */}
          <div className="md:col-span-4">
            <p className="text-xs font-medium text-[#F4F6F8] mb-2.5">Contact &amp; Hours</p>
            <div className="space-y-1.5 text-sm">
              <p>
                <a
                  href={WORKSHOP_INFO.phoneHref}
                  className="text-[#F4F6F8] font-medium hover:text-[#3B82F6] transition-colors tabular-nums"
                >
                  {WORKSHOP_INFO.phoneDisplay}
                </a>
                <span className="mx-2 text-[#252A31]" aria-hidden="true">
                  |
                </span>
                <a
                  href={WORKSHOP_INFO.whatsappBaseUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#F4F6F8] transition-colors"
                >
                  WhatsApp
                </a>
              </p>
              <p className="text-xs text-[#9BA3AE] tabular-nums leading-relaxed">
                {WORKSHOP_INFO.hoursSummary}
              </p>
            </div>
          </div>
        </div>

        <div className="pt-4 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-[#9BA3AE]">
          <p>&copy; 2026 Calder Motor Works · Msasa, Harare</p>
          <p className="tabular-nums">{WORKSHOP_INFO.address}</p>
        </div>
      </div>
    </footer>
  );
}
