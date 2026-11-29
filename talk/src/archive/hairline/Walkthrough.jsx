import { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { createScene } from '../part1/figure.js';
import { Code } from '../deck/Code.jsx';
import { HEIGHT, Stage, WIDTH } from '../site/Stage.jsx';
import pythonLogo from '../figures/python-logo.svg';
import langgraphLogo from '../figures/langgraph-logo.svg';

// A walkthrough as one page: a drawing of a graph stays on the page, and the text, figures and
// code of every stop are shown beside the roles they are about. Part 1 and Part 2 of Talk 1 are
// two walkthroughs; `content` is what one of them says (see part1/content.js).

const BAR = 52; // px taken by the bar along the top

/** Text with `code` between backticks. */
function Rich({ text }) {
  return text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));
}

function Block({ block, onZoom }) {
  if (block.h) return <h4>{block.h}</h4>;
  if (block.p) {
    return (
      <p>
        <Rich text={block.p} />
      </p>
    );
  }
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
  if (block.code) {
    return (
      <pre>
        <Code className={`language-${block.lang ?? 'python'}`}>{block.code}</Code>
      </pre>
    );
  }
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
  if (block.flag) return <p className="p1-flag">{block.flag}</p>;
  if (block.table) {
    const { head, rows, numeric } = block.table;
    return (
      <table className={numeric ? 'numeric' : undefined}>
        <thead>
          <tr>
            {head.map((cell, i) => (
              <th key={i}>{cell}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row[0]}>
              {row.map((cell, i) => (
                <td key={i}>{cell}</td>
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
        <img className="p1-logo" src={langgraphLogo} alt="LangGraph" />. We read release v0.1.0 (June 2025).
      </p>
    );
  }
  return null;
}

/**
 * `content` is { NODES, EDGES, BASES, STOPS, CHAPTERS, STOP_OF_NODE }; `route` the address of the page
 * (its stops are `route/1`, `route/2`, ...) and `title` what the bar says. `start` is the stop to open
 * at (0-based). `onLeave(direction)` is called when the arrow keys step past the first (-1) or the last (+1) stop.
 */
export function Walkthrough({ content, route, title, label, start = 0, onLeave }) {
  const { BASES, CHAPTERS, EDGES, NODES, STOPS, STOP_OF_NODE, TONES = {} } = content;
  const LAST = STOPS.length - 1;
  const INDEX_OF = Object.fromEntries(STOPS.map((s, i) => [s.id, i]));
  const FIRST_OF = Object.fromEntries(CHAPTERS.map((c) => [c, STOPS.findIndex((s) => s.chapter === c)]));
  const [index, setIndex] = useState(() => Math.min(Math.max(start, 0), LAST));
  const [zoomed, setZoomed] = useState(null);
  const drawingRef = useRef(null);
  const panelRef = useRef(null);
  const labelRefs = useRef({});
  const captionRefs = useRef({});
  const passRefs = useRef([]);
  const sceneRef = useRef(null);
  const previous = useRef(null);
  const stop = STOPS[index];

  const go = useCallback((n) => setIndex(Math.min(Math.max(n, 0), LAST)), [LAST]);

  // The drawing is made once; a click on a role goes to the stop that explains it.
  useLayoutEffect(() => {
    const scene = createScene(drawingRef.current, labelRefs.current, passRefs.current, {
      width: WIDTH,
      height: HEIGHT,
      graph: { nodes: NODES, edges: EDGES, bases: BASES, tones: TONES },
      onPick: (id) => setIndex(INDEX_OF[STOP_OF_NODE[id]]),
      label,
      captionEls: captionRefs.current,
    });
    sceneRef.current = scene;
    return () => scene.dispose();
  }, []);

  // Each stop: the drawing takes the part of the page the panel leaves free.
  useLayoutEffect(() => {
    const panel = panelRef.current;
    const free =
      stop.layout === 'bottom'
        ? { x0: 24, y0: BAR + 6, x1: WIDTH - 24, y1: panel.offsetTop - 12 }
        : { x0: panel.offsetLeft + panel.offsetWidth + 16, y0: BAR + 6, x1: WIDTH - 16, y1: HEIGHT - 16 };
    const from = previous.current;
    sceneRef.current.goTo(stop, { free, pass: from !== null && index === from + 1, jump: from === null });
    previous.current = index;
    window.history.replaceState(null, '', `${route}/${index + 1}`);
  }, [index, stop]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      if (zoomed) {
        if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
          e.preventDefault();
          setZoomed(null);
        }
        return;
      }
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
        case 'Enter':
          e.preventDefault();
          if (index === LAST) onLeave?.(1);
          else go(index + 1);
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault();
          if (index === 0) onLeave?.(-1);
          else go(index - 1);
          break;
        case 'Home':
          go(0);
          break;
        case 'End':
          go(LAST);
          break;
        case 'f':
          if (document.fullscreenElement) document.exitFullscreen();
          else document.documentElement.requestFullscreen?.();
          break;
        default:
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [index, zoomed, go, onLeave]);

  // Blur after a click so that the arrow keys keep working.
  const press = (action) => (e) => {
    e.currentTarget.blur();
    action();
  };

  const activeIds = new Set(stop.active ?? []);
  const paintOf = (n) => (stop.tint === 'tones' ? TONES[n.tone] : stop.tint);
  const columns = stop.layout === 'bottom' ? stop.cols : [stop.blocks];

  return (
    <Stage className="part1">
      <div ref={drawingRef} className="p1-drawing" data-hairline="" data-hairline-theme="dark" />
      <div className="p1-labels">
        {NODES.map((n) => (
          <div
            key={n.id}
            ref={(el) => {
              labelRefs.current[n.id] = el;
            }}
            className={activeIds.has(n.id) ? 'p1-label active' : 'p1-label'}
            style={activeIds.has(n.id) && paintOf(n) ? { color: paintOf(n) } : undefined}
          >
            {n.label}
          </div>
        ))}
        {BASES.filter((b) => b.label).map((b) => (
          <div
            key={b.id}
            ref={(el) => {
              labelRefs.current[`base:${b.id}`] = el;
            }}
            className="p1-label base"
          >
            {b.label}
          </div>
        ))}
        {EDGES.filter((e) => e.caption).map((e) => (
          <div
            key={`${e.from}>${e.to}`}
            ref={(el) => {
              captionRefs.current[`${e.from}>${e.to}`] = el;
            }}
            className="p1-cap"
            data-side={e.side}
          >
            {e.caption}
          </div>
        ))}
        {[0, 1, 2, 3].map((i) => (
          <div
            key={i}
            ref={(el) => {
              passRefs.current[i] = el;
            }}
            className="p1-pass"
          />
        ))}
      </div>

      <div className="p1-bar">
        <a href="#/talk1">← Talk 1</a>
        <b>{title}</b>
        <nav>
          {CHAPTERS.map((chapter) => (
            <button
              key={chapter}
              className={chapter === stop.chapter ? 'on' : undefined}
              onClick={press(() => go(FIRST_OF[chapter]))}
            >
              {chapter}
            </button>
          ))}
        </nav>
        <div className="p1-steps">
          <button disabled={index === 0} onClick={press(() => go(index - 1))} aria-label="Back">
            ‹
          </button>
          <span>
            {index + 1} / {STOPS.length}
          </span>
          <button disabled={index === LAST} onClick={press(() => go(index + 1))} aria-label="Next">
            ›
          </button>
        </div>
      </div>

      <div ref={panelRef} className={`p1-panel ${stop.layout}`}>
        <div className="p1-head">
          <b>{stop.title}</b>
        </div>
        <div className="p1-body" style={stop.layout === 'bottom' ? { gridTemplateColumns: stop.grid } : undefined}>
          {columns.map((blocks, c) => (
            <div key={c} className="p1-col">
              {blocks.map((block, i) => (
                <Block key={i} block={block} onZoom={setZoomed} />
              ))}
            </div>
          ))}
        </div>
        <div className="p1-source">{stop.source}</div>
      </div>

      {zoomed && (
        <div className="p1-zoom" onClick={() => setZoomed(null)}>
          <img src={zoomed.fig} alt={zoomed.alt} />
        </div>
      )}
    </Stage>
  );
}
