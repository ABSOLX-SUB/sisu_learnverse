import { analogueJobs, probes, drops } from './analogue.js';
export const job = analogueJobs[3];
export const checks = ['12', '32', '13', '31'];
export const testing = (s) => ['test', 'verify', 'compare', 'free'].includes(s.stage);
export const complete = (s) => s.stage === 'won' || s.stage === 'free';
export const order = (s) => (s.tips.every(Boolean) ? `${s.tips[1]}${s.tips[0]}` : '');
export const display = (v) => (v == null ? '—' : v === Infinity ? 'OL' : v.toFixed(2) + ' V');
export function reading(s) {
  const key = order(s);
  if (!key) return null;
  if (s.sample === 1) return key === '12' ? 0.63 : key === '32' ? 0.66 : Infinity;
  // QX has a simulated C–E short, so both forward tests give the same drop.
  if (s.sample === 2)
    return ['13', '31'].includes(key) ? 0.01 : key.startsWith('2') ? 0.65 : Infinity;
  return drops[probes.indexOf(key)] ?? Infinity;
}
export function targets(s) {
  return s.stage === 'verify' ? checks : s.stage === 'compare' ? ['13', '31'] : probes;
}
export function recorded(s) {
  return s.stage === 'verify'
    ? s.verified
    : s.stage === 'compare'
      ? s.compared
      : Object.keys(s.log);
}
export function canRecord(s) {
  return (
    testing(s) &&
    s.stage !== 'free' &&
    !s.moving &&
    targets(s).includes(order(s)) &&
    !recorded(s).includes(order(s))
  );
}
export function initial() {
  return {
    stage: 'test',
    tips: [null, null],
    selected: 1,
    reversed: false,
    log: {},
    verified: [],
    compared: [],
    sample: 0,
    errors: 0,
    warn: false,
  };
}
const answers = {
  base: ['2', 'type'],
  type: ['NPN', 'method'],
  method: ['diagram', 'collector'],
  collector: ['1', 'verify'],
  fault: ['short', 'won'],
};
function place(s, black, red) {
  s.tips = [black, red];
  if (black && red) s.reversed = black > red;
}
export function advance(s, key) {
  s.warn = false;
  if (key === 'explore' && s.stage === 'won') {
    s.stage = 'free';
  } else if (key === 'result' && s.stage === 'free') {
    s.stage = 'won';
    s.sample = 0;
    place(s, null, null);
  } else if (testing(s)) {
    if (/^sample[012]$/.test(key) && s.stage === 'free') {
      s.sample = +key.at(-1);
      place(s, null, null);
      s.selected = 1;
    } else if (/^probe[01]$/.test(key)) s.selected = +key.at(-1);
    else if (/^detach[01]$/.test(key)) {
      s.selected = +key.at(-1);
      s.tips[s.selected] = null;
    } else if (/^(drop[01]|pin)[123]$/.test(key)) {
      const i = key.startsWith('drop') ? +key[4] : s.selected,
        pin = +key.at(-1);
      const pair = s.tips.slice();
      if (pair[1 - i] === pin) pair[1 - i] = null;
      pair[i] = pin;
      place(s, ...pair);
      s.selected = 1 - i;
    } else if (probes.includes(key)) place(s, +key[1], +key[0]);
    else if (key === 'swap') place(s, ...s.tips.slice().reverse());
    else if (key === 'record' && canRecord(s)) {
      const pair = order(s);
      if (s.stage === 'test') {
        s.log[pair] = reading(s);
        if (Object.keys(s.log).length === 6) s.stage = 'base';
      } else if (s.stage === 'verify') {
        s.verified.push(pair);
        if (s.verified.length === checks.length) {
          s.stage = 'compare';
          s.sample = 2;
          place(s, null, null);
        }
      } else if (s.stage === 'compare') {
        s.compared.push(pair);
        if (s.compared.length === 2) s.stage = 'fault';
      }
    }
  } else if (answers[s.stage] && key.startsWith('answer-')) {
    const [correct, next] = answers[s.stage];
    if (key.slice(7) !== correct) {
      s.errors++;
      s.warn = true;
      return;
    }
    s.stage = next;
    if (next === 'won') {
      s.sample = 0;
      place(s, null, null);
    }
    if (next === 'verify') {
      place(s, null, null);
      s.selected = 1;
    }
  }
}
