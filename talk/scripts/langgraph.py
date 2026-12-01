"""The LangGraph graph that TradingAgents builds (release v0.1.0, tradingagents/graph/setup.py), drawn for the dark
ground: every node and every edge of the code, solid for add_edge and dashed for add_conditional_edges.

One SVG per page of the card src/cards/ta-graph.js, each lighting one part of the same drawing:

    python3 scripts/langgraph.py      ->  src/figures/dark/tradingagents-graph-{all,analysts,debate,risk}.svg
                                      ->  src/figures/dark/tradingagents-graph.json

The JSON holds where every node and edge is drawn (the box of a node, the path of an edge named "from>to"), so
that the card can put a spot on each one that explains it.
"""

import base64
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / 'src' / 'figures' / 'dark'
W, H = 1250, 548

# The palette of the site (src/deck/deck.css): white and grey on black, crimson where lit; no blue, no pink.
GROUND, TEXT, DIM_TEXT, EDGE, LIT = '#000000', '#f2f2f2', '#a3a3a3', '#999999', '#c6ff00'
COLOUR = {
    'analyst': '#e9cf9b', 'tool': '#8a8a8a', 'clear': '#666666', 'bull': '#80dca9', 'bear': '#e0434f',
    'judge': '#f2f2f2', 'trader': '#d99a5b', 'risk': '#bfbfbf', 'end': '#f2f2f2',
}
# The page shows the drawing as an <img>, which does not see the fonts of the page: the faces go into the SVG itself.
FONT_FACES = '<style>' + ''.join(
    f'@font-face{{font-family:"Manuscript CM";font-weight:{w};src:url(data:font/woff;base64,'
    + base64.b64encode((OUT.parents[1] / 'fonts' / f).read_bytes()).decode() + ')}'
    for f, w in (('sfrm1095.woff', 400), ('sfbx1095.woff', 700))) + '</style>'

NODES = {}  # id: (x, y, w, h, kind, label, part)
EDGES = []  # (path, conditional, part, label, label_xy, 'from>to')

ANALYSTS = ['Market', 'Social', 'News', 'Fundamentals']


def node(nid, x, y, w, h, kind, label, part):
    NODES[nid] = (x, y, w, h, kind, label, part)


def edge(ends, d, conditional, part, label=None, at=None):
    EDGES.append((d, conditional, part, label, at, ends))


# ---------- the drawing ----------
node('start', 70, 4, 80, 28, 'end', 'START', 'analysts')
edge('start>a0', 'M110 32 L110 50', False, 'analysts')
for i, name in enumerate(ANALYSTS):
    y = 50 + i * 120
    node(f'a{i}', 20, y, 180, 40, 'analyst', f'{name} Analyst', 'analysts')
    node(f't{i}', 250, y, 168, 40, 'tool', f'tools_{name.lower()}', 'analysts')
    node(f'c{i}', 20, y + 62, 180, 36, 'clear', f'Msg Clear {name}', 'analysts')
    edge(f'a{i}>t{i}', f'M200 {y + 13} L250 {y + 13}', True, 'analysts', 'tool call' if i == 0 else None, (225, y + 8))
    edge(f't{i}>a{i}', f'M250 {y + 28} L200 {y + 28}', False, 'analysts')
    edge(f'a{i}>c{i}', f'M110 {y + 40} L110 {y + 62}', True, 'analysts', 'done' if i == 0 else None, (140, y + 55))
    if i < 3:
        edge(f'c{i}>a{i + 1}', f'M110 {y + 98} L110 {y + 120}', False, 'analysts')
edge('c3>bull', 'M200 492 L440 492 L440 162 L470 162', False, 'debate')

node('bull', 470, 140, 160, 44, 'bull', 'Bull Researcher', 'debate')
node('bear', 470, 300, 160, 44, 'bear', 'Bear Researcher', 'debate')
node('rm', 690, 215, 170, 54, 'judge', 'Research Manager', 'debate')
edge('bull>bear', 'M520 184 L520 300', True, 'debate')
edge('bear>bull', 'M580 300 L580 184', True, 'debate', 'take turns', (550, 248))
edge('bull>rm', 'M630 162 C660 162 660 236 690 236', True, 'debate')
edge('bear>rm', 'M630 322 C660 322 660 250 690 250', True, 'debate', 'count ≥ 2n', (666, 296))

