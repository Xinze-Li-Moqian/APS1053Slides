import schema from '../figures/dark/trading-r1-fig1-schema.svg';
import distillation from '../figures/dark/trading-r1-fig2-distillation.svg';
import supervisedFinetune from '../figures/dark/trading-r1-fig3-supervised-finetune.svg';
import reinforcementLearning from '../figures/dark/trading-r1-fig4-reinforcement-learning.svg';
import rewardMatrix from '../figures/dark/trading-r1-reward-matrix.svg';

// Part 2 of Talk 1: Trading-R1, as a walk through the figures of the paper (pages/FigureWalk.jsx).
//
// Paper: Xiao, Wang, Zhao, et al., "Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning",
// arXiv:2509.11420. Figure 1, the training pipeline, stays on the page; Figure 2 (where the training theses come
// from), 3 (supervised fine-tuning) and 4 (reinforcement fine-tuning) open under it. Figure 2 is 2a and 2b of the
// paper put back together: what 2a ends with, the sampled data and the kept recommendation, is what 2b starts from. The figures are
// the paper's own, recoloured for the dark ground by scripts/figures.py, which also finds their modules
// (src/figures/dark/regions.json). SFT is lit yellow and RFT green, as in Figure 1; the data blue.

export const FIGURES = {
  schema: { src: schema, name: 'trading-r1-fig1-schema', alt: 'Training schema: a reasoning model distills into three stages (structure, claims, decision), each with SFT then RFT, then Mixture SFT gives Trading-R1' },
  distillation: { src: distillation, name: 'trading-r1-fig2-distillation', alt: 'Data sampled from Tauric DB goes to reasoning models and a correct recommendation is kept; then GPT-4.1 decomposes it, with the data, into reasoning perspectives, and GPT-4.1 nano writes them out and they are merged into distilled reasoning' },
  sft: { src: supervisedFinetune, name: 'trading-r1-fig3-supervised-finetune', alt: 'Supervised fine-tuning of Trading-R1 with LoRA on sampled data and example cases; the response is a thesis with distilled reasoning, a structured analysis and a transaction' },
  rl: { src: reinforcementLearning, name: 'trading-r1-fig4-reinforcement-learning', alt: 'Trading-R1 writes a thesis and a transaction proposal; a well structured thesis and a correct proposal are rewarded, a wrong one penalized' },
  matrix: { src: rewardMatrix, name: 'trading-r1-reward-matrix', alt: 'The asymmetric decision matrix: the reward for each pair of predicted and true action' },
};

export const MAIN = 'schema';

const PAPER = 'Xiao et al., Trading-R1 (2025)';
const tex = String.raw; // formulas are written in TeX, as in the appendix of the paper
const SFT = ['sft1', 'sft2', 'sft3', 'mix'];
const RFT = ['rft1', 'rft2', 'rft3'];

