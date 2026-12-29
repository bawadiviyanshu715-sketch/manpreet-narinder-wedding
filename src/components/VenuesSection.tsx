import { useState } from 'react';
import { ArrowUpRight, CalendarPlus, Check, Copy, MapPin } from 'lucide-react';
import { weddingData } from '../data/wedding';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';

function downloadWeddingCalendar() {
  const { meta, cover } = weddingData;
  const ics = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Bawa Family//Wedding Invitation//EN',
    'BEGIN:VEVENT',
    'UID:manpreet-narinder-20270124@local-invite',
    'DTSTAMP:20261201T000000Z',
    'DTSTART;VALUE=DATE:20270124',
    'DTEND;VALUE=DATE:20270127',
    `SUMMARY:${meta.brideName} & ${meta.groomName} — Wedding Celebrations`,
    `DESCRIPTION:${cover.invitationLine} Events: Sukhmani Sahib Paath (24 Jan, 10:00 AM), Preeti Bhojan Lunch (25 Jan, 12:00 PM), Haldi (25 Jan, 5:00 PM) & Jaago (25 Jan, 7:00 PM) at Bawa Family Home, Pind Palasaur; Baraat Welcome (10:00 AM), Wedding Ceremony Pheras (11:00 AM) & Doli (4:00 PM) on 26 Jan at Marigold Palace, Sangrur.`,
    'LOCATION:Bawa Family Home (Pind Palasaur) & Marigold Palace (Sangrur)',
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');

  const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = 'manpreet-narinder-wedding-2027.ics';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function VenuesSection() {
  const { venuesSection } = weddingData;
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  const handleCopyAddress = async (venueId: string, address: string) => {
    try {
      await navigator.clipboard.writeText(address);
      setCopiedId(venueId);
      window.setTimeout(() => {
        setCopiedId((current) => (current === venueId ? null : current));
      }, 2500);
    } catch {
      // Clipboard API unavailable in non-secure contexts
    }
  };

  return (
    <section
      id="venues-directions"
      ref={ref}
      className={`section-block venues-section reveal-block ${visible ? 'is-visible' : ''}`.trim()}
      aria-labelledby="venues-directions-heading"
    >
      <div className="container">
        <div className="venues-top">
          <div className="section-header venues-header">
            <p className="section-eyebrow">Where We Gather</p>
            <h2 id="venues-directions-heading" className="section-title">
              {venuesSection.heading}
            </h2>
          </div>

          <button
            type="button"
            className="secondary-pill-btn"
            onClick={downloadWeddingCalendar}
          >
            <CalendarPlus size={15} aria-hidden="true" />
            <span>Save Dates to Calendar (.ics)</span>
          </button>
        </div>

        <div className="venues-grid">
          {venuesSection.venueOrder.map((venueId) => {
            const venue = venuesSection.venues[venueId];
            const isCopied = copiedId === venue.id;

            return (
              <article
                key={venue.id}
                id={`venue-${venue.id}`}
                className="venue-card"
              >
                <div className="venue-card__header">
                  <MapPin
                    className="venue-card__pin"
                    size={18}
                    aria-hidden="true"
                  />
                  <h3 className="venue-card__name">{venue.name}</h3>
                </div>

                <dl className="venue-card__meta">
                  <div className="venue-card__row">
                    <dt className="venue-card__label">
                      {venue.addressLabel ?? 'Address'}
                    </dt>
                    <dd className="venue-card__value">
                      <address className="venue-card__address">
                        {venue.address}
                      </address>
                      {venue.landmark && (
                        <span className="venue-card__landmark">
                          {venue.landmark}
                        </span>
                      )}
                    </dd>
                  </div>

                  <div className="venue-card__row">
                    <dt className="venue-card__label">Events</dt>
                    <dd className="venue-card__value">{venue.eventsSummary}</dd>
                  </div>
                </dl>

                <div className="venue-card__actions">
                  <a
                    href={venue.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="directions-link"
                  >
                    <span>{venuesSection.directionsCtaLabel}</span>
                    <span className="visually-hidden">
                      {' '}
                      to {venue.name} on Google Maps
                    </span>
                    <ArrowUpRight
                      className="directions-link__icon"
                      size={16}
                      aria-hidden="true"
                    />
                  </a>

                  <button
                    type="button"
                    className="copy-address-btn"
                    onClick={() => handleCopyAddress(venue.id, venue.address)}
                  >
                    {isCopied ? (
                      <Check size={15} aria-hidden="true" />
                    ) : (
                      <Copy size={15} aria-hidden="true" />
                    )}
                    <span>{isCopied ? 'Address Copied' : 'Copy Address'}</span>
                    <span className="visually-hidden">
                      {' '}
                      for {venue.name}
                    </span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
