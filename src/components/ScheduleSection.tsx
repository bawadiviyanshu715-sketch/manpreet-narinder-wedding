import { useState } from 'react';
import { weddingData } from '../data/wedding';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { StationeryDivider } from './Ornament';

export function ScheduleSection() {
  const { cover, schedule, venuesSection } = weddingData;
  const [selectedDayId, setSelectedDayId] = useState<string>('all');
  const { ref, visible } = useRevealOnScroll<HTMLElement>();

  const visibleDays =
    selectedDayId === 'all'
      ? schedule.days
      : schedule.days.filter((day) => day.id === selectedDayId);

  return (
    <section
      id="wedding-events"
      ref={ref}
      className={`section-block schedule-section reveal-block ${visible ? 'is-visible' : ''}`.trim()}
      aria-labelledby="wedding-events-heading"
    >
      <div className="container">
        {cover.welcomeLine && (
          <p className="editorial-welcome">{cover.welcomeLine}</p>
        )}

        <StationeryDivider />

        <div className="schedule-top">
          <div className="section-header schedule-header">
            <p className="section-eyebrow">Three Days of Celebration</p>
            <h2 id="wedding-events-heading" className="section-title">
              {schedule.heading}
            </h2>
          </div>

          <div
            className="day-filter-bar"
            role="group"
            aria-label="Filter wedding events by day"
          >
            <button
              type="button"
              className={`day-filter-btn ${selectedDayId === 'all' ? 'is-active' : ''}`.trim()}
              aria-pressed={selectedDayId === 'all'}
              onClick={() => setSelectedDayId('all')}
            >
              All Days
            </button>
            {schedule.days.map((day) => (
              <button
                key={day.id}
                type="button"
                className={`day-filter-btn ${selectedDayId === day.id ? 'is-active' : ''}`.trim()}
                aria-pressed={selectedDayId === day.id}
                onClick={() => setSelectedDayId(day.id)}
              >
                {day.shortTabLabel}
              </button>
            ))}
          </div>
        </div>

        <ol className="schedule-days">
          {visibleDays.map((day) => (
            <li key={day.id} className="schedule-day">
              <div className="schedule-day__date-col">
                <h3 className="schedule-day__date">{day.dateLabel}</h3>
              </div>

              <div className="schedule-day__events-col">
                <ul className="schedule-events-list">
                  {day.events.map((event) => {
                    const venue = venuesSection.venues[event.venueId];
                    const hasSubDetails =
                      event.subDetails && event.subDetails.length > 0;
                    const displayTime =
                      event.time.trim() || schedule.pendingTimeCopy;

                    return (
                      <li key={event.id} className="schedule-event-card">
                        <div className="schedule-event-card__media">
                          <picture className="schedule-event-card__picture">
                            <source
                              type="image/webp"
                              srcSet={event.image.webpSrc}
                            />
                            <img
                              src={event.image.fallbackSrc}
                              alt={event.image.alt}
                              width={event.image.width}
                              height={event.image.height}
                              className="schedule-event-card__img"
                            />
                          </picture>
                        </div>

                        <div className="schedule-event-card__body">
                          <p className="schedule-event-card__tag">
                            {event.traditionTag}
                          </p>

                          <div className="schedule-event-row__main">
                            <div className="schedule-event-row__info">
                              <h4 className="schedule-event-row__title">
                                {event.title}
                              </h4>
                              <p className="schedule-event-row__venue">
                                <a
                                  href={`#venue-${venue.id}`}
                                  className="inline-venue-link"
                                >
                                  {venue.shortName}
                                </a>
                              </p>
                            </div>

                            {!hasSubDetails && (
                              <p
                                className={`schedule-event-row__time ${
                                  event.time.trim() ? '' : 'is-pending'
                                }`.trim()}
                              >
                                {displayTime}
                              </p>
                            )}
                          </div>

                          {hasSubDetails && (
                            <dl className="schedule-subdetails">
                              {event.subDetails!.map((detail) => {
                                const detailTime =
                                  detail.time.trim() || schedule.pendingTimeCopy;
                                return (
                                  <div
                                    key={detail.label}
                                    className="schedule-subdetails__item"
                                  >
                                    <dt className="schedule-subdetails__label">
                                      {detail.label}
                                    </dt>
                                    <dd
                                      className={`schedule-subdetails__value ${
                                        detail.time.trim() ? '' : 'is-pending'
                                      }`.trim()}
                                    >
                                      {detailTime}
                                    </dd>
                                  </div>
                                );
                              })}

                              {event.optionalBaraatTime?.trim() && (
                                <div className="schedule-subdetails__item">
                                  <dt className="schedule-subdetails__label">
                                    Baraat Arrival
                                  </dt>
                                  <dd className="schedule-subdetails__value">
                                    {event.optionalBaraatTime}
                                  </dd>
                                </div>
                              )}

                              {event.optionalMealTime?.trim() && (
                                <div className="schedule-subdetails__item">
                                  <dt className="schedule-subdetails__label">
                                    Meal
                                  </dt>
                                  <dd className="schedule-subdetails__value">
                                    {event.optionalMealTime}
                                  </dd>
                                </div>
                              )}
                            </dl>
                          )}

                          {event.note && (
                            <p className="schedule-event-row__note">
                              {event.note}
                            </p>
                          )}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
