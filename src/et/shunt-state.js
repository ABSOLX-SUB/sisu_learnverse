import { machineJobs } from './machines.js';

export const job = machineJobs.find((item) => item.code === '2.5.3');
// The course uses bit 0 for a reversed field and bit 1 for a reversed armature.
export const trials = [0, ...job.actions.slice(0, 3).map((action) => action.target)];
export const field = (bits) => (bits & 1 ? -1 : 1);
export const armature = (bits) => (bits & 2 ? -1 : 1);
export const torque = (bits) => field(bits) * armature(bits);
export const energized = (s) => s.power === 'ramp' || s.power === 'steady';
export const practicing = (s) => s.stage === 'trial' || s.stage === 'free';
export const initial = () => ({
  stage: 'trace',
  power: 'off',
  bits: 0,
  prediction: 0,
  log: [],
  pending: false,
  warn: '',
  errors: 0,
});

export function advance(s, key) {
  function wrong(reason) {
    if (s.warn !== reason) s.errors++;
    s.warn = reason;
  }
  if (s.stage === 'trace') {
    if (key === 'parallel') {
      s.stage = 'trial';
      s.warn = '';
    } else if (key === 'series') wrong('series');
    return;
  }
  if (s.stage === 'compare') {
    if (key === 'ans0') {
      s.stage = 'won';
      s.warn = '';
    } else if (key === 'ans1' || key === 'ans2') wrong(key);
    return;
  }
  if (s.stage === 'won') {
    if (key === 'explore') s.stage = 'free';
    return;
  }
  const guided = s.stage === 'trial',
    goal = trials[s.log.length];
  if (key === 'settled' && s.power === 'ramp') s.power = 'steady';
  if (key === 'stopped' && s.power === 'coast') {
    s.power = 'off';
    s.prediction = 0;
    s.warn = '';
    if (s.pending) {
      s.pending = false;
      if (s.log.length === trials.length) s.stage = 'compare';
    }
    return;
  }
  if (key === 'stop' && energized(s)) {
    s.power = 'coast';
    s.warn = '';
    return;
  }
  if (key === 'field' || key === 'armature') {
    if (s.power !== 'off') {
      s.warn = 'moving';
      return;
    }
    s.bits ^= key === 'field' ? 1 : 2;
    s.prediction = 0;
    s.warn = '';
    return;
  }
  if (s.power === 'off') {
    if (key === 'cw' || key === 'ccw') {
      s.prediction = key === 'cw' ? 1 : -1;
      s.warn = '';
    }
    if (key !== 'run') return;
    if (guided && s.bits !== goal) return wrong('setup');
    if (guided && !s.prediction) {
      s.warn = 'predict';
      return;
    }
    s.power = 'ramp';
    s.warn = '';
    if (guided && s.prediction !== torque(s.bits)) wrong('prediction');
    return;
  }
  if (!guided || s.power !== 'steady' || !['logCW', 'logCCW'].includes(key)) return;
  if ((key === 'logCW' ? 1 : -1) !== torque(s.bits)) return wrong('observe');
  s.log.push({ bits: s.bits, prediction: s.prediction });
  s.pending = true;
  s.power = 'coast';
  s.warn = '';
}
