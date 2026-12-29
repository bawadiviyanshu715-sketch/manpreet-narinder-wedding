import { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import {
  DiyaLamp,
  MandalaFiligree,
  MarigoldAccent,
} from './Ornament';

export function BawaNoteSection() {
  const { bawaNote, meta } = weddingData;
  const [leadLine, ...restLines] = bawaNote.lines;
  const [diyaLit, setDiyaLit] = useState(false);
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  const firstChar = leadLine ? leadLine.charAt(0) : '';
  const leadRemainder = leadLine ? leadLine.slice(1) : '';

  return (
    <section
      id="bawa-family-note"
      ref={ref}
      className={`bawa-note-band reveal-block ${visible ? 'is-visible' : ''}`.trim()}
      aria-labelledby="bawa-note-heading"
    >
      <MandalaFiligree className="bawa-band-mandala" />

      <div className="container">
        <div className="bawa-arch-card">
          <div className="bawa-note-card__accent" aria-hidden="true">
            <span className="bawa-note-card__line" />
            <MarigoldAccent className="bawa-note-card__bloom" />
            <span className="bawa-note-card__line" />
          </div>

          <p className="bawa-note-card__eyebrow">{bawaNote.eyebrow}</p>
          <h2 id="bawa-note-heading" className="bawa-note-card__heading">
            {bawaNote.heading}
          </h2>

          <div className="bawa-note-card__lines">
            {leadLine && (
              <p className="bawa-note-card__lead">
                <span className="bawa-dropcap">{firstChar}</span>
                {leadRemainder}
              </p>
            )}

            <div className="bawa-note-card__ornament-dot" aria-hidden="true">
              <span />
            </div>

            {restLines.map((line, i) => (
              <p key={i} className="bawa-note-card__paragraph">
                {line}
              </p>
            ))}
          </div>

          <p className="bawa-note-card__signature">{bawaNote.signature}</p>

          <div className="bawa-diya-blessing">
            <DiyaLamp className="bawa-diya-blessing__lamp" lit={diyaLit} />
            <button
              type="button"
              className={`bawa-diya-btn ${diyaLit ? 'is-lit' : ''}`.trim()}
              aria-pressed={diyaLit}
              onClick={() => setDiyaLit((prev) => !prev)}
            >
              <Sparkles size={15} aria-hidden="true" />
              <span>
                {diyaLit
                  ? 'Ceremonial Diya Lit with Blessings'
                  : 'Light a Blessing Diya'}
              </span>
            </button>
            <p className="bawa-diya-blessing__status" aria-live="polite">
              {diyaLit
                ? `A warm lamp glows in blessing for ${meta.brideName} & ${meta.groomName}.`
                : 'Tap to light a warm ceremonial lamp for the couple.'}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
