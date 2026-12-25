export const steps = [
  'demo',
  'link',
  'scale',
  'tune',
  'source',
  'resistor',
  'capacitor',
  'formula',
  'vector',
  'limits',
  'won',
];
export const pairs = { source: 'AD', resistor: 'AB', capacitor: 'BD' };
export const ports = ['A', 'B1', 'B2', 'D'];
export const newRc = () => ({ stage: 'demo', dial: 4, pins: [], errors: 0, note: '' });
export const adjustable = (s) => ['demo', 'tune', 'vector'].includes(s.stage);
export const maxDial = (s) => (s.stage === 'vector' ? 8 : 6);
export const active = (s) => s.stage !== 'link' && s.stage !== 'scale';
export function rcValues(s) {
  const r = 3,
    c = ['demo', 'link', 'scale', 'tune'].includes(s.stage) ? s.dial : 4;
  // Fixed 10 mA RMS, 300 ohms, 1 kHz. Zero drop bypasses the capacitor.
  return { r, c, v: Math.hypot(r, c), capUF: c ? 1e4 / (2 * Math.PI * 1000 * c) : null };
}
export function rcWave(s, cycles) {
  const { r, c } = rcValues(s);
  const phase = 2 * Math.PI * cycles;
  const vr = Math.SQRT2 * r * Math.sin(phase),
    vc = -Math.SQRT2 * c * Math.cos(phase);
  return { vr, vc, vs: vr + vc };
}
export function pairKey(s) {
  return s.pins
    .map((p) => p[0])
    .sort()
    .join('');
}
export function meter(s) {
  if (!active(s)) return null;
  const { r, c, v } = rcValues(s);
  if (!pairs[s.stage]) return v;
  return { AD: v, AB: r, BD: c, BB: 0 }[pairKey(s)] ?? null;
}
const correct = { scale: 1, formula: 2, limits: 0 };
export function rcAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newRc());
  if (key === 'start' && s.stage === 'demo')
    return Object.assign(s, newRc(), { stage: 'link', dial: 1 });
  if (
    key === 'dial' &&
    adjustable(s) &&
    Number.isFinite(value) &&
    value >= 0 &&
    value <= maxDial(s) &&
    Number.isInteger(2 * value)
  ) {
    s.dial = value;
    s.note = '';
    return;
  }
  const link = s.stage === 'link';
  if (link || pairs[s.stage]) {
    if (key === 'pin' && ports.includes(value)) {
      if (s.pins.includes(value)) s.pins = s.pins.filter((p) => p !== value);
      else s.pins = s.pins.length === 2 ? [value] : [...s.pins, value];
      s.note = '';
      return;
    }
    if (key !== 'check') return;
    if (s.pins.length !== 2) {
      s.note = 'select';
      return;
    }
    const pair = pairKey(s);
    s.note = link
      ? pair === 'BB'
        ? ''
        : 'link'
      : pair === pairs[s.stage]
        ? ''
        : pair === 'BB'
          ? 'same'
          : s.stage;
  } else if (s.stage === 'tune' || s.stage === 'vector') {
    if (key !== 'check') return;
    if (s.stage === 'tune') s.note = s.dial === 4 ? '' : 'tune';
    else s.note = s.dial === 5 ? '' : s.dial === 7 ? 'sum' : 'vector';
  } else if (Object.hasOwn(correct, s.stage)) {
    if (key !== 'answer' || !Number.isInteger(value) || value < 0 || value > 2) return;
    s.note = correct[s.stage] === value ? '' : s.stage + value;
  } else return;
  if (s.note) {
    s.errors++;
    return;
  }
  s.pins = [];
  s.stage = steps[steps.indexOf(s.stage) + 1];
  if (s.stage === 'vector') s.dial = 0;
}
