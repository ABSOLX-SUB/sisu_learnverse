import { machineJobs } from './machines.js';
export const job = machineJobs.find((j) => j.code === '2.6.1');
export const loads = [0, 14.4, 28.8, 57.6]; // 0 is an open switch, never a short circuit.
export const supplies = [6, 9, 12];
export const initial = () => ({
  stage: 'middle',
  ratios: [4, 0.25],
  power: false,
  volts: 12,
  load: 0,
  log: [],
  warn: '',
  errors: 0,
});
export const operating = (s) => ['setup', 'open', 'lamp', 'free'].includes(s.stage);
export const ratio = (n) => (n === 4 ? '12 : 3' : '3 : 12');

// Illustrative equivalent circuit for the matched pair, referred to the high side.
// Two 0.8 Ω series losses plus a shunt core loss of 1 W at 12 V reproduce the course powers.
// The lamp is a constant resistor and magnetising reactive current is omitted.
export function reading(volts, load) {
  const current = load ? volts / (load + 1.6) : 0;
  const output = volts - current * 1.6;
  const middle = (volts - current * 0.8) / 4;
  const core = (volts / 12) ** 2;
  const copper = 1.6 * current ** 2;
  const watts = output * current;
  const loss = core + copper,
    input = watts + loss;
  return {
    volts,
    load,
    current,
    output,
    middle,
    core,
    copper,
    watts,
    loss,
    input,
    efficiency: input ? (100 * watts) / input : 0,
  };
}
export const live = (s) => reading(s.power ? s.volts : 0, s.load);

export function advance(s, key, value) {
  const fail = (warn, penalty = false) => {
    if (penalty && s.warn !== warn) s.errors++;
    s.warn = warn;
  };
  const quiz = { middle: 0, loss: 2, eff: 3 }[s.stage];
  if (quiz !== undefined) {
    if (key !== 'check') return;
    if (!Number.isFinite(value)) return fail('empty');
    if (Math.abs(value - job.actions[quiz].target) > 1e-6) return fail('answer', true);
    s.stage = { middle: 'final', loss: 'eff', eff: 'explain' }[s.stage];
  } else if (s.stage === 'final') {
    if (!['v0', 'v1', 'v2'].includes(key)) return;
    if (key !== 'v0') return fail('answer', true);
    s.ratios = [4, 4];
    s.stage = 'setup';
  } else if (operating(s)) {
    const free = s.stage === 'free';
    if (key === 'power') {
      if (s.power) s.power = false;
      else {
        if (s.ratios[0] !== 4 || s.ratios[1] !== 0.25) return fail('ratios', true);
        if (s.stage === 'lamp' && !s.load) return fail('attach');
        s.power = true;
        if (s.stage === 'setup') s.stage = 'open';
      }
    } else if (key === 'record') {
      if (!s.power || free || !['open', 'lamp'].includes(s.stage)) return;
      s.log.push(live(s));
      s.power = false;
      s.stage = s.stage === 'open' ? 'lamp' : 'loss';
    } else if (['t1', 't2', 'load', 'source'].includes(key)) {
      if (s.power) return fail('off');
      if (key === 't1' || key === 't2') {
        if (s.stage !== 'setup') return fail('fixed');
        const index = key === 't1' ? 0 : 1;
        s.ratios[index] = 1 / s.ratios[index];
      } else if (key === 'source') {
        if (!free) return;
        s.volts = supplies[(supplies.indexOf(s.volts) + 1) % supplies.length];
      } else if (free) s.load = loads[(loads.indexOf(s.load) + 1) % loads.length];
      else if (s.stage === 'lamp') s.load = s.load ? 0 : loads[1];
      else return fail('unloaded');
    } else return;
  } else if (s.stage === 'explain') {
    if (!['equal', 'losses', 'apparent'].includes(key)) return;
    if (key !== 'losses') return fail(key, true);
    s.stage = 'won';
  } else if (s.stage === 'won' && key === 'explore') s.stage = 'free';
  else return;
  s.warn = '';
}
