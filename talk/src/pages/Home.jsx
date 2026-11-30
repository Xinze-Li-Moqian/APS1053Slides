import { useEffect } from 'react';

/** The front page: the two talks. */
export function Home() {
  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'Enter' || e.key === 'ArrowRight' || e.key === '1') window.location.hash = '#/talk1';
      else if (e.key === '2') window.location.hash = '#/talk2';
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <main className="site">
      <div className="site-inner">
        <p className="site-kicker">APS1053 · Xinze Li</p>
        <h1>Slides</h1>
        <div className="site-cards two">
          <a className="site-card" href="#/talk1">
            <span className="site-tag">Talk 1 · December 1, 2026</span>
            <b>LLM Agents in Finance: Orchestration, Training, Evaluation</b>
            <span>TradingAgents, Trading-R1, and FinanceHarness</span>
            <em>Open</em>
          </a>
          <a className="site-card" href="#/talk2">
            <span className="site-tag">Talk 2 · December 8, 2026</span>
            <b>DSL-based factor mining in crypto markets</b>
            <span>From Hypotheses to Factors: Constrained LLM Agents in Cryptocurrency Markets</span>
            <em>Interactive walkthrough</em>
          </a>
        </div>
      </div>
    </main>
  );
}
