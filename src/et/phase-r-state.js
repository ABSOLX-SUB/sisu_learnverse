export const phases = ['demo', 'cross', 'delay', 'angle', 'invert', 'tune', 'won'];
export const periodMs = (hz) => 1000 / hz;
export function newPhaseR() {
  return { stage: 'demo', hz: 500, cursor: 1, inverted: false, errors: 0, note: '' };
}
// The channel's polarity changes only the displayed current, never the load.
export function resistorSample(s, ms) {
  const voltage = 4 * Math.sin((2 * Math.PI * ms) / periodMs(s.hz));
  const mA = (1000 * voltage) / 100;
  return { voltage, mA, channel: s.inverted ? -mA : mA };
}
export function phaseAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newPhaseR());
  if (key === 'start' && s.stage === 'demo')
    return Object.assign(s, newPhaseR(), { stage: 'cross' });
  if (key === 'invert' && ['demo', 'invert', 'tune'].includes(s.stage)) {
    s.inverted = !s.inverted;
    s.note = '';
    return;
  }
  if (
    key === 'hz' &&
    ['demo', 'tune'].includes(s.stage) &&
    Number.isFinite(value) &&
    value >= 250 &&
    value <= 1500 &&
    value % 250 === 0
  ) {
    s.hz = value;
    s.note = '';
    return;
  }
  if (
    key === 'cursor' &&
    s.stage === 'delay' &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= 2 &&
    value % 0.25 === 0
  ) {
    s.cursor = value;
    s.note = '';
    return;
  }
  if (key !== 'check' || s.stage === 'demo' || s.stage === 'won') return;
  s.note = '';
  switch (s.stage) {
    case 'cross':
      if (value !== 'both') s.note = 'cross';
      break;
    case 'delay':
      if (s.cursor !== 0) s.note = s.cursor === 1 ? 'falling' : s.cursor === 2 ? 'repeat' : 'delay';
      break;
    case 'angle':
      if (value !== 0) s.note = 'angle';
      break;
    case 'invert':
      if (!s.inverted) {
        s.note = 'switch';
        return;
      }
      if (value !== 180) s.note = value === 0 ? 'apparent' : 'invert';
      break;
    case 'tune':
      if (s.inverted) {
        s.note = 'restore';
        return;
      }
      if (s.hz !== 1000) s.note = 'tune';
      break;
  }
  if (s.note) s.errors++;
  else s.stage = phases[phases.indexOf(s.stage) + 1];
}
