import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === '8.4.1');
export const steps = ['datum', 'form', 'size', 'compare', 'tip', 'sample', 'seat', 'turn'];
export const newDriver = () => ({
  stage: 'demo',
  bend: 0,
  length: 74,
  width: 44,
  tip: 0,
  angle: 30,
  depth: 0,
  turn: 0,
  note: '',
  errors: 0,
});
export const ranges = {
  bend: [0, 100],
  length: [74, 86],
  width: [34, 46],
  angle: [-45, 45],
  depth: [0, 100],
  turn: [0, 120],
};
export function dimensions(s) {
  if (s.stage === 'compare') return [81, 39, 100];
  if (s.stage === 'form') return [80, 40, s.bend];
  if (s.stage === 'size') return [s.length, s.width, 100];
  return [80, 40, s.stage === 'datum' ? 0 : 100];
}
// Develop the centreline of a 6 mm rod. Accumulate the change of heading
// along the loop so each segment retains its length throughout the bend.
export function rod(length, width, percent) {
  const r = (width - 6) / 2,
    end = length - 6 - r,
    curve = [];
  for (let i = 0; i <= 36; i++) curve.push([i, (r * (1 - Math.cos((Math.PI * i) / 36))) / 2]);
  for (let i = 0; i <= 60; i++) {
    const a = (Math.PI * i) / 60;
    curve.push([end + r * Math.sin(a), r * Math.cos(a)]);
  }
  for (let i = 36; i >= 15; i--) curve.push([i, (-r * (1 - Math.cos((Math.PI * i) / 36))) / 2]);
  const path = [[0, 0]];
  let used = 0,
    previous = 0;
  for (let i = 1; i < curve.length; i++) {
    const dx = curve[i][0] - curve[i - 1][0],
      dz = curve[i][1] - curve[i - 1][1],
      span = Math.hypot(dx, dz);
    let bearing = Math.atan2(dz, dx);
    // Unwrap through −π before interpolating or the half-bent rod folds back on itself.
    if (bearing - previous > Math.PI) bearing -= 2 * Math.PI;
    previous = bearing;
    const [x, z] = path.at(-1),
      a = (bearing * percent) / 100;
    path.push([x - span * Math.cos(a), z - span * Math.sin(a)]);
    used += span;
  }
  return { path, shaft: 320 - used };
}
export function driverAction(s, key, v) {
  if (key === 'reset') return Object.assign(s, newDriver());
  const k = s.stage;
  if (k === 'won') return;
  const next = () => {
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
    s.note = '';
  };
  const fail = (note = k) => {
    s.note = note;
    s.errors++;
  };
  if (k === 'demo' && key === 'start') return next();
  if ((k === 'demo' || k === 'tip') && /^tip[0-2]$/.test(key)) {
    s.tip = Number(key[3]);
    s.note = '';
    return;
  }
  const controls = {
    form: ['bend'],
    size: ['length', 'width'],
    seat: ['angle', 'depth'],
    turn: ['turn'],
  };
  if (controls[k]?.includes(key)) {
    const [min, max] = ranges[key];
    if (!Number.isInteger(v) || v < min || v > max) return;
    s.note = '';
    if (key === 'angle') s.depth = 0;
    if (key === 'depth' && s.angle !== 0 && v > 0) {
      s.note = 'blocked';
      return;
    }
    s[key] = v;
    return;
  }
  if (k === 'datum' && /^ans[0-2]$/.test(key)) return key === 'ans0' ? next() : fail();
  if (k === 'compare' && /^ans[0-2]$/.test(key)) return key === 'ans0' ? next() : fail();
  if (k === 'sample' && /^steel[01]$/.test(key)) return key === 'steel1' ? next() : fail();
  if (key !== 'check') return;
  if (k === 'form' && s.bend === 100) next();
  else if (k === 'size') s.length === job.actions[1].target && s.width === 40 ? next() : fail();
  else if (k === 'tip') s.tip === 1 ? next() : fail(s.tip === 0 ? 'round' : 'large');
  else if (k === 'seat') {
    if (s.angle !== 0 || s.depth !== 100) fail();
    else next();
  } else if (k === 'turn') s.turn === 90 ? next() : fail();
}
