export const settings = {
  volts: [1, 2, 4],
  time: [0.1, 0.25, 0.5],
  hz: [250, 500, 750, 1000, 1250, 1500, 1750, 2000],
  amplitude: [1, 2, 3, 4, 5, 6],
  high: [0, 1, 2, 3, 4, 5, 6],
  low: [-6, -5, -4, -3, -2, -1, 0],
  cursor: [0, 0.25, 0.5, 0.75, 1, 1.25, 1.5, 1.75, 2, 2.25, 2.5],
};
export const controls = {
  demo: ['volts', 'time', 'hz', 'amplitude', 'trigger'],
  setup: ['volts', 'time', 'trigger'],
  span: ['high', 'low'],
  peak: [],
  period: ['cursor'],
  match: ['hz'],
  won: [],
};
export function initialScope() {
  return {
    stage: 'demo',
    volts: 2,
    time: 0.25,
    trigger: true,
    amplitude: 4,
    hz: 1000,
    high: 2,
    low: -2,
    cursor: 0.25,
    note: '',
    errors: 0,
  };
}
export function signal(s, ms, phase = 0, reference = false) {
  const frequency = s.stage === 'match' && !reference ? 1000 : s.hz;
  return s.amplitude * Math.sin(2 * Math.PI * ((ms * frequency) / 1000 + phase));
}
function miss(s, key) {
  s.note = key;
  s.errors++;
}
export function scopeAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, initialScope());
  if (s.stage === 'demo' && key === 'start')
    return Object.assign(s, initialScope(), {
      stage: 'setup',
      trigger: false,
      volts: 1,
      time: 0.5,
    });
  if (controls[s.stage].includes(key)) {
    if (key === 'trigger') s.trigger = !s.trigger;
    else if (settings[key].includes(value)) s[key] = value;
    s.note = '';
    return;
  }
  if (key !== 'check') return;
  s.note = '';
  switch (s.stage) {
    case 'setup':
      if (!s.trigger) {
        s.note = 'trigger';
        return;
      }
      if (s.volts !== 2 || s.time !== 0.25) {
        s.note = 'scale';
        return;
      }
      s.stage = 'span';
      break;
    case 'span':
      if (s.high !== 4 || s.low !== -4) {
        s.note = 'guides';
        return;
      }
      if (!Number.isFinite(value)) {
        s.note = 'number';
        return;
      }
      if (value !== 8) return miss(s, 'span');
      s.stage = 'peak';
      break;
    case 'peak':
      if (value !== 4) return miss(s, 'peak');
      s.stage = 'period';
      break;
    case 'period':
      if (s.cursor !== 1)
        return miss(s, s.cursor === 0.5 ? 'half' : s.cursor === 2 ? 'double' : 'period');
      s.stage = 'match';
      s.hz = 500;
      break;
    case 'match':
      if (s.hz !== 1000) return miss(s, 'match');
      s.stage = 'won';
      break;
  }
}
