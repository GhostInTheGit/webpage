/*
 * pages/home.js: the "graph view" on the home page, an original take on a
 * note-graph. Page nodes are real links; small nodes are topics. Two layouts:
 * wide (landscape) and narrow (portrait), so labels stay readable on phones.
 * Edges draw in once on load when motion is allowed (FR-13).
 */
import { s } from '../dom.js';
import { pageUrl } from '../layout.js';
import { apply } from '../i18n.js';

/* kind: center | page (link) | leaf (topic) */
const NODES = [
  { id: 'me', kind: 'center', key: 'graph.me' },
  { id: 'education', kind: 'page', key: 'nav.education', href: 'education.html' },
  { id: 'work', kind: 'page', key: 'nav.work', href: 'work.html' },
  { id: 'beyond', kind: 'page', key: 'nav.beyond', href: 'beyond.html' },
  { id: 'contact', kind: 'page', key: 'nav.contact', href: 'contact.html' },
  { id: 'ml', kind: 'leaf', key: 'graph.ml' },
  { id: 'kbtu', kind: 'leaf', key: 'graph.kbtu' },
  { id: 'alfa', kind: 'leaf', key: 'graph.alfa' },
  { id: 'projects', kind: 'leaf', key: 'graph.projects' },
  { id: 'films', kind: 'leaf', key: 'interest.films' },
  { id: 'music', kind: 'leaf', key: 'interest.music' },
  { id: 'ufc', kind: 'leaf', key: 'interest.ufc' },
  { id: 'github', kind: 'leaf', key: 'contact.github.label' },
  { id: 'linkedin', kind: 'leaf', key: 'contact.linkedin.label' }
];

const EDGES = [
  ['me', 'education'], ['me', 'work'], ['me', 'beyond'], ['me', 'contact'], ['me', 'ml'],
  ['education', 'kbtu'], ['work', 'alfa'], ['work', 'projects'], ['projects', 'ml'],
  ['beyond', 'films'], ['beyond', 'music'], ['beyond', 'ufc'],
  ['contact', 'github'], ['contact', 'linkedin']
];

const LAYOUTS = {
  wide: {
    viewBox: [640, 360],
    pos: {
      me: [320, 180], education: [165, 105], work: [480, 105], beyond: [480, 265], contact: [165, 265],
      ml: [320, 48], kbtu: [52, 150], alfa: [596, 165], projects: [590, 48],
      films: [600, 245], music: [585, 318], ufc: [395, 318], github: [52, 318], linkedin: [232, 325]
    }
  },
  narrow: {
    viewBox: [360, 460],
    anchorEdges: true,
    pos: {
      me: [180, 238], education: [78, 150], work: [282, 150], beyond: [282, 338], contact: [78, 338],
      ml: [180, 66], kbtu: [36, 246], alfa: [322, 246], projects: [298, 52],
      films: [330, 425], music: [250, 432], ufc: [178, 420], github: [40, 425], linkedin: [116, 432]
    }
  }
};

const RADIUS = { center: 11, page: 8, leaf: 5 };
const DELAY = { center: 0, page: 140, leaf: 360 };

export function init() {
  const host = document.getElementById('graph');
  if (!host) return;
  const narrow = matchMedia('(max-width: 560px)');
  const render = () => {
    host.querySelector('svg')?.remove();
    host.prepend(build(narrow.matches ? LAYOUTS.narrow : LAYOUTS.wide));
    apply(host);
  };
  render();
  narrow.addEventListener('change', render);
}

function build(layout) {
  const [w, hgt] = layout.viewBox;
  const svg = s('svg', { viewBox: `0 0 ${w} ${hgt}`, role: 'group', dataset: { i18nAttr: 'aria-label:graph.label' } });
  const edgeLayer = s('g', { 'aria-hidden': 'true' });
  const nodeLayer = s('g');
  const byId = Object.fromEntries(NODES.map((n) => [n.id, n]));

  for (const [a, b] of EDGES) {
    const [x1, y1] = layout.pos[a];
    const [x2, y2] = layout.pos[b];
    const line = s('line', { class: 'edge', x1, y1, x2, y2, dataset: { a, b } });
    line.style.setProperty('--len', Math.ceil(Math.hypot(x2 - x1, y2 - y1)));
    line.style.setProperty('--delay', `${Math.max(DELAY[byId[a].kind], DELAY[byId[b].kind]) - 80}ms`);
    edgeLayer.append(line);
  }

  for (const node of NODES) {
    const [x, y] = layout.pos[node.id];
    const r = RADIUS[node.kind];
    const parts = [];
    if (node.kind === 'center') parts.push(s('circle', { class: 'halo', cx: x, cy: y, r: r + 9 }));
    if (node.kind === 'page') parts.push(s('circle', { class: 'focus-ring', cx: x, cy: y, r: r + 5 }));
    parts.push(s('circle', { class: 'node-dot', cx: x, cy: y, r }));
    // Labels near the left/right edge are anchored inwards so long words are never cut off.
    let anchor = 'middle';
    let lx = x;
    if (layout.anchorEdges && x > w * 0.72) { anchor = 'end'; lx = x + r; }
    else if (layout.anchorEdges && x < w * 0.28) { anchor = 'start'; lx = x - r; }
    parts.push(s('text', { class: 'node-label', x: lx, y: y + r + 16, 'text-anchor': anchor, dataset: { i18n: node.key } }));

    const attrs = { class: `node is-${node.kind}`, dataset: { id: node.id } };
    let el;
    if (node.href) {
      el = s('a', { ...attrs, href: pageUrl(node.href) }, parts);
    } else {
      el = s('g', { ...attrs, 'aria-hidden': node.kind === 'leaf' ? 'true' : null }, parts);
    }
    el.style.setProperty('--delay', `${DELAY[node.kind]}ms`);
    el.addEventListener('mouseenter', () => highlight(svg, node.id));
    el.addEventListener('mouseleave', () => highlight(svg, null));
    el.addEventListener('focus', () => highlight(svg, node.id));
    el.addEventListener('blur', () => highlight(svg, null));
    nodeLayer.append(el);
  }

  svg.append(edgeLayer, nodeLayer);
  return svg;
}

function highlight(svg, id) {
  const graph = svg.closest('.graph');
  graph.classList.toggle('is-hovering', Boolean(id));
  for (const edge of svg.querySelectorAll('.edge')) {
    edge.classList.toggle('is-lit', Boolean(id) && (edge.dataset.a === id || edge.dataset.b === id));
  }
}
