// Red is upstream of its resistor, COM is downstream. Ideal 6 V source and voltmeter.
export const rows = [0, 1, 2, 3];
export function circuit(s) {
  const [black, red] = s.tips;
  const open = s.fault === 'open';
  const resistance = s.fault === 'short' ? 300 : 400;
  const current = s.power && !open ? 6000 / resistance : 0;
  const drops = rows.map((i) =>
    !s.power
      ? 0
      : open
        ? i === s.index
          ? 6
          : 0
        : s.fault === 'short' && i === s.index
          ? 0
          : current / 10,
  );
  const nodes = [s.power ? 6 : 0];
  for (const drop of drops) nodes.push(nodes.at(-1) - drop);
  return {
    current,
    drops,
    volts: s.isolated || black === null || red === null ? null : nodes[red] - nodes[black + 1],
  };
}
export function initialFault(fault = 'healthy', index = 2) {
  return {
    stage: 'demo',
    original: fault,
    fault,
    index,
    power: true,
    tips: [index, index],
    log: rows.map(() => null),
    note: '',
    errors: 0,
  };
}
export function canProbe(s) {
  return ['demo', 'scan', 'locate', 'type', 'verify', 'won'].includes(s.stage);
}
function fail(s, reason) {
  s.note = reason;
  s.errors++;
}
export function act(s, k, value) {
  s.note = '';
  if (k === 'reset') return Object.assign(s, initialFault());
  if (s.stage === 'demo' && ['healthy', 'open', 'short'].includes(k))
    return Object.assign(s, initialFault(k));
  if ((s.stage === 'demo' && k === 'start') || (s.stage === 'won' && k === 'again')) {
    const repeat = k === 'again';
    const index = repeat ? (s.index + 1 + Math.floor(Math.random() * 3)) % 4 : 2;
    const fault = repeat && s.original === 'open' ? 'short' : 'open';
    return Object.assign(s, initialFault(fault, index), {
      stage: 'predict',
      power: false,
      tips: [null, null],
    });
  }
  if (/^(s[0-3]|p[0-7]|detach[01])$/.test(k) && canProbe(s)) {
    const n = Number(k.at(-1));
    if (k[0] === 's') s.tips = [n, n];
    else s.tips[n % 2] = k[0] === 'p' ? Math.floor(n / 2) : null;
    const [a, b] = s.tips;
    if (a === null || b === null) return;
    if (a !== b) {
      s.note = 'span';
      return;
    }
    if (s.stage === 'scan') {
      s.log[a] = circuit(s).volts;
      if (s.log.every(Number.isFinite)) s.stage = 'locate';
    } else if (s.stage === 'verify') {
      if (a === s.index) s.stage = 'won';
      else s.note = 'verify';
    }
    return;
  }
  switch (s.stage) {
    case 'predict':
      if (k !== 'check') return;
      if (!Number.isFinite(value)) s.note = 'number';
      else if (value !== 15) fail(s, 'current');
      else Object.assign(s, { stage: 'scan', power: true });
      break;
    case 'locate':
      if (!/^r[0-3]$/.test(k)) return;
      if (Number(k[1]) !== s.index) fail(s, 'location');
      else s.stage = 'type';
      break;
    case 'type':
      if (!['open', 'short'].includes(k)) return;
      if (k !== s.fault) fail(s, 'type');
      else s.stage = 'isolate';
      break;
    case 'isolate':
      if (k === 'power') Object.assign(s, { stage: 'remove', power: false, tips: [null, null] });
      else if (k === 'remove' || k === 's' + s.index) fail(s, 'powered');
      break;
    case 'remove':
      if (k === 'remove' || k === 's' + s.index) Object.assign(s, { stage: 'fit', fault: 'open' });
      break;
    case 'fit':
      if (k === 'fit') Object.assign(s, { stage: 'drop', fault: 'healthy' });
      break;
    case 'drop':
      if (k !== 'check') return;
      if (!Number.isFinite(value)) s.note = 'number';
      else if (value !== 1.5) fail(s, 'drop');
      else s.stage = 'restart';
      break;
    case 'restart':
      if (k === 'power') Object.assign(s, { stage: 'verify', power: true });
      break;
  }
}
