import React from 'react';
import { Link } from 'react-router-dom';
import { CalendarDays } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

const LOCALE = { es: 'es-EC', en: 'en-GB', fr: 'fr-FR', nl: 'nl-BE', de: 'de-DE', it: 'it-IT' };

// Upcoming trips to Europe with a day countdown to the next one
export const Trips = () => {
  const { t, lang, base, content } = useCR();
  const today = new Date(new Date().toDateString());
  const trips = content.trips.filter((x) => new Date(x.date) >= today).sort((a, b) => a.date.localeCompare(b.date));
  if (!trips.length) return null;
  const fmt = (d) => new Date(d + 'T12:00:00').toLocaleDateString(LOCALE[lang], { month: 'long', year: 'numeric' });
  const days = Math.ceil((new Date(trips[0].date) - today) / 86400000);
  return (
    <section className="cr-section cr-section-paper" data-testid="cr-trips">
      <div className="cr-wrap cr-trips">
        <div>
          <span className="cr-eyebrow">{t.trips.eyebrow}</span>
          <h2 className="cr-h2">{t.trips.title}</h2>
          <p className="cr-muted cr-lead">{t.trips.deadline}</p>
          <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-dark" data-testid="cr-trips-cta">{t.trips.cta}</Link>
        </div>
        <div className="cr-trip-list">
          {trips.map((x, i) => (
            <div key={x.date} className={`cr-trip ${i === 0 ? 'is-next' : ''}`} data-testid={`cr-trip-${i + 1}`}>
              <CalendarDays size={26} />
              <div>
                {i === 0 && <small>{t.trips.next}</small>}
                <strong style={{ textTransform: 'capitalize' }}>{fmt(x.date)}</strong>
              </div>
              {i === 0 && <div className="cr-trip-count" data-testid="cr-trip-countdown"><b>{days}</b> {t.trips.days}</div>}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Trips;
