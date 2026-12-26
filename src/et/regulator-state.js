import { analogueJobs, regulated } from './analogue.js';
export const job = analogueJobs[2];
export const loads = [0, 25, 50];
export const complete = (s) => s.stage === 'won' || s.stage === 'free';
export function initial() {
  return {
    stage: 'pins',
    pins: 0,
    installed: false,
    power: false,
    vin: 12,
    load: 0,
    amplitude: 0,
    log: [],
    errors: 0,
    warn: '',
  };
}
// The trainer's input range applies to the whole waveform, including its peaks.
export function range(s) {
  return s.stage === 'fix'
    ? { min: 0, max: 2, step: 0.25, value: s.amplitude }
    : { min: 8 + s.amplitude, max: 14 - s.amplitude, step: 0.5, value: s.vin };
}
export function sample(s, ms) {
  // One period of the simulated upstream ripple is 10 ms.
  const input = s.power ? s.vin + s.amplitude * Math.cos((Math.PI * ms) / 5) : 0;
  const output = s.power ? regulated(input) : 0;
  return { input, output, watts: ((input - output) * s.load) / 1000 };
}
export function reading(s) {
  const trough = sample(s, 5);
  const peak = sample(s, 0);
  return { ...trough, load: s.load, peak: peak.output, dropout: s.power && trough.output < 9 };
}
export function advance(s, key, value) {
  const k = s.stage;
  s.warn = '';
  const wrong = (reason) => {
    s.warn = reason;
    s.errors++;
  };
  if (k === 'won' && key === 'free') {
    s.stage = 'free';
    s.amplitude = 0;
    s.power = true;
    return;
  }
  if (k === 'pins' && /^pin[123]$/.test(key)) {
    // Mark IN, OUT and then common on the unpowered trainer.
    const order = [1, 3, 2];
    if (order.indexOf(Number(key.at(-1))) < s.pins) return;
    const expected = order[s.pins];
    if (key !== 'pin' + expected) return wrong('pin' + expected);
    if (++s.pins === 3) s.stage = 'return';
  } else if (k === 'return' && ['ground', 'positive'].includes(key)) {
    if (key !== 'ground') return wrong('return');
    s.installed = true;
    s.stage = 'start';
  } else if (key === 'power' && (k === 'start' || k === 'free')) {
    s.power = !s.power;
    if (k === 'start') s.stage = 'output';
  } else if (k === 'output' && ['9v', '12v', '3v'].includes(key)) {
    if (key !== '9v') return wrong('output');
    s.log.push(reading(s));
    s.stage = 'load';
  } else if ((k === 'load' || k === 'free') && /^ma(0|25|50)$/.test(key)) {
    s.load = Number(key.slice(2));
  } else if (k === 'load' && key === 'record') {
    if (s.load !== loads[s.log.length]) {
      s.warn = 'load';
      return;
    }
    s.log.push(reading(s));
    if (s.log.length === 3) s.stage = 'heat';
  } else if (k === 'heat' && key === 'check') {
    if (!Number.isFinite(value)) {
      s.warn = 'empty';
      return;
    }
    if (value !== job.actions[2].target) return wrong('heat');
    s.vin = 8;
    s.stage = 'minimum';
  } else if (key === 'adjust' && ['minimum', 'free', 'fix'].includes(k)) {
    const { min, max, step } = range(s);
    if (
      !Number.isFinite(value) ||
      value < min ||
      value > max ||
      !Number.isInteger((value - min) / step)
    )
      return;
    if (k === 'fix') s.amplitude = value;
    else s.vin = value;
  } else if (k === 'minimum' && key === 'confirm') {
    if (s.vin !== job.actions[1].target) return wrong('minimum');
    s.vin = 12;
    s.amplitude = 1.5;
    s.stage = 'dip';
  } else if (k === 'dip' && ['steady', 'dips', 'rises'].includes(key)) {
    if (key !== 'dips') return wrong('dip');
    s.stage = 'fix';
  } else if (k === 'fix' && key === 'confirm') {
    if (s.amplitude !== 1) return wrong(s.amplitude > 1 ? 'excess' : 'more');
    s.power = false;
    s.stage = 'won';
  } else if (k === 'free' && key === 'ripple') {
    s.amplitude = s.amplitude ? 0 : 1.5;
    if (s.amplitude) s.vin = Math.min(12.5, Math.max(9.5, s.vin));
  }
}
