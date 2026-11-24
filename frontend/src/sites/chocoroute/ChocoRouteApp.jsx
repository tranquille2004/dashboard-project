import React, { createContext, useContext, useEffect, useState } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle, ClipboardCheck } from 'lucide-react';
import URLSync from '@/components/URLSync';
import { trackVisit } from '@/utils/trackVisit';
import { T as BASE_T, LANGS, CONTACT } from './i18n';
import { EXTRA } from './i18n-extra';
import About from './pages/About';
import Faq from './pages/Faq';
import Knowledge from './pages/Knowledge';
import Article from './pages/Article';
import CheckPage from './pages/CheckPage';
import { KNOWLEDGE } from './knowledge';
import { HOME2 } from './i18n-home2';
import './chocoroute.css';
import Home from './pages/Home';
import Services from './pages/Services';
import Pricing from './pages/Pricing';
import Contact from './pages/Contact';

const BASE = window.location.pathname.startsWith('/site/chocoroute') ? '/site/chocoroute' : '';
const T = Object.fromEntries(Object.entries(BASE_T).map(([k, v]) => [k, { ...v, ...EXTRA[k], k: KNOWLEDGE[k], h2: HOME2[k], nav: { ...v.nav, ...EXTRA[k].nav } }]));

export const DEFAULT_CR = {
  trips: [{ date: '2027-01-15' }, { date: '2027-07-15' }],
  about: { photo: '', name: '' },
  prices: { setup: '', samples: '' },
};
const mergeCR = (s = {}) => ({ trips: s.trips?.length ? s.trips : DEFAULT_CR.trips, about: { ...DEFAULT_CR.about, ...(s.about || {}) }, prices: { ...DEFAULT_CR.prices, ...(s.prices || {}) }, stories: s.stories || [] });
const Ctx = createContext(null);
export const useCR = () => useContext(Ctx);

const detectLang = () => {
  const saved = localStorage.getItem('cr_lang');
  if (saved && T[saved]) return saved;
  const b = (navigator.language || 'es').slice(0, 2);
  return T[b] ? b : 'es';
};

export const waLink = (num, text) => `https://wa.me/${num}?text=${encodeURIComponent(text)}`;
export const CallLink = ({ children, ...props }) => {
  const { t, wa } = useCR();
  return <a href={waLink(wa, t.contact.waCall)} target="_blank" rel="noopener noreferrer" {...props}>{children}</a>;
};

const Header = () => {
  const { t, lang, setLang } = useCR();
  const [open, setOpen] = useState(false);
  const links = [['', t.nav.home], ['/servicios', t.nav.services], ['/tarifas', t.nav.pricing], ['/conocimiento', t.nav.knowledge], ['/sobre-nosotros', t.nav.about], ['/preguntas', t.nav.faq], ['/contacto', t.nav.contact]];
  return (
    <header className="cr-header" data-testid="cr-header">
      <div className="cr-wrap cr-header-inner">
        <Link to={BASE || '/'} className="cr-brand" data-testid="cr-logo-link">
          <img src="/api/img/chocoroute/emblem.png" alt="" className="cr-emblem" />
          <span><b>Choco</b><i>Route</i></span>
        </Link>
        <nav className={`cr-nav ${open ? 'is-open' : ''}`}>
          {links.map(([p, label]) => (
            <NavLink key={p} end={!p} to={BASE + p || '/'} onClick={() => setOpen(false)} data-testid={`cr-nav-${p.replace('/', '') || 'home'}`}>{label}</NavLink>
          ))}
          <NavLink to={`${BASE}/exportcheck`} onClick={() => setOpen(false)} className="cr-nav-check" data-testid="cr-nav-exportcheck"><ClipboardCheck size={16} /> Exportcheck</NavLink>
          <select value={lang} onChange={(e) => setLang(e.target.value)} className="cr-lang" data-testid="cr-lang-select" aria-label="Language">
            {LANGS.map((l) => <option key={l.code} value={l.code}>{l.label}</option>)}
          </select>
          <CallLink onClick={() => setOpen(false)} className="cr-btn cr-btn-gold cr-btn-sm" data-testid="cr-nav-cta">{t.nav.cta}</CallLink>
        </nav>
        <button className="cr-burger" onClick={() => setOpen(!open)} aria-label="Menu" data-testid="cr-menu-toggle">{open ? <X /> : <Menu />}</button>
      </div>
    </header>
  );
};

