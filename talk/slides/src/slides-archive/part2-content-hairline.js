import fig1 from '../figures/trading-r1-fig1-training-schema.png';
import fig2a from '../figures/trading-r1-fig2a-thesis-distillation.png';
import fig2b from '../figures/trading-r1-fig2b-reverse-reasoning-distillation.png';
import fig3 from '../figures/trading-r1-fig3-supervised-finetuning.png';
import fig4 from '../figures/trading-r1-fig4-reinforcement-learning.png';

// Part 2 of Talk 1: Trading-R1. The training pipeline, and what is said at each stop of the walk through it.
//
// Paper: Xiao, Wang, Zhao, et al., "Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning",
// arXiv:2509.11420. The drawing is made of two parts, both in the manner of Hairline:
//   - Figure 1 of the paper, module for module, in the middle of the page: Reasoning Model with its planning
//     sections; three stages, each a base that seats SFT and RFT one above the other, with "Examples, Memories"
//     beside SFT and the example of what RFT works on beside RFT; Mixture SFT, and Trading-R1 under it.
//   - below it, three flowcharts that are Figures 2a and 2b (where the training theses come from),
//     3 (supervised fine-tuning) and 4 (reinforcement fine-tuning), each one drawn again with the same kit.
// A stop frames the roles it is about together with the flowchart that opens them up, and gives them one
// colour: yellow for SFT and green for RFT, as in Figure 1; blue for the data. Every role is a button.
// The words on the arrows of the figures are written on the links. A link without a head in a figure
// (a box hung under SFT or RFT) is dashed here.
// The kit is the one of Part 1 (part1/figure.js): a role is a tile with one small object on it.

export const TONES = { sft: '#f4e3a1', rft: '#a9dba0', data: '#8fc5e8' };

// The floor is read as the figure is: across, then down. Each stage keeps SFT at the top and RFT below it,
// with the box of examples hung beside SFT and the example of what RFT works on beside RFT.
const TOP = -84; // the row of the SFT roles
const LOW = 40; // and of the RFT roles
const SEAT = { sft: [-22, TOP], ex: [30, -40], rft: [-22, LOW], out: [30, 84] };
const EXTENT = [-50, -122, 62, 110];
const stage = (n, label, at) => ({
  id: `stage${n}`,
  label,
  shape: 'grid',
  at,
  extent: EXTENT,
  roles: [`sft${n}`, `ex${n}`, `rft${n}`, `out${n}`],
  seat: { [`sft${n}`]: SEAT.sft, [`ex${n}`]: SEAT.ex, [`rft${n}`]: SEAT.rft, [`out${n}`]: SEAT.out },
});

