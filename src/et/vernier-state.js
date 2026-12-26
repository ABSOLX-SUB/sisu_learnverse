import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === 'S3');
// Integer hundredths of a millimetre keep contact, alignment and scoring exact.
export const pitch = 98,
  resolution = 100 - pitch,
  zeroError = 4;
export const diameter = Math.round(job.actions[3].target * 100);
export const opening = 3200;
export const stages = ['zero', 'correction', 'fit', 'lock', 'main', 'match', 'raw', 'correct'];
export const newVernier = () => ({
  stage: 'demo',
  gap: 1900,
  loaded: true,
  locked: false,
  main: null,
  match: null,
  raw: 1200,
  correct: 1200,
  errors: 0,
  note: '',
});
export const canSlide = (s) => !s.locked && ['demo', 'zero', 'fit'].includes(s.stage);
export function read(gap) {
  const raw = gap + zeroError;
  return { main: Math.floor(raw / 100), match: (raw % 100) / resolution, raw, correct: gap };
}
export const mark = (gap, i) => gap + zeroError + pitch * i;
export const limits = {
  main: [9, 15, 1],
  match: [14, 20, 1],
  raw: [1200, 1280, 2],
  correct: [1200, 1260, 2],
};
export const format = (v) => (v / 100).toFixed(2);
export function vernierAction(s, key, value) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newVernier());
  if (k === 'won') return;
  function next() {
    s.stage = stages[stages.indexOf(k) + 1] || 'won';
    s.note = '';
  }
  function wrong() {
    s.note = k;
    s.errors++;
  }
  if (k === 'demo' && key === 'start') {
    Object.assign(s, newVernier(), { gap: 2100, loaded: false });
    return next();
  }
  if (
    key === 'gap' &&
    canSlide(s) &&
    Number.isInteger(value) &&
    value % resolution === 0 &&
    value >= 0 &&
    value <= opening
  ) {
    s.gap = Math.max(s.loaded ? diameter : 0, value);
    s.note = '';
    return;
  }
  if ((k === 'demo' || k === 'fit') && key === 'ring') {
    if (s.loaded && k === 'fit') return;
    if (s.loaded) {
      s.loaded = false;
      s.note = '';
      return;
    }
    if (s.gap <= diameter) {
      s.note = 'open';
      return;
    }
    s.loaded = true;
    s.note = '';
    return;
  }
  if (k === 'zero' && key === 'check' && s.gap === 0) return next();
  if (k === 'correction' && /^ans[0-2]$/.test(key)) return key === 'ans0' ? next() : wrong();
  if (k === 'fit' && key === 'check' && s.loaded && s.gap === diameter) return next();
  if (k === 'lock' && key === 'lock') {
    s.locked = true;
    return next();
  }
  if (Object.hasOwn(limits, k)) {
    const [min, max, step] = limits[k];
    if (
      key === k &&
      Number.isInteger(value) &&
      value >= min &&
      value <= max &&
      (value - min) % step === 0
    ) {
      s[k] = value;
      s.note = '';
    }
    if (key === 'check' && s[k] !== null) return s[k] === read(s.gap)[k] ? next() : wrong();
  }
}
