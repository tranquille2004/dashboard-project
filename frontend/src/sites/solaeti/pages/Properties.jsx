import React, { useMemo, useState } from 'react';
import { useSP } from '../SolaetiApp';
import PropertyCard from '../components/PropertyCard';

const EMPTY = { type: '', town: '', min: '', max: '', beds: '' };

export default function Properties() {
  const { t, properties, isSample } = useSP();
  const [f, setF] = useState(EMPTY);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const types = [...new Set(properties.map((p) => p.type))];
  const towns = [...new Set(properties.map((p) => p.town).filter(Boolean))].sort();
  const list = useMemo(() => properties.filter((p) =>
    (!f.type || p.type === f.type) && (!f.town || p.town === f.town)
    && (!f.min || p.price >= +f.min) && (!f.max || p.price <= +f.max) && (!f.beds || p.bedrooms >= +f.beds)), [properties, f]);
  return (
    <>
      <section className="sp-page-head">
        <div className="sp-wrap">
          <h1 data-testid="sp-properties-title">{t.props.title}</h1>
          <p className="sp-lead">{t.props.intro}</p>
          <div className="sp-filters" data-testid="sp-filters">
            <select value={f.type} onChange={set('type')} data-testid="sp-filter-type"><option value="">{t.props.type}: {t.props.all}</option>{types.map((x) => <option key={x} value={x}>{t.types[x] || x}</option>)}</select>
            <select value={f.town} onChange={set('town')} data-testid="sp-filter-town"><option value="">{t.props.town}: {t.props.all}</option>{towns.map((x) => <option key={x}>{x}</option>)}</select>
            <input type="number" placeholder={`${t.props.min} €`} value={f.min} onChange={set('min')} data-testid="sp-filter-min" />
            <input type="number" placeholder={`${t.props.max} €`} value={f.max} onChange={set('max')} data-testid="sp-filter-max" />
            <select value={f.beds} onChange={set('beds')} data-testid="sp-filter-beds"><option value="">{t.props.beds}</option>{[1, 2, 3, 4, 5].map((n) => <option key={n} value={n}>{n}+</option>)}</select>
            <button onClick={() => setF(EMPTY)} data-testid="sp-filter-reset">{t.props.reset}</button>
          </div>
        </div>
      </section>
      <section className="sp-section" style={{ paddingTop: 60 }}>
        <div className="sp-wrap">
          {list.length ? <div className="sp-grid" style={{ marginTop: 0 }} data-testid="sp-properties-grid">{list.map((p) => <PropertyCard key={p.id} p={p} />)}</div>
            : <p className="sp-lead" data-testid="sp-properties-empty">{t.props.none}</p>}
          {isSample && <p className="sp-note">{t.props.exampleNote}</p>}
        </div>
      </section>
    </>
  );
}
