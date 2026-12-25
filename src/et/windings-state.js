import { machineJobs, pairs, resistance } from './machines.js';
export const job = machineJobs[0];
export const steps = [
  'meter',
  'probe',
  'paths',
  'identify',
  'cap',
  'spin',
  'direction',
  'phase',
  'won',
];
export const questions = { paths: 1, identify: 2, phase: 3 };
export function newWindings() {
  return { stage: 'meter', errors: 0, leads: '', log: {}, warn: false };
}
export function reading(pair) {
  const index = pairs.indexOf([...pair].sort().join(''));
  if (index < 0) return '—';
  return resistance[index] === null ? 'OL' : resistance[index] + ' Ω';
}
export const testing = (s) => ['probe', 'paths', 'identify'].includes(s.stage);
export const fitted = (s) => ['spin', 'direction', 'phase', 'won'].includes(s.stage);
export function advance(s, key) {
  const k = s.stage;
  function next() {
    s.stage = steps[steps.indexOf(k) + 1];
    s.warn = false;
  }
  if (k === 'meter' && key === 'ohm') next();
  else if (k === 'probe') {
    if (key === 'clear') s.leads = '';
    else if (/^[A-D]$/.test(key)) {
      if (s.leads.length === 2) s.leads = '';
      if (s.leads === key) {
        s.leads = '';
        return;
      }
      s.leads += key;
      if (s.leads.length === 2) {
        const pair = [...s.leads].sort().join('');
        s.log[pair] = reading(pair);
      }
    } else if (key === 'review' && pairs.every((p) => s.log[p])) next();
  } else if (k === 'spin' && key === 'start') next();
  else {
    const correct = k in questions ? 'ans0' : k === 'cap' ? 'CD' : k === 'direction' ? 'cw' : null;
    if (!correct) return;
    if (key === correct) {
      next();
      if (k === 'identify') s.leads = '';
    } else if (
      k in questions ? /^ans[12]$/.test(key) : k === 'cap' ? key === 'AB' : key === 'ccw'
    ) {
      s.errors++;
      s.warn = true;
    }
  }
}
