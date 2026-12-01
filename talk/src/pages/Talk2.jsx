import * as content from '../talk2/content.js';
import { FigureWalk } from './FigureWalk.jsx';

/** Talk 2: From Hypotheses to Factors, one paper, one walk. */
export function Talk2(props) {
  return (
    <FigureWalk
      {...props}
      content={content}
      route="#/talk2"
      title="Presentation 2 · From Hypotheses to Factors"
      back={{ href: '#/', label: '← Presentations' }}
    />
  );
}
