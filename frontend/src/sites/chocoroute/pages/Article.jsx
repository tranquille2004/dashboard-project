import React from 'react';
import { Link, useParams, Navigate } from 'react-router-dom';
import { ArrowLeft, ArrowRight, Clock } from 'lucide-react';
import { useCR, CallLink } from '../ChocoRouteApp';
import ArticleCards from '../components/ArticleCards';

export default function Article() {
  const { slug } = useParams();
  const { t, base } = useCR();
  const a = t.k.articles;
  const art = a.items.find((x) => x.slug === slug);
  if (!art) return <Navigate to={`${base}/conocimiento`} replace />;
  return (
    <>
      <section className="cr-page-head">
        <div className="cr-wrap">
          <Link to={`${base}/conocimiento#articulos`} className="cr-back" data-testid="cr-article-back"><ArrowLeft size={16} /> {a.back}</Link>
          <span className="cr-article-meta cr-article-meta-light"><Clock size={14} /> {art.mins} {a.minutes}</span>
          <h1 data-testid="cr-article-title">{art.title}</h1>
          <p>{art.excerpt}</p>
        </div>
      </section>
      <section className="cr-section">
        <div className="cr-wrap">
          <article className="cr-article-body" data-testid="cr-article-body">
            {art.body.map((p) => (p.startsWith('## ') ? <h2 key={p}>{p.slice(3)}</h2> : <p key={p}>{p}</p>))}
            <CallLink className="cr-btn cr-btn-gold" style={{ marginTop: 24 }} data-testid="cr-article-cta">{t.home.cta1} <ArrowRight size={18} /></CallLink>
          </article>
          <h2 className="cr-h2" style={{ marginTop: 100 }}>{a.related}</h2>
          <ArticleCards exclude={slug} />
        </div>
      </section>
    </>
  );
}
