// Card: the LangGraph graph that TradingAgents builds, drawn from the code (scripts/langgraph.py), with one page
// for each of its loops (linked from Part 1, from the LangGraph logo on the Source code stop).

import all from '../figures/dark/tradingagents-graph-all.svg';
import analysts from '../figures/dark/tradingagents-graph-analysts.svg';
import debate from '../figures/dark/tradingagents-graph-debate.svg';
import risk from '../figures/dark/tradingagents-graph-risk.svg';

const lines = (...l) => l.join('\n');
const RATIO = '1250 / 548';
const CODE = 'TradingAgents release v0.1.0: graph/setup.py and graph/conditional_logic.py; drawn from the code, not a figure of the paper';

export default {
  kicker: 'LangGraph',
  title: 'The graph in the code',
  slides: [
    {
      title: 'Nodes and edges',
      blocks: [
        { fig: all, ratio: RATIO, alt: 'The TradingAgents graph: four analysts in a row, each with a tool node and a message-clearing node; a Bull and Bear debate into the Research Manager; the Trader; three risk analysts in turn into the Risk Judge; END' },
        { p: '20 nodes between START and END: 12 agents, 4 tool nodes, and 4 nodes that clear the message history. Every edge is in `setup.py`; at a dashed one a function decides: the tool loops, the debate, the risk discussion.' },
      ],
      source: CODE,
    },
    {
      title: 'Analysts: the tool loop',
      cols: [
        [{ fig: analysts, ratio: RATIO, alt: 'The four analysts lit: each one goes to its tool node and back while it calls tools, then to its message-clearing node' }],
        [
          { code: lines(
            'def should_continue_market(state):',
            '    if state["messages"][-1].tool_calls:',
            '        return "tools_market"',
            '    return "Msg Clear Market"',
          ) },
          { ul: [
            'An analyst goes to its tools and back as long as it asks for tools.',
            '`Msg Clear` then deletes the messages: the next analyst starts clean, and only the report stays in the state.',
            'In v0.1.0 the four run one after another.',
          ] },
        ],
      ],
      grid: '1.55fr 1fr',
      source: CODE,
    },
    {
      title: 'Researchers: a debate as a loop',
      cols: [
        [{ fig: debate, ratio: RATIO, alt: 'Bull and Bear Researcher lit: they hand the turn to each other until the count is reached, then the Research Manager' }],
        [
          { code: lines(
            'def should_continue_debate(state):',
            '    if state["investment_debate_state"]["count"] \\',
            '            >= 2 * self.max_debate_rounds:',
            '        return "Research Manager"',
            '    if current_response.startswith("Bull"):',
            '        return "Bear Researcher"',
            '    return "Bull Researcher"',
          ) },
          { ul: [
            'The loop is two conditional edges that point at each other.',
            'With the default `max_debate_rounds = 1`, Bull speaks once and Bear once.',
          ] },
        ],
      ],
      grid: '1.55fr 1fr',
      source: `${CODE}; simplified`,
    },
    {
      title: 'Risk: three in turn',
      cols: [
        [{ fig: risk, ratio: RATIO, alt: 'Trader, the three risk analysts and the Risk Judge lit: Risky, Safe and Neutral speak in turn until the count is reached, then the Risk Judge, then END' }],
        [
          { code: lines(
            'def should_continue_risk_analysis(state):',
            '    if state["risk_debate_state"]["count"] \\',
            '            >= 3 * self.max_risk_discuss_rounds:',
            '        return "Risk Judge"',
            '    # Risky -> Safe -> Neutral -> Risky ...',
          ) },
          { ul: [
            'The same pattern with three speakers: each conditional edge names the next one, or the judge.',
            'By default each of the three speaks once.',
            'The Risk Judge, like the Research Manager, uses the deep-thinking model.',
          ] },
        ],
      ],
      grid: '1.55fr 1fr',
      source: `${CODE}; simplified`,
    },
  ],
};
