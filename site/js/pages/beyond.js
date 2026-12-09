/*
 * pages/beyond.js: clubs and interests (FR-05).
 *
 * Interests are toggle buttons (aria-expanded) that open one shared panel
 * below the list. Pressing the open interest again closes the panel.
 * All text comes from the dictionaries through data-i18n keys.
 */
import { h, icon } from '../dom.js';
import { apply } from '../i18n.js';
import { CLUBS, INTERESTS } from '../content.js';

const PANEL_ID = 'interest-panel';
let openId = null;

export function init() {
  renderClubs();
  renderInterests();
}

function renderClubs() {
  document.getElementById('club-list')?.replaceChildren(...CLUBS.map((club) => h('li', { class: 'club' },
    h('div', { class: 'club-main' },
      h('span', { class: 'club-name', lang: 'en' }, club.name),
      h('span', { class: 'club-desc', dataset: { i18n: club.descKey } })
    ),
    h('div', { class: 'club-meta' },
      h('span', { class: 'club-role', dataset: { i18n: club.roleKey } }),
      h('span', { class: 'club-year' }, club.year)
    )
  )));
}

function renderInterests() {
  const list = document.getElementById('interest-list');
  const panel = document.getElementById(PANEL_ID);
  if (!list || !panel) return;

  list.replaceChildren(...INTERESTS.map((item) => h('li', {},
    h('button', {
      class: 'interest', type: 'button',
      'aria-expanded': 'false', 'aria-controls': PANEL_ID,
      dataset: { interest: item.id },
      onclick: () => toggle(item.id)
    }, icon(item.icon), h('span', { dataset: { i18n: item.key } }))
  )));
}

function toggle(id) {
  openId = openId === id ? null : id;
  for (const button of document.querySelectorAll('#interest-list .interest')) {
    button.setAttribute('aria-expanded', String(button.dataset.interest === openId));
  }
  const panel = document.getElementById(PANEL_ID);
  if (!openId) {
    panel.hidden = true;
    panel.replaceChildren();
    return;
  }
  const item = INTERESTS.find((i) => i.id === openId);
  panel.replaceChildren(...buildPanel(item));
  panel.hidden = false;
  apply(panel);
}

function buildPanel(item) {
  const parts = [
    h('h3', { class: 'interest-panel-title', dataset: { i18n: item.key } }),
    h('p', { class: 'interest-panel-intro', dataset: { i18n: item.introKey } })
  ];
  if (item.items) {
    parts.push(h('ul', { class: 'interest-items' }, item.items.map((entry) => h('li', {},
      h('span', { class: 'interest-item-title', dataset: { i18n: entry.titleKey } }),
      h('span', { class: 'interest-item-text', dataset: { i18n: entry.textKey } })
    ))));
  }
  if (item.groups) {
    parts.push(h('ul', { class: 'interest-items' }, item.groups.map((group) => h('li', {},
      h('span', { class: 'interest-item-title', dataset: { i18n: group.titleKey } }),
      h('span', { class: 'interest-item-text', lang: 'en' }, group.artists.join(', '))
    ))));
  }
  if (item.noteKey) parts.push(h('p', { class: 'interest-note', dataset: { i18n: item.noteKey } }));
  return parts;
}
