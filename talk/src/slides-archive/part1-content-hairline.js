import fig1 from '../figures/tradingagents-fig1-framework.png';
import fig2 from '../figures/tradingagents-fig2-analyst-team.png';
import fig3 from '../figures/tradingagents-fig3-researcher-team.png';
import fig4 from '../figures/tradingagents-fig4-trader.png';
import fig5 from '../figures/tradingagents-fig5-risk-management.png';
import fig6 from '../figures/tradingagents-fig6-aapl-transactions.png';

// Part 1 of Talk 1: TradingAgents. The graph, and what is said at each stop of the walk through it.
//
// Paper: Xiao, Sun, Luo, Wang, "TradingAgents: Multi-Agents LLM Financial Trading Framework", arXiv:2412.20138.
// Code: github.com/TauricResearch/TradingAgents, release v0.1.0, simplified (tradingagents/graph/ and agents/).
// The four analysts are drawn side by side: they do not read each other's reports. Release v0.1.0
// wires them one after another (with a "Msg Clear" node between two analysts, not shown);
// since v0.5.2 they start together, as drawn here.

// Each role is a tile with one small object standing on it; `kind` is the object.
// `at` is where the tile stands in the drawing: across, then down. The picture reads left to right.
// The tools of an analyst sit on that analyst's tile (`on`). The roles of a debate have no place
// of their own: they stand on the base of the debate (BASES).
// A name is written under its tile, or over it with `name: 'above'`; `shift` moves it across
// (-50 is centred, 0 starts at the middle of the tile, -100 ends there).
export const NODES = [
  { id: 'START', label: 'START', kind: 'start', at: [0, 0] },
  { id: 'market', label: 'Market Analyst', kind: 'bars', at: [125, -75] },
  { id: 'social', label: 'Social Analyst', kind: 'people', at: [125, -25] },
  { id: 'news', label: 'News Analyst', kind: 'papers', at: [125, 25] },
  { id: 'fundamentals', label: 'Fundamentals Analyst', kind: 'cabinet', at: [125, 75] },
  { id: 'tools_market', label: 'tools', on: 'market' },
  { id: 'tools_social', label: 'tools', on: 'social' },
  { id: 'tools_news', label: 'tools', on: 'news' },
  { id: 'tools_fundamentals', label: 'tools', on: 'fundamentals' },
  { id: 'bull', label: 'Bull Researcher', kind: 'rise', name: 'above' },
  { id: 'bear', label: 'Bear Researcher', kind: 'fall', shift: -62 },
  { id: 'manager', label: 'Research Manager', kind: 'stand', at: [410, 0] },
  { id: 'trader', label: 'Trader', kind: 'terminal', at: [505, 0] },
  { id: 'risky', label: 'Risky Analyst', kind: 'tall', name: 'above' },
  { id: 'safe', label: 'Safe Analyst', kind: 'low', shift: -18 },
  { id: 'neutral', label: 'Neutral Analyst', kind: 'middle', shift: -82 },
  { id: 'judge', label: 'Risk Judge', kind: 'stand', at: [745, 0] },
  { id: 'END', label: 'END', kind: 'end', at: [825, 0] },
];

// A base is the table of one debate. Its roles stand on it, and a link from outside ends at the
// base, not at one of its roles: the four reports go to the debate, and the debate goes to its judge.
// 'long': the roles in a row. 'round': the roles in a ring, the first at the back.
export const BASES = [
  { id: 'research', shape: 'long', at: [300, 0], roles: ['bull', 'bear'] },
  { id: 'risk', shape: 'round', at: [625, 0], roles: ['risky', 'safe', 'neutral'] },
];

