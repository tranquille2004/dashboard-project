import React, { createContext, useContext, useEffect, useState } from 'react';
import { Routes, Route, Link, NavLink, useLocation } from 'react-router-dom';
import { Menu, X, MessageCircle } from 'lucide-react';
import URLSync from '@/components/URLSync';
import { trackVisit } from '@/utils/trackVisit';
import { T, LANGS, PHONE, PHONE_LABEL } from './i18n';
import { SAMPLE_PROPERTIES } from './data';
import Home from './pages/Home';
import Properties from './pages/Properties';
import PropertyDetail from './pages/PropertyDetail';
import Contact from './pages/Contact';
import './solaeti.css';

const BASE = window.location.pathname.startsWith('/site/solaeti') ? '/site/solaeti' : '';
const Ctx = createContext(null);
export const useSP = () => useContext(Ctx);
export const waHref = (text) => `https://wa.me/${PHONE}?text=${encodeURIComponent(text)}`;

const initialLang = () => {
  const saved = localStorage.getItem('sp_lang');
  if (LANGS.includes(saved)) return saved;
  const nav = (navigator.language || 'fr').slice(0, 2);
  return LANGS.includes(nav) ? nav : 'fr';
};

const Header = () => {
  const { t, lang, setLang } = useSP();
  const [open, setOpen] = useState(false);
  const links = [['', t.nav.home], ['/biens', t.nav.properties], ['/contact', t.nav.contact]];
  return (
    <header className="sp-header">
      <div className="sp-wrap sp-header-in">
        <Link to={BASE || '/'} className="sp-brand" data-testid="sp-brand"><b>Solaeti</b><span>Properties</span></Link>
        <button className="sp-burger" onClick={() => setOpen(!open)} data-testid="sp-menu-toggle">{open ? <X /> : <Menu />}</button>
        <nav className={`sp-nav ${open ? 'open' : ''}`}>
          {links.slice(0, 2).map(([p, l]) => <NavLink key={p} end={!p} to={BASE + p || '/'} onClick={() => setOpen(false)} data-testid={`sp-nav-${p.replace(/[/#]/g, '') || 'home'}`}>{l}</NavLink>)}
          <Link to={`${BASE}/#about`} onClick={() => setOpen(false)} data-testid="sp-nav-about">{t.nav.about}</Link>
          {links.slice(2).map(([p, l]) => <NavLink key={p} to={BASE + p} onClick={() => setOpen(false)} data-testid={`sp-nav-${p.replace(/[/#]/g, '')}`}>{l}</NavLink>)}
          <select value={lang} onChange={(e) => setLang(e.target.value)} data-testid="sp-lang-select">
            {LANGS.map((l) => <option key={l} value={l}>{l.toUpperCase()}</option>)}
          </select>
        </nav>
      </div>
    </header>
  );
};

const Footer = () => {
  const { t } = useSP();
  return (
    <footer className="sp-footer" data-testid="sp-footer">
      <div className="sp-wrap">
        <div className="sp-footer-in">
          <div><div className="sp-brand"><b>Solaeti</b><span>Properties</span></div><p style={{ marginTop: 14 }}>{t.footer.tagline}</p></div>
          <a href={`tel:+${PHONE}`} data-testid="sp-footer-phone">{PHONE_LABEL}</a>
        </div>
        <div className="sp-copy">
          <span>© {new Date().getFullYear()} Solaeti Properties · Costa Blanca, España · {t.footer.rights}</span>
          <a href="https://fworksbuilders.com" target="_blank" rel="noopener noreferrer" className="sp-by" data-testid="sp-footer-fworks"><span>{t.footer.by}</span><img src="/api/img/fworks-logo.png" alt="fworksbuilders" /></a>
        </div>
      </div>
    </footer>
  );
};

export default function SolaetiApp() {
  const location = useLocation();
  const [lang, setLangState] = useState(initialLang);
  const [real, setReal] = useState([]);
  const [loaded, setLoaded] = useState(false);
  const setLang = (l) => { localStorage.setItem('sp_lang', l); setLangState(l); };

  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/content/solaeti`).then((r) => r.json()).then((d) => setReal((d.properties || []).filter((p) => p.title && p.visible !== false))).catch(() => {}).finally(() => setLoaded(true));
  }, []);
  useEffect(() => { trackVisit('solaeti', location.pathname); }, [location.pathname]);
  useEffect(() => {
    const el = location.hash && document.getElementById(location.hash.slice(1));
    if (el) setTimeout(() => el.scrollIntoView({ behavior: 'smooth' }), 150);
    else window.scrollTo(0, 0);
  }, [location.pathname, location.hash]);
  useEffect(() => { document.documentElement.lang = lang; document.title = 'Solaeti Properties — Costa Blanca'; }, [lang]);

  const isSample = loaded && real.length === 0;
  const value = { t: T[lang], lang, setLang, base: BASE, properties: !loaded ? [] : isSample ? SAMPLE_PROPERTIES : real, isSample, loaded };

  return (
    <Ctx.Provider value={value}>
      <div className="sp-root" data-testid="solaeti-site">
        <URLSync />
        <Header />
        <main>
          <Routes>
            <Route index element={<Home />} />
            <Route path="biens" element={<Properties />} />
            <Route path="biens/:id" element={<PropertyDetail />} />
            <Route path="contact" element={<Contact />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
        <a href={waHref(T[lang].contact.waText)} target="_blank" rel="noopener noreferrer" className="sp-wa" data-testid="sp-whatsapp-float"><MessageCircle size={28} /></a>
      </div>
    </Ctx.Provider>
  );
}
