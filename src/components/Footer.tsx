import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldenDustParticles } from './AmbientMotion';
import { FloralDivider, RoyalMonogram } from './FloralOrnaments';
import { Reveal } from './MotionPrimitives';

export function Footer({ onOpenHostConsole }: { onOpenHostConsole: () => void }) {
  return (
    <footer className="relative bg-[#0B2620] text-[#FFF9F0] pt-24 pb-12 border-t border-[#D6B879]/35 overflow-hidden no-print">
      <GoldenDustParticles className="opacity-55" />
      <div className="relative z-10 max-w-4xl mx-auto px-6 lg:px-10 text-center flex flex-col items-center">
        <Reveal className="flex flex-col items-center">
          <RoyalMonogram
            first={WEDDING_CONFIG.couple.initials.first}
            second={WEDDING_CONFIG.couple.initials.second}
            className="w-28 h-28 text-[#D6B879]"
          />

          <p className="mt-6 text-xs sm:text-sm uppercase tracking-[0.28em] text-[#E5D1A3] tabular-nums">
            {WEDDING_CONFIG.date.displayDate} · {WEDDING_CONFIG.date.locationShort}
          </p>

          <FloralDivider tone="gold" className="my-7" />

          <p className="text-gold-glow-soft font-serif italic text-2xl sm:text-3xl text-[#FFF9F0]/92 leading-relaxed max-w-2xl">
            &ldquo;{WEDDING_CONFIG.couple.closingMessage}&rdquo;
          </p>
        </Reveal>

        <nav
          aria-label="Footer navigation"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-xs uppercase tracking-[0.2em] text-[#E5D1A3]/80"
        >
          <a href="#couple" className="hover:text-[#FFF9F0] transition-colors">
            Bride &amp; Groom
          </a>
          <a href="#events" className="hover:text-[#FFF9F0] transition-colors">
            Events
          </a>
          <a href="#gallery" className="hover:text-[#FFF9F0] transition-colors">
            Gallery
          </a>
          <a href="#invitation" className="hover:text-[#FFF9F0] transition-colors">
            Invitation
          </a>
          <a href="#rsvp" className="hover:text-[#FFF9F0] transition-colors">
            RSVP
          </a>
          <a href="#location" className="hover:text-[#FFF9F0] transition-colors">
            Location
          </a>
        </nav>

        <div className="mt-14 pt-6 border-t border-[#D6B879]/20 w-full flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.16em] text-[#FFF9F0]/55">
          <span>
            {WEDDING_CONFIG.couple.brideFull} &amp; {WEDDING_CONFIG.couple.groomFull}
          </span>
          <div className="flex items-center gap-5">
            <a
              href="https://maps.google.com/help/terms_maps/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#E5D1A3] transition-colors"
            >
              Maps Terms
            </a>
            <button
              type="button"
              onClick={onOpenHostConsole}
              className="hover:text-[#E5D1A3] transition-colors cursor-pointer uppercase tracking-[0.16em]"
            >
              Host Access
            </button>
          </div>
        </div>

        <div className="mt-5 pt-4 border-t border-[#D6B879]/15 w-full flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-[11px] tracking-[0.14em] text-[#E5D1A3]/75">
          <span className="uppercase tracking-[0.18em] text-[#FFF9F0]/55">
            Developed by <span className="text-[#E5D1A3]">Shantu Barua</span>
          </span>
          <span className="text-[#D6B879]/40 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <a
            href="tel:01854757554"
            className="hover:text-[#FFF9F0] transition-colors tabular-nums"
          >
            01854757554
          </a>
          <span className="text-[#D6B879]/40 hidden sm:inline" aria-hidden="true">
            ·
          </span>
          <a
            href="mailto:santubarua77603@gmail.com"
            className="hover:text-[#FFF9F0] transition-colors break-all"
          >
            santubarua77603@gmail.com
          </a>
        </div>
      </div>
    </footer>
  );
}