// kind 'fixed' is add_edge (the next node is always the same);
// kind 'cond' is add_conditional_edges (a function picks the next node).
export const EDGES = [
  { from: 'START', to: 'market', kind: 'fixed' },
  { from: 'START', to: 'social', kind: 'fixed' },
  { from: 'START', to: 'news', kind: 'fixed' },
  { from: 'START', to: 'fundamentals', kind: 'fixed' },
  { from: 'market', to: 'tools_market', kind: 'cond', both: true },
  { from: 'social', to: 'tools_social', kind: 'cond', both: true },
  { from: 'news', to: 'tools_news', kind: 'cond', both: true },
  { from: 'fundamentals', to: 'tools_fundamentals', kind: 'cond', both: true },
  { from: 'market', to: 'bull', kind: 'fixed' },
  { from: 'social', to: 'bull', kind: 'fixed' },
  { from: 'news', to: 'bull', kind: 'fixed' },
  { from: 'fundamentals', to: 'bull', kind: 'fixed' },
  { from: 'bull', to: 'bear', kind: 'cond', both: true },
  { from: 'bull', to: 'manager', kind: 'cond' },
  { from: 'bear', to: 'manager', kind: 'cond' },
  { from: 'manager', to: 'trader', kind: 'fixed' },
  { from: 'trader', to: 'risky', kind: 'fixed' },
  { from: 'risky', to: 'safe', kind: 'cond' },
  { from: 'safe', to: 'neutral', kind: 'cond' },
  { from: 'neutral', to: 'risky', kind: 'cond' },
  { from: 'risky', to: 'judge', kind: 'cond' },
  { from: 'safe', to: 'judge', kind: 'cond' },
  { from: 'neutral', to: 'judge', kind: 'cond' },
  { from: 'judge', to: 'END', kind: 'fixed' },
];

const code = (...lines) => lines.join('\n');
const PAPER = 'Xiao et al., TradingAgents (2024)';
const ANALYSTS = ['market', 'social', 'news', 'fundamentals'];

