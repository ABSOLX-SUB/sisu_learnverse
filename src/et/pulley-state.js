import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === '8.5.2');
export const steps = ['bore', 'washers', 'measure', 'play', 'axle', 'spin', 'pull', 'ideal'];
export const gap = 13,
  wheel = 12,
  washer = 0.4;
// The pitch radius and stroke are illustrative. All dimensions are in mm.
export const radius = 30,
  stroke = 30;
export const sliderKeys = { demo: 'pull', play: 'play', axle: 'insert', spin: 'gap', pull: 'pull' };
export const ranges = {
  pull: [0, stroke, 1],
  play: [0, 1, 0.05],
  insert: [0, 100, 1],
  gap: [12.8, 13.6, 0.1],
};
export const newPulley = () => ({
  stage: 'demo',
  separate: false,
  washers: [false, false],
  read: [false, false],
  play: 0,
  insert: 0,
  gap: 12.8,
  turned: false,
  pull: 0,
  note: '',
  errors: 0,
});
export const freePlay = (distance) => Number((distance - wheel - 2 * washer).toFixed(2));
export function layout(s) {
  const k = s.stage;
  const open = ['bore', 'washers', 'measure', 'play'].includes(k) || (k === 'demo' && s.separate);
  const cord = ['demo', 'pull', 'ideal', 'won'].includes(k) && !open;
  const angle = (s.turned ? Math.PI / 2 : 0) + (cord ? s.pull / radius : 0);
  return {
    open,
    cord,
    angle,
    gap: k === 'spin' ? s.gap : gap,
    insert: open ? 0 : k === 'axle' ? s.insert : 100,
    secured: !open && k !== 'axle',
  };
}
export function pulleyAction(s, key, value) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newPulley());
  if (k === 'won') return;
  const next = () => {
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
    s.note = '';
  };
  const fail = (note = k) => {
    s.note = note;
    s.errors++;
  };
  if (k === 'demo' && key === 'start') {
    s.separate = false;
    s.pull = 0;
    return next();
  }
  if (k === 'demo' && key === 'explode') {
    s.separate = !s.separate;
    return;
  }
  if (key === sliderKeys[k] && ranges[key]) {
    if (k === 'demo' && s.separate) return;
    const [min, max, step] = ranges[key];
    if (
      !Number.isFinite(value) ||
      value < min ||
      value > max ||
      Math.abs((value - min) / step - Math.round((value - min) / step)) > 1e-6
    )
      return;
    if (key === 'gap' && s.gap !== value) s.turned = false;
    s[key] = Number(value.toFixed(2));
    s.note = '';
    return;
  }
  if ((k === 'bore' || k === 'ideal') && /^ans[0-2]$/.test(key))
    return key === 'ans0' ? next() : fail();
  if (k === 'washers' && /^washer[01]$/.test(key)) {
    const i = Number(key[6]);
    s.washers[i] = !s.washers[i];
    s.note = '';
    return;
  }
  if (k === 'measure' && /^read[01]$/.test(key)) {
    s.read[Number(key[4])] = true;
    s.note = '';
    return;
  }
  if (k === 'spin' && key === 'turn') {
    if (s.gap !== gap) return fail(s.gap < gap ? 'tight' : 'loose');
    s.turned = true;
    s.note = '';
    return;
  }
  if (key !== 'check') return;
  if (k === 'washers') return s.washers.every(Boolean) ? next() : fail();
  if (k === 'measure' && s.read.every(Boolean)) return next();
  if (k === 'play') return s.play === freePlay(gap) ? next() : fail();
  if (k === 'axle' && s.insert === 100) return next();
  if (k === 'spin' && s.turned) return next();
  if (k === 'pull' && s.pull === stroke) next();
}
