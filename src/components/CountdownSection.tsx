import { useEffect, useState } from 'react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { GoldenDustParticles } from './AmbientMotion';
import { FloralDivider } from './FloralOrnaments';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isPast: boolean;
}

function computeTimeLeft(targetIso: string): TimeLeft {
  const targetMs = new Date(targetIso).getTime();
  const diff = targetMs - Date.now();
  if (diff <= 0 || Number.isNaN(diff)) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isPast: false };
}

export function CountdownSection() {
  const [timeLeft, setTimeLeft] = useState<TimeLeft>(() =>
    computeTimeLeft(WEDDING_CONFIG.date.targetIso),
  );

  useEffect(() => {
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(WEDDING_CONFIG.date.targetIso));
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);

  const units = [
    { label: 'Days', value: String(timeLeft.days).padStart(2, '0') },
    { label: 'Hours', value: String(timeLeft.hours).padStart(2, '0') },
    { label: 'Minutes', value: String(timeLeft.minutes).padStart(2, '0') },
    { label: 'Seconds', value: String(timeLeft.seconds).padStart(2, '0') },
  ];

  return (
    <section
      id="countdown"
      aria-labelledby="countdown-heading"
      className="relative bg-[#123C32] text-[#FFF9F0] py-24 lg:py-28 overflow-hidden"
    >
      {/* Ambient golden dust drifting softly in deep emerald */}
      <GoldenDustParticles className="opacity-70" />

      <div
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(214,184,121,0.12)_0%,transparent_65%)]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[#D6B879]/35"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[#D6B879]/35"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-[#E5D1A3] mb-4">
            Counting the Moments
          </p>
          <h2
            id="countdown-heading"
            className="text-gold-glow-soft font-serif font-light text-4xl sm:text-5xl text-[#FFF9F0] leading-tight"
          >
            {timeLeft.isPast ? 'Our Celebration Has Begun' : 'Until We Say Forever'}
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.24em] text-[#E5D1A3]/80 tabular-nums">
            {WEDDING_CONFIG.date.displayDate} · {WEDDING_CONFIG.date.locationShort}
          </p>
          <FloralDivider tone="gold" className="my-10" />
        </Reveal>

        <StaggerContainer
          stagger={0.09}
          className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 max-w-4xl mx-auto"
        >
          {units.map((unit) => (
            <StaggerItem key={unit.label}>
              <div className="relative border border-[#D6B879]/45 bg-[#FFF9F0]/[0.06] backdrop-blur-md px-5 py-8 sm:py-10 flex flex-col items-center justify-center transition-all duration-300 hover:border-[#D6B879]/85 hover:bg-[#FFF9F0]/[0.1] hover:-translate-y-0.5">
                <span className="text-gold-glow-soft font-serif font-light text-5xl sm:text-6xl lg:text-7xl text-[#FFF9F0] tabular-nums leading-none">
                  {unit.value}
                </span>
                <span className="mt-4 h-px w-8 bg-[#D6B879]/55" aria-hidden="true" />
                <span className="mt-3 text-[11px] uppercase tracking-[0.26em] text-[#E5D1A3]">
                  {unit.label}
                </span>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
