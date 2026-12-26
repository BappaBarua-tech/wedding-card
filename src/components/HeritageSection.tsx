import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { FloralDivider } from './FloralOrnaments';
import { Reveal } from './MotionPrimitives';
import { WeddingImage } from './WeddingImage';

export function HeritageSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  });
  const plateY = useTransform(scrollYProgress, [0, 1], [18, -18]);
  const plateScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.985, 1.015, 0.99]);

  return (
    <section
      ref={sectionRef}
      id="heritage"
      aria-labelledby="heritage-heading"
      className="bg-[#FFF9F0] text-[#24211E] py-20 lg:py-28 overflow-hidden"
    >
      <div className="max-w-5xl mx-auto px-6 lg:px-10 text-center">
        <Reveal>
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-3">
            A Symbol of Our Heritage
          </p>
          <h2
            id="heritage-heading"
            className="font-serif font-light text-3xl sm:text-4xl lg:text-5xl text-[#123C32] leading-tight"
          >
            Kalurghat Shetu
          </h2>
          <p className="mt-3 text-xs uppercase tracking-[0.22em] text-[#24211E]/65 tabular-nums">
            <span>Karnaphuli River, Chattogram</span>
            <span className="mx-3 text-[#D6B879]" aria-hidden="true">
              ·
            </span>
            <span>Established 1930 · ১৯৩০ সালে নির্মিত</span>
          </p>
        </Reveal>

        {/* Museum-framed archival print with gentle scroll parallax */}
        <figure className="mt-10 sm:mt-12">
          <motion.div
            style={{ y: plateY, scale: plateScale }}
            className="relative bg-[#022A22] border border-[#D6B879]/65 p-2 sm:p-3 shadow-[0_24px_64px_-24px_rgba(18,60,50,0.28)] will-change-transform"
          >
            <WeddingImage
              src={WEDDING_CONFIG.media.kalurghatSketch}
              alt="Archival gold line-art sketch of Kalurghat Shetu, an iconic 1930 heritage bridge over the Karnaphuli river in Chattogram"
              fallbackTitle="Kalurghat Shetu"
              className="w-full h-auto block object-contain"
            />
          </motion.div>
        </figure>

        <FloralDivider tone="gold" className="mt-12" />
      </div>
    </section>
  );
}
