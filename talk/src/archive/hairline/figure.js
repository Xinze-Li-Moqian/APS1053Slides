import { HL } from './hairline-kernel.js';

// The TradingAgents graph as an isometric line drawing: the picture the Part 1 page is built around.
//
// It is drawn in the manner of Hairline (hairline.lucasmarkes.com, by Lucas Marques, MIT), with
// its kernel, and it follows the graph figures of that package (Relay, Rebuild, Hub):
//   - every role is a thin tile on the floor with one small object standing on it;
//   - the edges of the graph are links on the floor, painted before the tiles they join;
//   - one stroke in four weights, and no colour: the roles at work rise and take the bright stroke;
//   - a hand-off is a run of ink that travels along a link;
//   - plates are filled with the ground colour and painted back to front, so nothing shows through.
// Two things differ from a Hairline figure, because this one is used to teach: the roles are
// named (in HTML, over the drawing), and the view moves from stop to stop.

const { Cam, proj, facing, rrect, circ, hull, poly, open, ringAt, run, mk, register, inject, spring, stepS, EASE_LIFT, clamp, lerp, rad } = HL;

export const SEGMENT = 850; // ms for one hand-off along a link
const APART = 130; // ms between two hand-offs of the same step
const WAIT = 320; // ms before the first hand-off, while the view moves
const FLIGHT = 900; // ms for the view to move from one stop to the next
const STAGGER = 70; // ms between two roles that start work together
const HALF = 13; // half the side of a tile
const T = 3; // the thickness of a tile
const BACK = 42; // how far an analyst's tile reaches back, to hold its tools
const BASE = 2.2; // the thickness of a base
const SEATS = 48; // from tile to tile on a long base
const WIDE = 17; // half the width of a long or tall base; its half length is what its seats need
const RING = 23.5; // the radius of the ring of tiles on a round base
const TRACK = 43; // the radius of the track round them, along which the turn passes
const TABLE = 47.5; // and the radius of the base itself
const TOOLS = 29; // where the tools sit on it
const RISE = 6; // a role at work floats this far above the floor
const HOVER = 2.5; // and the one under the pointer this far
const ZOOM = [0.45, 4.2]; // the least and the most the view magnifies
const FOCUS_ROOM = [52, 44]; // the room kept around what a stop looks at
const WHOLE_ROOM = [16, 10]; // and around the whole graph
const BAR = 50; // px of the stage taken by the bar along the top
const NAME = 11; // the height a name needs under or over its tile, in units of the drawing

// The 2:1 view, at scale 1: a point (a, s) on the floor is drawn a to the right and s down,
// and a height z lifts it by z * LIFT.
const C = Cam(45, 0.5, 1);
const P = proj(C);
const front = facing(C);
const LIFT = Math.sqrt(0.75);
const ground = ([a, s]) => [(a + 2 * s) / Math.SQRT2, (2 * s - a) / Math.SQRT2];

const smooth = (k) => k * k * (3 - 2 * k);
const rect = (c, x0, y0, x1, y1, r, n = 6) => rrect(c[0] + x0, c[1] + y0, c[0] + x1, c[1] + y1, r, n);
// a rounded rectangle given on the screen (across, down), laid on the floor round c: its points and
// their normals are carried over to the floor's own axes
const onScreen = (c, a0, s0, a1, s1, r, n = 10) =>
  rrect(a0, s0, a1, s1, r, n).map((q) => {
    const [u, v] = ground([q.u, q.v]);
    const nu = q.nu / Math.SQRT2 + q.nv / (2 * Math.SQRT2);
    const nv = -q.nu / Math.SQRT2 + q.nv / (2 * Math.SQRT2);
    const k = Math.hypot(nu, nv);
    return { u: c[0] + u, v: c[1] + v, nu: nu / k, nv: nv / k };
  });
const disc = (c, R, n = 56) => circ(R, n).map((q) => ({ u: q.u + c[0], v: q.v + c[1], nu: q.nu, nv: q.nv }));

// ---------- what stands on a tile ----------
// Each object is a list of pieces, back to front. A piece is a footprint (`ring`) standing from
// z0 to z1; z1 may depend on the place, which makes a ramp. `inner` is a dim line on its top,
// `bands` are dim lines round its front at those heights, `face` a dim outline on a side,
// and `ball` a sphere.

const ramp = (c, rising) => {
  const high = T + 14;
  const low = T + 2.4;
  const top = (q) => {
    const k = clamp((q.v - c[1] + 10) / 20, 0, 1); // 0 at the back right, 1 at the front left
    return rising ? lerp(high, low, k) : lerp(low, high, k);
  };
  return [{ ring: rect(c, -6, -10, 6, 10, 1.5), z0: T, z1: top }];
};
const post = (c, R, h, lip) => [{ ring: disc(c, R), z0: T, z1: T + h, inner: lip ? disc(c, R - lip) : null }];