export const NODES = [
  // ---------- Figure 1 ----------
  { id: 'teacher', label: 'Reasoning Model', kind: 'stand', at: [0, TOP], tone: 'data' },
  { id: 'planning', label: 'Planning sections', on: 'teacher' },

  { id: 'sft1', label: 'SFT', kind: 'middle', name: 'above', tone: 'sft' },
  { id: 'ex1', label: 'Examples · Memories', kind: 'papers', name: 'right', tone: 'sft' },
  { id: 'rft1', label: 'RFT', kind: 'bars', name: 'above', tone: 'rft' },
  { id: 'out1', label: 'Tagged sections', kind: 'cabinet', name: 'right', tone: 'rft' },

  { id: 'sft2', label: 'SFT', kind: 'middle', name: 'above', tone: 'sft' },
  { id: 'ex2', label: 'Examples · Memories', kind: 'papers', name: 'right', tone: 'sft' },
  { id: 'rft2', label: 'RFT', kind: 'bars', name: 'above', tone: 'rft' },
  { id: 'out2', label: 'Insight · Evidence · Source', kind: 'cabinet', name: 'right', tone: 'rft' },

  { id: 'sft3', label: 'SFT', kind: 'middle', name: 'above', tone: 'sft' },
  { id: 'ex3', label: 'Examples · Memories', kind: 'papers', name: 'right', tone: 'sft' },
  { id: 'rft3', label: 'RFT', kind: 'bars', name: 'above', tone: 'rft' },
  { id: 'out3', label: 'Truth · Prediction · Reward', kind: 'cabinet', name: 'right', tone: 'rft' },

  { id: 'mix', label: 'Mixture SFT', kind: 'stand', at: [1240, TOP], tone: 'sft' },
  { id: 'final', label: 'Trading-R1', kind: 'terminal', at: [1240, LOW], name: 'right' },

  // ---------- Figures 2a and 2b: where the training theses come from ----------
  { id: 'd_db', label: 'Tauric DB', kind: 'cabinet', at: [20, 300], tone: 'data' },
  { id: 'd_types', label: 'News · Profile · Charts · …', on: 'd_db', always: true },
  { id: 'd_sample', label: 'Sampled data', kind: 'papers', at: [150, 300], name: 'above', tone: 'data' },
  { id: 'd_llm', label: 'o3 / o4-mini · Qwen3', kind: 'stand', at: [280, 300], tone: 'data' },
  { id: 'd_keep', label: 'Recommendation', kind: 'rise', at: [410, 262], name: 'above', tone: 'data' },
  { id: 'd_drop', label: 'Rejected sampling', kind: 'fall', at: [410, 338], tone: 'data' },
  { id: 'd_split', label: 'Decomposition', kind: 'stand', at: [150, 440], tone: 'data' },
  { id: 'd_views', label: 'Reasoning perspectives', kind: 'people', at: [280, 440], name: 'above', tone: 'data' },
  { id: 'd_nano', label: 'Distillation', kind: 'stand', at: [410, 440], tone: 'data' },
  { id: 'd_out', label: 'Distilled reasoning', kind: 'papers', at: [540, 440], name: 'above', tone: 'data' },

  // ---------- Figure 3: supervised fine-tuning ----------
  { id: 's_sample', label: 'Sampled data', kind: 'papers', at: [660, 330], name: 'above', tone: 'sft' },
  { id: 's_model', label: 'Trading-R1', kind: 'terminal', at: [790, 330], tone: 'sft' },
  { id: 's_lora', label: 'LoRA', on: 's_model', always: true },
  { id: 's_thesis', label: 'Thesis', kind: 'papers', at: [920, 330], name: 'above', tone: 'sft' },
  { id: 's_dist', label: 'Distilled reasoning', kind: 'papers', at: [1060, 270], name: 'above', tone: 'sft' },
  { id: 's_ana', label: 'Structured analysis', kind: 'cabinet', at: [1060, 330], tone: 'sft' },
  { id: 's_txn', label: 'Transaction', kind: 'bars', at: [1060, 390], tone: 'sft' },
  { id: 's_case', label: 'Example case', kind: 'papers', at: [790, 440], tone: 'sft' },

  // ---------- Figure 4: reinforcement fine-tuning ----------
  { id: 'r_sample', label: 'Sampled data', kind: 'papers', at: [660, 560], name: 'above', tone: 'rft' },
  { id: 'r_model', label: 'Trading-R1', kind: 'terminal', at: [790, 560], tone: 'rft' },
  { id: 'r_thesis', label: 'Thesis', kind: 'papers', at: [920, 522], name: 'above', tone: 'rft' },
  { id: 'r_prop', label: 'Transaction proposals', kind: 'bars', at: [920, 598], tone: 'rft' },
  { id: 'r_reward', label: 'Reward', kind: 'rise', at: [1060, 522], name: 'above', tone: 'rft' },
  { id: 'r_matrix', label: 'α·Structure + β·Claims + γ·Decision', on: 'r_reward', always: true },
  { id: 'r_penalty', label: 'Penalty', kind: 'fall', at: [1060, 598], tone: 'rft' },
];

export const BASES = [
  stage(1, 'Stage I: Structure', [260, 0]),
  stage(2, 'Stage II: Claims', [580, 0]),
  stage(3, 'Stage III: Decision', [900, 0]),
];

