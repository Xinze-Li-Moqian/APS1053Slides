// The library of terms: one entry per term, a title and a sentence or two (text: a string, or a list of
// paragraphs). Any text on any page or card links to one with [words](term:name): pointing at the words opens
// the entry in a small window beside them (components/Term.jsx). The text of an entry is written like any other
// text ($TeX$, `code`, links to cards), and can link to other terms, which open in a window of their own.

export const TERMS = {
  // ---------- returns and risk ----------
  return: {
    title: 'Return',
    text: 'The relative change in value over a period, $r_t = V_t / V_{t-1} - 1$, of a price or of a whole portfolio. The return of a backtest (its cumulative return) is the change from its first day to its last.',
  },
  volatility: {
    title: 'Volatility',
    text: 'The standard deviation of the [returns](term:return): how much the result moves from one day to the next. It is the usual measure of risk.',
  },
  'risk-free-rate': {
    title: 'Risk-free rate',
    text: 'What money earns with no risk taken; in practice, the yield of US Treasury bills. A strategy is judged by what it earns beyond that.',
  },
  sharpe: {
    title: 'Sharpe ratio',
    text: 'The [return](term:return) earned beyond the [risk-free rate](term:risk-free-rate), divided by the [volatility](term:volatility): return per unit of risk. In full: [the card](card:sharpe).',
  },
  drawdown: {
    title: 'Maximum drawdown',
    text: 'The largest fall of the portfolio from an earlier peak, as a share of that peak: the loss of someone who entered at the worst moment and left at the worst moment. Smaller is better.',
  },
  'hit-rate': {
    title: 'Hit rate',
    text: 'The share of decisions whose direction was right: a buy before a rise, a sell before a fall. It ignores how large each gain or loss was.',
  },

  // ---------- positions ----------
  position: {
    title: 'Position',
    text: 'How much of an asset is held, with a sign: [long](term:long-short) if positive, [short](term:long-short) if negative, nothing if zero. The gain of a day is the position times the [return](term:return) of the asset.',
  },
  'long-short': {
    title: 'Long and short',
    text: [
      'Long: own the stock, and gain when it rises.',
      'Short: sell stock that was borrowed and buy it back later, and gain when it falls. A short [position](term:position) can lose without limit, and the loan has a fee.',
    ],
  },
  'long-bias': {
    title: 'Long bias',
    text: 'A tendency to say buy. In a rising market it earns money with no skill, as [buy and hold](term:buy-and-hold) does.',
  },

  'stop-loss': {
    title: 'Stop-loss order',
    text: 'An order given in advance to sell if the price falls to a set level. It caps the loss of a [position](term:position), at the cost of selling into a dip that may pass.',
  },
  hedge: {
    title: 'Hedge',
    text: 'A second [position](term:position) taken to lose less if the first goes wrong: for example an option that gains when the stock falls. It costs part of the profit.',
  },
  'dollar-cost-averaging': {
    title: 'Dollar-cost averaging',
    text: 'Buying a fixed amount at regular intervals instead of all at once, so that the average price paid does not depend on a single day.',
  },

  // ---------- backtests ----------
  backtest: {
    title: 'Backtest',
    text: 'A strategy run on past data as if it were trading then. On each day it may use only what was known that day; otherwise the result has a [look-ahead bias](term:look-ahead-bias).',
  },
  'look-ahead-bias': {
    title: 'Look-ahead bias',
    text: 'A [backtest](term:backtest) that uses information from after the moment of the decision: the price of the next day, a report not yet published, a model trained on later data. Its results are better than they could have been.',
  },
  'buy-and-hold': {
    title: 'Buy and hold',
    text: 'Buy on the first day, sell on the last, do nothing in between. Its [return](term:return) is that of the stock itself, so it shows how much of a result is simply the market.',
  },
  'transaction-cost': {
    title: 'Transaction costs',
    text: 'What a trade costs beyond the price: commissions, the gap between the buying and the selling price (the spread), and the price moving against a large order (slippage). A strategy that trades often can lose its whole profit to them.',
  },
  ablation: {
    title: 'Ablation',
    text: 'An experiment that removes one part of a system and measures what is lost: it shows what that part contributes.',
  },

  // ---------- a company's accounts (the fundamentals report) ----------
  'gross-margin': {
    title: 'Gross margin',
    text: 'What is left of each dollar of sales after the direct cost of making the goods: (revenue − cost of goods sold) / revenue.',
  },
  'net-margin': {
    title: 'Net profit margin',
    text: 'What is left of each dollar of sales after every cost, interest and tax: net income / revenue.',
  },
  roe: {
    title: 'ROE: return on equity',
    text: 'Net income divided by the shareholders\' equity (assets minus liabilities): the profit earned on the owners\' money. A company that buys back its own shares shrinks its equity, and the ratio can pass 100%.',
  },
  'current-ratio': {
    title: 'Current ratio',
    text: 'What the company can turn into cash within a year, divided by what it must pay within a year. Below 1, the short-term bills are larger than the short-term assets.',
  },
  'debt-to-equity': {
    title: 'Debt to equity',
    text: 'Total debt divided by the shareholders\' equity: how much of the company is financed by lenders. The higher, the more a bad year or a rise in interest rates hurts.',
  },
  'pe-ratio': {
    title: 'P/E: price to earnings',
    text: 'The share price divided by the earnings per share of one year: how many years of today\'s profit the price pays for. A high ratio means the market expects growth, or that the stock is expensive.',
  },
  'insider-transactions': {
    title: 'Insider transactions',
    text: 'Purchases and sales of the company\'s own shares by its executives and directors, which they must report. Sales can have many reasons; purchases are read as confidence.',
  },
  mspr: {
    title: 'MSPR: monthly share purchase ratio',
    text: 'A summary of a month of [insider transactions](term:insider-transactions), from −100 (insiders only sold) to 100 (they only bought). It comes from the data provider Finnhub.',
  },

  // ---------- agents ----------
  execution: {
    title: 'Execution',
    text: [
      'Not a part of the released code. The graph ends at the Risk Judge; one more call of a model reduces its text to one word, BUY, SELL or HOLD, and that word is handed back to the program that asked.',
      'No agent has a tool to place an order: the code holds no broker, no position and no price. In the backtest of the paper a program outside the system turned the word into a trade. It is not published.',
    ],
    code: '# the example that comes with the code\n_, decision = ta.propagate("NVDA", "2024-05-10")\nprint(decision)',
    source: 'TradingAgents release v0.1.0: main.py',
  },
  'agent-state': {
    title: 'AgentState',
    text: 'The table as the code writes it: a class with one field for each row. It extends the `MessagesState` of LangGraph, which adds one more field, `messages`: the working messages of the agent that is running, deleted when it is done.',
    code: [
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
    ].join('\n'),
    source: 'Simplified from agents/utils/agent_states.py, TradingAgents release v0.1.0',
  },
  'knowledge-cutoff': {
    title: 'Knowledge cutoff',
    text: 'The date where the training data of a model ends. The model can have read anything published before it, and nothing published after, unless a tool brings it in.',
  },
  'shared-state': {
    title: 'Shared state',
    text: 'One dictionary with fixed fields that LangGraph passes through the graph. Every agent reads from it and returns the fields it changes; nothing else is passed from one agent to the next.',
  },
  'telephone-effect': {
    title: 'Telephone effect',
    text: 'After the children\'s game: a message passed along a chain of speakers arrives changed. Between agents, each retelling in a long chat can drop or distort a detail of the first message.',
  },

  // ---------- rules on prices (the baselines of TradingAgents) ----------
  'technical-rule': {
    title: 'Rule on prices',
    text: 'A [technical indicator](term:technical-indicator) with a threshold: buy when it crosses one way, sell when it crosses back. It reads no news and no financial statement.',
  },
  'technical-indicator': {
    title: 'Technical indicator',
    text: 'A number computed from past prices and volumes only, such as a [moving average](term:sma), [MACD](term:macd) or [RSI](term:rsi). It summarizes trend, momentum or volatility.',
  },
  sma: {
    title: 'SMA: simple moving average',
    text: 'The mean of the last $n$ closing prices. As a rule: buy when a short average rises above a long one, sell when it falls below. It follows trends.',
  },
  macd: {
    title: 'MACD: moving average convergence divergence',
    text: 'The difference between a fast and a slow exponential [moving average](term:sma) of the price (usually 12 and 26 days), compared with its own 9-day average, the signal line. As a rule: buy when it crosses above the signal line, sell when it crosses below.',
  },
  rsi: {
    title: 'RSI: relative strength index',
    text: 'A number from 0 to 100 that compares recent gains with recent losses, usually over 14 days. Above 70 the stock is called overbought, below 30 oversold.',
  },
  'kdj-rsi': {
    title: 'KDJ + RSI',
    text: 'A rule on two momentum indicators: KDJ, a stochastic oscillator (where the close lies in the recent range from low to high), and [RSI](term:rsi). It buys when the stock looks oversold and sells when it looks overbought.',
  },
  zmr: {
    title: 'ZMR: zero mean reversion',
    text: 'A mean-reversion rule: it trades on deviations of the price from a reference line at zero, betting that the price comes back to it. The paper says no more about it.',
  },
};
