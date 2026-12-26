/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { BrideGroomSection } from './components/BrideGroomSection';
import { CountdownSection } from './components/CountdownSection';
import { EnvelopeIntro } from './components/EnvelopeIntro';
import { ErrorBoundary } from './components/ErrorBoundary';
import { EventsSection } from './components/EventsSection';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { HeritageSection } from './components/HeritageSection';
import { HeroSection } from './components/HeroSection';
import { HostGuestListModal } from './components/HostGuestListModal';
import { InvitationSection } from './components/InvitationSection';
import { LocationSection } from './components/LocationSection';
import { Navbar } from './components/Navbar';
import { RsvpSection } from './components/RsvpSection';

export default function App() {
  const [hostConsoleOpen, setHostConsoleOpen] = useState(false);
  const [mapsQuotaExceeded, setMapsQuotaExceeded] = useState(false);
  const [introOpened, setIntroOpened] = useState(false);
  const [showPrivateEvents] = useState(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('invite') === 'family';
  });

  useEffect(() => {
    const onQuotaExceeded = () => setMapsQuotaExceeded(true);
    window.addEventListener('gmp-quota-exceeded', onQuotaExceeded);
    return () => window.removeEventListener('gmp-quota-exceeded', onQuotaExceeded);
  }, []);

  // Initialize Lenis silky smooth scrolling (skipped when reduced motion is preferred)
  useEffect(() => {
    if (!introOpened) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const lenis = new Lenis({
      duration: 1.15,
      easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 1.2,
    });

    let rafId = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      rafId = window.requestAnimationFrame(raf);
    };
    rafId = window.requestAnimationFrame(raf);

    // Delegate same-page hash link clicks cleanly through Lenis
    const onAnchorClick = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const anchor = target?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!anchor) return;
      const href = anchor.getAttribute('href');
      if (!href || href === '#') return;
      const el = document.querySelector(href) as HTMLElement | null;
      if (!el) return;
      event.preventDefault();
      lenis.scrollTo(el, { offset: -64 });
    };
    document.addEventListener('click', onAnchorClick);

    // Pause Lenis while a modal dialog is open so native scrolling inside dialogs always works
    const onModalState = (event: Event) => {
      const custom = event as CustomEvent<{ open?: boolean }>;
      if (custom.detail?.open) {
        lenis.stop();
      } else {
        lenis.start();
      }
    };
    window.addEventListener('wedding:modal-state', onModalState);

    return () => {
      window.cancelAnimationFrame(rafId);
      document.removeEventListener('click', onAnchorClick);
      window.removeEventListener('wedding:modal-state', onModalState);
      lenis.destroy();
    };
  }, [introOpened]);

  return (
    <ErrorBoundary>
      <MotionConfig reducedMotion="user">
        <div className="min-h-screen bg-[#FFF9F0] text-[#24211E] overflow-x-clip">
          {mapsQuotaExceeded && (
            <div className="bg-amber-50 border-b border-amber-200 text-amber-900 px-4 py-2.5 text-xs md:text-sm text-center sticky top-0 z-50 shadow-sm no-print">
              <span>
                Google Maps Platform quota reached. If you are the app owner, visit{' '}
                <a
                  href="https://developers.google.com/maps/ai/ai-studio?utm_campaign=gmp_mcp_codeassist_v1_aistudio#quota_exceeded_errors"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline font-semibold text-amber-950 hover:text-amber-800"
                >
                  maps developer site
                </a>{' '}
                for instructions to update your account.
              </span>
            </div>
          )}

          {/* Initial wax-sealed envelope & emerald curtain reveal */}
          <EnvelopeIntro onOpened={() => setIntroOpened(true)} />

          <Navbar />

          <main>
            <HeroSection introReady={introOpened} />
            <BrideGroomSection />
            <HeritageSection />
            <CountdownSection />
            <EventsSection showPrivateEvents={showPrivateEvents} />
            <GallerySection />
            <InvitationSection />
            <RsvpSection showPrivateEvents={showPrivateEvents} />
            <LocationSection showPrivateEvents={showPrivateEvents} />
          </main>

          <Footer onOpenHostConsole={() => setHostConsoleOpen(true)} />

          <HostGuestListModal
            open={hostConsoleOpen}
            onClose={() => setHostConsoleOpen(false)}
          />
        </div>
      </MotionConfig>
    </ErrorBoundary>
  );
}
