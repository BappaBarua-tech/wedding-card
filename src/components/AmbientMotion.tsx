import { CSSProperties } from 'react';

const FALLING_PETALS = [
  { left: '4%', size: 8, duration: '21s', delay: '-2s', drift: '54px', spin: '260deg', tone: 'ivory' },
  { left: '12%', size: 7, duration: '24s', delay: '-11s', drift: '-42px', spin: '220deg', tone: 'champagne' },
  { left: '21%', size: 9, duration: '19s', delay: '-6s', drift: '48px', spin: '310deg', tone: 'ivory' },
  { left: '31%', size: 6.5, duration: '22s', delay: '-15s', drift: '-36px', spin: '240deg', tone: 'champagne' },
  { left: '43%', size: 8, duration: '26s', delay: '-4s', drift: '60px', spin: '290deg', tone: 'ivory' },
  { left: '54%', size: 7.5, duration: '20s', delay: '-13s', drift: '-52px', spin: '275deg', tone: 'champagne' },
  { left: '66%', size: 8.5, duration: '23s', delay: '-8s', drift: '44px', spin: '250deg', tone: 'ivory' },
  { left: '75%', size: 7, duration: '25s', delay: '-17s', drift: '-38px', spin: '305deg', tone: 'champagne' },
  { left: '84%', size: 8, duration: '18s', delay: '-5s', drift: '34px', spin: '235deg', tone: 'ivory' },
  { left: '93%', size: 6.5, duration: '22s', delay: '-10s', drift: '-46px', spin: '265deg', tone: 'champagne' },
];

/**
 * Soft swaying rose & jasmine petals falling gracefully across the viewport.
 */
export function FallingPetals({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {FALLING_PETALS.map((petal, index) => {
        const style: CSSProperties = {
          left: petal.left,
          top: '-24px',
          width: petal.size,
          height: petal.size * 1.45,
          ['--duration' as string]: petal.duration,
          ['--delay' as string]: petal.delay,
          ['--drift' as string]: petal.drift,
          ['--spin' as string]: petal.spin,
        };
        const isIvory = petal.tone === 'ivory';
        return (
          <span
            key={index}
            style={style}
            className="animate-float-petal absolute block opacity-0"
          >
            <svg viewBox="0 0 18 26" fill="none" className="w-full h-full">
              <path
                d="M9 1C14.5 5.2 17 11.4 13.4 19.2C11.4 23.2 9.9 24.4 9 25C8.1 24.4 6.6 23.2 4.6 19.2C1 11.4 3.5 5.2 9 1Z"
                fill={isIvory ? '#FFF9F0' : '#E5D1A3'}
                fillOpacity={isIvory ? '0.68' : '0.58'}
                stroke="#D6B879"
                strokeWidth="0.6"
                strokeOpacity="0.45"
              />
              <path
                d="M9 5V21"
                stroke="#D6B879"
                strokeWidth="0.45"
                strokeOpacity="0.35"
              />
            </svg>
          </span>
        );
      })}
    </div>
  );
}

const GOLDEN_DUST = [
  { left: '8%', top: '76%', size: 3, duration: '8.5s', delay: '-1s', drift: '20px', opacity: 0.72 },
  { left: '16%', top: '52%', size: 2.5, duration: '10.5s', delay: '-4s', drift: '-14px', opacity: 0.55 },
  { left: '24%', top: '82%', size: 3.5, duration: '9.2s', delay: '-6s', drift: '18px', opacity: 0.65 },
  { left: '34%', top: '64%', size: 2, duration: '11s', delay: '-2s', drift: '-22px', opacity: 0.6 },
  { left: '46%', top: '78%', size: 3, duration: '9.8s', delay: '-7s', drift: '16px', opacity: 0.74 },
  { left: '58%', top: '68%', size: 2.5, duration: '8.8s', delay: '-3s', drift: '-18px', opacity: 0.58 },
  { left: '67%', top: '84%', size: 3.5, duration: '10.2s', delay: '-5s', drift: '22px', opacity: 0.68 },
  { left: '76%', top: '58%', size: 2, duration: '11.4s', delay: '-8s', drift: '-15px', opacity: 0.54 },
  { left: '85%', top: '74%', size: 3, duration: '9.4s', delay: '-1.5s', drift: '14px', opacity: 0.7 },
  { left: '92%', top: '62%', size: 2.5, duration: '10.6s', delay: '-6.5s', drift: '-20px', opacity: 0.6 },
  { left: '38%', top: '34%', size: 2, duration: '12s', delay: '-4.5s', drift: '12px', opacity: 0.45 },
  { left: '62%', top: '38%', size: 2.5, duration: '11.2s', delay: '-9s', drift: '-12px', opacity: 0.48 },
];

