import { jobs } from './course.js';
import { chain, diagonal, plotArea } from './survey-course.js';

// Grade 12 practical 06. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 6);
// Lesson plot. AB and BC are `leg` metres and meet at 90°. E and D stand `offset` metres
// from the baseline AC, opposite chainages `e` and `d`.
export { chain, diagonal };
export const order = ['intro', 'diag', 'offE', 'offD', 'tri', 'top', 'total', 'won', 'free'];
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const dials = {
  offE: { min: 0, max: 14, step: 1, start: 8, unit: 'm' },
  offD: { min: 0, max: 14, step: 1, start: 4, unit: 'm' },
  tri: { min: 0, max: 120, step: 5, start: 30, unit: 'm²' },
};
// Free practice changes the offset length in metres.
export const range = { min: 2, max: 6, step: 0.5 };
const options = {
  diag: ['dSide', 'dSum', 'dRoot'],
  top: ['tSum', 'tFull', 'tRect'],
  total: ['aTri', 'aAll', 'aTwice'],
};
const answers = { diag: 'dRoot', top: 'tSum', total: 'aAll' };
export const choices = (stage) => options[stage] || [];
export const target = (stage) => (stage === 'offE' ? 'E' : stage === 'offD' ? 'D' : null);
const chainage = { E: chain.e, D: chain.d };

export const initial = () => ({
  stage: 'intro',
  laid: false, // the chain lies along AC once the diagonal is known
  offset: chain.offset,
  log: { E: null, D: null },
  guess: 0,
  miss: null,
  warn: '',
  errors: 0,
});
export const done = (s) => s.stage === 'won' || s.stage === 'free';
const round = (v, n = 2) => Math.round(v * 10 ** n) / 10 ** n;
// Tape from a corner rod to the peg at `peg` metres along AC. The offset is the tape at 90°.
export function tape(s, to, peg = s.guess) {
  const along = chainage[to] - peg;
  return {
    length: round(Math.hypot(along, s.offset)),
    angle: Math.round((Math.atan2(s.offset, along) * 180) / Math.PI),
  };
}
export function areas(s) {
  const tri = chain.leg ** 2 / 2,
    total = plotArea({ ...chain, offset: s.offset });
  return { tri, top: round(total - tri), total: round(total) };
}
export const answer = (s, stage) => ({ offE: chain.e, offD: chain.d, tri: areas(s).tri })[stage];
export const stars = (errors) => 3 - Math.min(2, errors);
const clamp = (v, { min, max, step }) =>
  Math.min(max, Math.max(min, Math.round((+v || 0) / step) * step));

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const go = () => {
    s.stage = order[order.indexOf(s.stage) + 1];
    if (dials[s.stage]) s.guess = dials[s.stage].start;
  };
  const k = s.stage;
  if (k === 'intro') {
    if (key !== 'start') return;
    go();
  } else if (options[k]) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) return fail(key, true);
    if (k === 'diag') s.laid = true;
    go();
  } else if (dials[k]) {
    if (key === 'set') {
      s.guess = clamp(value, dials[k]);
      s.warn = ''; // the old hint no longer describes the new value
      return;
    }
    if (key !== 'check') return;
    const right = answer(s, k);
    if (s.guess !== right) {
      // The same wrong value twice in a row is charged once.
      if (s.miss !== s.guess) s.errors++;
      s.miss = s.guess;
      s.warn = target(k) ? (s.guess < right ? 'before' : 'beyond') : s.guess > right ? 'triHigh' : 'triLow';
      return;
    }
    const to = target(k);
    if (to) s.log[to] = { at: s.guess, offset: tape(s, to).length };
    go();
  } else if (k === 'won' && key === 'explore') s.stage = 'free';
  else if (k === 'free' && key === 'set') {
    s.offset = clamp(value, range);
    return;
  } else return;
  s.warn = '';
  s.miss = null;
}
