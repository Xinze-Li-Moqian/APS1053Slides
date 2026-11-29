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
  {
    id: 'data',
    chapter: 'Overview',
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
      { flag: 'We could not find a public release of this dataset.' },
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
    blocks: [{ p: 'Trading-R1 is fine-tuned with LoRA: the pre-trained weights stay fixed and a small low-rank update is learned. The examples are cases of system prompt, user input, and the assistant output to imitate.' }],
    source: `Figure 3 of ${PAPER}`,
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
      math: [
        { label: 'Structure reward', wide: true, tex: tex`R_{\text{structure}}(x) = 0.6\, R_{\text{count}}(S) + 0.4\, \frac{1}{N}\sum_{i=1}^{N} R_{\text{struct}}(s_i)` },
        { label: 'Number of analysis sections', tex: tex`R_{\text{count}}(S) = \begin{cases} 1, & 5 \le S \le 7 \\ \max(0.3,\ 0.7\, S/5), & S < 5 \\ \max(0.3,\ 1 - 0.15\,(S-7)), & S > 7 \end{cases}` },
        { label: 'Structure of one section', tex: tex`R_{\text{struct}}(s) = 0.3\,\mathbf{1}_{\text{headers}} + 0.4\,\mathbf{1}_{\text{bullets}} + 0.2\,\mathbf{1}_{\text{bold}} + 0.1\,\mathbf{1}_{\text{tables}}` },
      ],
    },
    blocks: [
      { p: 'The first stage teaches the shape of a thesis. SFT learns from examples, and RFT rewards the structure.' },
      { h: 'Reward' },
      { p: 'The thesis is a set of XML sections, one of which is the conclusion. S is the number of analysis sections, and 5 to 7 is best.' },
      { p: 'Each section earns points for markdown headers, bullets, bold text, and tables. A section under 50 words gets 0.2.' },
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
      math: [
        { label: 'The opinion before the citation', wide: true, tex: tex`R_{\text{opinion}}(b) = \begin{cases} 1, & 15 \le w_{\text{op}} \le 90,\ C(b)=1 \\ w_{\text{op}}/15, & w_{\text{op}} < 15,\ C(b)=1 \\ \max(0.5,\ 1 - 0.02\,(w_{\text{op}} - 90)), & w_{\text{op}} > 90,\ C(b)=1 \\ \min(0.3,\ 0.3\, w_{\text{op}}/15), & C(b) = 0 \end{cases}` },
        { label: 'One bullet', tex: tex`R_{\text{bullet}}(b) = 0.4\, R_{\text{opinion}}(b) + 0.35\,\mathbf{1}_{|\mathcal{Q}(b)|>0} + 0.25\,\mathbf{1}_{|\mathcal{S}(b)|>0}` },
        { label: 'A section: harmonic mean of its bullets', tex: tex`R^{\text{section}}_{\text{evidence}}(c) = 0.3\, R^{\text{bullet}}_{\text{count}}(c) + 0.7\, \frac{|\mathcal{B}(c)|}{\sum_{b} 1/R_{\text{bullet}}(b)}` },
        { label: 'The thesis: harmonic mean of its sections', tex: tex`R_{\text{evidence}}(x) = \frac{|\mathcal{S}_{\text{analysis}}(x)|}{\sum_{c} 1/R^{\text{section}}_{\text{evidence}}(c)}` },
      ],
    },
    blocks: [
      { p: 'The second stage teaches the model to support what it says.' },
      { h: 'Reward' },
      { p: 'Each bullet should be an opinion followed by a quote (*italic*) and a source (`code`). C(b) = 1 when it has both; w_op is the number of words of the opinion, and 15 to 90 is best.' },
      { p: 'A section is best with 4 to 7 bullets. Harmonic means keep one bad bullet or section from hiding behind good ones.' },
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
];

