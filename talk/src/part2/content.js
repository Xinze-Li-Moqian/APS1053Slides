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
  sft: {
    kicker: 'Background',
    title: 'Supervised fine-tuning',
    slides: [
      {
        title: '1. Notation',
        blocks: [
          { table: {
            className: 'symbols',
            head: ['Symbol', 'Meaning'],
            rows: [
              ['$\\mathcal{D}_{\\text{SFT}} = \\{(x^{(n)}, y^{(n)})\\}_{n=1}^{N}$', '$N$ training pairs: an input and the output to imitate (in Trading-R1, a distilled thesis)'],
              ['$x$', 'an input: the prompt, here sampled market data'],
              ['$y = (y_1, \\ldots, y_{|y|})$', 'the target output, a sequence of $|y|$ tokens'],
              ['$y_{<t}$', 'the target tokens before position $t$'],
              ['$\\mathcal{V}$', 'the vocabulary: every token the model can write'],
              ['$\\pi_\\theta(v \\mid x, y_{<t})$', 'the probability the model gives to token $v \\in \\mathcal{V}$ at position $t$'],
            ],
          } },
          { math: tex`\pi_\theta(y \mid x) = \prod_{t=1}^{|y|} \pi_\theta(y_t \mid x, y_{<t})` },
        ],
        source: 'Notation of this card, the same as the GRPO card',
      },
      {
        title: '2. The objective: predict the next token of the target',
        cols: [
          [
            { math: tex`\mathcal{L}_{\text{SFT}}(\theta) = -\,\mathbb{E}_{(x, y) \sim \mathcal{D}_{\text{SFT}}}\Big[\frac{1}{|y|}\sum_{t=1}^{|y|} \log \pi_\theta(y_t \mid x, y_{<t})\Big]` },
            { p: 'Minimizing it maximizes the likelihood of the targets. At each position it is the cross-entropy between the model\'s distribution over $\\mathcal{V}$ and the one-hot target $y_t$.' },
          ],
          [
            { h: 'Teacher forcing' },
            { p: 'Every position is conditioned on the target prefix $y_{<t}$, not on what the model itself would have written, so all $|y|$ positions are trained in one pass.' },
            { h: 'Only the answer counts' },
            { p: 'The loss is summed over the tokens of $y$; the tokens of $x$ (system prompt and market data) are masked out.' },
          ],
        ],
        source: 'Standard maximum-likelihood fine-tuning',
      },
      {
        title: '3. One token, before and after',
        cols: [
          [
            { p: 'The target thesis ends with "DECISION: BUY". At the position of BUY, the loss is $-\\log \\pi_\\theta(\\text{BUY} \\mid x, y_{<t})$:' },
            { table: {
              head: ['', '$\\pi_\\theta(\\text{BUY} \\mid x, y_{<t})$', 'loss'],
              rows: [
                ['before training', '0.20', '$-\\log 0.20 = 1.61$'],
                ['after training', '0.90', '$-\\log 0.90 = 0.11$'],
              ],
            } },
          ],
          [
            { ul: [
              'The gradient raises the probability of the target token and lowers every other token of $\\mathcal{V}$ at that position.',
              'Every token of the thesis gives such a signal: thousands per example, against one number per output in RL.',
              'The model learns whatever the targets contain, mistakes included.',
            ] },
          ],
        ],
        source: 'Illustrative probabilities',
      },
      {
        title: '4. SFT and RL, side by side',
        blocks: [
          { math: tex`\nabla_\theta \mathcal{L}_{\text{SFT}} = -\,\mathbb{E}_{(x, y) \sim \mathcal{D}_{\text{SFT}}}\big[\nabla_\theta \log \pi_\theta(y \mid x)\big] \qquad \nabla_\theta J_{\text{RL}} = \mathbb{E}_{x,\; y \sim \pi_\theta}\big[R(x, y)\,\nabla_\theta \log \pi_\theta(y \mid x)\big]` },
          { p: 'The same direction, $\\nabla_\\theta \\log \\pi_\\theta(y \\mid x)$: SFT pushes up a given target with weight 1; RL pushes up the model\'s own samples, weighted by their reward.' },
          { table: {
            head: ['', 'SFT', 'RL (GRPO)'],
            rows: [
              ['Needs', 'a target output for every input', 'a reward for any output'],
              ['Signal', 'one per token of the target', 'one per sampled output'],
              ['Beyond its data', 'no: it imitates its targets', 'yes, wherever the reward is right'],
              ['Role in Trading-R1', 'warm start of each stage', 'refines what SFT set up'],
            ],
          } },
        ],
        source: 'Comparison of the two objectives; roles from Xiao et al., Trading-R1 (2025), Section 3',
      },
      {
        title: '5. SFT in Trading-R1',
        cols: [
          [
            { ul: [
              'Targets: theses made by reverse reasoning distillation, each paired with the market data it was written from.',
              'One SFT warm start per stage, with targets made for that stage: structure, then claims, then decisions.',
              'Backbone: Qwen3-4B, already tuned for reasoning.',
              'Inputs of 20 to 30 thousand tokens; theses of 6 to 8 thousand.',
              'Trained with [LoRA](card:lora) on one server of 8 H100 GPUs.',
            ] },
          ],
          [
            { h: 'Why a warm start' },
            { p: 'Without it, the authors report that models overfit to superficial heuristics, forget the structure of earlier stages, and write brittle theses.' },
            { flag: 'The paper gives no loss, learning rate, or number of epochs for SFT.' },
          ],
        ],
        source: 'Xiao et al., Trading-R1 (2025), Sections 3 and 4',
      },
    ],
  },
  lora: {
    kicker: 'Background',
    title: 'LoRA: low-rank adaptation',
    slides: [
      {
        title: '1. Notation',
        blocks: [
          { p: 'Inside the network, one weight matrix at a time. (Here $u$ is the input of a layer, not the prompt $x$.)' },
          { table: {
            className: 'symbols',
            head: ['Symbol', 'Meaning'],
            rows: [
              ['$W_0 \\in \\mathbb{R}^{d \\times k}$', 'a pre-trained weight matrix, for example a projection in attention'],
              ['$u \\in \\mathbb{R}^{k}$, $h \\in \\mathbb{R}^{d}$', 'the input and the output of that layer: $h = W_0 u$'],
              ['$\\Delta W \\in \\mathbb{R}^{d \\times k}$', 'the change that fine-tuning makes to $W_0$'],
              ['$r \\ll \\min(d, k)$', 'the rank of the change'],
              ['$B \\in \\mathbb{R}^{d \\times r}$, $A \\in \\mathbb{R}^{r \\times k}$', 'two small matrices whose product is the change'],
              ['$\\alpha$', 'a constant that scales the change'],
            ],
          } },
        ],
        source: 'Notation of Hu et al., LoRA (2021)',
      },
      {
        title: '2. Freeze the weights, learn a low-rank change',
        cols: [
          [
            { math: tex`h = W_0\,u + \Delta W\,u = W_0\,u + \frac{\alpha}{r}\,B A\,u` },
            { ul: [
              '$W_0$ is frozen: no gradient, no optimizer state.',
              'Only $A$ and $B$ are trained.',
              'The product $BA$ has rank at most $r$.',
            ] },
          ],
          [
            { h: 'Start from no change' },
            { math: tex`A \sim \mathcal{N}(0, \sigma^2), \qquad B = 0 \quad\Rightarrow\quad \Delta W = BA = 0` },
            { p: 'At the first step the model is exactly the pre-trained one; the change grows from zero. These are the labels in Figure 3 of Trading-R1.' },
          ],
        ],
        source: 'Hu et al., LoRA (2021); Figure 3 of Xiao et al., Trading-R1 (2025)',
      },
      {
        title: '3. How much smaller',
        cols: [
          [
            { math: tex`\underbrace{d \times k}_{\text{full update}} \qquad\text{against}\qquad \underbrace{r\,(d + k)}_{\text{LoRA}}` },
            { table: {
              numeric: true,
              head: ['For $d = k = 4096$', 'Parameters', 'Share'],
              rows: [
                ['full $\\Delta W$', '16,777,216', '100%'],
                ['LoRA, $r = 64$', '524,288', '3.1%'],
                ['LoRA, $r = 16$', '131,072', '0.8%'],
                ['LoRA, $r = 8$', '65,536', '0.4%'],
              ],
            } },
          ],
          [
            { ul: [
              'Fewer trained parameters means less memory for gradients and optimizer states: the reason long inputs fit on fewer GPUs.',
              'After training, $W = W_0 + \\frac{\\alpha}{r} BA$ can be merged: the model runs as fast as before.',
              'One base model can keep several small adapters, for example one per stage.',
            ] },
          ],
        ],
        source: 'Illustrative sizes; Hu et al., LoRA (2021)',
      },
      {
        title: '4. Why it works, and what it costs',
        cols: [
          [
            { h: 'Why' },
            { p: 'Hu et al. find that the change fine-tuning needs has a low "intrinsic rank": a small $r$ recovers most of what full fine-tuning gives, on their tasks.' },
          ],
          [
            { h: 'Trade-off' },
            { ul: [
              'A rank-$r$ change cannot express everything a full update can; a large shift of behaviour may need a larger $r$ or full fine-tuning.',
              'The rank, $\\alpha$, and which matrices get adapters are choices to tune.',
            ] },
            { flag: 'Trading-R1 does not report its rank, its α, or which layers carry adapters, nor whether the RL stage also used LoRA.' },
          ],
        ],
        source: 'Hu et al., LoRA (2021); Xiao et al., Trading-R1 (2025), Sections 3 and 4',
      },
    ],
  },
  grpo: {
    kicker: 'Background',
    title: 'From a reward to GRPO',
    slides: [
      {
        title: '1. Notation',
        blocks: [
          { table: {
            className: 'symbols',
            head: ['Symbol', 'Meaning'],
              rows: [
                ['$x \\sim \\mathcal{D}$', 'an input (sampled market data) from the training inputs $\\mathcal{D}$'],
                ['$y = (y_1, \\ldots, y_{|y|})$', 'an output of $|y|$ tokens: a thesis and a decision'],
                ['$y_{<t}$', 'the tokens before position $t$: $(y_1, \\ldots, y_{t-1})$'],
                ['$\\pi_\\theta(y_t \\mid x, y_{<t})$', 'probability of the next token $y_t$, given $x$ and $y_{<t}$'],
                ['$\\pi_\\theta(y \\mid x)$', 'probability of the whole output $y$, given $x$'],
                ['$R(x, y)$', 'reward of the whole output, once it is finished'],
                ['$\\pi_{\\theta_{\\text{old}}}$', 'the policy that sampled the outputs'],
                ['$\\pi_{\\text{ref}}$', 'the SFT model that training starts from'],
              ],
          } },
          { math: tex`\pi_\theta(y \mid x) = \prod_{t=1}^{|y|} \pi_\theta(y_t \mid x, y_{<t}), \qquad \log \pi_\theta(y \mid x) = \sum_{t=1}^{|y|} \log \pi_\theta(y_t \mid x, y_{<t})` },
        ],
        source: 'Notation of this card; Trading-R1 writes $q$ for the input and $o$ for the output',
      },
      {
        title: '2. The goal, and the simplest rule: REINFORCE',
        cols: [
          [
            { h: 'Goal' },
            { math: tex`J(\theta) = \mathbb{E}_{x \sim \mathcal{D}}\, \mathbb{E}_{y \sim \pi_\theta(\cdot \mid x)}\big[R(x, y)\big]` },
            { p: 'Make high-reward outputs more likely. Sampling $y$ cannot be differentiated through, so the gradient of $J$ is estimated from samples:' },
            { h: 'REINFORCE' },
            { math: tex`\nabla_\theta J(\theta) = \mathbb{E}_{x,\, y \sim \pi_\theta}\Big[\, R(x, y)\, \nabla_\theta \log \pi_\theta(y \mid x) \Big]` },
            { p: 'Sample an output $y$ for an input $x$, then raise $\\log \\pi_\\theta(y \\mid x)$, the log-probability of each of its tokens, in proportion to $R(x, y)$.' },
          ],
          [
            { h: 'Problem' },
            { ul: [
              'High variance: the estimate swings from sample to sample.',
              'If every reward is positive, every output is pushed up, the bad ones only less: the signal is in the differences, which the rule does not isolate.',
            ] },
          ],
        ],
        grid: '1.25fr 1fr',
        source: 'Williams (1992)',
      },
      {
        title: '3. Subtract a baseline',
        cols: [
          [
            { math: tex`\nabla_\theta J(\theta) = \mathbb{E}\Big[\big(R(x, y) - b(x)\big)\, \nabla_\theta \log \pi_\theta(y \mid x)\Big]` },
            { math: tex`A(x, y) = R(x, y) - b(x)` },
            { p: 'Any baseline $b(x)$ that does not depend on $y$ leaves the gradient unbiased and lowers its variance. The advantage $A(x, y)$ asks: was this output better or worse than expected for this input?' },
          ],
          [
            { h: 'Actor-critic' },
            { p: 'The best baseline is the expected reward of the input, $V(x) = \\mathbb{E}_{y \\sim \\pi_\\theta}[R(x, y)]$. A second network, the critic, learns it.' },
            { h: 'Problem' },
            { ul: ['A second network to train.', 'Each batch of samples gives one gradient step, then is thrown away.'] },
          ],
        ],
        source: 'Sutton and Barto, Reinforcement Learning (2018), Chapter 13',
      },
      {
        title: '4. Reuse the samples: the ratio $\\pi_\\theta / \\pi_{\\theta_{\\text{old}}}$',
        cols: [
          [
            { p: 'The gradient of page 3 needs $y \\sim \\pi_\\theta$; after one step, the samples are from an older policy. Each $y$ is a full thesis, costly to sample, so reweight the old ones:' },
            { math: tex`\mathbb{E}_{y \sim \pi_\theta}\big[f(y)\big] = \mathbb{E}_{y \sim \pi_{\theta_{\text{old}}}}\Big[\frac{\pi_\theta(y \mid x)}{\pi_{\theta_{\text{old}}}(y \mid x)}\, f(y)\Big]` },
            { p: 'An objective for the old samples, token by token:' },
            { math: tex`L(\theta) = \mathbb{E}_{y \sim \pi_{\theta_{\text{old}}}}\Big[\frac{1}{|y|}\sum_{t=1}^{|y|} \rho_t(\theta)\, \hat A_t\Big], \qquad \rho_t(\theta) = \frac{\pi_\theta(y_t \mid x, y_{<t})}{\pi_{\theta_{\text{old}}}(y_t \mid x, y_{<t})}` },
            { p: 'At $\\theta = \\theta_{\\text{old}}$, $\\rho_t = 1$ and $\\nabla_\\theta \\rho_t = \\nabla_\\theta \\log \\pi_\\theta(y_t \\mid x, y_{<t})$: the gradient of $L$ is the policy gradient of page 3.' },
          ],
          [
            { h: 'The loop' },
            { ul: [
              'Sample a batch with $\\pi_{\\theta_{\\text{old}}}$ and compute its advantages.',
              'Take $K$ gradient steps on $L(\\theta)$ with the same batch.',
              'Set $\\theta_{\\text{old}} \\leftarrow \\theta$ and sample again.',
            ] },
            { h: 'Why per token' },
            { p: 'The ratio of a whole output, $\\prod_t \\rho_t$, explodes or vanishes over hundreds of tokens; each $\\rho_t$ stays near 1.' },
            { h: 'Problem' },
            { p: 'The reweighting holds only while $\\pi_\\theta$ stays near $\\pi_{\\theta_{\\text{old}}}$, and nothing in $L$ keeps it there: if $\\hat A_t > 0$, $L$ grows without bound with $\\rho_t$.' },
          ],
        ],
        grid: '1.5fr 1fr',
        source: 'Importance sampling; Schulman et al. (2017), Section 2',
      },
      {
        title: '5. PPO: clip the ratio',
        cols: [
          [
            { math: tex`J_{\mathrm{PPO}}(\theta) = \mathbb{E}_{y \sim \pi_{\theta_{\text{old}}}}\Big[\frac{1}{|y|}\sum_{t=1}^{|y|}\min\big(\rho_t(\theta)\,\hat A_t,\ \mathrm{clip}(\rho_t(\theta),\,1-\epsilon,\,1+\epsilon)\,\hat A_t\big)\Big]` },
            { p: 'The objective $L$ of page 4, with the ratio clipped to $[1-\\epsilon,\\, 1+\\epsilon]$ (often $\\epsilon = 0.2$). Once a token has moved that far, moving it further gains nothing, and its gradient is 0. So the $K$ steps on one batch stay small. $\\hat A_t$ is an estimate of the advantage of token $t$.' },
            { h: 'Still open' },
            { p: 'Where $\\hat A_t$, the advantage of one token, comes from; and what keeps the policy from drifting far from the SFT model over many batches. In PPO for language models: a critic $V_\\phi$ and a KL penalty.' },
          ],
          [
            { h: 'The two cases' },
            { ul: [
              '$\\hat A_t > 0$: raise $\\pi_\\theta(y_t \\mid \\cdot)$, but only until $\\rho_t = 1 + \\epsilon$.',
              '$\\hat A_t < 0$: lower it, but only until $\\rho_t = 1 - \\epsilon$.',
              'The min keeps the unclipped term when it is worse: a step that went the wrong way is still corrected.',
            ] },
          ],
        ],
        grid: '1.3fr 1fr',
        source: 'Schulman et al. (2017)',
      },
      {
        title: '6. PPO for language models: the critic $V_\\phi$ and the KL penalty',
        cols: [
          [
            { h: 'The critic' },
            { p: 'The baseline of page 3, now for every token: a second network predicts, from the prefix, the reward the output will end with.' },
            { math: tex`V_\phi(x, y_{<t}) \approx \mathbb{E}_{y_t, y_{t+1}, \ldots \sim \pi_\theta}\big[R(x, y) \mid x, y_{<t}\big]` },
            { p: 'It is trained by regression on the rewards that come in. Each token then gets its own advantage (GAE); with $\\gamma = \\lambda = 1$, one reward at the end, and the KL term left aside:' },
            { math: tex`\hat A_t = R(x, y) - V_\phi(x, y_{<t})` },
          ],
          [
            { h: 'The KL penalty' },
            { p: 'A reward can be gamed: text that scores well and reads badly. So each token pays for moving away from the SFT model $\\pi_{\\text{ref}}$:' },
            { math: tex`r_t = -\beta \log \frac{\pi_\theta(y_t \mid x, y_{<t})}{\pi_{\text{ref}}(y_t \mid x, y_{<t})} + \mathbf{1}[t = |y|]\, R(x, y)` },
            { p: 'Summed over the output, the penalty is $\\beta$ times a sample estimate of $D_{\\mathrm{KL}}(\\pi_\\theta \\,\\|\\, \\pi_{\\text{ref}})$. It enters through the reward, and so through $V_\\phi$ and $\\hat A_t$.' },
          ],
        ],
        source: 'Ouyang et al. (2022), InstructGPT; GAE: Schulman et al. (2016)',
      },
      {
        title: '7. The engineering problem: four models',
        cols: [
          [
            { table: {
              head: ['Model', 'Used for', 'During RL'],
              rows: [
                ['Policy $\\pi_\\theta$', 'writes the outputs', 'trained'],
                ['Reference $\\pi_{\\text{ref}}$', 'the KL penalty', 'frozen'],
                ['Reward model', '$R(x, y)$, when the reward is learned', 'frozen'],
                ['Critic $V_\\phi$', 'the advantages $\\hat A_t$', 'trained'],
              ],
            } },
            { p: 'Two are trained, each with weights, gradients and optimizer states. The critic is usually as large as the policy, so it roughly doubles the memory and compute of training.' },
          ],
          [
            { h: 'And the critic is hard to learn' },
            { ul: [
              'It must give a value at every token, but the only signal is one reward at the end of a long output.',
              'A wrong $V_\\phi$ gives wrong advantages: the policy is pushed with noise, or the wrong way.',
            ] },
            { h: 'The question' },
            { p: 'Can the baseline come without a network?' },
          ],
        ],
        grid: '1.2fr 1fr',
        source: 'Shao et al., DeepSeekMath (2024), Section 4.1',
      },
      {
        title: '8. GRPO: the group is the baseline',
        blocks: [
          { p: 'For each input $x$, sample a group of $G$ outputs $y^{(1)}, \\ldots, y^{(G)} \\sim \\pi_{\\theta_{\\text{old}}}(\\cdot \\mid x)$, score each, $R_i = R(x, y^{(i)})$, and compare each output with its own group:' },
          { math: tex`\hat A_i = \frac{R_i - \mathrm{mean}(R_1, \ldots, R_G)}{\mathrm{std}(R_1, \ldots, R_G)}, \qquad \rho_{i,t}(\theta) = \frac{\pi_\theta(y^{(i)}_t \mid x, y^{(i)}_{<t})}{\pi_{\theta_{\text{old}}}(y^{(i)}_t \mid x, y^{(i)}_{<t})}` },
          { math: tex`J_{\mathrm{GRPO}}(\theta) = \mathbb{E}\Big[\frac{1}{G}\sum_{i=1}^{G}\frac{1}{|y^{(i)}|}\sum_{t=1}^{|y^{(i)}|}\min\big(\rho_{i,t}\,\hat A_i,\ \mathrm{clip}(\rho_{i,t}, 1-\epsilon, 1+\epsilon)\,\hat A_i\big)\Big] - \beta\, D_{\mathrm{KL}}\big(\pi_\theta \,\|\, \pi_{\text{ref}}\big)` },
          { ul: [
            'No critic: the mean reward of the group replaces $V_\\phi$, and every token of output $i$ gets the same $\\hat A_i$. Of the four models, three remain; the trained critic is the one removed.',
            'The KL penalty leaves the reward and enters the objective directly, so it no longer passes through $\\hat A_i$.',
          ] },
        ],
        source: 'Xiao et al., Trading-R1 (2025), Section 3, which writes $q$, $o_i$ and $r$ for both the reward and the ratio; Shao et al., DeepSeekMath (2024)',
      },
      {
        title: '9. An example: one group of five',
        cols: [
          [
            { p: 'One input $x$ whose true label is BUY. Five sampled decisions, scored with the decision matrix of Stage III alone:' },
            { table: {
              head: ['Output', 'Decision', '$R_i$', '$\\hat A_i$'],
              rows: [
                ['$y^{(1)}$', 'BUY', '+1.00', '+1.32'],
                ['$y^{(2)}$', 'STRONG BUY', '+0.75', '+1.09'],
                ['$y^{(3)}$', 'HOLD', '−1.00', '−0.50'],
                ['$y^{(4)}$', 'SELL', '−1.50', '−0.95'],
                ['$y^{(5)}$', 'no decision', '−1.50', '−0.95'],
              ],
            } },
          ],
          [
            { math: tex`\mathrm{mean}(R) = -0.45, \quad \mathrm{std}(R) = 1.10` },
            { math: tex`\hat A_1 = \frac{1.00 - (-0.45)}{1.10} = 1.32` },
            { ul: [
              'The two right-direction calls are pushed up, the others down.',
              'HOLD is pushed down less than SELL: it is a smaller mistake.',
              'If all five had the same reward, every $\\hat A_i$ would be 0: no signal from this group.',
            ] },
          ],
        ],
        source: 'Illustrative group; rewards from the decision matrix of Xiao et al., Trading-R1 (2025), Appendix',
      },
      {
        title: '10. Why Trading-R1 uses GRPO',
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
              'Each update needs $G$ complete outputs per input: expensive for long theses.',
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
