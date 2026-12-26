import { machineJobs, orders } from './machines.js';

export const job = machineJobs[2];
export const reference = orders[0];
export const speed = (hz) => (120 * hz) / 4;
export const clockwise = (order) => (reference + reference).includes(order);
export const editable = (s) => ['swap', 'cycle', 'free'].includes(s.stage);
export const newSequence = () => ({
  stage: 'ready',
  order: reference,
  selected: '',
  marked: '',
  log: [],
  errors: 0,
  warn: false,
  hz: 50,
  last: '',
});
export const colors = { A: '#ffc451', B: '#58dfed', C: '#fd8db8' };

// One electrical cycle advances the four-pole field by half a mechanical turn.
export function motion(order, cycles) {
  const sign = clockwise(order) ? 1 : -1;
  const initial = reference.indexOf(order[0]) * 60;
  // Illustrative slip and smooth acceleration, independent of the field-speed exercise.
  const travel = cycles < 0.5 ? cycles * cycles : cycles - 0.25;
  return { field: initial + sign * 180 * cycles, shaft: sign * 180 * 0.96 * travel };
}

export function advance(s, key, value) {
  const k = s.stage;
  function clear() {
    s.warn = false;
    s.selected = '';
    s.last = '';
  }
  function next(stage) {
    s.stage = stage;
    clear();
  }
  function miss() {
    s.errors++;
    s.warn = true;
  }
  if (k === 'ready' && key === 'scope') next('peaks');
  else if (k === 'peaks' && reference.includes(key) && key.length === 1) {
    if (s.marked.includes(key)) return;
    if (key !== reference[s.marked.length]) {
      miss();
      return;
    }
    s.marked += key;
    s.warn = false;
    if (s.marked === reference) next('armed');
  } else if (editable(s)) {
    if (key.length === 1 && reference.includes(key)) {
      const first = s.selected;
      clear();
      if (!first) s.selected = key;
      else s.order = [...s.order].map((p) => (p === first ? key : p === key ? first : p)).join('');
    } else if (key === 'shift') {
      s.order = s.order.slice(1) + s.order[0];
      clear();
    } else if (key === 'restore') {
      s.order = reference;
      clear();
    } else if (key === 'check' && k !== 'free') {
      if (s.order === orders[s.log.length]) next('predict');
      else miss();
    } else if (k === 'free' && key === 'start') next('run');
    else if (k === 'free' && key === 'hz' && [25, 40, 50, 60].includes(value)) {
      s.hz = value;
      clear();
    }
  } else if ((k === 'armed' || k === 'read') && key === 'start') next('run');
  else if (k === 'read' && (key === 'cw' || key === 'ccw')) {
    if (key === 'cw') {
      s.log.push(s.order);
      next('swap');
    } else miss();
  } else if (k === 'predict' && key === 'edit') next(s.log.length === 1 ? 'swap' : 'cycle');
  else if (k === 'predict' && /^ans[012]$/.test(key)) {
    if (key === 'ans0') next('run');
    else miss();
  } else if (k === 'run' && key === 'finish') {
    if (!s.log.length) next('read');
    else if (s.log.length === 3) next('free');
    else {
      s.log.push(s.order);
      next(s.log.length === 2 ? 'restore' : 'speed');
    }
    s.last = s.order;
  } else if (k === 'restore' && key === 'restore') {
    s.order = reference;
    next('cycle');
  } else if (k === 'speed' && key === 'check') {
    if (value === speed(s.hz)) next('won');
    else miss();
  } else if (k === 'won' && key === 'explore') next('free');
}
