import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

const PriceCard = ({ data, testId }) => (
  <div className="cr-price" data-testid={testId}>
    <span className="cr-price-tag">{data.tag}</span>
    <h2>{data.t}</h2>
    <div className="cr-price-amount">{data.price}</div>
    <p>{data.d}</p>
  </div>
);

export default function Pricing() {
  const { t, base, content } = useCR();
  const p = t.pricing;
  const pr = content.prices;
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{p.eyebrow}</span>
          <h1 data-testid="cr-pricing-title">{p.title}</h1>
          <p>{p.intro}</p>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap">
          <div className="cr-prices">
            <PriceCard data={{ ...p.setup, price: pr.setup || p.setup.price }} testId="cr-price-setup" />
            <PriceCard data={{ ...p.samples, price: pr.samples || p.samples.price }} testId="cr-price-samples" />
          </div>
          <div className="cr-commission" data-testid="cr-price-commission">
            <span className="cr-price-tag" style={{ color: 'var(--gold-2)' }}>{p.commission.tag}</span>
            <h2 className="cr-h2" style={{ marginTop: 10 }}>{p.commission.t}</h2>
            <p>{p.commission.d}</p>
            <div className="cr-years">
              {p.years.map((y, i) => (
                <div key={y.y} className="cr-year" data-testid={`cr-year-${i + 1}`}>
                  <div className="cr-year-label">{y.y}</div>
                  <div className="cr-year-pct">{y.p}</div>
                  <p>{y.d}</p>
                </div>
              ))}
            </div>
          </div>
          <div style={{ textAlign: 'center', marginTop: 48 }}>
            <Link to={`${base}/contacto`} className="cr-btn cr-btn-gold" data-testid="cr-pricing-cta">{p.cta} <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
