import { Phone } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { MarigoldAccent } from './Ornament';

export function FamilySection() {
  const { family, optional } = weddingData;
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  const hasContact =
    optional.contact.enabled &&
    Boolean(optional.contact.name.trim() || optional.contact.phoneOrWhatsapp.trim());

  const phoneNumbers = optional.contact.phoneOrWhatsapp
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  return (
    <section
      id="family"
      ref={ref}
      className={`section-block family-section reveal-block ${visible ? 'is-visible' : ''}`.trim()}
      aria-labelledby="family-heading"
    >
      <div className="container">
        <div className="section-header family-header">
          <p className="section-eyebrow">{family.eyebrow}</p>
          <h2 id="family-heading" className="section-title">
            {family.heading}
          </h2>
        </div>

        {/* Elder Host Plaque */}
        <div className="family-elder-card">
          <MarigoldAccent className="family-elder-card__bloom" />
          <p className="family-card__eyebrow">{family.elderHost.eyebrow}</p>
          <p className="family-elder-card__name">{family.elderHost.name}</p>
          <p className="family-elder-card__detail">{family.elderHost.detail}</p>
        </div>

        {/* Bride & Groom Parentage Cards */}
        <div className="family-couple-grid">
          <article className="family-lineage-card">
            <p className="family-card__eyebrow">{family.brideCard.eyebrow}</p>
            <h3 className="family-lineage-card__name">{family.brideCard.name}</h3>
            <p className="family-lineage-card__relation">
              {family.brideCard.relation}
            </p>
            <p className="family-lineage-card__parents">
              {family.brideCard.parents}
            </p>
          </article>

          <article className="family-lineage-card">
            <p className="family-card__eyebrow">{family.groomCard.eyebrow}</p>
            <h3 className="family-lineage-card__name">{family.groomCard.name}</h3>
            <p className="family-lineage-card__relation">
              {family.groomCard.relation}
            </p>
            <p className="family-lineage-card__parents">
              {family.groomCard.parents}
            </p>
            <p className="family-lineage-card__residence">
              {family.groomCard.residence}
            </p>
          </article>
        </div>

        {/* Awaiting Your Arrival Directory */}
        <div className="family-awaiting-card">
          <h3 className="family-awaiting-card__heading">
            {family.awaitingHeading}
          </h3>
          <dl className="family-awaiting-grid">
            {family.awaitingGroups.map((group) => (
              <div key={group.role} className="family-awaiting-item">
                <dt className="family-awaiting-item__role">{group.role}</dt>
                <dd className="family-awaiting-item__names">{group.names}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Little Ones & Family Contact Row */}
        <div className="family-bottom-grid">
          <div className="little-ones-block">
            <h3 className="little-ones-heading">{family.littleOnesHeading}</h3>
            <p className="little-ones-names">{family.littleOnes.join(' · ')}</p>
          </div>

          {hasContact && (
            <div className="family-contact-block">
              <h3 className="little-ones-heading">{optional.contact.heading}</h3>
              {optional.contact.name && (
                <p className="family-contact-block__place">
                  {optional.contact.name}
                </p>
              )}
              {phoneNumbers.length > 0 && (
                <div className="family-contact-phones">
                  {phoneNumbers.map((num) => {
                    const digits = num.replace(/[^+\d]/g, '');
                    return (
                      <a
                        key={num}
                        href={`tel:${digits}`}
                        className="family-phone-pill"
                      >
                        <Phone size={14} aria-hidden="true" />
                        <span>{num}</span>
                      </a>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
