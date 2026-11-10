import React from 'react';
import { Link } from 'react-router-dom';
import { BedDouble, Bath, Ruler } from 'lucide-react';
import { useSP } from '../SolaetiApp';
import { fmtPrice } from '../data';

export const PropertyCard = ({ p }) => {
  const { t, base, isSample, lang } = useSP();
  const title = p.titles?.[lang] || p.title;
  const status = p.status === 'sold' ? t.props.sold : p.status === 'reserved' ? t.props.reserved : null;
  return (
    <Link to={`${base}/biens/${p.id}`} className="sp-card" data-testid={`sp-property-card-${p.id}`}>
      <div className="sp-card-img">
        {p.photos?.[0] ? <img src={p.photos[0]} alt={title} loading="lazy" /> : <div style={{ height: '100%', display: 'grid', placeItems: 'center', color: '#c8643b', fontFamily: 'Cormorant Garamond, serif', fontSize: 28 }}>Solaeti</div>}
        {isSample && <span className="sp-tag">{t.props.example}</span>}
        {status && <span className="sp-tag sp-tag-r">{status}</span>}
      </div>
      <div className="sp-card-body">
        <small>{t.types[p.type] || p.type} · {p.town}</small>
        <h3>{title}</h3>
        <div className="sp-price">{fmtPrice(p.price)}</div>
        <div className="sp-specs">
          {p.bedrooms > 0 && <span><BedDouble size={16} />{p.bedrooms}</span>}
          {p.bathrooms > 0 && <span><Bath size={16} />{p.bathrooms}</span>}
          {p.built > 0 && <span><Ruler size={16} />{p.built} m²</span>}
        </div>
      </div>
    </Link>
  );
};

export default PropertyCard;
