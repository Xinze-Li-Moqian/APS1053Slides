import schema from '../figures/dark/tradingagents-fig1-schema.png';
import analyst from '../figures/dark/tradingagents-fig2-analyst.svg';
import researcher from '../figures/dark/tradingagents-fig3-researcher.svg';
import trader from '../figures/dark/tradingagents-fig4-trader.svg';
import risk from '../figures/dark/tradingagents-fig5-risk.svg';
import aaplTrades from '../figures/dark/tradingagents-fig6-aapl-trades.svg';
import aaplReturns from '../figures/dark/tradingagents-fig7-aapl-returns.svg';

// Part 1 of Talk 1: TradingAgents, as a walk through the figures of the paper (pages/FigureWalk.jsx).
//
// Paper: Xiao, Sun, Luo, Wang, "TradingAgents: Multi-Agents LLM Financial Trading Framework", arXiv:2412.20138.
// Code: github.com/TauricResearch/TradingAgents, release v0.1.0, simplified (tradingagents/graph/ and agents/).
// Figure 1, the framework, stays on the page; Figures 2 to 5 (analysts, researchers, trader, risk management)
// open under it. The figures are the paper's own, recoloured for the dark ground by scripts/figures.py, which
// also finds their modules (src/figures/dark/regions.json). Figure 1 exists only as a picture, so its modules
// were read off it by eye.
// Release v0.1.0 wires the four analysts one after another (with a "Msg Clear" node between two analysts);
// since v0.5.2 they start together.

export const FIGURES = {
  schema: { src: schema, name: 'tradingagents-fig1-schema', alt: 'TradingAgents framework: analyst team, researcher team, trader, risk management team and manager' },
  analyst: { src: analyst, name: 'tradingagents-fig2-analyst', alt: 'The four analysts (market, social media, news, fundamentals), each with a goal and a key points summary' },
  researcher: { src: researcher, name: 'tradingagents-fig3-researcher', alt: 'The bullish and the bearish researcher, each with a goal and a key points summary, in debate' },
  trader: { src: trader, name: 'tradingagents-fig4-trader', alt: "The trader's key points summary and its decision, reasoning and recommendation" },
  risk: { src: risk, name: 'tradingagents-fig5-risk', alt: 'The risky, neutral and safe risk analysts report to the manager, who gives a recommendation' },
};

export const MAIN = 'schema';

const code = (...lines) => lines.join('\n');
const PAPER = 'Xiao et al., TradingAgents (2024)';
const ANALYSTS = ['market', 'social', 'news', 'fundamentals'];

