/*
 * pages/beyond.js: clubs and interests (FR-05).
 */
import { h, icon } from '../dom.js';
import { CLUBS, INTERESTS } from '../content.js';

export function init() {
  document.getElementById('club-list')?.replaceChildren(...CLUBS.map((club) => h('li', { class: 'club' },
    h('span', { class: 'club-name', lang: 'en' }, club.name),
    h('span', { class: 'club-role', dataset: { i18n: club.roleKey } })
  )));

  document.getElementById('interest-list')?.replaceChildren(...INTERESTS.map((item) => h('li', { class: 'interest' },
    icon(item.icon),
    h('span', { dataset: { i18n: item.key } })
  )));
}
