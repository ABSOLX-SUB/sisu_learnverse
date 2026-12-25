import { jobs } from './course.js';
import { plots } from './soil-course.js';

// Grade 12 practical 01. Resolved by stable job ID, not by position in the workshop.
export const job = jobs.find((j) => j.id === 1);
export const names = ['A', 'B', 'C'];
// Exercise limits for this crop only. pH 6–7 inclusive, EC strictly below 2 mS/cm.
export const limits = { phMin: 6, phMax: 7, ecMax: 2 };
// Distilled rinse water as shown by the meter in this model.
export const rinse = { ph: 7, ec: 0 };
// Seconds for the display to settle. The model compresses a real probe response.
export const settleTime = 2.4;
export const questions = ['choose', 'why', 'salt', 'carry'];
const answers = { choose: 'p1', why: 'both', salt: 'ec3', carry: 'rinse' };
const options = {
  choose: ['p0', 'p1', 'p2'],
  why: ['ph', 'both', 'ec'],
  salt: ['ec3', 'ph65', 'ec14'],
  carry: ['mix', 'rinse', 'unit'],
};
export const choices = (stage) => options[stage] || [];

export const initial = () => ({
  stage: 'intro',
  at: 'rinse', // 'rinse' or a sample index 0–2
  from: { ...rinse },
  clean: true,
  settle: 1,
  log: [null, null, null],
  values: plots.map((p) => ({ ...p })), // free practice edits this copy only
  warn: '',
  errors: 0,
});
export const measuring = (s) => s.stage === 'measure' || s.stage === 'free';
export const done = (s) => s.stage === 'won' || s.stage === 'free';
export const stable = (s) => s.settle >= 1;
export const complete = (s) => s.log.every(Boolean);
// The assessed data never changes. Free practice reads the editable copy.
export const sample = (s, i) => (s.stage === 'free' ? s.values[i] : plots[i]);
export const target = (s) => (s.at === 'rinse' ? rinse : sample(s, s.at));

export function verdict({ ph, ec }) {
  const phOk = ph >= limits.phMin && ph <= limits.phMax,
    ecOk = ec < limits.ecMax;
  return { phOk, ecOk, ok: phOk && ecOk };
}
// The reading on the meter. It eases from the previous liquid toward the new one.
export function display(s) {
  const to = target(s);
  if (stable(s)) return { ph: to.ph, ec: to.ec, stable: true };
  const k = 1 - (1 - s.settle) ** 3;
  // A small decaying ripple keeps the digits moving until the reading is steady.
  const ripple = (1 - s.settle) * Math.sin(s.settle * 21);
  return {
    ph: s.from.ph + (to.ph - s.from.ph) * k + 0.12 * ripple,
    ec: Math.max(0, s.from.ec + (to.ec - s.from.ec) * k + 0.08 * ripple),
    stable: false,
  };
}
export const stars = (errors) => 3 - Math.min(2, errors);

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const free = s.stage === 'free';
  if (s.stage === 'intro') {
    if (key !== 'start') return;
    s.stage = 'measure';
  } else if (measuring(s)) {
    if (key === 'tick') {
      if (stable(s)) return;
      s.settle = Math.min(1, s.settle + value / settleTime);
      // The wait warning has done its job once the reading is steady.
      if (stable(s) && s.warn === 'unstable') s.warn = '';
      return;
    }
    const move = (to) => {
      if (s.at === to) return false;
      s.from = display(s);
      s.at = to;
      s.settle = 0;
      return true;
    };
    if (key === 'rinse') {
      move('rinse');
      s.clean = true;
    } else if (/^dip[012]$/.test(key)) {
      const i = +key[3];
      if (s.at === i) return;
      // Liquid from the last cup is still on the probe.
      if (!s.clean) return fail('rinse', !free);
      move(i);
      s.clean = false;
    } else if (key === 'record') {
      if (free) return;
      if (s.at === 'rinse') return fail('nosample');
      if (!stable(s)) return fail('unstable');
      // One dip gives both values, so a row can never mix two cups.
      const { ph, ec } = display(s);
      s.log[s.at] = { ph, ec };
    } else if (key === 'decide') {
      if (free) return;
      if (!complete(s)) return fail('missing');
      s.stage = 'choose';
    } else if (key === 'set') {
      if (!free || s.at === 'rinse') return;
      const { ph, ec } = value;
      const v = s.values[s.at];
      if (Number.isFinite(ph)) v.ph = Math.min(9, Math.max(4, Math.round(ph * 10) / 10));
      if (Number.isFinite(ec)) v.ec = Math.min(5, Math.max(0, Math.round(ec * 10) / 10));
    } else return;
  } else if (questions.includes(s.stage)) {
    if (!options[s.stage].includes(key)) return;
    if (key !== answers[s.stage]) return fail(key, true);
    s.stage = questions[questions.indexOf(s.stage) + 1] || 'won';
  } else if (s.stage === 'won' && key === 'explore') {
    Object.assign(s, { stage: 'free', at: 'rinse', from: { ...rinse }, clean: true, settle: 1 });
  } else return;
  s.warn = '';
}
