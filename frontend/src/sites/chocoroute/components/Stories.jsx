import React from 'react';
import { Quote } from 'lucide-react';
import { useCR } from '../ChocoRouteApp';

export const Stories = () => {
  const { t, content } = useCR();
  const s = t.h2.stories;
  const own = (content.stories || []).filter((x) => x.name && x.text);
  const items = own.length ? own : s.items;
  return (
    <section className="cr-section" data-testid="cr-stories">
      <div className="cr-wrap">
        <span className="cr-eyebrow">{s.eyebrow}</span>
        <h2 className="cr-h2">{s.title}</h2>
        <div className="cr-stories">
          {items.map((x, i) => (
            <figure key={i} className="cr-story" data-testid={`cr-story-${i}`}>
              {!own.length && <span className="cr-badge cr-story-badge">{s.example}</span>}
              <Quote size={28} className="cr-story-quote" />
              <blockquote>{x.text}</blockquote>
              <figcaption><b>{x.name}</b><span>{[x.company, x.city].filter(Boolean).join(' · ')}</span></figcaption>
            </figure>
          ))}
        </div>
        {!own.length && <p className="cr-muted cr-story-note" data-testid="cr-stories-note">{s.note}</p>}
      </div>
    </section>
  );
};

export default Stories;
