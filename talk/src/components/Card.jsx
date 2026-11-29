import { useCallback, useEffect, useMemo, useState } from 'react';
import { Block, Rich } from './Blocks.jsx';
import { CardContext, useCard } from './cardContext.js';
import { CardLink } from './CardLink.jsx';
import './card.css';

export { CardLink, useCard };

/*
 * Cards: asides that open over a page from a link in its text.
 *
 * A card covers most of the page, which blurs behind it, and has pages of its own. While it is open it takes
 * the keys: Right / Down / Space / Enter turn to the next page, Left / Up / Backspace to the one before, and
 * either one past the end closes it; Escape closes it, and so does a click outside it.
 *
 * Use:
 *
 *   const CARDS = {
 *     futurex: {
 *       kicker: 'Aside',                              // optional, over the title
 *       title: 'FutureX: testing on the future itself',
 *       slides: [
 *         { title: 'A live benchmark', blocks: [{ p: '...' }, { ul: ['...'] }], source: '...' },
 *         { title: 'Two roads', cols: [[...blocks], [...blocks]], grid: '1fr 1fr', source: '...' },
 *       ],
 *     },
 *   };
 *
 *   <CardProvider cards={CARDS} resetKey={stop}>      // inside the element the card is to cover
 *     ... text with [FutureX](card:futurex), or <CardLink card="futurex">FutureX</CardLink> ...
 *   </CardProvider>
 *
 * The blocks are those of Blocks.jsx (text, lists, tables, TeX, code, pictures); in text, table cells and
 * the source, $...$ is inline TeX. `resetKey`: a card left open
 * closes when it changes (a page passes it the stop it is on). useCard() gives { open, close, has } for
 * opening a card in other ways. In a walk (pages/FigureWalk.jsx) the cards are the CARDS of its content.
 */
export function CardProvider({ cards = {}, resetKey, children }) {
  const [state, setState] = useState(null); // { id, page }
  const [zoomed, setZoomed] = useState(null);
  const open = useCallback((id, page = 0) => cards[id] && setState({ id, page }), [cards]);
  const close = useCallback(() => {
    setState(null);
    setZoomed(null);
  }, []);
  const value = useMemo(() => ({ open, close, has: (id) => Boolean(cards[id]) }), [open, close, cards]);

  useEffect(close, [resetKey, close]);

  // The keys, before the page sees them (capture), while a card is open.
  useEffect(() => {
    if (!state) return undefined;
    const n = cards[state.id].slides.length;
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const next = ['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key);
      const back = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key);
      if (!next && !back && e.key !== 'Escape') return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (zoomed) return setZoomed(null);
      if (e.key === 'Escape') return close();
      const page = state.page + (next ? 1 : -1);
      if (page < 0 || page >= n) close();
      else setState({ ...state, page });
    };
    window.addEventListener('keydown', onKey, true);
    return () => window.removeEventListener('keydown', onKey, true);
  }, [state, zoomed, cards, close]);

  return (
    <CardContext.Provider value={value}>
      {children}
      {state && (
        <Card
          card={cards[state.id]}
          page={state.page}
          onPage={(page) => setState({ ...state, page })}
          onClose={close}
          onZoom={setZoomed}
        />
      )}
      {zoomed && (
        <div className="card-zoom" onClick={() => setZoomed(null)}>
          <img src={zoomed.fig} alt={zoomed.alt} />
        </div>
      )}
    </CardContext.Provider>
  );
}

/** The card itself: a head with its title and a dot for each page, the page, and a foot to turn pages. */
function Card({ card, page, onPage, onClose, onZoom }) {
  const slide = card.slides[page];
  const last = card.slides.length - 1;
  const columns = slide.cols ?? [slide.blocks ?? []];
  return (
    <div className="card-back" onClick={onClose}>
      <div className="card" role="dialog" aria-label={card.title} onClick={(e) => e.stopPropagation()}>
        <div className="card-head">
          {card.kicker && <span className="card-kicker">{card.kicker}</span>}
          <b>{card.title}</b>
          {last > 0 && (
            <div className="card-dots">
              {card.slides.map((s, i) => (
                <button key={i} type="button" className={i === page ? 'on' : undefined} onClick={() => onPage(i)} aria-label={s.title} />
              ))}
            </div>
          )}
          <button type="button" className="card-close" onClick={onClose} aria-label="Close">
            ×
          </button>
        </div>
        <div key={page} className="card-page">
          {slide.title && (
            <h3>
              <Rich text={slide.title} />
            </h3>
          )}
          <div className="card-cols" style={slide.cols ? { gridTemplateColumns: slide.grid ?? `repeat(${columns.length}, 1fr)` } : undefined}>
            {columns.map((blocks, c) => (
              <div key={c}>
                {blocks.map((block, i) => (
                  <Block key={i} block={block} onZoom={onZoom} />
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="card-foot">
          <span className="card-source">{slide.source && <Rich text={slide.source} />}</span>
          {last > 0 && (
            <div className="card-steps">
              <button type="button" disabled={page === 0} onClick={() => onPage(page - 1)} aria-label="Back">
                ‹
              </button>
              <span>
                {page + 1} / {last + 1}
              </span>
              <button type="button" onClick={() => (page === last ? onClose() : onPage(page + 1))} aria-label={page === last ? 'Close' : 'Next'}>
                ›
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