const OBJECTS = {
  // Market Analyst: three bars of a chart, rising to the right
  bars: (c) => [[-7.4, 15], [0, 10], [7.4, 5.5]].map(([y, h]) => ({ ring: rect(c, -2.7, y - 2.7, 2.7, y + 2.7, 1.1), z0: T, z1: T + h })),
  // Social Analyst: three people
  people: (c) =>
    [[-5, -5], [-3, 6], [6, -2]].flatMap(([x, y]) => {
      const at = [c[0] + x, c[1] + y];
      return [{ ring: disc(at, 2.5, 28), z0: T, z1: T + 6.5 }, { ball: [at[0], at[1], T + 8.7], r: 3 }];
    }),
  // News Analyst: a pile of papers
  papers: (c) =>
    [[0.9, -0.7], [-0.9, 0.7], [0.4, 0.3]].map(([dx, dy], i) => ({
      ring: rect(c, dx - 8.5, dy - 6.5, dx + 8.5, dy + 6.5, 1.4),
      z0: T + 2.2 * i,
      z1: T + 2.2 * (i + 1),
      inner: i === 2 ? rect(c, dx - 6.6, dy - 4.6, dx + 6.6, dy + 4.6, 0.6) : null,
    })),
  // Fundamentals Analyst: a filing cabinet
  cabinet: (c) => [{ ring: rect(c, -6.5, -6.5, 6.5, 6.5, 1.6), z0: T, z1: T + 16, bands: [T + 5.4, T + 10.7] }],
  // Bull and Bear Researcher: a ramp that rises to the right, and one that falls
  rise: (c) => ramp(c, true),
  fall: (c) => ramp(c, false),
  // Research Manager and Risk Judge: a round stand
  stand: (c) => post(c, 7.2, 7.5, 2.4),
  // Trader: a screen and a keyboard
  terminal: (c) => [
    {
      ring: rect(c, -8.8, -8, -6.8, 8, 0.8),
      z0: T,
      z1: T + 12.5,
      face: [[-6.8, -6.3, T + 1.8], [-6.8, 6.3, T + 1.8], [-6.8, 6.3, T + 10.9], [-6.8, -6.3, T + 10.9]].map(([x, y, z]) => [c[0] + x, c[1] + y, z]),
    },
    { ring: rect(c, -0.5, -6, 6, 6, 1), z0: T, z1: T + 1.3 },
  ],
  // Risky, Neutral and Safe Analyst: a tall thin post, a middling one, a low wide one
  tall: (c) => post(c, 3, 18, 0),
  middle: (c) => post(c, 5, 10.5, 1.9),
  low: (c) => post(c, 8.2, 4.5, 2.4),
};
const ROUND = new Set(['stand']); // the roles that decide stand on a round tile
const FLAT = new Set(['start', 'end']); // START and END are marks on the floor

/**
 * Draws the graph into `host` (an element with `data-hairline`) and returns { goTo, dispose }.
 * `labelEls[id]` is the element with the name of node `id`; `passEls` are the elements that
 * name what is handed on. `onPick(id)` is called when a role is clicked.
 */
