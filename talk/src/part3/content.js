import pipeline from '../figures/dark/financeharness-fig1-benchmark-pipeline.svg';
import questionTypes from '../figures/dark/financeharness-fig2-question-types.svg';
import expertReview from '../figures/dark/financeharness-fig3-expert-review.svg';
import cutoffDates from '../figures/dark/financeharness-fig4-cutoff-dates.svg';
import costAndScore from '../figures/dark/financeharness-fig5-cost-and-score.png';
import modelSize from '../figures/dark/financeharness-fig6-model-size-and-score.svg';

// Part 3 of Talk 1: FinanceHarness, as a walk through the figures of the paper (pages/FigureWalk.jsx).
//
// Paper: Xiao et al., "FinanceHarness: Autonomous Financial Deep Research Framework", arXiv:2607.27853.
// Figure 1 stays on the page: the point-in-time search sandbox and the harness at the top, and below them the
// three steps that build the FinanceGym benchmark (graph building, question generation, curation and
// training). The charts of the paper (Figures 2 to 6) open under the module they are about. The figures are
// the paper's own, recoloured for the dark ground by scripts/figures.py. The three steps are lit in the colour
// Figure 1 gives them: graph building green, question generation blue, curation and training yellow.
// The last stop is the summary of the whole talk.

export const FIGURES = {
  pipeline: { src: pipeline, name: 'financeharness-fig1-benchmark-pipeline', alt: 'FinanceGym infrastructure (web corpus, point-in-time search sandbox) and FinanceHarness (orchestration, capability, tools, runtime, MaaS) above the three steps of FinanceGym: graph building, question generation, curation and training' },
  types: { src: questionTypes, name: 'financeharness-fig2-question-types', alt: 'Distribution of the 400 questions over themes, sectors and reasoning types' },
  review: { src: expertReview, name: 'financeharness-fig3-expert-review', alt: 'Expert ratings of question feasibility and clarity, rubric feasibility, and number of rubric items per question' },
  cutoff: { src: cutoffDates, name: 'financeharness-fig4-cutoff-dates', alt: 'Number of questions per cutoff month, and timing of evidence articles before and after the cutoff' },
  cost: { src: costAndScore, name: 'financeharness-fig5-cost-and-score', alt: 'Overall rubric score against estimated cost per query for all evaluated systems' },
  size: { src: modelSize, name: 'financeharness-fig6-model-size-and-score', alt: 'Overall score against backbone model size for all evaluated systems' },
};

export const MAIN = 'pipeline';

const PAPER = 'Xiao et al., FinanceHarness (2026)';
const SEARCH = ['web-corpus', 'finance-articles', 'sandbox'];
const HARNESS = ['orchestration', 'capability', 'tools', 'runtime', 'maas'];

