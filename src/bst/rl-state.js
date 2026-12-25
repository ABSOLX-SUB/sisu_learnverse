import { jobs } from './course.js';
import { book } from './survey-course.js';

// Grade 12 practical 07. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 7);
// Lesson level book. Readings and reduced levels are in centimetres.
export { book };
const [atA, atX, atB] = book;
export const datum = atA.rl;
export const sightLine = atA.rl + atA.reading;
export const order = [
  'intro',
  'level',
  'sightA',
  'hi',
  'sightX',
  'change',
  'rlX',
  'sightB',
  'fall',
  'rlB',
  'check',
  'won',
  'free',
];
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const sums = ['hi', 'rlX', 'fall', 'rlB'];
const near = (v, start) => ({ min: v - 15, max: v + 15, step: 1, start, unit: 'm' });
export const dials = {
  sightA: near(atA.reading, atA.reading - 10),
  sightX: near(atX.reading, atX.reading + 10),
  sightB: near(atB.reading, atB.reading - 10),
  hi: { min: 9900, max: 10300, step: 10, start: 10000, unit: 'm' },
  rlX: { min: 9800, max: 10300, step: 10, start: 9900, unit: 'm' },
  fall: { min: 0, max: 300, step: 10, start: 50, unit: 'm' },
  rlB: { min: 9800, max: 10300, step: 10, start: 10200, unit: 'm' },
};
// Free practice changes how far the ground at X stands above A, in centimetres.
export const range = { min: -100, max: 120, step: 10 };
const options = { change: ['cFall', 'cBig', 'cRise'], check: ['kPlus', 'kMinus', 'kFall'] };
const answers = { change: 'cRise', check: 'kMinus' };
export const choices = (stage) => options[stage] || [];
export const station = (stage) => ({ sightA: 'A', sightX: 'X', sightB: 'B' })[stage] || null;

export const initial = () => ({
  stage: 'intro',
  tilt: -4,
  aim: null,
  sharp: false,
  lift: atX.rl - atA.rl, // height of the ground at X above A
  log: { A: null, X: null, B: null },
  guess: 0,
  miss: null,
  warn: '',
  errors: 0,
});
export const sighting = (s) => !!station(s.stage) || s.stage === 'free';
export const done = (s) => s.stage === 'won' || s.stage === 'free';
// Height of the ground at a station above A.
export const height = (s, at) => (at === 'A' ? 0 : at === 'X' ? s.lift : atB.rl - atA.rl);
// Middle-wire staff reading. Higher ground gives a smaller reading.
export const reading = (s, at) => atA.reading - height(s, at);
export const level = (s, at) => datum + height(s, at);
export function answer(s, stage) {
  return {
    sightA: atA.reading,
    sightX: atX.reading,
    sightB: atB.reading,
    hi: sightLine,
    rlX: atX.rl,
    fall: -atB.change,
    rlB: atB.rl,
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
    if (key === 'aimA' || key === 'aimX' || key === 'aimB') {
      const to = key[3];
      if (s.aim !== to) s.sharp = false;
      s.aim = to;
    } else if (key === 'focus') {
      if (!s.aim) return fail('noaim');
      s.sharp = true;
    } else if (key === 'set') {
      if (free) s.lift = clamp(value, range);
      else {
        s.guess = clamp(value, dials[k]);
        s.warn = '';
      }
      return;
    } else if (key === 'book' && !free) {
      if (!s.aim) return fail('noaim');
      if (s.aim !== station(k)) return fail('wrongstaff', true);
      if (!s.sharp) return fail('blur', true);
      if (!check()) return;
      s.log[s.aim] = reading(s, s.aim);
      go();
    } else return;
  } else if (sums.includes(k)) {
    if (key === 'set') {
      s.guess = clamp(value, dials[k]);
      s.warn = '';
      return;
    }
    if (key !== 'check' || !check()) return;
    go();
  } else if (options[k]) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) return fail(key, true);
    go();
  } else if (k === 'won' && key === 'explore') Object.assign(s, { stage: 'free', aim: null, sharp: false });
  else return;
  s.warn = '';
  s.miss = null;
}
