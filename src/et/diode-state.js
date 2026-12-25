import { analogueJobs } from './analogue.js';
export const job = analogueJobs[0];
export const ids = ['D1', 'D2', 'D3', 'LED'];
// Qualitative needle deflections on the same pre-zeroed ×10 range.
// A diode is nonlinear, so these are not component resistance values.
const deflections = [
  [0.81, 0],
  [0.78, 0],
  [0.986, 0.986],
  [0, 0],
];
export function initial() {
  return {
    stage: 'band',
    row: 0,
    tips: [null, null],
    reversed: false,
    log: ids.map(() => [null, null]),
    errors: 0,
    warn: false,
    feedback: '',
  };
}
export const connected = (s) => s.tips.every((t) => t === s.row);
export const fraction = (s) => (connected(s) ? deflections[s.row][Number(s.reversed)] : 0);
export const operating = (s) => s.stage === 'measure' || s.stage === 'free';
export const complete = (s) => s.stage === 'won' || s.stage === 'free';
function select(s, row) {
  s.row = row;
  s.tips = [null, null];
  s.reversed = false;
}
export function advance(s, key) {
  s.warn = false;
  s.feedback = '';
  function wrong(reason) {
    s.warn = true;
    s.feedback = reason;
    s.errors++;
  }
  if (s.stage === 'won' && key === 'free') {
    s.stage = 'free';
    select(s, 0);
    return;
  }
  if (operating(s)) {
    const free = s.stage === 'free';
    if (/^s[0-3]$/.test(key) || /^p[0-7]$/.test(key)) {
      const pair = key.startsWith('s'),
        n = Number(key[1]),
        row = pair ? n : Math.floor(n / 2);
      if (row !== s.row) {
        if (!free) {
          s.feedback = 'target';
          return;
        }
        select(s, row);
      }
      if (pair) s.tips = [row, row];
      else s.tips[s.reversed ? 1 - (n % 2) : n % 2] = row;
      return;
    }
    if (/^detach[01]$/.test(key)) {
      s.tips[Number(key.at(-1))] = null;
      return;
    }
    if (key === 'park') {
      s.tips = [null, null];
      return;
    }
    if (!connected(s)) {
      s.feedback = 'connect';
      return;
    }
    if (key === 'swap') {
      if (!free && s.row === 0) return;
      s.reversed = !s.reversed;
      return;
    }
    if (free || !['low', 'high'].includes(key)) return;
    const side = Number(s.reversed);
    if (s.log[s.row][side]) {
      s.feedback = 'swap';
      return;
    }
    const indication = fraction(s) > 0.5 ? 'low' : 'high';
    if (key !== indication) return wrong(indication);
    s.log[s.row][side] = key;
    if (s.row === 0) s.stage = 'polarity';
    else if (s.log[s.row].every(Boolean)) s.stage = ['', 'anode', 'fault', 'led'][s.row];
    else s.feedback = 'swap';
    return;
  }
  const answers = { band: 'right', polarity: 'black', anode: 'x', fault: 'short', led: 'evidence' };
  if (!Object.hasOwn(answers, s.stage)) return;
  if (key !== answers[s.stage]) return wrong(s.stage);
  s.feedback = s.stage;
  if (s.stage === 'led') {
    s.stage = 'won';
    return;
  }
  if (s.stage !== 'band') select(s, s.row + 1);
  s.stage = 'measure';
}
