import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import {
  CornerFlourish,
  MandalaFiligree,
  MarigoldAccent,
  MonogramCrest,
} from './Ornament';

interface EnvelopeOverlayProps {
  isOpen: boolean;
  onOpened: () => void;
}

export function EnvelopeOverlay({ isOpen, onOpened }: EnvelopeOverlayProps) {
  const { meta, cover } = weddingData;
  const [opening, setOpening] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, []);

  if (isOpen) return null;

  const finishImmediately = () => {
    if (timerRef.current) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    setOpening(false);
    onOpened();
  };

  const triggerOpen = () => {
    if (opening) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      onOpened();
      return;
    }

    setOpening(true);
    timerRef.current = window.setTimeout(() => {
      timerRef.current = null;
      setOpening(false);
      onOpened();
    }, 6400);
  };

  return (
    <div
      className={`envelope-backdrop ${opening ? 'is-opening' : ''}`.trim()}
      role="dialog"
      aria-modal="true"
      aria-labelledby="envelope-title"
    >
      <div className="envelope-stage" onClick={triggerOpen}>
        {/* Rising Ornate Warm-Ivory Stationery Showcase (~4.5s Pause) */}
        <div className="envelope-inner-sheet">
          <MandalaFiligree className="env-sheet-mandala" />

          <CornerFlourish className="env-sheet-corner env-sheet-corner--tl" />
          <CornerFlourish className="env-sheet-corner env-sheet-corner--tr" />
          <CornerFlourish className="env-sheet-corner env-sheet-corner--bl" />
          <CornerFlourish className="env-sheet-corner env-sheet-corner--br" />

          <div className="envelope-inner-sheet__arch">
            <div className="envelope-inner-sheet__frame">
              <div className="env-sheet-crest-wrap" aria-hidden="true">
                <MonogramCrest className="env-sheet-crest" />
              </div>

              <div className="env-sheet-ornament" aria-hidden="true">
                <span className="env-sheet-ornament__line" />
                <MarigoldAccent className="env-sheet-ornament__bloom" />
                <span className="env-sheet-ornament__line" />
              </div>

              <p className="envelope-inner-sheet__eyebrow">
                {cover.hostEyebrow}
              </p>

              <p className="envelope-inner-sheet__script" aria-hidden="true">
                With Joy &amp; Blessings
              </p>

              <p className="envelope-inner-sheet__names">
                {meta.brideName}
                <span className="envelope-inner-sheet__amp">
                  <span className="env-sheet-amp-line" aria-hidden="true" />
                  <span className="env-sheet-amp-glyph">&amp;</span>
                  <span className="env-sheet-amp-line" aria-hidden="true" />
                </span>
                {meta.groomName}
              </p>

              <p className="envelope-inner-sheet__date">{meta.datesSummary}</p>

              <p className="envelope-inner-sheet__note">{cover.welcomeLine}</p>

              <p className="envelope-inner-sheet__place">
                Pind Palasaur · Sangrur
              </p>
            </div>
          </div>

          {/* Subtle golden progress bar & optional fast-forward link */}
          <div className="env-sheet-footer">
            <div className="env-sheet-progress" aria-hidden="true">
              <span className="env-sheet-progress__fill" />
            </div>
            {opening && (
              <button
                id="skip-envelope-btn"
                type="button"
                className="env-sheet-skip-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  finishImmediately();
                }}
              >
                <span>Enter Invitation</span>
                <ArrowRight size={13} aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        {/* Studio Burgundy Floral Envelope Cover + Embossed Wax Seal */}
        <div className="envelope-sealed-cover">
          <picture className="envelope-art-picture">
            <source type="image/webp" srcSet="/images/envelope-cover.webp" />
            <img
              src="/images/envelope-cover.jpg"
              alt="Deep burgundy velvet wedding envelope bordered with ivory and crimson blossoms, a stitched burgundy satin bow, and a cream wax seal."
              width={756}
              height={1344}
              className="envelope-art-img"
            />
          </picture>

          <div className="envelope-light-sheen" aria-hidden="true" />

          {/* Header Copy Seated Inside Top Burgundy V-Flap */}
          <div className="envelope-flap__copy">
            <p className="envelope-eyebrow">Wedding Invitation</p>
            <h2 id="envelope-title" className="envelope-names">
              {meta.brideName} <span className="envelope-names__amp">&amp;</span>{' '}
              {meta.groomName}
            </h2>
            <p className="envelope-dates">{meta.datesSummary}</p>
          </div>

          {/* M & N Monogram Crest Centered Directly Inside the Cream Wax Seal */}
          <div className="envelope-center-seal" aria-hidden="true">
            <span className="env-seal-halo" />
            <MonogramCrest transparentBase className="env-seal-crest" />
          </div>

          {/* Accessible Open Button Above Bottom Floral Framing */}
          <div className="envelope-cta-wrap">
            <button
              id="open-envelope-btn"
              type="button"
              className="envelope-open-btn"
              onClick={(e) => {
                e.stopPropagation();
                triggerOpen();
              }}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {opening ? 'Opening Invitation…' : 'Tap to Open Invitation'}
              </span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
