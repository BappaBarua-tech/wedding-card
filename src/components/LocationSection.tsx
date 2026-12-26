import { useEffect, useState } from 'react';
import {
  AdvancedMarker,
  APIProvider,
  InfoWindow,
  Map as GoogleMap,
  useAdvancedMarkerRef,
  useApiLoadingStatus,
  APILoadingStatus,
  useMap,
} from '@vis.gl/react-google-maps';
import { ArrowUpRight, MapPin } from 'lucide-react';
import { WEDDING_CONFIG } from '../data/weddingConfig';
import { FloralDivider } from './FloralOrnaments';
import { Reveal } from './MotionPrimitives';

const MAPS_API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY ?? '';

function MapCameraSync({ center }: { center: { lat: number; lng: number } }) {
  const map = useMap();
  useEffect(() => {
    if (!map) return;
    map.panTo(center);
    map.setZoom(15);
  }, [map, center.lat, center.lng]);
  return null;
}

function VenueMarker({
  position,
  title,
  address,
  directionsUrl,
}: {
  position: { lat: number; lng: number };
  title: string;
  address: string;
  directionsUrl: string;
}) {
  const [markerRef, marker] = useAdvancedMarkerRef();
  const [infoOpen, setInfoOpen] = useState(true);

  return (
    <>
      <AdvancedMarker
        ref={markerRef}
        position={position}
        title={title}
        onClick={() => setInfoOpen((open) => !open)}
      >
        <div className="w-10 h-10 bg-[#123C32] border-2 border-[#D6B879] text-[#FFF9F0] flex items-center justify-center shadow-lg font-serif text-sm tracking-tight cursor-pointer">
          {WEDDING_CONFIG.couple.initials.first}&amp;{WEDDING_CONFIG.couple.initials.second}
        </div>
      </AdvancedMarker>
      {infoOpen && marker && (
        <InfoWindow anchor={marker} maxWidth={260} onCloseClick={() => setInfoOpen(false)}>
          <div className="p-1 text-[#24211E]">
            <p className="font-serif text-lg text-[#123C32] leading-snug">{title}</p>
            <p className="text-xs text-[#24211E]/75 mt-1 leading-relaxed">{address}</p>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.16em] text-[#123C32] underline"
            >
              Directions
              <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
            </a>
          </div>
        </InfoWindow>
      )}
    </>
  );
}

