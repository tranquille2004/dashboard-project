import React from 'react';
import { useCR } from '../ChocoRouteApp';

export const Products = () => {
  const { t } = useCR();
  const p = t.h2.products;
  return (
    <section className="cr-section cr-section-paper" data-testid="cr-products">
      <div className="cr-wrap">
        <span className="cr-eyebrow">{p.eyebrow}</span>
        <h2 className="cr-h2">{p.title}</h2>
        <p className="cr-lead cr-muted">{p.intro}</p>
        <ul className="cr-products">
          {p.items.map((x, i) => <li key={x} data-testid={`cr-product-${i}`}>{x}</li>)}
        </ul>
      </div>
    </section>
  );
};

export default Products;
