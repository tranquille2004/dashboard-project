import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';
import ExportCheck from '../components/ExportCheck';

export default function CheckPage() {
  const { t, base } = useCR();
  return (
    <>
      <ExportCheck standalone />
      <section className="cr-section" style={{ paddingTop: 60, paddingBottom: 60 }}>
        <div className="cr-wrap">
          <Link to={base || '/'} className="cr-btn cr-btn-dark" data-testid="cr-checkpage-site-btn">{t.h2.check.discover} <ArrowRight size={18} /></Link>
        </div>
      </section>
    </>
  );
}
