import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldenDustParticles } from './AmbientMotion';
import { CornerFiligree } from './FloralOrnaments';

interface EnvelopeIntroProps {
  onOpened: () => void;
}

/**
 * Initial luxury wax-sealed wedding envelope opening sequence powered by GSAP.
 * Unfolds the top flap in 3D perspective, lifts the letterpress card, then parts
 * twin emerald velvet curtains to reveal the hero celebration.
 */
export function EnvelopeIntro({ onOpened }: EnvelopeIntroProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const envelopeRef = useRef<HTMLDivElement>(null);
  const flapRef = useRef<HTMLDivElement>(null);
  const sealRef = useRef<HTMLButtonElement>(null);
  const letterRef = useRef<HTMLDivElement>(null);
  const curtainLeftRef = useRef<HTMLDivElement>(null);
  const curtainRightRef = useRef<HTMLDivElement>(null);
  const captionRef = useRef<HTMLDivElement>(null);
  const gsapCtxRef = useRef<gsap.Context | null>(null);
  const [opening, setOpening] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  // Revert any active GSAP timeline cleanly on unmount
  useEffect(() => {
    return () => {
      gsapCtxRef.current?.revert();
    };
  }, []);

  // Lock page scrolling softly while envelope is closed
  useEffect(() => {
    if (dismissed) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [dismissed]);

  const finishImmediately = () => {
    if (dismissed) return;
    setDismissed(true);
    onOpened();
  };

  const handleOpen = () => {
    if (opening || dismissed) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      finishImmediately();
      return;
    }

    setOpening(true);
    gsapCtxRef.current?.revert();
    gsapCtxRef.current = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setDismissed(true);
          onOpened();
        },
      });

      // 1. Gently dissolve the golden wax seal and hint text
      tl.to(captionRef.current, {
        opacity: 0,
        y: 12,
        duration: 0.35,
        ease: 'power2.in',
      })
        .to(
          sealRef.current,
          {
            scale: 1.18,
            opacity: 0,
            duration: 0.42,
            ease: 'power2.out',
          },
          '<',
        )
        // 2. Lift the top triangular flap in 3D space
        .to(
          flapRef.current,
          {
            rotateX: 180,
            duration: 0.85,
            ease: 'power3.inOut',
          },
          '-=0.12',
        )
        .set(flapRef.current, { zIndex: 5 })
        // 3. Slide the ivory letterpress invitation upward out of the pocket
        .to(
          letterRef.current,
          {
            y: -118,
            scale: 1.03,
            duration: 0.9,
            ease: 'power3.out',
          },
          '-=0.25',
        )
        // 4. Gently fade the opened envelope into depth
        .to(
          envelopeRef.current,
          {
            opacity: 0,
            scale: 0.94,
            duration: 0.55,
            ease: 'power2.in',
          },
          '+=0.35',
        )
        // 5. Part twin deep-emerald curtains to reveal the hero courtyard
        .to(
          curtainLeftRef.current,
          {
            xPercent: -102,
            duration: 1.05,
            ease: 'power4.inOut',
          },
          '-=0.2',
        )
        .to(
          curtainRightRef.current,
          {
            xPercent: 102,
            duration: 1.05,
            ease: 'power4.inOut',
          },
          '<',
        );
    }, rootRef);
  };

  if (dismissed) return null;

  return (
    <div
      ref={rootRef}
      role="dialog"
      aria-modal="true"
      aria-label="Open wedding invitation envelope"
      className="fixed inset-0 z-[70] flex flex-col items-center justify-center overflow-hidden no-print"
    >
      {/* Twin curtain reveal panels */}
      <div
        ref={curtainLeftRef}
        className="absolute inset-y-0 left-0 w-1/2 bg-[#0B2620] border-r border-[#D6B879]/35"
        aria-hidden="true"
      />
      <div
        ref={curtainRightRef}
        className="absolute inset-y-0 right-0 w-1/2 bg-[#0B2620] border-l border-[#D6B879]/35"
        aria-hidden="true"
      />

      {/* Ambient dust drifting behind envelope */}
      <GoldenDustParticles className="z-10" />

      {/* Center 3D Envelope Assembly */}
      <div
        ref={envelopeRef}
        className="relative z-20 flex flex-col items-center px-6"
        style={{ perspective: '1200px' }}
      >
        <p
          ref={captionRef}
          className="text-[11px] sm:text-xs uppercase tracking-[0.3em] text-[#E5D1A3]/90 mb-8 text-center"
        >
          You Are Warmly Invited
        </p>

        {/* Envelope body */}
        <div
          className="relative w-[min(90vw,440px)] h-[270px] sm:h-[300px] shadow-[0_32px_90px_-12px_rgba(0,0,0,0.68)]"
          style={{ transformStyle: 'preserve-3d' }}
        >
          {/* Inner back wall */}
          <div className="absolute inset-0 bg-[#0D2E26] border border-[#D6B879]/50" />

          {/* Rising ivory letterpress invitation card */}
          <div
            ref={letterRef}
            className="absolute inset-x-4 sm:inset-x-5 top-4 bottom-4 z-10 bg-[#FFF9F0] border border-[#D6B879]/75 flex flex-col items-center justify-center text-center px-6 py-4 shadow-[0_12px_32px_rgba(0,0,0,0.22)]"
          >
            <CornerFiligree position="tl" className="absolute top-2 left-2 w-9 h-9 text-[#D6B879]/80" />
            <CornerFiligree position="tr" className="absolute top-2 right-2 w-9 h-9 text-[#D6B879]/80" />
            <CornerFiligree position="bl" className="absolute bottom-2 left-2 w-9 h-9 text-[#D6B879]/80" />
            <CornerFiligree position="br" className="absolute bottom-2 right-2 w-9 h-9 text-[#D6B879]/80" />
            <p className="text-[10px] uppercase tracking-[0.28em] text-[#A6894B]">
              Wedding Invitation
            </p>
            <p className="font-serif text-3xl sm:text-4xl text-[#123C32] mt-2 leading-tight">
              {WEDDING_CONFIG.couple.brideFirst}{' '}
              <span className="italic text-[#D6B879]">&amp;</span>{' '}
              {WEDDING_CONFIG.couple.groomFirst}
            </p>
            <span className="h-px w-12 bg-[#D6B879]/65 my-3" aria-hidden="true" />
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#24211E]/75 tabular-nums">
              {WEDDING_CONFIG.date.displayDate}
            </p>
          </div>

          {/* Lower front pocket triangles (overlapping the card until it slides up) */}
          <div
            className="absolute inset-0 z-20 pointer-events-none"
            style={{
              background:
                'linear-gradient(150deg, #15463B 0%, #10352C 50%, #0E2F27 100%)',
              clipPath: 'polygon(0 0, 50% 56%, 100% 0, 100% 100%, 0 100%)',
            }}
            aria-hidden="true"
          />
          {/* Subtle gold hairline along lower V fold */}
          <svg
            viewBox="0 0 440 300"
            preserveAspectRatio="none"
            className="absolute inset-0 z-20 w-full h-full pointer-events-none"
            aria-hidden="true"
          >
            <polyline
              points="0,0 220,168 440,0"
              fill="none"
              stroke="#D6B879"
              strokeWidth="1.2"
              strokeOpacity="0.45"
            />
            <polyline
              points="0,300 220,168 440,300"
              fill="none"
              stroke="#D6B879"
              strokeWidth="0.9"
              strokeOpacity="0.3"
            />
          </svg>

          {/* Animated top flap */}
          <div
            ref={flapRef}
            className="absolute inset-x-0 top-0 h-[58%] z-30 origin-top"
            style={{
              transformStyle: 'preserve-3d',
              backfaceVisibility: 'visible',
            }}
            aria-hidden="true"
          >
            <div
              className="w-full h-full"
              style={{
                background: 'linear-gradient(180deg, #174D40 0%, #123C32 100%)',
                clipPath: 'polygon(0 0, 100% 0, 50% 100%)',
                borderTop: '1px solid rgba(214, 184, 121, 0.6)',
              }}
            />
            <svg
              viewBox="0 0 440 174"
              preserveAspectRatio="none"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <polyline
                points="2,1 220,170 438,1"
                fill="none"
                stroke="#D6B879"
                strokeWidth="1.25"
                strokeOpacity="0.65"
              />
            </svg>
          </div>

          {/* Interactive engraved gold wax seal button */}
          <button
            ref={sealRef}
            type="button"
            onClick={handleOpen}
            aria-label="Open wedding invitation"
            className="animate-seal-pulse absolute left-1/2 top-[56%] -translate-x-1/2 -translate-y-1/2 z-40 w-[78px] h-[78px] sm:w-[86px] sm:h-[86px] rounded-full bg-[radial-gradient(circle_at_32%_30%,#E5D1A3_0%,#D6B879_48%,#A6894B_100%)] border-2 border-[#FFF9F0]/60 text-[#123C32] flex flex-col items-center justify-center cursor-pointer transition-transform duration-200 hover:scale-105 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFF9F0]"
          >
            <span className="font-serif text-xl sm:text-2xl tracking-tight leading-none">
              {WEDDING_CONFIG.couple.initials.first}&amp;{WEDDING_CONFIG.couple.initials.second}
            </span>
            <span className="text-[8px] uppercase tracking-[0.2em] mt-0.5 opacity-85">
              Open
            </span>
          </button>
        </div>

        {/* Quiet open / skip affordances */}
        <div className="mt-9 flex items-center gap-6">
          <button
            type="button"
            onClick={handleOpen}
            disabled={opening}
            className="px-7 py-3 border border-[#D6B879]/75 text-[#FFF9F0] text-xs uppercase tracking-[0.24em] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer disabled:opacity-50"
          >
            Open Invitation
          </button>
          <button
            type="button"
            onClick={finishImmediately}
            className="text-[11px] uppercase tracking-[0.2em] text-[#E5D1A3]/70 hover:text-[#FFF9F0] transition-colors cursor-pointer"
          >
            Skip
          </button>
        </div>
      </div>
    </div>
  );
}
