import { installationJobs } from './installation.js';
export const job = installationJobs.find((j) => j.code === 'S11');
export const steps = [
  'demo',
  'power',
  'hours',
  'predict',
  'run',
  'saving',
  'cost',
  'budget',
  'won',
];
export const sliders = {
  daily: { min: 0, max: 24, step: 1 },
  rate: { min: 5, max: 100, step: 5 },
  hours: job.actions[1],
  predict: job.actions[2],
  saving: job.actions[3],
  budget: { min: 0, max: 24, step: 1 },
};
export const sampleRate = 40;
const hours = job.actions[1].target;
export const newEnergy = () => ({
  stage: 'demo',
  daily: 5,
  rate: sampleRate,
  enabled: [true, true],
  answer: 0,
  elapsed: 0,
  running: false,
  note: '',
  errors: 0,
});
export function usage(h, rate = sampleRate) {
  const energy = [60, 9].map((w) => (w * h) / 1000);
  const cost = energy.map((kWh) => Math.round(kWh * rate * 100) / 100);
  return {
    energy,
    cost,
    saved: ((60 - 9) * h) / 1000,
    money: Math.round((cost[0] - cost[1]) * 100) / 100,
  };
}
export function readings(s) {
  const k = s.stage;
  const time =
    k === 'demo'
      ? s.daily * 30
      : k === 'hours'
        ? s.answer
        : k === 'power'
          ? 0
          : k === 'run'
            ? s.elapsed
            : k === 'budget'
              ? s.answer * 30
              : hours;
  const lit = s.enabled.map((v, i) =>
    k === 'demo'
      ? v && time > 0
      : k === 'budget'
        ? i === 1 && time > 0
        : k === 'run'
          ? s.running || time > 0
          : k === 'predict' || k === 'power' || k === 'hours'
            ? i === 0
            : true,
  );
  const { energy, cost, money } = usage(time, s.rate);
  const hidden = ['power', 'hours', 'predict'].includes(k);
  return {
    time,
    lit,
    energy: energy.map((v, i) =>
      hidden || (k === 'demo' && !s.enabled[i]) || (k === 'budget' && i === 0) ? null : v,
    ),
    cost,
    money,
  };
}
function valid(spec, value) {
  if (!Number.isFinite(value) || value < spec.min || value > spec.max) return false;
  const divisions = (value - spec.min) / spec.step;
  return Math.abs(divisions - Math.round(divisions)) < 1e-7;
}
export function energyAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newEnergy());
  const k = s.stage;
  if (k === 'demo') {
    if (key === 'start') return Object.assign(s, newEnergy(), { stage: 'power' });
    if (key === 'a' || key === 'b') {
      const i = key === 'a' ? 0 : 1;
      s.enabled[i] = !s.enabled[i];
    }
    if ((key === 'daily' || key === 'rate') && valid(sliders[key], value)) s[key] = value;
    return;
  }
  if (k === 'won') return;
  if (key === 'answer' && sliders[k] && valid(sliders[k], value)) {
    s.answer = value;
    s.note = '';
    return;
  }
  if (k === 'run') {
    if (key === 'play') {
      if (s.elapsed === hours) s.elapsed = 0;
      s.running = !s.running;
    } else if (key === 'tick' && s.running && Number.isFinite(value) && value > 0) {
      s.elapsed = Math.min(hours, s.elapsed + Math.floor(value));
      if (s.elapsed === hours) s.running = false;
    } else if (key === 'finish') {
      s.elapsed = hours;
      s.running = false;
    } else if (key !== 'check' || s.elapsed !== hours) return;
    if (key !== 'check') return;
  } else {
    const multi = k === 'power' || k === 'cost';
    if (multi ? key !== 'pick' || ![0, 1, 2].includes(value) : key !== 'check') return;
    const target = k === 'cost' ? 1 : 0;
    const correct = multi
      ? value === target
      : k === 'budget'
        ? usage(30 * s.answer).energy[1] <= 2 && usage(30 * (s.answer + 1)).energy[1] > 2
        : Math.abs(s.answer - sliders[k].target) < 1e-7;
    if (!correct) {
      s.note = k;
      s.errors++;
      return;
    }
  }
  s.stage = steps[steps.indexOf(k) + 1];
  s.answer = 0;
  s.note = '';
}
