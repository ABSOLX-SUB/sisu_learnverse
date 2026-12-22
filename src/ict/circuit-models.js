import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, sky, gold, white } from '../ag/field.js';
import { number, mint, shell, dark, violet } from './bench.js';
import { circuitCourse, gray, minterms, mapMask } from './circuits.js';
const lessons = circuitCourse((a) => a);
const palette = [mint, sky, gold],
  off = '344e5e',
  pcb = '12575c';
const bits = (value, width) => value.toString(2).padStart(width, '0');
// Calculate both paths independently so the student can compare them for any input.
export function signals(id, n, v) {
  const a = (v >> 1) & 1,
    b = v & 1,
    and = a & b,
    or = a | b,
    xor = a ^ b;
  if (id === 'gateTester') {
    if (n === 3)
      return [
        ['A', 'A', 'NAND'],
        [b, b, 1 - b],
      ];
    return n < 2
      ? [
          ['AND', 'OR', 'XOR'],
          [and, or, xor],
        ]
      : [
          ['NAND', 'NOR', 'XNOR'],
          [1 - and, 1 - or, 1 - xor],
        ];
  }
  if (id === 'logicMatch') {
    if (n === 0)
      return [
        ['AB', 'AB′', 'A'],
        [and, a & (1 - b), a],
      ];
    if (n === 1)
      return [
        ['A + A′B', 'A', '≠'],
        [a | ((1 - a) & b), a, (a | ((1 - a) & b)) ^ a],
      ];
    if (n === 2)
      return [
        ['(A+B)′', 'A′B′', '='],
        [1 - or, (1 - a) & (1 - b), Number(1 - or === ((1 - a) & (1 - b)))],
      ];
    const original = and | (a & (1 - b)) | ((1 - a) & b);
    return [
      ['F', 'A+B', '='],
      [original, or, Number(original === or)],
    ];
  }
  if (id === 'signalLamp') {
    const x = (v >> 2) | a,
      y = 1 - b;
    return [
      ['X = A+B', 'Y = C′', 'F = XY'],
      [x, y, x & y],
    ];
  }
  if (id === 'carryClock') {
    if (n === 3)
      return [
        ['D', 'CLK', 'Q'],
        [[1, 1, 0, 0][v], [0, 1, 1, 0][v], Number(v > 0)],
      ];
    const x = n === 0 ? a : v >> 2,
      y = n === 0 ? b : a,
      cin = n === 0 ? 0 : b;
    const sum = x ^ y ^ cin,
      carry = (x & y) | (cin & (x ^ y));
    return [
      ['Cout', 'S', 'Cout S'],
      [carry, sum, '' + carry + sum],
    ];
  }
  throw Error('Unknown circuit');
}
function state(id, n, v, p) {
  const q = lessons[id].steps[n];
  const k = q.dial || q.answer === v ? p : 0;
  if (id === 'karnaughTiles') {
    const start = q.dial?.start ?? 0,
      goal = q.dial ? v : 213;
    const changes = minterms(start ^ goal);
    return { id, n, k, word: start ^ mapMask(changes.slice(0, Math.round(changes.length * k))) };
  }
  const width = q.bitLabels?.length ?? (id === 'signalLamp' ? 3 : id === 'gateTester' ? 1 : 2);
  const limit = 2 ** width;
  // A demo visits successive input rows. Manual switches jump straight to the requested word.
  const word = q.dial
    ? Math.round(q.dial.start + (v - q.dial.start) * k)
    : Math.min(limit - 1, Math.floor(k * limit));
  const [labels, values] = signals(id, n, word);
  return { id, n, k, word, labels, values, input: bits(word, width) };
}
function base(b, color = pcb) {
  b.box(0, 0.326, 0, 5.85, 0.13, 2.52, ink);
  b.box(0, 0.421, 0, 5.77, 0.064, 2.43, color);
  for (const x of [-2.7, 2.7])
    for (const z of [-1.06, 1.06]) {
      b.tube(x, 0.463, z, 0.15, 0.048, steel);
      b.box(x, 0.491, z, 0.093, 0.012, 0.023, dark);
    }
  for (let i = 0; i < 10; i++) b.box(-0.612 + i * 0.136, 0.45, 1.146, 0.085, 0.022, 0.142, gold);
}
function chip(b, x, z, c) {
  b.box(x, 0.56, z, 0.716, 0.19, 0.452, dark);
  for (const side of [-1, 1])
    for (let j = 0; j < 4; j++)
      b.box(x - 0.24 + j * 0.16, 0.511, z + side * 0.255, 0.077, 0.075, 0.141, steel);
  b.box(x, 0.668, z, 0.431, 0.022, 0.1, c);
  b.tube(x - 0.278, 0.666, z - 0.129, 0.067, 0.018, white);
}
function track(b, x, z, endX, endZ, high) {
  const c = high ? mint : '759a98';
  b.box((x + endX) / 2, 0.464, z, Math.abs(endX - x) + 0.039, 0.023, 0.043, c);
  b.box(endX, 0.464, (z + endZ) / 2, 0.04, 0.023, Math.abs(endZ - z) + 0.04, c);
  b.tube(endX, 0.479, z, 0.079, 0.016, high ? white : steel);
}
function toggle(b, x, z, high, c) {
  b.box(x, 0.534, z, 0.548, 0.148, 0.642, ink);
  b.box(x, 0.614, z, 0.433, 0.032, 0.531, dark);
  b.box(x, 0.69, z + (high ? -0.135 : 0.135), 0.362, 0.123, 0.247, high ? c : shell);
  b.box(x, 0.756, z + (high ? -0.135 : 0.135), 0.228, 0.016, 0.036, high ? white : steel);
}
function lamp(b, x, z, on, c, scale = 1) {
  b.tube(x, 0.535, z, 0.459 * scale, 0.154, ink);
  b.tube(x, 0.623, z, 0.395 * scale, 0.06, steel);
  b.tube(x, 0.749, z, 0.333 * scale, 0.224, on ? c : off);
  b.tube(x, 0.909, z, 0.333 * scale, 0.104, on ? white : '536573', 0.57);
}
function instruments(b, s) {
  const { id, n, input, values } = s;
  const clock = id === 'carryClock' && n === 3;
  base(b, id === 'logicMatch' ? '3b4168' : pcb);
  // The readouts use the same left-to-right colours as the signal strip.
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 1.81,
      c = palette[j],
      val = values[j];
    b.box(x, 1.243, -0.865, 1.584, 1.57, 0.212, ink);
    b.box(x, 1.284, -0.744, 1.382, 1.318, 0.056, dark);
    b.box(x, 1.861, -0.703, 1.302, 0.076, 0.043, c);
    number(b, x, 1.349, -0.689, val, +val ? c : steel, 1.25);
    for (let i = 0; i < 4; i++)
      b.box(x - 0.432 + i * 0.288, 0.812, -0.69, 0.193, 0.066, 0.05, +val ? c : off);
    chip(b, x, -0.077, c);
    for (const side of [-1, 1]) track(b, x + side * 0.18, -0.302, x + side * 0.562, -0.797, +val);
    if (!clock) lamp(b, x + 0.592, 0.271, +val, c, 0.696);
  }
  if (clock) {
    for (let i = 0; i < 4; i++) {
      const x = -1.95 + i * 1.3;
      b.box(x, 0.51, 0.73, 1.13, 0.084, 0.557, i === s.word ? violet : ink);
      for (let j = 0; j < 3; j++)
        b.box(
          x - 0.322 + j * 0.322,
          0.584,
          0.73,
          0.22,
          0.073,
          0.36,
          signals(id, n, i)[1][j] ? palette[j] : off,
        );
    }
    return;
  }
  [...input].forEach((bit, i) => {
    const x = (i - (input.length - 1) / 2) * 1.81;
    toggle(b, x, 0.757, Number(bit), palette[i]);
    track(b, x, 0.519, x + 0.352, 0.16, +bit);
  });
}
function mapPanel(b, s) {
  base(b);
  b.box(0, 1.34, -0.589, 5.37, 1.79, 0.235, ink);
  const mask = s.word;
  gray.forEach((m, i) => {
    const x = ((i % 4) - 1.5) * 1.253,
      y = i < 4 ? 1.749 : 0.965;
    const selected = (mask >> m) & 1;
    const c = (m === 6 || m === 7) && s.n >= 2 ? gold : mint;
    b.box(x, y, -0.45, 1.19, 0.729, 0.107, selected ? '126b68' : dark);
    b.box(x, y + 0.301, -0.379, 1.06, 0.053, 0.044, selected ? c : off);
    number(b, x, y - 0.026, -0.355, selected, selected ? c : steel, 0.925);
    b.box(x, 0.562, i < 4 ? 0.011 : 0.724, 1.124, 0.153, 0.585, ink);
    b.box(x, 0.67, i < 4 ? 0.011 : 0.724, 1.014, 0.089, 0.481, selected ? c : steel);
  });
}
function relay(b, s) {
  const [x, y, f] = s.values;
  base(b);
  // Two independent gate paths meet at the final AND. The signal colours follow X, Y, F.
  for (let i = 0; i < 3; i++) {
    const z = -0.766 + 0.767 * i,
      on = +s.input[i];
    toggle(b, -2.263, z, on, palette[i]);
    track(b, -2.13, z, -1.528, i === 2 ? 0.642 : i === 0 ? -0.61 : -0.36, on);
    const entry = i === 2 ? 0.642 : i === 0 ? -0.61 : -0.36;
    track(b, -1.528, entry, -1.04, entry, on);
  }
  for (const [z, v, c] of [
    [-0.488, x, mint],
    [0.642, y, sky],
  ]) {
    chip(b, -0.997, z, c);
    const entry = z < 0 ? -0.07 : 0.15;
    track(b, -0.678, z, 0.106, entry, v);
    track(b, 0.106, entry, 0.702, entry, v);
    lamp(b, -0.2, z, v, c, 0.75);
  }
  chip(b, 0.737, 0.041, gold);
  track(b, 1.055, 0.041, 2.027, 0.041, f);
  b.tube(2.043, 0.575, 0.041, 1.111, 0.231, ink);
  b.tube(2.043, 0.764, 0.041, 0.886, 0.162, steel);
  for (let i = 0; i < 3; i++) b.tube(2.043, 0.882 + 0.102 * i, 0.041, 0.591, 0.092, ink);
  const c = f ? gold : '95aabb';
  b.tube(2.043, 1.369, 0.041, 0.561, 0.471, c, 1.953);
  b.tube(2.043, 1.774, 0.041, 1.096, 0.345, c, 0.949);
  b.tube(2.043, 2.024, 0.041, 1.04, 0.167, f ? 'ffe598' : shell, 0.624);
  b.tube(2.043, 2.156, 0.041, 0.648, 0.099, f ? white : shell, 0.23);
}