const Footer = () => {
  const { t } = useCR();
  return (
    <footer className="cr-footer" data-testid="cr-footer">
      <div className="cr-wrap cr-footer-inner">
        <div>
          <div className="cr-brand cr-brand-light"><img src="/api/img/chocoroute/emblem.png" alt="" className="cr-emblem" /><span><b>Choco</b><i>Route</i></span></div>
          <p className="cr-muted">{t.footer.tagline}</p>
        </div>
        <div className="cr-footer-contact">
          <a href={waLink(CONTACT.whatsappEc, t.contact.waText)} target="_blank" rel="noopener noreferrer">{t.contact.ecuador}: {CONTACT.whatsappEcLabel}</a>
          <a href={waLink(CONTACT.whatsappEu, t.contact.waText)} target="_blank" rel="noopener noreferrer">{t.contact.europe}: {CONTACT.whatsappEuLabel}</a>
          <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </div>
      </div>
      <div className="cr-wrap cr-copy">
        <span data-testid="cr-footer-ruc">© {new Date().getFullYear()} ChocoRoute · RUC: {CONTACT.ruc} · Santo Domingo, Ecuador · {t.footer.rights}</span>
        <a href="https://fworksbuilders.com" target="_blank" rel="noopener noreferrer" className="cr-by" data-testid="cr-footer-fworks">
          <span>{t.footer.by}</span><img src="/api/img/fworks-logo.png" alt="fworksbuilders" />
        </a>
      </div>
    </footer>
  );
};

export default function ChocoRouteApp() {
  const [lang, setLangState] = useState(detectLang);
  const location = useLocation();
  const setLang = (l) => { setLangState(l); localStorage.setItem('cr_lang', l); };
  const [content, setContent] = useState(DEFAULT_CR);
  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/content/chocoroute`).then((r) => r.json()).then((d) => setContent(mergeCR(d))).catch(() => {});
  }, []);
  const [wa, setWa] = useState(() => sessionStorage.getItem('cr_wa') || CONTACT.whatsappEc);
  useEffect(() => {
    if (sessionStorage.getItem('cr_wa')) return;
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/geo`).then((r) => r.json()).then((g) => {
      if (g.europe === null) return;
      const n = g.europe ? CONTACT.whatsappEu : CONTACT.whatsappEc;
      sessionStorage.setItem('cr_wa', n); setWa(n);
    }).catch(() => {});
  }, []);

  useEffect(() => { trackVisit('chocoroute', location.pathname); }, [location.pathname]);
  useEffect(() => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 150);
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash, location.key]);
  useEffect(() => {
    document.title = 'ChocoRoute — Export Consultant Ecuador · Europe';
    document.documentElement.lang = lang;
    const icon = document.querySelector("link[rel='icon']");
    if (icon) icon.href = '/api/img/chocoroute/favicon.png';
  }, [lang]);

  return (
    <Ctx.Provider value={{ t: T[lang], lang, setLang, base: BASE, content, wa }}>
      <div className="cr-root" data-testid="chocoroute-site">
        <URLSync />
        <Header />
        <main>
          <Routes>
            <Route index element={<Home />} />
            <Route path="servicios" element={<Services />} />
            <Route path="tarifas" element={<Pricing />} />
            <Route path="contacto" element={<Contact />} />
            <Route path="sobre-nosotros" element={<About />} />
            <Route path="sobre-mi" element={<About />} />
            <Route path="conocimiento" element={<Knowledge />} />
            <Route path="conocimiento/:slug" element={<Article />} />
            <Route path="preguntas" element={<Faq />} />
            <Route path="exportcheck" element={<CheckPage />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <a href={waLink(wa, T[lang].contact.waText)} target="_blank" rel="noopener noreferrer" className="cr-wa-float" aria-label="WhatsApp" data-testid="cr-whatsapp-float"><MessageCircle size={28} /></a>
      </div>
    </Ctx.Provider>
  );
}
