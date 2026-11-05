import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Clock } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

export const ArticleCards = ({ exclude }) => {
  const { t, base } = useCR();
  const a = t.k.articles;
  return (
    <div className="cr-articles">
      {a.items.filter((x) => x.slug !== exclude).map((x) => (
        <Link key={x.slug} to={`${base}/conocimiento/${x.slug}`} className="cr-article-card" data-testid={`cr-article-card-${x.slug}`}>
          <span className="cr-article-meta"><Clock size={14} /> {x.mins} {a.minutes}</span>
          <h3>{x.title}</h3>
          <p>{x.excerpt}</p>
          <span className="cr-article-more">{a.readMore} <ArrowRight size={16} /></span>
        </Link>
      ))}
    </div>
  );
};

export default ArticleCards;
