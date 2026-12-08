/*
 * content.js: structured content. Text lives in the dictionaries (site/i18n);
 * this file only holds order, ids and facts that are the same in every language.
 * To add a project: add an entry here and its "projects.pNN.title" key to all four dictionaries.
 */

/* Completed subjects in two unlabelled columns: mathematics, then programming and data.
   Order inside each column follows the author's list. */
export const SUBJECT_GROUPS = [
  ['linalg', 'calc1', 'calc2', 'discrete', 'statistics', 'advstats'],
  ['ads', 'databases', 'iml', 'oop', 'webdev']
];

/* Project stages; the order is the filter order. */
export const STAGES = [
  { id: 'progress', key: 'stage.progress' },
  { id: 'concept', key: 'stage.concept' },
  { id: 'published', key: 'stage.published' }
];

/* Projects: number, stage, optional public link (add `url` only when safe to publish). */
export const PROJECTS = [
  { num: 46, stage: 'progress' },
  { num: 47, stage: 'progress' },
  { num: 48, stage: 'progress' },
  { num: 49, stage: 'concept' },
  { num: 50, stage: 'progress' },
  { num: 51, stage: 'progress' },
  { num: 52, stage: 'concept' }
];

/* Clubs: names are proper names and stay the same in every language. */
export const CLUBS = [
  { name: 'OTE entertainment', roleKey: 'role.member' },
  { name: 'IDC KBTU', roleKey: 'role.member' },
  { name: 'Shade', roleKey: 'role.headSmm' }
];

export const INTERESTS = [
  { key: 'interest.ml', icon: 'spark' },
  { key: 'interest.films', icon: 'film' },
  { key: 'interest.music', icon: 'music' },
  { key: 'interest.ufc', icon: 'glove' }
];
