import { useLayoutEffect, useRef, useState } from 'react';
import katex from 'katex';
import { Code } from '../deck/Code.jsx';
import { CardLink } from './CardLink.jsx';
import { TermLink, TermSpot } from './Term.jsx';
import pythonLogo from '../figures/python-logo.svg';
import langgraphLogo from '../figures/langgraph-logo.svg';

// What a panel or a card says, as a list of blocks:
//   { h } a small heading      { p } a paragraph       { ul } a list        { flag } our remark, in red
//   { math } TeX               { code, lang }          { fig, ratio, alt } a picture (a click enlarges it)
//   in a { code } of lang 'text' (a report, a turn of a debate), ++words++ are lit as a fact taken from a report
//     and ==words== as what the writer says of another agent, or concludes: the places the notes beside it point at
//   { fig, ..., spots: { view: [w, h], items: [{ box | path, title, text }] } } a picture whose parts explain
//     themselves: each item is a spot over the picture, in the coordinates of `view`, that opens a small window
//   { table: { head, rows, numeric, className } }                 { tech } the sentence with the Python and LangGraph logos
// In text (and table cells), arXiv numbers and the names of cited papers link to arXiv; `backticks` mark code,
// $dollars$ inline TeX, and [words](card:id) is a link that opens a card (components/Card.jsx), [words](card:id#3)
// one at its third page; **words** are the point of a sentence, set bold and bright; [words](term:id) is a term, which explains itself in a small window when pointed at
// (components/Term.jsx).
export const BLOCKS = ['h', 'p', 'flag', 'math', 'ul', 'code', 'fig', 'table', 'tech'];

/** A formula in TeX, typeset. */
export function Formula({ tex, className = 'fw-math' }) {
  return <div className={className} dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { displayMode: true, throwOnError: false }) }} />;
}

/** TeX inside a line of text. */
function InlineMath({ tex }) {
  return <span dangerouslySetInnerHTML={{ __html: katex.renderToString(tex, { throwOnError: false }) }} />;
}

// Papers cited in the text, linked to their arXiv page: an arXiv number anywhere, and these names as they
// appear in the sources.
const ARXIV = /arXiv:(\d{4}\.\d{4,5})/;
const CITED = {
  'TradingAgents (2024)': '2412.20138',
  'Trading-R1 (2025)': '2509.11420',
  'FinanceHarness (2026)': '2607.27853',
  'From Hypotheses to Factors (2026)': '2604.26747',
  'FutureX (2025)': '2508.11987',
  'DeepSeekMath (2024)': '2402.03300',
  'LoRA (2021)': '2106.09685',
  'Schulman et al. (2017)': '1707.06347',
  'Schulman et al. (2016)': '1506.02438',
  'Ouyang et al. (2022)': '2203.02155',
};
const escape = (t) => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const CITE = new RegExp(`(${['arXiv:\\d{4}\\.\\d{4,5}', ...Object.keys(CITED).map(escape)].join('|')})`); // one group only, for split

function Cite({ text }) {
  const id = text.match(ARXIV)?.[1] ?? CITED[text];
  return (
    <a className="cite" href={`https://arxiv.org/abs/${id}`} target="_blank" rel="noreferrer" onClick={(e) => e.currentTarget.blur()}>
      {text}
    </a>
  );
}

/** Plain text with its citations linked. */
const cite = (text, key) =>
  text.split(CITE).map((bit, i) => {
    if (!bit) return null;
    return i % 2 ? <Cite key={`${key}-c${i}`} text={bit} /> : bit;
  });

