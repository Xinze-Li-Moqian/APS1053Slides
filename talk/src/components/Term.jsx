import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { Code } from '../deck/Code.jsx';
import { TERMS } from '../terms/index.js';
import './term.css';

/*
 * Terms: a word that explains itself. Pointing at it opens a small window beside it, with a title and a
 * sentence or two; the words of that window can be terms too, and open windows of their own.
 *
 * Writing a term: add an entry to src/terms/index.js,
 *
 *   drawdown: { title: 'Maximum drawdown', text: 'The largest fall of the portfolio from an earlier peak, ...' },
 *
 * and link to it from any text: [drawdown](term:drawdown). `text` is a string or a list of paragraphs, written
 * like any other text ($TeX$, `code`, [a card](card:sharpe), [another term](term:return)). An entry can also show
 * a piece of source code under its text: `code` (and `lang`, Python unless said), with `source`, a line that says
 * where it is from; its window is wider.
 *
 * Using it: the mouse over the word opens its window, and the window stays while the mouse is on the word, on
 * the window, or on a window opened from it. A click on the word pins the window (for a talk: it stays while the
 * mouse is elsewhere); a second click, a click outside, or Escape lets it go. Any other key closes the windows
 * and does what it always does, so turning the page takes them away.
 *
 * A window is drawn in the stage of the page (site/Stage.jsx), so it is scaled with the slide and stays inside
 * it; with no stage around it, it is drawn in the window of the browser. Terms need no provider. A link to a
 * term that does not exist is shown as plain text (and named in the console while developing).
 *
 * Next to cards (Card.jsx): a card is a set of pages that covers the slide, a term is a sentence beside a word.
 *
 * The same window opens from a part of a picture: <TermSpot>, a box or a path of an SVG drawn over the picture.
 * A picture block with `spots` (Blocks.jsx) is made of them: each node and edge of a graph says what it is.
 */

const WIDTH = 340; // of a window
const WIDE = 640; // of a window that shows code: 80 characters to a line
const EDGE = 12; // kept free at the border of the stage
const GAP = 7; // between the word and its window
const OPEN_AFTER = 140; // ms the mouse rests on a word before its window opens
const CLOSE_AFTER = 220; // ms to cross from a word to its window

// Every window open now. Listened for once, here, so that Escape reaches a pinned window before a card or a
// page does.
const OPENED = new Set(); // { close, pinned(), depth }
const closeAll = () => [...OPENED].forEach((term) => term.close());

if (typeof window !== 'undefined') {
  window.addEventListener(
    'keydown',
    (e) => {
      if (!OPENED.size || ['Shift', 'Meta', 'Control', 'Alt'].includes(e.key)) return;
      if (e.key === 'Escape' && [...OPENED].some((term) => term.pinned())) {
        e.preventDefault();
        e.stopImmediatePropagation(); // Escape closes the pinned windows only, not the card under them
      }
      closeAll();
    },
    true,
  );
  window.addEventListener(
    'pointerdown',
    (e) => {
      if (OPENED.size && !e.target.closest?.('.term, .term-spot, .term-pop')) closeAll();
    },
    true,
  );
}

const Depth = createContext(0); // how many windows this word is inside

/**
 * The window of one entry ({ title, text }) and what opens it. Gives `bind`, to spread on the element that opens
 * the window (a word, a shape), `open` and `pinned`, and `window`, to draw next to that element. With `byPointer`
 * the window opens where the mouse is and not under the whole element: for a long shape, such as an edge.
 */