// One stop per press of the arrow key (see pages/FigureWalk.jsx for the fields).
export const STOPS = [
  // ---------- Overview ----------
  {
    id: 'motivation',
    chapter: 'Overview',
    title: 'Part 2: Trading-R1',
    layout: 'bottom',
    grid: '1fr 1fr',
    cols: [
      [
        { h: 'Problem' },
        { ul: [
          'General-purpose LLMs are not trained to make trading decisions.',
          'Financial data is noisy, and longer reasoning can add errors instead of quality.',
        ] },
      ],
      [
        { h: 'Approach' },
        { ul: [
          'Fine-tune a small model (Qwen3-4B) on financial data.',
          'First teach it to write a structured investment thesis, then reward decisions that match market outcomes.',
        ] },
      ],
    ],
    source: `${PAPER}, Sections 1 and 3`,
  },
  {
    id: 'pipeline',
    chapter: 'Overview',
    title: 'Training pipeline',
    layout: 'bottom',
    grid: '1fr 1fr',
    mark: { sft: SFT, rft: RFT },
    cols: [
      [{ p: 'Three stages: structure, claims, decision. Each stage starts with supervised fine-tuning (SFT, yellow) and continues with reinforcement fine-tuning (RFT, green).' }],
      [{ p: 'A last supervised step, Mixture SFT, gives Trading-R1. Every box of the figure can be clicked: it opens the figure that details it.' }],
    ],
    source: `Figure 1 of ${PAPER}`,
  },
  // ---------- Results ----------
  {
    id: 'results',
    chapter: 'Results',
    title: 'Results: Sharpe ratio against 12 models',
    layout: 'bottom',
    grid: '0.85fr 2fr',
    cols: [
      [
        { p: 'A [backtest](term:backtest) from June 1 to August 31, 2024, on six tickers. The other models get the same inputs: three small, four large, three reasoning models.' },
        { ul: [
          'Against Qwen-4B, a model the size of its backbone (Qwen3-4B): from below zero on five tickers to above zero on all six.',
          'Against the best other model on each ticker: ahead on NVDA and AAPL (by 0.02), behind on the other four.',
          'SFT alone or RL alone each fail on some ticker; together they are steadier.',
        ] },
      ],
      [
        { table: { numeric: true, className: 'compact', head: ['Sharpe ratio', 'NVDA', 'AAPL', 'MSFT', 'AMZN', 'META', 'SPY'], rows: [
          ['Qwen-4B', '−1.62', '−0.92', '−1.28', '−1.13', '0.14', '−3.37'],
          ['SFT only', '2.72', '−1.27', '−0.64', '0.36', '0.54', '0.86'],
          ['RL only', '1.25', '1.14', '−0.81', '−0.29', '−0.36', '1.00'],
          ['Best of the other 9', '0.85', '1.78', '1.29', '2.12', '1.59', '1.87'],
          ['   which one', 'GPT-4.1', 'LLaMA-3.3', 'Qwen3-32B', 'Qwen3-32B', 'GPT-4.1', 'Qwen3-32B'],
          ['Trading-R1', '2.72', '1.80', '0.87', '1.72', '0.86', '1.60'],
        ] } },
        { p: 'Every number, for all 13 models: [the full tables](card:r1-results).' },
      ],
    ],
    source: `Tables 1 and 2 of ${PAPER}`,
  },
  {
    id: 'results-rank',
    chapter: 'Results',
    title: 'Results: where Trading-R1 ranks',
    layout: 'bottom',
    grid: '0.85fr 2fr',
    cols: [
      [
        { ul: [
          '[Return](term:return): first or second on every ticker.',
          '[Hit rate](term:hit-rate): near the top, except on META.',
          '[Drawdown](term:drawdown): in the middle or near the bottom. It does not take less risk than the others.',
        ] },
      ],
      [
        { table: { numeric: true, className: 'compact', head: ['Rank of Trading-R1 among 13', 'NVDA', 'AAPL', 'MSFT', 'AMZN', 'META', 'SPY'], rows: [
          ['Return', '1', '2', '1', '2', '2', '1'],
          ['Sharpe ratio', '1', '1', '3', '2', '4', '2'],
          ['Hit rate', '2', '1', '3', '3', '9', '4'],
          ['Max drawdown (1 = smallest)', '11', '7', '7', '5', '10', '9'],
        ] } },
        { p: 'The ranks count Trading-R1 and its two ablations among the 13. [The full tables](card:r1-results).' },
      ],
    ],
    source: `Tables 1 and 2 of ${PAPER}; ranks are ours`,
  },

  // ---------- Data ----------
  {
    id: 'data',
    chapter: 'Data',
    title: 'Data and labels',
    layout: 'side',
    mark: ['teacher'],
    tone: 'data',
    detail: { fig: 'distillation', mark: ['db'] },
    blocks: [
      { h: 'Data' },
      { ul: [
        'Tauric-TR1-DB: about 100,000 samples, 14 tickers, January 2024 to May 2025.',
        'Each sample combines market data, fundamentals, news, sentiment, and macro indicators.',
      ] },
      { h: 'Labels' },
      { ul: [
        'Five actions: strong sell, sell, hold, buy, strong buy.',
        'Computed from returns over the next 3, 7, and 15 days, divided by recent volatility.',
      ] },
      { h: 'Trade-off' },
      { ul: ['Labels are comparable across stocks, but they come from noisy short-term prices.'] },
    ],
    source: `${PAPER}, Section 3; Figure 2`,
  },

  // ---------- Data: what the Reasoning Model opens ----------
  {
    id: 'thesis',
    chapter: 'Data',
    title: 'Thesis distillation: sampling',
    layout: 'detail',
    mark: ['teacher'],
    tone: 'data',
    detail: { fig: 'distillation', mark: ['db', 'sample'] },
    blocks: [{ p: 'For each sample, k of the N kinds of data in Tauric DB are chosen at random.' }],
    source: `Figures 2a and 2b of ${PAPER}, joined`,
  },
  {
    id: 'thesis-keep',
    chapter: 'Data',
    title: 'Thesis distillation: keep if correct',
    layout: 'detail',
    mark: ['teacher'],
    tone: 'data',
    detail: { fig: 'distillation', mark: ['llm', 'if-correct', 'keep', 'reject'] },
    blocks: [{ p: 'A reasoning model (OpenAI o3 / o4-mini, Qwen3) writes a recommendation from the sampled data. It is kept only if it is correct; the others are rejected.' }],
    source: `Figures 2a and 2b of ${PAPER}, joined`,
  },
  {
    id: 'reverse',
    chapter: 'Data',
    title: 'Reverse reasoning distillation: decomposition',
    layout: 'detail',
    mark: ['teacher'],
    tone: 'data',
    detail: { fig: 'distillation', mark: ['sample', 'keep', 'link-data', 'link-recommendation', 'b-sample', 'b-recommendation', 'decompose', 'perspectives'] },
    blocks: [{ p: 'The reasoning model does not show its reasoning. So the kept recommendation and its data go on (the two links down), and GPT-4.1 breaks them into reasoning perspectives: competitors, technical analysis, insider transactions, ...' }],
    source: `Figures 2a and 2b of ${PAPER}, joined`,
  },
  {
    id: 'reverse-merge',
    chapter: 'Data',
    title: 'Reverse reasoning distillation: merge',
    layout: 'detail',
    mark: ['teacher', 'distill'],
    tone: 'data',
    detail: { fig: 'distillation', mark: ['nano', 'merge', 'out'] },
    blocks: [{ p: 'A smaller model, GPT-4.1 nano, writes each perspective out. The parts are merged into the distilled reasoning: the training target of SFT.' }],
    source: `Figures 2a and 2b of ${PAPER}, joined`,
  },
  {
    id: 'distill',
    chapter: 'Data',
    title: 'Design choice: distilled reasoning',
    layout: 'side',
    mark: { data: ['teacher', 'distill'], sft: ['sft1'] },
    blocks: [
      { h: 'Choice' },
      { p: 'Training targets come from "reverse reasoning distillation": a proprietary reasoning model gives a final recommendation, and other LLMs reconstruct the reasoning that leads to it.' },
      { h: 'Reason' },
      { ul: [
        'Proprietary models do not show their reasoning.',
        'Expert-written theses would be too expensive at this scale.',
      ] },
      { h: 'Trade-off' },
      { ul: ['The reasoning is written after the conclusion is known.'] },
    ],
    source: `${PAPER}, Section 3`,
  },

  // ---------- SFT: what the yellow boxes open ----------
  {
    id: 'sft',
    chapter: 'SFT',
    title: 'Supervised fine-tuning: LoRA',
    layout: 'detail',
    mark: SFT,
    tone: 'sft',
    detail: { fig: 'sft', mark: ['sample', 'model', 'lora', 'example'] },
    blocks: [
      { p: 'Each stage starts with [supervised fine-tuning](card:sft): the model learns to reproduce the distilled theses, token by token.' },
      { p: 'It is fine-tuned with [LoRA](card:lora): the pre-trained weights stay fixed and a small low-rank update is learned. The examples are cases of system prompt, user input, and the assistant output to imitate.' },
    ],
    source: `Figure 3 and Section 3 of ${PAPER}`,
  },
  {
    id: 'sft-output',
    chapter: 'SFT',
    title: 'Supervised fine-tuning: the thesis',
    layout: 'detail',
    mark: SFT,
    tone: 'sft',
    detail: { fig: 'sft', mark: ['thesis', 'distilled', 'analysis', 'transaction'] },
    blocks: [{ p: 'The model learns to answer with a structured thesis: the distilled reasoning, an analysis in tagged sections, and a transaction at the end.' }],
    source: `Figure 3 of ${PAPER}`,
  },

  // ---------- RL: what the green boxes open ----------
  {
    id: 'rft',
    chapter: 'RL',
    title: 'Reinforcement fine-tuning: rollouts',
    layout: 'detail',
    mark: RFT,
    tone: 'rft',
    detail: { fig: 'rl', mark: ['sample', 'model', 'thesis', 'proposals', 'actions'] },
    blocks: [
      { p: 'From sampled data, Trading-R1 writes a thesis and a transaction proposal: strong buy, buy, hold, sell, or strong sell.' },
      { p: 'Each output gets one reward, and the model is updated with [GRPO](card:grpo): how a reward becomes a training signal, from the simplest rule to the one Trading-R1 uses.' },
    ],
    source: `Figure 4 and Section 3 of ${PAPER}`,
  },
  {
    id: 'rft-reward',
    chapter: 'RL',
    title: 'Reinforcement fine-tuning: reward',
    layout: 'detail',
    mark: RFT,
    tone: 'rft',
    detail: { fig: 'rl', mark: ['if-well-structured', 'if-correct', 'reward', 'if-wrong', 'penalty', 'matrix'] },
    blocks: [
      { p: 'A well structured thesis and a correct decision are rewarded, and a wrong decision is penalized. The reward combines the three stages, with non-negative weights:' },
      { math: tex`\begin{aligned} R(x) = {} & \lambda_{\text{struct}} R_{\text{structure}}(x) + \lambda_{\text{evid}} R_{\text{evidence}}(x) \\ & + \lambda_{\text{dec}} R_{\text{decision}}(\hat d, d^*) \end{aligned}` },
    ],
    source: `Figure 4 and Appendix (three-stage reward) of ${PAPER}`,
  },
  {
    id: 'structure',
    chapter: 'RL',
    title: 'Stage I: Structure',
    layout: 'detail',
    mark: { sft: ['sft1'], rft: ['rft1', 'structured-reward', 'out1'] },
    detail: {
      examples: '[3 sections](card:r1-structure#1) [6 sections](card:r1-structure#2) [10 sections](card:r1-structure#3)',
      math: [
        {
          label: 'Structure reward', wide: true,
          tex: tex`R_{\text{structure}}(x) = 0.6\, R_{\text{count}}(S) + 0.4\, \frac{1}{N}\sum_{i=1}^{N} R_{\text{struct}}(s_i)`,
        },
        { label: 'Number of analysis sections', tex: tex`R_{\text{count}}(S) = \begin{cases} 1, & 5 \le S \le 7 \\ \max(0.3,\ 0.7\, S/5), & S < 5 \\ \max(0.3,\ 1 - 0.15\,(S-7)), & S > 7 \end{cases}` },
        { label: 'Structure of one section', tex: tex`R_{\text{struct}}(s) = 0.3\,\mathbf{1}_{\text{headers}} + 0.4\,\mathbf{1}_{\text{bullets}} + 0.2\,\mathbf{1}_{\text{bold}} + 0.1\,\mathbf{1}_{\text{tables}}` },
      ],
    },
    blocks: [
      { p: 'The first stage teaches the shape of a thesis. SFT learns from examples, and RFT rewards the structure.' },
      { h: 'Reward' },
      { p: 'Writing 5 to 7 analysis sections earns full credit for the count. The formatting average includes every section, even the conclusion.' },
      { p: 'Markdown headings, bullets, bold text, and tables earn formatting points. A section under 50 words gets 0.2.' },
    ],
    source: `${PAPER}, Section 3 and Appendix (three-stage reward)`,
  },
  {
    id: 'claims',
    chapter: 'RL',
    title: 'Stage II: Claims',
    layout: 'detail',
    mark: { sft: ['sft2'], rft: ['rft2', 'claim-reward', 'out2'] },
    detail: {
      examples: '[Quote + source](card:r1-claims#1) [Quote only](card:r1-claims#2) [Short opinion](card:r1-claims#3)',
      math: [
        {
          label: 'The opinion before the citation', wide: true,
          tex: tex`R_{\text{opinion}}(b) = \begin{cases} 1, & 15 \le w_{\text{op}} \le 90,\ C(b)=1 \\ w_{\text{op}}/15, & w_{\text{op}} < 15,\ C(b)=1 \\ \max(0.5,\ 1 - 0.02\,(w_{\text{op}} - 90)), & w_{\text{op}} > 90,\ C(b)=1 \\ \min(0.3,\ 0.3\, w_{\text{op}}/15), & C(b) = 0 \end{cases}`,
        },
        { label: 'One bullet', tex: tex`R_{\text{bullet}}(b) = 0.4\, R_{\text{opinion}}(b) + 0.35\,\mathbf{1}_{|\mathcal{Q}(b)|>0} + 0.25\,\mathbf{1}_{|\mathcal{S}(b)|>0}` },
        { label: 'A section: harmonic mean of its bullets', tex: tex`R^{\text{section}}_{\text{evidence}}(c) = 0.3\, R^{\text{bullet}}_{\text{count}}(c) + 0.7\, \frac{|\mathcal{B}(c)|}{\sum_{b} 1/\max(0.01,R_{\text{bullet}}(b))}` },
        { label: 'The thesis: harmonic mean of its sections', tex: tex`R_{\text{evidence}}(x) = \frac{|\mathcal{S}_{\text{analysis}}(x)|}{\sum_{c} 1/\max(0.01,R^{\text{section}}_{\text{evidence}}(c))}` },
      ],
    },
    blocks: [
      { p: 'Each bullet pairs an opinion with a quote in italics and a source in backticks.' },
      { p: 'With both markers present ($C(b)=1$), 15–90 words before the first marker earn full opinion credit.' },
      { p: 'A section earns full count credit for 4–7 bullets. Harmonic means carry a weak bullet’s score through to the thesis.' },
    ],
    source: `${PAPER}, Section 3 and Appendix (three-stage reward)`,
  },
  {
    id: 'decision',
    chapter: 'RL',
    title: 'Stage III: Decision',
    layout: 'side',
    mark: { sft: ['sft3'], rft: ['rft3', 'out3'] },
    detail: { fig: 'matrix' },
    blocks: [
      { p: 'The third stage rewards the decision itself.' },
      { h: 'Reward' },
      { p: 'The action is compared with the label using an asymmetric matrix (below; rows are predictions, columns the truth). Wrong bullish calls are penalized about 12% more than wrong bearish calls.' },
      { math: tex`R_{\text{decision}}(\hat d, d^*) = \mathbf{M}_{\hat d,\, d^*} \cdot \lambda_{\text{dec}}` },
      { p: 'An answer with no valid decision gets −1.5, as bad as a call in the wrong direction.' },
    ],
    source: `${PAPER}, Section 3 and Appendix (three-stage reward)`,
  },
  {
    id: 'mixture',
    chapter: 'RL',
    title: 'Mixture SFT',
    layout: 'side',
    mark: { sft: ['mix', 'enhance'], accent: ['final'] },
    blocks: [
      { p: 'After the three stages, a last supervised step, Mixture SFT, enhances the structure of the thesis and the format of the claims. Its result is Trading-R1.' },
    ],
    source: `Figure 1 of ${PAPER}`,
  },

  // ---------- Limitations ----------
  {
    id: 'limitations',
    chapter: 'Limitations',
    title: 'Limitations',
    layout: 'bottom',
    grid: '1fr',
    cols: [
      [{ ul: [
        'The test window is inside the training period: the data runs from January 2024 to May 2025, and June to August 2024 is cut out of it. The model trained on the nine months after the test.',
        'Three months, six large tickers, one backtest each: no spread over runs is reported.',
        'The backtest setup is not stated: how the five actions become [position](term:position) sizes, at what price they are executed, and whether trading and [short-selling](term:long-short) [costs](term:transaction-cost) are charged.',
        'Every baseline is a language model: there is no [buy-and-hold](term:buy-and-hold), so how much of the return is the market itself is not shown.',
        'Qwen3, the backbone and the strongest baseline, was released in 2025: its pretraining may include the test months.',
        'Text and tables disagree: on NVDA the text and the heatmap give a Sharpe of 1.88, the table 2.72 (the same as SFT only); the text calls 64.0% on SPY a leading hit rate (Qwen3-32B: 70.4%); and GOOGL, named in the evaluation, is in no table.',
        'The training data (Tauric-TR1-DB) is not public, so the results cannot be reproduced.',
        'The authors: training on large-cap AI stocks in the 2024–2025 rally gives a [long bias](term:long-bias); they recommend the model as a research tool, not for high-stakes trading.',
      ] }],
    ],
    source: `${PAPER}, Sections 3–5 and Industrial Applications and Future Work`,
  },
];

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a module goes to the stop that explains it.
export const OPEN = {
  schema: {
    teacher: 'thesis', planning: 'thesis', distill: 'distill',
    stage1: 'structure', stage2: 'claims', stage3: 'decision',
    sft1: 'sft', ex1: 'sft', sft2: 'sft', ex2: 'sft', sft3: 'sft', ex3: 'sft',
    rft1: 'rft', rft2: 'rft', rft3: 'rft',
    out1: 'structure', 'structured-reward': 'structure',
    out2: 'claims', 'claim-reward': 'claims', 'distill-augmentation': 'claims',
    out3: 'decision', 'self-augmentation': 'decision', 'self-augmentation-3': 'decision',
    mix: 'mixture', final: 'mixture', enhance: 'mixture', legend: 'pipeline',
  },
  distillation: {
    db: 'thesis', sample: 'thesis',
    llm: 'thesis-keep', 'if-correct': 'thesis-keep', keep: 'thesis-keep', reject: 'thesis-keep', proposal: 'thesis-keep',
    'b-sample': 'reverse', 'b-recommendation': 'reverse', decompose: 'reverse', perspectives: 'reverse',
    nano: 'reverse-merge', merge: 'reverse-merge', out: 'reverse-merge',
  },
  sft: {
    sample: 'sft', finetune: 'sft', model: 'sft', lora: 'sft', example: 'sft',
    response: 'sft-output', thesis: 'sft-output', distilled: 'sft-output', analysis: 'sft-output', transaction: 'sft-output',
  },
  rl: {
    db: 'rft', sample: 'rft', model: 'rft', thesis: 'rft', proposals: 'rft', actions: 'rft',
    reward: 'rft-reward', penalty: 'rft-reward', matrix: 'rft-reward',
    'if-well-structured': 'rft-reward', 'if-correct': 'rft-reward', 'if-wrong': 'rft-reward',
  },
};