// 'fixed': an arrow of a figure. 'cond': a line without a head in the figure, drawn dashed.
// `direct`: the link runs from role to role, not from stage to stage.
// `caption` is what the figure writes on the arrow; `side` writes it to the right (or the left) of a link that runs down.
export const EDGES = [
  // Figure 1
  { from: 'teacher', to: 'sft1', kind: 'fixed', direct: true, caption: 'Distill' },
  { from: 'ex1', to: 'sft1', kind: 'cond' },
  { from: 'sft1', to: 'rft1', kind: 'fixed', caption: 'Structured Reward', side: 'left' },
  { from: 'rft1', to: 'out1', kind: 'cond' },
  { from: 'rft1', to: 'sft2', kind: 'fixed', direct: true, caption: 'Distill Augmentation' },
  { from: 'ex2', to: 'sft2', kind: 'cond' },
  { from: 'sft2', to: 'rft2', kind: 'fixed', caption: 'Claim Reward', side: 'left' },
  { from: 'rft2', to: 'out2', kind: 'cond' },
  { from: 'rft2', to: 'sft3', kind: 'fixed', direct: true, caption: 'Self Augmentation' },
  { from: 'ex3', to: 'sft3', kind: 'cond' },
  { from: 'sft3', to: 'rft3', kind: 'fixed', caption: 'Self Augmentation', side: 'left' },
  { from: 'rft3', to: 'out3', kind: 'cond' },
  { from: 'rft3', to: 'mix', kind: 'fixed', direct: true },
  { from: 'mix', to: 'final', kind: 'fixed', direct: true, caption: 'Enhance Thesis Structure\n& Claim Format', side: 'left' },

  // Figure 2a
  { from: 'd_db', to: 'd_sample', kind: 'fixed' },
  { from: 'd_sample', to: 'd_llm', kind: 'fixed' },
  { from: 'd_llm', to: 'd_keep', kind: 'fixed', caption: 'If Correct' },
  { from: 'd_llm', to: 'd_drop', kind: 'cond' },
  // Figure 2b
  { from: 'd_sample', to: 'd_split', kind: 'fixed' },
  { from: 'd_keep', to: 'd_split', kind: 'fixed' },
  { from: 'd_split', to: 'd_views', kind: 'fixed' },
  { from: 'd_views', to: 'd_nano', kind: 'fixed' },
  { from: 'd_nano', to: 'd_out', kind: 'fixed', caption: 'Merge' },

  // Figure 3
  { from: 's_sample', to: 's_model', kind: 'fixed' },
  { from: 's_case', to: 's_model', kind: 'cond' },
  { from: 's_model', to: 's_thesis', kind: 'fixed' },
  { from: 's_thesis', to: 's_dist', kind: 'fixed' },
  { from: 's_thesis', to: 's_ana', kind: 'fixed' },
  { from: 's_thesis', to: 's_txn', kind: 'fixed' },

  // Figure 4
  { from: 'r_sample', to: 'r_model', kind: 'fixed' },
  { from: 'r_model', to: 'r_thesis', kind: 'fixed' },
  { from: 'r_model', to: 'r_prop', kind: 'fixed' },
  { from: 'r_thesis', to: 'r_reward', kind: 'fixed', caption: 'If Well Structured' },
  { from: 'r_prop', to: 'r_reward', kind: 'fixed', caption: 'If Correct' },
  { from: 'r_prop', to: 'r_penalty', kind: 'cond', caption: 'If wrong' },
];

const PAPER = 'Xiao et al., Trading-R1 (2025)';
const PIPELINE = ['teacher', 'planning', 'sft1', 'ex1', 'rft1', 'out1', 'sft2', 'ex2', 'rft2', 'out2', 'sft3', 'ex3', 'rft3', 'out3', 'mix', 'final'];
const STAGE = (n) => [`sft${n}`, `ex${n}`, `rft${n}`, `out${n}`];
const TRAINED = ['sft1', 'rft1', 'sft2', 'rft2', 'sft3', 'rft3'];
const SUPERVISED = ['sft1', 'sft2', 'sft3'];
const REINFORCED = ['rft1', 'rft2', 'rft3'];
const DISTILL_2A = ['d_db', 'd_sample', 'd_llm', 'd_keep', 'd_drop'];
const DISTILL_2B = ['d_sample', 'd_keep', 'd_split', 'd_views', 'd_nano', 'd_out'];
const SFT_CHART = ['s_sample', 's_model', 's_thesis', 's_dist', 's_ana', 's_txn', 's_case'];
const RFT_CHART = ['r_sample', 'r_model', 'r_thesis', 'r_prop', 'r_reward', 'r_penalty'];

