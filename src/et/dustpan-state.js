import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === '8.5.3');
export const steps = ['width', 'tabs', 'trim', 'fold', 'join', 'handle', 'sweep', 'inspect'];
export const sliders = {
  demo: 'progress',
  width: 'width',
  fold: 'fold',
  handle: 'offset',
  sweep: 'gap',
};
export const ranges = {
  width: [job.actions[0].min, job.actions[0].max, job.actions[0].step],
  progress: [0, 100, 1],
  fold: [0, 100, 1],
  offset: [-40, 40, 5],
  gap: [0, 8, 1],
};
export const newDustpan = () => ({
  stage: 'demo',
  progress: 100,
  width: 200,
  cut: [false, false],
  fold: 0,
  rivets: [false, false],
  offset: 25,
  gap: 6,
  tested: false,
  swept: false,
  sweepCount: 0,
  note: '',
  errors: 0,
});
// The blank dimensions omit bend and hem allowances, as in the card exercise.
// Side walls first, then the back, then the two tabs around the outside.
export function layout(s) {
  const k = s.stage,
    demo = k === 'demo',
    p = demo ? s.progress : s.fold;
  const ramp = (a, b) => Math.min(1, Math.max(0, (p - a) / (b - a)));
  const assembled = demo ? p === 100 : ['sweep', 'inspect', 'won'].includes(k);
  return {
    side: 90 * ramp(0, 40),
    rear: 90 * ramp(40, 80),
    tab: 90 * ramp(80, 100),
    pattern: ['width', 'tabs', 'trim'].includes(k),
    handle: assembled || k === 'handle',
    offset: k === 'handle' ? s.offset : 0,
    gap: k === 'sweep' ? s.gap : 0,
    rivets: demo ? [assembled, assembled] : s.rivets,
  };
}
export function dustpanAction(s, key, value) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newDustpan());
  if (k === 'won') return;
  const next = () => {
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
    s.note = '';
  };
  const fail = (why = k) => {
    s.note = why;
    s.errors++;
  };
  if (k === 'demo' && key === 'start') return next();
  if (sliders[k] === key && ranges[key]) {
    const [min, max, step] = ranges[key];
    if (!Number.isFinite(value) || value < min || value > max || (value - min) % step !== 0) return;
    if (key === 'gap' && s.gap !== value) s.swept = false;
    s[key] = value;
    s.note = '';
    return;
  }
  if ((k === 'tabs' || k === 'inspect') && /^ans[0-2]$/.test(key))
    return key === 'ans0' ? next() : fail();
  if (k === 'trim' && /^tab[01]$/.test(key)) return fail('tabs');
  if (k === 'trim' && /^waste[01]$/.test(key)) {
    s.cut[Number(key.at(-1))] = true;
    s.note = '';
    return;
  }
  if (k === 'join' && /^rivet[01]$/.test(key)) {
    s.rivets[Number(key.at(-1))] = true;
    s.note = '';
    return;
  }
  if (k === 'sweep' && key === 'brush') {
    s.swept = true;
    s.sweepCount++;
    if (s.gap > 0) s.tested = true;
    s.note = '';
    return;
  }
  if (key !== 'check') return;
  switch (k) {
    case 'width':
      return s.width === job.actions[0].target ? next() : fail();
    case 'trim':
      return s.cut.every(Boolean) ? next() : fail();
    case 'fold':
      return s.fold === 100 ? next() : fail();
    case 'join':
      return s.rivets.every(Boolean) ? next() : fail();
    case 'handle':
      return s.offset === 0 ? next() : fail();
    case 'sweep':
      return s.tested && s.swept && s.gap === 0 ? next() : fail();
  }
}
