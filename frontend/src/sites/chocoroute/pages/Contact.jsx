import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { MessageCircle, Mail, CalendarDays } from 'lucide-react';
import { useCR, waLink } from '../ChocoRouteApp';
import { CONTACT } from '../i18n';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;
const empty = { name: '', company: '', email: '', phone: '', message: '', date: '', time: '' };

const ContactForm = ({ booking }) => {
  const { t } = useCR();
  const c = t.contact;
  const [f, setF] = useState(empty);
  const [status, setStatus] = useState('idle');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const id = booking ? 'book' : 'msg';

  const submit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    try {
      const res = await fetch(`${API}/public/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          site: 'chocoroute', name: f.name, email: f.email, phone: f.phone, company: f.company,
          message: f.message || (booking ? c.bookTitle : '-'),
          appointment: booking ? `${f.date} ${f.time} (Ecuador)` : undefined,
        }),
      });
      if (!res.ok) throw new Error();
      setStatus('ok'); setF(empty);
    } catch { setStatus('error'); }
  };

  return (
    <form className="cr-form" onSubmit={submit} data-testid={`cr-form-${id}`}>
      <div className="cr-form-row">
        <label>{c.name}<input required value={f.name} onChange={set('name')} data-testid={`cr-${id}-name`} /></label>
        <label>{c.company}<input value={f.company} onChange={set('company')} data-testid={`cr-${id}-company`} /></label>
      </div>
      <div className="cr-form-row">
        <label>{c.email}<input required type="email" value={f.email} onChange={set('email')} data-testid={`cr-${id}-email`} /></label>
        <label>{c.phone}<input value={f.phone} onChange={set('phone')} data-testid={`cr-${id}-phone`} /></label>
      </div>
      {booking && (
        <div className="cr-form-row">
          <label>{c.date}<input required type="date" min={new Date().toISOString().slice(0, 10)} value={f.date} onChange={set('date')} data-testid="cr-book-date" /></label>
          <label>{c.time}<input required type="time" min="08:00" max="19:00" value={f.time} onChange={set('time')} data-testid="cr-book-time" /></label>
        </div>
      )}
      <label>{c.message}<textarea rows={booking ? 3 : 5} required={!booking} value={f.message} onChange={set('message')} data-testid={`cr-${id}-message`} /></label>
      {status === 'ok' && <div className="cr-alert cr-alert-ok" data-testid={`cr-${id}-success`}>{booking ? c.okBook : c.ok}</div>}
      {status === 'error' && <div className="cr-alert cr-alert-err" data-testid={`cr-${id}-error`}>{c.error}</div>}
      <button type="submit" className={`cr-btn ${booking ? 'cr-btn-gold' : 'cr-btn-dark'}`} disabled={status === 'sending'} data-testid={`cr-${id}-submit`}>
        {status === 'sending' ? c.sending : booking ? c.book : c.send}
      </button>
    </form>
  );
};

export default function Contact() {
  const { t } = useCR();
  const c = t.contact;
  const { hash, key } = useLocation();
  useEffect(() => {
    if (hash === '#cita') setTimeout(() => document.getElementById('cita')?.scrollIntoView({ behavior: 'smooth' }), 150);
  }, [hash, key]);
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{c.eyebrow}</span>
          <h1 data-testid="cr-contact-title">{c.title}</h1>
          <p>{c.intro}</p>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap">
          <div className="cr-wa-cards">
            <a className="cr-wa-card" href={waLink(CONTACT.whatsappEc, c.waText)} target="_blank" rel="noopener noreferrer" data-testid="cr-wa-ecuador"><MessageCircle /><span><small>{c.whatsapp} · {c.ecuador}</small>{CONTACT.whatsappEcLabel}</span></a>
            <a className="cr-wa-card" href={waLink(CONTACT.whatsappEu, c.waText)} target="_blank" rel="noopener noreferrer" data-testid="cr-wa-europe"><MessageCircle /><span><small>{c.whatsapp} · {c.europe}</small>{CONTACT.whatsappEuLabel}</span></a>
            <a className="cr-wa-card" href={`mailto:${CONTACT.email}`} data-testid="cr-email-link"><Mail /><span><small>Email</small>{CONTACT.email}</span></a>
          </div>
          <div className="cr-contact-grid">
            <div className="cr-card"><h2>{c.formTitle}</h2><ContactForm booking={false} /></div>
            <div className="cr-card" id="cita" style={{ borderColor: 'var(--gold)' }}>
              <h2 style={{ display: 'flex', gap: 10, alignItems: 'center' }}><CalendarDays color="#c9a24a" />{c.bookTitle}</h2>
              <p className="cr-muted" style={{ margin: 0, lineHeight: 1.6 }}>{c.bookIntro}</p>
              <ContactForm booking />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
