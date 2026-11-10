import React, { useState } from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, MessageCircle } from 'lucide-react';
import { useSP, waHref } from '../SolaetiApp';
import { fmtPrice } from '../data';
import ContactForm from '../components/ContactForm';

export default function PropertyDetail() {
  const { id } = useParams();
  const { t, base, properties, isSample, lang, loaded } = useSP();
  const [i, setI] = useState(0);
  const p = properties.find((x) => x.id === id);
  if (!loaded) return <div style={{ minHeight: '70vh' }} />;
  if (!p) return <Navigate to={`${base}/biens`} replace />;
  const title = p.titles?.[lang] || p.title;
  const subject = `${t.contact.about} ${p.ref || ''} – ${title} (${p.town})`;
  const facts = [[p.bedrooms, t.props.bedrooms], [p.bathrooms, t.props.bathrooms], [p.built, t.props.built], [p.plot, t.props.plot]].filter(([v]) => v > 0);
  return (
    <section className="sp-section" style={{ paddingTop: 50 }}>
      <div className="sp-wrap">
        <Link to={`${base}/biens`} className="sp-btn sp-btn-line" style={{ marginBottom: 30 }} data-testid="sp-detail-back"><ArrowLeft size={16} /> {t.props.back}</Link>
        <div className="sp-detail">
          <div>
            {p.photos?.[i] && <img className="sp-gallery-main" src={p.photos[i]} alt={title} data-testid="sp-detail-photo" />}
            {p.photos?.length > 1 && <div className="sp-thumbs">{p.photos.map((ph, k) => <button key={ph} className={k === i ? 'on' : ''} onClick={() => setI(k)} data-testid={`sp-detail-thumb-${k}`}><img src={ph} alt="" /></button>)}</div>}
            {p.description && <p className="sp-desc" data-testid="sp-detail-description">{p.description}</p>}
          </div>
          <aside className="sp-box">
            <small className="sp-eyebrow">{t.types[p.type] || p.type} · {p.town}{isSample ? ` · ${t.props.example}` : ''}</small>
            <h1 style={{ fontSize: 38, margin: '0 0 10px', lineHeight: 1.1 }} data-testid="sp-detail-title">{title}</h1>
            <div className="sp-price" data-testid="sp-detail-price">{fmtPrice(p.price)}</div>
            {p.ref && <p style={{ color: 'var(--muted)', fontSize: 14 }}>{t.props.ref} {p.ref}</p>}
            <div className="sp-facts">{facts.map(([v, l]) => <div key={l}><b>{v}</b><span>{l}</span></div>)}</div>
            <a href={waHref(subject)} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-terra" style={{ width: '100%', justifyContent: 'center', marginBottom: 20 }} data-testid="sp-detail-wa-btn"><MessageCircle size={18} /> {t.contact.wa}</a>
            <h3 style={{ fontSize: 24, margin: '0 0 12px' }}>{t.props.enquire}</h3>
            <ContactForm subject={subject} />
          </aside>
        </div>
      </div>
    </section>
  );
}
