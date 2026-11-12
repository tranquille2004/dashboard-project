import React from 'react';
import { MessageCircle, Phone } from 'lucide-react';
import { useSP, waHref } from '../SolaetiApp';
import { PHONE, PHONE_LABEL, T } from '../i18n';
import ContactForm from '../components/ContactForm';

export default function Contact() {
  const { t } = useSP();
  const c = t.contact;
  return (
    <>
      <section className="sp-page-head">
        <div className="sp-wrap"><h1 data-testid="sp-contact-title">{c.title}</h1><p className="sp-lead">{c.intro}</p></div>
      </section>
      <section className="sp-section" style={{ paddingTop: 60 }}>
        <div className="sp-wrap sp-contact">
          <div>
            <h2 className="sp-h2" style={{ fontSize: 36 }}>Solaeti Properties</h2>
            <p className="sp-lead">Costa Blanca, España</p>
            <div className="sp-ru-badge sp-ru-badge-dark" data-testid="sp-contact-russian-badge"><i className="sp-ru-pill">RU</i><b>{t.speakRu}</b>{t.speakRu !== T.ru.speakRu && <em>· {T.ru.speakRu}</em>}</div>
            <div className="sp-contact-links">
              <a href={waHref(c.waText)} target="_blank" rel="noopener noreferrer" className="sp-btn sp-btn-terra" data-testid="sp-contact-wa"><MessageCircle size={18} /> {c.wa} · {PHONE_LABEL}</a>
              <a href={`tel:+${PHONE}`} className="sp-btn sp-btn-line" data-testid="sp-contact-call"><Phone size={18} /> {c.call} · {PHONE_LABEL}</a>
            </div>
          </div>
          <div style={{ background: 'var(--sand)', borderRadius: 22, padding: 32 }}><ContactForm /></div>
        </div>
      </section>
    </>
  );
}
