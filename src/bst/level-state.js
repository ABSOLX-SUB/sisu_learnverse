import { jobs } from './course.js';
import { sights, distance } from './survey-course.js';

// Grade 12 practical 05. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 5);
// Lesson staff readings in centimetres. Distances use K = 100 and C = 0.
export { sights };
const [atA, atB] = sights;
export const span = { A: distance(atA), B: distance(atB) };
export const baseRise = atA.middle - atB.middle;
export const order = [
  'intro',
  'level',
  'sightA',
  'distA',
  'sightB',
  'distB',
  'total',
  'rise',
  'gradient',
  'won',
  'free',
];
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const sums = ['distA', 'distB', 'total', 'gradient'];
export const dials = {
  sightA: { min: atA.middle - 15, max: atA.middle + 15, step: 1, start: atA.middle - 10, unit: 'm' },
  sightB: { min: atB.middle - 15, max: atB.middle + 15, step: 1, start: atB.middle - 5, unit: 'm' },
  distA: { min: 0, max: 25, step: 1, start: 5, unit: 'm' },
  distB: { min: 0, max: 25, step: 1, start: 6, unit: 'm' },
  total: { min: 0, max: 40, step: 1, start: 12, unit: 'm' },
  gradient: { min: 0, max: 15, step: 1, start: 2, unit: '%' },
};
// Free practice changes how much the ground rises from A to B, in centimetres.
export const range = { min: -140, max: 200, step: 10 };
const options = ['rFall', 'rRise', 'rBig'];
export const choices = (stage) => (stage === 'rise' ? options : []);
export const station = (stage) => (stage === 'sightA' ? 'A' : stage === 'sightB' ? 'B' : null);

export const initial = () => ({
  stage: 'intro',
  tilt: -4,
  aim: null,
  sharp: false,
  rise: baseRise,
  log: { A: null, B: null },
  guess: 0,
  miss: null,
  warn: '',
  errors: 0,
});
export const sighting = (s) => !!station(s.stage) || s.stage === 'free';
export const done = (s) => s.stage === 'won' || s.stage === 'free';
// The three wire readings on a staff, in centimetres.
export function sight(s, at) {
  if (at === 'A') return { ...atA };
  const middle = atA.middle - s.rise,
    half = span.B / 2;
  return { station: 'B', upper: middle + half, middle, lower: middle - half };
}
export const length = span.A + span.B;
// Percentage gradient from A to B. Centimetres of rise per metre equals per cent.
export const gradient = (s) => Math.round((s.rise / length) * 10) / 10;
export function answer(s, stage) {
  return {
    sightA: atA.middle,
    sightB: atB.middle,
    distA: span.A,
    distB: span.B,
    total: length,
    gradient: baseRise / length,
  }[stage];
}
export const stars = (errors) => 3 - Math.min(2, errors);
const clamp = (v, { min, max, step }) =>
  Math.min(max, Math.max(min, Math.round((+v || 0) / step) * step));

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  // A dial answer. The same wrong value twice in a row is charged once.
  const check = () => {
    const right = answer(s, s.stage);
    if (s.guess === right) return true;
    if (s.miss !== s.guess) s.errors++;
    s.miss = s.guess;
    s.warn = (station(s.stage) ? 'read' : s.stage) + (s.guess > right ? 'High' : 'Low');
    return false;
  };
  const go = () => {
    s.stage = order[order.indexOf(s.stage) + 1];
    if (dials[s.stage]) s.guess = dials[s.stage].start;
  };
  const k = s.stage;
  if (k === 'intro') {
    if (key !== 'start') return;
    go();
  } else if (k === 'level') {
    if (key === 'left' || key === 'right') s.tilt = Math.min(5, Math.max(-5, s.tilt + (key === 'right' ? 1 : -1)));
    else if (key === 'lock') {
      if (s.tilt) return fail('tilted', true);
      go();
    } else return;
  } else if (sighting(s)) {
    const free = k === 'free';
    if (key === 'aimA' || key === 'aimB') {
      const to = key[3];
      if (s.aim !== to) s.sharp = false;
      s.aim = to;
    } else if (key === 'focus') {
      if (!s.aim) return fail('noaim');
      s.sharp = true;
    } else if (key === 'set') {
      if (free) s.rise = clamp(value, range);
      else s.guess = clamp(value, dials[k]);
      return;
    } else if (key === 'book' && !free) {
      if (!s.aim) return fail('noaim');
      if (s.aim !== station(k)) return fail('wrongstaff', true);
      if (!s.sharp) return fail('blur', true);
      if (!check()) return;
      s.log[s.aim] = sight(s, s.aim);
      go();
    } else return;
  } else if (sums.includes(k)) {
    if (key === 'set') {
      s.guess = clamp(value, dials[k]);
      return;
    }
    if (key !== 'check' || !check()) return;
    go();
  } else if (k === 'rise') {
    if (!options.includes(key)) return;
    if (key !== 'rRise') return fail(key, true);
    go();
  } else if (k === 'won' && key === 'explore') Object.assign(s, { stage: 'free', aim: null, sharp: false });
  else return;
  s.warn = '';
  s.miss = null;
}
