import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';

const NAV_LINKS = [
  { href: '#couple', label: 'Bride & Groom' },
  { href: '#events', label: 'Events' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#invitation', label: 'Invitation' },
  { href: '#location', label: 'Location' },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [mobileOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 no-print ${
          scrolled
            ? 'bg-[#FFF9F0]/95 backdrop-blur-md border-b border-[#D6B879]/35 py-3.5 text-[#123C32]'
            : 'bg-gradient-to-b from-[#0B2620]/65 to-transparent py-5 text-[#FFF9F0]'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between gap-8">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#top"
            className="font-serif text-xl sm:text-2xl tracking-[0.06em] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B879] rounded-xs"
          >
            {WEDDING_CONFIG.couple.displayNames}
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center gap-7 text-xs uppercase tracking-[0.2em]"
          >
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-200 after:content-[''] after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-[#D6B879] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B879] ${
                  scrolled ? 'text-[#24211E]/80 hover:text-[#123C32]' : 'text-[#FFF9F0]/88 hover:text-[#E5D1A3]'
                }`}
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#rsvp"
              className={`hidden sm:inline-flex items-center justify-center px-5 py-2.5 text-xs uppercase tracking-[0.22em] whitespace-nowrap shrink-0 border transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B879] ${
                scrolled
                  ? 'bg-[#123C32] text-[#FFF9F0] border-[#123C32] hover:bg-[#0B2620]'
                  : 'bg-[#FFF9F0]/10 backdrop-blur-sm text-[#FFF9F0] border-[#D6B879]/75 hover:bg-[#D6B879] hover:text-[#123C32]'
              }`}
            >
              RSVP
            </a>
            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="lg:hidden inline-flex items-center justify-center w-11 h-11 border border-current/25 hover:border-[#D6B879] transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D6B879]"
            >
              {mobileOpen ? <X className="w-5 h-5 stroke-[1.5]" /> : <Menu className="w-5 h-5 stroke-[1.5]" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height drawer */}
      {mobileOpen && (
        <div
          className="fixed inset-0 z-50 lg:hidden bg-[#0B2620]/98 backdrop-blur-md text-[#FFF9F0] flex flex-col justify-between p-8 no-print"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className="flex items-center justify-between border-b border-[#D6B879]/25 pb-5">
            <span className="font-serif text-2xl tracking-[0.06em] text-[#E5D1A3]">
              {WEDDING_CONFIG.couple.displayNames}
            </span>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Close navigation menu"
              className="inline-flex items-center justify-center w-11 h-11 border border-[#D6B879]/40 text-[#FFF9F0] cursor-pointer"
            >
              <X className="w-5 h-5 stroke-[1.5]" />
            </button>
          </div>

          <nav className="flex flex-col gap-6 my-auto">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-serif text-3xl text-[#FFF9F0] hover:text-[#D6B879] transition-colors py-1"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#rsvp"
              onClick={() => setMobileOpen(false)}
              className="mt-4 inline-flex items-center justify-center px-6 py-4 bg-[#D6B879] text-[#123C32] text-xs uppercase tracking-[0.24em] font-medium"
            >
              RSVP Now
            </a>
          </nav>

          <p className="text-xs tracking-[0.2em] uppercase text-[#E5D1A3]/70">
            {WEDDING_CONFIG.date.displayDate} · {WEDDING_CONFIG.date.locationShort}
          </p>
        </div>
      )}
    </>
  );
}
