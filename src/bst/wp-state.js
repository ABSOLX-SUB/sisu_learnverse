import { jobs } from './course.js';
import { phPairs, buffers, waterCourse } from './water-course.js';

// Grade 12 practical 09. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 9);
// Buffer order, starting errors, paper matches and meter readings come from the existing lesson.
export { phPairs };
const lesson = waterCourse((en) => en)[9].steps;
const round = (v) => Math.round(v * 10) / 10;
export const refs = buffers.map((v) => 'b' + v); // b7, b4, b11 in calibration order
export const value = Object.fromEntries(buffers.map((v) => ['b' + v, v]));
const drift = Object.fromEntries(buffers.map((v, i) => ['b' + v, round(lesson[i].dial.start - v)]));
export const before = Object.fromEntries(refs.map((b) => [b, round(value[b] + drift[b])]));
export const names = phPairs.map((p) => p.sample);
const pair = Object.fromEntries(phPairs.map((p) => [p.sample, p]));
export const scale = [4, 5, 6, 7, 8, 9, 10]; // numbered colours on the paper chart
export const gap = round(Math.abs(pair.B.paper - pair.B.meter));
export const dial = lesson[5].dial;
export const settleTime = 2; // seconds for the display, compressed from a real probe
export const calStages = refs.map((b) => 'cal' + b.slice(1));
export const order = ['intro', ...calStages, 'carry', 'measure', 'diff', 'alone', 'which', 'won', 'free'];
const options = {
  carry: ['wipe', 'blot', 'direct'],
  alone: ['lower', 'higher', 'test'],
  which: ['isA', 'isB', 'both'],
};
const answers = { carry: 'blot', alone: 'test', which: 'isB' };
export const choices = (stage) => options[stage] || [];
// Free practice changes the pH of sample B.
export const range = { min: 5, max: 9, step: 0.1 };

export const initial = () => ({
  stage: 'intro',
  at: 'rinse',
  from: 7,
  clean: true,
  settle: 1,
  trim: { ...drift }, // error still left on the meter at each buffer
  strip: null, // sample the strip in hand was dipped in
  dipped: {}, // samples whose strip has developed its colour
  guess: 7, // chart number the student is holding against the strip
  miss: null,
  log: { paper: {}, meter: {} },
  phB: pair.B.meter, // free practice edits this copy only
  answer: dial.start,
  warn: '',
  errors: 0,
});
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const calibrating = (s) => calStages.includes(s.stage);
export const bench = (s) => calibrating(s) || s.stage === 'measure' || s.stage === 'free';
// Buffers stand on the tray until the rinse question is answered. Samples replace them.
export const sampling = (s) => past(s, 'carry');
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const stable = (s) => s.settle >= 1;
export const calibrated = (s) => Object.fromEntries(refs.map((b) => [b, past(s, 'cal' + b.slice(1))]));
export const count = (s) => Object.keys(s.log.paper).length + Object.keys(s.log.meter).length;
export const total = names.length * 2;
const ph = (s, n) => (n === 'B' && s.stage === 'free' ? s.phB : pair[n].meter);
// Nearest numbered chart colour for a sample's strip.
export const paper = (s, n) =>
  n === 'B' && s.stage === 'free' ? Math.round(s.phB) : pair[n].paper;
export function target(s) {
  if (s.at === 'rinse') return 7;
  if (names.includes(s.at)) return ph(s, s.at);
  return round(value[s.at] + s.trim[s.at]);
}
// The pH on the meter. It eases from the previous liquid toward the new one.
export function display(s) {
  const to = target(s);
  if (stable(s)) return { ph: to, stable: true };
  const k = 1 - (1 - s.settle) ** 3;
  return { ph: s.from + (to - s.from) * k + 0.12 * (1 - s.settle) * Math.sin(s.settle * 21), stable: false };
}
export const stars = (errors) => 3 - Math.min(2, errors);
const clamp = (v, { min, max, step }) =>
  Math.min(max, Math.max(min, round(Math.round((+v || 0) / step) * step)));