// One stop per press of the arrow key (see pages/FigureWalk.jsx for the fields).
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
    mark: ['overview'],
    blocks: [
        { p: 'Five stages: analysts gather information, researchers debate, the trader proposes a trade, the risk team reviews it, and the manager approves it.' },
        { p: 'The figure above is Figure 1 of the paper: the same pipeline as the code builds it. Each box is one agent, and every box can be clicked.' },
      ],
    source: `Figure 1 of ${PAPER}`,
  },
  // ---------- Results ----------
  {
    id: 'experiments',
    chapter: 'Results',
    title: 'Results: against the baselines',
    layout: 'bottom',
    grid: '0.9fr 1fr 1fr 1fr',
    cols: [
      [
        { p: 'A [backtest](term:backtest) from January 1 to March 29, 2024: a decision every trading day. Five baselines: [buy and hold](term:buy-and-hold), and four [rules on prices](term:technical-rule).' },
        { ul: [
          '[Return](term:return) and [Sharpe ratio](card:sharpe): TradingAgents first on all three stocks.',
          '[Drawdown](term:drawdown): not first. A rule that rarely trades loses less.',
          'No baseline reads news or uses a language model.',
        ] },
      ],
      [{ h: 'AAPL' }, { table: { numeric: true, className: 'compact', head: ['', 'Return', 'Sharpe', 'Drawdown'], rows: [
        ['Buy and hold', '−5.23%', '−1.29', '11.90%'],
        ['[MACD](term:macd)', '−1.49%', '−0.81', '4.53%'],
        ['[KDJ+RSI](term:kdj-rsi)', '2.05%', '1.64', '1.09%'],
        ['[ZMR](term:zmr)', '0.57%', '0.17', '0.86%'],
        ['[SMA](term:sma)', '−3.20%', '−1.72', '3.67%'],
        ['TradingAgents', '26.62%', '8.21', '0.91%'],
      ] } }],
      [{ h: 'GOOGL' }, { table: { numeric: true, className: 'compact', head: ['', 'Return', 'Sharpe', 'Drawdown'], rows: [
        ['Buy and hold', '7.78%', '1.35', '13.04%'],
        ['MACD', '6.20%', '2.31', '1.22%'],
        ['KDJ+RSI', '0.40%', '0.02', '1.58%'],
        ['ZMR', '−0.58%', '2.12', '2.34%'],
        ['SMA', '6.23%', '2.12', '2.34%'],
        ['TradingAgents', '24.36%', '6.39', '1.69%'],
      ] } }],
      [{ h: 'AMZN' }, { table: { numeric: true, className: 'compact', head: ['', 'Return', 'Sharpe', 'Drawdown'], rows: [
        ['Buy and hold', '17.10%', '3.53', '3.80%'],
        ['MACD', '–', '–', '–'],
        ['KDJ+RSI', '−0.77%', '−2.25', '1.08%'],
        ['ZMR', '−0.77%', '−2.45', '0.82%'],
        ['SMA', '11.01%', '2.22', '3.97%'],
        ['TradingAgents', '23.21%', '5.60', '2.11%'],
      ] } }],
    ],
    source: `Table 1 of ${PAPER}: cumulative return, Sharpe ratio, maximum drawdown (no MACD result is given for AMZN)`,
  },
  {
    id: 'returns',
    chapter: 'Results',
    title: 'Cumulative returns',
    layout: 'side',
    mark: ['manager', 'execution'],
    blocks: [
      { p: 'On AAPL the stock fell over the quarter while TradingAgents rose almost steadily. The rules stay near 1: they hardly trade.' },
      { fig: aaplReturns, ratio: '864 / 576', alt: 'Cumulative returns on AAPL, January to March 2024: TradingAgents rises to about 1.29, buy and hold ends below 1, the four rules stay near 1' },
      { p: 'The same chart for [GOOGL](card:ta-returns) and [AMZN](card:ta-returns#2).' },
    ],
    source: `Figure 7 of ${PAPER}`,
  },
  {
    id: 'aapl',
    chapter: 'Results',
    title: 'Trades on AAPL',
    layout: 'side',
    mark: ['manager', 'execution'],
    blocks: [
      { p: 'Green arrows are buys, red arrows sells: a signal on most days. The top panel is the cash and value of the account.' },
      { fig: aaplTrades, ratio: '1363.68 / 694.8', alt: 'Backtest chart for AAPL with price candles, volume, and buy and sell markers' },
    ],
    source: `Figure 6 of ${PAPER}`,
  },

  // ---------- Code ----------
  {
    id: 'code',
    chapter: 'Code',
    title: 'Source code',
    layout: 'bottom',
    grid: '1fr 1.25fr',
    cols: [
      [
        { tech: true },
        { ul: [
          'Each agent is one function, and one node in a [graph](card:ta-graph).',
          'An edge says which node runs next: `add_edge` always the same node, `add_conditional_edges` a function decides.',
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
    mark: ['market', 'social', 'news', 'fundamentals'],
    detail: { fig: 'analyst' },
    blocks: [
      { p: 'Four analysts each cover one kind of data and write a summary of key points.' },
      ],
    source: `Figure 2 of ${PAPER}`,
  },
  {
    id: 'parallel',
    chapter: 'Analysts',
    title: 'Analyst team: side by side',
    layout: 'side',
    mark: ['market', 'social', 'news', 'fundamentals'],
    blocks: [
      { p: "The four analysts start from the same state and do not read each other's reports. Release v0.1.0 runs them one after another. Since v0.5.2 they run at the same time, as in Figure 1." },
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
    id: 'tools',
    chapter: 'Analysts',
    title: 'Tools',
    layout: 'side',
    mark: ANALYSTS,
    blocks: [
      { p: 'A tool is a Python function that fetches data. The model cannot fetch data itself: it asks for a tool by name, the graph runs it, and the analyst is called again with the result. This loop is the ReAct pattern. Each analyst has its own loop; the Market Analyst\'s:' },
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
          ['[Market](card:ta-market)', 'Prices (Yahoo Finance) and technical indicators'],
          ['[Social](card:ta-social)', 'Social media posts and company news'],
          ['[News](card:ta-news)', 'World and macroeconomic news'],
          ['[Fundamentals](card:ta-fundamentals)', 'Financial statements, insider sentiment and transactions'],
        ],
      } },
    ],
    source: 'Simplified from graph/conditional_logic.py; tools from agents/analysts/, release v0.1.0',
  },
  {
    id: 'market',
    chapter: 'Analysts',
    title: 'Market Analyst',
    layout: 'side',
    mark: ['market'],
    blocks: [
      { p: 'Each analyst is one function like this. Its role is the system message, here: choose up to 8 indicators and write a detailed report. The report is saved as `market_report`.' },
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
      { p: 'In detail:' },
      { ul: ['[Tools](card:ta-market): every tool the code gives it', '[Tool calls](card:ta-market#2): what it called in the paper\'s example', '[Sample report](card:ta-market#3): the report it then wrote'] },
    ],
    source: 'Simplified from agents/analysts/market_analyst.py, release v0.1.0',
  },
  {
    id: 'social',
    chapter: 'Analysts',
    title: 'Social Media Analyst',
    layout: 'side',
    mark: ['social'],
    blocks: [
      { p: 'The same function as the Market Analyst, with another role and other tools. Role: social media posts, company news and sentiment over the past week. The report is saved as `sentiment_report`.' },
      { code: code(
        'if toolkit.config["online_tools"]:     # the default',
        '    tools = [get_stock_news_openai]',
        'else:                                  # cached data',
        '    tools = [get_reddit_stock_info]',
      ) },
      { p: 'By default its one tool is a web search by another model. In detail:' },
      { ul: ['[Tools](card:ta-social): every tool the code gives it', '[Default tool](card:ta-social#2): the code of its web search', '[Tool calls](card:ta-social#3): what it called in the paper\'s example', '[Sample report](card:ta-social#4): the report it then wrote'] },
    ],
    source: 'Simplified from agents/analysts/social_media_analyst.py and dataflows/interface.py, release v0.1.0',
  },
  {
    id: 'news',
    chapter: 'Analysts',
    title: 'News Analyst',
    layout: 'side',
    mark: ['news'],
    blocks: [
      { p: 'Role: the state of the world over the past week that matters for trading and macroeconomics, not the company alone. The report is saved as `news_report`.' },
      { code: code(
        'if toolkit.config["online_tools"]:     # the default',
        '    tools = [get_global_news_openai,   # web search',
        '             get_google_news]',
        'else:',
        '    tools = [get_finnhub_news, get_reddit_news,',
        '             get_google_news]',
      ) },
      { p: 'In detail:' },
      { ul: ['[Tools](card:ta-news): every tool the code gives it', '[Default tool](card:ta-news#2): the code of its web search', '[Tool calls](card:ta-news#3): what it called in the paper\'s example', '[Sample report](card:ta-news#4): the report it then wrote'] },
    ],
    source: 'Simplified from agents/analysts/news_analyst.py, release v0.1.0; the cards, also from the appendix of TradingAgents (2024)',
  },
  {
    id: 'fundamentals',
    chapter: 'Analysts',
    title: 'Fundamentals Analyst',
    layout: 'side',
    mark: ['fundamentals'],
    blocks: [
      { p: 'Role: financial statements, company profile and history, insider sentiment and insider transactions. The report is saved as `fundamentals_report`.' },
      { code: code(
        'if toolkit.config["online_tools"]:     # the default',
        '    tools = [get_fundamentals_openai]  # web search',
        'else:',
        '    tools = [get_finnhub_company_insider_sentiment,',
        '             get_finnhub_company_insider_transactions,',
        '             get_simfin_balance_sheet,',
        '             get_simfin_cashflow, get_simfin_income_stmt]',
      ) },
      { p: 'By default the numbers come from a web search, offline from SimFin and Finnhub. In detail:' },
      { ul: ['[Tools](card:ta-fundamentals): every tool the code gives it', '[Default tool](card:ta-fundamentals#2): the code of its web search', '[Tool calls](card:ta-fundamentals#3): what it called in the paper\'s example', '[Sample report](card:ta-fundamentals#4): the report it then wrote'] },
    ],
    source: 'Simplified from agents/analysts/fundamentals_analyst.py and dataflows/interface.py, release v0.1.0',
  },

  // ---------- Researchers ----------
  {
    id: 'researchers',
    chapter: 'Researchers',
    title: 'Researcher team',
    layout: 'detail',
    mark: ['bull', 'bear'],
    detail: { fig: 'researcher' },
    blocks: [
        { p: 'A bullish and a bearish researcher read the analyst reports and debate.' },
        { p: 'The debate starts when all four reports are in.' },
      ],
    source: `Figure 3 of ${PAPER}`,
  },
  {
    id: 'bull',
    chapter: 'Researchers',
    title: 'Bull Researcher',
    layout: 'side',
    mark: ['bull'],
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
      { p: 'An example: [what the Bull wrote about Apple](card:ta-debate).' },
    ],
    source: 'Simplified from agents/researchers/bull_researcher.py, release v0.1.0',
  },
  {
    id: 'prompt',
    chapter: 'Researchers',
    title: 'Role prompt',
    layout: 'side',
    mark: ['bull'],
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
    mark: ['bull', 'bear'],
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
      { p: 'An example: [what the Bear answered about Apple](card:ta-debate#2), and [the two readings side by side](card:ta-debate#3).' },
    ],
    source: 'Simplified from graph/conditional_logic.py, release v0.1.0',
  },
  {
    id: 'debate-choice',
    chapter: 'Researchers',
    title: 'Design choice: debate',
    layout: 'side',
    mark: ['bull', 'bear'],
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
    mark: ['researchers'],
    blocks: [
      { p: 'Reads the whole debate and decides. This is the facilitator in the paper. It is one of two nodes that use the [deep-thinking model](card:ta-models#2). Writes `investment_plan`.' },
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
    layout: 'detail',
    mark: ['trader'],
    detail: { fig: 'trader' },
    blocks: [
      { p: 'The trader reads the reports and the debate, then gives a decision with its reasoning.' },
      { p: 'On Apple: [what it is given](card:ta-trader), [what it writes](card:ta-trader#2), [where that goes](card:ta-trader#3). The boxes of the figure open the same pages.' },
    ],
    source: `Figure 4 of ${PAPER}`,
  },
  {
    id: 'trader-code',
    chapter: 'Trader',
    title: 'Trader: code',
    layout: 'side',
    mark: ['trader'],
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
    layout: 'detail',
    mark: ['aggressive', 'conservative', 'neutral', 'manager'],
    detail: { fig: 'risk' },
    blocks: [
      { p: "Three risk agents review the trader's plan, and the manager makes the final decision." },
      { p: 'What each one wrote about Apple: [Risky](card:ta-risk), [Safe](card:ta-risk#2), [Neutral](card:ta-risk#3), [the report](card:ta-risk#4), [the manager](card:ta-risk#5). The boxes of the figure open the same pages.' },
    ],
    source: `Figure 5 of ${PAPER}`,
  },
  {
    id: 'risk-loop',
    chapter: 'Risk',
    title: 'Risk team: taking turns',
    layout: 'side',
    mark: ['aggressive', 'conservative', 'neutral'],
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
    mark: ['manager'],
    blocks: [
      { p: 'Reads the risk discussion and writes `final_trade_decision`, with the [deep-thinking model](card:ta-models#2). This is the fund manager in the paper. A last model call extracts BUY, SELL, or HOLD from that text.' },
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
  // The state first, as a table that fills over three stops (the rows are the same, the columns fill in), then
  // the design choice it serves.
  {
    id: 'state',
    chapter: 'State',
    title: 'Shared state: one table for all agents',
    layout: 'bottom',
    grid: '1fr 2.1fr',
    cols: [
      [
        { p: 'The agents do not send messages to each other. **They share one table**, the state: each row has a fixed name, and starts empty.' },
        { p: 'In the code it is a class with one field for each row: [AgentState](term:agent-state).' },
      ],
      [{ table: { className: 'fields', head: ['Field', 'Written by', 'Read by'], rows: [
          ['`company_of_interest`, `trade_date`', '', ''],
          ['`market_report`', '', ''],
          ['`sentiment_report`', '', ''],
          ['`news_report`', '', ''],
          ['`fundamentals_report`', '', ''],
          ['`investment_debate_state`', '', ''],
          ['`investment_plan`', '', ''],
          ['`trader_investment_plan`', '', ''],
          ['`risk_debate_state`', '', ''],
          ['`final_trade_decision`', '', ''],
      ] } }],
    ],
    source: 'The fields of AgentState, agents/utils/agent_states.py, release v0.1.0; who writes and reads each one, from the code of each agent',
  },
  {
    id: 'state-write',
    chapter: 'State',
    title: 'Shared state: each agent writes its own row',
    layout: 'bottom',
    mark: ['market', 'social', 'news', 'fundamentals'],
    grid: '1fr 2.1fr',
    cols: [
      [
        { p: '**Each agent writes its own row** and leaves the others as they are. The four analysts go first: each one writes its report.' },
        { p: 'An agent hands back only what it changes; LangGraph puts it into the table.' },
      ],
      [{ table: { className: 'fields', head: ['Field', 'Written by', 'Read by'], rows: [
          ['`company_of_interest`, `trade_date`', 'the caller, at the start', ''],
          ['`market_report`', 'Market Analyst', ''],
          ['`sentiment_report`', 'Social Analyst', ''],
          ['`news_report`', 'News Analyst', ''],
          ['`fundamentals_report`', 'Fundamentals Analyst', ''],
          ['`investment_debate_state`', '', ''],
          ['`investment_plan`', '', ''],
          ['`trader_investment_plan`', '', ''],
          ['`risk_debate_state`', '', ''],
          ['`final_trade_decision`', '', ''],
      ] } }],
    ],
    source: 'The fields of AgentState, agents/utils/agent_states.py, release v0.1.0; who writes and reads each one, from the code of each agent',
  },
  {
    id: 'state-read',
    chapter: 'State',
    title: 'Shared state: later agents read the rows they need',
    layout: 'bottom',
    mark: ['researchers', 'trader', 'risk', 'manager'],
    grid: '1fr 2.1fr',
    cols: [
      [
        { p: '**A later agent reads the rows it needs, by name.** One report is read by five agents, and each reads what the analyst wrote, not a retelling.' },
        { p: 'The gross margin of 46.21% in `fundamentals_report` comes back exact in the turn of the Bull and in that of Risky: [the report](card:ta-report#2), [the Bull](card:ta-report#3), [Risky](card:ta-risk).' },
      ],
      [{ table: { className: 'fields', head: ['Field', 'Written by', 'Read by'], rows: [
          ['`company_of_interest`, `trade_date`', 'the caller, at the start', 'the analysts, the Trader'],
          ['`market_report`', 'Market Analyst', 'Bull, Bear, Risky, Safe, Neutral'],
          ['`sentiment_report`', 'Social Analyst', 'Bull, Bear, Risky, Safe, Neutral'],
          ['`news_report`', 'News Analyst', 'Bull, Bear, Risky, Safe, Neutral'],
          ['`fundamentals_report`', 'Fundamentals Analyst', 'Bull, Bear, Risky, Safe, Neutral'],
          ['`investment_debate_state`', 'Bull, Bear: a turn each', 'each other, Research Manager'],
          ['`investment_plan`', 'Research Manager', 'Trader, Risk Judge'],
          ['`trader_investment_plan`', 'Trader', 'Risky, Safe, Neutral'],
          ['`risk_debate_state`', 'Risky, Safe, Neutral: a turn each', 'each other, Risk Judge'],
          ['`final_trade_decision`', 'Risk Judge', 'the caller: reduced to BUY, SELL or HOLD'],
      ] } }],
    ],
    source: 'The fields of AgentState, agents/utils/agent_states.py, release v0.1.0; who writes and reads each one, from the code of each agent',
  },
  {
    id: 'communication',
    chapter: 'State',
    title: 'Design choice: communication',
    layout: 'bottom',
    grid: '1fr 1fr 1fr',
    cols: [
      [
        { h: 'Choice' },
        { p: 'Agents share information through [structured reports](card:ta-report) kept in a [shared state](term:shared-state). **Free-form dialogue is used only inside debates.**' },
      ],
      [
        { h: 'Reason' },
        { ul: [
          'In a long chat history, earlier details are forgotten or distorted (the "[telephone effect](term:telephone-effect)").',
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
    id: 'memory',
    chapter: 'State',
    title: 'Memory',
    layout: 'bottom',
    mark: ['bull', 'bear', 'researchers', 'trader', 'manager'],
    grid: '1fr 1.5fr',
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


  // ---------- Limitations ----------
  {
    id: 'limitations',
    chapter: 'Limitations',
    title: 'Limitations',
    layout: 'bottom',
    grid: '1fr',
    cols: [
      [{ ul: [
        'The backtest covers three months, with results reported for three stocks.',
        'A Sharpe ratio of 8.21 is far above the usual range. The authors note this themselves.',
        'Each prediction takes 11 LLM calls and more than 20 tool calls, which is why the backtest is short.',
        'The backtest setup is not stated: at what price a decision is executed, how much is traded, and whether [costs](term:transaction-cost) are charged. In the released code the output is one word (BUY, SELL or HOLD), and the tools return the close and the news of the trading day itself.',
        'The baselines are rule-based strategies, not other LLM agents.',
        'There is no [ablation](term:ablation), so the contribution of each role and of the debate is not measured.',
        'The charts and Table 1 differ by a few points: on AAPL the chart ends near +29%, the table gives 26.62%.',
      ] }],
    ],
    source: `${PAPER}, Sections 4–6; code release v0.1.0`,
  },
];

export const CHAPTERS = [...new Set(STOPS.map((s) => s.chapter))];

// A click on a module goes to the stop that explains it.
export const OPEN = {
  schema: {
    market: 'market', social: 'social', news: 'news', fundamentals: 'fundamentals',
    researchers: 'researchers', bull: 'bull', bear: 'debate-loop', discussion: 'debate-loop',
    trader: 'trader', risk: 'risk', aggressive: 'risk-loop', neutral: 'risk-loop', conservative: 'risk-loop',
    manager: 'judge', 'deep-thinking': 'card:ta-models', execution: 'term:execution', overview: 'architecture',
  },
  analyst: {
    market: 'market', social: 'social', news: 'news', fundamentals: 'fundamentals',
    'market-summary': 'market', 'social-summary': 'social', 'news-summary': 'news', 'fundamentals-summary': 'fundamentals',
  },
  researcher: { bull: 'bull', 'bull-summary': 'bull', bear: 'debate-loop', 'bear-summary': 'debate-loop', debate: 'debate-loop' },
  // Figure 4: the Trader opens what it is given, its two boxes what it writes (the card ta-trader)
  trader: { trader: 'card:ta-trader', summary: 'card:ta-trader#2', decision: 'card:ta-trader#2' },
  // Figure 5: each unit opens what it wrote in the paper's example (the card ta-risk)
  risk: { team: 'risk', risky: 'card:ta-risk', safe: 'card:ta-risk#2', neutral: 'card:ta-risk#3', report: 'card:ta-risk#4', manager: 'judge', 'manager-summary': 'card:ta-risk#5' },
};