function useWindow(entry, Rich, byPointer = false) {
  const depth = useContext(Depth);
  const [open, setOpen] = useState(false);
  const [pinned, setPinned] = useState(false);
  const [place, setPlace] = useState(null); // { left, top } once the window has been measured
  const from = useRef(null);
  const pop = useRef(null);
  const timer = useRef(null);
  const pointer = useRef(null);
  const isPinned = useRef(false);
  isPinned.current = pinned;

  const close = useCallback(() => {
    clearTimeout(timer.current);
    setOpen(false);
    setPinned(false);
  }, []);

  useEffect(() => () => clearTimeout(timer.current), []);

  useEffect(() => {
    if (!open) return undefined;
    const me = { close, pinned: () => isPinned.current, depth };
    OPENED.add(me);
    return () => OPENED.delete(me);
  }, [open, close, depth]);

  // Where the window goes: under the word, or over it when there is no room under; never out of the stage.
  useLayoutEffect(() => {
    if (!open) {
      setPlace(null);
      return;
    }
    const stage = from.current.closest('.stage');
    const frame = stage ? stage.getBoundingClientRect() : { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight };
    const k = stage ? frame.width / stage.offsetWidth : 1; // the scale of the stage
    const at = byPointer && pointer.current;
    const all = at ? { top: at.y - 6, bottom: at.y + 6 } : from.current.getBoundingClientRect();
    const first = at ? { left: at.x } : (from.current.getClientRects()[0] ?? all); // a word broken over two lines: its first piece
    const w = pop.current.offsetWidth;
    const h = pop.current.offsetHeight;
    const left = Math.max(EDGE, Math.min((first.left - frame.left) / k, frame.width / k - EDGE - w));
    const under = (all.bottom - frame.top) / k + GAP;
    const over = (all.top - frame.top) / k - GAP - h;
    const top = under + h <= frame.height / k - EDGE || over < EDGE ? under : over;
    setPlace({ left, top: Math.max(EDGE, Math.min(top, frame.height / k - EDGE - h)) }); // a tall window: over the word if it must
  }, [open, byPointer]);

  const enter = (e) => {
    clearTimeout(timer.current);
    if (!open) {
      pointer.current = { x: e.clientX, y: e.clientY };
      timer.current = setTimeout(() => setOpen(true), OPEN_AFTER);
    }
  };
  const leave = () => {
    clearTimeout(timer.current);
    if (!pinned) timer.current = setTimeout(() => setOpen(false), CLOSE_AFTER);
  };
  const stay = () => clearTimeout(timer.current);
  const pin = (e) => {
    e.stopPropagation();
    clearTimeout(timer.current);
    if (!open) pointer.current = { x: e.clientX, y: e.clientY };
    // one pinned window at a time, except the windows this word is inside
    if (!pinned) [...OPENED].forEach((other) => other.close !== close && other.depth >= depth && other.close());
    setPinned(!pinned);
    setOpen(!pinned);
  };

  const stage = open ? from.current?.closest('.stage') : null;
  const win =
    entry && open
      ? createPortal(
          <Depth.Provider value={depth + 1}>
            <div
              ref={pop}
              className={`term-pop${pinned ? ' pinned' : ''}${place ? ' placed' : ''}`}
              role="tooltip"
              style={{ position: stage ? 'absolute' : 'fixed', width: entry.code ? WIDE : WIDTH, zIndex: 40 + depth, ...place }}
              onMouseEnter={stay}
              onMouseLeave={leave}
              onClick={(e) => {
                e.stopPropagation(); // a click in the window is not a click on what the word sits in
                if (e.target.closest('.card-link')) closeAll(); // a card opens: the windows make room
              }}
            >
              <b className="term-title">{entry.title}</b>
              {[].concat(entry.text).map((text, i) => (
                <p key={i}>
                  <Rich text={text} />
                </p>
              ))}
              {entry.code && (
                <pre>
                  <Code className={`language-${entry.lang ?? 'python'}`}>{entry.code}</Code>
                </pre>
              )}
              {entry.source && <span className="term-source">{entry.source}</span>}
            </div>
          </Depth.Provider>,
          stage ?? document.body,
        )
      : null;

  return { bind: { ref: from, onMouseEnter: enter, onMouseLeave: leave, onClick: pin }, open, pinned, window: win };
}

const state = (name, { open, pinned }) => `${name}${open ? ' open' : ''}${pinned ? ' pinned' : ''}`;

/**
 * Words that open a term: <TermLink term="drawdown" Rich={Rich}>drawdown</TermLink>. In the text of a block,
 * [drawdown](term:drawdown) does the same. `Rich` is what draws the text of the window (Blocks.jsx gives its own).
 */
export function TermLink({ term, children, Rich }) {
  const entry = TERMS[term];
  const win = useWindow(entry, Rich);
  if (!entry) {
    if (import.meta.env.DEV) console.warn(`A link to the term "${term}", which does not exist (src/terms/index.js).`);
    return children;
  }
  return (
    <>
      <span className={state('term', win)} {...win.bind}>
        {children}
      </span>
      {win.window}
    </>
  );
}

/**
 * A part of a picture that opens a window: a shape of an SVG, either `box` ([x, y, width, height]) or `path` (the d
 * of a line, caught a few pixels to each side). `entry` is { title, text }, written like a term.
 */
export function TermSpot({ entry, box, path, rx = 7, Rich }) {
  const win = useWindow(entry, Rich, Boolean(path));
  return (
    <>
      {path ? (
        <path className={state('term-spot line', win)} d={path} {...win.bind} />
      ) : (
        <rect className={state('term-spot', win)} x={box[0]} y={box[1]} width={box[2]} height={box[3]} rx={rx} {...win.bind} />
      )}
      {win.window}
    </>
  );
}

// In development: name the links between terms that lead nowhere.
if (import.meta.env?.DEV) {
  for (const [id, entry] of Object.entries(TERMS)) {
    if (!entry.title || !entry.text) console.warn(`Term "${id}": no title or no text.`);
    for (const m of [].concat(entry.text ?? []).join(' ').matchAll(/\(term:([\w-]+)\)/g)) {
      if (!TERMS[m[1]]) console.warn(`Term "${id}" links to the term "${m[1]}", which does not exist.`);
    }
  }
}
