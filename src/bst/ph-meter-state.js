import { jobs } from './course.js';
import { fieldCourse } from './soil-course.js';

// Grade 12 practical 02. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 2);
// The readings, the 20 g portion and the 100 mL of water come from the existing lesson.
const lesson = fieldCourse((en) => en)[2].steps;
export const buffers = { b4: lesson[0].answer, b7: lesson[1].answer };
const round = (v) => Math.round(v * 10) / 10;
const drift = {
  b4: round(lesson[0].dial.start - buffers.b4),
  b7: round(lesson[1].dial.start - buffers.b7),
};
export const soilMass = lesson[2].answer;
export const waterVolume = lesson[3].answer;
export const soilPh = 5.8;
export const settleTime = 2.4; // seconds for the display, compressed from a real probe
export const restTime = 2; // seconds for the stirred suspension, compressed from minutes
export const questions = ['classify', 'why'];
const answers = { classify: 'acid', why: 'two' };
const options = { classify: ['neutral', 'alkaline', 'acid'], why: ['clean', 'two', 'warm'] };
export const choices = (stage) => options[stage] || [];
const places = ['rinse', 'b4', 'b7', 'soil'];

export const initial = () => ({
  stage: 'intro',
  at: 'rinse',
  from: 7,
  clean: true,
  settle: 1,
  trim: { ...drift }, // error still left on the meter at each buffer
  mass: lesson[2].dial.start,
  water: lesson[3].dial.start,
  stirred: false,
  rest: 0,
  record: null,
  soil: soilPh, // free practice edits this copy only
  warn: '',
  errors: 0,
});
export const bench = (s) =>
  ['cal4', 'cal7', 'weigh', 'water', 'read', 'free'].includes(s.stage);
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const stable = (s) => s.settle >= 1;
export const rested = (s) => s.stirred && s.rest >= 1;
// Which of the two calibration points are finished.
export const calibrated = (s) => ({
  b4: !['intro', 'cal4'].includes(s.stage),
  b7: !['intro', 'cal4', 'cal7'].includes(s.stage),
});
// Soil and water reach the beaker once each amount is accepted.
export const inBeaker = (s) => ({
  soil: ['water', 'read', 'classify', 'why', 'won', 'free'].includes(s.stage),
  water: ['read', 'classify', 'why', 'won', 'free'].includes(s.stage),
});
export function target(s) {
  if (s.at === 'rinse') return 7;
  if (s.at === 'soil') return s.stage === 'free' ? s.soil : soilPh;
  return round(buffers[s.at] + s.trim[s.at]);
}
// The pH on the meter. It eases from the previous liquid toward the new one.
export function display(s) {
  const to = target(s);
  if (stable(s)) return { ph: to, stable: true };
  const k = 1 - (1 - s.settle) ** 3;
  const ripple = (1 - s.settle) * Math.sin(s.settle * 21);
  return { ph: s.from + (to - s.from) * k + 0.12 * ripple, stable: false };
}
export const classify = (ph) => (ph < 7 ? 'acid' : ph > 7 ? 'alkaline' : 'neutral');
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
    s.stage = 'cal4';
  } else if (bench(s)) {
    if (key === 'tick') {
      if (!stable(s)) s.settle = Math.min(1, s.settle + value / settleTime);
      if (s.stirred && s.rest < 1) s.rest = Math.min(1, s.rest + value / restTime);
      if (s.warn === 'unstable' && stable(s)) s.warn = '';
      if (s.warn === 'settle' && rested(s)) s.warn = '';
      return;
    }
    if (places.includes(key)) {
      if (s.at === key) return;
      if (key !== 'rinse') {
        // Each stage uses one vessel. The others wait for their own step.
        const wanted = { cal4: 'b4', cal7: 'b7', read: 'soil' }[k];
        if (!free && !wanted) return fail('prepare');
        if (!free && key !== wanted)
          return fail(key === 'soil' ? 'notready' : key === 'b7' ? 'first4' : 'done');
        if (key === 'soil' && !free && !s.stirred) return fail('stir');
        if (key === 'soil' && !free && !rested(s)) return fail('settle');
        // Liquid from the last vessel is still on the probe.
        if (!s.clean) return fail('rinse', !free);
      }
      s.from = display(s).ph;
      s.at = key;
      s.settle = 0;
      s.clean = key === 'rinse';
    } else if (key === 'up' || key === 'down') {
      if (k !== 'cal4' && k !== 'cal7') return;
      const b = k === 'cal4' ? 'b4' : 'b7';
      if (s.at !== b) return fail('nobuffer');
      if (!stable(s)) return fail('unstable');
      s.trim[b] = Math.min(0.5, Math.max(-0.5, round(s.trim[b] + (key === 'up' ? 0.1 : -0.1))));
    } else if (key === 'cal') {
      if (k !== 'cal4' && k !== 'cal7') return;
      const b = k === 'cal4' ? 'b4' : 'b7';
      if (s.at !== b) return fail('nobuffer');
      if (!stable(s)) return fail('unstable');
      if (s.trim[b] !== 0) return fail(s.trim[b] > 0 ? 'high' : 'low', true);
      s.stage = k === 'cal4' ? 'cal7' : 'weigh';
    } else if (key === 'mass' || key === 'pour') {
      if (k !== (key === 'mass' ? 'weigh' : 'water') || !Number.isFinite(value)) return;
      if (key === 'mass') s.mass = Math.min(40, Math.max(0, Math.round(s.mass + value)));
      else s.water = Math.min(150, Math.max(0, Math.round((s.water + value) / 5) * 5));
    } else if (key === 'ok') {
      if (k === 'weigh') {
        if (s.mass !== soilMass) return fail(s.mass < soilMass ? 'light' : 'heavy', true);
        s.stage = 'water';
      } else if (k === 'water') {
        if (s.water !== waterVolume) return fail(s.water < waterVolume ? 'dry' : 'wet', true);
        s.stage = 'read';
      } else return;
    } else if (key === 'stir') {
      if (k !== 'read' || s.stirred) return;
      s.stirred = true;
      s.rest = 0;
    } else if (key === 'record') {
      if (k !== 'read') return;
      if (s.at !== 'soil') return fail('nosample');
      if (!stable(s)) return fail('unstable');
      s.record = display(s).ph;
      s.stage = 'classify';
    } else if (key === 'set') {
      if (!free || !Number.isFinite(value)) return;
      s.soil = Math.min(9, Math.max(4, round(value)));
    } else return;
  } else if (questions.includes(k)) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) return fail(key, true);
    s.stage = questions[questions.indexOf(k) + 1] || 'won';
  } else if (k === 'won' && key === 'explore') {
    Object.assign(s, { stage: 'free', at: 'rinse', from: 7, clean: true, settle: 1 });
  } else return;
  s.warn = '';
}
