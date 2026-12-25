import { analogueJobs, bridgePeak, ripple } from './analogue.js';
export const job = analogueJobs[1];
export const pairs = [
  ['d1', 'd2'],
  ['d3', 'd4'],
];
export const complete = (s) => s.stage === 'won' || s.stage === 'free';
export function initial() {
  return {
    stage: 'trace',
    half: 0,
    path: [],
    power: false,
    cap: 0,
    load: 50,
    log: [],
    errors: 0,
    warn: '',
    zoom: false,
  };
}
export const estimate = (s) => (s.cap ? (ripple(s.cap) * s.load) / 50 : bridgePeak);
// Time is in milliseconds. The reservoir model uses the course's I/(fC) estimate.
// Approximate discharge by a ramp until the rising bridge voltage catches up.
export function sample(s, ms) {
  const ac = 6 * Math.SQRT2 * Math.sin((Math.PI * ms) / 10);
  const raw = Math.max(0, Math.abs(ac) - 1.4);
  if (!s.cap) return { ac, raw, out: raw };
  const drop = estimate(s);
  const hold = 10 * (1 - Math.acos(1 - drop / (bridgePeak + 1.4)) / Math.PI);
  const elapsed = (ms + 5) % 10;
  const out = elapsed < hold ? bridgePeak - (drop * elapsed) / hold : raw;
  return { ac, raw, out: Math.max(raw, out) };
}
export function reading(s) {
  let sum = 0;
  for (let i = 0; i < 500; i++) sum += sample(s, i / 50).out;
  return { cap: s.cap, load: s.load, mean: sum / 500, pp: estimate(s) };
}
export function advance(s, key, value) {
  const k = s.stage;
  s.warn = '';
  function wrong(reason) {
    s.warn = reason;
    s.errors++;
  }
  if (k === 'won' && key === 'free') {
    s.stage = 'free';
    s.power = false;
    s.zoom = false;
    return;
  }
  if (k === 'trace' && /^d[1-4]$/.test(key)) {
    if (s.path.includes(key)) return;
    const next = pairs[s.half][s.path.length];
    if (key !== next) return wrong(next);
    s.path.push(key);
    if (s.path.length === 2) s.stage = s.half ? 'pairs' : 'reverse';
  } else if (k === 'reverse' && key === 'reverse') {
    s.half = 1;
    s.path = [];
    s.stage = 'trace';
  } else if (k === 'pairs' && ['one', 'two', 'four'].includes(key)) {
    if (key !== 'two') return wrong('pairs');
    s.stage = 'start';
    s.path = [];
  } else if (key === 'power' && ['start', 'filter', 'tune', 'load', 'free'].includes(k)) {
    if (k === 'tune' && s.cap !== 1000) return wrong('tune');
    if (k === 'load' && s.load !== 100) {
      s.warn = 'load';
      return;
    }
    s.power = !s.power;
    s.stage = { start: 'raw', filter: 'polarity', tune: 'smooth', load: 'heavy', free: 'free' }[k];
  } else if (key === 'record' && ['raw', 'smooth', 'heavy'].includes(k)) {
    s.log.push(reading(s));
    s.stage = { raw: 'frequency', smooth: 'load', heavy: 'compare' }[k];
    if (k === 'smooth') {
      s.power = false;
      s.zoom = false;
    }
  } else if (key === 'check' && ['frequency', 'peak'].includes(k)) {
    if (!Number.isFinite(value)) {
      s.warn = 'empty';
      return;
    }
    if (value !== job.actions[k === 'frequency' ? 1 : 2].target) return wrong(k);
    s.stage = k === 'frequency' ? 'peak' : 'filter';
  } else if (k === 'polarity' && ['plus', 'minus'].includes(key)) {
    if (key !== 'plus') return wrong('polarity');
    s.cap = 500;
    s.stage = 'tune';
  } else if (key === 'cap' && (k === 'tune' || k === 'free')) {
    if (s.power) {
      s.warn = 'off';
      return;
    }
    if (value === 0 && k === 'free') s.cap = 0;
    else if (Number.isInteger(value) && value >= 200 && value <= 2000 && value % 100 === 0)
      s.cap = value;
    s.zoom = false;
  } else if (key === 'load' && (k === 'load' || k === 'free')) {
    if (s.power) {
      s.warn = 'off';
      return;
    }
    s.load = s.load === 50 ? 100 : 50;
  } else if (key === 'compare' && k === 'compare') {
    s.stage = 'won';
    s.power = false;
    s.zoom = false;
  } else if (k === 'compare' && ['same', 'half'].includes(key)) wrong('compare');
  else if (key === 'zoom' && s.power && s.cap) s.zoom = !s.zoom;
}
