import * as content from '../part3/content.js';
import { FigureWalk } from './FigureWalk.jsx';

/** Part 3 of Talk 1: FinanceHarness. */
export function Part3(props) {
  return <FigureWalk {...props} content={content} route="#/talk1/part3" title="Part 3 · FinanceHarness" />;
}
