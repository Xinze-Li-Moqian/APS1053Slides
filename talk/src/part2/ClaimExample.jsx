import { useState } from 'react';
import './structureExample.css';
import './claimExample.css';

const standard = 'The rise in pump orders should support shipments next quarter if the factory clears its testing backlog.';
const opinions = {
  Short: 'Orders should support next quarter’s shipments.',
  Standard: standard,
  Long: standard + ' Customers can place an order months before the finished unit leaves the factory. An increase in bookings therefore says more about future demand than about the revenue the company can report today. The gap between incoming orders and deliveries could widen if the test bench stays busy or if customers postpone acceptance. I would watch the next shipment report for evidence that completed pumps are moving out of the warehouse before raising the sales forecast. Customer acceptance dates would help test that forecast.',
};
const quote = 'Orders rose 12% this quarter, while shipments grew 4%.';
const source = 'Q2 operations update, p. 2';

function scoreOpinion(words, hasQuote, hasSource) {
  if (!hasQuote || !hasSource) {
    const missing = hasQuote ? 'The source is missing' : hasSource ? 'The quote is missing' : 'Both citation markers are missing';
    return {
      value: Math.min(0.3, 0.3 * words / 15),
      reason: `${missing} (C = 0). Opinion credit is capped at 0.30.`,
      rule: `min(0.30, 0.30 × ${words} / 15)`,
    };
  }
  if (words < 15) return {
    value: words / 15,
    reason: `Both markers are present (C = 1). The opinion has ${words} of the 15 words needed for full credit.`,
    rule: `${words} / 15`,
  };
  if (words > 90) return {
    value: Math.max(0.5, 1 - 0.02 * (words - 90)),
    reason: `Both markers are present (C = 1). Each word beyond 90 costs 0.02, down to a score of 0.50.`,
    rule: `max(0.50, 1 − 0.02 × ${words - 90})`,
  };
  return {
    value: 1,
    reason: `Both markers are present (C = 1). The ${words}-word opinion earns full credit within the 15–90 word range.`,
  };
}

function bulletCountScore(count) {
  if (count < 4) return { value: count / 4, reason: `${count} of 4 bullets earns partial count credit.` };
  if (count > 7) return {
    value: Math.max(0.3, 1 - 0.1 * (count - 7)),
    reason: `${count - 7} extra bullet costs 0.10 in count credit.`,
  };
  return { value: 1, reason: `${count} bullets earn full count credit (4–7).` };
}

function harmonicMean(scores) {
  return scores.length / scores.reduce((sum, score) => sum + 1 / Math.max(0.01, score), 0);
}

export function ClaimExample({ initialLength, initialSource }) {
  const [length, setLength] = useState(initialLength);
  const [hasQuote, setQuote] = useState(true);
  const [hasSource, setSource] = useState(initialSource);
  const [count, setCount] = useState(4);
  const opinion = opinions[length];
  const words = opinion.split(/\s+/).length;
  const opinionScore = scoreOpinion(words, hasQuote, hasSource);
  const bullet = 0.4 * opinionScore.value + 0.35 * Number(hasQuote) + 0.25 * Number(hasSource);
  const countScore = bulletCountScore(count);
  const otherBullets = count - 1;
  const mean = harmonicMean([bullet, ...Array(otherBullets).fill(1)]);
  const section = 0.3 * countScore.value + 0.7 * mean;
  const thesis = harmonicMean([section, 1]);

  return (
    <div className="structure-example claim-example">
      <section className="structure-output">
        <h3>One bullet from the demand section</h3>
        <p className="structure-guide">Change the opinion or its citations to rescore this output.</p>
        <div className="structure-source">
          <div className="structure-opening">
            <code>&lt;demand&gt; · bullet 1 of {count}</code>
            <span>{words} opinion words</span>
          </div>
          <pre>- {opinion}{hasQuote && <em className="claim-quote">{`\n  *${quote}*`}</em>}{hasSource && <span className="claim-citation">{'\n  `' + source + '`'}</span>}</pre>
        </div>
        <div className="claim-controls">
          <div className="claim-options" role="group" aria-label="Opinion length">
            <span>Opinion length</span>
            {Object.keys(opinions).map(option => (
              <button key={option} type="button" aria-pressed={length === option} onClick={() => setLength(option)}>{option}</button>
            ))}
          </div>
          <div className="claim-options structure-edits" role="group" aria-label="Citation markers">
            <span>Citation markers</span>
            <button type="button" aria-pressed={hasQuote} onClick={() => setQuote(!hasQuote)}>Quote</button>
            <button type="button" aria-pressed={hasSource} onClick={() => setSource(!hasSource)}>Source</button>
          </div>
          <div className="claim-options" role="group" aria-label="Bullets in demand section">
            <span>Bullets in section</span>
            {[2, 4, 8].map(n => (
              <button key={n} type="button" aria-pressed={n === count} onClick={() => setCount(n)}>{n}</button>
            ))}
          </div>
        </div>
      </section>

      <section className="structure-scores" aria-label="Score breakdown" aria-live="polite">
        <div className="structure-term">
          <div className="structure-value"><h4>Opinion score</h4><b>{opinionScore.value.toFixed(2)}</b></div>
          <p>{opinionScore.reason}</p>
          {opinionScore.rule && <div className="structure-arithmetic">{opinionScore.rule}</div>}
        </div>
        <div className="structure-term">
          <div className="structure-value"><h4>Bullet score</h4><b>{bullet.toFixed(2)}</b></div>
          <p>Opinion × 0.40, plus 0.35 for a quote and 0.25 for a source.</p>
          <div className="structure-arithmetic">0.40 × {opinionScore.value.toFixed(2)} + {hasQuote ? '0.35' : '0'} + {hasSource ? '0.25' : '0'}</div>
        </div>
        <div className="structure-term">
          <div className="structure-value"><h4>Evidence in &lt;demand&gt;</h4><b>{section.toFixed(3)}</b></div>
          <p>{countScore.reason} {otherBullets === 1 ? 'The other bullet scores 1.00.' : `The other ${otherBullets} bullets each score 1.00.`}</p>
          <div className="structure-arithmetic">Bullet mean = {count} / (1/{bullet.toFixed(2)} + {otherBullets}/1) ≈ {mean.toFixed(3)}</div>
          <div className="structure-arithmetic">0.30 × {countScore.value.toFixed(2)} + 0.70 × {mean.toFixed(3)}</div>
        </div>
        <div className="structure-total">
          <div className="structure-value"><h4>Thesis evidence reward</h4><b>{thesis.toFixed(3)}</b></div>
          <p>The other analysis section, &lt;margins&gt;, scores 1.00.</p>
          <div className="structure-arithmetic">2 / (1/{section.toFixed(3)} + 1/1.00)</div>
        </div>
      </section>
    </div>
  );
}
