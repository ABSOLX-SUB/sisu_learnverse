export const capacitorSteps = ['demo', 'cross', 'delay', 'angle', 'peak', 'tune', 'won'];
export function newPhaseC() {
  return { stage: 'demo', hz: 1000, cursor: 0, angle: 0, note: '', errors: 0 };
}
// The time origin is the rising current crossing. For the ideal 1 µF film
// capacitor i = C dv/dt. The displayed sine is 4 V peak.
export function capacitorSample(s, ms) {
  const omega = 2 * Math.PI * s.hz,
    theta = (omega * ms) / 1000;
  const peakMA = 4 * omega * 0.001;
  const voltage = -4 * Math.cos(theta);
  return {
    voltage,
    channel: peakMA * Math.sin(theta),
    chargeUC: voltage,
    trial: -peakMA * Math.cos(theta + (s.angle * Math.PI) / 180),
  };
}
export function capacitorAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newPhaseC());
  if (key === 'start' && s.stage === 'demo')
    return Object.assign(s, newPhaseC(), { stage: 'cross' });
  if (Number.isFinite(value)) {
    if (
      key === 'hz' &&
      ['demo', 'tune'].includes(s.stage) &&
      value >= 500 &&
      value <= 2000 &&
      value % 250 === 0
    ) {
      s.hz = value;
      s.note = '';
      return;
    }
    if (
      key === 'cursor' &&
      s.stage === 'delay' &&
      value >= 0 &&
      value <= 0.5 &&
      Number.isInteger(value * 20)
    ) {
      s.cursor = value;
      s.note = '';
      return;
    }
    if (key === 'angle' && s.stage === 'angle' && value >= 0 && value <= 180 && value % 15 === 0) {
      s.angle = value;
      s.note = '';
      return;
    }
  }
  if (key !== 'check' || s.stage === 'demo' || s.stage === 'won') return;
  s.note = '';
  switch (s.stage) {
    case 'cross':
      if (value !== 'current') s.note = value === 'both' ? 'together' : 'cross';
      break;
    case 'delay':
      if (s.cursor !== 0.25) s.note = s.cursor === 0.5 ? 'half' : 'delay';
      break;
    case 'angle':
      if (s.angle !== 90) s.note = s.angle === 180 ? 'opposite' : 'angle';
      break;
    case 'peak':
      if (value !== 0) s.note = 'peak';
      break;
    case 'tune':
      if (s.hz !== 2000) {
        s.note = 'frequency';
        return;
      }
      if (value !== 0.125) s.note = value === 0.5 ? 'period' : 'tune';
      break;
  }
  if (s.note) s.errors++;
  else s.stage = capacitorSteps[capacitorSteps.indexOf(s.stage) + 1];
}