// One stop per press of the arrow key. The fields are those of part1/content.js, and
//   tint   the colour of the roles at work: a colour, or 'tones' for the colour of the tone of each role
export const STOPS = [
  // ---------- Overview ----------
  {
    id: 'motivation',
    chapter: 'Overview',
    title: 'Part 2: Trading-R1',
    layout: 'bottom',
    grid: '1fr 1fr',
    focus: PIPELINE,
    room: [170, 10],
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
    focus: ['teacher', 'planning'],
    active: ['teacher'],
    tint: TONES.data,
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
    focus: PIPELINE,
    room: [170, 10],
    active: TRAINED,
    tint: 'tones',
    pass: [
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
        { p: 'Three stages: structure, claims, decision. Each stage starts with supervised fine-tuning (SFT, yellow) and continues with reinforcement fine-tuning (RFT, green).' },
        { p: 'The drawing follows the figure on the right, box for box. Click a role to open it: the flowchart that details it is drawn below.' },
      ],
      [{ fig: fig1, ratio: '2400 / 671', alt: 'Training schema with three stages (structure, claims, decision), each with supervised fine-tuning followed by reinforcement fine-tuning' }],
    ],
    source: `Figure 1 of ${PAPER}`,
  },

  // ---------- Data: what the Reasoning Model opens ----------
  {
    id: 'thesis',
    chapter: 'Data',
    title: 'Thesis distillation',
    layout: 'side',
    focus: ['teacher', 'planning', ...DISTILL_2A],
    room: [100, 50],
    active: ['teacher', ...DISTILL_2A],
    tint: TONES.data,
    pass: [
      [{ from: 'd_db', to: 'd_sample', label: 'k of N' }],
      [{ from: 'd_sample', to: 'd_llm' }],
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
    focus: ['teacher', 'planning', ...DISTILL_2B],
    room: [100, 50],
    active: ['teacher', ...DISTILL_2B],
    tint: TONES.data,
    pass: [
      [{ from: 'd_sample', to: 'd_split', label: 'data' }, { from: 'd_keep', to: 'd_split', label: 'recommendation' }],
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
  {
    id: 'distill',
    chapter: 'Data',
    title: 'Design choice: distilled reasoning',
    layout: 'side',
    focus: ['teacher', 'planning', 'ex1', 'sft1'],
    active: ['teacher', 'sft1'],
    tint: 'tones',
    pass: [[{ from: 'teacher', to: 'sft1', label: 'Distill' }]],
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

  // ---------- SFT: what its roles open ----------
  {
    id: 'sft',
    chapter: 'SFT',
    title: 'Supervised fine-tuning',
    layout: 'side',
    focus: [...SUPERVISED, ...SFT_CHART],
    room: [120, 50],
    active: [...SUPERVISED, 'mix', ...SFT_CHART],
    tint: TONES.sft,
    pass: [
      [{ from: 's_sample', to: 's_model' }],
      [{ from: 's_model', to: 's_thesis', label: 'thesis' }],
      [{ from: 's_thesis', to: 's_dist' }, { from: 's_thesis', to: 's_ana' }, { from: 's_thesis', to: 's_txn' }],
    ],
    blocks: [
      { p: 'Fine-tuning with LoRA teaches the model to write a structured thesis that ends with a transaction decision.' },
      { fig: fig3, ratio: '2400 / 511', alt: 'Supervised fine-tuning with LoRA on sampled data, producing a thesis with structured analysis and a transaction' },
    ],
    source: `Figure 3 of ${PAPER}`,
  },

  // ---------- RL: what its roles open ----------
  {
    id: 'rft',
    chapter: 'RL',
    title: 'Reinforcement fine-tuning',
    layout: 'side',
    focus: [...REINFORCED, ...RFT_CHART],
    room: [120, 50],
    active: [...REINFORCED, ...RFT_CHART],
    tint: TONES.rft,
    pass: [
      [{ from: 'r_sample', to: 'r_model' }],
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
    id: 'structure',
    chapter: 'RL',
    title: 'Stage I: Structure',
    layout: 'side',
    focus: STAGE(1),
    active: ['sft1', 'rft1'],
    tint: 'tones',
    pass: [[{ from: 'sft1', to: 'rft1', label: 'Structured Reward' }]],
    blocks: [
      { p: 'The first stage teaches the shape of a thesis. SFT learns from examples, and RFT rewards the structure.' },
      { h: 'Reward' },
      { p: 'The thesis has 5 to 7 analysis sections, with headers, bullets, and tables.' },
    ],
    source: `${PAPER}, Section 3 and Appendix`,
  },
  {
    id: 'claims',
    chapter: 'RL',
    title: 'Stage II: Claims',
    layout: 'side',
    focus: STAGE(2),
    active: ['sft2', 'rft2'],
    tint: 'tones',
    pass: [
      [{ from: 'rft1', to: 'sft2', label: 'Distill Augmentation' }],
      [{ from: 'sft2', to: 'rft2', label: 'Claim Reward' }],
    ],
    blocks: [
      { p: 'The second stage teaches the model to support what it says.' },
      { h: 'Reward' },
      { p: 'Each bullet has an opinion, a quote, and a source.' },
    ],
    source: `${PAPER}, Section 3 and Appendix`,
  },
  {
    id: 'decision',
    chapter: 'RL',
    title: 'Stage III: Decision',
    layout: 'side',
    focus: STAGE(3),
    active: ['sft3', 'rft3'],
    tint: 'tones',
    pass: [
      [{ from: 'rft2', to: 'sft3', label: 'Self Augmentation' }],
      [{ from: 'sft3', to: 'rft3', label: 'Self Augmentation' }],
    ],
    blocks: [
      { p: 'The third stage rewards the decision itself.' },
      { h: 'Reward' },
      { p: 'The action is compared with the label using an asymmetric matrix. Wrong bullish calls are penalized about 12% more than wrong bearish calls.' },
    ],
    source: `${PAPER}, Section 3 and Appendix`,
  },
  {
    id: 'mixture',
    chapter: 'RL',
    title: 'Mixture SFT',
    layout: 'side',
    focus: ['rft3', 'mix', 'final'],
    active: ['mix', 'final'],
    tint: TONES.sft,
    pass: [
      [{ from: 'rft3', to: 'mix' }],
      [{ from: 'mix', to: 'final', label: 'Enhance Thesis Structure & Claim Format' }],
    ],
    blocks: [
      { p: 'After the three stages, a last supervised step, Mixture SFT, enhances the structure of the thesis and the format of the claims. Its result is Trading-R1.' },
    ],
    source: `Figure 1 of ${PAPER}`,
  },
];

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a role goes to the stop that explains it.
export const STOP_OF_NODE = {
  teacher: 'thesis', planning: 'thesis',
  d_db: 'thesis', d_types: 'thesis', d_sample: 'thesis', d_llm: 'thesis', d_keep: 'thesis', d_drop: 'thesis',
  d_split: 'reverse', d_views: 'reverse', d_nano: 'reverse', d_out: 'reverse',
  sft1: 'sft', ex1: 'sft', sft2: 'sft', ex2: 'sft', sft3: 'sft', ex3: 'sft',
  s_sample: 'sft', s_model: 'sft', s_lora: 'sft', s_thesis: 'sft', s_dist: 'sft', s_ana: 'sft', s_txn: 'sft', s_case: 'sft',
  rft1: 'rft', rft2: 'rft', rft3: 'rft',
  r_sample: 'rft', r_model: 'rft', r_thesis: 'rft', r_prop: 'rft', r_reward: 'rft', r_matrix: 'rft', r_penalty: 'rft',
  out1: 'structure', out2: 'claims', out3: 'decision',
  mix: 'mixture', final: 'mixture',
};
