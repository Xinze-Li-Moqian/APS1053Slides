import fig1 from '../figures/trading-r1-fig1-training-schema.png';
import fig2a from '../figures/trading-r1-fig2a-thesis-distillation.png';
import fig2b from '../figures/trading-r1-fig2b-reverse-reasoning-distillation.png';
import fig3 from '../figures/trading-r1-fig3-supervised-finetuning.png';
import fig4 from '../figures/trading-r1-fig4-reinforcement-learning.png';

// Part 2 of Talk 1: Trading-R1. The training pipeline, and what is said at each stop of the walk through it.
//
// Paper: Xiao, Wang, Zhao, et al., "Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning",
// arXiv:2509.11420. The drawing follows Figure 1 of the paper (the pipeline), and the four figures that detail it
// (2a, 2b, 3, 4) are drawn again below the part of the pipeline that each one opens up.
//
// The same drawing kit as Part 1 (part1/figure.js) is used: a role is a tile with one small object on it,
// the stages are bases that seat their roles, and the view moves from stop to stop. The objects mean:
//   cabinet  data           stand   a model             papers  text the model reads or writes
//   bars     a reward       rise    kept / rewarded     fall    rejected / penalized
//   people   several views  low     a small adapter     terminal the finished model
// A dashed link opens a role into its detail, which lies below it.

export const NODES = [
  // the pipeline (Figure 1)
  { id: 'db', label: 'Tauric-TR1-DB', kind: 'cabinet', at: [0, 0] },
  { id: 'teacher', label: 'Reasoning model', kind: 'stand', at: [150, 0] },
  { id: 'sft1', label: 'Structure SFT', kind: 'papers', name: 'above', shift: -30 },
  { id: 'rft1', label: 'Structure RFT', kind: 'bars', shift: -70 },
  { id: 'sft2', label: 'Claims SFT', kind: 'papers', name: 'above', shift: -30 },
  { id: 'rft2', label: 'Claims RFT', kind: 'bars', shift: -70 },
  { id: 'sft3', label: 'Decision SFT', kind: 'papers', name: 'above', shift: -30 },
  { id: 'rft3', label: 'Decision RFT', kind: 'bars', shift: -70 },
  { id: 'mix', label: 'Mixture SFT', kind: 'stand', at: [900, 0] },
  { id: 'final', label: 'Trading-R1', kind: 'terminal', at: [1000, 0] },

  // Figures 2a and 2b: where the training theses come from
  { id: 'd_data', label: 'Sampled data', kind: 'cabinet', at: [0, 170] },
  { id: 'd_llm', label: 'o3 / o4-mini, Qwen3', kind: 'stand', at: [100, 170] },
  { id: 'd_keep', label: 'Recommendation', kind: 'rise', at: [200, 140] },
  { id: 'd_drop', label: 'Rejected sample', kind: 'fall', at: [200, 200] },
  { id: 'd_split', label: 'Decomposition', kind: 'stand', at: [100, 330] },
  { id: 'd_views', label: 'Reasoning perspectives', kind: 'people', at: [215, 330] },
  { id: 'd_nano', label: 'Distillation', kind: 'stand', at: [330, 330] },
  { id: 'd_out', label: 'Distilled reasoning', kind: 'papers', at: [445, 330] },

  // Figure 3: supervised fine-tuning
  { id: 's_data', label: 'Sampled data', kind: 'cabinet', at: [500, 200] },
  { id: 's_lora', label: 'Trading-R1 + LoRA', kind: 'low', at: [610, 200] },
  { id: 's_thesis', label: 'Thesis', kind: 'papers', at: [720, 200] },

  // Figure 4: reinforcement fine-tuning
  { id: 'r_model', label: 'Trading-R1', kind: 'terminal', at: [830, 200] },
  { id: 'r_thesis', label: 'Thesis', kind: 'papers', at: [950, 170] },
  { id: 'r_prop', label: 'Transaction proposal', kind: 'bars', at: [950, 230] },
  { id: 'r_reward', label: 'Reward', kind: 'rise', at: [1070, 170] },
  { id: 'r_penalty', label: 'Penalty', kind: 'fall', at: [1070, 230] },
];

