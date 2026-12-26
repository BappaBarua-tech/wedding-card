import { CSSProperties } from 'react';

/**
 * Delicate royal botanical corner ornament for luxury invitation & editorial frames.
 */
export function CornerFiligree({
  className = '',
  position,
}: {
  className?: string;
  position: 'tl' | 'tr' | 'bl' | 'br';
}) {
  const rotation =
    position === 'tl'
      ? ''
      : position === 'tr'
        ? 'scale-x-[-1]'
        : position === 'bl'
          ? 'scale-y-[-1]'
          : 'scale-[-1]';

  return (
    <svg
      viewBox="0 0 88 88"
      fill="none"
      aria-hidden="true"
      className={`pointer-events-none select-none ${rotation} ${className}`}
    >
      <path
        d="M2 86V14C2 7.37258 7.37258 2 14 2H86"
        stroke="currentColor"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M10 86V18C10 13.5817 13.5817 10 18 10H86"
        stroke="currentColor"
        strokeWidth="0.6"
        strokeOpacity="0.4"
      />
      {/* Subtle botanical leaf & blossom */}
      <path
        d="M18 18C26 16 33 21 36 28C29 29 22 25 18 18Z"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />
      <path
        d="M18 18C16 26 21 33 28 36C29 29 25 22 18 18Z"
        stroke="currentColor"
        strokeWidth="0.85"
        strokeOpacity="0.7"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" fillOpacity="0.75" />
      <path
        d="M42 10C48 7 54 9 58 14C52 15 46 14 42 10Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
      <path
        d="M10 42C7 48 9 54 14 58C15 52 14 46 10 42Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.55"
      />
    </svg>
  );
}

/**
 * Centered editorial hairline divider with minimal botanical diamond blossom.
 */
export function FloralDivider({
  className = '',
  tone = 'gold',
}: {
  className?: string;
  tone?: 'gold' | 'emerald' | 'ivory';
}) {
  const colorClass =
    tone === 'ivory'
      ? 'text-[#FFF9F0]/75'
      : tone === 'emerald'
        ? 'text-[#123C32]/55'
        : 'text-[#D6B879]';

  return (
    <div
      className={`flex items-center justify-center gap-4 ${colorClass} ${className}`}
      aria-hidden="true"
    >
      <span className="h-px w-12 sm:w-20 bg-current opacity-45" />
      <svg viewBox="0 0 64 20" fill="none" className="w-14 h-5 shrink-0">
        <path
          d="M32 2C35 6 39 8 44 10C39 12 35 14 32 18C29 14 25 12 20 10C25 8 29 6 32 2Z"
          stroke="currentColor"
          strokeWidth="0.9"
        />
        <circle cx="32" cy="10" r="1.8" fill="currentColor" />
        <path d="M2 10H16M48 10H62" stroke="currentColor" strokeWidth="0.8" strokeOpacity="0.65" />
        <path
          d="M13 7C16 7 18 8.5 19 10C18 11.5 16 13 13 13"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />
        <path
          d="M51 7C48 7 46 8.5 45 10C46 11.5 48 13 51 13"
          stroke="currentColor"
          strokeWidth="0.75"
          strokeOpacity="0.65"
        />
      </svg>
      <span className="h-px w-12 sm:w-20 bg-current opacity-45" />
    </div>
  );
}

/**
 * Heirloom luxury monogram crest for the couple (default A & A).
 */
export function RoyalMonogram({
  first = 'A',
  second = 'A',
  className = 'w-28 h-28',
}: {
  first?: string;
  second?: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 140 140"
      fill="none"
      role="img"
      aria-label={`${first} and ${second} monogram`}
      className={className}
    >
      {/* Outer botanical laurel ring */}
      <circle cx="70" cy="70" r="64" stroke="currentColor" strokeWidth="0.85" strokeOpacity="0.45" />
      <circle cx="70" cy="70" r="57" stroke="currentColor" strokeWidth="0.6" strokeOpacity="0.3" />
      {/* Subtle diamond cardinal accents */}
      <path d="M70 3L73 7L70 11L67 7L70 3Z" fill="currentColor" fillOpacity="0.8" />
      <path d="M70 129L73 133L70 137L67 133L70 129Z" fill="currentColor" fillOpacity="0.8" />
      <path d="M3 70L7 67L11 70L7 73L3 70Z" fill="currentColor" fillOpacity="0.65" />
      <path d="M129 70L133 67L137 70L133 73L129 70Z" fill="currentColor" fillOpacity="0.65" />
      {/* Diagonal botanical sprigs */}
      <path
        d="M26 30C34 28 40 32 42 38M114 30C106 28 100 32 98 38M26 110C34 112 40 108 42 102M114 110C106 112 100 108 98 102"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeOpacity="0.45"
      />
      {/* Interlocking serif initials */}
      <text
        x="48"
        y="79"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Cormorant Garamond, Playfair Display, Georgia, serif"
        fontSize="44"
        fontWeight="400"
      >
        {first}
      </text>
      <text
        x="70"
        y="74"
        textAnchor="middle"
        fill="currentColor"
        fillOpacity="0.72"
        fontFamily="Cormorant Garamond, Playfair Display, Georgia, serif"
        fontSize="20"
        fontStyle="italic"
      >
        &amp;
      </text>
      <text
        x="92"
        y="79"
        textAnchor="middle"
        fill="currentColor"
        fontFamily="Cormorant Garamond, Playfair Display, Georgia, serif"
        fontSize="44"
        fontWeight="400"
      >
        {second}
      </text>
      {/* Graceful horizontal underline */}
      <path d="M44 96H96" stroke="currentColor" strokeWidth="0.7" strokeOpacity="0.45" />
    </svg>
  );
}