function InteractiveVenueMap({
  selectedEventId,
}: {
  selectedEventId: string;
}) {
  const status = useApiLoadingStatus();
  const activeEvent =
    WEDDING_CONFIG.events.find((ev) => ev.id === selectedEventId) ?? WEDDING_CONFIG.events[2];

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    activeEvent.mapsQuery,
  )}`;

  if (status === APILoadingStatus.FAILED || status === APILoadingStatus.AUTH_FAILURE) {
    return (
      <div className="h-[420px] w-full bg-[#123C32] text-[#FFF9F0] flex flex-col items-center justify-center p-8 text-center border border-[#D6B879]/40">
        <MapPin className="w-7 h-7 text-[#D6B879] mb-3 stroke-[1.5]" aria-hidden="true" />
        <p className="font-serif text-2xl">{activeEvent.venue}</p>
        <p className="text-sm text-[#E5D1A3]/80 mt-2 max-w-sm">{activeEvent.address}</p>
        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-6 inline-flex items-center gap-2 px-6 py-3 border border-[#D6B879] text-xs uppercase tracking-[0.2em] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors"
        >
          Open in Google Maps
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>
      </div>
    );
  }

  return (
    <div className="h-[420px] lg:h-[460px] w-full border border-[#D6B879]/50 overflow-hidden bg-[#E9DDCA]/40">
      <GoogleMap
        mapId="DEMO_MAP_ID"
        defaultCenter={activeEvent.coordinates}
        defaultZoom={15}
        gestureHandling="cooperative"
        streetViewControl={false}
        mapTypeControl={false}
        internalUsageAttributionIds={['gmp_mcp_codeassist_v1_aistudio']}
        style={{ width: '100%', height: '100%' }}
      >
        <MapCameraSync center={activeEvent.coordinates} />
        <VenueMarker
          position={activeEvent.coordinates}
          title={activeEvent.venue}
          address={activeEvent.address}
          directionsUrl={directionsUrl}
        />
      </GoogleMap>
    </div>
  );
}

export function LocationSection({ showPrivateEvents = false }: { showPrivateEvents?: boolean }) {
  const visibleEvents = WEDDING_CONFIG.events.filter((ev) => showPrivateEvents || !ev.privateOnly);
  const [selectedEventId, setSelectedEventId] = useState<string>('ceremony');
  const activeEvent =
    visibleEvents.find((ev) => ev.id === selectedEventId) ??
    visibleEvents.find((ev) => ev.id === 'ceremony') ??
    visibleEvents[0];

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(
    activeEvent.mapsQuery,
  )}`;

  return (
    <section
      id="location"
      aria-labelledby="location-heading"
      className="bg-[#FFF9F0] text-[#24211E] py-24 lg:py-32"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <Reveal className="text-center max-w-2xl mx-auto mb-14">
          <p className="text-xs uppercase tracking-[0.28em] text-[#A6894B] mb-4">
            Wedding Venues
          </p>
          <h2
            id="location-heading"
            className="font-serif font-light text-4xl sm:text-5xl text-[#123C32] leading-tight"
          >
            Location &amp; Directions
          </h2>
          <p className="mt-4 text-sm sm:text-[15px] text-[#24211E]/75 leading-relaxed">
            Select a celebration below to view its venue on the map and get directions.
          </p>
          <FloralDivider tone="gold" className="mt-8" />
        </Reveal>

        {/* Venue switcher tabs */}
        <Reveal delay={0.08} className="flex flex-wrap items-center justify-center gap-2 mb-8">
          {visibleEvents.map((ev) => (
            <button
              key={ev.id}
              type="button"
              onClick={() => setSelectedEventId(ev.id)}
              className={`px-4 py-2.5 text-xs uppercase tracking-[0.18em] border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedEventId === ev.id
                  ? 'bg-[#123C32] text-[#FFF9F0] border-[#123C32]'
                  : 'bg-transparent text-[#24211E]/80 border-[#D6B879]/45 hover:border-[#123C32]'
              }`}
            >
              {ev.title}
            </button>
          ))}
        </Reveal>

        <Reveal delay={0.14} className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* Embedded live Google Map */}
          <div className="lg:col-span-7">
            {activeEvent.locationPending ? (
              <div className="h-[420px] lg:h-[460px] w-full bg-[#123C32] text-[#FFF9F0] flex flex-col items-center justify-center p-8 text-center border border-[#D6B879]/45">
                <MapPin className="w-7 h-7 text-[#D6B879] mb-3 stroke-[1.5]" aria-hidden="true" />
                <p className="text-xs uppercase tracking-[0.26em] text-[#E5D1A3] mb-2">
                  {activeEvent.title}
                </p>
                <p className="font-serif text-3xl">Location Pending</p>
                <p className="text-sm text-[#FFF9F0]/75 mt-3 max-w-sm leading-relaxed">
                  Venue details and map directions will be updated here once confirmed.
                </p>
              </div>
            ) : MAPS_API_KEY ? (
              <APIProvider apiKey={MAPS_API_KEY} language="en" region="BD" libraries={['marker']}>
                <InteractiveVenueMap selectedEventId={selectedEventId} />
              </APIProvider>
            ) : (
              <div className="h-[420px] lg:h-[460px] w-full bg-[#123C32] text-[#FFF9F0] flex flex-col items-center justify-center p-8 text-center border border-[#D6B879]/45">
                <MapPin className="w-7 h-7 text-[#D6B879] mb-3 stroke-[1.5]" aria-hidden="true" />
                <p className="font-serif text-2xl">{activeEvent.venue}</p>
                {activeEvent.address && (
                  <p className="text-sm text-[#E5D1A3]/80 mt-2 max-w-sm">{activeEvent.address}</p>
                )}
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 inline-flex items-center gap-2 px-6 py-3 border border-[#D6B879] text-xs uppercase tracking-[0.2em] hover:bg-[#D6B879] hover:text-[#123C32] transition-colors"
                >
                  Open Directions in Google Maps
                  <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                </a>
              </div>
            )}
          </div>

          {/* Venue Details */}
          <div className="lg:col-span-5 bg-[#E9DDCA]/35 border border-[#D6B879]/45 p-8 sm:p-10 flex flex-col justify-between">
            <div>
              <p className="text-xs uppercase tracking-[0.24em] text-[#A6894B] mb-2">
                {activeEvent.title}
              </p>
              <h3 className={`font-serif text-3xl leading-snug ${activeEvent.locationPending ? 'text-[#24211E]/75 italic' : 'text-[#123C32]'}`}>
                {activeEvent.venue}
              </h3>
              {activeEvent.address && (
                <p className="mt-3 text-sm text-[#24211E]/80 leading-relaxed">
                  {activeEvent.address}
                </p>
              )}
              <p className="mt-2 text-xs text-[#24211E]/65 tabular-nums">
                {activeEvent.dateLabel} · {activeEvent.timeLabel}
              </p>

              <div className="h-px w-full bg-[#D6B879]/35 my-7" aria-hidden="true" />

              <p className="text-xs uppercase tracking-[0.22em] text-[#123C32] mb-2">
                Arrival &amp; Valet
              </p>
              <p className="text-sm text-[#24211E]/75 leading-[1.75]">
                {activeEvent.locationPending
                  ? 'Arrival and parking details will be shared once the venue is confirmed.'
                  : WEDDING_CONFIG.primaryVenue.arrivalNote}
              </p>
            </div>

            <div className="mt-8">
              {activeEvent.locationPending ? (
                <div className="w-full inline-flex items-center justify-center px-6 py-4 border border-[#D6B879]/55 text-[#24211E]/60 text-xs uppercase tracking-[0.22em]">
                  Directions Pending
                </div>
              ) : (
                <a
                  href={directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2.5 px-6 py-4 bg-[#123C32] text-[#FFF9F0] text-xs uppercase tracking-[0.22em] hover:bg-[#0B2620] transition-colors"
                >
                  Get Directions
                  <ArrowUpRight className="w-4 h-4 stroke-[1.5]" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
