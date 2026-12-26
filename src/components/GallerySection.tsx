import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight, X, Maximize2, Pause, Play } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { FloralDivider } from './FloralOrnaments';
import { LUXURY_EASE, Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { WeddingImage } from './WeddingImage';

export function GallerySection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const [slideIndex, setSlideIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const items = WEDDING_CONFIG.gallery;

  const close = () => setActiveIndex(null);
  const goPrev = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev - 1 + items.length) % items.length));
  const goNext = () =>
    setActiveIndex((prev) => (prev === null ? null : (prev + 1) % items.length));

  // Gentle cinematic slideshow cycling every 5.5s (respects reduced motion)
  useEffect(() => {
    if (!isPlaying || activeIndex !== null) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(() => {
      setSlideIndex((prev) => (prev + 1) % items.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeIndex, items.length]);

  useEffect(() => {
    if (activeIndex === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [activeIndex]);

  const activeItem = activeIndex !== null ? items[activeIndex] : null;
  const currentSlide = items[slideIndex];

  return (
    <section
      id="gallery"
      aria-labelledby="gallery-heading"
      className="bg-[#E9DDCA]/45 text-[#24211E] py-24 lg:py-32 border-y border-[#D6B879]/30"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
            Editorial Lookbook
          </p>
          <h2
            id="gallery-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#123C32] leading-tight"
          >
            Captured Moments
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#24211E]/75 leading-relaxed">
            Glimpses of heritage architecture, candlelit tablescapes, and quiet twilight romance. Select any photograph to view full screen.
          </p>
          <FloralDivider tone="gold" className="mt-8" />
        </Reveal>

        {/* Cinematic Auto-Play Slideshow Showcase */}
        <Reveal className="mb-10 lg:mb-12">
          <div className="relative aspect-[16/9] max-h-[540px] w-full overflow-hidden bg-[#0B2620] border border-[#D6B879]/55 shadow-[0_24px_64px_-24px_rgba(18,60,50,0.28)]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentSlide.id}
                initial={{ opacity: 0, scale: 1.07 }}
                animate={{ opacity: 1, scale: 1.0 }}
                exit={{ opacity: 0, scale: 1.03 }}
                transition={{ duration: 1.15, ease: LUXURY_EASE }}
                className="absolute inset-0 cursor-pointer"
                onClick={() => setActiveIndex(slideIndex)}
              >
                <WeddingImage
                  src={currentSlide.src}
                  alt={currentSlide.alt}
                  fallbackTitle={currentSlide.title}
                  className="w-full h-full object-cover object-center"
                />
                <div
                  className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-[#0B2620]/15 to-transparent"
                  aria-hidden="true"
                />
              </motion.div>
            </AnimatePresence>

            {/* Caption + Controls */}
            <div className="absolute inset-x-0 bottom-0 p-5 sm:p-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4 z-10 pointer-events-none">
              <AnimatePresence mode="wait">
                <motion.div
                  key={currentSlide.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.5, ease: LUXURY_EASE }}
                >
                  <p className="text-[11px] uppercase tracking-[0.26em] text-[#E5D1A3] tabular-nums mb-1">
                    {String(slideIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
                  </p>
                  <p className="font-serif text-2xl sm:text-3xl text-[#FFF9F0]">
                    {currentSlide.title}
                  </p>
                  <p className="text-xs sm:text-sm text-[#E5D1A3]/90 mt-1 max-w-md">
                    {currentSlide.caption}
                  </p>
                </motion.div>
              </AnimatePresence>

              <div className="flex items-center gap-2 pointer-events-auto shrink-0">
                <button
                  type="button"
                  onClick={() =>
                    setSlideIndex((prev) => (prev - 1 + items.length) % items.length)
                  }
                  aria-label="Previous slideshow image"
                  className="w-10 h-10 inline-flex items-center justify-center bg-[#0B2620]/65 border border-[#D6B879]/45 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4 stroke-[1.5]" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsPlaying((prev) => !prev)}
                  aria-label={isPlaying ? 'Pause slideshow' : 'Play slideshow'}
                  className="w-10 h-10 inline-flex items-center justify-center bg-[#0B2620]/65 border border-[#D6B879]/45 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  {isPlaying ? (
                    <Pause className="w-4 h-4 stroke-[1.5]" />
                  ) : (
                    <Play className="w-4 h-4 stroke-[1.5]" />
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setSlideIndex((prev) => (prev + 1) % items.length)}
                  aria-label="Next slideshow image"
                  className="w-10 h-10 inline-flex items-center justify-center bg-[#0B2620]/65 border border-[#D6B879]/45 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4 stroke-[1.5]" />
                </button>
              </div>
            </div>
          </div>
        </Reveal>

        {/* Luxury asymmetric editorial masonry grid with staggered reveal */}
        <StaggerContainer
          stagger={0.09}
          className="grid grid-cols-1 md:grid-cols-12 gap-5 lg:gap-6 items-start"
        >
          {/* Column 1: Tall portrait */}
          <StaggerItem className="md:col-span-5">
            <button
              type="button"
              onClick={() => setActiveIndex(0)}
              className="group relative w-full text-left overflow-hidden bg-[#123C32] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
              aria-label={`View ${items[0].title} full screen`}
            >
              <div className="aspect-[3/4] w-full overflow-hidden">
                <WeddingImage
                  src={items[0].src}
                  alt={items[0].alt}
                  fallbackTitle={items[0].title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-[#0B2620]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                <span className="font-serif text-2xl text-[#FFF9F0]">{items[0].title}</span>
                <span className="text-xs text-[#E5D1A3] mt-1">{items[0].caption}</span>
              </div>
              <span
                className="absolute top-4 right-4 inline-flex items-center justify-center w-9 h-9 bg-[#0B2620]/55 text-[#FFF9F0] opacity-0 group-hover:opacity-100 transition-opacity duration-300"
                aria-hidden="true"
              >
                <Maximize2 className="w-4 h-4 stroke-[1.5]" />
              </span>
            </button>
          </StaggerItem>

          {/* Column 2: Wide dusk courtyard + twin ceremony cards */}
          <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:gap-6">
            <StaggerItem className="sm:col-span-2">
              <button
                type="button"
                onClick={() => setActiveIndex(1)}
                className="group relative w-full text-left overflow-hidden bg-[#123C32] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                aria-label={`View ${items[1].title} full screen`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <WeddingImage
                    src={items[1].src}
                    alt={items[1].alt}
                    fallbackTitle={items[1].title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-[#0B2620]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="font-serif text-2xl text-[#FFF9F0]">{items[1].title}</span>
                  <span className="text-xs text-[#E5D1A3] mt-1">{items[1].caption}</span>
                </div>
              </button>
            </StaggerItem>

            <StaggerItem>
              <button
                type="button"
                onClick={() => setActiveIndex(2)}
                className="group relative w-full text-left overflow-hidden bg-[#123C32] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                aria-label={`View ${items[2].title} full screen`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <WeddingImage
                    src={items[2].src}
                    alt={items[2].alt}
                    fallbackTitle={items[2].title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="font-serif text-xl text-[#FFF9F0]">{items[2].title}</span>
                </div>
              </button>
            </StaggerItem>

            <StaggerItem>
              <button
                type="button"
                onClick={() => setActiveIndex(3)}
                className="group relative w-full text-left overflow-hidden bg-[#123C32] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                aria-label={`View ${items[3].title} full screen`}
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <WeddingImage
                    src={items[3].src}
                    alt={items[3].alt}
                    fallbackTitle={items[3].title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-5">
                  <span className="font-serif text-xl text-[#FFF9F0]">{items[3].title}</span>
                </div>
              </button>
            </StaggerItem>

            <StaggerItem className="sm:col-span-2">
              <button
                type="button"
                onClick={() => setActiveIndex(4)}
                className="group relative w-full text-left overflow-hidden bg-[#123C32] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]"
                aria-label={`View ${items[4].title} full screen`}
              >
                <div className="aspect-[16/9] w-full overflow-hidden">
                  <WeddingImage
                    src={items[4].src}
                    alt={items[4].alt}
                    fallbackTitle={items[4].title}
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/80 via-[#0B2620]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                  <span className="font-serif text-2xl text-[#FFF9F0]">{items[4].title}</span>
                  <span className="text-xs text-[#E5D1A3] mt-1">{items[4].caption}</span>
                </div>
              </button>
            </StaggerItem>
          </div>
        </StaggerContainer>
      </div>

      {/* Full-screen editorial lightbox with AnimatePresence crossfade */}
      <AnimatePresence>
        {activeItem && activeIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3, ease: LUXURY_EASE }}
            className="fixed inset-0 z-50 bg-[#0B2620]/96 backdrop-blur-md text-[#FFF9F0] flex flex-col justify-between p-4 sm:p-8 no-print"
            role="dialog"
            aria-modal="true"
            aria-label={activeItem.title}
            onClick={close}
          >
            <div
              className="flex items-center justify-between max-w-6xl w-full mx-auto pb-4"
              onClick={(e) => e.stopPropagation()}
            >
              <span className="text-xs uppercase tracking-[0.26em] text-[#E5D1A3] tabular-nums">
                {String(activeIndex + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={close}
                aria-label="Close lightbox"
                className="inline-flex items-center justify-center w-11 h-11 border border-[#D6B879]/45 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
              >
                <X className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div
              className="relative flex-1 flex items-center justify-center max-w-6xl w-full mx-auto min-h-0"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous photograph"
                className="absolute left-0 sm:left-2 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#0B2620]/70 border border-[#D6B879]/40 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
              </button>

              <AnimatePresence mode="wait">
                <motion.img
                  key={activeItem.id}
                  src={activeItem.src}
                  alt={activeItem.alt}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.02 }}
                  transition={{ duration: 0.45, ease: LUXURY_EASE }}
                  className="max-h-[72vh] w-auto max-w-[calc(100%-6rem)] object-contain border border-[#D6B879]/30"
                />
              </AnimatePresence>

              <button
                type="button"
                onClick={goNext}
                aria-label="Next photograph"
                className="absolute right-0 sm:right-2 z-10 inline-flex items-center justify-center w-11 h-11 bg-[#0B2620]/70 border border-[#D6B879]/40 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
              >
                <ChevronRight className="w-5 h-5 stroke-[1.5]" />
              </button>
            </div>

            <div
              className="max-w-2xl w-full mx-auto text-center pt-5"
              onClick={(e) => e.stopPropagation()}
            >
              <p className="font-serif text-2xl text-[#FFF9F0]">{activeItem.title}</p>
              <p className="text-sm text-[#E5D1A3]/85 mt-1">{activeItem.caption}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
