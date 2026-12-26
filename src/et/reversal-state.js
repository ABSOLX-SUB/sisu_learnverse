import { machineJobs, rotation } from './machines.js';

export const job = machineJobs[1];
export const trials = [job.actions[1].start, job.actions[1].target, job.actions[2].target];
export const signs = (bits) => [1, 2].map((mask) => (bits & mask ? '−' : '+'));
export const editable = (s) => s.stage === 'set' || s.stage === 'free';
export const newReversal = () => ({
  stage: 'ready',
  bits: 0,
  log: [],
  errors: 0,
  warn: false,
  last: null,
});

export function advance(s, key) {
  const k = s.stage;
  function next(stage) {
    s.stage = stage;
    s.warn = false;
  }
  function miss() {
    s.errors++;
    s.warn = true;
  }
  if (editable(s) && (key === 'M' || key === 'A')) {
    s.bits ^= key === 'M' ? 1 : 2;
    s.warn = false;
    s.last = null;
  } else if (k === 'set' && key === 'check') {
    if (s.bits === trials[s.log.length]) next('predict');
    else miss();
  } else if (k === 'predict' && key === 'edit') next('set');
  else if (k === 'predict' && ['cw', 'ccw'].includes(key)) {
    if (key === (rotation(s.bits) === 1 ? 'cw' : 'ccw')) next('run');
    else miss();
  } else if (['ready', 'record', 'free'].includes(k) && key === 'start') next('run');
  else if (k === 'run' && key === 'stopped') {
    s.last = s.bits;
    if (!s.log.length) next('record');
    else if (s.log.length === trials.length) next('free');
    else {
      s.log.push(s.bits);
      next(s.log.length === trials.length ? 'why' : 'set');
    }
  } else if ((k === 'record' || k === 'why') && /^ans[012]$/.test(key)) {
    if (key !== 'ans0') miss();
    else if (k === 'record') {
      s.log.push(s.bits);
      next('set');
    } else next('won');
  } else if (k === 'won' && key === 'explore') next('free');
}