export function advance(s, key, val) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const go = () => (s.stage = order[order.indexOf(s.stage) + 1]);
  const free = s.stage === 'free',
    k = s.stage;
  if (k === 'intro') {
    if (key !== 'start') return;
    go();
  } else if (bench(s)) {
    if (key === 'tick') {
      if (!stable(s)) s.settle = Math.min(1, s.settle + val / settleTime);
      if (s.warn === 'unstable' && stable(s)) s.warn = '';
      return;
    }
    const vessels = sampling(s) ? names : refs;
    if (key === 'rinse' || vessels.includes(key)) {
      if (s.at === key) return;
      if (key !== 'rinse') {
        // Calibration follows the lesson order, one buffer per step.
        if (calibrating(s) && 'cal' + key.slice(1) !== k) return fail('order');
        if (!s.clean) return fail('rinse', !free);
      }
      s.from = display(s).ph;
      s.at = key;
      s.settle = 0;
      s.clean = key === 'rinse';
    } else if (key === 'up' || key === 'down' || key === 'cal') {
      if (!calibrating(s)) return;
      const b = 'b' + k.slice(3);
      if (s.at !== b) return fail('nobuffer');
      if (!stable(s)) return fail('unstable');
      if (key === 'cal') {
        if (s.trim[b] !== 0) return fail(s.trim[b] > 0 ? 'high' : 'low', true);
        go();
      } else s.trim[b] = Math.min(0.6, Math.max(-0.6, round(s.trim[b] + (key === 'up' ? 0.1 : -0.1))));
    } else if (key === 'dipA' || key === 'dipB') {
      if (!sampling(s)) return;
      const n = key[3];
      s.strip = n;
      s.dipped[n] = true;
    } else if (key === 'set') {
      if (free) s.phB = clamp(val, range);
      else if (k === 'measure') s.guess = Math.min(scale.at(-1), Math.max(scale[0], Math.round(+val || 0)));
      else return;
      if (k === 'measure' && s.warn.startsWith('match')) s.warn = '';
      return;
    } else if (key === 'match') {
      if (k !== 'measure') return;
      if (!s.strip) return fail('nostrip');
      if (s.strip in s.log.paper) return fail('logged');
      const right = paper(s, s.strip);
      if (s.guess !== right) {
        // The same wrong colour twice in a row is charged once.
        if (s.miss !== s.guess) s.errors++;
        s.miss = s.guess;
        s.warn = s.guess > right ? 'matchHigh' : 'matchLow';
        return;
      }
      s.log.paper[s.strip] = right;
      s.miss = null;
      if (count(s) === total) go();
    } else if (key === 'record') {
      if (k !== 'measure') return;
      if (!names.includes(s.at)) return fail('nosample');
      if (!stable(s)) return fail('unstable');
      if (s.at in s.log.meter) return fail('logged');
      s.log.meter[s.at] = display(s).ph;
      if (count(s) === total) go();
    } else return;
  } else if (k === 'diff') {
    if (key === 'set') {
      s.answer = clamp(val, dial);
      s.warn = '';
      return;
    }
    if (key !== 'check') return;
    if (s.answer !== gap) {
      if (s.miss !== s.answer) s.errors++;
      s.miss = s.answer;
      s.warn = s.answer > gap ? 'diffHigh' : 'diffLow';
      return;
    }
    s.miss = null;
    go();
  } else if (options[k]) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) return fail(key, true);
    go();
    // The buffers leave the tray, so the probe goes back to the rinse beaker.
    if (k === 'carry') Object.assign(s, { at: 'rinse', from: 7, clean: true, settle: 1 });
  } else if (k === 'won' && key === 'explore') {
    Object.assign(s, { stage: 'free', at: 'rinse', from: 7, clean: true, settle: 1, strip: 'B' });
  } else return;
  s.warn = '';
}
