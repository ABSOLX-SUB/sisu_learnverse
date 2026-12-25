export const resistors = [150, 300, 600, 1200];
export const sockets = ['+5 V', 'COM', 'A3', 'J13'];
export function initialLed(demo = true) {
  return {
    stage: demo ? 'demo' : 'drop',
    power: demo,
    resistance: demo ? 600 : null,
    leads: demo ? [2, 3] : [null, null],
    selected: null,
    errors: 0,
    note: '',
  };
}
// Fixed 2 V forward drop. The four virtual parts give 2.5–20 mA from 5 V.
export function current(s) {
  return s.power && s.leads[0] === 2 && s.leads[1] === 3 && s.resistance ? 3000 / s.resistance : 0;
}
export function ledAction(s, action, n) {
  s.note = '';
  const warn = (note, penalty = false) => {
    s.note = note;
    if (penalty) s.errors++;
  };
  if (action === 'reset' || action === 'start')
    return Object.assign(s, initialLed(action === 'reset'));
  const free = s.stage === 'demo' || s.stage === 'won';
  if (s.stage === 'drop') {
    if (action !== 'drop') return warn('drop');
    if (n !== 3) return warn('voltage', true);
    s.stage = 'resistor';
    return;
  }
  if (s.stage === 'resistor' || (free && action === 'resistor')) {
    if (action !== 'resistor' || !resistors.includes(n)) return warn('resistor');
    if (!free && n !== 300) return warn(n < 300 ? 'small' : 'large', true);
    s.resistance = n;
    if (!free) s.stage = 'place';
    return;
  }
  if (s.stage === 'place') {
    if (action !== 'place') return warn('place');
    if (n !== 1) return warn('parallel', true);
    s.stage = 'wire';
    return;
  }
  if (s.stage === 'calculate') {
    if (action !== 'check') return warn('calculate');
    if (!Number.isFinite(n) || n <= 0) return warn('number');
    if (n !== 30) return warn(n === 50 ? 'total' : 'power', true);
    s.stage = 'won';
    return;
  }
  if (action === 'power') {
    s.selected = null;
    if (s.power) {
      s.power = false;
      return;
    }
    if (s.leads.includes(null)) return warn('open', !free);
    if (s.leads[0] !== 2) return warn('reverse', !free);
    s.power = true;
    if (!free) s.stage = 'calculate';
    return;
  }
  if (s.power) return warn('live');
  if (action === 'clear') {
    s.leads = [null, null];
    s.selected = null;
    return;
  }
  if (action !== 'pin' || !Number.isInteger(n) || n < 0 || n > 3) return;
  const supply = n < 2 ? n : s.leads.indexOf(n);
  if (supply >= 0 && s.leads[supply] !== null) {
    s.leads[supply] = null;
    s.selected = null;
    return;
  }
  const a = s.selected;
  if (a === null) {
    s.selected = n;
    return;
  }
  s.selected = null;
  if (a === n) return;
  if (a < 2 === n < 2) return warn(a < 2 ? 'short' : 'bypass', !free);
  s.leads[Math.min(a, n)] = Math.max(a, n);
}
