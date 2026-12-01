import { useEffect } from 'react';
import { HomeLink } from '../site/Links.jsx';

const PARTS = [
  {
    href: '#/talk1/part1',
    tag: 'Part 1 · Orchestration',
    title: 'TradingAgents: Multi-Agents LLM Financial Trading Framework',
    year: 2024,
    text: 'Several LLM agents work together in the roles of a trading firm.',
    arxiv: '2412.20138',
    form: 'Interactive walkthrough',
  },
  {
    href: '#/talk1/part2',
    tag: 'Part 2 · Training',
    title: 'Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning',
    year: 2025,
    text: 'A small model is fine-tuned for trading with supervised and reinforcement learning.',
    arxiv: '2509.11420',
    form: 'Interactive walkthrough',
  },
  {
    href: '#/talk1/part3',
    tag: 'Part 3 · Evaluation',
    title: 'FinanceHarness: Autonomous Financial Deep Research Framework',
    year: 2026,
    text: 'FinanceGym, a benchmark for research agents that hides information after a cutoff date.',
    arxiv: '2607.27853',
    form: 'Interactive walkthrough',
  },
];

/** Talk 1: what it is about, and its three parts. */
export function Talk1() {
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === ' ') {
        e.preventDefault();
        window.location.hash = PARTS[0].href;
      } else if (['1', '2', '3'].includes(e.key)) window.location.hash = PARTS[Number(e.key) - 1].href;
      else if (e.key === 'ArrowLeft' || e.key === 'Backspace' || e.key === 'Escape') window.location.hash = '#/';
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="site">
      <nav className="site-nav" aria-label="Site navigation">
        <HomeLink />
        <a className="site-back" href="#/">← Presentations</a>
      </nav>
      <div className="site-inner">
        <p className="site-kicker">Presentation 1 · December 1, 2026 · Xinze Li</p>
        <h1>LLM Agents in Finance: Orchestration, Training, Evaluation</h1>
        <p className="site-lead">
          Tauric Research is an open-source financial AI research community founded by Yijia Xiao (UCLA). This presentation
          gives an overview of three papers by Xiao and his co-authors.
        </p>
        <div className="site-cards three">
          {PARTS.map((part) => (
            <div className="site-card" key={part.href}>
              <a className="site-card-main" href={part.href}>
                <span className="site-tag">{part.tag}</span>
                <b>
                  {part.title} ({part.year})
                </b>
                <span>{part.text}</span>
                <em>{part.form}</em>
              </a>
              <a className="site-arxiv" href={`https://arxiv.org/abs/${part.arxiv}`} target="_blank" rel="noreferrer">
                arxiv.org/abs/{part.arxiv}
              </a>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
