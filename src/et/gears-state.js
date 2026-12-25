import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === 'S5');
export const stages = ['driver', 'speed', 'count', 'flow', 'predict', 'run', 'direction'];
export const pairs = [
  [12, 36],
  [12, 24],
  [20, 60],
];
export const tau = 2 * Math.PI;
export const newGears = () => ({
  stage: 'demo',
  pair: 0,
  idler: false,
  rpm: 60,
  prediction: 0,
  travel: 0,
  running: false,
  slow: false,
  note: '',
  errors: 0,
});
export const free = (s) => s.stage === 'demo' || s.stage === 'won';
export const playback = (s) => free(s) || ['count', 'run', 'direction'].includes(s.stage);
export const output = (s) => (s.rpm * pairs[s.pair][0]) / pairs[s.pair][1];
export const target = (s) => (s.stage === 'count' ? 12 : s.stage === 'run' ? 36 : Infinity);
export const progress = (s) => s.travel >= target(s);
export const canDrag = (s) => free(s) || s.stage === 'direction';
// Travel is measured in tooth pitches at the mesh, shared by every shaft.
export function layout(s) {
  const [input, driven] = pairs[s.pair];
  const counts = s.idler ? [input, input === 20 ? 26 : 16, driven] : [input, driven];
  const module = [0.205, 0.249, 0.123][s.pair];
  let edge = (-counts.reduce((a, n) => a + n, 0) * module) / 2;
  return counts.map((n, i) => {
    const r = (n * module) / 2,
      x = edge + r;
    edge += r * 2;
    return {
      n,
      r,
      x,
      module,
      role: i === 0 ? 'input' : i === counts.length - 1 ? 'output' : 'idler',
      sign: i % 2 ? -1 : 1,
    };
  });
}
export const angle = (g, travel) => (tau * ((g.sign === 1 ? 0 : 0.5) + g.sign * travel)) / g.n;
export function advance(s, seconds) {
  if (!s.running || !Number.isFinite(seconds) || seconds <= 0) return;
  s.travel = Math.min(
    target(s),
    s.travel + ((seconds * s.rpm * pairs[s.pair][0]) / 60) * (s.slow ? 0.25 : 1),
  );
  if (progress(s)) s.running = false;
}
export function gearAction(s, key, v) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newGears());
  function next() {
    s.stage = stages[stages.indexOf(k) + 1] || 'won';
    s.running = false;
    s.note = '';
    if (s.stage === 'count' || s.stage === 'run') {
      s.travel = 0;
      s.slow = true;
    }
  }
  function assess(correct) {
    if (correct) next();
    else {
      s.errors++;
      s.note = k;
    }
  }
  if (k === 'demo' && key === 'start') {
    Object.assign(s, newGears(), { rpm: 0 });
    return next();
  }
  if (free(s) && (key === 'idler' || key === 'pair')) {
    if (key === 'idler') s.idler = !s.idler;
    else if (Number.isInteger(v) && pairs[v]) s.pair = v;
    else return;
    s.travel = 0;
    s.running = false;
    return;
  }
  if (playback(s)) {
    if (key === 'play' && s.rpm) {
      if (progress(s)) s.travel = 0;
      s.running = !s.running;
    }
    if (key === 'slow') s.slow = !s.slow;
    if (key === 'rewind') {
      s.running = false;
      s.travel = 0;
    }
    if (key === 'tooth' && !progress(s)) {
      s.running = false;
      s.travel = Math.min(target(s), Math.floor(s.travel + 1e-8) + 1);
    }
    if (key === 'drag' && canDrag(s) && Number.isFinite(v)) {
      s.running = false;
      s.travel = v;
    }
  }
  if (
    (free(s) || k === 'speed') &&
    key === 'rpm' &&
    Number.isInteger(v) &&
    v >= 0 &&
    v <= 180 &&
    v % 10 === 0
  ) {
    s.rpm = v;
    s.note = '';
    if (v === 0) s.running = false;
  }
  if (k === 'driver' && ['input', 'output'].includes(key)) assess(key === 'input');
  if (k === 'speed' && key === 'check') assess(s.rpm === job.actions[0].target);
  if ((k === 'count' || k === 'run') && key === 'check' && progress(s)) next();
  if (k === 'flow' && /^ans[0-2]$/.test(key))
    assess(Number(job.actions[1].options[Number(key.at(-1))]) === pairs[0][0] * s.rpm);
  if (k === 'predict') {
    if (key === 'prediction' && Number.isInteger(v) && v >= 0 && v <= 120 && v % 5 === 0) {
      s.prediction = v;
      s.note = '';
    }
    if (key === 'check') assess(s.prediction === output(s));
  }
  if (k === 'direction' && /^ans[0-2]$/.test(key)) assess(key === 'ans0');
}
