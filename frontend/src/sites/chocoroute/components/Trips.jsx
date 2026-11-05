import React from 'react';
import { Link } from 'react-router-dom';
import { useCR } from '../ChocoRouteApp';

// Text-only trip block: the team travels to Europe every four months
export const Trips = () => {
  const { t, base } = useCR();
  const x = t.trips;
  return (
    <section className="cr-section cr-section-paper" data-testid="cr-trips">
      <div className="cr-wrap cr-trips">
        <div>
          <span className="cr-eyebrow">{x.eyebrow}</span>
          <h2 className="cr-h2">{x.title}</h2>
          <p className="cr-lead cr-muted">{x.text}</p>
          <p className="cr-lead" style={{ fontWeight: 600, marginBottom: 32 }}>{x.deadline}</p>
          <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-dark" data-testid="cr-trips-cta">{x.cta}</Link>
        </div>
        <div className="cr-trip-ring" data-testid="cr-trip-ring">
          <span className="cr-ring-num">{x.big}</span>
          <span className="cr-ring-unit">{x.unit}</span>
          <span className="cr-ring-label">{x.unitLabel}</span>
        </div>
      </div>
    </section>
  );
};

export default Trips;
