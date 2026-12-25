import { manufacturingJobs } from './manufacturing.js';

export const job = manufacturingJobs.find((j) => j.code === 'S10');
export const capacity = 20,
  fixed = 3000;
export const stages = ['fixed', 'unit', 'predict', 'recover', 'fill', 'surplus', 'rise', 'verify'];
export const question = { fixed: 0, unit: 1, predict: 2, surplus: 3, rise: 4 };
export const newBatch = () => ({
  stage: 'demo',
  sold: 8,
  price: 700,
  cost: 450,
  answer: 0,
  note: '',
  errors: 0,
});
export const free = (s) => s.stage === 'demo' || s.stage === 'won';
export const operating = (s) => free(s) || ['recover', 'fill', 'verify'].includes(s.stage);
export const goal = (s) => (s.stage === 'fill' ? capacity : totals(s).needed);
export const ready = (s) => !free(s) && operating(s) && s.sold === goal(s);
// Each order is made and sold together. Setup is charged once, even with no orders.
export function totals({ price, cost, sold }) {
  const unit = price - cost;
  const revenue = price * sold,
    variable = cost * sold,
    total = fixed + variable;
  return {
    unit,
    revenue,
    variable,
    total,
    contribution: sold * unit,
    balance: revenue - total,
    needed: unit > 0 ? Math.ceil(fixed / unit) : null,
  };
}
export function limits(s, id) {
  if (id === 'answer') return job.actions[question[s.stage]];
  if (id === 'price') return { min: 400, max: 900, step: 25 };
  if (id === 'cost') return { min: 350, max: 600, step: 25 };
}
export function batchAction(s, key, v) {
  const k = s.stage;
  if (key === 'reset') return Object.assign(s, newBatch());
  function next() {
    s.stage = stages[stages.indexOf(k) + 1] || 'won';
    s.answer = 0;
    s.note = '';
    if (s.stage === 'rise') {
      s.cost = 500;
      s.sold = 0;
    }
  }
  function assess(ok) {
    if (ok) next();
    else {
      s.errors++;
      s.note = k;
    }
  }
  if (k === 'demo' && key === 'start') {
    Object.assign(s, newBatch(), { sold: 0 });
    return next();
  }
  if (operating(s)) {
    if (key === 'sell' || key === 'five' || key === 'undo' || key === 'clear') {
      const delta = { sell: 1, five: 5, undo: -1, clear: -s.sold }[key];
      s.sold = Math.max(0, Math.min(capacity, s.sold + delta));
      s.note = '';
      return;
    }
    if (key === 'check' && !free(s) && ready(s)) return next();
  }
  if (
    (free(s) && ['cost', 'price'].includes(key)) ||
    (key === 'answer' && Object.hasOwn(question, k) && k !== 'fixed')
  ) {
    const { min, max, step } = limits(s, key);
    if (Number.isInteger(v) && v >= min && v <= max && (v - min) % step === 0) {
      s[key] = v;
      s.note = '';
    }
    return;
  }
  if (k === 'fixed' && /^ans[0-2]$/.test(key)) assess(key === 'ans0');
  if (key === 'check' && Object.hasOwn(question, k) && k !== 'fixed') {
    const r = totals(s);
    assess(s.answer === (k === 'unit' ? r.unit : k === 'surplus' ? r.balance : r.needed));
  }
}