// One stop per press of the arrow key (see pages/FigureWalk.jsx for the fields).
export const STOPS = [
  // ---------- Overview ----------
  {
    id: 'motivation',
    chapter: 'Overview',
    title: 'Part 3: FinanceHarness',
    layout: 'bottom',
    grid: '1fr 1fr',
    cols: [
      [
        { h: 'Problem' },
        { ul: [
          'General deep research agents lack financial tools and expertise.',
          'Existing benchmarks do not test forward-looking analysis without leaking future information.',
        ] },
      ],
      [
        { h: 'Approach' },
        { ul: [
          'FinanceGym: a benchmark where agents can only search documents published before a cutoff date.',
          'FinanceHarness: finance tools and workflows for running and training agents in that environment.',
        ] },
      ],
    ],
    source: `${PAPER}, Section 1`,
  },
  {
    id: 'pipeline',
    chapter: 'Overview',
    title: 'FinanceGym and FinanceHarness',
    layout: 'bottom',
    grid: '1fr 1fr',
    mark: { accent: ['infra', 'harness'], rft: ['graph'], data: ['generation'], sft: ['curation'] },
    cols: [
      [{ p: 'Top: the point-in-time search sandbox, and the harness that runs the agent. Bottom: the three steps that build the benchmark.' }],
      [{ p: 'Web articles become an entity graph, and the graph is mined for questions. Every box of the figure can be clicked.' }],
    ],
    source: `Figure 1 of ${PAPER}`,
  },

  // ---------- FinanceGym ----------
  {
    id: 'point-in-time',
    chapter: 'FinanceGym',
    title: 'Design choice: point-in-time search',
    layout: 'side',
    mark: SEARCH,
    blocks: [
      { h: 'Choice' },
      { p: "Agents search a fixed corpus of more than 100 million web articles with publication dates. Results after the question's cutoff date are removed, and there is no live web access." },
      { h: 'Reason' },
      { ul: ['No future information can enter through search.', 'Results are reproducible.'] },
      { h: 'Trade-off' },
      { ul: [
        'Coverage is limited to an English-language corpus from 2025.',
        'Models trained with live web tools are tested outside their training setting.',
        "Search is sealed, but the model's own memory is not.",
      ] },
      { p: 'The other road is to test live, on events that have not happened yet: see [FutureX](card:futurex).' },
    ],
    source: `${PAPER}, Section 3 and Limitations`,
  },
  {
    id: 'graph',
    chapter: 'FinanceGym',
    title: 'Building the benchmark: 1. the entity graph',
    layout: 'side',
    mark: { accent: ['finance-articles'], rft: ['semantic', 'entity'] },
    blocks: [{ p: 'A finance entity graph is extracted from the corpus: 4.37 million edges.' }],
    source: `${PAPER}, Section 3`,
  },
  {
    id: 'situations',
    chapter: 'FinanceGym',
    title: 'Building the benchmark: 2. situations',
    layout: 'side',
    mark: { rft: ['entity', 'linkage', 'narrative', 'divergence', 'situations'] },
    blocks: [{ p: 'Situations are mined from the graph: links across categories, narratives over time, and disagreements.' }],
    source: `${PAPER}, Section 3`,
  },
  {
    id: 'questions',
    chapter: 'FinanceGym',
    title: 'Building the benchmark: 3. questions',
    layout: 'side',
    mark: { rft: ['situations'], data: ['cutoff', 'conditional', 'questions', 'rubrics', 'thesis'] },
    blocks: [{ p: 'For each situation a cutoff date is chosen, then a question, a reference thesis, and a rubric are generated.' }],
    source: `${PAPER}, Section 3`,
  },
  {
    id: 'cutoff-dates',
    chapter: 'FinanceGym',
    title: 'Cutoff dates',
    layout: 'detail',
    mark: { data: ['cutoff'] },
    detail: { fig: 'cutoff' },
    blocks: [{ p: 'Cutoff dates run from December 2024 to November 2025.' }],
    source: `Figure 4 of ${PAPER}`,
  },
  {
    id: 'filter',
    chapter: 'FinanceGym',
    title: 'Building the benchmark: 4. filter and balance',
    layout: 'side',
    mark: { data: ['qpool'], sft: ['chain', 'quality', 'balancing'] },
    blocks: [{ p: 'The generated questions are filtered and balanced: 29,669 generated questions, then 2,078, then 500.' }],
    source: `${PAPER}, Section 3`,
  },
  {
    id: 'expert',
    chapter: 'FinanceGym',
    title: 'Building the benchmark: 5. expert review',
    layout: 'detail',
    mark: { sft: ['expert'] },
    detail: { fig: 'review' },
    blocks: [{ p: 'Experts rate each question and each rubric item. 82% of the reviewed questions pass. The benchmark has 400 questions and 2,464 rubric items.' }],
    source: `${PAPER}, Section 3; Figure 3`,
  },
  {
    id: 'question-types',
    chapter: 'FinanceGym',
    title: 'Question types',
    layout: 'detail',
    mark: { data: ['qpool'] },
    detail: { fig: 'types' },
    blocks: [{ p: 'The 400 questions cover nine topics, nine sector groups, and six reasoning types.' }],
    source: `Figure 2 of ${PAPER}`,
  },
  {
    id: 'scoring',
    chapter: 'FinanceGym',
    title: 'Design choice: scoring',
    layout: 'side',
    mark: { data: ['cutoff', 'rubrics'] },
    blocks: [
      { h: 'Choice' },
      { p: 'Each question has two kinds of rubric items. An LLM judge scores each item from 0 to 4.' },
      { ul: [
        'Pre-cutoff: facts that can be found before the cutoff date.',
        'Post-cutoff: outcomes that can only be verified after it.',
      ] },
      { h: 'Reason' },
      { ul: ['The score separates finding evidence from anticipating outcomes.'] },
      { h: 'Trade-off' },
      { ul: ['The judge is an LLM, and the rubrics are generated by an LLM before expert review.'] },
    ],
    source: `${PAPER}, Section 3`,
  },

  // ---------- Harness ----------
  {
    id: 'harness',
    chapter: 'FinanceHarness',
    title: 'FinanceHarness: design',
    layout: 'side',
    mark: { accent: HARNESS, sft: ['training'] },
    blocks: [
      { ul: [
        'Model layer. The backbone model can be swapped.',
        'Runtime layer. Runs the agent loop, validates tool calls, and enforces budgets.',
        'Tools. A few core tools are always loaded. Others are loaded on demand.',
        'Skills. Reusable workflows, such as a DCF valuation.',
        'The same tools and rubric are used for evaluation and for training.',
      ] },
    ],
    source: `${PAPER}, Section 4`,
  },

  // ---------- Results ----------
  {
    id: 'results',
    chapter: 'Results',
    title: 'Results',
    layout: 'side',
    mark: ['harness'],
    blocks: [
      { table: {
        numeric: true,
        head: ['Score (%)', 'Overall', 'Pre-cutoff', 'Post-cutoff'],
        rows: [
          ['Claude-Opus-4.7 with search', '34.1', '50.1', '9.9'],
          ['Gemini-3.1-Pro with search', '33.2', '46.8', '12.8'],
          ['FinanceHarness (Qwen3.6-27B)', '32.4', '45.7', '11.8'],
          ['TTD-DR (agentic search system)', '31.5', '45.5', '9.8'],
          ['Gemini-3-Flash with search', '30.2', '43.7', '9.8'],
          ['Tongyi-DR (fine-tuned)', '28.2', '39.7', '10.7'],
        ],
      } },
      { p: 'With Claude Opus 5 as its backbone, FinanceHarness reaches 44.9% overall, the highest score reported.' },
    ],
    source: `${PAPER}, Section 6`,
  },
  {
    id: 'cost',
    chapter: 'Results',
    title: 'Cost and score',
    layout: 'detail',
    mark: ['harness'],
    detail: { fig: 'cost' },
    blocks: [{ p: 'Score against cost per query. FinanceHarness variants lie on the frontier.' }],
    source: `Figure 5 of ${PAPER}`,
  },
  {
    id: 'size',
    chapter: 'Results',
    title: 'Model size and score',
    layout: 'detail',
    mark: ['harness'],
    detail: { fig: 'size' },
    blocks: [{ p: 'Score against backbone size. FinanceHarness uses a 27B open-weight model.' }],
    source: `Figure 6 of ${PAPER}`,
  },
  {
    id: 'findings',
    chapter: 'Results',
    title: 'What drives the score',
    layout: 'side',
    mark: { accent: HARNESS, sft: ['training'] },
    blocks: [
      { h: 'Backbone' },
      { p: 'With the same search wrapper, nine models score from 18.7% to 34.1%.' },
      { h: 'Generic scaffolds' },
      { p: 'On Gemini-3-Flash, five agentic systems score 27.4% to 31.5%. A minimal loop scores 30.2%.' },
      { h: 'Finance harness' },
      { p: 'On Qwen3.6-27B: 25.3% with search only, 29.6% with a naive harness, 32.4% with the full harness.' },
      { h: 'RL training' },
      { p: 'GRPO on 172 examples adds 0.4 points (32.8%).' },
      { h: 'Pre- and post-cutoff' },
      { p: 'Every system scores several times higher on pre-cutoff items.' },
    ],
    source: `${PAPER}, Section 6`,
  },
  {
    id: 'limitations',
    chapter: 'Results',
    title: 'Limitations',
    layout: 'side',
    mark: { accent: ['sandbox'], sft: ['expert'] },
    blocks: [
      { ul: [
        "Search is controlled, but the model's own memory is not. Cutoff dates run from December 2024 to November 2025, and newer models may have seen later events in training.",
        "The corpus and the rubrics are not released. Scoring goes through the authors' leaderboard.",
        'The paper does not report agreement between the LLM judge and human graders.',
        'Differences among the top systems are close to the reported standard errors (0.6 to 1.1 points).',
        'The task is writing research reports, not making trading decisions.',
      ] },
    ],
    source: `${PAPER}, Sections 3, 5–6`,
  },
  {
    id: 'summary',
    chapter: 'Results',
    title: 'Summary of the talk',
    layout: 'bottom',
    grid: '1fr 1fr 1fr',
    cols: [
      [{ h: 'Orchestration (TradingAgents)' }, { p: 'Roles, structured reports, and debate. The evidence is a three-month backtest.' }],
      [{ h: 'Training (Trading-R1)' }, { p: 'Staged fine-tuning with GRPO. In the backtest, SFT and RL together do better than either alone.' }],
      [{ h: 'Evaluation (FinanceGym)' }, { p: 'A point-in-time benchmark. No system scores above 12.8% on post-cutoff items.' }],
    ],
    source: 'Parts 1 to 3',
  },
];

