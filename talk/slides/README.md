# APS1053 talks

One site for both talks, built into a single self-contained file: `dist/index.html`. Open it in a browser; it works offline.

## Pages

- `#/`: the two talks.
- `#/talk1`: Talk 1 (Dec 1), "LLM Agents in Finance", and its three parts.
- `#/talk1/part1`: Part 1, TradingAgents, and `#/talk1/part2`: Part 2, Trading-R1, each as a walk through the figures of its paper: the main figure stays on the page, the modules a stop is about are lit and the rest dimmed, the figure that details them opens under it, and every module is a button that goes to the stop that explains it.
- `#/talk1/part3`: Part 3 (FinanceHarness) as slides.

## Source

- `src/pages/`: the front page, the page of Talk 1, and Parts 1 and 2. `FigureWalk.jsx` is the page both parts share (the figures and their lit modules, the bar, the panel); `Part1.jsx` and `Part2.jsx` give it their content.
- `src/part1/content.js`, `src/part2/content.js`: everything each part says: its figures, the text, code and marks of each stop, and where a click on each module goes.
- `src/figures/dark/`: the figures of the papers on the dark ground, made by `scripts/figures.py` from the PDFs (and one PNG) in `../../papers/*/source/figures`. `regions.json` holds the modules of each figure, found in the PDFs and named in the script, and its arrows, which a page lights by itself when both the modules they join are lit. Figures 2a and 2b of Trading-R1 are joined there into one (`trading-r1-fig2-distillation.svg`), with the two links between them drawn in, since what 2a ends with is what 2b starts from.
- `src/slides/*.mdx`: one file per slide, ordered by file name (`p3-*` Part 3, `p4-*` the closing summary). `src/slides-archive/` holds the Part 2 slides that the walkthrough replaced or that were set aside (RL background, GRPO, results, limitations); they are not built.
- `src/deck/`: the slide shell (navigation, reveal steps, styles, code highlighting).
- `src/components/`: interactive pieces used by slides.
- `src/figures/`: figures from the papers, converted from their LaTeX sources (light, used by the slides of Part 3).
- `src/archive/`: the Hairline line drawing that Parts 1 and 2 used before; not built.

## Commands

    npm install      # once, and again after a dependency is added
    npm run dev      # live preview while editing
    npm run build    # regenerate dist/index.html

    python3 scripts/figures.py   # remake src/figures/dark/ (needs poppler's pdftocairo; Pillow and NumPy for the PNG)
    python3 scripts/figures.py --boxes /tmp/boxes   # also draw each figure with its boxes numbered, to name new modules

## Presenting

- Next: Right / Down / Space / Enter. Back: Left / Up / Backspace. The keys carry on from the end of one part into the next.
- Parts 1 and 2: click a module of a figure to jump to what explains it, click a tab to jump to a chapter, click a picture in the panel to enlarge it.
- `f` toggles fullscreen. Home / End jump to the first / last stop or slide.
- PDF backup of the slides: open `index.html?print#/talk1/part3`, then print to PDF. The walkthroughs (Parts 1 and 2) have no PDF form.
