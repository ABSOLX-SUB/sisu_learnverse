import { jobs } from './course.js';
import { clarity, waterCourse } from './water-course.js';

// Grade 12 practical 10. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 10);
// Turbidity readings, dial ranges and answers come from the existing lesson.
export { clarity };
const lesson = waterCourse((en) => en)[10].steps;
export const dials = { volume: lesson[0].dial, mass: lesson[2].dial, percent: lesson[5].dial };
export const right = { volume: lesson[0].answer, mass: lesson[2].answer, percent: lesson[5].answer };
export const order = ['intro', 'split', 'filter', 'cloth', 'dose', 'stir', 'still', 'settle', 'percent', 'conclude', 'won', 'free'];
const options = {
  cloth: ['all', 'fines', 'evap'],
  still: ['calm', 'stirMore', 'shake'],
  conclude: ['safe', 'aLower', 'bClear'],
};
const answers = { cloth: 'fines', still: 'calm', conclude: 'bClear' };
export const choices = (stage) => options[stage] || [];
// Seconds each animation takes, compressed from the real process.
export const time = { filter: 3, stir: 2.5, settle: 5 };
export const range = { min: 0, max: 100, step: 5 };

export const initial = () => ({
  stage: 'intro',
  volume: dials.volume.start,
  mass: dials.mass.start,
  answer: dials.percent.start,
  f: 0, // share of A that has passed through the cloth
  filtering: false,
  m: 0, // stirring progress in B
  stirring: false,
  p: 0, // settling progress in B
  log: { A: null, B: null },
  read: 'start', // sample the turbidity meter last measured
  miss: null,
  warn: '',
  errors: 0,
});
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const poured = (s) => past(s, 'split');
export const dosed = (s) => past(s, 'dose');
const ease = (p) => 1 - (1 - p) ** 2;
// Turbidity of each portion in NTU as the work proceeds.
export const ntuA = (s) => Math.round(clarity.start - (clarity.start - clarity.cloth) * s.f);
export const ntuB = (s) => Math.round(clarity.start - (clarity.start - clarity.settled) * ease(s.p));
export const shown = (s) => (s.read === 'A' ? ntuA(s) : s.read === 'B' ? ntuB(s) : clarity.start);
export const drop = (from, to) => Math.round(((from - to) / from) * 100);
// True while something on the bench is still moving.
export const busy = (s) =>
  (s.stage === 'filter' && s.filtering && s.f < 1) || (s.stage === 'stir' && s.stirring) || (s.stage === 'settle' && s.p < 1);
export const stars = (errors) => 3 - Math.min(2, errors);
const clamp = (v, { min, max, step }) =>
  Math.min(max, Math.max(min, Math.round((+v || 0) / step) * step));

export function advance(s, key, val) {
  const go = () => (s.stage = order[order.indexOf(s.stage) + 1]);
  // A dial answer. The same wrong value twice in a row is charged once.
  const dial = (field, name) => {
    if (s[field] === right[name]) return (s.miss = null), true;
    if (s.miss !== s[field]) s.errors++;
    s.miss = s[field];
    s.warn = name + (s[field] > right[name] ? 'High' : 'Low');
    return false;
  };
  const k = s.stage;
  if (key === 'tick') {
    if (k === 'filter' && s.filtering) s.f = Math.min(1, s.f + val / time.filter);
    else if (k === 'stir' && s.stirring) {
      s.m = Math.min(1, s.m + val / time.stir);
      if (s.m === 1) go();
    } else if (k === 'settle') s.p = Math.min(1, s.p + val / time.settle);
    if (s.warn === 'early' && !busy(s)) s.warn = '';
    return;
  }
  if (key === 'set') {
    if (k === 'split') s.volume = clamp(val, dials.volume);
    else if (k === 'dose') s.mass = clamp(val, dials.mass);
    else if (k === 'percent') s.answer = clamp(val, dials.percent);
    else if (k === 'free') s.p = clamp(val, range) / 100;
    else return;
    s.warn = '';
    return;
  }
  if (k === 'intro') {
    if (key !== 'start') return;
    go();
  } else if (k === 'split') {
    if (key !== 'pour' || !dial('volume', 'volume')) return;
    go();
  } else if (k === 'filter') {
    if (key === 'filter') {
      if (s.filtering) return;
      s.filtering = true;
    } else if (key === 'readA') {
      if (!s.filtering) return void (s.warn = 'nofilter');
      if (s.f < 1) return void (s.warn = 'early');
      s.log.A = ntuA(s);
      s.read = 'A';
      go();
    } else return;
  } else if (k === 'dose') {
    if (key !== 'add' || !dial('mass', 'mass')) return;
    go();
  } else if (k === 'stir') {
    if (key !== 'stir' || s.stirring) return;
    s.stirring = true;
  } else if (k === 'settle') {
    if (key !== 'readB') return;
    if (s.p < 1) return void (s.warn = 'early');
    s.log.B = ntuB(s);
    s.read = 'B';
    go();
  } else if (k === 'percent') {
    if (key !== 'check' || !dial('answer', 'percent')) return;
    go();
  } else if (options[k]) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) {
      if (s.warn !== key) s.errors++;
      s.warn = key;
      return;
    }
    go();
  } else if (k === 'won' && key === 'explore') {
    s.stage = 'free';
    s.read = 'B';
  } else return;
  s.warn = '';
}