// Asides that a link in the text opens over the page (components/Card.jsx).
export const CARDS = {
  grpo: {
    kicker: 'Background',
    title: 'From a reward to GRPO',
    slides: [
      {
        title: '1. The setting',
        cols: [
          [
            { p: 'The LLM is a policy: given an input q, it samples an output o (a thesis and a decision) with probability π_θ(o | q).' },
            { p: 'A reward R(o) scores the whole output once it is finished: in Trading-R1, structure, evidence, and decision.' },
            { p: 'Training should make high-reward outputs more likely. The sampling cannot be differentiated through, so the gradient has to be estimated from samples.' },
          ],
          [
            { h: 'Goal' },
            { math: tex`J(\theta) = \mathbb{E}_{o \sim \pi_\theta(\cdot \mid q)}\big[R(o)\big]` },
          ],
        ],
        source: 'Standard policy-gradient setting',
      },
      {
        title: '2. The simplest rule: REINFORCE',
        cols: [
          [
            { math: tex`\nabla_\theta J = \mathbb{E}_{o \sim \pi_\theta}\big[\,R(o)\;\nabla_\theta \log \pi_\theta(o \mid q)\,\big]` },
            { p: 'Sample an output, then push up the log-probability of each of its tokens in proportion to its reward.' },
          ],
          [
            { h: 'Problem' },
            { ul: [
              'High variance: the estimate swings from sample to sample.',
              'If every reward is positive, every output is pushed up, the bad ones only less: the signal is in the differences, which the rule does not isolate.',
            ] },
          ],
        ],
        source: 'Williams (1992)',
      },
      {
        title: '3. Subtract a baseline',
        cols: [
          [
            { math: tex`\nabla_\theta J = \mathbb{E}\big[\,(R(o) - b(q))\;\nabla_\theta \log \pi_\theta(o \mid q)\,\big], \qquad A = R(o) - b(q)` },
            { p: 'Any baseline b that does not depend on the output leaves the gradient unbiased, and lowers its variance. The advantage A asks: was this output better or worse than expected?' },
          ],
          [
            { h: 'Actor-critic' },
            { p: 'The best baseline is the expected reward of the input, V(q). A second network, the critic, learns it.' },
            { h: 'Problem' },
            { ul: ['A second network to train.', 'One large step can still wreck the policy.'] },
          ],
        ],
        source: 'Sutton and Barto, Reinforcement Learning (2018), Chapter 13',
      },
      {
        title: '4. PPO: small, clipped steps',
        blocks: [
          { math: tex`J_{\mathrm{PPO}}(\theta) = \mathbb{E}_t\Big[\min\big(r_t(\theta)\,\hat A_t,\ \mathrm{clip}(r_t(\theta),\,1-\epsilon,\,1+\epsilon)\,\hat A_t\big)\Big], \qquad r_t(\theta) = \frac{\pi_\theta(o_t \mid q, o_{<t})}{\pi_{\theta_{\text{old}}}(o_t \mid q, o_{<t})}` },
          { p: 'The ratio r_t measures how far the new policy has moved from the one that sampled the output. Clipping it to [1 − ε, 1 + ε] takes away any gain from moving further, so each update stays small.' },
          { h: 'Remaining problem' },
          { ul: [
            'The advantage per token still comes from a value network, usually as large as the policy itself.',
            'For long texts with one reward at the end, a value for every token is hard to learn, and the memory cost doubles.',
          ] },
        ],
        source: 'Schulman et al. (2017)',
      },
      {
        title: '5. GRPO: the group is the baseline',
        blocks: [
          { p: 'For each input, sample a group of G outputs from the old policy, score each one, and compare each output with its own group:' },
          { math: tex`\hat A_i = \frac{r_i - \mathrm{mean}(r_1, \ldots, r_G)}{\mathrm{std}(r_1, \ldots, r_G)}` },
          { math: tex`J_{\mathrm{GRPO}}(\theta) = \mathbb{E}\Big[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|o_i|}\sum_{t=1}^{|o_i|}\min\big(r^{(i)}_t \hat A_{i,t},\ \mathrm{clip}(r^{(i)}_t, 1-\epsilon, 1+\epsilon)\,\hat A_{i,t}\big)\Big] - \beta\,\mathbb{E}\big[D_{\mathrm{KL}}(\pi_\theta \,\|\, \pi_{\text{ref}})\big]` },
          { p: 'The clipped steps of PPO, with no value network: every token of output i gets the same advantage. The KL term keeps the policy near the SFT model π_ref.' },
        ],
        source: 'Xiao et al., Trading-R1 (2025), Section 3; Shao et al., DeepSeekMath (2024)',
      },
      {
        title: '6. An example: one group of five',
        cols: [
          [
            { p: 'The true label is BUY. Five sampled decisions, scored with the decision matrix of Stage III alone:' },
            { table: {
              numeric: true,
              head: ['Output', 'Decision', 'Reward r', 'Advantage Â'],
              rows: [
                ['o₁', 'BUY', '+1.00', '+1.32'],
                ['o₂', 'STRONG BUY', '+0.75', '+1.09'],
                ['o₃', 'HOLD', '−1.00', '−0.50'],
                ['o₄', 'SELL', '−1.50', '−0.95'],
                ['o₅', 'no decision', '−1.50', '−0.95'],
              ],
            } },
          ],
          [
            { p: 'mean(r) = −0.45 and std(r) = 1.10, so Â₁ = (1.00 + 0.45) / 1.10 = 1.32.' },
            { ul: [
              'The two right-direction calls are pushed up, the others down.',
              'HOLD is pushed down less than SELL: it is a smaller mistake.',
              'If all five had the same reward, every advantage would be 0: no signal from this group.',
            ] },
          ],
        ],
        source: 'Illustrative group; rewards from the decision matrix of Xiao et al., Trading-R1 (2025), Appendix',
      },
      {
        title: '7. Why Trading-R1 uses GRPO',
        cols: [
          [
            { h: 'Reason' },
            { ul: [
              'No value network: the baseline is the mean reward of the group.',
              'The authors report more stable training and lower memory use than PPO.',
              'The reward scores a whole thesis at the end, which is what a group comparison needs.',
            ] },
          ],
          [
            { h: 'Trade-off' },
            { ul: [
              'Each update needs a group of complete outputs: expensive for long theses.',
              'Only differences within a group count: a group with equal rewards teaches nothing.',
            ] },
          ],
        ],
        source: 'Xiao et al., Trading-R1 (2025), Section 3',
      },
    ],
  },
};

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
