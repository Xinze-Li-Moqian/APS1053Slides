import { useEffect, useState } from 'react';
import { createRoot } from 'react-dom/client';
import 'katex/dist/katex.min.css';
import './deck/deck.css';
import './site/site.css';
import './part1/part1.css';
import './site/figurewalk.css';
import { Deck } from './deck/Deck.jsx';
import { Home } from './pages/Home.jsx';
import { Talk1 } from './pages/Talk1.jsx';
import { Part1 } from './pages/Part1.jsx';
import { Part2 } from './pages/Part2.jsx';

// The pages:
//   #/                 the two talks
//   #/talk1            Talk 1 and its three parts
//   #/talk1/part1/n    Part 1, an interactive walkthrough (n: the stop)
//   #/talk1/part2/n    Part 2, an interactive walkthrough (n: the stop)
//   #/talk1/part3/n    Part 3, slides
// The arrow keys carry on from the end of one part into the next.

// Every .mdx file in src/slides is one slide; order follows the file name.
// p3-* are Part 3, and p4-* (the summary of the talk) closes Part 3.
const modules = import.meta.glob('./slides/*.mdx', { eager: true });
const slidesOf = (...prefixes) =>
  Object.keys(modules)
    .filter((path) => prefixes.some((prefix) => path.includes(`/${prefix}-`)))
    .sort()
    .map((path) => ({ path, Component: modules[path].default, meta: modules[path].meta ?? {} }));

const PART3 = slidesOf('p3', 'p4');

const segments = () => window.location.hash.replace(/^#\/?/, '').split('/').filter(Boolean);
const go = (hash) => {
  window.location.hash = hash;
};

function App() {
  const [route, setRoute] = useState(segments);
  useEffect(() => {
    const onHash = () => setRoute(segments());
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);

  const [talk, part, n] = route;
  if (talk === 'talk1') {
    if (part === 'part1') {
      const start = n === 'last' ? Infinity : (parseInt(n, 10) || 1) - 1;
      return <Part1 key="part1" start={start} onLeave={(d) => go(d > 0 ? '#/talk1/part2' : '#/talk1')} />;
    }
    if (part === 'part2') {
      const start = n === 'last' ? Infinity : (parseInt(n, 10) || 1) - 1;
      return <Part2 key="part2" start={start} onLeave={(d) => go(d > 0 ? '#/talk1/part3' : '#/talk1/part1/last')} />;
    }
    if (part === 'part3') {
      return (
        <Deck
          key="part3"
          slides={PART3}
          base="#/talk1/part3"
          back="#/talk1"
          onLeave={(d) => {
            if (d < 0) go('#/talk1/part2/last');
          }}
        />
      );
    }
    return <Talk1 />;
  }
  return <Home />;
}

createRoot(document.getElementById('root')).render(<App />);
