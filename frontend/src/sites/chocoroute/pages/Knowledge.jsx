import React from 'react';
import { Link } from 'react-router-dom';
import { Scale, Map, Globe2, BookOpen, ArrowRight, Check } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';
import ArticleCards from '../components/ArticleCards';

const TABS = [['reglas', 'rules', Scale], ['ruta', 'roadmap', Map], ['mercado', 'market', Globe2], ['articulos', 'articles', BookOpen]];

const Rules = ({ r }) => (
  <section id="reglas" className="cr-section" data-testid="cr-k-rules">
    <div className="cr-wrap">
      <span className="cr-eyebrow">{r.eyebrow}</span>
      <h2 className="cr-h2">{r.title}</h2>
      <p className="cr-lead cr-muted">{r.intro}</p>
      <div className="cr-rules">
        {r.items.map((x, i) => (
          <article key={x.ref} className="cr-rule" data-testid={`cr-k-rule-${i + 1}`}>
            <span className="cr-badge">{x.ref}</span>
            <h3>{x.t}</h3>
            <p>{x.d}</p>
          </article>
        ))}
      </div>
    </div>
  </section>
);

const Roadmap = ({ r }) => (
  <section id="ruta" className="cr-section cr-section-dark" data-testid="cr-k-roadmap">
    <div className="cr-wrap">
      <span className="cr-eyebrow">{r.eyebrow}</span>
      <h2 className="cr-h2">{r.title}</h2>
      <p className="cr-lead" style={{ color: 'rgba(246,239,228,.75)' }}>{r.intro}</p>
      <div className="cr-steps">
        {r.steps.map((s, i) => <div key={s.t} className="cr-step" data-testid={`cr-k-step-${i + 1}`}><h3>{s.t}</h3><p>{s.d}</p></div>)}
      </div>
    </div>
  </section>
);

const Market = ({ m }) => (
  <section id="mercado" className="cr-section cr-section-paper" data-testid="cr-k-market">
    <div className="cr-wrap">
      <span className="cr-eyebrow">{m.eyebrow}</span>
      <h2 className="cr-h2">{m.title}</h2>
      <p className="cr-lead cr-muted">{m.intro}</p>
      <div className="cr-stats">
        {m.stats.map((s) => <div key={s.v} className="cr-stat"><b>{s.v}</b><span>{s.l}</span></div>)}
      </div>
      <h3 className="cr-h3">{m.countriesTitle}</h3>
      <div className="cr-countries">
        {m.countries.map((c) => <div key={c.c} className="cr-country"><h4>{c.c}</h4><p>{c.d}</p></div>)}
      </div>
      <h3 className="cr-h3">{m.trendsTitle}</h3>
      <ul className="cr-trends">
        {m.trends.map((x) => <li key={x}><Check size={18} />{x}</li>)}
      </ul>
    </div>
  </section>
);

export default function Knowledge() {
  const { t, base } = useCR();
  const k = t.k;
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{k.head.eyebrow}</span>
          <h1 data-testid="cr-knowledge-title">{k.head.title}</h1>
          <p>{k.head.intro}</p>
          <div className="cr-k-tabs">
            {TABS.map(([id, key, Icon]) => <a key={id} href={`#${id}`} data-testid={`cr-k-tab-${id}`}><Icon size={16} />{k.tabs[key]}</a>)}
          </div>
        </div>
      </section>
      <Rules r={k.rules} />
      <Roadmap r={k.roadmap} />
      <Market m={k.market} />
      <section id="articulos" className="cr-section" data-testid="cr-k-articles">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{k.articles.eyebrow}</span>
          <h2 className="cr-h2">{k.articles.title}</h2>
          <ArticleCards />
          <div className="cr-closing" style={{ marginTop: 80 }}>
            <div><h2>{t.home.closingTitle}</h2><p>{t.home.closingText}</p></div>
            <Link to={`${base}/contacto#cita`} className="cr-btn cr-btn-dark" data-testid="cr-knowledge-cta">{t.home.cta1} <ArrowRight size={18} /></Link>
          </div>
        </div>
      </section>
    </>
  );
}
