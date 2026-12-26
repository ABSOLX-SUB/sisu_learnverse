// Grade 12, 7.3.1. Rated hot resistances V²/P are held fixed throughout.
export function initialLamps() {
  return {
    stage: 'demo',
    power: true,
    leads: [2, 3],
    selected: null,
    resistance: 12,
    errors: 0,
    note: '',
  };
}
export function lampReadings(s) {
  const bridged = s.leads.includes(2) && s.leads.includes(3);
  const load = bridged ? (12 * s.resistance) / (12 + s.resistance) : 12;
  const supply = s.power ? 12 : 0;
  const current = supply / (6 + load);
  const v1 = 6 * current,
    v2 = supply - v1;
  const i2 = v2 / 12,
    bypass = bridged ? v2 / s.resistance : 0;
  return { v1, v2, current, i2, bypass, heat: v2 * bypass, watts: supply * current, bridged };
}
function miss(s, reason) {
  s.note = reason;
  s.errors++;
}
function connect(s, p) {
  const a = s.selected;
  s.selected = null;
  if (p < 2) return miss(s, 'wrongLamp');
  if (s.leads.includes(p)) {
    s.leads[s.leads.indexOf(p)] = null;
    return;
  }
  if (p >= 4 && s.leads[p - 4] !== null) {
    s.leads[p - 4] = null;
    return;
  }
  if (a === null) {
    s.selected = p;
    return;
  }
  if (a === p) return;
  if (a >= 4 === p >= 4) {
    s.note = 'pair';
    return;
  }
  s.leads[Math.max(a, p) - 4] = Math.min(a, p);
}
export function lampAction(s, k, n) {
  s.note = '';
  if (k === 'reset') return Object.assign(s, initialLamps());
  if (k === 'start' && s.stage === 'demo')
    return Object.assign(s, initialLamps(), {
      stage: 'rate',
      leads: [null, null],
      power: false,
      resistance: 24,
    });
  if (
    k === 'adjust' &&
    ['demo', 'tune'].includes(s.stage) &&
    Number.isInteger(n) &&
    n >= 4 &&
    n <= 24 &&
    n % 2 === 0
  ) {
    s.resistance = n;
    return;
  }
  switch (s.stage) {
    case 'demo':
      if (k === 'power') s.power = !s.power;
      if (k === 'series' || k === 'parallel') {
        s.leads = k === 'series' ? [null, null] : [2, 3];
        s.power = true;
      }
      break;
    case 'rate':
      if (k === 'six') {
        s.stage = 'observe';
        s.power = true;
      } else if (k === 'three' || k === 'same') miss(s, 'rated');
      break;
    case 'observe':
      if (k === 'power') {
        s.stage = 'target';
        s.power = false;
      }
      break;
    case 'target':
      if (k === 'three') s.stage = 'wire';
      else if (k === 'six' || k === 'both') miss(s, 'target');
      break;
    case 'wire':
      if (/^p[0-5]$/.test(k)) connect(s, Number(k[1]));
      if (k === 'clear') {
        s.selected = null;
        s.leads = [null, null];
      }
      if (k === 'power') {
        if (!lampReadings(s).bridged) {
          s.note = 'missing';
          return;
        }
        s.power = true;
        s.stage = 'tune';
        s.selected = null;
      }
      break;
    case 'tune':
      if (k === 'confirm') {
        if (s.resistance === 12) s.stage = 'heat';
        else miss(s, 'balance');
      }
      break;
    case 'heat':
      if (k === 'check') {
        if (!Number.isFinite(n)) s.note = 'number';
        else if (n !== 3) miss(s, 'heat');
        else s.stage = 'won';
      }
      break;
  }
}
