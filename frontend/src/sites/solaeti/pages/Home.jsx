import React from 'react';
import { Link } from 'react-router-dom';
import { KeyRound, Home as HomeIcon, TrendingUp, ArrowRight, MessageCircle } from 'lucide-react';
import { useSP, waHref } from '../SolaetiApp';
import { IMG } from '../data';
import { LANG_NAMES, T } from '../i18n';
import PropertyCard from '../components/PropertyCard';

const ICONS = [KeyRound, HomeIcon, TrendingUp];
const SPOKEN = ['fr', 'es', 'en', 'nl', 'de'];

export default function Home() {
  const { t, base, properties, isSample } = useSP();
  const featured = (properties.filter((p) => p.featured).length ? properties.filter((p) => p.featured) : properties).slice(0, 3);
  return (
    <>
      <section className="sp-hero" data-testid="sp-hero">
        <video className="sp-hero-video" src="/videos/solaeti-benidorm-v2.mp4" poster="/videos/solaeti-benidorm-v2.jpg" autoPlay muted loop playsInline preload="auto" aria-label="Benidorm" data-testid="sp-hero-video" />
        <div className="sp-wrap" style={{ position: 'relative', zIndex: 1, width: '100%' }}><div className="sp-hero-in">
          <span className="sp-eyebrow">{t.hero.eyebrow}</span>
          <h1 data-testid="sp-hero-title">{t.hero.title}</h1>
          <p>{t.hero.sub}</p>
          <div className="sp-ru-badge" data-testid="sp-hero-russian-badge"><i className="sp-ru-pill">RU</i><b>{t.speakRu}</b>{t.speakRu !== T.ru.speakRu && <em>· {T.ru.speakRu}</em>}</div>
          <div className="sp-hero-btns">
            <Link to={`${base}/biens`} className="sp-btn sp-btn-terra" data-testid="sp-hero-properties-btn">{t.hero.cta1} <ArrowRight size={18} /></Link>
            <a href={waHref(t.contact.waText)} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-light" data-testid="sp-hero-wa-btn">{t.hero.cta2}</a>
          </div>
        </div></div>
      </section>

      <section id="about" className="sp-section" data-testid="sp-about">
        <div className="sp-wrap sp-about">
          <img src={IMG.about} alt="" loading="lazy" />
          <div>
            <span className="sp-eyebrow">{t.about.eyebrow}</span>
            <h2 className="sp-h2">{t.about.title}</h2>
            <p>{t.about.p1}</p><p>{t.about.p2}</p><p>{t.about.p3}</p>
            <p className="sp-quote">{t.about.quote}</p>
          </div>
        </div>
      </section>

      <section className="sp-section sp-sand" data-testid="sp-services">
        <div className="sp-wrap">
          <h2 className="sp-h2">{t.services.title}</h2>
          <div className="sp-services">
            {t.services.items.map((s, i) => { const I = ICONS[i]; return <div key={s.t} className="sp-service" data-testid={`sp-service-${i}`}><I size={34} /><h3>{s.t}</h3><p>{s.d}</p></div>; })}
          </div>
          <h3 style={{ fontSize: 30, margin: '80px 0 0' }}>{t.langs.title}</h3>
          <p className="sp-lead">{t.langs.text}</p>
          <div className="sp-langs" data-testid="sp-langs">{SPOKEN.map((l) => <span key={l}>{LANG_NAMES[l]}</span>)}</div>
        </div>
      </section>

      <section className="sp-section" data-testid="sp-featured">
        <div className="sp-wrap">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', gap: 20, flexWrap: 'wrap' }}>
            <h2 className="sp-h2" style={{ margin: 0 }}>{t.featured.title}</h2>
            <Link to={`${base}/biens`} className="sp-btn sp-btn-line" data-testid="sp-featured-all-btn">{t.featured.all} <ArrowRight size={18} /></Link>
          </div>
          <div className="sp-grid">{featured.map((p) => <PropertyCard key={p.id} p={p} />)}</div>
          {isSample && <p className="sp-note" data-testid="sp-sample-note">{t.props.exampleNote}</p>}
        </div>
      </section>

      <section className="sp-section sp-sand" data-testid="sp-areas">
        <div className="sp-wrap">
          <h2 className="sp-h2">{t.areas.title}</h2>
          <p className="sp-lead">{t.areas.intro}</p>
          <div className="sp-areas">{IMG.areas.map((a) => <div key={a.name} className="sp-area"><img src={a.img} alt={a.name} loading="lazy" /><b>{a.name}</b></div>)}</div>
        </div>
      </section>

      <section className="sp-section">
        <div className="sp-wrap">
          <div className="sp-closing" data-testid="sp-closing">
            <div><h2>{t.closing.title}</h2><p>{t.closing.text}</p></div>
            <a href={waHref(t.contact.waText)} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-terra" data-testid="sp-closing-wa-btn"><MessageCircle size={18} /> {t.closing.cta}</a>
          </div>
        </div>
      </section>
    </>
  );
}