// A stage is one base with its two roles: first the supervised step, then the reinforcement step.
export const BASES = [
  { id: 'stage1', shape: 'long', at: [330, 0], roles: ['sft1', 'rft1'] },
  { id: 'stage2', shape: 'long', at: [530, 0], roles: ['sft2', 'rft2'] },
  { id: 'stage3', shape: 'long', at: [730, 0], roles: ['sft3', 'rft3'] },
];

// 'fixed': a step of the pipeline. 'cond': a way of reading, drawn dashed: either a branch that is
// not always taken (a rejected sample, a penalty) or the link that opens a role into its detail.
export const EDGES = [
  { from: 'db', to: 'teacher', kind: 'fixed' },
  { from: 'teacher', to: 'sft1', kind: 'fixed' },
  { from: 'sft1', to: 'rft1', kind: 'fixed' },
  { from: 'rft1', to: 'sft2', kind: 'fixed' },
  { from: 'sft2', to: 'rft2', kind: 'fixed' },
  { from: 'rft2', to: 'sft3', kind: 'fixed' },
  { from: 'sft3', to: 'rft3', kind: 'fixed' },
  { from: 'rft3', to: 'mix', kind: 'fixed' },
  { from: 'mix', to: 'final', kind: 'fixed' },

  { from: 'db', to: 'd_data', kind: 'cond' },
  { from: 'teacher', to: 'd_llm', kind: 'cond' },
  { from: 'd_data', to: 'd_llm', kind: 'fixed' },
  { from: 'd_llm', to: 'd_keep', kind: 'fixed' },
  { from: 'd_llm', to: 'd_drop', kind: 'cond' },
  { from: 'd_keep', to: 'd_split', kind: 'fixed' },
  { from: 'd_data', to: 'd_split', kind: 'fixed' },
  { from: 'd_split', to: 'd_views', kind: 'fixed' },
  { from: 'd_views', to: 'd_nano', kind: 'fixed' },
  { from: 'd_nano', to: 'd_out', kind: 'fixed' },

  { from: 'sft1', to: 's_data', kind: 'cond' },
  { from: 's_data', to: 's_lora', kind: 'fixed' },
  { from: 's_lora', to: 's_thesis', kind: 'fixed' },

  { from: 'rft3', to: 'r_model', kind: 'cond' },
  { from: 'r_model', to: 'r_thesis', kind: 'fixed' },
  { from: 'r_model', to: 'r_prop', kind: 'fixed' },
  { from: 'r_thesis', to: 'r_reward', kind: 'fixed' },
  { from: 'r_prop', to: 'r_reward', kind: 'fixed' },
  { from: 'r_prop', to: 'r_penalty', kind: 'cond' },
];

const PAPER = 'Xiao et al., Trading-R1 (2025)';
const STAGES = ['sft1', 'rft1', 'sft2', 'rft2', 'sft3', 'rft3'];
const SUPERVISED = ['sft1', 'sft2', 'sft3'];
const REINFORCEMENT = ['rft1', 'rft2', 'rft3'];