// One stop per press of the arrow key.
//   chapter   the tab it belongs to
//   layout    'side': a panel on the left; 'bottom': a panel along the bottom, in columns
//   focus     the roles the view closes in on (none: the whole graph); `room` is the room kept around them
//   active    the roles at work
//   pass      what is handed on when the stop is reached from the one before it: a list of steps,
//             each a list of hand-offs that happen at the same time
//   blocks    what the panel says (for 'bottom': `cols`, a list of columns of blocks, and `grid`, their widths)
// Blocks: { h } a small heading, { p } a paragraph, { ul } a list, { code, lang }, { fig, ratio, alt },
// { table: { head, rows, numeric } }, { tech } the sentence with the Python and LangGraph logos.
// In text, `backticks` mark code.
export const STOPS = [
  // ---------- Overview ----------
  {
    id: 'motivation',
    chapter: 'Overview',
    title: 'Part 1: TradingAgents',
    layout: 'bottom',
    grid: '1fr 1fr',
    cols: [
      [
        { h: 'Problem' },
        { p: 'Earlier LLM agents for trading have two limitations:' },
        { ul: [
          'They do not model how a real trading firm is organized.',
          'Agents communicate through unstructured chat, so details are lost as conversations get longer.',
        ] },
      ],
      [
        { h: 'Approach' },
        { ul: [
          'Specialized agents in the roles of a trading firm.',
          'Structured reports for sharing information, and debate for reaching a decision.',
        ] },
      ],
    ],
    source: `${PAPER}, Section 1`,
  },
  {
    id: 'architecture',
    chapter: 'Overview',
    title: 'Architecture',
    layout: 'bottom',
    grid: '330px 1fr',
    cols: [
      [
        { p: 'Five stages: analysts gather information, researchers debate, the trader proposes a trade, the risk team reviews it, and the manager approves it.' },
        { p: 'The picture above is the same pipeline as the code builds it. Each tile is one agent.' },
      ],
      [{ fig: fig1, ratio: '4996 / 1504', alt: 'TradingAgents framework: analyst team, researcher team, trader, risk management team and fund manager' }],
    ],
    source: `Figure 1 of ${PAPER}`,
  },
  {
    id: 'code',
    chapter: 'Overview',
    title: 'Source code',
    layout: 'bottom',
    grid: '1fr 1.25fr',
    cols: [
      [
        { tech: true },
        { ul: [
          'Each agent is one function, and one node in a graph.',
          'An edge says which node runs next. Solid line: always the same node. Dashed line: a function decides.',
          'All agents read from and write to one shared state.',
          'Release v1.0 (November 2026) is a rewrite with a different design.',
        ] },
      ],
      [
        { lang: 'text', code: code(
          'tradingagents/',
          '  agents/       one file per agent: its prompt and its function',
          '  graph/        builds the graph: nodes, edges, loops',
          '  dataflows/    tools that fetch prices, news, and financial statements',
        ) },
        { code: code(
          'workflow = StateGraph(AgentState)',
          'workflow.add_node("Market Analyst", market_analyst_node)      # ... 12 agents',
          'workflow.add_edge("Research Manager", "Trader")',
          'workflow.add_conditional_edges("Bull Researcher", should_continue_debate)',
          'graph = workflow.compile()',
          'final_state = graph.invoke(initial_state)',
        ) },
      ],
    ],
    source: 'github.com/TauricResearch/TradingAgents, release v0.1.0 (tradingagents/graph/setup.py, simplified)',
  },

  // ---------- Analysts ----------
  {
    id: 'analysts',
    chapter: 'Analysts',
    title: 'Analyst team',
    layout: 'side',
    focus: ANALYSTS,
    active: ANALYSTS,
    pass: [[
      { from: 'START', to: 'market', label: 'ticker, date' },
      { from: 'START', to: 'social' },
      { from: 'START', to: 'news' },
      { from: 'START', to: 'fundamentals' },
    ]],
    blocks: [
      { p: 'Four analysts each cover one kind of data and write a summary of key points.' },
      { fig: fig2, ratio: '2400 / 1416', alt: 'The four analysts (market, social media, news, fundamentals), each with a goal and a key points summary' },
    ],
    source: `Figure 2 of ${PAPER}`,
  },
  {
    id: 'parallel',
    chapter: 'Analysts',
    title: 'Analyst team: side by side',
    layout: 'side',
    focus: ANALYSTS,
    active: ANALYSTS,
    blocks: [
      { p: "The four analysts start from the same state and do not read each other's reports. Release v0.1.0 runs them one after another. Since v0.5.2 they run at the same time, as drawn here." },
      { code: code(
        'analysts = ["Market Analyst", "Social Analyst",',
        '            "News Analyst", "Fundamentals Analyst"]',
        '',
        'for node in analysts:',
        '    workflow.add_edge(START, node)       # all start together',
        '',
        '# the debate starts when all four reports are in',
        'workflow.add_edge(analysts, "Bull Researcher")',
      ) },
    ],
    source: 'Simplified from tradingagents/graph/setup.py, release v0.7.1. Parallel analysts since v0.5.2 (CHANGELOG.md)',
  },
  {
    id: 'market',
    chapter: 'Analysts',
    title: 'Market Analyst',
    layout: 'side',
    focus: ['market'],
    active: ['market'],
    blocks: [
      { p: 'The role is the system message: choose up to 8 indicators and write a detailed report. The report is saved as `market_report`.' },
      { code: code(
        'def market_analyst_node(state):',
        '    tools = [get_YFin_data,',
        '             get_stockstats_indicators_report]',
        '    prompt = shared_instructions + system_message',
        '    chain  = prompt | llm.bind_tools(tools)',
        '    result = chain.invoke(state["messages"])',
        '    return {"messages": [result],',
        '            "market_report": result.content}',
      ) },
    ],
    source: 'Simplified from agents/analysts/market_analyst.py, release v0.1.0',
  },
  {
    id: 'tools',
    chapter: 'Analysts',
    title: 'Tools',
    layout: 'side',
    focus: ['market', 'tools_market'],
    active: ['market', 'tools_market'],
    pass: [
      [{ from: 'market', to: 'tools_market', label: 'tool call' }],
      [{ from: 'tools_market', to: 'market', label: 'prices, indicators' }],
    ],
    blocks: [
      { p: 'A tool is a Python function that fetches data. The model cannot fetch data itself: it asks for a tool by name, the graph runs it, and the analyst is called again with the result. This loop is the ReAct pattern.' },
      { code: code(
        'def should_continue_market(state):',
        '    last = state["messages"][-1]',
        '    if last.tool_calls:',
        '        return "tools_market"      # run the tool, come back',
        '    return "Msg Clear Market"      # the report is done',
      ) },
      { table: {
        head: ['Analyst', 'Its tools fetch'],
        rows: [
          ['Market', 'Prices (Yahoo Finance) and technical indicators'],
          ['Social', 'Social media posts and company news'],
          ['News', 'World and macroeconomic news'],
          ['Fundamentals', 'Financial statements, insider sentiment and transactions'],
        ],
      } },
    ],
    source: 'Simplified from graph/conditional_logic.py; tools from agents/analysts/, release v0.1.0',
  },
  {
    id: 'others',
    chapter: 'Analysts',
    title: 'Social, News, Fundamentals',
    layout: 'side',
    focus: ['social', 'news', 'fundamentals'],
    active: ['social', 'news', 'fundamentals'],
    pass: [
      [
        { from: 'social', to: 'tools_social', label: 'tool call' },
        { from: 'news', to: 'tools_news' },
        { from: 'fundamentals', to: 'tools_fundamentals' },
      ],
      [
        { from: 'tools_social', to: 'social', label: 'data' },
        { from: 'tools_news', to: 'news' },
        { from: 'tools_fundamentals', to: 'fundamentals' },
      ],
    ],
    blocks: [
      { p: 'The other three analysts are the same kind of function with a different role and different tools. Each writes one report.' },
      { code: code(
        '# same pattern, different role and tools',
        'create_social_media_analyst(llm, toolkit)   # sentiment_report',
        'create_news_analyst(llm, toolkit)           # news_report',
        'create_fundamentals_analyst(llm, toolkit)   # fundamentals_report',
      ) },
    ],
    source: 'Simplified from agents/analysts/, release v0.1.0',
  },

  // ---------- Researchers ----------
  {
    id: 'researchers',
    chapter: 'Researchers',
    title: 'Researcher team',
    layout: 'bottom',
    grid: '330px 1fr',
    focus: ['bull', 'bear'],
    room: [52, 62],
    active: ['bull', 'bear'],
    pass: [[
      { from: 'market', to: 'bull', label: 'market_report' },
      { from: 'social', to: 'bull', label: 'sentiment_report' },
      { from: 'news', to: 'bull', label: 'news_report' },
      { from: 'fundamentals', to: 'bull', label: 'fundamentals_report' },
    ]],
    cols: [
      [
        { p: 'A bullish and a bearish researcher read the analyst reports and debate.' },
        { p: 'The debate starts when all four reports are in.' },
      ],
      [{ fig: fig3, ratio: '2400 / 714', alt: 'A bullish and a bearish researcher, each with a key points summary, connected by a debate' }],
    ],
    source: `Figure 3 of ${PAPER}`,
  },
  {
    id: 'bull',
    chapter: 'Researchers',
    title: 'Bull Researcher',
    layout: 'side',
    focus: ['bull'],
    active: ['bull'],
    blocks: [
      { p: 'Four steps: read the shared state, build the prompt, call the model, write the argument back. A researcher has no tools.' },
      { code: code(
        'def bull_node(state):',
        '    debate  = state["investment_debate_state"]',
        '    reports = four_reports(state)',
        '    lessons = memory.get_memories(reports, n_matches=2)',
        '',
        '    prompt = f"""You are a Bull Analyst advocating for',
        '    investing in the stock. ...',
        '    {reports} {debate["history"]}',
        '    {debate["current_response"]} {lessons}"""',
        '',
        '    argument = "Bull Analyst: " + llm.invoke(prompt).content',
        '    return {"investment_debate_state": {',
        '        **debate, "current_response": argument,',
        '        "count": debate["count"] + 1}}',
      ) },
    ],
    source: 'Simplified from agents/researchers/bull_researcher.py, release v0.1.0',
  },
  {
    id: 'prompt',
    chapter: 'Researchers',
    title: 'Role prompt',
    layout: 'side',
    focus: ['bull'],
    active: ['bull'],
    blocks: [
      { p: 'The prompt of the Bull Researcher has three parts.' },
      { table: {
        head: ['Part', 'Content'],
        rows: [
          ['Role', '"You are a Bull Analyst advocating for investing in the stock."'],
          ['Focus', "Growth potential, competitive advantages, positive indicators, answers to the bear's points, a conversational style"],
          ['Inputs', 'The four analyst reports, the debate so far, the last bear argument, lessons from similar past situations'],
        ],
      } },
      { ul: [
        'The inputs are filled in from the shared state each time the agent runs.',
        'The Bear Researcher has the same structure with the opposite role.',
        'The three risk agents use the same pattern with three stances: risky, safe, neutral.',
      ] },
    ],
    source: 'agents/researchers/bull_researcher.py, release v0.1.0',
  },
  {
    id: 'debate-loop',
    chapter: 'Researchers',
    title: 'Bear Researcher and the debate loop',
    layout: 'side',
    focus: ['bull', 'bear'],
    active: ['bull', 'bear'],
    pass: [[{ from: 'bull', to: 'bear', label: 'bull argument' }]],
    blocks: [
      { p: 'The Bear Researcher is the same function with the opposite role. After each argument this function picks the next node. The default is one round.' },
      { code: code(
        'def should_continue_debate(state):',
        '    debate = state["investment_debate_state"]',
        '    if debate["count"] >= 2 * max_debate_rounds:',
        '        return "Research Manager"',
        '    if debate["current_response"].startswith("Bull"):',
        '        return "Bear Researcher"',
        '    return "Bull Researcher"',
      ) },
    ],
    source: 'Simplified from graph/conditional_logic.py, release v0.1.0',
  },
  {
    id: 'debate-choice',
    chapter: 'Researchers',
    title: 'Design choice: debate',
    layout: 'side',
    focus: ['bull', 'bear'],
    active: ['bull', 'bear'],
    blocks: [
      { h: 'Choice' },
      { p: 'Two steps are decided by debate instead of a single judgment:' },
      { ul: [
        'Research: a bullish and a bearish agent debate, and a facilitator picks the prevailing view.',
        'Risk: three agents with different risk attitudes discuss the plan, and the fund manager decides.',
      ] },
      { h: 'Reason' },
      { ul: ['Opposing roles bring out evidence on both sides before a decision is made.'] },
      { h: 'Trade-off' },
      { ul: [
        'Every round adds LLM calls.',
        'The more persuasive side wins, which is not always the correct one.',
      ] },
    ],
    source: `${PAPER}, Sections 3–4`,
  },
  {
    id: 'manager',
    chapter: 'Researchers',
    title: 'Research Manager',
    layout: 'side',
    focus: ['manager'],
    active: ['manager'],
    pass: [[{ from: 'bear', to: 'manager', label: 'debate history' }]],
    blocks: [
      { p: 'Reads the whole debate and decides. This is the facilitator in the paper. It is one of two nodes that use the deep-thinking model. Writes `investment_plan`.' },
      { code: code(
        'def research_manager_node(state):',
        '    history = state["investment_debate_state"]["history"]',
        '    lessons = memory.get_memories(reports, n_matches=2)',
        '    prompt  = judge_role + history + lessons',
        '    response = llm.invoke(prompt)      # deep-thinking model',
        '    return {"investment_plan": response.content}',
      ) },
    ],
    source: 'Simplified from agents/managers/research_manager.py, release v0.1.0',
  },

  // ---------- Trader ----------
  {
    id: 'trader',
    chapter: 'Trader',
    title: 'Trader',
    layout: 'bottom',
    grid: '330px 1fr',
    focus: ['trader'],
    active: ['trader'],
    pass: [[{ from: 'manager', to: 'trader', label: 'investment_plan' }]],
    cols: [
      [{ p: 'The trader reads the reports and the debate, then gives a decision with its reasoning.' }],
      [{ fig: fig4, ratio: '2400 / 760', alt: "The trader's key points summary and its decision, reasoning and recommendation" }],
    ],
    source: `Figure 4 of ${PAPER}`,
  },
  {
    id: 'trader-code',
    chapter: 'Trader',
    title: 'Trader: code',
    layout: 'side',
    focus: ['trader'],
    active: ['trader'],
    blocks: [
      { p: "In the code the trader reads the manager's plan, not the full debate. The reply must end with `FINAL TRANSACTION PROPOSAL: BUY/HOLD/SELL`." },
      { code: code(
        'def trader_node(state):',
        '    plan    = state["investment_plan"]',
        '    lessons = memory.get_memories(reports, n_matches=2)',
        '    messages = [',
        '        {"role": "system", "content": trader_role + lessons},',
        '        {"role": "user",',
        '         "content": "Proposed Investment Plan: " + plan},',
        '    ]',
        '    result = llm.invoke(messages)',
        '    return {"trader_investment_plan": result.content}',
      ) },
    ],
    source: 'Simplified from agents/trader/trader.py, release v0.1.0',
  },

  // ---------- Risk ----------
  {
    id: 'risk',
    chapter: 'Risk',
    title: 'Risk management team',
    layout: 'bottom',
    grid: '330px 1fr',
    focus: ['risky', 'safe', 'neutral', 'judge'],
    active: ['risky', 'safe', 'neutral', 'judge'],
    pass: [[{ from: 'trader', to: 'risky', label: 'trader_investment_plan' }]],
    cols: [
      [{ p: "Three risk agents review the trader's plan, and the manager makes the final decision." }],
      [{ fig: fig5, ratio: '2400 / 714', alt: 'Three risk agents (risky, neutral, safe) send a report to the manager, who gives the final recommendation' }],
    ],
    source: `Figure 5 of ${PAPER}`,
  },
  {
    id: 'risk-loop',
    chapter: 'Risk',
    title: 'Risk team: taking turns',
    layout: 'side',
    focus: ['risky', 'safe', 'neutral'],
    active: ['risky', 'safe', 'neutral'],
    pass: [
      [{ from: 'risky', to: 'safe', label: 'risky argument' }],
      [{ from: 'safe', to: 'neutral', label: 'safe argument' }],
    ],
    blocks: [
      { p: "Three agents, the same pattern, three stances. Each reads the trader's proposal, the four reports, and the last replies of the other two. The default is one round." },
      { code: code(
        'def should_continue_risk_analysis(state):',
        '    risk = state["risk_debate_state"]',
        '    if risk["count"] >= 3 * max_risk_discuss_rounds:',
        '        return "Risk Judge"',
        '    if risk["latest_speaker"].startswith("Risky"):',
        '        return "Safe Analyst"',
        '    if risk["latest_speaker"].startswith("Safe"):',
        '        return "Neutral Analyst"',
        '    return "Risky Analyst"',
      ) },
    ],
    source: 'Simplified from graph/conditional_logic.py, release v0.1.0',
  },
  {
    id: 'judge',
    chapter: 'Risk',
    title: 'Risk Judge',
    layout: 'side',
    focus: ['judge'],
    active: ['judge'],
    pass: [[{ from: 'neutral', to: 'judge', label: 'risk discussion' }]],
    blocks: [
      { p: 'Reads the risk discussion and writes `final_trade_decision`, with the deep-thinking model. This is the fund manager in the paper. A last model call extracts BUY, SELL, or HOLD from that text.' },
      { code: code(
        'def risk_manager_node(state):',
        '    history = state["risk_debate_state"]["history"]',
        '    lessons = memory.get_memories(reports, n_matches=2)',
        '    prompt  = judge_role + history + lessons',
        '    response = llm.invoke(prompt)      # deep-thinking model',
        '    return {"final_trade_decision": response.content}',
      ) },
    ],
    source: 'Simplified from agents/managers/risk_manager.py, release v0.1.0',
  },

  // ---------- State ----------
  {
    id: 'communication',
    chapter: 'State',
    title: 'Design choice: communication',
    layout: 'bottom',
    grid: '1fr 1fr 1fr',
    pass: [[{ from: 'judge', to: 'END', label: 'final_trade_decision' }]],
    cols: [
      [
        { h: 'Choice' },
        { p: 'Agents share information through structured reports kept in a shared state. Free-form dialogue is used only inside debates.' },
      ],
      [
        { h: 'Reason' },
        { ul: [
          'In a long chat history, earlier details are forgotten or distorted (the "telephone effect").',
          'Each agent reads only the reports it needs.',
        ] },
      ],
      [
        { h: 'Trade-off' },
        { ul: ['A report is a summary. What its writer leaves out, later agents cannot see.'] },
      ],
    ],
    source: `${PAPER}, Section 4`,
  },
  {
    id: 'state',
    chapter: 'State',
    title: 'Shared state',
    layout: 'bottom',
    grid: '1fr 1.5fr',
    cols: [
      [{ ul: [
        'Each agent returns only the fields it changes. LangGraph merges them into the state.',
        'A later agent reads the fields it needs, not the chat history of earlier agents.',
      ] }],
      [{ code: code(
        'class AgentState(MessagesState):',
        '    company_of_interest: str',
        '    trade_date: str',
        '    market_report: str                           # Market Analyst',
        '    sentiment_report: str                        # Social Analyst',
        '    news_report: str                             # News Analyst',
        '    fundamentals_report: str                     # Fundamentals Analyst',
        '    investment_debate_state: InvestDebateState   # Bull and Bear',
        '    investment_plan: str                         # Research Manager',
        '    trader_investment_plan: str                  # Trader',
        '    risk_debate_state: RiskDebateState           # Risky, Safe, Neutral',
        '    final_trade_decision: str                    # Risk Judge',
      ) }],
    ],
    source: 'Simplified from agents/utils/agent_states.py, release v0.1.0',
  },
  {
    id: 'memory',
    chapter: 'State',
    title: 'Memory',
    layout: 'bottom',
    grid: '1fr 1.5fr',
    active: ['bull', 'bear', 'manager', 'trader', 'judge'],
    cols: [
      [{ ul: [
        'Five agents keep a memory: past situations with a lesson for each.',
        'A situation is the text of the four analyst reports. Lessons are retrieved by similarity (embeddings in ChromaDB).',
        'The model weights do not change. Past experience enters only through the prompt.',
      ] }],
      [{ code: code(
        'ta.reflect_and_remember(returns_losses)       # once the result is known',
        '',
        '# for Bull, Bear, Trader and the two judges:',
        'lesson = llm(reflection_prompt, returns_losses, decision, reports)',
        'memory.add_situations([(reports, lesson)])',
        '',
        'lessons = memory.get_memories(reports, n_matches=2)    # in a later run',
      ) }],
    ],
    source: 'Simplified from graph/reflection.py and agents/utils/memory.py, release v0.1.0',
  },
  {
    id: 'summary',
    chapter: 'State',
    title: 'Summary of the code',
    layout: 'bottom',
    grid: '300px 1fr',
    cols: [
      [{ ul: [
        'By default n = 1.',
        'The two judges use the deep-thinking model. All other agents use the quick-thinking model.',
      ] }],
      [{ table: {
        head: ['Team', 'Nodes', 'How it runs'],
        rows: [
          ['Analysts', 'Market, Social, News, Fundamentals', 'Each one calls its tools in a loop, then writes a report. v0.1.0 runs the four one after another; since v0.5.2 they run at the same time.'],
          ['Researchers', 'Bull, Bear, Research Manager', 'Bull and Bear take turns for n rounds. The manager then writes the investment plan.'],
          ['Trader', 'Trader', 'Reads the plan and writes a proposal that ends with BUY, HOLD, or SELL.'],
          ['Risk', 'Risky, Safe, Neutral, Risk Judge', 'The three take turns for n rounds. The judge then writes the final decision.'],
        ],
      } }],
    ],
    source: 'tradingagents/graph/setup.py and default_config.py, release v0.1.0; CHANGELOG.md, release v0.5.2',
  },

  // ---------- Results ----------
  {
    id: 'experiments',
    chapter: 'Results',
    title: 'Experiments',
    layout: 'bottom',
    grid: '1fr 1.6fr',
    cols: [
      [
        { h: 'Setup' },
        { ul: [
          'Backtest from January 1 to March 29, 2024.',
          'Baselines: buy and hold, and four rule-based strategies (MACD, KDJ+RSI, ZMR, SMA).',
        ] },
      ],
      [
        { h: 'Results' },
        { table: {
          numeric: true,
          head: ['', 'AAPL', 'GOOGL', 'AMZN'],
          rows: [
            ['Buy and hold: cumulative return', '−5.23%', '7.78%', '17.1%'],
            ['TradingAgents: cumulative return', '26.62%', '24.36%', '23.21%'],
            ['TradingAgents: Sharpe ratio', '8.21', '6.39', '5.60'],
            ['TradingAgents: maximum drawdown', '0.91%', '1.69%', '2.11%'],
          ],
        } },
      ],
    ],
    source: `${PAPER}, Sections 5–6`,
  },
  {
    id: 'aapl',
    chapter: 'Results',
    title: 'Trades on AAPL',
    layout: 'side',
    focus: ['judge', 'END'],
    blocks: [
      { p: 'Green and red arrows mark long and short positions during the backtest.' },
      { fig: fig6, ratio: '2400 / 1223', alt: 'Backtest chart for AAPL with price candles, volume, and buy and sell markers' },
    ],
    source: `Figure 6 of ${PAPER}`,
  },
  {
    id: 'limitations',
    chapter: 'Results',
    title: 'Limitations',
    layout: 'bottom',
    grid: '1fr',
    cols: [
      [{ ul: [
        'The backtest covers three months, with results reported for three stocks.',
        'A Sharpe ratio of 8.21 is far above the usual range. The authors note this themselves.',
        'Each prediction takes 11 LLM calls and more than 20 tool calls, which is why the backtest is short.',
        'The baselines are rule-based strategies, not other LLM agents.',
        'There is no ablation, so the contribution of each role and of the debate is not measured.',
      ] }],
    ],
    source: `${PAPER}, Sections 5–6`,
  },
];

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a role goes to the stop that explains it.
export const STOP_OF_NODE = {
  START: 'analysts', market: 'market',
  tools_market: 'tools', tools_social: 'tools', tools_news: 'tools', tools_fundamentals: 'tools',
  social: 'others', news: 'others', fundamentals: 'others',
  bull: 'bull', bear: 'debate-loop', manager: 'manager', trader: 'trader',
  risky: 'risk-loop', safe: 'risk-loop', neutral: 'risk-loop', judge: 'judge', END: 'communication',
};
