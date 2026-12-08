/*
 * pages/work.js: project list with a stage filter (FR-06).
 * Filter buttons use aria-pressed; the visible count is announced politely.
 */
import { h } from '../dom.js';
import { t, onChange } from '../i18n.js';
import { PROJECTS, STAGES } from '../content.js';

let active = 'all';

export function init() {
  const list = document.getElementById('project-list');
  const filters = document.getElementById('project-filters');
  if (!list || !filters) return;

  list.replaceChildren(...PROJECTS.map((p) => {
    const stage = STAGES.find((s) => s.id === p.stage);
    const title = h('h3', { class: 'project-title', dataset: { i18n: `projects.p${p.num}.title` } });
    return h('li', { class: 'project', dataset: { stage: p.stage } },
      h('span', { class: 'project-num', 'aria-hidden': 'true' }, `#${p.num}`),
      p.url
        ? h('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer' }, title)
        : title,
      h('span', { class: `badge stage-${p.stage}`, dataset: { i18n: stage.key } })
    );
  }));

  const counts = Object.fromEntries(STAGES.map((s) => [s.id, PROJECTS.filter((p) => p.stage === s.id).length]));
  const options = [{ id: 'all', key: 'work.filter.all', n: PROJECTS.length }, ...STAGES.map((s) => ({ ...s, n: counts[s.id] }))];

  filters.replaceChildren(...options.map((o) => h('button', {
    class: 'filter-btn', type: 'button',
    'aria-pressed': String(o.id === active),
    disabled: o.n === 0,
    dataset: { filter: o.id },
    onclick: () => setFilter(o.id)
  }, h('span', { dataset: { i18n: o.key } }), h('span', { class: 'n' }, String(o.n)))));

  onChange(updateCount);
}

function setFilter(id) {
  active = id;
  for (const button of document.querySelectorAll('#project-filters .filter-btn')) {
    button.setAttribute('aria-pressed', String(button.dataset.filter === id));
  }
  for (const row of document.querySelectorAll('#project-list .project')) {
    row.hidden = id !== 'all' && row.dataset.stage !== id;
  }
  updateCount();
}

function updateCount() {
  const el = document.getElementById('project-count');
  if (!el) return;
  const shown = document.querySelectorAll('#project-list .project:not([hidden])').length;
  el.textContent = t('work.filter.count', { n: shown, total: PROJECTS.length });
}
