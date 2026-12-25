export const steps = [
  'demo',
  'zero',
  'R',
  'L',
  'C',
  'henry',
  'xl',
  'farad',
  'xc',
  'predict',
  'tune',
  'won',
];
export const parts = ['L', 'R', 'C'];
export const readings = { R: '100 Ω', L: '10 mH', C: '1 µF' };
export const newLcr = () => ({
  stage: 'demo',
  hz: 1000,
  part: 'L',
  mode: 'L',
  errors: 0,
  note: '',
});

export function impedance(hz) {
  const w = 2 * Math.PI * hz;
  return { R: 100, L: w * 0.01, C: 1 / (w * 1e-6) };
}
export const sweep = (s) => ['demo', 'tune', 'won'].includes(s.stage);
export const answers = {
  henry: ['0.10 H', '0.010 H', '10 H'],
  xl: ['6 Ω', '628 Ω', '63 Ω'],
  farad: ['10⁻⁶ F', '10⁻³ F', '10⁻⁹ F'],
  xc: ['63 Ω', '159 Ω', '1,592 Ω'],
  predict: ['Xʟ ↓   Xᴄ ↑', 'Xʟ ↑   Xᴄ ↑', 'Xʟ ↑   Xᴄ ↓'],
};
const correct = { henry: 1, xl: 2, farad: 0, xc: 1, predict: 2 };
export function lcrAction(s, key, value) {
  if (key === 'reset') return Object.assign(s, newLcr());
  if (key === 'start' && s.stage === 'demo') {
    Object.assign(s, newLcr(), { stage: 'zero', part: null, mode: null });
    return;
  }
  const measuring = parts.includes(s.stage);
  if (
    key === 'hz' &&
    ['demo', 'tune'].includes(s.stage) &&
    Number.isFinite(value) &&
    value >= 500 &&
    value <= 3000 &&
    value % 250 === 0
  ) {
    s.hz = value;
    s.note = '';
    return;
  }
  if (
    parts.includes(value) &&
    ((key === 'part' && measuring) || (s.stage === 'demo' && (key === 'part' || key === 'mode')))
  ) {
    s.part = value;
    if (s.stage === 'demo') s.mode = value;
    s.note = '';
    return;
  }
  if (key === 'mode' && measuring && parts.includes(value)) {
    s.mode = value;
    s.note = '';
    return;
  }
  if (s.stage === 'demo' || s.stage === 'won') return;
  if (s.stage === 'zero') {
    if (key !== 'zero') return;
  } else if (measuring) {
    if (key !== 'record') return;
    if (!s.part || !s.mode) {
      s.note = 'setup';
      return;
    }
    if (s.part !== s.stage) s.note = 'part' + s.stage;
    else if (s.mode !== s.stage) s.note = 'mode' + s.stage;
  } else if (s.stage === 'tune') {
    if (key !== 'check') return;
    s.note = s.hz === 2000 ? '' : s.hz < 1000 ? 'lower' : 'tune';
  } else {
    if (key !== 'answer' || !Number.isInteger(value) || !answers[s.stage]?.[value]) return;
    s.note = correct[s.stage] === value ? '' : s.stage + value;
  }
  if (s.note) {
    s.errors++;
    return;
  }
  s.note = '';
  s.stage = steps[steps.indexOf(s.stage) + 1];
  if (parts.includes(s.stage) || s.stage === 'henry') {
    s.part = null;
    s.mode = null;
  }
}
