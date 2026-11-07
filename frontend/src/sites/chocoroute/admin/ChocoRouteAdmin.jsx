import React, { useEffect, useState } from 'react';
import { LogOut, User, Tag, Inbox, Save, Upload, Loader2, MessageSquareQuote, Plus, Trash2 } from 'lucide-react';
import { useSiteAdmin } from '@/contexts/SiteAdminContext';
import { API_BASE } from '@/utils/apiBase';

const EMPTY = { trips: [{ date: '2027-01-15' }, { date: '2027-07-15' }], about: { photo: '', name: '' }, prices: { setup: '', samples: '' }, stories: [] };
const TABS = [['about', 'Over ons', User], ['prices', 'Prijzen', Tag], ['stories', 'Klantverhalen', MessageSquareQuote], ['inbox', 'Aanvragen', Inbox]];

const StoriesEditor = ({ c, setC }) => {
  const set = (i, k, v) => setC({ ...c, stories: c.stories.map((x, j) => (j === i ? { ...x, [k]: v } : x)) });
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
      <h2 className="text-xl font-bold">Klantverhalen</h2>
      <p className="text-sm text-gray-500">Zolang hier niets staat, toont de website 3 voorbeeldverhalen met het label "Voorbeeld". Zodra je een echt verhaal opslaat, verschijnen alleen jouw verhalen.</p>
      {c.stories.map((x, i) => (
        <div key={i} className="border border-gray-200 rounded-lg p-4 space-y-3" data-testid={`cr-admin-story-${i}`}>
          <div className="grid sm:grid-cols-3 gap-3">
            <input value={x.name} placeholder="Naam" onChange={(e) => set(i, 'name', e.target.value)} className={input} data-testid={`cr-admin-story-name-${i}`} />
            <input value={x.company} placeholder="Bedrijf" onChange={(e) => set(i, 'company', e.target.value)} className={input} data-testid={`cr-admin-story-company-${i}`} />
            <input value={x.city} placeholder="Stad" onChange={(e) => set(i, 'city', e.target.value)} className={input} data-testid={`cr-admin-story-city-${i}`} />
          </div>
          <textarea value={x.text} rows={3} placeholder="Verhaal" onChange={(e) => set(i, 'text', e.target.value)} className={input} data-testid={`cr-admin-story-text-${i}`} />
          <button onClick={() => setC({ ...c, stories: c.stories.filter((_, j) => j !== i) })} className="flex items-center gap-2 text-red-600 text-sm font-semibold" data-testid={`cr-admin-story-delete-${i}`}><Trash2 size={16} /> Verwijderen</button>
        </div>
      ))}
      <button onClick={() => setC({ ...c, stories: [...c.stories, { name: '', company: '', city: '', text: '' }] })} className="flex items-center gap-2 text-amber-700 font-semibold" data-testid="cr-admin-story-add"><Plus size={16} /> Verhaal toevoegen</button>
    </div>
  );
};
const toImg = (u) => (u?.startsWith('/images/') ? '/api/img/' + u.slice(8) : u?.startsWith('/api/images/') ? '/api/img/' + u.slice(12) : u);
const input = 'w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-amber-500 outline-none';

const Inbox_ = () => {
  const [items, setItems] = useState(null);
  useEffect(() => { fetch(`${API_BASE}/site-admin/submissions`, { credentials: 'include' }).then((r) => r.json()).then(setItems).catch(() => setItems([])); }, []);
  if (!items) return <Loader2 className="animate-spin" />;
  if (!items.length) return <p className="text-gray-500" data-testid="cr-admin-inbox-empty">Nog geen aanvragen.</p>;
  return (
    <div className="space-y-3">
      {items.map((m, i) => (
        <div key={i} className="bg-white border border-gray-200 rounded-xl p-5" data-testid={`cr-admin-inbox-item-${i}`}>
          <div className="flex flex-wrap justify-between gap-2"><b>{m.name}{m.company ? ` · ${m.company}` : ''}</b><span className="text-sm text-gray-500">{(m.submitted_at || '').slice(0, 16).replace('T', ' ')}</span></div>
          {m.appointment && <p className="mt-2 inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-800 text-sm font-semibold">Kennismakingsgesprek: {m.appointment}</p>}
          <p className="text-sm text-gray-600 mt-2">{m.email}{m.phone ? ` · ${m.phone}` : ''}</p>
          <p className="mt-2 whitespace-pre-line">{m.message}</p>
        </div>
      ))}
    </div>
  );
};

