import { installationJobs } from './installation.js';
import { lights } from './installation-model.js';
export const job = installationJobs.find((j) => j.code === '7.7.1');
export const tests = ['study', 'both', 'bed', 'dark'];
export const steps = ['demo', 'plan', ...tests, 'fault', 'load', 'isolate', 'won'];
export function newRooms() {
  return { stage: 'demo', mask: 3, plan: ['', '', ''], log: [], amps: 0, note: '', errors: 0 };
}
export const switching = (s) =>
  s.stage === 'demo' || s.stage === 'fault' || tests.includes(s.stage);
export const powered = (s) => !['plan', 'won'].includes(s.stage);
export function roomLights(s) {
  const [a, b] = lights(job.id, s.mask);
  return [a, s.stage === 'fault' ? a : b];
}
export function roomAction(s, k, value) {
  if (k === 'reset') return Object.assign(s, newRooms());
  if (k === 'start' && s.stage === 'demo')
    return Object.assign(s, newRooms(), { stage: 'plan', mask: 0 });
  if (switching(s) && (k === 'A' || k === 'B')) {
    s.mask ^= k === 'A' ? 1 : 2;
    s.note = '';
    return;
  }
  if (s.stage === 'plan' && k === 'assign' && ['A', 'B', 'out'].includes(value)) {
    const i = s.plan.indexOf('');
    if (i !== -1) s.plan[i] = value;
    s.note = '';
    return;
  }
  if (s.stage === 'plan' && k === 'undo') {
    const i = s.plan.findLastIndex((v) => v !== '');
    if (i >= 0) s.plan[i] = '';
    s.note = '';
    return;
  }
  if (
    s.stage === 'load' &&
    k === 'amps' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 10 &&
    Number.isInteger(value * 2)
  ) {
    s.amps = value;
    s.note = '';
    return;
  }
  let reason = '';
  const index = tests.indexOf(s.stage);
  if (index >= 0) {
    if (k !== 'check') return;
    if (s.mask !== job.actions[index].target) reason = s.stage;
    else s.log.push(s.mask);
  } else
    switch (s.stage) {
      case 'plan':
        if (k !== 'check') return;
        if (s.plan.includes('')) {
          s.note = 'finish';
          return;
        }
        if (s.plan[0] !== 'A') reason = 'first';
        else if (s.plan[1] !== 'B') reason = 'second';
        else if (s.plan[2] !== 'out') reason = 'separate';
        if (reason) s.plan.fill('', reason === 'first' ? 0 : reason === 'second' ? 1 : 2);
        break;
      case 'fault':
        if (k !== 'answer' || ![0, 1, 2].includes(value)) return;
        if (value !== 1) reason = value === 0 ? 'series' : 'outlet';
        break;
      case 'load':
        if (k !== 'check') return;
        if (s.amps !== job.actions[4].target) reason = 'load';
        break;
      case 'isolate':
        if (k !== 'answer' || ![0, 1].includes(value)) return;
        if (value !== 0) reason = 'isolate';
        break;
      default:
        return;
    }
  s.note = reason;
  if (reason) {
    s.errors++;
    return;
  }
  s.stage = steps[steps.indexOf(s.stage) + 1];
  if (s.stage === 'fault') s.mask = 1;
  if (s.stage === 'load') s.mask = 0;
}
