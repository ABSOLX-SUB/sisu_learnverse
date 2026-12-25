export const inductorSteps = [
  'demo',
  'cross',
  'delay',
  'angle',
  'winding',
  'lag',
  'explain',
  'won',
];
export function newPhaseL() {
  return { stage: 'demo', hz: 1000, cursor: 0, angle: 0, winding: false, errors: 0, note: '' };
}

const L = 0.02;
// Choose the series winding resistance for the handbook's 72° case at 1 kHz.
const R = (2 * Math.PI * 1000 * L) / Math.tan((72 * Math.PI) / 180);
export const windingLabel = R.toFixed(1) + ' Ω';
export function coilModel(s) {
  const x = 2 * Math.PI * s.hz * L,
    r = s.winding ? R : 0;
  const lag = Math.atan2(x, r);
  const peak = 4000 / Math.hypot(r, x);
  return { lag, peak, r, delay: (1000 * lag) / (2 * Math.PI * s.hz) };
}
export function inductorSample(s, ms, model = coilModel(s)) {
  const { lag, peak, r } = model;
  const theta = (2 * Math.PI * s.hz * ms) / 1000;
  const channel = peak * Math.sin(theta - lag);
  return {
    voltage: 4 * Math.sin(theta),
    channel,
    trial: peak * Math.sin(theta - (s.angle * Math.PI) / 180),
    resistiveV: (channel * r) / 1000,
    energyUJ: 0.5 * L * channel * channel,
  };
}
export function inductorAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newPhaseL());
  if (key === 'start' && s.stage === 'demo')
    return Object.assign(s, newPhaseL(), { stage: 'cross' });
  if (key === 'coil' && ['demo', 'winding'].includes(s.stage)) {
    s.winding = !s.winding;
    s.note = '';
    return;
  }
  if (Number.isFinite(value)) {
    const allowed =
      (key === 'hz' && s.stage === 'demo' && value >= 500 && value <= 2000 && value % 250 === 0) ||
      (key === 'cursor' &&
        ['delay', 'winding'].includes(s.stage) &&
        value >= 0 &&
        value <= 0.5 &&
        Number.isInteger(value * 20)) ||
      (key === 'angle' && s.stage === 'angle' && value >= 0 && value <= 180 && value % 15 === 0);
    if (allowed) {
      s[key] = value;
      s.note = '';
      return;
    }
  }
  if (key !== 'check' || s.stage === 'demo' || s.stage === 'won') return;
  s.note = '';
  switch (s.stage) {
    case 'cross':
      if (value !== 'voltage') s.note = value === 'both' ? 'together' : 'cross';
      break;
    case 'delay':
      if (s.cursor !== 0.25) s.note = s.cursor === 0.5 ? 'half' : 'delay';
      break;
    case 'angle':
      if (s.angle !== 90) s.note = s.angle === 180 ? 'opposite' : 'angle';
      break;
    case 'winding':
      if (!s.winding) {
        s.note = 'switch';
        return;
      }
      if (s.cursor !== 0.2) s.note = 'winding';
      break;
    case 'lag':
      if (value !== 72) s.note = value === 18 ? 'difference' : 'lag';
      break;
    case 'explain':
      if (value !== 1) s.note = value === 2 ? 'inductive' : 'sum';
      break;
  }
  if (s.note) s.errors++;
  else s.stage = inductorSteps[inductorSteps.indexOf(s.stage) + 1];
}
