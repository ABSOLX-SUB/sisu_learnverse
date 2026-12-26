import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === 'S4');
// Store travel in hundredths of a millimetre. One tick is one thimble division.
export const turn = 50,
  travel = 600;
export const samples = { A: Math.round(job.actions[3].target * 100), B: 308, C: 196 };
export const stages = ['pitch', 'zero', 'load', 'contact', 'lock', 'sleeve', 'thimble', 'size'];
export const mm = (n) => (n / 100).toFixed(2) + ' mm';
export const read = (n) => ({ sleeve: n - (n % turn), thimble: n % turn, size: n });
export const canTurn = (s) => ['demo', 'zero', 'load', 'contact'].includes(s.stage);
export const newMicrometer = () => ({
  stage: 'demo',
  wire: 'A',
  gap: 470,
  loaded: true,
  clicks: 0,
  locked: false,
  sleeve: null,
  thimble: null,
  size: null,
  note: '',
  errors: 0,
});
export function micrometerAction(s, key, v) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newMicrometer());
  if (k === 'won' && key === 'practice') {
    const wire = s.wire === 'A' ? 'B' : 'C';
    if (s.wire !== 'C')
      Object.assign(s, newMicrometer(), { wire, stage: 'load', gap: 0, loaded: false });
    return;
  }
  function next() {
    s.note = '';
    s.stage = stages[stages.indexOf(k) + 1] || 'won';
  }
  function wrong() {
    s.errors++;
    s.note = k;
  }
  if (k === 'demo' && key === 'start') {
    Object.assign(s, newMicrometer(), { gap: 150, loaded: false });
    return next();
  }
  if (k === 'pitch' && /^ans[012]$/.test(key)) return key === 'ans0' ? next() : wrong();
  const diameter = samples[s.wire];
  const stop = s.loaded ? diameter : 0;
  if (key === 'gap' && canTurn(s) && Number.isInteger(v)) {
    const gap = Math.max(stop, Math.min(travel, v));
    if (gap !== s.gap) s.clicks = 0;
    s.gap = gap;
    s.note = '';
  }
  if (key === 'wire' && (k === 'load' || k === 'demo')) {
    if (s.loaded) {
      s.loaded = false;
      s.note = '';
      s.clicks = 0;
      return;
    }
    if (s.gap <= diameter) {
      s.note = 'open';
      return;
    }
    s.loaded = true;
    s.note = '';
    if (k === 'load') next();
  }
  if (key === 'check' && k === 'zero' && s.gap === 0) return next();
  if (key === 'ratchet' && (k === 'contact' || k === 'demo') && s.loaded) {
    if (s.gap !== stop) {
      s.note = 'close';
      return;
    }
    s.clicks++;
    s.note = '';
    if (k === 'contact' && s.clicks === 3) next();
  }
  if (key === 'lock' && k === 'lock') {
    s.locked = true;
    return next();
  }
  if (['sleeve', 'thimble', 'size'].includes(k)) {
    if (
      key === k &&
      Number.isInteger(v) &&
      v >= 0 &&
      v <= travel &&
      (k !== 'sleeve' || v % turn === 0) &&
      (k !== 'thimble' || v < turn)
    ) {
      s[k] = v;
      s.note = '';
    }
    if (key === 'check' && s[k] !== null) return s[k] === read(s.gap)[k] ? next() : wrong();
  }
}
