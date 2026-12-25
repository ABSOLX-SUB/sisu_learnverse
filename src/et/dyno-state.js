import { machineJobs, speed } from './machines.js';

export const job = machineJobs[3];
export const volts = [8, 10, 12];
export const brakes = [1, 2, 3, 4, 5];
export const measuring = (s) => ['volts', 'brake', 'free'].includes(s.stage);
export const newDyno = () => ({
  stage: 'volts',
  volts: 8,
  brake: 1,
  power: 'off',
  light: [],
  fixed: [],
  marker: 12,
  warn: false,
  errors: 0,
});

// Illustrative permanent magnet motor with a viscous brake. At each brake setting
// load torque is proportional to speed, so I and rpm scale together with V.
// Use the course's 12 V line as the calibration for the five brake settings.
export function sample(volts, brake) {
  const amps = (12 + 2 * (brake - 1)) / 100;
  return {
    volts,
    brake,
    amps: Math.round((amps * 1000 * volts) / 12) / 1000,
    rpm: Math.round((speed(amps) * volts) / 12),
  };
}
export const activeLog = (s) => (s.stage === 'volts' ? s.light : s.fixed);
export function nextSetting(s) {
  if (s.stage === 'volts') return volts[s.light.length];
  if (s.stage === 'brake') return brakes[s.fixed.length];
}
export const canRecord = (s) =>
  s.power === 'steady' && s.stage !== 'free' && measuring(s) && s[s.stage] === nextSetting(s);

export function advance(s, key, value) {
  function next(stage) {
    s.stage = stage;
    s.power = 'off';
    s.warn = false;
  }
  function miss() {
    s.warn = true;
    s.errors++;
  }
  if (measuring(s)) {
    if (key === 'run' && s.power === 'off') s.power = 'settling';
    else if (key === 'settled' && s.power === 'settling') s.power = 'steady';
    else if (key === 'stop') s.power = 'off';
    else if ((key === s.stage || s.stage === 'free') && (key === 'volts' || key === 'brake')) {
      if (!(key === 'volts' ? volts : brakes).includes(value) || s[key] === value) return;
      if (s.stage !== 'free' && value !== nextSetting(s)) return;
      s[key] = value;
      if (s.power !== 'off') s.power = 'settling';
    } else if (key === 'record' && canRecord(s)) {
      activeLog(s).push(sample(s.volts, s.brake));
      if (nextSetting(s) === undefined) next(s.stage === 'volts' ? 'axis' : 'marker');
    }
  } else if ((s.stage === 'axis' || s.stage === 'why') && /^ans[012]$/.test(key)) {
    if (key === 'ans0') next(s.stage === 'axis' ? 'brake' : 'won');
    else miss();
  } else if (s.stage === 'marker') {
    if (key === 'move' && Number.isInteger(value) && value >= 12 && value <= 20) {
      s.marker = value;
      s.warn = false;
    }
    if (key === 'check') {
      if (s.marker / 100 === job.actions[1].target) next('drop');
      else miss();
    }
  } else if (s.stage === 'drop' && key === 'check') {
    if (value === job.actions[2].target) next('why');
    else miss();
  } else if (s.stage === 'won' && key === 'explore') {
    s.brake = 1;
    next('free');
  }
}