const LINK = /\[([^\]]+)\]\((card|term):([\w-]+)(?:#(\d+))?\)/g;

/** Text with `code` between backticks, [links](card:id) to cards and [terms](term:id). */
export function Rich({ text }) {
  // **the point of the sentence**, which can hold code, TeX and links of its own
  if (text.includes('**')) {
    return text.split(/(\*\*[^*]+\*\*)/).map((bit, i) =>
      i % 2 ? (
        <strong key={i} className="point">
          <Rich text={bit.slice(2, -2)} />
        </strong>
      ) : (
        <Rich key={i} text={bit} />
      ),
    );
  }
  // `code` and $inline TeX$
  const code = (part, key) =>
    part.split(/(`[^`]+`|\$[^$]+\$)/).map((bit, i) => {
      if (bit.startsWith('`') && bit.endsWith('`') && bit.length > 1) return <code key={`${key}-${i}`}>{bit.slice(1, -1)}</code>;
      if (bit.startsWith('$') && bit.endsWith('$') && bit.length > 1) return <InlineMath key={`${key}-${i}`} tex={bit.slice(1, -1)} />;
      return cite(bit, `${key}-${i}`);
    });
  const out = [];
  let last = 0;
  for (const m of text.matchAll(LINK)) {
    out.push(...code(text.slice(last, m.index), `t${last}`));
    out.push(
      m[2] === 'term' ? (
        <TermLink key={`l${m.index}`} term={m[3]} Rich={Rich}>
          {m[1]}
        </TermLink>
      ) : (
        <CardLink key={`l${m.index}`} card={m[3]} page={m[4] ? m[4] - 1 : 0}>
          {m[1]}
        </CardLink>
      ),
    );
    last = m.index + m[0].length;
  }
  out.push(...code(text.slice(last), `t${last}`));
  return out;
}

/** A picture with spots over it: each one opens a small window that says what that part is (Term.jsx). */
function Spots({ block, onZoom }) {
  const img = useRef(null);
  const [box, setBox] = useState(null); // where the picture is, so that the spots lie exactly over it
  useLayoutEffect(() => {
    const fit = () => {
      const { offsetLeft: left, offsetTop: top, offsetWidth: width, offsetHeight: height } = img.current;
      setBox({ left, top, width, height });
    };
    fit();
    const watch = new ResizeObserver(fit);
    watch.observe(img.current);
    return () => watch.disconnect();
  }, []);
  const { view, items } = block.spots;
  return (
    <div className="fig-spots">
      <img ref={img} className="p1-figure" src={block.fig} alt={block.alt} style={{ aspectRatio: block.ratio }} title="Click a node or an edge; elsewhere to enlarge" onClick={() => onZoom(block)} />
      {box && (
        <svg viewBox={`0 0 ${view[0]} ${view[1]}`} style={box}>
          {items.map((item, i) => (
            <TermSpot key={i} entry={item} box={item.box} path={item.path} Rich={Rich} />
          ))}
        </svg>
      )}
    </div>
  );
}

/** Text of a report or a debate, with its lit places: ++a fact++ and ==a stance== (see the top of this file). */
function marked(text) {
  return text.split(/(\+\+[\s\S]+?\+\+|==[\s\S]+?==)/).map((bit, i) => {
    if (i % 2 === 0) return bit;
    return (
      <mark key={i} className={bit.startsWith('+') ? 'lit-fact' : 'lit-say'}>
        {bit.slice(2, -2)}
      </mark>
    );
  });
}

export function Block({ block, onZoom }) {
  if (block.h) return <h4>{block.h}</h4>;
  if (block.p) {
    return (
      <p>
        <Rich text={block.p} />
      </p>
    );
  }
  if (block.flag) return <p className="p1-flag">{block.flag}</p>;
  if (block.math) return <Formula tex={block.math} />;
  if (block.ul) {
    return (
      <ul>
        {block.ul.map((item) => (
          <li key={item}>
            <Rich text={item} />
          </li>
        ))}
      </ul>
    );
  }
  if (block.code && block.lang === 'text') {
    return (
      <pre>
        <code className="language-text">{marked(block.code)}</code>
      </pre>
    );
  }
  if (block.code) {
    return (
      <pre>
        <Code className={`language-${block.lang ?? 'python'}`}>{block.code}</Code>
      </pre>
    );
  }
  if (block.fig && block.spots) return <Spots block={block} onZoom={onZoom} />;
  if (block.fig) {
    return (
      <img
        className="p1-figure"
        src={block.fig}
        alt={block.alt}
        style={{ aspectRatio: block.ratio }}
        title="Click to enlarge"
        onClick={() => onZoom(block)}
      />
    );
  }
  if (block.table) {
    const { head, rows, numeric, className } = block.table;
    return (
      <table className={[numeric && 'numeric', className].filter(Boolean).join(' ') || undefined}>
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i}>
                <Rich text={cell} />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>
                  <Rich text={cell} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    );
  }
  if (block.tech) {
    return (
      <p>
        The code is in <img className="p1-logo python" src={pythonLogo} alt="Python" /> and uses{' '}
        <CardLink card="ta-graph">
          <img className="p1-logo" src={langgraphLogo} alt="LangGraph" />
        </CardLink>
        . We read release v0.1.0 (June 2025).
      </p>
    );
  }
  if (import.meta.env.DEV) console.warn('A block of no known kind:', block);
  return null;
}