// One stop per press of the arrow key. The fields are those of part1/content.js.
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
        { p: 'General-purpose LLMs are not trained to make trading decisions.' },
        { ul: ['Financial data is noisy, and longer reasoning can add errors instead of quality.'] },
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
    id: 'data',
    chapter: 'Overview',
    title: 'Data and labels',
    layout: 'side',
    focus: ['db'],
    active: ['db'],
    blocks: [
      { h: 'Data' },
      { ul: [
        'Tauric-TR1-DB: about 100,000 samples, 14 tickers, January 2024 to May 2025.',
        'Each sample combines market data, fundamentals, news, sentiment, and macro indicators.',
      ] },
      { flag: 'We could not find a public release of this dataset.' },
      { h: 'Labels' },
      { ul: [
        'Five actions: strong sell, sell, hold, buy, strong buy.',
        'Computed from returns over the next 3, 7, and 15 days, divided by recent volatility.',
      ] },
      { h: 'Trade-off' },
      { ul: ['Labels are comparable across stocks, but they come from noisy short-term prices.'] },
    ],
    source: `${PAPER}, Section 3`,
  },
  {
    id: 'pipeline',
    chapter: 'Overview',
    title: 'Training pipeline',
    layout: 'bottom',
    grid: '330px 1fr',
    active: STAGES,
    pass: [
      [{ from: 'db', to: 'teacher', label: 'sampled data' }],
      [{ from: 'teacher', to: 'sft1', label: 'Distill' }],
      [{ from: 'sft1', to: 'rft1', label: 'Structured Reward' }],
      [{ from: 'rft1', to: 'sft2', label: 'Distill Augmentation' }],
      [{ from: 'sft2', to: 'rft2', label: 'Claim Reward' }],
      [{ from: 'rft2', to: 'sft3', label: 'Self Augmentation' }],
      [{ from: 'sft3', to: 'rft3', label: 'Self Augmentation' }],
      [{ from: 'rft3', to: 'mix' }],
      [{ from: 'mix', to: 'final', label: 'Enhance Thesis Structure & Claim Format' }],
    ],
    cols: [
      [
        { p: 'Three stages: structure, claims, decision. Each stage starts with supervised fine-tuning (SFT) and continues with reinforcement fine-tuning (RFT).' },
        { p: 'Click a role to open it. A dashed link leads to the detail below.' },
      ],
      [{ fig: fig1, ratio: '2400 / 671', alt: 'Training schema with three stages (structure, claims, decision), each with supervised fine-tuning followed by reinforcement fine-tuning' }],
    ],
    source: `Figure 1 of ${PAPER}`,
  },

  // ---------- Data ----------
  {
    id: 'thesis',
    chapter: 'Data',
    title: 'Thesis distillation',
    layout: 'side',
    focus: ['d_data', 'd_llm', 'd_keep', 'd_drop'],
    active: ['d_data', 'd_llm', 'd_keep', 'd_drop'],
    pass: [
      [{ from: 'd_data', to: 'd_llm', label: 'k of N data types' }],
      [{ from: 'd_llm', to: 'd_keep', label: 'if correct' }, { from: 'd_llm', to: 'd_drop', label: 'if wrong' }],
    ],
    blocks: [
      { p: 'Sampled data is given to a reasoning model. Its recommendation is kept only if it is correct.' },
      { fig: fig2a, ratio: '2400 / 342', alt: 'Sampled data from the database goes to reasoning models; correct recommendations are kept and the others are rejected' },
    ],
    source: `Figure 2a of ${PAPER}`,
  },
  {
    id: 'reverse',
    chapter: 'Data',
    title: 'Reverse reasoning distillation',
    layout: 'side',
    focus: ['d_split', 'd_views', 'd_nano', 'd_out'],
    active: ['d_split', 'd_views', 'd_nano', 'd_out'],
    pass: [
      [{ from: 'd_keep', to: 'd_split', label: 'recommendation' }, { from: 'd_data', to: 'd_split', label: 'data' }],
      [{ from: 'd_split', to: 'd_views', label: 'perspectives' }],
      [{ from: 'd_views', to: 'd_nano' }],
      [{ from: 'd_nano', to: 'd_out', label: 'merged' }],
    ],
    blocks: [
      { p: 'One LLM breaks the recommendation into reasoning steps, and a smaller one writes each step out. The merged text is the training target.' },
      { fig: fig2b, ratio: '2400 / 496', alt: 'The data and the recommendation are decomposed into reasoning perspectives by one model, written out by a smaller model, and merged into distilled reasoning' },
    ],
    source: `Figure 2b of ${PAPER}`,
  },

  // ---------- SFT ----------
  {
    id: 'sft',
    chapter: 'SFT',
    title: 'Supervised fine-tuning',
    layout: 'side',
    focus: ['s_data', 's_lora', 's_thesis'],
    active: ['s_data', 's_lora', 's_thesis'],
    pass: [
      [{ from: 'sft1', to: 's_data', label: 'distilled theses' }],
      [{ from: 's_data', to: 's_lora' }],
      [{ from: 's_lora', to: 's_thesis', label: 'thesis + transaction' }],
    ],
    blocks: [
      { p: 'Fine-tuning with LoRA teaches the model to write a structured thesis that ends with a transaction decision.' },
      { fig: fig3, ratio: '2400 / 511', alt: 'Supervised fine-tuning with LoRA on sampled data, producing a thesis with structured analysis and a transaction' },
    ],
    source: `Figure 3 of ${PAPER}`,
  },
  {
    id: 'supervised-choice',
    chapter: 'SFT',
    title: 'Design choice: distilled reasoning',
    layout: 'side',
    focus: SUPERVISED,
    active: SUPERVISED,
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

  // ---------- RL ----------
  {
    id: 'rft',
    chapter: 'RL',
    title: 'Reinforcement fine-tuning',
    layout: 'side',
    focus: ['r_model', 'r_thesis', 'r_prop', 'r_reward', 'r_penalty'],
    active: ['r_model', 'r_thesis', 'r_prop', 'r_reward', 'r_penalty'],
    pass: [
      [{ from: 'rft3', to: 'r_model' }],
      [{ from: 'r_model', to: 'r_thesis' }, { from: 'r_model', to: 'r_prop' }],
      [
        { from: 'r_thesis', to: 'r_reward', label: 'if well structured' },
        { from: 'r_prop', to: 'r_reward', label: 'if correct' },
        { from: 'r_prop', to: 'r_penalty', label: 'if wrong' },
      ],
    ],
    blocks: [
      { p: 'The reward combines structure, claims, and decision. A wrong decision is penalized.' },
      { fig: fig4, ratio: '2400 / 440', alt: 'The model produces a thesis and a transaction proposal; well structured and correct outputs are rewarded, wrong decisions are penalized' },
    ],
    source: `Figure 4 of ${PAPER}`,
  },
  {
    id: 'rewards',
    chapter: 'RL',
    title: 'Rewards',
    layout: 'side',
    focus: REINFORCEMENT,
    active: REINFORCEMENT,
    blocks: [
      { p: 'One reward for each stage:' },
      { h: 'Structure' },
      { p: 'The thesis has 5 to 7 analysis sections, with headers, bullets, and tables.' },
      { h: 'Evidence' },
      { p: 'Each bullet has an opinion, a quote, and a source.' },
      { h: 'Decision' },
      { p: 'The action is compared with the label using an asymmetric matrix. Wrong bullish calls are penalized about 12% more than wrong bearish calls.' },
    ],
    source: `${PAPER}, Appendix`,
  },
];

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a role goes to the stop that explains it.
export const STOP_OF_NODE = {
  db: 'data', teacher: 'thesis', mix: 'pipeline', final: 'pipeline',
  sft1: 'sft', sft2: 'supervised-choice', sft3: 'supervised-choice',
  rft1: 'rewards', rft2: 'rewards', rft3: 'rft',
  d_data: 'thesis', d_llm: 'thesis', d_keep: 'thesis', d_drop: 'thesis',
  d_split: 'reverse', d_views: 'reverse', d_nano: 'reverse', d_out: 'reverse',
  s_data: 'sft', s_lora: 'sft', s_thesis: 'sft',
  r_model: 'rft', r_thesis: 'rft', r_prop: 'rft', r_reward: 'rft', r_penalty: 'rft',
};
