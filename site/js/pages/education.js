/*
 * pages/education.js: renders the completed-subjects list (FR-04) and its count.
 */
import { h } from '../dom.js';
import { t, onChange } from '../i18n.js';
import { SUBJECTS } from '../content.js';

export function init() {
  const list = document.getElementById('subject-list');
  const count = document.getElementById('subject-count');
  if (!list) return;

  list.replaceChildren(...SUBJECTS.map((id) => h('li', { class: 'subject' },
    h('h3', { class: 'subject-name', dataset: { i18n: `subjects.${id}.name` } }),
    h('p', { class: 'subject-desc', dataset: { i18n: `subjects.${id}.desc` } })
  )));

  onChange(() => { if (count) count.textContent = t('edu.subjects.count', { n: SUBJECTS.length }); });
}
