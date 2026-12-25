import { installationJobs } from './installation.js';
export const job = installationJobs.find((j) => j.code === '7.7.3');
export const controls = ['main', 'rcd', 'm1', 'm2', 'm3'];
export const steps = [
  'demo',
  'isolate',
  'branch',
  'overload',
  'scope',
  'imbalance',
  'compare',
  'neutral',
  'earth',
  'tag',
  'won',
];
const devices = [...controls, 'N', 'PE'];
export function newPanel() {
  return { stage: 'demo', open: [], trip: '', note: '', errors: 0 };
}
export function branches(s) {
  const shared = !s.open.includes('main') && !s.open.includes('rcd');
  return controls.slice(2).map((id) => shared && !s.open.includes(id));
}
export function tagIndex(s, i) {
  return s.stage === 'tag' && i === 1 ? 2 : i;
}
// These are snapshots at the instant of each virtual fault, not live meter readings.
export const events = {
  overload: { device: 'm3', out: 18, back: 18 },
  imbalance: { device: 'rcd', out: 2, back: 1.95 },
};
export const trippedDevice = (s) => (s.trip === 'test' ? 'rcd' : events[s.trip]?.device);
export const sample = (s) => events[s.trip || s.stage];
const targets = {
  isolate: 'main',
  overload: events.overload.device,
  scope: 'ans2',
  imbalance: events.imbalance.device,
  compare: 'ans1',
  neutral: 'N',
  earth: 'ans0',
  tag: 'ans0',
};
function change(s, stage, open = [], trip = '') {
  Object.assign(s, { stage, open, trip, note: '' });
}
function simulate(s, kind, stage) {
  change(s, stage, [events[kind].device], kind);
}
function toggle(s, key) {
  s.open = s.open.includes(key) ? s.open.filter((id) => id !== key) : [...s.open, key];
}
export function panelAction(s, key) {
  if (key === 'reset') return Object.assign(s, newPanel());
  if (s.stage === 'demo') {
    if (key === 'test') {
      if (s.trip || s.open.includes('main') || s.open.includes('rcd')) {
        s.note = 'restore';
        return;
      }
      s.trip = 'test';
      s.open.push('rcd');
      s.note = 'test';
      return;
    }
    if (key === 'start') return change(s, 'isolate');
    if (key === 'normal') return change(s, 'demo');
    if (key === 'overload' || key === 'imbalance') return simulate(s, key, 'demo');
    if (key === 'N' || key === 'PE') {
      s.note = key;
      return;
    }
    if (!controls.includes(key)) return;
    if (s.trip) {
      s.note = 'restore';
      return;
    }
    toggle(s, key);
    s.note = key;
    return;
  }
  if (key === 'test') {
    if (s.stage === 'branch') return;
    key = 'rcd';
  }
  const stage = s.stage;
  if (stage === 'won') return;
  if (stage === 'branch') {
    if (controls.includes(key)) {
      toggle(s, key);
      s.note = '';
      return;
    }
    if (key !== 'check') return;
    if (s.open.length !== 1 || !s.open.includes('m2')) {
      s.note = 'branch';
      s.errors++;
      return;
    }
    return change(s, 'overload');
  }
  if (targets[stage].startsWith('ans') ? !/^ans[0-2]$/.test(key) : !devices.includes(key)) return;
  if (key !== targets[stage]) {
    s.errors++;
    s.note = stage;
    return;
  }
  const next = steps[steps.indexOf(stage) + 1];
  if (stage === 'overload' || stage === 'imbalance') simulate(s, stage, next);
  else if (stage === 'isolate') change(s, next, [key]);
  else if (stage === 'scope') change(s, next);
  else change(s, next, ['main']);
}
