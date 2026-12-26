// Accept the original shared link, the catalogue redirect and a query-only link.
export function motorLink({ hash, search }, lab = 'motor') {
  return (
    ['', '#game', '#game/engineering'].includes(hash) &&
    new URLSearchParams(search).get('play') === lab
  );
}

// Pins 0,1 are the switched supply. Pins 2,3 are M1,M2.
// Each occupied jack owns one end of a single jumper.
export const pins = ['+', '−', 'M1', 'M2'];
export function initialMotor(demo = true) {
  return {
    stage: demo ? 'demo' : 'forward',
    wires: demo
      ? [
          [0, 2],
          [1, 3],
        ]
      : [],
    selected: null,
    power: demo,
    errors: 0,
    note: '',
    coast: false,
    seen: false,
  };
}
export function polarity(s) {
  if (s.wires.length !== 2) return 0;
  return s.wires.find((w) => w[0] === 0)[1] === 2 ? 1 : -1;
}
export function motorInput(s, action, n) {
  const error = (note, penalty = false) => {
    s.note = note;
    if (penalty) s.errors++;
  };
  s.note = '';
  if (action === 'start') return Object.assign(s, initialMotor(false));
  if (action === 'stopped') {
    if (s.coast) {
      s.coast = false;
      if (s.stage === 'forward' && s.seen) s.stage = 'predict';
    }
    return;
  }
  if (s.coast) return error('coast');
  if (action === 'power' && s.power) {
    s.power = false;
    s.coast = true;
    return;
  }
  if (s.stage === 'demo') {
    if (action === 'power') s.power = true;
    else error('demo');
    return;
  }
  if (s.stage === 'predict') {
    if (action !== 'predict') return error('predict');
    if (n !== 1) return error(n === 0 ? 'same' : 'faster', true);
    s.stage = 'reverse';
    s.note = 'swap';
    return;
  }
  if (action === 'power') {
    s.selected = null;
    if (!polarity(s)) return error('open', true);
    if (s.stage === 'forward' && polarity(s) < 0) return error('backward', true);
    if (s.stage === 'reverse' && polarity(s) > 0) return error('swap', true);
    s.power = true;
    if (s.stage === 'forward') s.seen = true;
    if (s.stage === 'reverse') s.stage = 'won';
    return;
  }
  if (s.power) return error('live');
  if (action === 'clear') {
    s.wires = [];
    s.selected = null;
    return;
  }
  if (action !== 'pin' || !Number.isInteger(n) || n < 0 || n > 3) return;
  const existing = s.wires.findIndex((w) => w.includes(n));
  if (existing !== -1) {
    s.wires.splice(existing, 1);
    s.selected = null;
    return;
  }
  if (s.selected === null) {
    s.selected = n;
    return;
  }
  const a = s.selected;
  s.selected = null;
  if (a === n) return;
  const supply = a < 2;
  if (supply === n < 2) return error(supply ? 'short' : 'loop', true);
  s.wires.push([Math.min(a, n), Math.max(a, n)]);
}
