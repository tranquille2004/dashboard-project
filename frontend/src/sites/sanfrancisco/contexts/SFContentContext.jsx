import React, { createContext, useContext, useEffect, useState } from 'react';
import { translations } from '../data/translations';

const G = '/api/img/sanfrancisco/gallery/';

export const DEFAULT_CONTENT = {
  contact: {
    phone: translations.contact.phone,
    whatsapp: translations.contact.whatsapp,
    email: translations.contact.email,
    address: translations.contact.address,
  },
  prices: { escapada: '$100', familiar: '$50 / $35' },
  photos: {
    hero_caballos: G + 'caballos-portada-sm.jpg',
    hero_hospedaje: G + 'hospedaje-portada-sm.jpg',
    hero_animales: G + 'animales-portada-sm.jpg',
    hero_actividades: G + 'actividades-portada-sm.jpg',
    hero_restaurante: G + 'restaurante-portada-sm.jpg',
    quienes_somos: G + 'quienes-somos-sm.jpg',
  },
  galleries: {
    animales: [
      { src: G + 'animales-8-sm.jpg', wide: true, pos: 'center 35%' },
      { src: G + 'gallery-12.jpg' }, { src: G + 'animales-1-sm.jpg' },
      { src: G + 'animales-4-sm.jpg', pos: 'center 20%' }, { src: G + 'gallery-19.jpg' },
      { src: G + 'animales-2-sm.jpg' }, { src: G + 'animales-5-sm.jpg', pos: 'center 80%' },
      { src: G + 'gallery-20.jpg' }, { src: G + 'animales-3-sm.jpg' },
      { src: G + 'animales-6-sm.jpg' }, { src: G + 'animales-7-sm.jpg' },
    ],
    restaurante: [1, 2, 3, 4, 5, 6, 7].map((n) => ({ src: `${G}restaurante-${n}-sm.jpg` })),
    galeria: Array.from({ length: 94 }, (_, i) => ({ src: `${G}gallery-${String(i + 1).padStart(2, '0')}.jpg` })),
  },
};

export const mergeContent = (saved = {}) => ({
  contact: { ...DEFAULT_CONTENT.contact, ...(saved.contact || {}) },
  prices: { ...DEFAULT_CONTENT.prices, ...(saved.prices || {}) },
  photos: { ...DEFAULT_CONTENT.photos, ...(saved.photos || {}) },
  galleries: { ...DEFAULT_CONTENT.galleries, ...(saved.galleries || {}) },
});

// Apply saved contact info to the shared translations object used across all pages
const applyContact = (c) => {
  const digits = (c.whatsapp || '').replace(/\D/g, '');
  Object.assign(translations.contact, {
    phone: c.phone, whatsapp: c.whatsapp, email: c.email, address: c.address, addressShort: c.address,
    ...(digits ? { whatsappLink: `https://wa.me/${digits}` } : {}),
  });
};

const Ctx = createContext(DEFAULT_CONTENT);
export const useSFContent = () => useContext(Ctx);

export const SFContentProvider = ({ children }) => {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  useEffect(() => {
    fetch(`${process.env.REACT_APP_BACKEND_URL}/api/public/content/sanfrancisco`)
      .then((r) => r.json())
      .then((saved) => { const merged = mergeContent(saved); applyContact(merged.contact); setContent(merged); })
      .catch(() => {});
  }, []);
  return <Ctx.Provider value={content}><React.Fragment key={content === DEFAULT_CONTENT ? 'default' : 'saved'}>{children}</React.Fragment></Ctx.Provider>;
};