export function createScene(host, labelEls, passEls, { width, height, graph, onPick, label = 'The graph', captionEls = {} }) {
  inject(document);
  const svg = mk('svg', { viewBox: `0 0 ${width} ${height}`, role: 'img', 'aria-label': label }, host);
  const floor = mk('g', {}, svg);
  const lattice = mk('g', {}, floor);
  const marks = mk('g', {}, floor);
  const above = mk('g', {}, svg);
  const links = [];

  // ---------- bases ----------
  // A base is the table of one debate. Its roles stand on it, each on a tile of its own, and a
  // link from outside ends at the base, not at one of its roles. A long base seats its roles
  // in a row; a round one seats them in a ring, the first at the back.

  const boxOf = () => [Infinity, Infinity, -Infinity, -Infinity];
  const grow = (box, points) => {
    for (const [x, y] of points) {
      box[0] = Math.min(box[0], x);
      box[1] = Math.min(box[1], y);
      box[2] = Math.max(box[2], x);
      box[3] = Math.max(box[3], y);
    }
    return points;
  };

  const seatOf = new Map();
  const bases = (graph.bases ?? []).map((def) => {
    const c = ground(def.at);
    const round = def.shape === 'round';
    const grid = def.shape === 'grid'; // its seats and its extent [across0, down0, across1, down1] are given on the screen
    const half = ((def.roles.length - 1) / 2) * SEATS + WIDE;
    const foot = round ? { round: TABLE } : grid ? { screen: def.extent } : { x0: -half, y0: -WIDE, x1: half, y1: WIDE };
    const base = { id: def.id, c, at: def.at, round, box: boxOf(), foot };
    def.roles.forEach((id, k) => {
      const turn = rad(225 + (360 / def.roles.length) * k);
      const off = round ? [RING * Math.cos(turn), RING * Math.sin(turn)] : grid ? ground(def.seat[id]) : [(k - (def.roles.length - 1) / 2) * SEATS, 0];
      seatOf.set(id, { base, k, turn, c: [c[0] + off[0], c[1] + off[1]] });
    });
    return base;
  });

  // ---------- nodes ----------

  const nodes = new Map();
  const stations = [];
  const toolsOf = new Map(graph.nodes.filter((d) => d.on).map((d) => [d.on, d]));

  /** One piece of an object, drawn into g. Returns the lines that brighten when its role is at work. */
  function draw(g, piece, box) {
    if (piece.ball) {
      const [x, y] = P(...piece.ball);
      grow(box, [[x - piece.r, y - piece.r], [x + piece.r, y + piece.r]]);
      return { edges: [mk('ellipse', { cx: x, cy: y, rx: piece.r, ry: piece.r, class: 'sil' }, g)], lids: [] };
    }
    const top = typeof piece.z1 === 'function' ? piece.z1 : () => piece.z1;
    const at = (q) => P(q.u, q.v, top(q));
    const up = grow(box, piece.ring.map(at));
    const down = grow(box, ringAt(P, piece.ring, piece.z0));
    const edge = mk('path', { class: 'sil', d: poly(hull(up.concat(down))) }, g);
    const lid = mk('path', { class: 'nf', d: open(run(piece.ring, front).map(at)) }, g);
    if (piece.inner) mk('path', { class: 'nf lo', d: poly(piece.inner.map(at)) }, g);
    for (const z of piece.bands ?? []) mk('path', { class: 'nf', d: open(ringAt(P, run(piece.ring, front), z)) }, g);
    if (piece.face) mk('path', { class: 'nf lo', d: poly(piece.face.map((p) => P(...p))) }, g);
    return { edges: [edge], lids: [lid] };
  }

  const collect = (into, lines) => {
    into.edges.push(...lines.edges);
    into.lids.push(...lines.lids);
  };

  /** A link: w(u) is the point of the ground it passes at u, from 0 to 1, and z the height it lies at. */
  function addLink(link, parent, markParent, dashed) {
    const at = (u) => P(...link.w(u), link.z);
    link.at = at;
    const steps = link.curved ? 48 : 1;
    link.line = mk('path', { class: dashed ? 'nf cond' : 'nf', d: open(Array.from({ length: steps + 1 }, (_, k) => at(k / steps))) }, parent);
    if (markParent) {
      // which way it runs: one chevron half way along what is seen of it, or two for a link that runs both ways
      const mid = (link.u0 + link.u1) / 2;
      const apart = 3.6 / link.length;
      link.mark = mk('path', { class: 'nf', d: link.both ? chevron(link, mid - apart, true) + chevron(link, mid + apart, false) : chevron(link, mid, false) }, markParent);
    }
    links.push(link);
    return link;
  }
  /** A small chevron lying at u along a link, pointing the way the link runs (or back). */
  function chevron(link, u, back) {
    const m = link.w(u);
    const ahead = link.w(u + 0.01);
    const behind = link.w(u - 0.01);
    const k = (back ? -1 : 1) / Math.hypot(ahead[0] - behind[0], ahead[1] - behind[1]);
    const e = [k * (ahead[0] - behind[0]), k * (ahead[1] - behind[1])];
    const tip = [m[0] + 2.2 * e[0], m[1] + 2.2 * e[1]];
    const tail = [m[0] - 2.6 * e[0], m[1] - 2.6 * e[1]];
    return open([P(tail[0] - 2.8 * e[1], tail[1] + 2.8 * e[0], link.z), P(tip[0], tip[1], link.z), P(tail[0] + 2.8 * e[1], tail[1] - 2.8 * e[0], link.z)]);
  }
  const between = (a, b) => (u) => [lerp(a[0], b[0], u), lerp(a[1], b[1], u)];
  const inside = (thing, p) => {
    const x = p[0] - thing.c[0];
    const y = p[1] - thing.c[1];
    const f = thing.foot;
    if (f.screen) {
      const a = (x - y) / Math.SQRT2;
      const s = (x + y) / (2 * Math.SQRT2);
      return a > f.screen[0] && a < f.screen[2] && s > f.screen[1] && s < f.screen[3];
    }
    return f.round ? Math.hypot(x, y) < f.round : x > f.x0 && x < f.x1 && y > f.y0 && y < f.y1;
  };
  /** [u0, u1]: the part of a link that lies between the footprints of its two ends. */
  function spanOf(link, from, to) {
    let u0 = 0;
    let u1 = 1;
    while (u0 < 0.5 && inside(from, link.w(u0))) u0 += 0.005;
    while (u1 > 0.5 && inside(to, link.w(u1))) u1 -= 0.005;
    return [u0, u1];
  }

  // back to front: the higher on the screen, the earlier; a base goes just before its first role
  const where = (def) => (seatOf.has(def.id) ? P(...seatOf.get(def.id).c, 0) : def.at);
  const standing = [
    ...graph.nodes.filter((d) => !d.on).map((def) => ({ def, at: where(def) })),
    ...bases.map((base) => ({ base, at: [base.at[0], Math.min(...[...seatOf.values()].filter((s) => s.base === base).map((s) => P(...s.c, 0)[1])) - 0.01] })),
  ].sort((p, q) => p.at[1] - q.at[1] || p.at[0] - q.at[0]);

  for (const { def, base, at } of standing) {
    const g = mk('g', {}, above);
    if (base) {
      let ring;
      let lip;
      if (base.round) {
        ring = disc(base.c, TABLE, 72);
        lip = disc(base.c, TABLE - 1.6, 72);
      } else if (base.foot.screen) {
        const [a0, s0, a1, s1] = base.foot.screen;
        ring = onScreen(base.c, a0, s0, a1, s1, 9);
        lip = onScreen(base.c, a0 + 1.6, s0 + 1.6, a1 - 1.6, s1 - 1.6, 7.4);
      } else {
        const { x0, y0, x1, y1 } = base.foot;
        ring = rect(base.c, x0, y0, x1, y1, 9, 10);
        lip = rect(base.c, x0 + 1.6, y0 + 1.6, x1 - 1.6, y1 - 1.6, 7.4, 10);
      }
      base.g = g;
      draw(g, { ring, z0: 0, z1: BASE, inner: lip }, base.box);
      continue;
    }

    const seat = seatOf.get(def.id);
    const c = seat ? seat.c : ground(def.at);
    const station = { g, sp: spring(0), rest: seat ? BASE : 0, drawn: NaN, members: [], hover: false };
    const node = { def, station, seat, c, at, edges: [], lids: [], box: boxOf(), on: false, want: false, due: 0, paint: '', flat: FLAT.has(def.kind) };
    stations.push(station);
    station.members.push(node);
    nodes.set(def.id, node);

    if (node.flat) {
      // a disc on the floor, with a dot in it; END has a second ring
      const ring = disc(c, 7.5);
      node.edges.push(mk('path', { class: 'sil', d: poly(grow(node.box, ringAt(P, ring, 0))) }, g));
      if (def.kind === 'end') mk('path', { class: 'nf', d: poly(ringAt(P, disc(c, 4.6), 0)) }, g);
      node.dot = mk('ellipse', { cx: at[0], cy: at[1], rx: 2, ry: 1, class: 'dot m' }, g);
      node.foot = { round: 7.5 };
      continue;
    }

    const tools = toolsOf.get(def.id);
    const round = ROUND.has(def.kind);
    const back = tools ? -BACK : -HALF;
    const ring = round ? disc(c, HALF) : rect(c, back, -HALF, HALF, HALF, 4.6, 8);
    const lip = round ? disc(c, HALF - 1.3) : rect(c, back + 1.3, -HALF + 1.3, HALF - 1.3, HALF - 1.3, 3.3, 8);
    node.foot = round ? { round: HALF } : { x0: back, y0: -HALF, x1: HALF, y1: HALF };
    // where the tile rests, on the floor or on its base: seen when it has risen
    mk('path', { class: 'nf lo', d: poly(ringAt(P, ring, station.rest)) }, seat ? seat.base.g : floor);
    collect(node, draw(g, { ring, z0: 0, z1: T, inner: lip }, node.box));

    if (tools) {
      // the tools sit at the back of the analyst's tile, joined to it by a link on the tile
      const pc = [c[0] - TOOLS, c[1]];
      addLink({ from: tools.id, to: def.id, w: between(pc, c), z: T, u0: 6.5 / TOOLS, u1: 1 - 8 / TOOLS, station, own: true }, g, null, true);
      const toolNode = { def: tools, station, c: pc, at: P(pc[0], pc[1], T), edges: [], lids: [], box: boxOf(), on: false, want: false, due: 0, paint: '', part: true };
      collect(toolNode, draw(g, { ring: disc(pc, 6, 40), z0: T, z1: T + 2.6, inner: disc(pc, 3.4, 32) }, toolNode.box));
      station.members.push(toolNode);
      nodes.set(tools.id, toolNode);
    }
    for (const piece of OBJECTS[def.kind](c)) collect(node, draw(g, piece, node.box));
    // a tile on a base stands that much higher
    node.box[1] -= station.rest * LIFT;
    node.box[3] -= station.rest * LIFT;
  }

  // ---------- links ----------
  // A link lies on the floor, from centre to centre: the tiles are painted over its ends.
  // Between two roles of the same base it lies on the base: straight on a long one, and along
  // the track round the tiles on a round one. From outside a base it ends at the base, so several edges of the
  // graph (each debater to the judge) can be one link.

  const linkOf = new Map();
  const name = (from, to, link, forward = true) => {
    linkOf.set(`${from}>${to}`, { link, forward });
    if (!linkOf.has(`${to}>${from}`)) linkOf.set(`${to}>${from}`, { link, forward: !forward });
  };
  for (const link of links) name(link.from, link.to, link); // the links to the tools
  const drawn = new Map();
  for (const def of graph.edges) {
    const from = nodes.get(def.from);
    const to = nodes.get(def.to);
    if (from.part || to.part) continue; // drawn with the tile it lies on
    const dashed = def.kind === 'cond';
    if (from.seat && to.seat && from.seat.base === to.seat.base) {
      const base = from.seat.base;
      const link = { from: def.from, to: def.to, z: BASE, both: def.both };
      if (base.round) {
        let sweep = to.seat.turn - from.seat.turn;
        while (sweep > Math.PI) sweep -= 2 * Math.PI;
        while (sweep < -Math.PI) sweep += 2 * Math.PI;
        link.w = (u) => [base.c[0] + TRACK * Math.cos(from.seat.turn + sweep * u), base.c[1] + TRACK * Math.sin(from.seat.turn + sweep * u)];
        link.length = Math.abs(sweep) * TRACK;
        link.curved = true;
      } else {
        link.w = between(from.c, to.c);
        link.length = Math.hypot(to.c[0] - from.c[0], to.c[1] - from.c[1]);
      }
      [link.u0, link.u1] = spanOf(link, from, to);
      addLink(link, base.g, base.g, dashed);
      name(def.from, def.to, link);
      continue;
    }
    const a = from.seat && !def.direct ? from.seat.base : from;
    const b = to.seat && !def.direct ? to.seat.base : to;
    const idOf = (end) => end.id ?? end.def.id;
    const key = `${idOf(a)}>${idOf(b)}`;
    if (!drawn.has(key)) {
      const link = { from: def.from, to: def.to, w: between(a.c, b.c), z: 0, both: def.both, length: Math.hypot(b.c[0] - a.c[0], b.c[1] - a.c[1]) };
      [link.u0, link.u1] = spanOf(link, a, b);
      drawn.set(key, addLink(link, floor, marks, dashed));
    }
    name(def.from, def.to, drawn.get(key));
  }
  // the ink and the points of light go over every link
  for (const link of links) {
    const parent = link.own ? link.station.g : link.z ? link.line.parentNode : floor;
    link.ink = mk('path', { class: 'nf hi' }, parent);
    link.dot = mk('ellipse', { rx: 1.7, ry: 0.85, class: 'dot', visibility: 'hidden' }, parent);
  }

  // ---------- the view ----------
  // The point (x, y) of the drawing is shown at (cx, cy) of the stage, magnified z times.

  const all = [...nodes.values()];
  const union = (list) => list.reduce((b, n) => [Math.min(b[0], n.box[0]), Math.min(b[1], n.box[1]), Math.max(b[2], n.box[2]), Math.max(b[3], n.box[3])], boxOf());
  const whole = union([...all, ...bases]);
  // the floor: a faint lattice of points on the pitch of the tiles
  // (each point is a stroke of no length with a round cap, so it keeps its size as the view closes in)
  let points = '';
  for (let i = -90; i <= 90; i++) {
    for (let j = -90; j <= 90; j++) {
      const [x, y] = P(i * 2 * HALF, j * 2 * HALF, 0);
      if (x < whole[0] - 700 || x > whole[2] + 700 || y < whole[1] - 520 || y > whole[3] + 520) continue;
      points += `M${x.toFixed(2)} ${y.toFixed(2)}h0`;
    }
  }
  mk('path', { class: 'nf lattice', d: points }, lattice);
  let view = { x: (whole[0] + whole[2]) / 2, y: (whole[1] + whole[3]) / 2, z: 1, cx: width / 2, cy: height / 2 };
  let flight = null;
  let goal = view;

  /** Where the view should be for `stop` when the drawing has the rectangle `free` (stage pixels) to itself. */
  function goalOf(stop, free) {
    const box = stop.focus ? union(stop.focus.map((id) => nodes.get(id))) : whole;
    // a low strip above a panel is filled closer than the tall space beside one
    const low = free.y1 - free.y0 < 420;
    const room = stop.room ?? (stop.focus ? [FOCUS_ROOM[0], low ? FOCUS_ROOM[1] / 2 : FOCUS_ROOM[1]] : WHOLE_ROOM);
    const w = box[2] - box[0] + 2 * room[0];
    const h = box[3] - box[1] + 2 * room[1] + NAME;
    return {
      x: (box[0] + box[2]) / 2,
      y: (box[1] + box[3] + NAME * (stop.focus ? 0 : 1)) / 2,
      z: clamp(Math.min((free.x1 - free.x0) / w, (free.y1 - free.y0) / h), ZOOM[0], ZOOM[1]),
      cx: (free.x0 + free.x1) / 2,
      cy: (free.y0 + free.y1) / 2,
    };
  }

  const show = () => {
    const { x, y, z, cx, cy } = view;
    svg.setAttribute('viewBox', `${(x - cx / z).toFixed(3)} ${(y - cy / z).toFixed(3)} ${(width / z).toFixed(3)} ${(height / z).toFixed(3)}`);
  };
  const toStage = ([x, y]) => [(x - view.x) * view.z + view.cx, (y - view.y) * view.z + view.cy];
  const toDrawing = ([px, py]) => [(px - view.cx) / view.z + view.x, (py - view.cy) / view.z + view.y];

  // ---------- what a stop shows ----------

  let active = new Set();
  let floorEdge = Infinity; // the bottom of the part of the page the drawing has to itself, when a panel runs along it
  let passing = null; // { steps, start, lit }
  let inUse = new Set();
  let hovered = null;

  const settle = (station) => {
    station.sp.t = station.members.some((n) => n.on) ? RISE : station.hover ? HOVER : 0;
  };

  const brighten = (node) => {
    const paint = node.on ? node.paint : '';
    for (const el of node.edges) {
      el.setAttribute('class', node.on ? 'sil hi' : 'sil');
      el.style.stroke = paint;
    }
    for (const el of node.lids) {
      el.setAttribute('class', node.on ? 'nf sil' : 'nf');
      el.style.stroke = paint;
    }
    if (node.dot) node.dot.setAttribute('class', node.on ? 'dot' : 'dot m');
    settle(node.station);
  };

  const clearPulses = () => {
    for (const link of links) {
      link.ink.setAttribute('d', '');
      link.dot.setAttribute('visibility', 'hidden');
    }
    passEls.forEach((el) => {
      el.style.opacity = 0;
    });
  };

  /** Shows `stop`. `pass` plays its hand-offs; `jump` places the view without a flight. */
  function goTo(stop, { free, pass = false, jump = false }) {
    const now = performance.now();
    active = new Set(stop.active ?? []);
    for (const node of all) {
      const paint = !active.has(node.def.id) ? '' : stop.tint === 'tones' ? graph.tones?.[node.def.tone] ?? '' : stop.tint ?? '';
      if (node.paint === paint) continue;
      node.paint = paint;
      if (node.on) brighten(node);
    }
    // the roles that start work rise one after another, left to right
    let k = 0;
    for (const node of all.slice().sort((p, q) => p.at[0] - q.at[0] || p.at[1] - q.at[1])) {
      const want = active.has(node.def.id);
      if (want === node.want) continue;
      node.want = want;
      node.due = jump || !want ? now : now + STAGGER * k++;
    }
    // with no role at work, START is the bright mark
    if (nodes.has('START')) nodes.get('START').dot.setAttribute('class', active.size ? 'dot m' : 'dot');

    inUse = new Set((stop.pass ?? []).flat().map((s) => linkOf.get(`${s.from}>${s.to}`)?.link));
    for (const link of links) {
      link.line.classList.toggle('sil', inUse.has(link));
      link.mark?.classList.toggle('sil', inUse.has(link));
    }
    clearPulses();
    passing = pass && stop.pass ? { steps: stop.pass, start: now + WAIT, step: -1 } : null;

    floorEdge = free.y1 < height - 40 ? free.y1 + 8 : Infinity;
    goal = goalOf(stop, free);
    if (jump) {
      flight = null;
      view = { ...goal };
    } else {
      flight = { from: { ...view }, to: goal, start: now };
    }
    loop.wake();
  }

  // ---------- names ----------

  const GAP = 3; // px kept free around a name
  const sizes = new Map();
  const sizeOf = (el) => {
    const key = el.className + el.textContent;
    if (!sizes.has(key)) sizes.set(key, [el.offsetWidth, el.offsetHeight]);
    return sizes.get(key);
  };
  const rank = (n) => (active.has(n.def.id) ? 0 : n.part ? 3 : n.flat ? 2 : 1);
  const placed = [];

  const covers = (box) => placed.some((o) => box[0] < o[2] && o[0] < box[2] && box[1] < o[3] && o[1] < box[3]);

  /**
   * Writes `el` at the stage point (x, y): over it, under it, or ('side') to its right.
   * One that would cover a name already written is left out.
   */
  function put(el, x, y, mode, scale, shift = -50) {
    const size = sizeOf(el).map((v) => v * scale);
    const over = mode === 'over';
    const left_ = mode === 'left';
    const side = mode === 'side' || left_;
    const top = side ? y - size[1] / 2 : over ? y - 5 - size[1] : y + 5;
    const left = left_ ? x - 6 - size[0] : side ? x + 6 : x + (shift / 100) * size[0];
    const box = [left - GAP, top - GAP, left + size[0] + GAP, top + size[1] + GAP];
    const seen = x > -60 && x < width + 60 && top > BAR && top < Math.min(height + 20, floorEdge) && !covers(box);
    if (seen) placed.push(box);
    el.style.opacity = seen ? 1 : 0;
    el.style.transformOrigin = left_ ? '100% 50%' : side ? '0% 50%' : `${-shift}% ${over ? 100 : 0}%`;
    el.style.transform = side
      ? `translate(${(left_ ? x - 6 : x + 6).toFixed(1)}px, ${y.toFixed(1)}px) translate(${left_ ? '-100%' : '0'}, -50%) scale(${scale.toFixed(3)})`
      : `translate(${x.toFixed(1)}px, ${(over ? y - 5 : y + 5).toFixed(1)}px) translate(${shift}%, ${over ? -100 : 0}%) scale(${scale.toFixed(3)})`;
  }

  /** Names are written under their tile, or over it. One that would cover a name already written is left out. */
  function writeNames() {
    const scale = clamp(0.94 + 0.13 * Math.log2(view.z), 0.9, 1.22);
    placed.length = 0;

    // a base is named over its roles
    for (const base of bases) {
      const el = labelEls[`base:${base.id}`];
      if (!el) continue;
      const seats = all.filter((n) => n.seat?.base === base);
      const top = Math.min(...seats.map((n) => n.box[1] - n.station.sp.x * LIFT));
      const [x, y] = toStage([(base.box[0] + base.box[2]) / 2, top]);
      put(el, x, y - 34, 'over', scale); // clear of the names written over the roles below
    }
    for (const n of all.slice().sort((p, q) => rank(p) - rank(q))) {
      const el = labelEls[n.def.id];
      if (!el) continue;
      if (n.def.name === 'right' || n.def.name === 'left') {
        const left = n.def.name === 'left';
        const [sx, sy] = toStage([left ? n.box[0] : n.box[2], n.at[1] - (n.station.rest + n.station.sp.x) * LIFT - 3]);
        put(el, sx, sy, left ? 'left' : 'side', scale);
        continue;
      }
      const over = n.part || n.def.name === 'above';
      const risen = n.station.sp.x * LIFT;
      // under a tile, or under the base it stands on; `shift` is where the name sits across (-50 is centred)
      const [x, y] = toStage([n.at[0], over ? n.box[1] - risen : n.seat ? n.seat.base.box[3] : n.box[3]]);
      const size = sizeOf(el).map((v) => v * scale);
      const shift = n.def.shift ?? -50;
      const top = over ? y - 5 - size[1] : y + 5;
      const left = x + (shift / 100) * size[0];
      const box = [left - GAP, top - GAP, left + size[0] + GAP, top + size[1] + GAP];
      let seen = x > -60 && x < width + 60 && top > BAR && y < height + 20; // not under the bar along the top
      if (n.part && view.z < 2.6 && !n.def.always) seen = false; // "tools" is named only from close by
      if (seen && placed.some((o) => box[0] < o[2] && o[0] < box[2] && box[1] < o[3] && o[1] < box[3])) seen = false;
      if (seen) placed.push(box);
      el.style.opacity = seen ? 1 : 0;
      el.style.transformOrigin = `${-shift}% ${over ? 100 : 0}%`;
      el.style.transform = `translate(${x.toFixed(1)}px, ${(over ? y - 5 : y + 5).toFixed(1)}px) translate(${shift}%, ${over ? -100 : 0}%) scale(${scale.toFixed(3)})`;
    }

    // what is written on a link, at its middle: over it, or to its right when it runs down
    for (const [key, el] of Object.entries(captionEls)) {
      const found = el && linkOf.get(key);
      if (!found) continue;
      const { link } = found;
      const [x, y] = toStage(link.at((link.u0 + link.u1) / 2));
      put(el, x, y, el.dataset.side === 'left' ? 'left' : el.dataset.side ? 'side' : 'over', scale);
    }
  }

  // ---------- one frame ----------

  function tick(dt, now) {
    let moving = false;

    if (flight) {
      const k = clamp((now - flight.start) / FLIGHT, 0, 1);
      const e = EASE_LIFT(k);
      const { from, to } = flight;
      view = {
        x: lerp(from.x, to.x, e),
        y: lerp(from.y, to.y, e),
        z: Math.exp(lerp(Math.log(from.z), Math.log(to.z), e)),
        cx: lerp(from.cx, to.cx, e),
        cy: lerp(from.cy, to.cy, e),
      };
      if (k >= 1) flight = null;
      else moving = true;
    }
    show();

    for (const node of all) {
      if (node.want === node.on) continue;
      if (now >= node.due) {
        node.on = node.want;
        brighten(node);
      }
      moving = true;
    }
    for (const station of stations) {
      if (stepS(station.sp, dt)) moving = true;
      if (station.sp.x !== station.drawn) {
        station.drawn = station.sp.x;
        station.g.setAttribute('transform', `translate(0 ${(-(station.rest + station.sp.x) * LIFT).toFixed(3)})`);
      }
    }

    // the hand-off: on each link of the step in turn, a run of ink with a point of light at its head
    if (passing) {
      // a step lasts until the last of its hand-offs has arrived
      let t = now - passing.start;
      let i = 0;
      while (i < passing.steps.length && t >= SEGMENT + APART * (passing.steps[i].length - 1)) {
        t -= SEGMENT + APART * (passing.steps[i].length - 1);
        i += 1;
      }
      if (i !== passing.step) {
        passing.step = i;
        clearPulses();
      }
      if (i >= passing.steps.length) {
        passing = null;
      } else {
        passing.steps[i].forEach((s, j) => {
          const found = linkOf.get(`${s.from}>${s.to}`);
          const k = clamp((t - APART * j) / SEGMENT, 0, 1);
          if (!found || k <= 0) return;
          const { link, forward } = found;
          const e = smooth(k);
          const along = (k) => link.at(forward ? lerp(link.u0, link.u1, k) : lerp(link.u1, link.u0, k));
          const head = along(e);
          const tail = Math.max(0, e - 0.32);
          const parts = link.curved ? 10 : 1;
          link.ink.setAttribute('d', open(Array.from({ length: parts + 1 }, (_, n) => along(lerp(tail, e, n / parts)))));
          link.dot.setAttribute('cx', head[0].toFixed(2));
          link.dot.setAttribute('cy', head[1].toFixed(2));
          link.dot.setAttribute('visibility', k < 1 ? 'visible' : 'hidden');
          const el = passEls[j];
          if (!el) return;
          if (!s.label) {
            el.style.opacity = 0;
            return;
          }
          const [x, y] = toStage([head[0], head[1] - (link.own ? link.station.sp.x * LIFT : 0)]);
          if (el.textContent !== s.label) el.textContent = s.label;
          el.style.opacity = clamp((1 - k) / 0.2, 0, 1); // fades as it arrives
          el.style.transform = `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) translate(-50%, 12px)`;
        });
        moving = true;
      }
    }

    writeNames();
    return moving;
  }

  // ---------- the pointer ----------
  // A role under the pointer rises a little, and a click goes to the stop that explains it.
  // Dragging moves the view and the wheel magnifies it; a double click returns to the stop's view.

  const stagePoint = (e) => {
    const r = host.getBoundingClientRect();
    return [((e.clientX - r.left) * width) / r.width, ((e.clientY - r.top) * height) / r.height];
  };
  // tested against the room a role takes at rest and risen together, so a tile that rises under
  // the pointer cannot change the answer
  const under = (e) => {
    const [x, y] = toDrawing(stagePoint(e));
    const hit = (n) => x >= n.box[0] - 2 && x <= n.box[2] + 2 && y >= n.box[1] - 2 - (n.flat ? 0 : RISE * LIFT) && y <= n.box[3] + 2;
    return all.find((n) => n.part && hit(n)) ?? all.filter(hit).sort((p, q) => q.at[1] - p.at[1])[0] ?? null;
  };
  const hover = (node) => {
    if (node === hovered) return;
    if (hovered) {
      hovered.station.hover = false;
      settle(hovered.station);
    }
    hovered = node;
    if (node && !node.flat) {
      node.station.hover = true;
      settle(node.station);
    }
    host.style.cursor = node ? 'pointer' : '';
    loop.wake();
  };

  let drag = null;
  const onDown = (e) => {
    if (e.button !== 0) return;
    drag = { at: stagePoint(e), from: [view.cx, view.cy], moved: false };
    host.setPointerCapture?.(e.pointerId);
  };
  const onMove = (e) => {
    if (!drag) {
      hover(under(e));
      return;
    }
    const p = stagePoint(e);
    if (!drag.moved && Math.hypot(p[0] - drag.at[0], p[1] - drag.at[1]) < 4) return;
    drag.moved = true;
    flight = null;
    view = { ...view, cx: drag.from[0] + p[0] - drag.at[0], cy: drag.from[1] + p[1] - drag.at[1] };
    host.style.cursor = 'grabbing';
    loop.wake();
  };
  const onUp = (e) => {
    if (!drag) return;
    const { moved } = drag;
    drag = null;
    const node = under(e);
    host.style.cursor = node ? 'pointer' : '';
    if (!moved && node) onPick?.(node.def.id);
  };
  const onLeave = () => {
    if (!drag) hover(null);
  };
  const onWheel = (e) => {
    e.preventDefault();
    const p = stagePoint(e);
    const [x, y] = toDrawing(p);
    flight = null;
    view = { x, y, z: clamp(view.z * Math.exp(-e.deltaY * 0.0016), ZOOM[0], ZOOM[1] * 1.6), cx: p[0], cy: p[1] };
    loop.wake();
  };
  const onDouble = (e) => {
    if (under(e)) return;
    flight = { from: { ...view }, to: goal, start: performance.now() };
    loop.wake();
  };
  host.addEventListener('pointerdown', onDown);
  host.addEventListener('pointermove', onMove);
  host.addEventListener('pointerup', onUp);
  host.addEventListener('pointerleave', onLeave);
  host.addEventListener('wheel', onWheel, { passive: false });
  host.addEventListener('dblclick', onDouble);

  const loop = register(host, tick);

  return {
    goTo,
    dispose() {
      loop.unregister();
      host.removeEventListener('pointerdown', onDown);
      host.removeEventListener('pointermove', onMove);
      host.removeEventListener('pointerup', onUp);
      host.removeEventListener('pointerleave', onLeave);
      host.removeEventListener('wheel', onWheel);
      host.removeEventListener('dblclick', onDouble);
      svg.remove();
    },
  };
}
