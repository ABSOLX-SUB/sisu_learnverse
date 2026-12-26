export const ranges = [1, 10, 100, 1000];
export const samples = [470, 4700, 47000];
export const names = ['A', 'B', 'C'];
export function initialOhms(stage = 'demo') {
  return {
    stage,
    range: stage === 'demo' ? 100 : 1,
    zero: stage === 'demo' ? 10 : 3,
    tips: stage === 'demo' ? [1, 1] : [null, null],
    errors: 0,
    note: '',
  };
}
export function reading(s) {
  const [a, b] = s.tips;
  if (a === null || b === null || a !== b) return Infinity;
  return a === -1 ? 0 : samples[a] / s.range;
}
// An ideal series movement has half its full-scale current at 20 scale units.
export function sweep(r) {
  return 20 / (20 + r);
}
export function deflection(s) {
  return sweep(reading(s)) * (0.7 + 0.03 * s.zero);
}
export function change(s, action, n) {
  const fail = (note, penalty = false) => {
    s.note = note;
    if (penalty) s.errors++;
  };
  const clear = () => {
    s.tips = [null, null];
  };
  const free = ['demo', 'won'].includes(s.stage);
  s.note = '';
  if (action === 'start') return Object.assign(s, initialOhms('isolate'));
  if (action === 'reset') return Object.assign(s, initialOhms());
  if (s.stage === 'isolate') {
    if (action !== 'specimen') return fail('isolate');
    if (n !== 1) return fail(n === 0 ? 'powered' : 'parallel', true);
    s.stage = 'range';
    return;
  }
  if (action === 'range' && ranges.includes(n)) {
    if (!free && s.stage !== 'range') return fail('fixed');
    if (s.range !== n) {
      s.range = n;
      clear();
      s.zero = 3;
    }
    if (!free && n !== 100) return fail('range', true);
    if (!free) s.stage = 'zero';
    return;
  }
  if (s.stage === 'range') return fail('range');
  if (action === 'touch' && (free || s.stage === 'zero')) {
    s.tips = [-1, -1];
    return;
  }
  if (action === 'trim' && Number.isInteger(n) && n >= 0 && n <= 10) {
    if (s.tips[0] !== -1) return fail('touch');
    s.zero = n;
    return;
  }
  if (s.stage === 'zero') {
    if (s.tips[0] !== -1) return fail('touch');
    if (s.zero !== 10) return fail('zero');
    if (action === 'confirm') {
      clear();
      s.stage = 'probe';
    }
    return;
  }
  if (action === 'lift' && free) {
    clear();
    return;
  }
  if (action === 'check' && s.stage === 'read') {
    if (!Number.isFinite(n) || n <= 0) return fail('number');
    if (n !== samples[1] / 1000) return fail(n === 4700 ? 'unit' : 'multiply', true);
    s.stage = 'won';
    return;
  }
  if (!free && s.stage !== 'probe') return;
  if (s.zero !== 10) return fail('zero');
  if (action === 'detach' && (n === 0 || n === 1)) {
    if (s.tips[0] === -1) clear();
    s.tips[n] = null;
    return;
  }
  if (action === 'sample' && free && samples[n]) {
    s.tips = [n, n];
    return;
  }
  if (action !== 'pad' || !Number.isInteger(n) || n < 0 || n >= 6) return;
  const row = Math.floor(n / 2),
    side = n % 2;
  if (!free && row !== 1) return fail('row', true);
  if (s.tips[0] === -1) clear();
  s.tips[side] = s.tips[side] === row ? null : row;
  if (!s.tips.includes(null)) {
    if (s.tips[0] !== s.tips[1]) return fail('open');
    if (!free) s.stage = 'read';
  }
}
