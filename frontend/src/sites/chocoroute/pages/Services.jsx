import React from 'react';
import { CheckCircle2 } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

export default function Services() {
  const { t } = useCR();
  const s = t.services;
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{s.eyebrow}</span>
          <h1 data-testid="cr-services-title">{s.title}</h1>
          <p>{s.intro}</p>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap cr-pillars">
          {s.pillars.map((p, i) => (
            <article key={p.t} className="cr-pillar" data-testid={`cr-pillar-${i + 1}`}>
              <div className="cr-pillar-num">0{i + 1}</div>
              <div>
                <span className="cr-badge">{p.badge}</span>
                <h2>{p.t}</h2>
                <div className="cr-pillar-items">
                  {p.items.map((it) => (
                    <div key={it.t} className="cr-pillar-item">
                      <h3><CheckCircle2 size={18} />{it.t}</h3>
                      <p>{it.d}</p>
                    </div>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
