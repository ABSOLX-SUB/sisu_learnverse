import { jobs } from './course.js';
import { masses, particleDensity } from './soil-course.js';

// Grade 12 practical 04. Resolved by stable job ID.
export const job = jobs.find((j) => j.id === 4);
// Lesson masses in grams: empty bottle, bottle + dry soil, bottle + soil + water, bottle + water.
export { masses };
const [empty, withSoil, , withWater] = masses;
export const soilMass = withSoil - empty;
// Water density is taken as 1 g/cm³, so the bottle holds 50 cm³.
export const capacity = withWater - empty;
export const truth = particleDensity(masses);
// Trapped air or a low water level leaves this much water out. A wet outside adds mass.
export const airGap = 1.4,
  film = 0.8;
export const weighings = ['w1', 'w2', 'w3', 'w4'];
export const sums = ['mass', 'volume', 'density'];
export const dials = {
  mass: { min: 0, max: 90, step: 1, start: 30, unit: 'g' },
  volume: { min: 0, max: 50, step: 1, start: 10, unit: 'cm³' },
  density: { min: 1, max: 4, step: 0.1, start: 1, unit: 'g/cm³' },
};
export const range = { min: 2.3, max: 3, step: 0.1 };
const options = ['bHigh', 'bLow', 'bSame'];
export const choices = (stage) => (stage === 'air' ? options : []);
const round = (v) => Math.round(v * 10) / 10;

const dry = { soil: false, water: false, air: false, topped: false, wet: false, on: false };
export const initial = () => ({
  stage: 'intro',
  ...dry,
  rho: truth.density,
  log: [null, null, null, null],
  guess: 0,
  miss: null,
  warn: '',
  errors: 0,
});
export const weighing = (s) => weighings.includes(s.stage) || s.stage === 'free';
export const done = (s) => s.stage === 'won' || s.stage === 'free';
// True mass of the bottle and its contents, in grams.
export function mass(s) {
  const solids = s.soil ? soilMass / s.rho : 0;
  const water = s.water ? capacity - solids - (s.air || !s.topped ? airGap : 0) : 0;
  return round(empty + (s.soil ? soilMass : 0) + water + (s.wet ? film : 0));
}
export const reading = (s) => (s.on ? mass(s) : 0);
// The answers follow from the student's own records, which always equal the lesson masses.
export function answer(s, stage) {
  const r = particleDensity(s.log);
  return { mass: r.soil, volume: r.displaced, density: r.density }[stage];
}
// The handling step the bottle needs next. Used for prompts only.
export function next(s) {
  const k = s.stage;
  if (k === 'w2' && !s.soil) return 'soil';
  if (k === 'w3') {
    if (!s.water) return 'water';
    if (s.air) return 'degas';
    if (!s.topped) return 'top';
  }
  if (k === 'w4') {
    if (s.soil) return 'empty';
    if (!s.water) return 'water';
  }
  if (s.wet) return 'wipe';
  return s.on ? 'record' : 'bottle';
}
export const stars = (errors) => 3 - Math.min(2, errors);

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const k = s.stage,
    free = k === 'free';
  if (k === 'intro') {
    if (key !== 'start') return;
    s.stage = 'w1';
  } else if (weighing(s)) {
    if (key === 'bottle') s.on = !s.on;
    else if (key === 'wipe') Object.assign(s, { wet: false, on: false });
    else if (key === 'soil') {
      if (k === 'w1') return fail('emptyfirst', true);
      if (s.soil) return fail('hassoil');
      if (k === 'w4') return fail('nosoilnow', true);
      if (s.water) return fail('wetbottle');
      Object.assign(s, { soil: true, on: false });
    } else if (key === 'water') {
      if (k === 'w1') return fail('emptyfirst', true);
      if (k === 'w2') return fail('dryfirst', true);
      if (s.water && s.topped) return fail('full');
      // Filling to the mark pushes water out through the stopper, so the outside gets wet.
      Object.assign(s, { air: s.water ? s.air : s.soil, water: true, topped: true, wet: true, on: false });
    } else if (key === 'degas') {
      if (k === 'w1') return fail('emptyfirst', true);
      if (k === 'w2') return fail('dryfirst', true);
      if (!s.water) return fail('nowater');
      if (!s.air) return fail('noair');
      Object.assign(s, { air: false, topped: false, on: false });
    } else if (key === 'empty') {
      if (k === 'w1') return fail('emptyfirst', true);
      if (k === 'w2') return fail('dryfirst', true);
      if (k === 'w3') return fail('weighfirst', true);
      Object.assign(s, dry);
    } else if (key === 'record') {
      if (free) return;
      if (!s.on) return fail('place');
      const slip =
        k === 'w2'
          ? !s.soil && 'nosoil'
          : k === 'w3'
            ? (!s.water && 'addwater') || (s.air && 'bubbles') || (!s.topped && 'level') || (s.wet && 'wetout')
            : k === 'w4'
              ? (s.soil && 'stillsoil') || (!s.water && 'addwater') || (s.wet && 'wetout')
              : '';
      if (slip) return fail(slip, true);
      const i = weighings.indexOf(k);
      s.log[i] = mass(s);
      s.stage = weighings[i + 1] || sums[0];
      if (s.stage === sums[0]) s.guess = dials.mass.start;
    } else if (key === 'set' && free)
      s.rho = round(Math.min(range.max, Math.max(range.min, +value || range.min)));
    else return;
  } else if (sums.includes(k)) {
    const dial = dials[k];
    if (key === 'set') {
      s.guess = round(Math.min(dial.max, Math.max(dial.min, +value || 0)));
      return;
    }
    if (key !== 'check') return;
    const right = answer(s, k);
    if (s.guess !== right) {
      const warn = k + (s.guess > right ? 'High' : 'Low');
      if (s.miss !== s.guess) s.errors++;
      s.miss = s.guess;
      s.warn = warn;
      return;
    }
    const to = sums[sums.indexOf(k) + 1];
    s.stage = to || 'air';
    if (to) s.guess = dials[to].start;
  } else if (k === 'air') {
    if (!options.includes(key)) return;
    if (key !== 'bLow') return fail(key, true);
    s.stage = 'won';
  } else if (k === 'won' && key === 'explore') Object.assign(s, { stage: 'free', ...dry });
  else return;
  s.warn = '';
  s.miss = null;
}
