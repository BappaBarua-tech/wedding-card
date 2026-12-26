import { useState } from 'react';
import {
  MapPin,
  Clock,
  Calendar,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
} from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { EngagementHighlightsModal } from './EngagementHighlightsModal';
import { CornerFiligree, FloralDivider } from './FloralOrnaments';
import { Reveal, StaggerContainer, StaggerItem } from './MotionPrimitives';
import { WeddingImage } from './WeddingImage';

export function EventsSection({ showPrivateEvents = false }: { showPrivateEvents?: boolean }) {
  const [engagementOpen, setEngagementOpen] = useState(false);
  const visibleEvents = WEDDING_CONFIG.events.filter((ev) => showPrivateEvents || !ev.privateOnly);

  return (
    <section
      id="events"
      aria-labelledby="events-heading"
      className="bg-[#FFF9F0] text-[#24211E] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-16 lg:mb-20">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
            The Wedding Itinerary
          </p>
          <h2
            id="events-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#123C32] leading-tight"
          >
            Celebrations &amp; Gatherings
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#24211E]/75 leading-relaxed">
            Days of heritage rituals, floral mornings, candlelit feasts, and music surrounded by our families in Chattogram.
          </p>
          <FloralDivider tone="gold" className="mt-8" />
        </Reveal>

        <StaggerContainer
          stagger={0.12}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10"
        >
          {visibleEvents.map((event) => {
            const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
              event.mapsQuery,
            )}`;
            const isEngagement = event.id === 'engagement';

            return (
              <StaggerItem key={event.id} className="h-full">
              <article
                onClick={isEngagement ? () => setEngagementOpen(true) : undefined}
                onKeyDown={
                  isEngagement
                    ? (e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          setEngagementOpen(true);
                        }
                      }
                    : undefined
                }
                role={isEngagement ? 'button' : undefined}
                tabIndex={isEngagement ? 0 : undefined}
                aria-label={
                  isEngagement
                    ? 'Open Engagement Ceremony details and highlights'
                    : undefined
                }
                className={`group relative h-full bg-[#E9DDCA]/35 border border-[#D6B879]/45 flex flex-col overflow-hidden transition-all duration-300 hover:border-[#A6894B] ${
                  isEngagement
                    ? 'cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#123C32]'
                    : ''
                }`}
              >
                {event.image ? (
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#123C32]">
                    <WeddingImage
                      src={event.image}
                      alt={event.imageAlt ?? event.title}
                      fallbackTitle={event.title}
                      className="w-full h-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-0 bg-gradient-to-t from-[#0B2620]/55 via-transparent to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute bottom-4 left-6 font-serif text-sm italic text-[#FFF9F0] tracking-[0.06em]">
                      Chapter {event.chapter}
                    </span>
                  </div>
                ) : (
                  <div className="relative aspect-[16/10] w-full bg-[#123C32] text-[#D6B879] flex flex-col items-center justify-center p-8 text-center overflow-hidden">
                    <CornerFiligree position="tl" className="absolute top-4 left-4 w-14 h-14 opacity-70" />
                    <CornerFiligree position="tr" className="absolute top-4 right-4 w-14 h-14 opacity-70" />
                    <CornerFiligree position="bl" className="absolute bottom-4 left-4 w-14 h-14 opacity-70" />
                    <CornerFiligree position="br" className="absolute bottom-4 right-4 w-14 h-14 opacity-70" />

                    {event.completed && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.26em] text-[#E5D1A3] mb-3">
                        <CheckCircle2 className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                        <span>{event.statusLabel ?? 'Completed'}</span>
                      </span>
                    )}
                    <span className="font-serif italic text-3xl sm:text-4xl text-[#FFF9F0] transition-transform duration-300 group-hover:scale-[1.03]">
                      Ring Ceremony &amp; Blessings
                    </span>
                    <span className="mt-4 h-px w-12 bg-[#D6B879]/60" aria-hidden="true" />
                    <span className="mt-4 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.24em] text-[#E5D1A3]/90">
                      Click to View Highlights
                      <ChevronRight className="w-3.5 h-3.5 transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true" />
                    </span>
                  </div>
                )}

                <div className="p-7 sm:p-9 flex flex-col flex-1">
                  <div className="flex flex-wrap items-baseline justify-between gap-3">
                    <h3 className="font-serif text-3xl text-[#123C32] font-normal">
                      {event.title}
                    </h3>
                    {event.completed && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.22em] text-[#123C32]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A6894B] stroke-[1.8]" aria-hidden="true" />
                        <span>Done</span>
                      </span>
                    )}
                  </div>

                  <p className="mt-3 text-sm leading-[1.75] text-[#24211E]/75">
                    {event.description}
                  </p>

                  <dl className="mt-7 pt-6 border-t border-[#D6B879]/35 space-y-3.5 text-sm text-[#24211E]/85">
                    <div className="flex items-start gap-3">
                      <Calendar className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.5]" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Date</dt>
                        <dd className="tabular-nums">{event.dateLabel}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Clock className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.5]" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Time</dt>
                        <dd className="tabular-nums">{event.timeLabel}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin className="w-4 h-4 text-[#A6894B] shrink-0 mt-0.5 stroke-[1.5]" aria-hidden="true" />
                      <div>
                        <dt className="sr-only">Venue and address</dt>
                        <dd className={`font-medium ${event.locationPending ? 'text-[#24211E]/70 italic' : 'text-[#123C32]'}`}>
                          {event.venue}
                        </dd>
                        {event.address && (
                          <dd className="text-[#24211E]/70 text-xs mt-0.5">{event.address}</dd>
                        )}
                      </div>
                    </div>
                  </dl>

                  <div className="mt-8 pt-4 flex flex-wrap items-center justify-between gap-4">
                    {event.locationPending ? (
                      <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#24211E]/55 border-b border-[#D6B879]/40 pb-1.5 whitespace-nowrap">
                        Location Pending
                      </span>
                    ) : (
                      <a
                        href={directionsUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#123C32] border-b border-[#D6B879] pb-1.5 hover:text-[#A6894B] hover:border-[#123C32] transition-colors whitespace-nowrap"
                      >
                        Google Maps Directions
                        <ArrowUpRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                      </a>
                    )}

                    {isEngagement && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          setEngagementOpen(true);
                        }}
                        className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#A6894B] hover:text-[#123C32] transition-colors cursor-pointer whitespace-nowrap"
                      >
                        View Engagement
                        <ChevronRight className="w-3.5 h-3.5 stroke-[1.75]" aria-hidden="true" />
                      </button>
                    )}
                  </div>
                </div>
              </article>
              </StaggerItem>
            );
          })}
        </StaggerContainer>
      </div>

      <EngagementHighlightsModal
        open={engagementOpen}
        onClose={() => setEngagementOpen(false)}
      />
    </section>
  );
}
