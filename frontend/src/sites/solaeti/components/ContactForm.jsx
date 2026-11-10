import React, { useState } from 'react';
import { useSP } from '../SolaetiApp';

export const ContactForm = ({ subject = '' }) => {
  const { t } = useSP();
  const c = t.contact;
  const [f, setF] = useState({ name: '', email: '', phone: '', message: subject });
  const [state, setState] = useState('');
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = async (e) => {
    e.preventDefault();
    setState('sending');
    try {
      const res = await fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/contact`, {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ site: 'solaeti', ...f }),
      });
      setState(res.ok ? 'ok' : 'error');
      if (res.ok) setF({ name: '', email: '', phone: '', message: subject });
    } catch { setState('error'); }
  };
  return (
    <form className="sp-form" onSubmit={submit} data-testid="sp-contact-form">
      <input required placeholder={c.name} value={f.name} onChange={set('name')} data-testid="sp-form-name" />
      <input required type="email" placeholder={c.email} value={f.email} onChange={set('email')} data-testid="sp-form-email" />
      <input placeholder={c.phone} value={f.phone} onChange={set('phone')} data-testid="sp-form-phone" />
      <textarea required rows={5} placeholder={c.message} value={f.message} onChange={set('message')} data-testid="sp-form-message" />
      <button type="submit" className="sp-btn sp-btn-sea" disabled={state === 'sending'} data-testid="sp-form-submit">{state === 'sending' ? c.sending : c.send}</button>
      {state === 'ok' && <p className="sp-ok" data-testid="sp-form-ok">{c.ok}</p>}
      {state === 'error' && <p className="sp-err" data-testid="sp-form-error">{c.error}</p>}
    </form>
  );
};

export default ContactForm;
