import * as content from '../part2/content.js';
import { FigureWalk } from './FigureWalk.jsx';

/** Part 2 of Talk 1: Trading-R1. */
export function Part2(props) {
  return <FigureWalk {...props} content={content} route="#/talk1/part2" title="Part 2 · Trading-R1" />;
}
