import React, { useEffect, useState } from 'react';
import { Trash2, Upload, Save, ImagePlus, Loader2 } from 'lucide-react';
import { DEFAULT_CONTENT, mergeContent } from '../contexts/SFContentContext';
import { API_BASE } from '@/utils/apiBase';

const API = API_BASE;

const toImgSrc = (u) => {
  if (!u) return u;
  if (u.startsWith('/api/images/')) return '/api/img/' + u.slice(12);
  if (u.startsWith('/images/')) return '/api/img/' + u.slice(8);
  return u;
};

const PHOTO_LABELS = {
  hero_caballos: 'Caballos — foto grande arriba',
  hero_hospedaje: 'Hospedaje — foto grande arriba',
  hero_animales: 'Animales — foto grande arriba',
  hero_actividades: 'Actividades — foto grande arriba',
  hero_restaurante: 'Restaurante — foto grande arriba',
  quienes_somos: 'Quiénes Somos — foto principal',
};
const GALLERY_LABELS = { animales: 'Animales — galería de fotos', restaurante: 'Restaurante — "Nuestros Platos"', galeria: 'Página Galería' };

const Field = ({ label, value, onChange, testId }) => (
  <label className="block">
    <span className="block text-sm font-medium text-gray-700 mb-1">{label}</span>
    <input value={value} onChange={(e) => onChange(e.target.value)} className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 outline-none" data-testid={testId} />
  </label>
);

const Card = ({ title, hint, children }) => (
  <section className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 mb-6">
    <h2 className="text-xl font-bold text-gray-900">{title}</h2>
    {hint && <p className="text-sm text-gray-500 mt-1 mb-5">{hint}</p>}
    {children}
  </section>
);

// Editor for photos, contact data and prices shown on the public San Francisco site
export const SFContentEditor = ({ section, uploadImage, showToast }) => {
  const [content, setContent] = useState(DEFAULT_CONTENT);
  const [busy, setBusy] = useState('');

  useEffect(() => {
    fetch(`${API}/public/content/sanfrancisco`).then((r) => r.json()).then((s) => setContent(mergeContent(s))).catch(() => {});
  }, []);

  const save = async (next) => {
    setBusy('save');
    try {
      const res = await fetch(`${API}/site-admin/content`, {
        method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next),
      });
      if (!res.ok) throw new Error();
      setContent(next);
      showToast('Guardado. Ya se ve en la página web.');
    } catch { showToast('No se pudo guardar', 'error'); }
    setBusy('');
  };

  const upload = async (file, key) => {
    setBusy(key);
    const url = await uploadImage(file, 'sanfrancisco');
    setBusy('');
    return url ? toImgSrc(url) : null;
  };

  const replacePhoto = async (key, file) => {
    const src = await upload(file, key);
    if (src) save({ ...content, photos: { ...content.photos, [key]: src } });
  };

  const addToGallery = async (g, files) => {
    const added = [];
    for (const f of files) { const src = await upload(f, g); if (src) added.push({ src }); }
    if (added.length) save({ ...content, galleries: { ...content.galleries, [g]: [...content.galleries[g], ...added] } });
  };

  const removeFromGallery = (g, idx) => {
    if (!window.confirm('¿Eliminar esta foto de la página web?')) return;
    save({ ...content, galleries: { ...content.galleries, [g]: content.galleries[g].filter((_, i) => i !== idx) } });
  };

  const setField = (group, key, val) => setContent({ ...content, [group]: { ...content[group], [key]: val } });

  if (section === 'info') {
    return (
      <>
        <Card title="Datos de contacto" hint="Se muestran en el pie de página, en Contacto y en los botones de WhatsApp.">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Teléfono" value={content.contact.phone} onChange={(v) => setField('contact', 'phone', v)} testId="sf-edit-phone" />
            <Field label="WhatsApp (con código de país, ej. +593 99 906 0566)" value={content.contact.whatsapp} onChange={(v) => setField('contact', 'whatsapp', v)} testId="sf-edit-whatsapp" />
            <Field label="Correo electrónico" value={content.contact.email} onChange={(v) => setField('contact', 'email', v)} testId="sf-edit-email" />
            <Field label="Dirección" value={content.contact.address} onChange={(v) => setField('contact', 'address', v)} testId="sf-edit-address" />
          </div>
        </Card>
        <Card title="Precios de hospedaje" hint="Escriba el precio tal como debe aparecer, por ejemplo: $100">
          <div className="grid md:grid-cols-2 gap-4">
            <Field label="Escapada Real en Pareja" value={content.prices.escapada} onChange={(v) => setField('prices', 'escapada', v)} testId="sf-edit-price-escapada" />
            <Field label="Aventura Familiar (adultos / niños)" value={content.prices.familiar} onChange={(v) => setField('prices', 'familiar', v)} testId="sf-edit-price-familiar" />
          </div>
        </Card>
        <button onClick={() => save(content)} disabled={busy === 'save'} className="inline-flex items-center gap-2 px-6 py-3 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 disabled:opacity-60" data-testid="sf-edit-save-info">
          {busy === 'save' ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Guardar cambios
        </button>
      </>
    );
  }

  return (
    <>
      <Card title="Fotos principales de cada página" hint="Pulse «Cambiar foto» para reemplazar una foto. Las fotos se optimizan automáticamente para que carguen rápido.">
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {Object.keys(PHOTO_LABELS).map((key) => (
            <div key={key} className="border border-gray-200 rounded-lg overflow-hidden" data-testid={`sf-photo-${key}`}>
              <img src={content.photos[key]} alt={PHOTO_LABELS[key]} className="w-full h-40 object-cover bg-gray-100" />
              <div className="p-3">
                <p className="text-sm font-semibold text-gray-800 mb-2">{PHOTO_LABELS[key]}</p>
                <label className="inline-flex items-center gap-2 px-3 py-2 bg-gray-900 text-white text-sm rounded-md cursor-pointer hover:bg-gray-700">
                  {busy === key ? <Loader2 className="animate-spin" size={16} /> : <Upload size={16} />} Cambiar foto
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && replacePhoto(key, e.target.files[0])} data-testid={`sf-photo-${key}-input`} />
                </label>
              </div>
            </div>
          ))}
        </div>
      </Card>
      {Object.keys(GALLERY_LABELS).map((g) => (
        <Card key={g} title={`${GALLERY_LABELS[g]} (${content.galleries[g].length} fotos)`} hint="Agregue fotos nuevas o elimine las que ya no quiere mostrar.">
          <label className="inline-flex items-center gap-2 px-4 py-2 mb-5 bg-red-600 text-white text-sm font-semibold rounded-md cursor-pointer hover:bg-red-700">
            {busy === g ? <Loader2 className="animate-spin" size={16} /> : <ImagePlus size={16} />} Agregar fotos
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files.length && addToGallery(g, Array.from(e.target.files))} data-testid={`sf-gallery-${g}-input`} />
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
            {content.galleries[g].map((ph, i) => (
              <div key={ph.src + i} className="relative group" data-testid={`sf-gallery-${g}-item-${i}`}>
                <img src={ph.src} alt="" loading="lazy" className="w-full h-28 object-cover rounded-md bg-gray-100" />
                <button onClick={() => removeFromGallery(g, i)} className="absolute top-1 right-1 p-1.5 bg-white/90 text-red-600 rounded-md shadow hover:bg-red-600 hover:text-white" title="Eliminar" data-testid={`sf-gallery-${g}-delete-${i}`}><Trash2 size={15} /></button>
              </div>
            ))}
          </div>
        </Card>
      ))}
    </>
  );
};

export default SFContentEditor;
