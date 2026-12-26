import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import {
  FallingPetals,
  FlyingButterflies,
  GoldenDustParticles,
} from './AmbientMotion';
import { FloralDivider } from './FloralOrnaments';
import { LUXURY_EASE } from './MotionPrimitives';
import { WeddingImage } from './WeddingImage';

export function HeroSection({ introReady = true }: { introReady?: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const fullName = `${WEDDING_CONFIG.couple.brideFirst} & ${WEDDING_CONFIG.couple.groomFirst}`;
  const [typedCount, setTypedCount] = useState(0);
  const [typingDone, setTypingDone] = useState(false);

  // Smooth Framer Motion scroll-linked parallax on the hero backdrop
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '18%']);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25]);

  // Typing animation for the couple's names once envelope curtain parts
  useEffect(() => {
    if (!introReady) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setTypedCount(fullName.length);
      setTypingDone(true);
      return;
    }

    setTypedCount(0);
    setTypingDone(false);
    let current = 0;
    let intervalId: number | undefined;
    let doneTimerId: number | undefined;

    const startTimer = window.setTimeout(() => {
      intervalId = window.setInterval(() => {
        current += 1;
        setTypedCount(current);
        if (current >= fullName.length) {
          if (intervalId !== undefined) window.clearInterval(intervalId);
          doneTimerId = window.setTimeout(() => setTypingDone(true), 600);
        }
      }, 95);
    }, 180);

    return () => {
      window.clearTimeout(startTimer);
      if (intervalId !== undefined) window.clearInterval(intervalId);
      if (doneTimerId !== undefined) window.clearTimeout(doneTimerId);
    };
  }, [introReady, fullName]);

  const displayedText = fullName.slice(0, typedCount);
  const ampersandIdx = fullName.indexOf('&');

  return (
    <section
      ref={sectionRef}
      id="top"
      aria-label="Wedding hero invitation"
      className="relative min-h-[100svh] w-full flex items-center justify-center overflow-hidden bg-[#0B2620] text-[#FFF9F0]"
    >
      {/* Full-bleed parallax + subtle Ken Burns cinematic zoom background */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 -top-8 -bottom-8 will-change-transform"
      >
        <div className="w-full h-full animate-ken-burns">
          <WeddingImage
            src={WEDDING_CONFIG.media.hero}
            alt="Lantern-lit heritage palace courtyard prepared for the wedding celebration"
            loading="eager"
            fallbackTitle={WEDDING_CONFIG.couple.displayNames}
            className="w-full h-full object-cover object-center"
          />
        </div>
      </motion.div>

      {/* Measured cinematic dark emerald & charcoal scrim for WCAG AA contrast */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-[#0B2620]/70 via-[#0B2620]/42 to-[#0B2620]/84"
        aria-hidden="true"
      />
      <div
        className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(11,38,32,0.16)_0%,rgba(11,38,32,0.68)_100%)]"
        aria-hidden="true"
      />

      {/* Ambient romantic motion layers: golden dust, falling petals, flying butterflies */}
      <GoldenDustParticles className="z-10" />
      <FallingPetals className="z-10" />
      <FlyingButterflies className="z-15" />

      {/* Centered editorial lockup */}
      <motion.div
        style={{ opacity: contentOpacity }}
        className="relative z-20 max-w-4xl mx-auto px-6 py-28 sm:py-32 text-center flex flex-col items-center"
      >
        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 14 }}
          transition={{ duration: 0.9, ease: LUXURY_EASE }}
          className="text-xs sm:text-[13px] tracking-[0.28em] uppercase text-[#E5D1A3] mb-6"
        >
          Wedding Celebration
        </motion.p>

        <h1
          aria-label={fullName}
          className="text-gold-glow font-serif font-light text-[clamp(3rem,8vw,6.75rem)] leading-[1.02] tracking-[0.02em] text-[#FFF9F0] min-h-[1.12em] flex items-center justify-center flex-wrap"
        >
          <span aria-hidden="true">
            {displayedText.split('').map((char, idx) => (
              <span
                key={idx}
                className={
                  idx === ampersandIdx ? 'italic text-[#D6B879] font-light' : ''
                }
              >
                {char}
              </span>
            ))}
          </span>
          {!typingDone && introReady && (
            <span
              aria-hidden="true"
              className="animate-typing-cursor inline-block w-[2px] h-[0.82em] bg-[#D6B879] ml-1.5 align-middle"
            />
          )}
        </h1>

        <motion.div
          initial={{ opacity: 0, scaleX: 0.7 }}
          animate={introReady ? { opacity: 1, scaleX: 1 } : { opacity: 0, scaleX: 0.7 }}
          transition={{ duration: 1.0, delay: 0.35, ease: LUXURY_EASE }}
          className="my-7"
        >
          <FloralDivider tone="gold" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.95, delay: 0.5, ease: LUXURY_EASE }}
          className="font-serif italic text-xl sm:text-2xl lg:text-[26px] font-light leading-relaxed text-[#FFF9F0]/95 max-w-2xl"
        >
          &ldquo;{WEDDING_CONFIG.couple.tagline}&rdquo;
        </motion.p>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
          transition={{ duration: 0.9, delay: 0.65, ease: LUXURY_EASE }}
          className="mt-6 text-xs sm:text-sm tracking-[0.24em] uppercase text-[#E5D1A3]/90 tabular-nums"
        >
          <span>{WEDDING_CONFIG.date.displayDate}</span>
          <span className="mx-3 text-[#D6B879]/65" aria-hidden="true">
            ·
          </span>
          <span>{WEDDING_CONFIG.date.locationShort}</span>
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={introReady ? { opacity: 1, y: 0 } : { opacity: 0, y: 18 }}
          transition={{ duration: 0.9, delay: 0.82, ease: LUXURY_EASE }}
          className="mt-11"
        >
          <a
            href="#couple"
            className="inline-flex items-center justify-center px-9 py-4 border border-[#D6B879] bg-[#123C32]/55 backdrop-blur-sm text-[#FFF9F0] text-xs uppercase tracking-[0.24em] hover:bg-[#D6B879] hover:text-[#123C32] transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E5D1A3]"
          >
            Meet the Couple
          </a>
        </motion.div>
      </motion.div>

      {/* Quiet scroll cue */}
      <a
        href="#couple"
        aria-label="Scroll to bride and groom"
        className="absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-[#E5D1A3]/75 hover:text-[#FFF9F0] transition-colors animate-shimmer-line"
      >
        <span className="h-7 w-px bg-[#D6B879]/55" aria-hidden="true" />
        <ChevronDown className="w-4 h-4 stroke-[1.4]" />
      </a>
    </section>
  );
}