/**
 * Animated golden floral dust & delicate drifting petal particles for the hero canvas.
 * Pure compositor-only transform/opacity CSS animation respecting prefers-reduced-motion.
 */
const PETALS = [
  { left: '6%', size: 7, duration: '21s', delay: '-2s', drift: '48px', spin: '220deg', isLeaf: true },
  { left: '14%', size: 4, duration: '17s', delay: '-9s', drift: '-34px', spin: '180deg', isLeaf: false },
  { left: '23%', size: 6, duration: '23s', delay: '-5s', drift: '62px', spin: '280deg', isLeaf: true },
  { left: '32%', size: 3.5, duration: '15s', delay: '-11s', drift: '-22px', spin: '160deg', isLeaf: false },
  { left: '41%', size: 5, duration: '19s', delay: '-4s', drift: '35px', spin: '200deg', isLeaf: false },
  { left: '53%', size: 7.5, duration: '24s', delay: '-14s', drift: '-55px', spin: '310deg', isLeaf: true },
  { left: '62%', size: 4, duration: '18s', delay: '-7s', drift: '44px', spin: '190deg', isLeaf: false },
  { left: '71%', size: 6.5, duration: '22s', delay: '-16s', drift: '-40px', spin: '260deg', isLeaf: true },
  { left: '79%', size: 4, duration: '16s', delay: '-3s', drift: '28px', spin: '170deg', isLeaf: false },
  { left: '88%', size: 6, duration: '20s', delay: '-12s', drift: '-46px', spin: '240deg', isLeaf: true },
  { left: '94%', size: 3.5, duration: '19s', delay: '-6s', drift: '-24px', spin: '150deg', isLeaf: false },
  { left: '48%', size: 4.5, duration: '25s', delay: '-19s', drift: '52px', spin: '210deg', isLeaf: false },
];

export function GoldenFloralParticles() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden z-10"
      aria-hidden="true"
    >
      {PETALS.map((petal, index) => {
        const style: CSSProperties = {
          left: petal.left,
          top: '-24px',
          width: petal.size,
          height: petal.isLeaf ? petal.size * 1.9 : petal.size,
          ['--duration' as string]: petal.duration,
          ['--delay' as string]: petal.delay,
          ['--drift' as string]: petal.drift,
          ['--spin' as string]: petal.spin,
        };
        return (
          <span
            key={index}
            style={style}
            className="animate-float-petal absolute block opacity-0"
          >
            {petal.isLeaf ? (
              <svg viewBox="0 0 12 22" fill="none" className="w-full h-full">
                <path
                  d="M6 1C10 5 11 11 6 21C1 11 2 5 6 1Z"
                  fill="#D6B879"
                  fillOpacity="0.42"
                  stroke="#E5D1A3"
                  strokeWidth="0.6"
                  strokeOpacity="0.55"
                />
              </svg>
            ) : (
              <span className="block w-full h-full rounded-full bg-[#E5D1A3]/65 shadow-[0_0_8px_rgba(214,184,121,0.45)]" />
            )}
          </span>
        );
      })}
    </div>
  );
}

/**
 * Bespoke heirloom botanical conservatory illustration for the First Meeting Place section.
 * Replaces mismatched photographic faces with an art-directed editorial print aesthetic.
 */