/**
 * Subtle warm champagne-gold stardust particles drifting upward in dark sections.
 */
export function GoldenDustParticles({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {GOLDEN_DUST.map((mote, index) => {
        const style: CSSProperties = {
          left: mote.left,
          top: mote.top,
          width: mote.size,
          height: mote.size,
          ['--dust-duration' as string]: mote.duration,
          ['--dust-delay' as string]: mote.delay,
          ['--dust-drift' as string]: mote.drift,
          ['--dust-opacity' as string]: mote.opacity,
        };
        return (
          <span
            key={index}
            style={style}
            className="animate-float-dust absolute block rounded-full bg-[#E5D1A3] shadow-[0_0_10px_rgba(229,209,163,0.75)] opacity-0"
          />
        );
      })}
    </div>
  );
}

const BUTTERFLIES = [
  {
    className: 'animate-butterfly-a',
    size: 30,
    duration: '26s',
    delay: '-3s',
    flapSpeed: '0.32s',
    primary: '#E5D1A3',
    secondary: '#FFF9F0',
  },
  {
    className: 'animate-butterfly-b',
    size: 26,
    duration: '30s',
    delay: '-13s',
    flapSpeed: '0.38s',
    primary: '#D6B879',
    secondary: '#FFF9F0',
  },
  {
    className: 'animate-butterfly-c',
    size: 22,
    duration: '33s',
    delay: '-21s',
    flapSpeed: '0.29s',
    primary: '#FFF9F0',
    secondary: '#D6B879',
  },
];

/**
 * Delicate gold-and-ivory illustrated butterflies gliding gracefully across the hero.
 */
export function FlyingButterflies({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {BUTTERFLIES.map((bf, idx) => {
        const flightStyle: CSSProperties = {
          width: bf.size,
          height: bf.size,
          ['--flight-duration' as string]: bf.duration,
          ['--flight-delay' as string]: bf.delay,
          ['--flap-speed' as string]: bf.flapSpeed,
        };
        return (
          <div key={idx} style={flightStyle} className={`absolute top-0 left-0 opacity-0 ${bf.className}`}>
            <svg viewBox="0 0 48 40" fill="none" className="w-full h-full drop-shadow-[0_0_8px_rgba(214,184,121,0.45)]">
              {/* Left wings */}
              <g className="animate-wing-left">
                <path
                  d="M24 20C18 8 6 4 3 12C0.5 18.5 10 23 24 20Z"
                  fill={bf.primary}
                  fillOpacity="0.62"
                  stroke={bf.secondary}
                  strokeWidth="0.7"
                  strokeOpacity="0.85"
                />
                <path
                  d="M24 20C17 22 8 28 11 34C13.5 38 21 31 24 20Z"
                  fill={bf.secondary}
                  fillOpacity="0.52"
                  stroke={bf.primary}
                  strokeWidth="0.6"
                />
              </g>
              {/* Right wings */}
              <g className="animate-wing-right">
                <path
                  d="M24 20C30 8 42 4 45 12C47.5 18.5 38 23 24 20Z"
                  fill={bf.primary}
                  fillOpacity="0.62"
                  stroke={bf.secondary}
                  strokeWidth="0.7"
                  strokeOpacity="0.85"
                />
                <path
                  d="M24 20C31 22 40 28 37 34C34.5 38 27 31 24 20Z"
                  fill={bf.secondary}
                  fillOpacity="0.52"
                  stroke={bf.primary}
                  strokeWidth="0.6"
                />
              </g>
              {/* Slender body */}
              <ellipse cx="24" cy="21" rx="1.15" ry="6.5" fill="#FFF9F0" fillOpacity="0.92" />
            </svg>
          </div>
        );
      })}
    </div>
  );
}
