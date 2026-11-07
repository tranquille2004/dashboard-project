import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, RotateCcw, CheckCircle2, Share2, MessageCircle } from 'lucide-react';
import { useCR, CallLink } from '../ChocoRouteApp';

const POINTS = [2, 1, 0];

const SendResult = ({ c, answers, score, level }) => {
  const { wa } = useCR();
  const [name, setName] = useState('');
  const lines = [c.msgIntro, '', `Score: ${score}/10 – ${c.levels[level].t}`, ...c.shorts.map((s, i) => `• ${s}: ${c.opts[answers[i]]}`)];
  if (name.trim()) lines.push('', `${c.msgFrom}: ${name.trim()}`);
  const href = `https://wa.me/${wa}?text=${encodeURIComponent(lines.join('\n'))}`;
  return (
    <div className="cr-check-send" data-testid="cr-check-send">
      <h4>{c.sendTitle}</h4>
      <div className="cr-check-send-row">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder={c.namePh} data-testid="cr-check-send-name" />
        <a href={href} target="_blank" rel="noopener noreferrer" className="cr-btn cr-btn-gold" data-testid="cr-check-send-btn"><MessageCircle size={18} /> {c.sendBtn}</a>
      </div>
    </div>
  );
};

const Result = ({ c, answers, onRestart }) => {
  const score = answers.reduce((s, a) => s + POINTS[a], 0);
  const level = score >= 8 ? 'high' : score >= 4 ? 'mid' : 'low';
  const tips = c.qs.filter((_, i) => answers[i] !== 0);
  return (
    <div className="cr-check-result" data-testid="cr-check-result">
      <div className={`cr-check-score cr-check-${level}`} data-testid="cr-check-score"><span className="cr-score-num">{score}</span><span>/ 10</span><small>{c.score}</small></div>
      <div>
        <h3 data-testid="cr-check-level">{c.levels[level].t}</h3>
        <p className="cr-muted">{c.levels[level].d}</p>
        {tips.length > 0 && <>
          <h4>{c.tipsTitle}</h4>
          <ul className="cr-check-tips">{tips.map((x) => <li key={x.q}><CheckCircle2 size={18} />{x.tip}</li>)}</ul>
        </>}
        <SendResult c={c} answers={answers} score={score} level={level} />
        <div className="cr-check-actions">
          <CallLink className="cr-btn cr-btn-ghost" data-testid="cr-check-cta">{c.cta} <ArrowRight size={18} /></CallLink>
          <button type="button" onClick={onRestart} className="cr-check-link" data-testid="cr-check-restart"><RotateCcw size={16} /> {c.restart}</button>
        </div>
      </div>
    </div>
  );
};

export const ExportCheck = ({ standalone = false }) => {
  const { t, base } = useCR();
  const c = t.h2.check;
  const [answers, setAnswers] = useState([]);
  const i = answers.length;
  const done = i === c.qs.length;
  const shareUrl = `https://wa.me/?text=${encodeURIComponent(`${c.shareText} ${window.location.origin}${base}/exportcheck`)}`;
  return (
    <section className={`cr-section cr-section-dark ${standalone ? 'cr-check-standalone' : ''}`} id="exportcheck" data-testid="cr-export-check">
      <div className="cr-wrap">
        <span className="cr-eyebrow">{c.eyebrow}</span>
        <h2 className="cr-h2">{c.title}</h2>
        <p className="cr-lead" style={{ color: 'rgba(246,239,228,.75)' }}>{c.intro}</p>
        <div className="cr-check-card">
          {done ? <Result c={c} answers={answers} onRestart={() => setAnswers([])} /> : (
            <div key={i} className="cr-check-q">
              <div className="cr-check-progress"><span style={{ width: `${(i / c.qs.length) * 100}%` }} /></div>
              <small data-testid="cr-check-step">{c.step} {i + 1} {c.of} {c.qs.length}</small>
              <h3 data-testid="cr-check-question">{c.qs[i].q}</h3>
              <div className="cr-check-opts">
                {c.opts.map((o, k) => <button key={o} type="button" onClick={() => setAnswers([...answers, k])} data-testid={`cr-check-opt-${k}`}>{o}</button>)}
              </div>
              {i > 0 && <button type="button" onClick={() => setAnswers(answers.slice(0, -1))} className="cr-check-link" data-testid="cr-check-back"><ArrowLeft size={16} /> {c.back}</button>}
            </div>
          )}
        </div>
        <a href={shareUrl} target="_blank" rel="noopener noreferrer" className="cr-check-share" data-testid="cr-check-share"><Share2 size={16} /> {c.share}</a>
      </div>
    </section>
  );
};

export default ExportCheck;
