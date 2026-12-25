import { jobs } from './course.js';
import { samples, waterCourse } from './water-course.js';

// Grade 12 practical 08. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 8);
// The three samples and the zero error on distilled water come from the existing lesson.
export { samples };
const lesson = waterCourse((en) => en)[8].steps;
export const offset = lesson[0].dial.start;
export const names = samples.map((r) => r.sample);
export const modes = ['ph', 'salt', 'temp'];
export const units = { ph: '', salt: 'ppm', temp: '°C' };
const distilled = { ph: 7, salt: 0, temp: 25 };
export const settleTime = 2; // seconds for the display, compressed from a real probe
export const questions = ['acid', 'salt', 'unit'];
const options = { acid: ['qA', 'qB', 'qC'], salt: ['sA', 'sB', 'sC'], unit: ['u35', 'u3', 'u0'] };
const answers = { acid: 'qB', salt: 'sA', unit: 'u0' };
export const choices = (stage) => options[stage] || [];
const places = [...names, 'rinse'];
const modeKeys = { mPh: 'ph', mSalt: 'salt', mTemp: 'temp' };
// Free practice changes the salinity of sample A, in ppm.
export const range = { min: 5, max: 100, step: 5 };

export const initial = () => ({
  stage: 'intro',
  at: 'rinse',
  mode: 'salt',
  from: offset,
  clean: true,
  settle: 1,
  trim: offset, // zero error still left on the salinity reading
  log: Object.fromEntries(names.map((n) => [n, {}])),
  saltA: samples[0].salt, // free practice edits this copy only
  warn: '',
  errors: 0,
});
export const bench = (s) => ['zero', 'measure', 'free'].includes(s.stage);
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const stable = (s) => s.settle >= 1;
export const zeroed = (s) => !['intro', 'zero'].includes(s.stage);
export const count = (s) => names.reduce((n, k) => n + Object.keys(s.log[k]).length, 0);
export const total = names.length * modes.length;
// What the liquid at a place truly is, before any meter error.
export function truth(s, place, mode) {
  if (place === 'rinse') return distilled[mode];
  if (place === 'A' && mode === 'salt' && s.stage === 'free') return s.saltA;
  return samples.find((r) => r.sample === place)[mode];
}
export const target = (s) => truth(s, s.at, s.mode) + (s.mode === 'salt' ? s.trim : 0);
const ripple = { ph: 0.12, salt: 1.2, temp: 0.3 };
// The value on the meter. It eases from the previous liquid toward the new one.
export function display(s) {
  const to = target(s);
  if (stable(s)) return { value: to, stable: true };
  const k = 1 - (1 - s.settle) ** 3;
  return {
    value: s.from + (to - s.from) * k + ripple[s.mode] * (1 - s.settle) * Math.sin(s.settle * 21),
    stable: false,
  };
}
export const ppt = (ppm) => ppm / 1000;
export const stars = (errors) => 3 - Math.min(2, errors);

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const free = s.stage === 'free',
    k = s.stage;
  if (k === 'intro') {
    if (key !== 'start') return;
    s.stage = 'zero';
  } else if (bench(s)) {
    if (key === 'tick') {
      if (!stable(s)) s.settle = Math.min(1, s.settle + value / settleTime);
      if (s.warn === 'unstable' && stable(s)) s.warn = '';
      return;
    }
    if (places.includes(key)) {
      if (s.at === key) return;
      if (k === 'zero') return fail('zerofirst');
      // Water from the last sample is still on the probe.
      if (key !== 'rinse' && !s.clean) return fail('rinse', !free);
      s.from = display(s).value;
      s.at = key;
      s.settle = 0;
      s.clean = key === 'rinse';
    } else if (key === 'mode' || modeKeys[key]) {
      if (k === 'zero') return fail('zeromode');
      const next = modeKeys[key] || modes[(modes.indexOf(s.mode) + 1) % modes.length];
      if (next === s.mode) return;
      s.mode = next;
      s.from = target(s);
      s.settle = Math.min(s.settle, 0.4);
    } else if (key === 'up' || key === 'down') {
      if (k !== 'zero') return;
      if (!stable(s)) return fail('unstable');
      s.trim = Math.min(5, Math.max(-5, s.trim + (key === 'up' ? 1 : -1)));
    } else if (key === 'cal') {
      if (k !== 'zero') return;
      if (!stable(s)) return fail('unstable');
      if (s.trim !== 0) return fail(s.trim > 0 ? 'high' : 'low', true);
      s.stage = 'measure';
      s.mode = 'ph';
      s.from = target(s);
    } else if (key === 'record') {
      if (k !== 'measure') return;
      if (s.at === 'rinse') return fail('nosample');
      if (!stable(s)) return fail('unstable');
      if (s.mode in s.log[s.at]) return fail('logged');
      s.log[s.at][s.mode] = display(s).value;
      if (count(s) === total) s.stage = 'acid';
    } else if (key === 'set') {
      if (!free || !Number.isFinite(value)) return;
      s.saltA = Math.min(range.max, Math.max(range.min, Math.round(value / range.step) * range.step));
      return;
    } else return;
  } else if (questions.includes(k)) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) return fail(key, true);
    s.stage = questions[questions.indexOf(k) + 1] || 'won';
  } else if (k === 'won' && key === 'explore') {
    Object.assign(s, { stage: 'free', at: 'rinse', mode: 'salt', from: 0, clean: true, settle: 1 });
  } else return;
  s.warn = '';
}
