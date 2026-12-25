import { analogueJobs, ledCurrent } from './analogue.js';
export const job = analogueJobs[4];
export const links = [
  ['E', '0V'],
  ['C', 'K'],
  ['B', 'RB'],
];
export const modes = ['BE', 'CE', 'R'];
export const complete = (s) => ['won', 'free'].includes(s.stage);
export const initial = () => ({
  stage: 'wire',
  wired: 0,
  selected: null,
  power: false,
  high: false,
  resistance: 330,
  mode: 'BE',
  logs: [{}, {}],
  errors: 0,
  warn: '',
});
export const voltage = (v) => (v == null ? '—' : v.toFixed(2) + ' V');
// Ideal cutoff and fixed forward drops for the handbook's 5 V trainer.
export function reading(s) {
  const on = s.power && s.high;
  const R = on ? 5 - 2 - 0.2 : 0;
  return {
    on,
    BE: s.power ? (on ? 0.7 : 0) : null,
    CE: s.power ? (on ? 0.2 : 5) : null,
    R: s.power ? R : null,
    base: on ? (1000 * (5 - 0.7)) / 4700 : 0,
    current: s.resistance === 330 && on ? 1000 * ledCurrent : (1000 * R) / s.resistance,
  };
}
export function advance(s, key, value) {
  const k = s.stage;
  s.warn = '';
  function wrong(reason) {
    s.warn = reason;
    s.errors++;
  }
  if (k === 'wire') {
    if (key === 'power') {
      s.warn = 'unwired';
      return;
    }
    const pair = links[s.wired];
    if (!links.flat().includes(key) || links.slice(0, s.wired).flat().includes(key)) return;
    if (key === s.selected) {
      s.selected = null;
      return;
    }
    if (!pair.includes(key)) {
      wrong('wire');
      s.selected = null;
      return;
    }
    if (s.selected === null) {
      s.selected = key;
      return;
    }
    s.selected = null;
    if (++s.wired === links.length) s.stage = 'ready';
  } else if (key === 'power' && k === 'ready') {
    s.power = true;
    s.stage = 'low';
  } else if (k === 'low' || k === 'high') {
    if (modes.includes(key)) s.mode = key;
    if (key === 'high' && k === 'low') s.warn = 'measure';
    if (key === 'low' && k === 'high') s.warn = 'measure';
    if (key !== 'record') return;
    if (s.mode === 'R') {
      s.warn = 'measure';
      return;
    }
    const log = s.logs[+s.high];
    log[s.mode] = reading(s)[s.mode];
    if (Object.keys(log).length === 2) s.stage = s.high ? 'drop' : 'drive';
    else s.mode = s.mode === 'BE' ? 'CE' : 'BE';
  } else if (k === 'drive' && key === 'high') {
    s.high = true;
    s.stage = 'high';
    s.mode = 'BE';
  } else if ((k === 'drop' || k === 'current') && key === 'check') {
    if (!Number.isFinite(value)) {
      s.warn = 'empty';
      return;
    }
    const action = job.actions[k === 'drop' ? 1 : 2];
    if (Math.abs(value - action.target) > 1e-6) {
      wrong(k);
      return;
    }
    s.stage = k === 'drop' ? 'verify' : 'why';
  } else if (k === 'verify') {
    if (modes.includes(key)) s.mode = key;
    if (key === 'record') {
      if (s.mode !== 'R') {
        s.warn = 'resistor';
        return;
      }
      s.logs[1].R = reading(s).R;
      s.stage = 'current';
    }
  } else if (k === 'why' && /^answer[012]$/.test(key)) {
    if (key === 'answer0') s.stage = 'won';
    else wrong('why');
  } else if (k === 'won' && key === 'explore') s.stage = 'free';
  else if (k === 'free') {
    if (modes.includes(key)) s.mode = key;
    if (key === 'power') s.power = !s.power;
    if (key === 'low' || key === 'high') s.high = key === 'high';
    if (/^r(330|680|1000)$/.test(key)) {
      if (s.power) {
        s.warn = 'isolate';
        return;
      }
      s.resistance = Number(key.slice(1));
    }
    if (key === 'result') {
      s.stage = 'won';
      s.power = s.high = true;
      s.resistance = 330;
      s.mode = 'R';
    }
  }
}
