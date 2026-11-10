import React, { useEffect, useState } from 'react';
import { LogOut, Plus, Trash2, Save, Upload, Loader2, Star, Home as HomeIcon, Inbox, ArrowLeft } from 'lucide-react';
import { useSiteAdmin } from '@/contexts/SiteAdminContext';
import { API_BASE } from '@/utils/apiBase';

const toImg = (u) => (u?.startsWith('/images/') ? '/api/img/' + u.slice(8) : u?.startsWith('/api/images/') ? '/api/img/' + u.slice(12) : u);
const input = 'w-full px-4 py-3 border border-stone-300 rounded-lg focus:ring-2 focus:ring-teal-600 outline-none';
const TYPES = [['villa', 'Villa'], ['apartment', 'Appartement'], ['townhouse', 'Maison de ville'], ['land', 'Terrain'], ['commercial', 'Local commercial']];
const STATUS = [['sale', 'À vendre'], ['reserved', 'Réservé'], ['sold', 'Vendu']];
const NEW = () => ({ id: `p${Date.now()}`, ref: '', title: '', type: 'villa', town: '', price: '', bedrooms: '', bathrooms: '', built: '', plot: '', status: 'sale', featured: false, visible: true, description: '', photos: [] });

const Field = ({ label, children }) => <label className="block"><span className="text-sm font-semibold text-stone-600">{label}</span><div className="mt-1">{children}</div></label>;

