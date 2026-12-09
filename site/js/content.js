/*
 * content.js: structured content. Text lives in the dictionaries (site/i18n);
 * this file only holds order, ids and facts that are the same in every language.
 * To add a project: add an entry here and its "projects.pNN.title" key to all four dictionaries.
 */

/* Completed subjects in two unlabelled columns: mathematics, then programming and data.
   Order inside each column is set by the author. */
export const SUBJECT_GROUPS = [
  ['linalg', 'calc1', 'calc2', 'discrete', 'statistics', 'advstats'],
  ['ads', 'databases', 'oop', 'webdev', 'iml']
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
  { name: 'OTE entertainment', descKey: 'club.ote.desc', year: '2024', roleKey: 'role.member' },
  { name: 'IDC KBTU', descKey: 'club.idc.desc', year: '2025', roleKey: 'role.member' },
  { name: 'Shade', descKey: 'club.shade.desc', year: '2026', roleKey: 'role.headSmm' }
];

/*
 * Interests. Each button opens a panel with an intro line and either items
 * (a translated title and text) or groups of artists (names are not translated).
 */
export const INTERESTS = [
  {
    id: 'ml', key: 'interest.ml', icon: 'spark', introKey: 'interest.ml.intro',
    items: [
      { titleKey: 'interest.ml.kd.title', textKey: 'interest.ml.kd.text' },
      { titleKey: 'interest.ml.rsi.title', textKey: 'interest.ml.rsi.text' },
      { titleKey: 'interest.ml.rl.title', textKey: 'interest.ml.rl.text' }
    ]
  },
  {
    id: 'films', key: 'interest.films', icon: 'film', introKey: 'interest.films.intro',
    items: [
      { titleKey: 'interest.films.gits.title', textKey: 'interest.films.gits.text' },
      { titleKey: 'interest.films.lock.title', textKey: 'interest.films.lock.text' },
      { titleKey: 'interest.films.departures.title', textKey: 'interest.films.departures.text' }
    ]
  },
  {
    id: 'music', key: 'interest.music', icon: 'music', introKey: 'interest.music.intro',
    groups: [
      { titleKey: 'interest.music.us', artists: ['Ye (Kanye West)', 'Drake', 'Playboi Carti'] },
      { titleKey: 'interest.music.ru', artists: ['Platina', 'Slava KPSS', 'LIL KRYSTALLL'] },
      { titleKey: 'interest.music.alt', artists: ['Tame Impala', 'Crystal Castles'] }
    ]
  },
  {
    id: 'ufc', key: 'interest.ufc', icon: 'glove', introKey: 'interest.ufc.intro', noteKey: 'interest.ufc.asof',
    items: [
      { titleKey: 'interest.ufc.volk.title', textKey: 'interest.ufc.volk.text' },
      { titleKey: 'interest.ufc.merab.title', textKey: 'interest.ufc.merab.text' },
      { titleKey: 'interest.ufc.strickland.title', textKey: 'interest.ufc.strickland.text' }
    ]
  }
];