// Asides that a link in the text opens over the page (see pages/FigureWalk.jsx).
const FUTUREX = 'Zeng et al., FutureX (2025), arXiv:2508.11987';
export const CARDS = {
  futurex: {
    kicker: 'Aside',
    title: 'FutureX: testing on the future itself',
    slides: [
      {
        title: 'A live benchmark',
        cols: [
          [
            { p: 'Every question in FutureX is about an event whose outcome is not yet known. Agents answer on the start date; once the event resolves, about a week later, the system finds the outcome on the web and scores the answer, with no one in the loop.' },
            { p: 'No one knew the answer when the question was asked, so it cannot be in any training data: leakage is ruled out by construction.' },
          ],
          [
            { h: 'In the authors\' words' },
            { p: '"Probably the only methodologically sound way to evaluate future prediction capability is to do so prospectively, in a live, forward-looking pipeline."' },
            { h: 'Scale' },
            { ul: [
              'About 500 events a week, from 195 websites.',
              'Politics, economics, finance, crypto, sports, technology, weather, health, ...',
              'Four levels, from single choice to open-ended questions about volatile outcomes.',
            ] },
          ],
        ],
        source: `${FUTUREX}, Sections 1 and 3`,
      },
      {
        title: 'Two ways to keep the future out',
        blocks: [
          { table: {
            head: ['', 'FutureX: live', 'FinanceGym: point in time'],
            rows: [
              ['Questions', 'Events still to happen', 'Past events, each with a cutoff date'],
              ['Leakage', 'None: no one knows the answer yet', "Search stops at the cutoff; the model's memory does not"],
              ['Scored on', 'Whether the outcome is right', 'Rubric items of a research report'],
              ['Domain', 'Many: politics, economics, sports, ...', 'Finance'],
              ['Repeatable', 'No: a week later the answer is out', 'Yes, and at scale'],
            ],
          } },
        ],
        source: `${FUTUREX}; Xiao et al., FinanceHarness (2026), Section 3`,
      },
      {
        title: 'The price of each road',
        cols: [
          [
            { h: 'Live (FutureX)' },
            { ul: [
              'Slow: a score waits for the events to happen.',
              'Not repeatable: once a week has passed, its questions are no longer unknown, so later models cannot be tested on them.',
              'Hard to compare: each week brings other events of other difficulty.',
            ] },
          ],
          [
            { h: 'Point in time (FinanceGym)' },
            { ul: [
              'Repeatable, and can be run at scale.',
              'But it holds only if the model has not seen the period: its training cutoff must come before the test period.',
              'FinanceGym seals the search, not the memory: newer models may already know what happened.',
            ] },
          ],
        ],
        source: `${FUTUREX}, Section 1; Xiao et al., FinanceHarness (2026), Limitations`,
      },
    ],
  },
};

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a module goes to the stop that explains it.
export const OPEN = {
  pipeline: {
    infra: 'point-in-time', 'web-corpus': 'point-in-time', 'domain-filter': 'graph', 'finance-articles': 'graph', 'key-facts': 'graph',
    env: 'point-in-time', 'sandbox-label': 'point-in-time', sandbox: 'point-in-time', qwen: 'point-in-time', faiss: 'point-in-time',
    harness: 'harness', orchestration: 'harness', capability: 'harness', tools: 'harness', runtime: 'harness', maas: 'harness', 'harness-text': 'harness',
    gym: 'pipeline', graph: 'graph', semantic: 'graph', entity: 'graph', motifs: 'situations',
    linkage: 'situations', narrative: 'situations', divergence: 'situations', situations: 'situations',
    generation: 'questions', cutoff: 'cutoff-dates', conditional: 'questions', questions: 'questions', rubrics: 'scoring', thesis: 'questions',
    qpool: 'question-types',
    curation: 'filter', training: 'findings', expert: 'expert', balancing: 'filter', chain: 'filter', quality: 'filter',
  },
};