const Editor = ({ p, onChange, onBack, onDelete }) => {
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => onChange({ ...p, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.type === 'number' ? (e.target.value === '' ? '' : +e.target.value) : e.target.value });
  const upload = async (files) => {
    setBusy(true);
    const urls = [];
    for (const file of files) {
      const fd = new FormData(); fd.append('file', file);
      const res = await fetch(`${API_BASE}/site-admin/upload?folder=properties`, { method: 'POST', credentials: 'include', body: fd });
      if (res.ok) { const d = await res.json(); urls.push(toImg(d.path || d.url)); }
    }
    setBusy(false);
    onChange({ ...p, photos: [...p.photos, ...urls] });
  };
  const movePhoto = (k) => onChange({ ...p, photos: [p.photos[k], ...p.photos.filter((_, j) => j !== k)] });
  return (
    <div className="bg-white rounded-xl border border-stone-200 p-6 space-y-5" data-testid="sp-admin-editor">
      <button onClick={onBack} className="flex items-center gap-2 text-teal-700 font-semibold" data-testid="sp-admin-back"><ArrowLeft size={16} /> Retour à la liste</button>
      <div className="grid sm:grid-cols-2 gap-4">
        <Field label="Titre"><input className={input} value={p.title} onChange={set('title')} data-testid="sp-admin-title" /></Field>
        <Field label="Référence"><input className={input} value={p.ref} onChange={set('ref')} data-testid="sp-admin-ref" /></Field>
        <Field label="Type"><select className={input} value={p.type} onChange={set('type')} data-testid="sp-admin-type">{TYPES.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
        <Field label="Localité"><input className={input} value={p.town} onChange={set('town')} placeholder="ex. Altea" data-testid="sp-admin-town" /></Field>
        <Field label="Prix (€)"><input type="number" className={input} value={p.price} onChange={set('price')} data-testid="sp-admin-price" /></Field>
        <Field label="Statut"><select className={input} value={p.status} onChange={set('status')} data-testid="sp-admin-status">{STATUS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
        <Field label="Chambres"><input type="number" className={input} value={p.bedrooms} onChange={set('bedrooms')} data-testid="sp-admin-bedrooms" /></Field>
        <Field label="Salles de bain"><input type="number" className={input} value={p.bathrooms} onChange={set('bathrooms')} data-testid="sp-admin-bathrooms" /></Field>
        <Field label="m² construits"><input type="number" className={input} value={p.built} onChange={set('built')} data-testid="sp-admin-built" /></Field>
        <Field label="m² terrain"><input type="number" className={input} value={p.plot} onChange={set('plot')} data-testid="sp-admin-plot" /></Field>
      </div>
      <Field label="Description"><textarea rows={6} className={input} value={p.description} onChange={set('description')} data-testid="sp-admin-description" /></Field>
      <div className="flex flex-wrap gap-6">
        <label className="flex items-center gap-2"><input type="checkbox" checked={p.featured} onChange={set('featured')} data-testid="sp-admin-featured" /> À la une (page d'accueil)</label>
        <label className="flex items-center gap-2"><input type="checkbox" checked={p.visible !== false} onChange={set('visible')} data-testid="sp-admin-visible" /> Visible sur le site</label>
      </div>
      <div>
        <p className="text-sm font-semibold text-stone-600 mb-2">Photos (la première est la photo principale)</p>
        <div className="flex flex-wrap gap-3">
          {p.photos.map((ph, k) => (
            <div key={ph} className="relative w-32 h-24 rounded-lg overflow-hidden border-2" style={{ borderColor: k === 0 ? '#c8643b' : '#e7e5e4' }} data-testid={`sp-admin-photo-${k}`}>
              <img src={ph} alt="" className="w-full h-full object-cover" />
              <div className="absolute bottom-1 right-1 flex gap-1">
                {k > 0 && <button onClick={() => movePhoto(k)} title="Photo principale" className="bg-white/90 rounded p-1" data-testid={`sp-admin-photo-main-${k}`}><Star size={14} /></button>}
                <button onClick={() => onChange({ ...p, photos: p.photos.filter((_, j) => j !== k) })} className="bg-white/90 rounded p-1 text-red-600" data-testid={`sp-admin-photo-delete-${k}`}><Trash2 size={14} /></button>
              </div>
            </div>
          ))}
          <label className="w-32 h-24 rounded-lg border-2 border-dashed border-stone-300 flex flex-col items-center justify-center cursor-pointer text-stone-500 text-sm" data-testid="sp-admin-photo-upload">
            {busy ? <Loader2 className="animate-spin" /> : <><Upload size={18} /> Ajouter</>}
            <input type="file" accept="image/*" multiple className="hidden" onChange={(e) => e.target.files.length && upload([...e.target.files])} data-testid="sp-admin-photo-input" />
          </label>
        </div>
      </div>
      <button onClick={onDelete} className="flex items-center gap-2 text-red-600 font-semibold" data-testid="sp-admin-delete"><Trash2 size={16} /> Supprimer ce bien</button>
    </div>
  );
};

const InboxList = () => {
  const [items, setItems] = useState(null);
  useEffect(() => { fetch(`${API_BASE}/site-admin/submissions`, { credentials: 'include' }).then((r) => r.json()).then(setItems).catch(() => setItems([])); }, []);
  if (!items) return <Loader2 className="animate-spin" />;
  if (!items.length) return <p className="text-stone-500" data-testid="sp-admin-inbox-empty">Aucun message pour le moment.</p>;
  return <div className="space-y-3">{items.map((m, i) => (
    <div key={i} className="bg-white border border-stone-200 rounded-xl p-5" data-testid={`sp-admin-inbox-item-${i}`}>
      <div className="flex flex-wrap justify-between gap-2"><b>{m.name}</b><span className="text-sm text-stone-500">{(m.submitted_at || '').slice(0, 16).replace('T', ' ')}</span></div>
      <p className="text-sm text-stone-600 mt-1">{m.email}{m.phone ? ` · ${m.phone}` : ''}</p>
      <p className="mt-2 whitespace-pre-line">{m.message}</p>
    </div>))}</div>;
};

export default function SolaetiAdmin() {
  const { logout } = useSiteAdmin();
  const [tab, setTab] = useState('props');
  const [content, setContent] = useState({ properties: [] });
  const [editing, setEditing] = useState(null);
  const [msg, setMsg] = useState('');
  const [busy, setBusy] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);

  useEffect(() => {
    let alive = true;
    fetch(`${API_BASE}/public/content/solaeti`).then((r) => { if (!r.ok) throw new Error(); return r.json(); })
      .then((d) => { if (alive) { setContent({ ...d, properties: d.properties || [] }); setLoaded(true); } })
      .catch(() => alive && setLoadError(true));
    return () => { alive = false; };
  }, []);
  const props = content.properties;
  const current = props.find((p) => p.id === editing);
  const update = (p) => setContent({ ...content, properties: props.map((x) => (x.id === p.id ? p : x)) });
  const save = async () => {
    setBusy(true);
    const res = await fetch(`${API_BASE}/site-admin/content`, { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(content) });
    setBusy(false);
    setMsg(res.ok ? 'Enregistré — visible immédiatement sur le site.' : "Échec de l'enregistrement.");
    setTimeout(() => setMsg(''), 3000);
  };
  const add = () => { const p = NEW(); setContent({ ...content, properties: [p, ...props] }); setEditing(p.id); };

  return (
    <div className="min-h-screen bg-stone-50" data-testid="sp-admin">
      <header className="bg-[#0e5e6f] text-white">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <b className="text-lg">Solaeti Properties — Administration</b>
          <button onClick={logout} className="flex items-center gap-2 text-sm" data-testid="sp-admin-logout"><LogOut size={16} /> Déconnexion</button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8 space-y-6">
        <div className="flex flex-wrap gap-2">
          {[['props', 'Nos biens', HomeIcon], ['inbox', 'Messages', Inbox]].map(([k, l, I]) => (
            <button key={k} onClick={() => setTab(k)} className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${tab === k ? 'bg-[#0e5e6f] text-white' : 'bg-white border border-stone-200'}`} data-testid={`sp-admin-tab-${k}`}><I size={16} /> {l}</button>
          ))}
        </div>
        {loadError && <p className="text-red-600 font-semibold" data-testid="sp-admin-load-error">Impossible de charger les biens. Rechargez la page.</p>}
        {tab === 'props' && !loaded && !loadError && <Loader2 className="animate-spin" />}
        {tab === 'props' && loaded && (current ? (
          <Editor p={current} onChange={update} onBack={() => setEditing(null)} onDelete={() => { if (window.confirm('Supprimer ce bien ?')) { setContent({ ...content, properties: props.filter((x) => x.id !== current.id) }); setEditing(null); } }} />
        ) : (
          <div className="space-y-3 pb-6">
            <p className="text-sm text-stone-500 pt-2">Tant qu'aucun bien n'est enregistré, le site affiche 4 exemples marqués « Exemple ».</p>
            <button onClick={add} className="flex items-center gap-2 px-4 py-2 rounded-lg bg-[#c8643b] text-white font-semibold" data-testid="sp-admin-add"><Plus size={16} /> Ajouter un bien</button>
            {props.map((p) => (
              <button key={p.id} onClick={() => setEditing(p.id)} className="w-full flex items-center gap-4 bg-white border border-stone-200 rounded-xl p-3 text-left hover:border-teal-600" data-testid={`sp-admin-item-${p.id}`}>
                <div className="w-20 h-14 rounded-lg bg-stone-100 overflow-hidden flex-shrink-0">{p.photos[0] && <img src={p.photos[0]} alt="" className="w-full h-full object-cover" />}</div>
                <div className="flex-1"><b>{p.title || '(sans titre)'}</b><p className="text-sm text-stone-500">{p.town} · {p.price ? `${Number(p.price).toLocaleString('fr-FR')} €` : '—'} · {STATUS.find((s) => s[0] === p.status)?.[1]}{p.visible === false ? ' · masqué' : ''}</p></div>
              </button>
            ))}
          </div>
        ))}
        {tab === 'inbox' && <InboxList />}
        {tab === 'props' && loaded && (
          <div className="sticky bottom-4 flex items-center gap-4">
            <button onClick={save} disabled={busy} className="flex items-center gap-2 px-6 py-3 rounded-lg bg-[#0e5e6f] text-white font-semibold shadow-lg" data-testid="sp-admin-save">{busy ? <Loader2 size={16} className="animate-spin" /> : <Save size={16} />} Enregistrer</button>
            {msg && <span className="font-semibold text-teal-700" data-testid="sp-admin-msg">{msg}</span>}
          </div>
        )}
      </main>
    </div>
  );
}
