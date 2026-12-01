import { useState } from 'react';
import { analysis, conclusion } from './thesisExamples.js';
import './structureExample.css';

const features = [
  { key: 'heading', label: 'Heading', weight: 0.3 },
  { key: 'bullets', label: 'Bullets', weight: 0.4 },
  { key: 'bold', label: 'Bold', weight: 0.2 },
  { key: 'table', label: 'Table', weight: 0.1 },
];
const initialFormat = { heading: true, bullets: true, bold: false, table: false, short: false };

function formatSection(section, format) {
  const { heading, lead, detail, followup, metric, value } = section;
  const bullet = format.bullets ? '- ' : '';
  const first = format.bold ? `**${lead}**` : lead;
  const lines = [
    format.heading && `## ${heading}`,
    bullet + first + (format.short ? '' : ` ${detail}`),
    !format.short && bullet + followup,
    format.table && `| Metric | Value |\n| --- | --- |\n| ${metric} | ${value} |`,
  ].filter(Boolean);
  const body = lines.join('\n');
  const words = body.match(/[\p{L}\p{N}]+(?:[’'][\p{L}\p{N}]+)*/gu).length;
  const present = features.filter(({ key }) => format[key]);
  const score = words < 50 ? 0.2 : present.reduce((sum, { weight }) => sum + weight, 0);
  return { ...section, body, words, present, score };
}

function countReward(count) {
  if (count < 5) return {
    score: Math.max(0.3, 0.7 * count / 5),
    reason: `The model stopped at ${count} analysis sections. Below five, the count earns partial credit.`,
    rule: `max(0.30, 0.70 × ${count} / 5)`,
  };
  if (count > 7) return {
    score: Math.max(0.3, 1 - 0.15 * (count - 7)),
    reason: `The model wrote ${count - 7} sections beyond seven. Each extra section costs 0.15 points until the count score reaches 0.30.`,
    rule: `max(0.30, 1 − 0.15 × ${count - 7})`,
  };
  return {
    score: 1,
    reason: `The model wrote ${count} analysis sections. Any thesis with 5–7 analysis sections earns full count credit.`,
    rule: null,
  };
}

export function StructureExample({ count }) {
  const [selected, setSelected] = useState('demand');
  const [edits, setEdits] = useState({});
  const sections = [...analysis.slice(0, count), conclusion].map(section =>
    formatSection(section, edits[section.tag] ?? initialFormat),
  );
  const current = sections.find(section => section.tag === selected);
  const format = edits[selected] ?? initialFormat;
  const toggle = key => setEdits(previous => {
    const before = previous[selected] ?? initialFormat;
    return { ...previous, [selected]: { ...before, [key]: !before[key] } };
  });

  const { score: countScore, reason, rule } = countReward(count);
  const sum = sections.reduce((total, section) => total + section.score, 0);
  const average = sum / sections.length;
  const reward = 0.6 * countScore + 0.4 * average;
  const scoreCounts = new Map();
  for (const { score } of sections) {
    const value = score.toFixed(2);
    scoreCounts.set(value, (scoreCounts.get(value) ?? 0) + 1);
  }
  const sumTerms = [...scoreCounts].map(([value, n]) => n === 1 ? value : `${n} × ${value}`);
  const mean = average.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 3 });
  const meanIsExact = Math.abs(average - Number(mean)) < 1e-9;

  return (
    <div className="structure-example">
      <section className="structure-output">
        <h3>Example thesis output</h3>
        <p className="structure-guide">Select an XML section to read and change its Markdown.</p>
        <div className="structure-tags" role="group" aria-label="XML sections">
          {sections.map(({ tag }) => (
            <button key={tag} type="button" aria-pressed={selected === tag} onClick={() => setSelected(tag)}>
              &lt;{tag}&gt;
            </button>
          ))}
        </div>
        <div className="structure-source">
          <div className="structure-opening">
            <code>&lt;{selected}&gt;</code>
            <span>{current.words} words</span>
          </div>
          <pre>{current.body}</pre>
          <code>&lt;/{selected}&gt;</code>
        </div>
        <div className="structure-edits" role="group" aria-label={`Edit the ${selected} section`}>
          {features.map(({ key, label }) => (
            <button key={key} type="button" aria-pressed={format[key]} onClick={() => toggle(key)}>{label}</button>
          ))}
          <button className="structure-shorten" type="button" aria-pressed={format.short} onClick={() => toggle('short')}>Short version</button>
        </div>
      </section>

      <section className="structure-scores" aria-label="Score breakdown" aria-live="polite">
        <div className="structure-term">
          <div className="structure-value"><h4>Section count score</h4><b>{countScore.toFixed(2)}</b></div>
          <p>{reason}</p>
          <p>The &lt;conclusion&gt; tag is excluded from this count.</p>
          {rule && <div className="structure-arithmetic">{rule} = {countScore.toFixed(2)}</div>}
        </div>
        <div className="structure-term">
          <div className="structure-value"><h4>Format of <code>&lt;{selected}&gt;</code></h4><b>{current.score.toFixed(2)}</b></div>
          <p>{current.words < 50
            ? `At ${current.words} words, this section receives the fixed score of 0.20. The Markdown weights apply from 50 words onward.`
            : current.present.length
              ? current.present.map(({ label, weight }) => `${weight.toFixed(2)} (${label.toLowerCase()})`).join(' + ')
              : 'Plain prose earns zero formatting points for a section of at least 50 words.'}</p>
        </div>
        <div className="structure-term">
          <div className="structure-value"><h4>Average section format</h4><b>{mean}</b></div>
          <p>Average all {sections.length} section scores, including the conclusion.</p>
          <div className="structure-arithmetic">({sumTerms.join(' + ')}) ÷ {sections.length} {meanIsExact ? '=' : '≈'} {mean}</div>
        </div>
        <div className="structure-total">
          <div className="structure-value"><h4>Structure reward</h4><b>{reward.toFixed(3)}</b></div>
          <div className="structure-arithmetic">0.60 × {countScore.toFixed(2)} + 0.40 × {meanIsExact ? mean : `(${sum.toFixed(2)} / ${sections.length})`}</div>
        </div>
      </section>
    </div>
  );
}