export function ConservatoryArchIllustration() {
  return (
    <div className="relative h-full min-h-[420px] w-full bg-[#123C32] text-[#D6B879] overflow-hidden flex flex-col items-center justify-between p-8 sm:p-12 border border-[#D6B879]/35">
      <CornerFiligree position="tl" className="absolute top-4 left-4 w-16 h-16" />
      <CornerFiligree position="tr" className="absolute top-4 right-4 w-16 h-16" />
      <CornerFiligree position="bl" className="absolute bottom-4 left-4 w-16 h-16" />
      <CornerFiligree position="br" className="absolute bottom-4 right-4 w-16 h-16" />

      <p className="relative z-10 text-[11px] uppercase tracking-[0.28em] text-[#E5D1A3]/80">
        Archival Sketch · Park Street
      </p>

      {/* Delicate architectural conservatory arch line-art */}
      <svg
        viewBox="0 0 320 340"
        fill="none"
        className="relative z-10 w-full max-w-[300px] h-auto my-4"
        aria-label="Architectural illustration of The Verandah Conservatory archway"
      >
        {/* Outer glasshouse arch */}
        <path
          d="M42 308V148C42 82.8304 94.8304 30 160 30C225.17 30 278 82.8304 278 148V308"
          stroke="#D6B879"
          strokeWidth="1.2"
          strokeOpacity="0.85"
        />
        <path
          d="M58 308V150C58 93.6669 103.667 48 160 48C216.333 48 262 93.6669 262 150V308"
          stroke="#E5D1A3"
          strokeWidth="0.7"
          strokeOpacity="0.55"
        />
        {/* Sunburst conservatory glass mullions */}
        <path d="M160 48V150" stroke="#D6B879" strokeWidth="0.6" strokeOpacity="0.45" />
        <path d="M108 62L160 150" stroke="#D6B879" strokeWidth="0.6" strokeOpacity="0.45" />
        <path d="M212 62L160 150" stroke="#D6B879" strokeWidth="0.6" strokeOpacity="0.45" />
        <path d="M72 102L160 150" stroke="#D6B879" strokeWidth="0.6" strokeOpacity="0.45" />
        <path d="M248 102L160 150" stroke="#D6B879" strokeWidth="0.6" strokeOpacity="0.45" />
        <path d="M58 150H262" stroke="#D6B879" strokeWidth="0.75" strokeOpacity="0.55" />
        {/* Window grid */}
        <path d="M108 150V308M212 150V308M58 205H262M58 260H262" stroke="#D6B879" strokeWidth="0.5" strokeOpacity="0.3" />
        {/* Hanging brass lantern */}
        <path d="M160 150V178" stroke="#E5D1A3" strokeWidth="0.8" />
        <path
          d="M152 184C152 179.582 155.582 176 160 176C164.418 176 168 179.582 168 184V198C168 202.418 164.418 206 160 206C155.582 206 152 202.418 152 198V184Z"
          stroke="#E5D1A3"
          strokeWidth="1"
          fill="#D6B879"
          fillOpacity="0.16"
        />
        <circle cx="160" cy="191" r="2.5" fill="#FFF9F0" fillOpacity="0.9" />
        {/* Subtle radial glow around lantern */}
        <circle cx="160" cy="191" r="18" fill="#D6B879" fillOpacity="0.08" />
        {/* Bistro table silhouette */}
        <ellipse cx="160" cy="274" rx="46" ry="7" stroke="#E5D1A3" strokeWidth="1" fill="#123C32" />
        <path d="M160 281V308M138 308H182" stroke="#E5D1A3" strokeWidth="1" />
        {/* Two delicate porcelain teacups & taper candle */}
        <path d="M134 271V263H144V271" stroke="#FFF9F0" strokeWidth="0.9" />
        <path d="M144 265H147C147 268 146 270 144 270" stroke="#FFF9F0" strokeWidth="0.8" />
        <path d="M176 271V263H186V271" stroke="#FFF9F0" strokeWidth="0.9" />
        <path d="M186 265H189C189 268 188 270 186 270" stroke="#FFF9F0" strokeWidth="0.8" />
        <path d="M160 271V254" stroke="#E5D1A3" strokeWidth="1.2" />
        <path
          d="M160 246C162 249 162 252 160 253.5C158 252 158 249 160 246Z"
          fill="#FFF9F0"
          fillOpacity="0.95"
        />
        {/* Two chairs in profile */}
        <path
          d="M96 308V252C96 244 102 240 108 240M96 280H118V308"
          stroke="#D6B879"
          strokeWidth="0.95"
          strokeOpacity="0.8"
        />
        <path
          d="M224 308V252C224 244 218 240 212 240M224 280H202V308"
          stroke="#D6B879"
          strokeWidth="0.95"
          strokeOpacity="0.8"
        />
        {/* Botanical jasmine vines curling along both arch sides */}
        <path
          d="M42 225C28 212 26 196 38 184C28 168 34 148 48 138"
          stroke="#E5D1A3"
          strokeWidth="0.85"
          strokeOpacity="0.7"
        />
        <circle cx="32" cy="202" r="3" fill="#FFF9F0" fillOpacity="0.55" />
        <circle cx="38" cy="176" r="2.2" fill="#D6B879" fillOpacity="0.75" />
        <circle cx="44" cy="150" r="2.8" fill="#FFF9F0" fillOpacity="0.5" />
        <path
          d="M278 225C292 212 294 196 282 184C292 168 286 148 272 138"
          stroke="#E5D1A3"
          strokeWidth="0.85"
          strokeOpacity="0.7"
        />
        <circle cx="288" cy="202" r="3" fill="#FFF9F0" fillOpacity="0.55" />
        <circle cx="282" cy="176" r="2.2" fill="#D6B879" fillOpacity="0.75" />
        <circle cx="276" cy="150" r="2.8" fill="#FFF9F0" fillOpacity="0.5" />
        {/* Baseline */}
        <path d="M24 308H296" stroke="#D6B879" strokeWidth="1" strokeOpacity="0.7" />
      </svg>

      <div className="relative z-10 text-center">
        <p className="font-serif text-xl italic text-[#FFF9F0]">Table Twelve, South Verandah</p>
        <p className="text-[11px] tracking-[0.22em] text-[#E5D1A3]/75 mt-1 tabular-nums">
          22.5519° N · 88.3526° E
        </p>
      </div>
    </div>
  );
}
