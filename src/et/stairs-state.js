import { installationJobs } from './installation.js';
import { lights } from './installation-model.js';
export const job = installationJobs.find((j) => j.code === '7.7.2');
export const tests = ['foot', 'landing', 'return', 'match'];
export const steps = ['demo', ...tests, 'pairs', 'compare', 'fault', 'verify', 'won'];
export const newStairs = () => ({ stage: 'demo', mask: 0, log: [], note: '', errors: 0 });
export const broken = (s) => s.stage === 'compare' || s.stage === 'fault';
export const switching = (s) =>
  s.stage === 'demo' || tests.includes(s.stage) || s.stage === 'compare' || s.stage === 'verify';
export const pair = (mask) => String(mask & 1) + String(mask >> 1);
export const normalLamp = (mask) => lights(job.id, mask)[0];
export function reading(s) {
  const a = s.mask & 1,
    b = s.mask >> 1;
  const on = normalLamp(s.mask) && !(broken(s) && a === 1);
  return { a, b, on };
}
export function stairAction(s, k, value) {
  if (k === 'reset') return Object.assign(s, newStairs());
  if (k === 'start' && s.stage === 'demo')
    return Object.assign(s, newStairs(), { stage: tests[0] });
  if (switching(s) && (k === 'A' || k === 'B')) {
    s.mask ^= k === 'A' ? 1 : 2;
    s.note = '';
    return;
  }
  const index = tests.indexOf(s.stage);
  let mistake = '';
  if (k === 'check' && index !== -1) {
    if (s.mask !== job.actions[index].target) mistake = s.stage;
    else s.log.push(s.mask);
  } else if (k === 'answer' && [0, 1, 2].includes(value)) {
    if (s.stage === 'pairs') {
      if (value !== 0) mistake = value === 1 ? 'opposite' : 'oneEnd';
    } else if (s.stage === 'fault') {
      if (value !== 1) mistake = value === 0 ? 'lamp' : 'zero';
    } else return;
  } else if (k === 'check' && ['compare', 'verify'].includes(s.stage)) {
    if (s.mask !== 3) mistake = 'selectOne';
  } else return;
  s.note = mistake;
  if (mistake) {
    s.errors++;
    return;
  }
  s.stage = steps[steps.indexOf(s.stage) + 1];
  if (s.stage === 'verify') s.mask = 0;
}
