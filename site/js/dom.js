/*
 * dom.js: tiny helpers to build elements safely (text is always set as
 * text nodes, never parsed as HTML) and a set of hand-drawn line icons.
 */
const SVG_NS = 'http://www.w3.org/2000/svg';

/**
 * h('a', { class: 'x', href: '#', dataset: { i18n: 'nav.home' } }, 'text', childNode)
 * Attributes with null/false values are skipped; functions named onX become listeners.
 */
export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  setProps(el, props);
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

export function s(tag, props = {}, ...children) {
  const el = document.createElementNS(SVG_NS, tag);
  setProps(el, props);
  for (const child of children.flat()) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

function setProps(el, props) {
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue;
    if (key === 'class') el.setAttribute('class', value);
    else if (key === 'dataset') Object.assign(el.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') el.addEventListener(key.slice(2).toLowerCase(), value);
    else el.setAttribute(key, value === true ? '' : String(value));
  }
}

/* 24x24 stroke icons drawn for this site (no icon library, no licence needed). */
const ICONS = {
  home: ['M4 11 12 4l8 7', 'M6 9.5V20h4.5v-5.5h3V20H18V9.5'],
  book: ['M5 4.5h10.5A2.5 2.5 0 0 1 18 7v12.5H7.5A2.5 2.5 0 0 1 5 17z', 'M5 17a2.5 2.5 0 0 1 2.5-2.5H18', 'M9 8h5'],
  briefcase: ['M4 8h16v11H4z', 'M9 8V5.5h6V8', 'M4 13h16'],
  spark: ['M12 3.5l1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z', 'M18.5 16.5l.7 1.8 1.8.7-1.8.7-.7 1.8-.7-1.8-1.8-.7 1.8-.7z'],
  mail: ['M4 6h16v12H4z', 'M4.5 7l7.5 6 7.5-6'],
  menu: ['M4 7h16', 'M4 12h16', 'M4 17h16'],
  sidebar: ['M4 5h16v14H4z', 'M9.5 5v14'],
  close: ['M6 6l12 12', 'M18 6 6 18'],
  sun: ['M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7z', 'M12 3v2', 'M12 19v2', 'M3 12h2', 'M19 12h2', 'M5.6 5.6 7 7', 'M17 17l1.4 1.4', 'M5.6 18.4 7 17', 'M17 7l1.4-1.4'],
  moon: ['M19.5 14.5A7.5 7.5 0 0 1 9.5 4.5a7.5 7.5 0 1 0 10 10z'],
  photo: ['M4 6h16v12H4z', 'M4 15.5l4.5-4 3.5 3 2.5-2 5.5 4.5', 'M15.5 9.5h.01'],
  flag: ['M6 20V4.5', 'M6 5h10l-1.8 3.5L16 12H6'],
  external: ['M14 5h5v5', 'M19 5l-8 8', 'M17 14v5H5V7h5'],
  film: ['M5 4h14v16H5z', 'M8 4v16', 'M16 4v16', 'M5 8h3', 'M5 12h3', 'M5 16h3', 'M16 8h3', 'M16 12h3', 'M16 16h3'],
  music: ['M9 17.5V6l10-2v11.5', 'M9 17.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z', 'M19 15.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z'],
  glove: ['M7 11V7.5A2.5 2.5 0 0 1 9.5 5H14a3 3 0 0 1 3 3v4.5a5 5 0 0 1-5 5h-1.5A3.5 3.5 0 0 1 7 14z', 'M7 11h4a1.5 1.5 0 0 1 0 3H8.5', 'M9 17.5V20h7v-3']
};

export function icon(name) {
  const svg = s('svg', { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', 'stroke-width': '1.7', 'stroke-linecap': 'round', 'stroke-linejoin': 'round', 'aria-hidden': 'true', focusable: 'false' });
  for (const d of ICONS[name] || []) svg.append(s('path', { d }));
  return svg;
}
