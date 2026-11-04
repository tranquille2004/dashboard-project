import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, MapPin, Luggage, ArrowRight } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

const ICONS = [MapPin, Plane, Luggage];

export default function About() {
  const { t, base, content } = useCR();
  const a = t.about;
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{a.eyebrow}</span>
          <h1 data-testid="cr-about-title">{a.title}</h1>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap cr-usp">
          <div className="cr-about-photo" data-testid="cr-about-photo">
            {content.about.photo
              ? <img src={content.about.photo} alt={content.about.name || 'ChocoRoute'} />
              : <div className="cr-about-placeholder"><img src="/api/img/chocoroute/emblem.png" alt="ChocoRoute" /></div>}
            {content.about.name && <p className="cr-about-name" data-testid="cr-about-name">{content.about.name}</p>}
          </div>
          <div>
            {[a.p1, a.p2, a.p3].map((p) => <p key={p} className="cr-lead" style={{ marginTop: 0 }}>{p}</p>)}
            <div className="cr-usp-list" style={{ marginTop: 28 }}>
              {a.facts.map((f, i) => {
                const Icon = ICONS[i];
                return <div key={f} className="cr-usp-item" style={{ padding: 18, alignItems: 'center' }}><div className="cr-icon"><Icon size={20} /></div><h3 style={{ margin: 0 }}>{f}</h3></div>;
              })}
            </div>
            <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-gold" style={{ marginTop: 32 }} data-testid="cr-about-cta">{t.home.cta1} <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
