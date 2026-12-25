import { jobs } from './course.js';
import { plantCourse } from './plant-course.js';

// Grade 12 practical 11. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 11);
// The band width, its dial and every answer come from the existing lesson.
const lesson = plantCourse((en) => en)[11].steps;
export const dial = lesson[1].dial;
export const width = lesson[1].answer;
export const order = ['intro', 'branch', 'band', 'medium', 'wrap', 'grow', 'check', 'won', 'free'];
const options = {
  branch: ['brA', 'brB', 'brC'],
  medium: ['gravel', 'pool', 'coir'],
  wrap: ['ends', 'top', 'middle'],
  check: ['leaf', 'roots', 'tie'],
};
const answers = { branch: 'brB', medium: 'coir', wrap: 'ends', check: 'roots' };
export const choices = (stage) => options[stage] || [];
export const weeks = 8; // rooting time shown on the bench clock
export const growTime = 5; // seconds the rooting animation takes
export const range = { min: 0, max: weeks, step: 1 };

export const initial = () => ({
  stage: 'intro',
  band: dial.start,
  g: 0, // rooting progress, 0 to 1
  miss: null,
  warn: '',
  errors: 0,
});
export const past = (s, stage) => order.indexOf(s.stage) > order.indexOf(stage);
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const busy = (s) => s.stage === 'grow' && s.g < 1;
export const week = (s) => Math.round(s.g * weeks);
export const stars = (errors) => 3 - Math.min(2, errors);
const clamp = (v, { min, max, step }) => Math.min(max, Math.max(min, Math.round((+v || 0) / step) * step));

export function advance(s, key, val) {
  const go = () => (s.stage = order[order.indexOf(s.stage) + 1]);
  const k = s.stage;
  if (key === 'tick') {
    if (k === 'grow') s.g = Math.min(1, s.g + val / growTime);
    if (s.warn === 'early' && !busy(s)) s.warn = '';
    return;
  }
  if (key === 'set') {
    if (k === 'band') s.band = clamp(val, dial);
    else if (k === 'free') s.g = clamp(val, range) / weeks;
    else return;
    s.warn = '';
    return;
  }
  if (k === 'intro') {
    if (key !== 'start') return;
    go();
  } else if (k === 'band') {
    if (key !== 'cut') return;
    if (s.band !== width) {
      // The same wrong width twice in a row is charged once.
      if (s.miss !== s.band) s.errors++;
      s.miss = s.band;
      s.warn = s.band > width ? 'wide' : 'narrow';
      return;
    }
    s.miss = null;
    go();
  } else if (k === 'grow') {
    if (key !== 'look') return;
    if (s.g < 1) return void (s.warn = 'early');
    go();
  } else if (options[k]) {
    if (!options[k].includes(key)) return;
    if (key !== answers[k]) {
      if (s.warn !== key) s.errors++;
      s.warn = key;
      return;
    }
    go();
  } else if (k === 'won' && key === 'explore') s.stage = 'free';
  else return;
  s.warn = '';
}
