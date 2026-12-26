import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  MapPin,
  X,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { CornerFiligree, FloralDivider } from './FloralOrnaments';
import { LUXURY_EASE } from './MotionPrimitives';
import { WeddingImage } from './WeddingImage';

export function EngagementHighlightsModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const [activePhotoIndex, setActivePhotoIndex] = useState<number | null>(null);
  const recap = WEDDING_CONFIG.engagementRecap;
  const photos = recap.photos;

  // Pause Lenis smooth scrolling and lock body scroll while modal is open
  useEffect(() => {
    if (!open) {
      setActivePhotoIndex(null);
      return;
    }

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.dispatchEvent(new CustomEvent('wedding:modal-state', { detail: { open: true } }));

    return () => {
      document.body.style.overflow = prevOverflow;
      window.dispatchEvent(new CustomEvent('wedding:modal-state', { detail: { open: false } }));
    };
  }, [open]);

  // Keyboard navigation for lightbox and modal close
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (activePhotoIndex !== null) {
          setActivePhotoIndex(null);
        } else {
          onClose();
        }
      } else if (activePhotoIndex !== null && e.key === 'ArrowRight') {
        setActivePhotoIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
      } else if (activePhotoIndex !== null && e.key === 'ArrowLeft') {
        setActivePhotoIndex((prev) =>
          prev === null ? null : (prev - 1 + photos.length) % photos.length,
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose, activePhotoIndex, photos.length]);

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    recap.mapsQuery,
  )}`;

  const activePhoto = activePhotoIndex !== null ? photos[activePhotoIndex] : null;

  const showPrev = () => {
    setActivePhotoIndex((prev) =>
      prev === null ? null : (prev - 1 + photos.length) % photos.length,
    );
  };

  const showNext = () => {
    setActivePhotoIndex((prev) => (prev === null ? null : (prev + 1) % photos.length));
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          key="engagement-backdrop"
          data-lenis-prevent
          data-lenis-prevent-wheel
          data-lenis-prevent-touch
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.35, ease: LUXURY_EASE }}
          className="fixed inset-0 z-50 bg-[#0B2620]/88 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 lg:p-10 no-print"
          role="dialog"
          aria-modal="true"
          aria-labelledby="engagement-detail-heading"
          onClick={onClose}
        >
          <motion.section
            data-lenis-prevent
            data-lenis-prevent-wheel
            data-lenis-prevent-touch
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.45, ease: LUXURY_EASE }}
            className="relative w-full max-w-5xl max-h-[90svh] flex flex-col bg-[#FFF9F0] text-[#24211E] border border-[#D6B879]/65 shadow-[0_32px_80px_-24px_rgba(0,0,0,0.55)] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Fixed top emerald banner */}
            <div className="relative shrink-0 bg-[#123C32] text-[#FFF9F0] px-6 sm:px-10 py-6 sm:py-8 border-b border-[#D6B879]/40">
              <CornerFiligree
                position="tl"
                className="absolute top-3 left-3 w-12 h-12 text-[#D6B879]/60"
              />
              <CornerFiligree
                position="bl"
                className="absolute bottom-3 left-3 w-12 h-12 text-[#D6B879]/60"
              />

              <div className="flex items-start justify-between gap-6 relative z-10">
                <div>
                  <div className="flex items-center gap-2 text-xs uppercase tracking-[0.26em] text-[#E5D1A3] mb-2">
                    <CheckCircle2 className="w-4 h-4 stroke-[1.6]" aria-hidden="true" />
                    <span>{recap.kicker}</span>
                  </div>
                  <h2
                    id="engagement-detail-heading"
                    className="font-serif font-light text-3xl sm:text-5xl text-[#FFF9F0] leading-tight"
                  >
                    {recap.title}
                  </h2>
                  <p className="mt-2 text-xs sm:text-sm text-[#FFF9F0]/85 tabular-nums">
                    {recap.dateLabel} · {recap.timeLabel}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close engagement ceremony section"
                  className="inline-flex items-center justify-center w-11 h-11 border border-[#D6B879]/45 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>
              </div>
            </div>

            {/* Independently scrollable modal body */}
            <div
              data-lenis-prevent
              data-lenis-prevent-wheel
              data-lenis-prevent-touch
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-6 sm:p-10 lg:p-12 space-y-10"
            >
              {/* Event facts summary */}
              <dl className="grid grid-cols-1 sm:grid-cols-3 gap-6 pb-8 border-b border-[#D6B879]/35 text-sm">
                <div className="flex items-start gap-3">
                  <Calendar
                    className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">Date</dt>
                    <dd className="mt-1 text-[#123C32] font-medium tabular-nums">
                      {recap.dateLabel}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <Clock
                    className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">Time</dt>
                    <dd className="mt-1 text-[#123C32] font-medium tabular-nums">
                      {recap.timeLabel}
                    </dd>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin
                    className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.6]"
                    aria-hidden="true"
                  />
                  <div>
                    <dt className="text-[11px] uppercase tracking-[0.2em] text-[#A6894B]">Venue</dt>
                    <dd className="mt-1 text-[#123C32] font-medium">{recap.venue}</dd>
                    <dd className="text-xs text-[#24211E]/70">{recap.address}</dd>
                  </div>
                </div>
              </dl>

              {/* Gratitude note */}
              <blockquote className="font-serif italic text-xl sm:text-2xl text-[#123C32] leading-relaxed text-center max-w-2xl mx-auto">
                &ldquo;{recap.quote}&rdquo;
              </blockquote>

              <FloralDivider tone="gold" />

              {/* Engagement Ceremony Photo Gallery */}
              <div>
                <p className="text-xs uppercase tracking-[0.26em] text-[#A6894B] text-center mb-6">
                  Engagement Photographs
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {photos.map((photo, index) => (
                    <button
                      key={photo.id}
                      type="button"
                      onClick={() => setActivePhotoIndex(index)}
                      aria-label={`View photo: ${photo.caption}`}
                      className={`group relative overflow-hidden bg-[#123C32] border border-[#D6B879]/40 text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32] ${photo.spanClass}`}
                    >
                      <div className={`w-full overflow-hidden ${photo.aspectClass}`}>
                        <WeddingImage
                          src={photo.src}
                          alt={photo.alt}
                          fallbackTitle={photo.caption}
                          className={`w-full h-full object-cover ${photo.objectPosition} transition-transform duration-700 ease-out group-hover:scale-105`}
                        />
                      </div>
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B2620]/85 via-[#0B2620]/40 to-transparent px-4 pt-10 pb-3.5 opacity-95 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity duration-300">
                        <p className="font-serif text-base sm:text-lg text-[#FFF9F0] leading-snug">
                          {photo.caption}
                        </p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Actions */}
              <div className="pt-6 border-t border-[#D6B879]/35 flex flex-wrap items-center justify-between gap-4">
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#123C32] border-b border-[#D6B879] pb-1.5 hover:text-[#A6894B] transition-colors"
                >
                  Google Maps Directions
                  <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  className="px-7 py-3 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.22em] hover:bg-[#0B2620] transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </motion.section>

          {/* Full-screen lightbox for engagement photos */}
          <AnimatePresence>
            {activePhoto && activePhotoIndex !== null && (
              <motion.div
                key="engagement-lightbox"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.28, ease: LUXURY_EASE }}
                className="fixed inset-0 z-[60] bg-[#061814]/95 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-8"
                onClick={(e) => {
                  e.stopPropagation();
                  setActivePhotoIndex(null);
                }}
              >
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setActivePhotoIndex(null);
                  }}
                  aria-label="Close photograph preview"
                  className="absolute top-4 right-4 sm:top-6 sm:right-6 w-11 h-11 inline-flex items-center justify-center border border-[#D6B879]/50 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  <X className="w-5 h-5 stroke-[1.5]" />
                </button>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showPrev();
                  }}
                  aria-label="Previous photograph"
                  className="absolute left-3 sm:left-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center border border-[#D6B879]/45 bg-[#0B2620]/60 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-5 h-5 stroke-[1.5]" />
                </button>

                <motion.figure
                  key={activePhoto.id}
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.97 }}
                  transition={{ duration: 0.35, ease: LUXURY_EASE }}
                  className="max-w-5xl w-full flex flex-col items-center"
                  onClick={(e) => e.stopPropagation()}
                >
                  <img
                    src={activePhoto.src}
                    alt={activePhoto.alt}
                    className="max-h-[76svh] w-auto max-w-full object-contain border border-[#D6B879]/45 shadow-2xl"
                  />
                  <figcaption className="mt-4 text-center">
                    <p className="font-serif text-xl text-[#FFF9F0]">{activePhoto.caption}</p>
                    <p className="mt-1 text-[11px] uppercase tracking-[0.22em] text-[#E5D1A3]/80 tabular-nums">
                      {activePhotoIndex + 1} / {photos.length}
                    </p>
                  </figcaption>
                </motion.figure>

                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    showNext();
                  }}
                  aria-label="Next photograph"
                  className="absolute right-3 sm:right-6 top-1/2 -translate-y-1/2 w-11 h-11 inline-flex items-center justify-center border border-[#D6B879]/45 bg-[#0B2620]/60 text-[#FFF9F0] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-5 h-5 stroke-[1.5]" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
