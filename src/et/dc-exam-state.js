import { rows, circuit } from './fault-state.js';
import { earned } from './workshop.js';

const blank = () => rows.map(() => null);
// Station E starts with the handbook case. Extra rounds vary the fault and position.
export function newExam(index = 1, fault = 'short') {
  return {
    stage: 'predict',
    index,
    fault,
    original: fault,
    power: false,
    tips: [null, null],
    before: blank(),
    after: blank(),
    answers: ['', '', null, null],
    review: 0,
    note: '',
    isolated: false,
    ohms: false,
    result: null,
  };
}
export function decimal(text) {
  const raw = String(text).trim().replace(',', '.');
  return /^(?:\d+(?:\.\d*)?|\.\d+)$/.test(raw) && Number.isFinite(Number(raw)) ? Number(raw) : null;
}
export function submitReady(s) {
  return (
    s.before.every(Number.isFinite) &&
    s.answers.slice(0, 2).every((a) => decimal(a) !== null) &&
    rows.includes(s.answers[2]) &&
    ['short', 'open', 'healthy'].includes(s.answers[3])
  );
}
function grade(s) {
  const keys = [15, 1.5, s.index, s.original];
  const correct = keys.map((v, i) => v === (i < 2 ? decimal(s.answers[i]) : s.answers[i]));
  const marks = correct.filter(Boolean).length;
  return { correct, marks, stars: earned(4 - marks) };
}
export function examAction(s, key, value) {
  s.note = '';
  if (key === 'reset') return Object.assign(s, newExam(s.index, s.original));
  if (s.stage === 'won' && key === 'again') {
    const next = (s.index + 1 + Math.floor(Math.random() * 3)) % 4;
    return Object.assign(s, newExam(next, s.original === 'open' ? 'short' : 'open'));
  }
  if (!s.result && ['predict', 'report'].includes(s.stage) && ['current', 'drop'].includes(key)) {
    s.answers[key === 'current' ? 0 : 1] = value;
    return;
  }
  const scanning = s.stage === 'scan' || s.stage === 'verify';
  if (scanning && /^(s[0-3]|p[0-7]|detach[01])$/.test(key)) {
    const n = Number(key.at(-1));
    if (key[0] === 's') s.tips = [n, n];
    else s.tips[n % 2] = key[0] === 'p' ? Math.floor(n / 2) : null;
    const [a, b] = s.tips;
    if (a === null || b === null) return;
    if (a !== b) {
      s.note = 'span';
      return;
    }
    const log = s.stage === 'scan' ? s.before : s.after;
    log[a] = circuit(s).volts;
    if (s.stage === 'verify' && log.every((v) => v === 1.5)) s.stage = 'won';
    return;
  }
  switch (s.stage) {
    case 'predict':
      if (key !== 'power') return;
      if (s.answers.slice(0, 2).some((a) => decimal(a) === null)) {
        s.note = 'number';
        return;
      }
      s.stage = 'supply';
      s.power = true;
      break;
    case 'supply':
      if (key === 'source') {
        s.tips = [3, 0];
        s.stage = 'scan';
      }
      break;
    case 'scan':
      if (key === 'source') s.tips = [3, 0];
      if (key === 'report' && s.before.every(Number.isFinite)) s.stage = 'report';
      break;
    case 'report':
      if (key === 'back') s.stage = 'scan';
      if (/^r[0-3]$/.test(key)) s.answers[2] = Number(key[1]);
      if (['short', 'open', 'healthy'].includes(key)) s.answers[3] = key;
      if (key === 'submit') {
        if (!submitReady(s)) {
          s.note = 'incomplete';
          return;
        }
        s.result = grade(s);
        s.stage = 'review';
        s.tips = [s.index, s.index];
      }
      break;
    case 'review':
      if (key === 'prev') s.review = Math.max(0, s.review - 1);
      if (key === 'next') {
        if (s.review < 3) s.review++;
        else s.stage = 'isolate';
      }
      break;
    case 'isolate':
      if (key === 'power') {
        s.power = false;
        s.tips = [null, null];
        s.stage = 'remove';
      }
      break;
    case 'remove':
      if (key === 'remove' || key === 's' + s.index) {
        s.isolated = true;
        s.stage = 'test';
      }
      break;
    case 'test':
      if (key === 'ohms') {
        s.ohms = true;
        s.tips = [4, 4];
        s.stage = 'confirm';
      }
      break;
    case 'confirm':
      if (key === 'restore') {
        s.ohms = false;
        s.isolated = false;
        s.fault = 'healthy';
        s.tips = [null, null];
        s.stage = 'restart';
      }
      break;
    case 'restart':
      if (key === 'power') {
        s.power = true;
        s.stage = 'verify';
      }
      break;
  }
}
