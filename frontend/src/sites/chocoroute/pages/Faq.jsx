import React, { useState } from 'react';
import { Plus, Minus } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

export default function Faq() {
  const { t } = useCR();
  const f = t.faq;
  const [open, setOpen] = useState(0);
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <span className="cr-eyebrow">{f.eyebrow}</span>
          <h1 data-testid="cr-faq-title">{f.title}</h1>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap cr-faq">
          {f.items.map((it, i) => (
            <div key={it.q} className={`cr-faq-item ${open === i ? 'is-open' : ''}`} data-testid={`cr-faq-item-${i + 1}`}>
              <button onClick={() => setOpen(open === i ? -1 : i)} data-testid={`cr-faq-toggle-${i + 1}`}>
                <span>{it.q}</span>{open === i ? <Minus size={20} /> : <Plus size={20} />}
              </button>
              {open === i && <p>{it.a}</p>}
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
