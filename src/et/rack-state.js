import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === '8.5.1');
export const steps = ['datum', 'match', 'rods', 'predict', 'trial', 'square', 'plane', 'inspect'];
export const newRack = () => ({
  stage: 'demo',
  explode: 0,
  offset: 20,
  rods: [false, false, false],
  predict: 450,
  shift: 6,
  checked: [false, false],
  note: '',
  errors: 0,
});
export const ranges = {
  explode: [0, 100, 1],
  offset: [0, 40, 5],
  predict: [450, 550, 5],
  shift: [-18, 18, 1],
};
export const width = 400,
  depth = 300;
export const centres = [35, 150, 265];
// The front of the dry assembly slides sideways while both side lengths stay fixed.
// Show whole mm as on the lesson's trial gauge.
export function frame(shift) {
  const run = Math.sqrt(depth ** 2 - shift ** 2);
  return {
    run,
    angle: (Math.acos(shift / depth) * 180) / Math.PI,
    diagonals: [-1, 1].map((side) => Math.round(Math.hypot(width + side * shift, run))),
  };
}
export function layout(s) {
  const k = s.stage;
  const shift = ['trial', 'square'].includes(k) ? s.shift : 0;
  const match = ['datum', 'match'].includes(k),
    gap = ['plane', 'inspect'].includes(k);
  return {
    ...frame(shift),
    shift,
    match,
    gap,
    spread: k === 'demo' ? s.explode / 100 : 0,
    wall: k === 'demo' || k === 'won',
    measure: ['predict', 'trial', 'square'].includes(k),
  };
}
export const sliderKeys = { demo: 'explode', match: 'offset', predict: 'predict', square: 'shift' };
export function rackAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newRack());
  const k = s.stage;
  if (k === 'won') return;
  const next = () => {
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
    s.note = '';
  };
  const fail = () => {
    s.note = k;
    s.errors++;
  };
  const slider = sliderKeys[k];
  if (slider && key === slider) {
    const [min, max, step] = ranges[key];
    if (Number.isInteger(value) && value >= min && value <= max && (value - min) % step === 0) {
      s[key] = value;
      s.note = '';
    }
    return;
  }
  if (k === 'demo' && key === 'start') return next();
  if ((k === 'datum' || k === 'trial') && /^ans[0-2]$/.test(key))
    return key === 'ans0' ? next() : fail();
  if (k === 'rods' && /^rod[0-2]$/.test(key)) {
    const i = Number(key[3]);
    s.rods[i] = !s.rods[i];
    s.note = '';
    return;
  }
  if (k === 'plane' && /^face[01]$/.test(key)) {
    s.checked[Number(key[4])] = true;
    s.note = '';
    return;
  }
  if (k === 'inspect' && /^result[0-2]$/.test(key)) return key === 'result1' ? next() : fail();
  if (key !== 'check') return;
  if (k === 'match') return s.offset === 0 ? next() : fail();
  if (k === 'rods') return s.rods.every(Boolean) ? next() : fail();
  if (k === 'predict') return s.predict === job.actions[2].target ? next() : fail();
  if (k === 'square') return s.shift === 0 ? next() : fail();
  if (k === 'plane' && s.checked.every(Boolean)) next();
}
