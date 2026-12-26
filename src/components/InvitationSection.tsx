import { Download, Printer } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { CornerFiligree, FloralDivider, RoyalMonogram } from './FloralOrnaments';
import { Reveal } from './MotionPrimitives';

function downloadKeepsakeCard() {
  const canvas = document.createElement('canvas');
  canvas.width = 1200;
  canvas.height = 1600;
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  // Ivory linen card background
  ctx.fillStyle = '#FFF9F0';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Outer double champagne gold borders
  ctx.strokeStyle = '#D6B879';
  ctx.lineWidth = 4;
  ctx.strokeRect(56, 56, canvas.width - 112, canvas.height - 112);

  ctx.strokeStyle = 'rgba(214, 184, 121, 0.55)';
  ctx.lineWidth = 1.5;
  ctx.strokeRect(76, 76, canvas.width - 152, canvas.height - 152);

  // Subtle corner diamonds
  const drawDiamond = (cx: number, cy: number, r: number) => {
    ctx.fillStyle = '#D6B879';
    ctx.beginPath();
    ctx.moveTo(cx, cy - r);
    ctx.lineTo(cx + r, cy);
    ctx.lineTo(cx, cy + r);
    ctx.lineTo(cx - r, cy);
    ctx.closePath();
    ctx.fill();
  };
  drawDiamond(76, 76, 8);
  drawDiamond(canvas.width - 76, 76, 8);
  drawDiamond(76, canvas.height - 76, 8);
  drawDiamond(canvas.width - 76, canvas.height - 76, 8);

  ctx.textAlign = 'center';

  // Monogram ring
  ctx.strokeStyle = '#D6B879';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.arc(600, 230, 74, 0, Math.PI * 2);
  ctx.stroke();

  ctx.fillStyle = '#123C32';
  ctx.font = 'italic 52px Georgia, serif';
  ctx.fillText(
    `${WEDDING_CONFIG.couple.initials.first} & ${WEDDING_CONFIG.couple.initials.second}`,
    600,
    248,
  );

  // Kicker
  ctx.fillStyle = '#A6894B';
  ctx.font = '400 18px sans-serif';
  ctx.fillText('WITH THE BLESSINGS OF BOTH FAMILIES', 600, 385);

  // Bride's family
  ctx.fillStyle = '#123C32';
  ctx.font = '400 32px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.families.brideParents, 600, 465);
  ctx.fillStyle = '#57534E';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.families.brideFamilyNote, 600, 504);

  ctx.fillStyle = '#A6894B';
  ctx.font = 'italic 26px Georgia, serif';
  ctx.fillText('and', 600, 560);

  // Groom's family
  ctx.fillStyle = '#123C32';
  ctx.font = '400 32px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.families.groomParents, 600, 616);
  ctx.fillStyle = '#57534E';
  ctx.font = 'italic 24px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.families.groomFamilyNote, 600, 655);

  // Request line
  ctx.fillStyle = '#57534E';
  ctx.font = 'italic 28px Georgia, serif';
  ctx.fillText('cordially request the honor of your presence', 600, 750);
  ctx.fillText('at the wedding celebration of their children', 600, 792);

  // Couple names
  ctx.fillStyle = '#123C32';
  ctx.font = '400 92px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.couple.brideFirst, 600, 925);
  ctx.fillStyle = '#D6B879';
  ctx.font = 'italic 46px Georgia, serif';
  ctx.fillText('&', 600, 985);
  ctx.fillStyle = '#123C32';
  ctx.font = '400 92px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.couple.groomFirst, 600, 1070);

  // Divider line
  ctx.strokeStyle = '#D6B879';
  ctx.lineWidth = 1.5;
  ctx.beginPath();
  ctx.moveTo(430, 1140);
  ctx.lineTo(770, 1140);
  ctx.stroke();

  // Date & venue
  ctx.fillStyle = '#A6894B';
  ctx.font = '500 22px sans-serif';
  ctx.fillText(WEDDING_CONFIG.date.displayDate.toUpperCase(), 600, 1215);

  ctx.fillStyle = '#123C32';
  ctx.font = '400 34px Georgia, serif';
  ctx.fillText(WEDDING_CONFIG.primaryVenue.name, 600, 1278);
  ctx.fillStyle = '#57534E';
  ctx.font = '400 22px sans-serif';
  ctx.fillText(WEDDING_CONFIG.primaryVenue.address, 600, 1322);

  const link = document.createElement('a');
  link.download = 'Sharmi-and-Subrata-Wedding-Invitation.png';
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function InvitationSection() {
  return (
    <section
      id="invitation"
      aria-labelledby="invitation-heading"
      className="bg-[#FFF9F0] text-[#24211E] py-24 lg:py-32"
    >
      <div className="max-w-4xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center mb-12 no-print">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
            Formal Keepsake
          </p>
          <h2
            id="invitation-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#123C32] leading-tight"
          >
            The Wedding Invitation
          </h2>
        </Reveal>

        {/* Letterpress digital invitation card */}
        <Reveal delay={0.12} y={32}>
        <article
          id="printable-invitation"
          className="relative bg-[#FFF9F0] border border-[#D6B879]/70 p-8 sm:p-14 lg:p-16 text-center shadow-[0_24px_64px_-24px_rgba(18,60,50,0.18)]"
        >
          {/* Inner hairline gold border */}
          <div
            className="pointer-events-none absolute inset-3 sm:inset-5 border border-[#D6B879]/40"
            aria-hidden="true"
          />
          <CornerFiligree
            position="tl"
            className="absolute top-3 left-3 sm:top-5 sm:left-5 w-16 h-16 sm:w-20 sm:h-20 text-[#D6B879]"
          />
          <CornerFiligree
            position="tr"
            className="absolute top-3 right-3 sm:top-5 sm:right-5 w-16 h-16 sm:w-20 sm:h-20 text-[#D6B879]"
          />
          <CornerFiligree
            position="bl"
            className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5 w-16 h-16 sm:w-20 sm:h-20 text-[#D6B879]"
          />
          <CornerFiligree
            position="br"
            className="absolute bottom-3 right-3 sm:bottom-5 sm:right-5 w-16 h-16 sm:w-20 sm:h-20 text-[#D6B879]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <RoyalMonogram
              first={WEDDING_CONFIG.couple.initials.first}
              second={WEDDING_CONFIG.couple.initials.second}
              className="w-24 h-24 sm:w-28 sm:h-28 text-[#123C32]"
            />

            <p className="mt-6 text-[11px] sm:text-xs uppercase tracking-[0.28em] text-[#A6894B]">
              With the Blessings of Both Families
            </p>

            <div className="mt-6 space-y-1.5 text-[#123C32]">
              <p className="font-serif text-xl sm:text-2xl">
                {WEDDING_CONFIG.families.brideParents}
              </p>
              <p className="font-serif italic text-base text-[#24211E]/70">
                {WEDDING_CONFIG.families.brideFamilyNote}
              </p>
            </div>

            <p className="my-3 font-serif italic text-lg text-[#A6894B]">and</p>

            <div className="space-y-1.5 text-[#123C32]">
              <p className="font-serif text-xl sm:text-2xl">
                {WEDDING_CONFIG.families.groomParents}
              </p>
              <p className="font-serif italic text-base text-[#24211E]/70">
                {WEDDING_CONFIG.families.groomFamilyNote}
              </p>
            </div>

            <p className="mt-8 font-serif italic text-lg sm:text-xl text-[#24211E]/80 max-w-md leading-relaxed">
              cordially request the honor of your presence at the wedding celebration of their beloved children
            </p>

            <div className="my-8">
              <p className="font-serif font-light text-5xl sm:text-6xl text-[#123C32] leading-tight text-gold-glow-soft print:[text-shadow:none]">
                {WEDDING_CONFIG.couple.brideFull}
              </p>
              <p className="font-serif italic text-2xl sm:text-3xl text-[#D6B879] my-1.5">
                &amp;
              </p>
              <p className="font-serif font-light text-5xl sm:text-6xl text-[#123C32] leading-tight text-gold-glow-soft print:[text-shadow:none]">
                {WEDDING_CONFIG.couple.groomFull}
              </p>
            </div>

            <FloralDivider tone="gold" className="my-5" />

            <p className="text-xs sm:text-sm uppercase tracking-[0.26em] text-[#A6894B] tabular-nums">
              {WEDDING_CONFIG.date.displayDate}
            </p>
            <p className="mt-3 font-serif text-2xl text-[#123C32]">
              {WEDDING_CONFIG.primaryVenue.name}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-[#24211E]/70">
              {WEDDING_CONFIG.primaryVenue.address}
            </p>
          </div>
        </article>
        </Reveal>

        {/* Action buttons: Print / Save PDF & Download Keepsake PNG */}
        <Reveal delay={0.18} className="mt-10 flex flex-wrap items-center justify-center gap-4 no-print">
          <button
            type="button"
            onClick={downloadKeepsakeCard}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.22em] hover:bg-[#0B2620] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Download className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            Download Invitation
          </button>
          <button
            type="button"
            onClick={() => window.print()}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 border border-[#123C32] text-[#123C32] text-xs uppercase tracking-[0.22em] hover:bg-[#123C32] hover:text-[#FFF9F0] transition-colors cursor-pointer whitespace-nowrap"
          >
            <Printer className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
            Print Invitation
          </button>
        </Reveal>
      </div>
    </section>
  );
}
