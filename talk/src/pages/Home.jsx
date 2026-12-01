import { useEffect } from 'react';
import { GitHubLink, HomeLink } from '../site/Links.jsx';

const talks = [
  {
    title: 'LLM Agents in Finance: Orchestration, Training, Evaluation',
    date: 'December 1, 2026',
    papers: [
      {
        part: 'Part 1 · Orchestration',
        title: 'TradingAgents: Multi-Agents LLM Financial Trading Framework',
        year: 2024, href: '#/talk1/part1', arxiv: '2412.20138',
      },
      {
        part: 'Part 2 · Training',
        title: 'Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning',
        year: 2025, href: '#/talk1/part2', arxiv: '2509.11420',
      },
      {
        part: 'Part 3 · Evaluation',
        title: 'FinanceHarness: Autonomous Financial Deep Research Framework',
        year: 2026, href: '#/talk1/part3', arxiv: '2607.27853',
      },
    ],
  },
  {
    title: 'DSL-based factor mining in crypto markets',
    date: 'December 8, 2026',
    papers: [
      {
        title: 'From Hypotheses to Factors: Constrained LLM Agents in Cryptocurrency Markets',
        year: 2026, href: '#/talk2', arxiv: '2604.26747',
      },
    ],
  },
];

export function Home() {
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('a[href]')) return;
      if (['Enter', 'ArrowRight', '1'].includes(e.key)) window.location.hash = talks[0].papers[0].href;
      else if (e.key === '2') window.location.hash = talks[1].papers[0].href;
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="site">
      <header className="site-heading">
        <HomeLink />
        <h1>Presentations <GitHubLink /></h1>
      </header>
      <ul className="site-talks">
        {talks.map((talk, i) => (
          <li key={talk.title}>
            <h2><a href={talk.papers[0].href}>{talk.title}</a></h2>
            <p className="site-date">Presentation {i + 1} · {talk.date}</p>
            <ul className="site-papers">
              {talk.papers.map(paper => (
                <li key={paper.href}>
                  {paper.part && <span className="site-part">{paper.part}</span>}
                  <a className="site-walk" href={paper.href}>{paper.title}</a>{' '}
                  <span className="site-year">({paper.year})</span>{' '}
                  <a className="site-arxiv" href={`https://arxiv.org/abs/${paper.arxiv}`} target="_blank" rel="noreferrer" aria-label={`${paper.title} on arXiv`}>arXiv ↗</a>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </main>
  );
}
