import { useEffect, useState } from 'react';
import { SiteHeader } from './components/SiteHeader';
import { EnvelopeOverlay } from './components/EnvelopeOverlay';
import { CoverHero } from './components/CoverHero';
import { ScratchRevealSection } from './components/ScratchRevealSection';
import { BawaNoteSection } from './components/BawaNoteSection';
import { ScheduleSection } from './components/ScheduleSection';
import { VenuesSection } from './components/VenuesSection';
import { FamilySection } from './components/FamilySection';
import { SiteFooter } from './components/SiteFooter';

function getInitialEnvelopeOpen(): boolean {
  if (typeof window === 'undefined') return false;
  // If arriving directly at a deep section anchor, reveal immediately
  return Boolean(
    window.location.hash &&
      window.location.hash !== '#invitation' &&
      window.location.hash !== '#',
  );
}

export function App() {
  const [envelopeOpen, setEnvelopeOpen] = useState(getInitialEnvelopeOpen);

  useEffect(() => {
    document.body.style.overflow = envelopeOpen ? '' : 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [envelopeOpen]);

  const handleEnvelopeOpened = () => {
    setEnvelopeOpen(true);
    window.requestAnimationFrame(() => {
      const hero = document.getElementById('invitation');
      hero?.focus({ preventScroll: true });
    });
  };

  return (
    <div className="invitation-page">
      <EnvelopeOverlay
        isOpen={envelopeOpen}
        onOpened={handleEnvelopeOpened}
      />

      <div
        className={`invitation-shell ${envelopeOpen ? 'is-revealed' : ''}`.trim()}
        inert={!envelopeOpen}
      >
        <SiteHeader onReplayEnvelope={() => setEnvelopeOpen(false)} />
        <main>
          <CoverHero />
          <ScratchRevealSection />
          <BawaNoteSection />
          <ScheduleSection />
          <VenuesSection />
          <FamilySection />
        </main>
        <SiteFooter />
      </div>
    </div>
  );
}

export default App;
