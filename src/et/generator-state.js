import { machineJobs, loads } from './machines.js';

export const job = machineJobs[4];
export const reference = 900;
export const speeds = [600, reference, 1200];
export const bank = [0, ...loads.map((l) => l.ohms)]; // 0 is the open selector position, never a short.
export const operating = (s) => s.stage === 'test' || s.stage === 'free';
export const initial = () => ({
  stage: 'identify',
  power: 'off',
  rpm: reference,
  load: 0,
  log: [],
  pending: false,
  warn: false,
  errors: 0,
});

// Fit E = V + I r to the two handbook observations at the same shaft speed.
const [first, second] = loads;
const internal =
  (first.volts - second.volts) / (second.volts / second.ohms - first.volts / first.ohms);
const emfPerRpm = (first.volts * (1 + internal / first.ohms)) / reference;
const torqueConstant = (emfPerRpm * 60) / (2 * Math.PI);
export function reading(rpm, load) {
  const emf = rpm * emfPerRpm;
  const amps = load === 0 ? 0 : emf / (internal + load);
  const volts = emf - amps * internal;
  return {
    rpm,
    load,
    volts: +volts.toFixed(3),
    ma: +(amps * 1000).toFixed(3),
    watts: +(amps * volts).toFixed(4),
    torque: +(amps * torqueConstant * 1000).toFixed(2),
  };
}
export function recordable(s) {
  return (
    s.stage === 'test' &&
    s.power === 'steady' &&
    !s.pending &&
    s.rpm === reference &&
    s.load === bank[s.log.length]
  );
}
export function advance(s, key, value) {
  const k = s.stage;
  function next(stage) {
    s.warn = false;
    s.stage = stage;
  }
  function miss() {
    s.warn = true;
    s.errors++;
  }
  if (k === 'identify') {
    if (key === 'generator') next('control');
    else if (key === 'drive') miss();
  } else if (k === 'control' || k === 'compare') {
    if (key === 'ans0') next(k === 'control' ? 'test' : 'won');
    else if (['ans1', 'ans2'].includes(key)) miss();
  } else if (operating(s)) {
    if (
      key === 'load' &&
      s.power === 'off' &&
      bank.includes(value) &&
      (k === 'free' || value === bank[s.log.length])
    )
      s.load = value;
    if (
      key === 'rpm' &&
      speeds.includes(value) &&
      value !== s.rpm &&
      !s.pending &&
      s.power !== 'coast'
    ) {
      s.rpm = value;
      if (s.power !== 'off') s.power = 'ramp';
    }
    if (key === 'run' && s.power === 'off' && (k === 'free' || s.load === bank[s.log.length]))
      s.power = 'ramp';
    if (key === 'settled' && s.power === 'ramp') s.power = 'steady';
    if (key === 'record' && recordable(s)) {
      s.log.push(reading(s.rpm, s.load));
      s.pending = true;
    }
    if (key === 'stop' && ['steady', 'ramp'].includes(s.power)) s.power = 'coast';
    if (key === 'stopped' && s.power === 'coast') {
      s.power = 'off';
      if (s.pending && s.load !== 0) next('current');
      s.pending = false;
    }
  } else if ((k === 'current' || k === 'watts') && key === 'check') {
    const row = s.log.at(-1);
    const answer = k === 'current' ? row.ma : row.watts;
    if (value !== answer) miss();
    else if (k === 'current') next('watts');
    else next(s.log.length === bank.length ? 'compare' : 'test');
  } else if (k === 'won' && key === 'explore') {
    next('free');
    s.load = 0;
  }
}
