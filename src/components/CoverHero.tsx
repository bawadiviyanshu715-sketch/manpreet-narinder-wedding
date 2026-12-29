import { useState } from 'react';
import { ArrowDown, Sparkles } from 'lucide-react';
import { weddingData } from '../data/wedding';
import {
  FloatingPetals,
  MandalaFiligree,
  MarigoldAccent,
  MonogramCrest,
} from './Ornament';

export function CoverHero() {
  const { meta, cover } = weddingData;
  const [imageFailed, setImageFailed] = useState(false);

  const isUploadedHands = cover.mediaMode === 'uploaded-couple-hands';
  const showMonogram =
    cover.mediaMode === 'arch-monogram' ||
    imageFailed ||
    (!isUploadedHands && !cover.portrait.fallbackSrc);

  const caption = isUploadedHands
    ? cover.uploadedCoupleHands.caption
    : cover.mediaMode === 'sample-portrait'
      ? cover.portrait.sampleCaption
      : cover.portrait.coupleCaption;

  const startsWithJoy = cover.invitationLine.startsWith('With joy,');
  const invitationRest = startsWithJoy
    ? cover.invitationLine.slice('With joy,'.length).trimStart()
    : cover.invitationLine;

  return (
    <section
      id="invitation"
      className="cover-section"
      aria-labelledby="couple-heading"
      tabIndex={-1}
    >
      <FloatingPetals />

      <div className="container cover-grid">
        <div className="cover-copy">
          <p className="cover-eyebrow hero-stagger hero-stagger--1">
            {cover.hostEyebrow}
          </p>

          <h1 id="couple-heading" className="couple-names hero-stagger hero-stagger--2">
            <span className="couple-names__person">{meta.brideName}</span>
            <span className="couple-names__amp-row">
              <span className="couple-names__rule" aria-hidden="true" />
              <span className="couple-names__amp" aria-label="and">
                &amp;
              </span>
              <span className="couple-names__rule" aria-hidden="true" />
            </span>
            <span className="couple-names__person">{meta.groomName}</span>
          </h1>

          <div className="cover-date-lockup hero-stagger hero-stagger--3">
            <p className="cover-date">{meta.datesSummary}</p>
          </div>

          <div className="cover-invitation-card hero-stagger hero-stagger--4">
            <p className="cover-invitation">
              {startsWithJoy ? (
                <>
                  <span className="cover-invitation__joy">With joy,</span>{' '}
                  {invitationRest}
                </>
              ) : (
                cover.invitationLine
              )}
            </p>
          </div>

          <div className="cover-actions hero-stagger hero-stagger--5">
            <a href="#wedding-events" className="primary-cta">
              <span>{cover.primaryCtaLabel}</span>
              <ArrowDown className="primary-cta__icon" size={18} aria-hidden="true" />
            </a>
            <a href="#scratch-reveals" className="secondary-cta">
              <Sparkles size={16} aria-hidden="true" />
              <span>{cover.secondaryCtaLabel}</span>
            </a>
          </div>
        </div>

        <div className="cover-media hero-stagger hero-stagger--3">
          <figure className="arch-figure">
            <div className="arch-stage">
              <MandalaFiligree className="arch-mandala" />
              <div className="arch-halo" aria-hidden="true" />
              <div className="arch-frame">
                {showMonogram ? (
                  <div
                    className="arch-monogram"
                    role="img"
                    aria-label={`${meta.brideName} and ${meta.groomName} monogram`}
                  >
                    <MonogramCrest className="arch-monogram__crest" />
                    <span className="arch-monogram__dates">{meta.datesSummary}</span>
                  </div>
                ) : isUploadedHands ? (
                  <picture className="arch-picture">
                    <source
                      type="image/webp"
                      srcSet={cover.uploadedCoupleHands.webpSrc}
                    />
                    <img
                      src={cover.uploadedCoupleHands.fallbackSrc}
                      alt={cover.uploadedCoupleHands.alt}
                      width={cover.uploadedCoupleHands.width}
                      height={cover.uploadedCoupleHands.height}
                      fetchPriority="high"
                      decoding="async"
                      className="arch-photo arch-photo--hands"
                      onError={() => setImageFailed(true)}
                    />
                  </picture>
                ) : (
                  <picture className="arch-picture">
                    {cover.portrait.webpSrcSet && (
                      <source
                        type="image/webp"
                        srcSet={cover.portrait.webpSrcSet}
                        sizes="(max-width: 767px) 288px, (max-width: 1024px) 360px, 430px"
                      />
                    )}
                    <img
                      src={cover.portrait.fallbackSrc}
                      alt={cover.portrait.alt}
                      width={cover.portrait.width}
                      height={cover.portrait.height}
                      fetchPriority="high"
                      decoding="async"
                      className="arch-photo"
                      onError={() => setImageFailed(true)}
                    />
                  </picture>
                )}
              </div>
              <MarigoldAccent className="arch-marigold-accent" />
            </div>

            {!showMonogram && caption && (
              <figcaption className="arch-caption">{caption}</figcaption>
            )}
          </figure>
        </div>
      </div>
    </section>
  );
}
