/*
 * pages/education.js: renders the completed subjects (FR-04) as two lists
 * side by side: mathematics on the left, programming and data on the right.
 */
import { h } from '../dom.js';
import { SUBJECT_GROUPS } from '../content.js';

export function init() {
  const host = document.getElementById('subject-columns');
  if (!host) return;

  host.replaceChildren(...SUBJECT_GROUPS.map((group) => h('ul', { class: 'subject-list' },
    group.map((id) => h('li', { class: 'subject' },
      h('h3', { class: 'subject-name', dataset: { i18n: `subjects.${id}.name` } }),
      h('p', { class: 'subject-desc', dataset: { i18n: `subjects.${id}.desc` } })
    ))
  )));
}