node('trader', 695, 400, 160, 44, 'trader', 'Trader', 'risk')
edge('rm>trader', 'M775 269 L775 400', False, 'risk')
node('risky', 895, 400, 140, 44, 'risk', 'Risky Analyst', 'risk')
node('safe', 1095, 400, 140, 44, 'risk', 'Safe Analyst', 'risk')
node('neutral', 995, 270, 140, 44, 'risk', 'Neutral Analyst', 'risk')
node('judge', 990, 135, 150, 54, 'judge', 'Risk Judge', 'risk')
node('end', 1025, 40, 80, 28, 'end', 'END', 'risk')
edge('trader>risky', 'M855 422 L895 422', False, 'risk')
edge('risky>safe', 'M1035 422 L1095 422', True, 'risk')
edge('safe>neutral', 'M1145 400 L1105 314', True, 'risk')
edge('neutral>risky', 'M1025 314 L985 400', True, 'risk', 'in turn', (1065, 372))
edge('neutral>judge', 'M1065 270 L1065 189', True, 'risk')
edge('risky>judge', 'M910 400 L910 162 L990 162', True, 'risk', 'count ≥ 3n', (902, 290))
edge('safe>judge', 'M1225 400 L1225 162 L1140 162', True, 'risk')
edge('judge>end', 'M1065 135 L1065 68', False, 'risk')

DEEP = {'rm', 'judge'}  # the two nodes that use the deep-thinking model


def svg(lit):
    """The drawing with the parts in `lit` lit (all of it when lit is None), the rest dimmed."""
    on = lambda part: lit is None or part in lit  # noqa: E731
    out = [
        f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {W} {H}" width="{W}" height="{H}" '
        f'font-family="Manuscript CM, Times New Roman, serif">',
        FONT_FACES,
        f'<rect width="{W}" height="{H}" fill="{GROUND}"/>',
        '<defs>',
    ]
    for name, colour in (('a', EDGE), ('l', LIT)):
        out.append(
            f'<marker id="{name}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto">'
            f'<path d="M0 0 L10 5 L0 10 z" fill="{colour}"/></marker>'
        )
    out.append('</defs>')
    for d, conditional, part, label, at, _ in EDGES:
        colour, mark = (LIT, 'l') if lit and part in lit else (EDGE, 'a')
        dash = ' stroke-dasharray="6 5"' if conditional else ''
        out.append(
            f'<path d="{d}" fill="none" stroke="{colour}" stroke-width="1.8"{dash} marker-end="url(#{mark})" '
            f'opacity="{1 if on(part) else 0.22}"/>'
        )
        if label:
            x, y = at
            anchor = 'end' if label.startswith('count ≥ 3') else 'middle'
            out.append(
                f'<text x="{x}" y="{y}" font-size="12" fill="{DIM_TEXT}" text-anchor="{anchor}" '
                f'opacity="{1 if on(part) else 0.22}">{label}</text>'
            )
    for nid, (x, y, w, h, kind, label, part) in NODES.items():
        c = COLOUR[kind]
        op = 1 if on(part) else 0.22
        rx = h / 2 if kind == 'end' else 6
        mono = kind == 'tool'
        out.append(f'<g opacity="{op}">')
        out.append(
            f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{rx}" fill="{c}" fill-opacity="0.14" '
            f'stroke="{c}" stroke-width="{2.2 if nid in DEEP else 1.5}"/>'
        )
        family = ' font-family="Menlo, Consolas, monospace"' if mono else ''
        size = 13 if mono or kind == 'clear' else 15
        weight = ' font-weight="600"' if kind not in ('tool', 'clear') else ''
        ty = y + h / 2 + size * 0.35 - (7 if nid in DEEP else 0)
        out.append(
            f'<text x="{x + w / 2}" y="{ty}" font-size="{size}"{family}{weight} '
            f'fill="{TEXT if kind != "clear" else DIM_TEXT}" text-anchor="middle">{label}</text>'
        )
        if nid in DEEP:
            out.append(
                f'<text x="{x + w / 2}" y="{y + h - 9}" font-size="11" fill="{COLOUR["judge"]}" '
                f'text-anchor="middle">deep-thinking model</text>'
            )
        out.append('</g>')
    # the key
    out.append(f'<g font-size="12" fill="{DIM_TEXT}">')
    out.append(f'<path d="M470 520 L510 520" stroke="{EDGE}" stroke-width="1.8" marker-end="url(#a)"/>')
    out.append('<text x="520" y="524">add_edge: always the same next node</text>')
    out.append(f'<path d="M790 520 L830 520" stroke="{EDGE}" stroke-width="1.8" stroke-dasharray="6 5" marker-end="url(#a)"/>')
    out.append('<text x="840" y="524">add_conditional_edges: a function picks the next node</text>')
    out.append('</g>')
    out.append('</svg>')
    return '\n'.join(out)


if __name__ == '__main__':
    for name, lit in (('all', None), ('analysts', {'analysts'}), ('debate', {'debate'}), ('risk', {'risk'})):
        path = OUT / f'tradingagents-graph-{name}.svg'
        path.write_text(svg(lit))
        print(path.relative_to(OUT.parent.parent.parent))
    where = {
        'view': [W, H],
        'nodes': {nid: [x, y, w, h] for nid, (x, y, w, h, *_) in NODES.items()},
        'edges': {ends: {'path': d, 'conditional': conditional} for d, conditional, _, _, _, ends in EDGES},
    }
    path = OUT / 'tradingagents-graph.json'
    path.write_text(json.dumps(where, indent=1) + '\n')
    print(path.relative_to(OUT.parent.parent.parent))
