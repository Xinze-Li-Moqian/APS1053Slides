import fig1 from '../figures/trading-r1-fig1-training-schema.png';
import fig2a from '../figures/trading-r1-fig2a-thesis-distillation.png';
import fig2b from '../figures/trading-r1-fig2b-reverse-reasoning-distillation.png';
import fig3 from '../figures/trading-r1-fig3-supervised-finetuning.png';
import fig4 from '../figures/trading-r1-fig4-reinforcement-learning.png';

// Part 2 of Talk 1: Trading-R1. The training pipeline, and what is said at each stop of the walk through it.
//
// Paper: Xiao, Wang, Zhao, et al., "Trading-R1: Financial Trading with LLM Reasoning via Reinforcement Learning",
// arXiv:2509.11420. The drawing is Figure 1 of the paper, module for module. Every role is a button: it opens
// the figure of the paper that details it (2a and 2b, 3, 4), shown as the paper draws it. (They are not drawn
// again in the manner of the rest; slides-archive/part2-content-with-detail-figures.js has a first try.)
//   - Reasoning Model, with its planning sections (the part standing behind it);
//   - three stages, each one a base that seats SFT and RFT, one above the other, with "Examples, Memories"
//     beside SFT and the example of what RFT works on beside RFT (Structure: tagged sections;
//     Claims: insights, evidence, sources; Decision: truth, prediction, reward);
//   - Mixture SFT, and Trading-R1 under it.
// The words on the arrows of the figure are written on the links. A link without a head in the figure
// (a box hung under SFT or RFT) is dashed here.
// The kit is the one of Part 1 (part1/figure.js): a role is a tile with one small object on it.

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
  { id: 'teacher', label: 'Reasoning Model', kind: 'stand', at: [0, TOP] },
  { id: 'planning', label: 'Planning sections', on: 'teacher' },

  { id: 'sft1', label: 'SFT', kind: 'middle', name: 'above' },
  { id: 'ex1', label: 'Examples · Memories', kind: 'papers', name: 'right' },
  { id: 'rft1', label: 'RFT', kind: 'bars', name: 'above' },
  { id: 'out1', label: 'Tagged sections', kind: 'cabinet', name: 'right' },

  { id: 'sft2', label: 'SFT', kind: 'middle', name: 'above' },
  { id: 'ex2', label: 'Examples · Memories', kind: 'papers', name: 'right' },
  { id: 'rft2', label: 'RFT', kind: 'bars', name: 'above' },
  { id: 'out2', label: 'Insight · Evidence · Source', kind: 'cabinet', name: 'right' },

  { id: 'sft3', label: 'SFT', kind: 'middle', name: 'above' },
  { id: 'ex3', label: 'Examples · Memories', kind: 'papers', name: 'right' },
  { id: 'rft3', label: 'RFT', kind: 'bars', name: 'above' },
  { id: 'out3', label: 'Truth · Prediction · Reward', kind: 'cabinet', name: 'right' },

  { id: 'mix', label: 'Mixture SFT', kind: 'stand', at: [1170, TOP] },
  { id: 'final', label: 'Trading-R1', kind: 'terminal', at: [1170, LOW], name: 'right' },
];

export const BASES = [
  stage(1, 'Stage I: Structure', [260, 0]),
  stage(2, 'Stage II: Claims', [580, 0]),
  stage(3, 'Stage III: Decision', [900, 0]),
];

// 'fixed': an arrow of the figure. 'cond': a line without a head in the figure, drawn dashed.
// `direct`: the link runs from role to role, not from stage to stage.
// `caption` is what the figure writes on the arrow; `side` writes it to the right (or the left) of a link that runs down.
export const EDGES = [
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
];

const PAPER = 'Xiao et al., Trading-R1 (2025)';
const STAGE = (n) => [`sft${n}`, `ex${n}`, `rft${n}`, `out${n}`];
const TRAINED = ['sft1', 'rft1', 'sft2', 'rft2', 'sft3', 'rft3'];
const SUPERVISED = ['sft1', 'sft2', 'sft3'];
const REINFORCED = ['rft1', 'rft2', 'rft3'];

// One stop per press of the arrow key. The fields are those of part1/content.js.
export const STOPS = [
  // ---------- Overview ----------
  {
    id: 'motivation',
    chapter: 'Overview',
    title: 'Part 2: Trading-R1',
    layout: 'bottom',
    grid: '1fr 1fr',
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
    room: [170, 10],
    active: TRAINED,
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
        { p: 'Three stages: structure, claims, decision. Each stage starts with supervised fine-tuning (SFT) and continues with reinforcement fine-tuning (RFT).' },
        { p: 'The drawing follows the figure on the right, box for box. Click a role to open it.' },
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
    focus: ['teacher', 'planning', 'sft1'],
    active: ['teacher'],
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
    focus: ['teacher', 'planning', 'sft1'],
    active: ['teacher'],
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

  // ---------- SFT and RFT: what their roles open ----------
  {
    id: 'sft',
    chapter: 'SFT',
    title: 'Supervised fine-tuning',
    layout: 'side',
    focus: SUPERVISED,
    active: SUPERVISED,
    blocks: [
      { p: 'Fine-tuning with LoRA teaches the model to write a structured thesis that ends with a transaction decision.' },
      { fig: fig3, ratio: '2400 / 511', alt: 'Supervised fine-tuning with LoRA on sampled data, producing a thesis with structured analysis and a transaction' },
    ],
    source: `Figure 3 of ${PAPER}`,
  },
  {
    id: 'rft',
    chapter: 'RL',
    title: 'Reinforcement fine-tuning',
    layout: 'side',
    focus: REINFORCED,
    active: REINFORCED,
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
  sft1: 'sft', ex1: 'sft', sft2: 'sft', ex2: 'sft', sft3: 'sft', ex3: 'sft',
  rft1: 'rft', rft2: 'rft', rft3: 'rft',
  out1: 'structure', out2: 'claims', out3: 'decision',
  mix: 'mixture', final: 'mixture',
};
