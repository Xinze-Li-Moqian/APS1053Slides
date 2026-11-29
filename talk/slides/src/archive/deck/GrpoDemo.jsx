import { useState } from 'react';

// Group-relative advantage from the GRPO objective used in Trading-R1
// (arXiv:2509.11420, Section 3): A_i = (r_i - mean(r)) / std(r).
// The sampled decisions and rewards below are illustrative, not from the paper.
const INITIAL = [
  { name: 'o₁  STRONG BUY', reward: 0.9 },
  { name: 'o₂  BUY', reward: 0.6 },
  { name: 'o₃  HOLD', reward: 0.1 },
  { name: 'o₄  SELL', reward: -0.4 },
  { name: 'o₅  no decision', reward: -1.5 },
];

const MIN = -1.5;
const MAX = 1;
const SCALE = 2.2; // advantages beyond ±SCALE are clipped in the bar chart only

function fmt(x) {
  const s = x.toFixed(2);
  return x > 0 ? `+${s}` : s.replace('-', '−');
}

export function GrpoDemo() {
  const [rewards, setRewards] = useState(INITIAL.map((s) => s.reward));

  const mean = rewards.reduce((a, b) => a + b, 0) / rewards.length;
  const std = Math.sqrt(rewards.reduce((a, r) => a + (r - mean) ** 2, 0) / rewards.length);
  const advantages = rewards.map((r) => (std > 1e-9 ? (r - mean) / std : 0));

  const update = (i, value) =>
    setRewards((prev) => prev.map((r, j) => (j === i ? Number(value) : r)));

  return (
    <div className="grpo">
      <div>
        <h2>Rewards for G = 5 sampled outputs</h2>
        <div className="grpo-rows">
          {INITIAL.map((s, i) => (
            <label className="grpo-row" key={s.name}>
              <span className="name">{s.name}</span>
              <input
                type="range"
                min={MIN}
                max={MAX}
                step={0.05}
                value={rewards[i]}
                onChange={(e) => update(i, e.target.value)}
                // Release focus so the arrow keys go back to slide navigation.
                onPointerUp={(e) => e.target.blur()}
              />
              <span className="value">{fmt(rewards[i])}</span>
            </label>
          ))}
        </div>
        <div className="grpo-stats">
          mean <b>{fmt(mean)}</b> &nbsp;·&nbsp; std <b>{std.toFixed(2)}</b>
        </div>
        <button className="grpo-reset" onClick={() => setRewards(INITIAL.map((s) => s.reward))}>
          Reset
        </button>
      </div>

      <div>
        <h2>Group-relative advantage</h2>
        <div className="grpo-bars">
          {advantages.map((a, i) => {
            const width = (Math.min(Math.abs(a), SCALE) / SCALE) * 50;
            const style =
              a >= 0 ? { left: '50%', width: `${width}%` } : { left: `${50 - width}%`, width: `${width}%` };
            return (
              <div className="grpo-bar" key={INITIAL[i].name}>
                <div className="grpo-track">
                  <div className={`grpo-fill ${a >= 0 ? 'pos' : 'neg'}`} style={style} />
                </div>
                <span className="value">{fmt(a)}</span>
              </div>
            );
          })}
        </div>
        <p className="grpo-note">
          Only the ranking within the group matters: shift every reward by the same amount and
          the advantages do not move.
        </p>
      </div>
    </div>
  );
}