export function circuitModel(id, n, v, angle = 0, p = 1) {
  const s = state(id, n, v, p);
  const render = id === 'signalLamp' ? relay : id === 'karnaughTiles' ? mapPanel : instruments;
  return produceBench(
    angle,
    0.77,
    (b) => render(b, s),
    (t) => {
      if (id === 'karnaughTiles') {
        const row = (start) =>
          gray
            .slice(start, start + 4)
            .map((m) => (s.word >> m) & 1)
            .join(' ');
        return [
          ['BC', '00 01 11 10'],
          ['A = 0', row(0)],
          ['A = 1', row(4)],
        ];
      }
      return s.labels.map((label, i) => [label, String(s.values[i])]);
    },
  );
}
// A group is a single product only if it covers every combination of its changing bits.
export function groupTerm(mask) {
  const cells = minterms(mask);
  if (!cells.length) return '—';
  let term = '',
    count = 1;
  for (const [i, name] of ['A', 'B', 'C'].entries()) {
    const bit = 4 >> i;
    if (cells.every((m) => m & bit)) term += name;
    else if (cells.every((m) => !(m & bit))) term += name + '′';
    else count *= 2;
  }
  return cells.length === count ? term || '1' : null;
}
export function circuitView(id, n, v, t, course, p = 1) {
  const s = state(id, n, v, p);
  const title = course.steps[n].label;
  if (id === 'karnaughTiles') {
    const term =
      n === 0
        ? 'Σm'
        : n === 3 && s.word === 213
          ? 'C′ + AB'
          : (groupTerm(s.word) ?? t('Multiple groups', 'කාණ්ඩ කිහිපයක්'));
    return {
      title,
      content:
        '<span><b>' + term + '</b></span><span><b>{' + minterms(s.word).join(', ') + '}</b></span>',
    };
  }
  const clock = id === 'carryClock' && n === 3;
  const width = s.input.length;
  const headings = clock
    ? 't'
    : id === 'carryClock' && width === 3
      ? 'A B Cin'
      : width === 1
        ? 'A'
        : width === 2
          ? 'AB'
          : 'ABC';
  const table = Array.from({ length: 2 ** width }, (_, i) => {
    const values = signals(id, n, i)[1];
    const output =
      id === 'signalLamp'
        ? values[2]
        : id === 'carryClock' && !clock
          ? values[2]
          : values.join(' ');
    return (
      '<span class="' +
      (i === s.word ? 'ictCurrent' : '') +
      '">' +
      (clock ? 't' + i : bits(i, width)) +
      '<b>' +
      output +
      '</b></span>'
    );
  });
  const label =
    id === 'signalLamp'
      ? 'F'
      : id === 'carryClock' && !clock
        ? 'Cout S'
        : clock
          ? 'D CLK Q'
          : t('Out', 'පිට');
  return {
    title,
    content:
      '<div class="ictTable"><span>' +
      headings +
      '<b>' +
      label +
      '</b></span>' +
      table.join('') +
      '</div>',
  };
}