export default function ChocoRouteAdmin() {
  const { admin, logout } = useSiteAdmin();
  const [tab, setTab] = useState('about');
  const [c, setC] = useState(EMPTY);
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState('');
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    fetch(`${API_BASE}/public/content/chocoroute`).then((r) => r.json()).then((d) => setC({ ...EMPTY, ...d, about: { ...EMPTY.about, ...(d.about || {}) }, prices: { ...EMPTY.prices, ...(d.prices || {}) }, stories: d.stories || [], trips: d.trips?.length ? d.trips : EMPTY.trips })).catch(() => {}).finally(() => setLoaded(true));
  }, []);

  const save = async (next = c) => {
    setBusy(true);
    const res = await fetch(`${API_BASE}/site-admin/content`, { method: 'PUT', credentials: 'include', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(next) });
    setBusy(false); setC(next);
    setMsg(res.ok ? 'Opgeslagen — staat meteen op de website.' : 'Opslaan mislukt.');
    setTimeout(() => setMsg(''), 3000);
  };

  const uploadPhoto = async (file) => {
    setBusy(true);
    const fd = new FormData(); fd.append('file', file);
    const res = await fetch(`${API_BASE}/site-admin/upload?folder=about`, { method: 'POST', credentials: 'include', body: fd });
    const data = res.ok ? await res.json() : null;
    setBusy(false);
    if (data) save({ ...c, about: { ...c.about, photo: toImg(data.path || data.url) } });
  };

  return (
    <div className="min-h-screen bg-stone-50" data-testid="cr-admin">
      <header className="bg-[#2b1a10] text-white">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3"><img src="/api/img/chocoroute/emblem.png" alt="" className="h-9" /><b className="text-lg">ChocoRoute — Beheer</b></div>
          <button onClick={logout} className="flex items-center gap-2 text-sm text-amber-200 hover:text-white" data-testid="cr-admin-logout"><LogOut size={16} /> Uitloggen</button>
        </div>
      </header>
      <main className="max-w-5xl mx-auto px-6 py-8">
        <p className="text-sm text-gray-500 mb-4">Ingelogd als {admin?.email}</p>
        <div className="flex flex-wrap gap-2 mb-8">
          {TABS.map(([id, label, Icon]) => (
            <button key={id} onClick={() => setTab(id)} className={`flex items-center gap-2 px-4 py-2 rounded-full font-semibold ${tab === id ? 'bg-[#2b1a10] text-amber-200' : 'bg-white border border-gray-200 text-gray-700'}`} data-testid={`cr-admin-tab-${id}`}><Icon size={16} />{label}</button>
          ))}
        </div>
        {msg && <div className="mb-6 p-3 rounded-lg bg-green-50 text-green-800 font-semibold" data-testid="cr-admin-msg">{msg}</div>}

        {tab === 'about' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-5">
            <h2 className="text-xl font-bold">Over ons</h2>
            <div className="flex flex-wrap gap-6 items-center">
              {c.about.photo ? <img src={c.about.photo} alt="" className="w-40 h-48 object-cover rounded-xl" data-testid="cr-admin-about-photo" /> : <div className="w-40 h-48 rounded-xl bg-stone-200 grid place-items-center text-gray-500 text-sm">Nog geen foto</div>}
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#2b1a10] text-white rounded-lg cursor-pointer">
                <Upload size={16} /> Foto kiezen
                <input type="file" accept="image/*" className="hidden" onChange={(e) => e.target.files[0] && uploadPhoto(e.target.files[0])} data-testid="cr-admin-about-photo-input" />
              </label>
            </div>
            <label className="block"><span className="text-sm font-medium text-gray-700">Naam onder de foto</span>
              <input value={c.about.name} onChange={(e) => setC({ ...c, about: { ...c.about, name: e.target.value } })} className={input} data-testid="cr-admin-about-name" /></label>
          </div>
        )}

        {tab === 'prices' && (
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <h2 className="text-xl font-bold">Prijzen</h2>
            <p className="text-sm text-gray-500">Laat leeg om de standaardprijs te tonen ($250 – $500 USD en $50 – $100 USD).</p>
            <label className="block"><span className="text-sm font-medium text-gray-700">EU-compliance & dossier (eenmalig)</span>
              <input value={c.prices.setup} placeholder="$250 – $500 USD" onChange={(e) => setC({ ...c, prices: { ...c.prices, setup: e.target.value } })} className={input} data-testid="cr-admin-price-setup" /></label>
            <label className="block"><span className="text-sm font-medium text-gray-700">Echantillons service (per reis)</span>
              <input value={c.prices.samples} placeholder="$50 – $100 USD" onChange={(e) => setC({ ...c, prices: { ...c.prices, samples: e.target.value } })} className={input} data-testid="cr-admin-price-samples" /></label>
          </div>
        )}

        {tab === 'stories' && <StoriesEditor c={c} setC={setC} />}

        {tab === 'inbox' && <Inbox_ />}

        {tab !== 'inbox' && (
          <button onClick={() => save()} disabled={busy || !loaded} className="mt-6 inline-flex items-center gap-2 px-6 py-3 bg-amber-600 text-white font-bold rounded-lg hover:bg-amber-700 disabled:opacity-60" data-testid="cr-admin-save">
            {busy ? <Loader2 className="animate-spin" size={18} /> : <Save size={18} />} Opslaan
          </button>
        )}
      </main>
    </div>
  );
}
