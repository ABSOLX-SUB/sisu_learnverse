import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === 'S1');
export const steps = ['face', 'mark', 'cut', 'trace', 'which', 'plan', 'right', 'area'];
export const width = 60,
  depth = 40,
  height = 30,
  stepWidth = 20,
  drop = job.actions[1].target;
export const inset = width - stepWidth,
  level = height - drop;
export const outline = [
  [0, 0],
  [width, 0],
  [width, level],
  [inset, level],
  [inset, height],
  [0, height],
  [0, 0],
];
export const sliders = {
  demo: 'lift',
  mark: 'mark',
  cut: 'cut',
  plan: 'plan',
  right: 'right',
  area: 'area',
};
const limits = ({ min, max, step }) => [min, max, step];
export const ranges = {
  lift: [0, 100, 1],
  mark: [5, 50, 5],
  cut: limits(job.actions[1]),
  plan: [5, 55, 5],
  right: [5, 25, 5],
  area: limits(job.actions[3]),
};
export const newBlock = () => ({
  stage: 'demo',
  lift: 78,
  mark: 10,
  cut: 0,
  trace: 0,
  plan: 20,
  right: 10,
  area: job.actions[3].max,
  errors: 0,
  note: '',
});
export function layout(s) {
  const k = s.stage;
  const d = k === 'demo' ? drop : s.cut;
  const w = k === 'demo' ? stepWidth : s.mark;
  return {
    x: width - w,
    y: height - d,
    removed: w * d,
    area: width * height - w * d,
    lift: k === 'demo' ? s.lift : 0,
  };
}
export function blockAction(s, key, value) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newBlock());
  if (k === 'won') return;
  const advance = () => {
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
    s.note = '';
  };
  const fail = () => {
    s.note = k;
    s.errors++;
  };
  if (k === 'demo' && key === 'start') return advance();
  if (k === 'demo' && key === 'toggle') {
    s.lift = s.lift ? 0 : 100;
    return;
  }
  if (sliders[k] === key && ranges[key]) {
    const [min, max, stride] = ranges[key];
    if (!Number.isFinite(value) || value < min || value > max || (value - min) % stride) return;
    s[key] = value;
    s.note = '';
    return;
  }
  if ((k === 'face' || k === 'which') && /^ans[0-2]$/.test(key))
    return key === 'ans0' ? advance() : fail();
  if (k === 'trace') {
    if (key === 'undo') {
      s.trace = Math.max(0, s.trace - 1);
      s.note = '';
      return;
    }
    if (key === 'point' && s.trace < outline.length - 1 && Array.isArray(value)) {
      const [x, y] = value;
      if (
        !Number.isInteger(x) ||
        !Number.isInteger(y) ||
        x % 10 ||
        y % 10 ||
        x < 0 ||
        x > width ||
        y < 0 ||
        y > height
      )
        return;
      const [nx, ny] = outline[s.trace + 1];
      if (x !== nx || y !== ny) return fail();
      s.trace++;
      s.note = '';
      return;
    }
  }
  if (key !== 'check') return;
  const targets = {
    mark: stepWidth,
    cut: drop,
    trace: outline.length - 1,
    plan: inset,
    right: level,
    area: layout(s).area,
  };
  if (Object.hasOwn(targets, k)) return s[k] === targets[k] ? advance() : fail();
}
