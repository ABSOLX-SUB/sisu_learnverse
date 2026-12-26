import { analogueJobs, clip, limit } from './analogue.js';
export const job = analogueJobs[5];
export const parts = ['divider', 'load', 'coupling', 'emitter'];
export const adjustable = (s) => ['overdrive', 'restore', 'free'].includes(s.stage);
export const complete = (s) => ['won', 'free'].includes(s.stage);
export const initial = () => ({
  stage: 'divider',
  power: false,
  input: 0,
  frequency: 1,
  mode: 'dc',
  log: {},
  errors: 0,
  warn: '',
});
const magnitude = job.actions[0].target;
// AC excursions about the quiescent point. Input in mV, output in volts.
export function sample(s, ms) {
  const vin = s.power ? (s.input / 2) * Math.sin(2 * Math.PI * s.frequency * ms) : 0;
  return [vin, clip((-magnitude * vin) / 1000)];
}
export function reading(s) {
  const input = s.power ? s.input : 0,
    requested = (input * magnitude) / 1000;
  return {
    input,
    output: 2 * clip(requested / 2),
    clipped: requested > 2 * limit,
    bias: s.power ? 2.5 : null,
  };
}
export const volts = (v) => v.toFixed(2) + ' Vpp';
export function advance(s, key, value) {
  const k = s.stage;
  s.warn = '';
  function wrong(id = k) {
    s.errors++;
    s.warn = id;
  }
  if (parts.includes(k)) {
    if (key === 'power') {
      s.warn = 'inspect';
      return;
    }
    if (!['divider', 'load', 'coupling', 'emitter', 'collector', 'base'].includes(key)) return;
    if (key !== k) {
      wrong();
      return;
    }
    s.stage = parts[parts.indexOf(k) + 1] || 'power';
    return;
  }
  if (adjustable(s)) {
    if (['adjust', 'more', 'less'].includes(key)) {
      const next = key === 'adjust' ? value : s.input + (key === 'more' ? 5 : -5);
      if (Number.isFinite(next)) s.input = Math.max(5, Math.min(80, Math.round(next / 5) * 5));
      return;
    }
    if (key === 'confirm' && k !== 'free') {
      if (k === 'overdrive') {
        if (s.input !== 80) {
          s.warn = 'raise';
          return;
        }
        s.log.overdrive = reading(s);
        s.stage = 'clip';
      } else {
        if (s.input !== job.actions[3].target) {
          wrong();
          return;
        }
        s.log.clean = reading(s);
        s.stage = 'won';
      }
      return;
    }
  }
  if (k === 'power' && key === 'power') {
    s.power = true;
    s.stage = 'bias';
  } else if (k === 'bias' && key === 'record') {
    s.log.bias = reading(s).bias;
    s.stage = 'signal';
  } else if (k === 'signal' && key === 'signal') {
    s.input = 20;
    s.mode = 'in';
    s.stage = 'measure';
  } else if (k === 'measure') {
    if (['inCH', 'outCH'].includes(key)) s.mode = key === 'inCH' ? 'in' : 'out';
    if (key === 'record') {
      const v = reading(s);
      if (s.mode === 'in') s.log.input = v.input;
      else s.log.output = v.output;
      if (s.log.input && s.log.output) s.stage = 'gain';
      else s.mode = s.mode === 'in' ? 'out' : 'in';
    }
  } else if (k === 'gain' && key === 'check') {
    if (!Number.isFinite(value)) {
      s.warn = 'empty';
      return;
    }
    if (value !== magnitude) {
      wrong();
      return;
    }
    s.stage = 'sign';
  } else if (['sign', 'clip'].includes(k) && /^answer[012]$/.test(key)) {
    if (key !== 'answer0') {
      wrong();
      return;
    }
    s.stage = k === 'sign' ? 'overdrive' : 'restore';
  } else if (k === 'won' && key === 'explore') s.stage = 'free';
  else if (k === 'free') {
    if (['inCH', 'outCH'].includes(key)) s.mode = key === 'inCH' ? 'in' : 'out';
    if (['hz0.5', 'hz1', 'hz2'].includes(key)) s.frequency = Number(key.slice(2));
    if (key === 'result') {
      s.stage = 'won';
      s.input = s.log.clean.input;
      s.frequency = 1;
      s.mode = 'out';
    }
  }
}
