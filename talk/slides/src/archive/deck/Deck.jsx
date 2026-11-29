import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Code } from './Code.jsx';

const WIDTH = 1280;
const HEIGHT = 720;

const StepContext = createContext({ step: Infinity, register: () => {}, setStep: () => {} });

/**
 * Declare that the current slide has `count` reveal steps and get the
 * current one (0 = nothing revealed yet, `count` = everything revealed).
 */
export function useSteps(count) {
  const { step, register } = useContext(StepContext);
  useLayoutEffect(() => {
    register(count);
  }, [count, register]);
  return Math.min(step, count);
}

/**
 * Like useSteps, and also returns a function that moves the slide to a given
 * step, so that buttons on the slide and the arrow keys stay in sync.
 */
export function useStepper(count) {
  const { setStep } = useContext(StepContext);
  return [useSteps(count), setStep];
}

/** Content that appears at reveal step `at` and stays visible afterwards. */
export function Step({ at = 1, children }) {
  const { step, register } = useContext(StepContext);
  useLayoutEffect(() => {
    register(at);
  }, [at, register]);
  return <div className={step >= at ? 'step step-on' : 'step'}>{children}</div>;
}

export function Columns({ children }) {
  return <div className="columns">{children}</div>;
}

/** Small source line pinned to the bottom-left of a slide. */
export function Source({ children }) {
  return <div className="source">{children}</div>;
}

const shared = { Step, Columns, Source, code: Code };

/** The slide the address asks for: `base` followed by its number, or by "last". */
function readHash(total, base) {
  const hash = window.location.hash;
  const rest = hash.startsWith(base) ? hash.slice(base.length).replace(/^\//, '') : '';
  if (rest === 'last') return total - 1;
  const n = parseInt(rest, 10);
  return Number.isFinite(n) ? Math.min(Math.max(n - 1, 0), total - 1) : 0;
}

function Slide({ slide, step, register, setStep }) {
  const value = useMemo(() => ({ step, register, setStep }), [step, register, setStep]);
  const { Component, meta } = slide;
  return (
    <section className={`slide layout-${meta.layout ?? 'default'}`}>
      <StepContext.Provider value={value}>
        <Component components={shared} />
      </StepContext.Provider>
    </section>
  );
}

/**
 * `base` is the address of the deck (its slides are `base/1`, `base/2`, ...), `back` the page
 * it belongs to, and `onLeave(direction)` is called when the keys step before the first slide (-1)
 * or past the last one (+1).
 */
export function Deck({ slides, base = '#', back, onLeave }) {
  const total = slides.length;
  const printing = new URLSearchParams(window.location.search).has('print');

  // Arriving at "last" (stepping back from the next part) shows the last slide fully revealed.
  const [pos, setPos] = useState(() => ({
    index: readHash(total, base),
    step: window.location.hash.endsWith('/last') ? Infinity : 0,
  }));
  const [scale, setScale] = useState(1);
  const maxSteps = useRef({});
  const posRef = useRef(pos);
  posRef.current = pos;

  const register = useCallback(
    (n) => {
      maxSteps.current[pos.index] = Math.max(maxSteps.current[pos.index] ?? 0, n);
    },
    [pos.index],
  );

  const setStep = useCallback((n) => setPos(({ index }) => ({ index, step: n })), []);

  const next = useCallback(() => {
    const { index, step } = posRef.current;
    const max = maxSteps.current[index] ?? 0;
    if (step < max) setPos({ index, step: step + 1 });
    else if (index < total - 1) setPos({ index: index + 1, step: 0 });
    else onLeave?.(1);
  }, [total, onLeave]);

  const prev = useCallback(() => {
    const { index, step } = posRef.current;
    const current = Math.min(step, maxSteps.current[index] ?? 0);
    if (current > 0) setPos({ index, step: current - 1 });
    // Going backwards lands on the previous slide fully revealed.
    else if (index > 0) setPos({ index: index - 1, step: Infinity });
    else onLeave?.(-1);
  }, [onLeave]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const tag = e.target.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      switch (e.key) {
        case 'ArrowRight':
        case 'ArrowDown':
        case 'PageDown':
        case ' ':
        case 'Enter':
          e.preventDefault();
          next();
          break;
        case 'ArrowLeft':
        case 'ArrowUp':
        case 'PageUp':
        case 'Backspace':
          e.preventDefault();
          prev();
          break;
        case 'Home':
          setPos({ index: 0, step: 0 });
          break;
        case 'End':
          setPos({ index: total - 1, step: 0 });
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
  }, [next, prev, total]);

  useEffect(() => {
    const onHash = () => {
      if (!window.location.hash.startsWith(base)) return;
      const index = readHash(total, base);
      setPos((p) => (p.index === index ? p : { index, step: 0 }));
    };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, [total, base]);

  useEffect(() => {
    const target = `${base}/${pos.index + 1}`;
    if (window.location.hash !== target) window.history.replaceState(null, '', target);
  }, [pos.index, base]);

  useEffect(() => {
    const fit = () =>
      setScale(Math.min(window.innerWidth / WIDTH, window.innerHeight / HEIGHT));
    fit();
    window.addEventListener('resize', fit);
    return () => window.removeEventListener('resize', fit);
  }, []);

  // ?print renders every slide fully revealed, one per page, for "Save as PDF".
  if (printing) {
    const noop = () => {};
    return (
      <div className="print">
        {slides.map((slide, i) => (
          <div className="stage" key={slide.path}>
            <Slide slide={slide} step={Infinity} register={noop} setStep={noop} />
            <div className="page-number">{i + 1}</div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="viewport">
      <div className="stage" style={{ transform: `translate(-50%, -50%) scale(${scale})` }}>
        <Slide
          key={slides[pos.index].path}
          slide={slides[pos.index]}
          step={pos.step}
          register={register}
          setStep={setStep}
        />
        {back && (
          <a className="deck-back" href={back}>
            ← Talk 1
          </a>
        )}
        <div className="page-number">
          {pos.index + 1} / {total}
        </div>
        <div className="progress" style={{ width: `${((pos.index + 1) / total) * 100}%` }} />
      </div>
    </div>
  );
}
