import { manufacturingJobs } from './manufacturing.js';
export const job = manufacturingJobs.find((item) => item.code === 'S2');
export const hazards = ['spill', 'guard', 'stock', 'cable'];
export const stages = ['scan', ...hazards, 'compare', 'review'];
export const newAudit = () => ({
  stage: 'demo',
  focus: null,
  flags: [],
  records: {},
  choice: null,
  owner: null,
  after: false,
  seen: [],
  errors: 0,
  note: '',
});
export const complete = (s) =>
  hazards.every((h) => s.records[h]?.action === 0 && [0, 1].includes(s.records[h]?.owner));
export function auditAction(s, key) {
  if (key === 'reset') return Object.assign(s, newAudit());
  const k = s.stage;
  function next() {
    s.stage = stages[stages.indexOf(k) + 1] || 'won';
    s.focus = hazards.includes(s.stage) ? s.stage : null;
    s.after = ['review', 'won'].includes(s.stage);
    if (s.stage === 'compare') s.seen = ['before'];
    s.owner = s.choice = null;
    s.note = '';
  }
  function wrong(note) {
    s.note = note;
    s.errors++;
  }
  if (hazards.includes(key)) {
    if (['demo', 'scan', 'compare', 'won'].includes(k)) s.focus = key;
    return;
  }
  if (key === 'overview') {
    if (!hazards.includes(k)) s.focus = null;
    return;
  }
  if (k === 'demo' && key === 'start') return next();
  if (k === 'scan') {
    if (key === 'flag' && s.focus && !s.flags.includes(s.focus)) {
      s.flags.push(s.focus);
      s.focus = null;
      s.note = '';
    }
    if (key === 'check' && s.flags.length === hazards.length) next();
    return;
  }
  if (hazards.includes(k)) {
    if (/^ans[0-2]$/.test(key)) {
      s.choice = Number(key.at(-1));
      if (s.choice !== 0) return wrong(k);
      s.note = '';
    }
    if (/^owner[01]$/.test(key)) {
      s.owner = Number(key.at(-1));
      if (s.note === 'owner') s.note = '';
    }
    if (key === 'check') {
      if (s.choice !== 0) {
        s.note = k;
        return;
      }
      if (s.owner === null) {
        s.note = 'owner';
        return;
      }
      s.records[k] = { action: s.choice, owner: s.owner };
      next();
    }
    return;
  }
  if (k === 'compare' || k === 'won') {
    if (key === 'before' || key === 'after') {
      s.after = key === 'after';
      if (k === 'compare' && !s.seen.includes(key)) s.seen.push(key);
    }
    if (k === 'compare' && key === 'check' && s.seen.length === 2 && complete(s)) next();
    return;
  }
  if (k === 'review' && /^ans[0-2]$/.test(key)) {
    if (key !== 'ans0') return wrong(k);
    if (complete(s)) next();
  }
}
