import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((j) => j.code === '8.3.1');
export const steps = ['datum', 'margin', 'pins', 'waste', 'fit', 'inspect', 'finish', 'lever'];
export const newOpener = () => ({
  stage: 'demo',
  preview: 'tool',
  edges: [],
  margin: 0,
  pins: [],
  travel: 0,
  note: '',
  errors: 0,
});

// Shared millimetre contours for the template, solid and accessible plan.
const arc = (x, r, from, to, n = 48) =>
  Array.from({ length: n + 1 }, (_, i) => {
    const a = from + ((to - from) * i) / n;
    return [x + r * Math.cos(a), r * Math.sin(a)];
  });
const half = Math.PI / 2;
export const contours = [
  [
    [-25, -25],
    [-16, -23],
    [3, -10],
    ...arc(40, 10, -half, half),
    [3, 10],
    [-16, 23],
    ...arc(-25, 25, half, half * 3).slice(0, -1),
  ],
  [...arc(-25, 16, 0.55, Math.PI * 2 - 0.55), [-11.5, -5], [-11.5, 5]],
  arc(40, 4, 0, Math.PI * 2).slice(0, -1),
];
export const marks = [-25, 40];
export function layout(s) {
  const k = s.stage;
  const tool =
    k === 'demo' ? s.preview === 'tool' : ['fit', 'inspect', 'finish', 'lever', 'won'].includes(k);
  return {
    tool,
    template: k === 'demo' ? s.preview === 'template' : ['margin', 'pins', 'waste'].includes(k),
    offset: k === 'margin' ? s.margin - 1 : 0,
    fitted: tool && k !== 'fit',
    burr: ['fit', 'inspect', 'finish'].includes(k),
  };
}
export function openerAction(s, key, v) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newOpener());
  if (k === 'won') return;
  const next = () => {
    s.note = '';
    s.stage = steps[steps.indexOf(k) + 1] || 'won';
  };
  const fail = () => {
    s.note = k;
    s.errors++;
  };
  function toggle(list) {
    if (list.includes(key)) list.splice(list.indexOf(key), 1);
    else {
      if (list.length === 2) list.shift();
      list.push(key);
    }
    s.note = '';
  }
  if (k === 'demo') {
    if (['stock', 'template', 'tool'].includes(key)) s.preview = key;
    if (key === 'start') next();
  } else if (k === 'datum') {
    if (/^edge[0-3]$/.test(key)) toggle(s.edges);
    if (key === 'check') {
      if (s.edges.length === 2 && s.edges[0][4] % 2 !== s.edges[1][4] % 2) next();
      else fail();
    }
  } else if (k === 'margin') {
    const { min, max, step, target } = job.actions[1];
    if (key === 'margin' && Number.isFinite(v) && v >= min && v <= max && v % step === 0) {
      s.margin = v;
      s.note = '';
    }
    if (key === 'check') s.margin === target ? next() : fail();
  } else if (k === 'pins') {
    if (/^pin[01]$/.test(key)) toggle(s.pins);
    if (key === 'check') s.pins.length === 2 ? next() : fail();
  } else if (k === 'waste') {
    if (key === 'scrap') next();
    else if (key === 'handle') fail();
  } else if (k === 'fit' && key === 'cap') next();
  else if (k === 'inspect' && /^ans[0-2]$/.test(key)) key === 'ans0' ? next() : fail();
  else if (k === 'finish') {
    if (key === 'travel' && Number.isFinite(v) && v >= 0 && v <= 100) s.travel = v;
    if (key === 'check' && s.travel === 100) next();
  } else if (k === 'lever') {
    if (key === 'far') next();
    else if (key === 'near') fail();
  }
}
