import * as content from '../part1/content.js';
import { FigureWalk } from './FigureWalk.jsx';

/** Part 1 of Talk 1: TradingAgents. */
export function Part1(props) {
  return <FigureWalk {...props} content={content} route="#/talk1/part1" title="Part 1 · TradingAgents" />;
}
