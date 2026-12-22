import { produceBench, blend } from '../ag/produce-bench.js';
import { ink, steel, teal, sky, water, gold, white, red, earth } from '../ag/field.js';
import { stage, number, screen, printer, xs, mint, shell, dark, violet } from './bench.js';
import { evolutionCourse } from './evolution.js';
const lessons = evolutionCourse((a) => a);
function chip(b, x, y, z, c, k) {
  b.box(x, y, z, 1.29, 0.13, 1.09, c);
  for (const side of [-1, 1])
    for (let i = -3; i <= 3; i++) {
      b.box(x + i * 0.152, y + 0.08, z + side * 0.437, 0.071, 0.06, 0.18, gold);
      b.box(x + side * 0.57, y + 0.08, z + i * 0.12, 0.14, 0.06, 0.07, gold);
    }
  b.box(x, y + 0.17, z, 1, 0.21, 0.77, ink);
  b.box(x, y + 0.296, z, 0.62, 0.053, 0.54, blend(steel, mint, k));
  for (let i = 0; i < 4; i++)
    b.box(x - 0.206 + i * 0.132, y + 0.33, z, 0.06, 0.017, 0.28, blend(ink, water, k));
}
function chipTrail(b, { n, value, at }) {
  if (!n) {
    for (const x of [-2.5, 2.5]) b.box(x, 1.18, 0, 0.21, 1.84, 0.31, earth);
    for (const y of [0.36, 2.07]) b.box(0, y, 0, 5.23, 0.21, 0.31, earth);
    [Math.floor(value / 10), value % 10].forEach((count, row) => {
      const y = row ? 0.84 : 1.58;
      b.box(0, y, 0, 4.9, 0.049, 0.055, steel);
      for (let i = 0; i < 10; i++) {
        const active = i < count;
        const x = (active ? -2.05 : -0.52) + i * 0.292;
        b.box(x, y, 0, 0.252, 0.47, 0.41, active ? (row ? mint : gold) : steel);
        b.box(x, y + 0.24, 0, 0.162, 0.03, 0.29, active ? white : shell);
      }
    });
    return;
  }
  xs.forEach((x, i) => {
    b.box(x, 0.38, 0, 1.64, 0.22, 1.42, ink);
    b.box(x, 0.49, 0, 1.54, 0.05, 1.33, teal);
    const k = [at(2), at(1), at(3)][i];
    b.box(x, 0.39, 0.727, 1.14, 0.075, 0.026, blend(steel, gold, k));
  });
  const x = xs[0];
  for (const d of [-0.26, 0, 0.26]) b.tube(x + d, 0.803, 0, 0.056, 0.595, gold);
  b.box(x, 1.32, 0, 0.94, 0.78, 0.42, dark);
  b.box(x, 1.46, 0.216, 0.6, 0.14, 0.03, blend(steel, mint, at(2)));
  b.tube(0, 0.65, 0, 1.01, 0.28, dark);
  b.tube(0, 1.33, 0, 0.94, 1.14, sky, 1, 0.24);
  b.tube(0, 1.98, 0, 0.94, 0.16, sky, 0.54, 0.34);
  b.tube(0, 2.1, 0, 0.32, 0.16, steel);
  for (const d of [-0.17, 0.17]) b.tube(d, 1.32, 0, 0.106, 1.07, blend(steel, gold, at(1)));
  for (let j = 0; j < 4; j++)
    b.box(0, 1.04 + 0.17 * j, 0, 0.39, 0.047, 0.05, blend(steel, red, at(1)));
  chip(b, 1.94, 0.6 + at(3) * 0.38, 0, violet, at(3));
}
function ticketDesk(b, { at }) {
  b.box(-1.94, 0.43, -0.51, 1.25, 0.3, 0.57, ink);
  b.box(-1.94, 1.02, -0.5, 0.23, 1.09, 0.25, teal);
  b.box(-1.94, 1.54, -0.31, 0.92, 0.56, 0.76, ink);
  b.box(-1.94, 1.47, 0.084, 0.73, 0.17, 0.035, red);
  b.box(-1.94, 0.31, 0.44, 1.36, 0.058, 0.9, white);
  for (let i = 0; i < 14; i++)
    b.box(-2.46 + i * 0.079, 0.356, 0.42, i % 3 ? 0.03 : 0.062, 0.04, 0.48, dark);
  b.box(-1.94, 0.397, 0.15 + 0.54 * at(0), 1.24, 0.046, 0.036, red);
  screen(b, 0, 1.24, -0.15);
  number(b, 0, 1.17, 0, at(0) === 1 ? 12 : 0, blend(sky, mint, at(1)));
  b.tube(0.53, 1.93 - at(1) * 0.65, 0.14, 0.16, 0.41, gold);
  printer(b, 1.94, at(2));
  b.box(0.14, 0.37, 0.86, 0.81, 0.18, 0.43, violet);
  b.box(0.69, 0.37, 0.86, 0.31, 0.115, 0.32, steel);
  b.box(-0.1, 0.466, 0.86, 0.146, 0.026, 0.14, blend(steel, mint, at(3)));
}
function cpuState({ n, at, value }) {
  const acc = n === 0 ? (at(0) === 1 ? 7 : 0) : n === 1 ? value : 12;
  return {
    acc,
    pc: n === 3 ? value : 10 + n + (n < 2 && at(n) === 1 ? 1 : 0),
    addr: n === 0 ? 30 : n === 1 ? 31 : n === 2 ? value : 32,
  };
}
function cpuTrace(b, s) {
  const { acc, pc, addr } = cpuState(s),
    { n, at } = s;
  b.box(0, 0.32, 0, 5.71, 0.1, 2.29, teal);
  xs.forEach((x, i) => {
    const c = [sky, mint, gold][i];
    b.box(x, 1.47, -0.59, 1.46, 0.9, 0.19, dark);
    b.box(x, 1.86, -0.49, 1.46, 0.05, 0.021, c);
    number(b, x, 1.43, -0.47, [pc, acc, addr][i], c);
    if (i !== 2) chip(b, x, 0.46, 0.14, i ? violet : ink, at(n));
    else
      for (let j = 0; j < 5; j++) {
        const z = -0.23 + j * 0.235;
        b.box(x, 0.495, z, 1.44, 0.15, 0.191, addr === 30 + j ? gold : ink);
        for (const offset of [-0.48, -0.18, 0.18, 0.48])
          b.box(x + offset, 0.59, z, 0.17, 0.04, 0.13, addr === 30 + j ? white : steel);
      }
  });
  for (let j = 0; j < 3; j++)
    b.box(0, 0.4, 0.84 + 0.093 * j, 4.8, 0.04, 0.046, [sky, mint, gold][j]);
  const [from, to] = [
    [1.94, 0],
    [1.94, 0],
    [0, 1.94],
    [0, -1.94],
  ][n];
  b.box(from + (to - from) * at(n), 0.57, 0.947, 0.26, 0.231, 0.271, n === 2 ? gold : mint);
}
function memoryVault(b, { n, value, at }) {
  b.box(-1.94, 0.51, 0, 1.44, 0.45, 1.73, ink);
  b.box(-1.94, 0.75, 0, 1.38, 0.08, 1.65, shell);
  for (let i = 0; i < 4; i++)
    b.box(-2.41 + 0.31 * i, 0.81, 0, 0.232, 0.067, 0.79, blend(steel, teal, at(2)));
  b.box(0, 0.8, 0, 1.58, 0.89, 0.148, teal);
  for (let i = 0; i < 6; i++) b.box(-0.61 + 0.245 * i, 0.83, 0.087, 0.18, 0.46, 0.085, ink);
  for (let i = 0; i < 13; i++) b.box(-0.685 + 0.113 * i, 0.447, 0.085, 0.061, 0.157, 0.063, gold);
  chip(b, 1.94, 0.6, 0, violet, at(0) * (1 - at(3)));
  for (const [i, x] of xs.entries()) {
    b.box(x, 1.66, -0.22, 1.09, 0.61, 0.146, dark);
    if (n !== 1 && i === 0 && at(2) === 1) number(b, x, 1.66, -0.13, 12, mint, 0.88);
    if (i === 1 && n !== 1 && at(3) < 1)
      number(b, x, 1.66, -0.13, n === 3 ? 13 : 12, blend(sky, dark, at(3)), 0.88);
    if (i === 2 && n === 0) number(b, x, 1.66, -0.13, 2, gold, 0.88);
  }
  if (n === 1) {
    number(b, 0, 1.66, -0.13, value, sky, 0.88);
    for (let i = 0; i < 10; i++)
      b.box(-2.25 + i * 0.5, 0.34, 0.98, 0.417, 0.096, 0.167, i < 9 ? mint : gold);
  }
  if (n === 2) b.box(-1.94 * at(2), 1.05, 0.53, 0.27, 0.26, 0.29, mint);
}
const scenes = { chipTrail, ticketDesk, cpuTrace, memoryVault };
function data(id, s, t) {
  const { n, value, at } = s;
  const abc = (arr) => arr.map((label, i) => ['ABC'[i], label]);
  if (id === 'chipTrail')
    return n
      ? abc([t('Transistor', 'ට්‍රාන්සිස්ටරය'), t('Tube', 'රික්ත නළය'), 'IC'])
      : [
          [t('Tens', 'දහය'), String(Math.floor(value / 10))],
          [t('Ones', 'එක'), String(value % 10)],
          [t('Total', 'එකතුව'), String(value)],
        ];
  if (id === 'ticketDesk')
    return abc([t('Scanner', 'ස්කෑනරය'), t('Touch', 'ස්පර්ශ තිරය'), t('Printer', 'මුද්‍රකය')]);
  if (id === 'cpuTrace') {
    const { pc, acc, addr } = cpuState(s);
    return [
      ['PC', String(pc)],
      ['ACC', String(acc)],
      [t('Data address', 'දත්ත ලිපිනය'), String(addr)],
    ];
  }
  return n === 1
    ? [
        [t('Hits', 'හමු වූ'), '90 × 2'],
        [t('Misses', 'මඟ හැරුණු'), '10 × 52'],
        [t('Mean', 'මධ්‍යන්‍යය'), value + ' ns'],
      ]
    : abc(['SSD', 'RAM', t('Cache', 'නිහිත මතකය')]);
}
export function evolutionModel(id, n, v, angle = 0, p = 1) {
  const s = stage(lessons[id].steps[n], n, v, p);
  return produceBench(
    angle,
    0.79,
    (b, tag) => {
      scenes[id](b, s);
      if (s.marked) xs.forEach((x, i) => tag(x, 0.56, 1.12, 'ABC'[i]));
    },
    (t) => data(id, s, t),
  );
}
export function evolutionView(id, n, v, t, course, p = 1) {
  const s = stage(lessons[id].steps[n], n, v, p);
  const notes = {
    chipTrail: n
      ? ['01 → 02 → 03 → 04', t('Generations', 'පරම්පරා')]
      : ['8 + 5', t('Count left beads', 'වම් පස ගණන් කරන්න')],
    ticketDesk: ['A → B → C', t('Ticket desk', 'ටිකට් කවුළුව')],
    cpuTrace: [
      ['10 · LOAD 30', '11 · ADD 31', '12 · STORE 32', 'PC → ?'][n],
      n < 2 ? 'M[30] = 7 · M[31] = 5' : s.at(2) === 1 ? 'M[32] = 12' : 'ACC → M[32]',
    ],
    memoryVault:
      n === 1
        ? ['100', t('Accesses', 'ප්‍රවේශ')]
        : [t('Power', 'විදුලිය'), s.at(3) === 1 ? 'OFF' : 'ON'],
  }[id];
  return {
    title: course.steps[n].label,
    content: notes.map((x) => '<span><b>' + x + '</b></span>').join(''),
  };
}
