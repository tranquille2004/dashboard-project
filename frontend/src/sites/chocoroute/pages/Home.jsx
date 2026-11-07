import React from 'react';
import { Link } from 'react-router-dom';
import { Plane, ShieldCheck, Handshake, Luggage, ArrowRight } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';
import Trips from '../components/Trips';
import ArticleCards from '../components/ArticleCards';
import ExportCheck from '../components/ExportCheck';
import Stories from '../components/Stories';
import Products from '../components/Products';

const USP_ICONS = [Plane, ShieldCheck, Handshake];

export default function Home() {
  const { t, base } = useCR();
  const h = t.home;
  return (
    <>
      <section className="cr-hero" data-testid="cr-home-hero">
        <div className="cr-wrap cr-hero-grid">
          <div>
            <span className="cr-eyebrow cr-reveal">{h.eyebrow}</span>
            <h1 className="cr-reveal cr-d1" data-testid="cr-home-title">{h.title}</h1>
            <p className="cr-reveal cr-d2">{h.subtitle}</p>
            <div className="cr-hero-actions cr-reveal cr-d3">
              <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-gold" data-testid="cr-hero-book-btn">{h.cta1} <ArrowRight size={18} /></Link>
              <Link to={`${base}/servicios`} className="cr-btn cr-btn-ghost" data-testid="cr-hero-services-btn">{h.cta2}</Link>
            </div>
          </div>
          <div className="cr-hero-img cr-reveal cr-d2">
            <img src="/api/img/chocoroute/hero.jpg" alt="Chocolate ecuatoriano" fetchPriority="high" />
            <div className="cr-hero-badge"><Luggage size={30} /> <span>{h.usp[0].t}</span></div>
          </div>
        </div>
      </section>

      <section className="cr-section">
        <div className="cr-wrap cr-usp">
          <div>
            <span className="cr-eyebrow">{h.uspEyebrow}</span>
            <h2 className="cr-h2" data-testid="cr-usp-title">{h.uspTitle}</h2>
            <p className="cr-lead cr-muted">{h.uspText}</p>
          </div>
          <div className="cr-usp-list">
            {h.usp.map((u, i) => {
              const Icon = USP_ICONS[i];
              return (
                <div key={u.t} className="cr-usp-item" data-testid={`cr-usp-item-${i + 1}`}>
                  <div className="cr-icon"><Icon size={22} /></div>
                  <div><h3>{u.t}</h3><p>{u.d}</p></div>
                </div>
              );
            })}
          </div>
        </div>

      <Products />

      </section>

      <section className="cr-section cr-section-dark">
        <div className="cr-wrap">
          <h2 className="cr-h2">{h.stepsTitle}</h2>
          <div className="cr-steps">
            {h.steps.map((s) => <div key={s.t} className="cr-step"><h3>{s.t}</h3><p>{s.d}</p></div>)}
          </div>
          <Link to={`${base}/conocimiento#ruta`} className="cr-btn cr-btn-ghost" style={{ marginTop: 40 }} data-testid="cr-home-roadmap-btn">{t.k.homeTeaser.fullRoadmap} <ArrowRight size={18} /></Link>
        </div>
      </section>

      <Trips />

      <ExportCheck />

      <Stories />

      <section className="cr-section" data-testid="cr-home-knowledge">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{t.k.homeTeaser.eyebrow}</span>
          <h2 className="cr-h2">{t.k.homeTeaser.title}</h2>
          <p className="cr-lead cr-muted">{t.k.homeTeaser.text}</p>
          <ArticleCards />
          <Link to={`${base}/conocimiento`} className="cr-btn cr-btn-dark" style={{ marginTop: 36 }} data-testid="cr-home-knowledge-btn">{t.k.homeTeaser.cta} <ArrowRight size={18} /></Link>
        </div>
      </section>

      <section className="cr-section">
        <div className="cr-wrap">
          <div className="cr-closing" data-testid="cr-closing">
            <div><h2>{h.closingTitle}</h2><p>{h.closingText}</p></div>
            <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-dark" data-testid="cr-closing-book-btn">{h.cta1} <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
