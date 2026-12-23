import { produceBench } from '../ag/produce-bench.js';
import { ink, teal, sky, steel, gold, white, red, leaf } from '../ag/field.js';
import { mint, dark, shell, number, violet } from './bench.js';

const needs = [1, 2, 4, 7, 10];
export function audit(flags) {
  const found = needs.filter((rank) => rank <= flags).length,
    missed = needs.length - found,
    extra = flags - found;
  return { flags, found, missed, extra, accuracy: 100 - missed - extra };
}
export function reserve(first, closed, limit = 2) {
  const slots = closed.map((c) => (c ? '×' : '–'));
  for (const agent of [first, first === 'A' ? 'B' : 'A'].slice(0, limit)) {
    const i = slots.indexOf('–');
    if (i < 0) break;
    slots[i] = agent;
  }
  return slots;
}
export function shortest(lengths) {
  const min = Math.min(...lengths);
  return lengths.map((v) => v === min);
}
const coral = 'ff724c',
  blue = '2876ae',
  ivory = 'fcf7eb',
  plum = '412242';
function bot(b, x, z, c, k) {
  b.tube(x, 0.34, z, 1.21, 0.15, ink);
  b.tube(x, 0.43, z, 1.05, 0.06, c);
  for (const sign of [-1, 1]) {
    b.box(x + sign * 0.216, 0.57, z, 0.29, 0.24, 0.46, dark);
    b.box(x + sign * 0.216, 0.54, z + 0.151, 0.322, 0.139, 0.32, shell);
    b.box(x + sign * 0.478, 0.981, z, 0.162, 0.421, 0.289, c);
    b.box(x + sign * 0.479, 0.795, z + 0.052, 0.176, 0.157, 0.257, ink);
  }
  b.box(x, 1, z, 0.728, 0.646, 0.54, ivory);
  b.box(x, 1.02, z + 0.283, 0.493, 0.305, 0.054, c);
  for (let i = 0; i < 3; i++)
    b.box(x - 0.116 + i * 0.115, 0.994, z + 0.317, 0.054, 0.088 + 0.055 * i, 0.016, white);
  const y = 1.648 + 0.045 * Math.sin(k * Math.PI);
  b.box(x, y, z, 1.023, 0.647, 0.642, c);
  b.box(x, y, z + 0.31, 0.884, 0.47, 0.11, dark);
  for (const side of [-1, 1]) {
    b.box(x + side * 0.54, y, z, 0.087, 0.324, 0.286, steel);
    b.box(x + side * 0.192, y + 0.032, z + 0.376, 0.091, 0.167, 0.02, mint);
  }
  b.box(x, y - 0.115, z + 0.376, 0.124, 0.029, 0.025, white);
  b.tube(x, y + 0.438, z, 0.046, 0.246, ink);
  b.tube(x, y + 0.565, z, 0.153, 0.131, k === 1 ? mint : gold);
}
function auditDesk(b, s) {
  bot(b, 1.943, -0.143, teal, s.k);
  b.box(-0.808, 1.421, -0.7, 3.698, 2.23, 0.162, ink);
  b.box(-0.808, 1.421, -0.599, 3.526, 2.089, 0.066, dark);
  for (let i = 0; i < 100; i++) {
    const urgent = needs.includes(i + 1),
      flag = i < s.flags;
    const x = -2.332 + (i % 10) * 0.338,
      y = 2.31 - Math.floor(i / 10) * 0.195;
    b.box(
      x,
      y,
      -0.537,
      0.282,
      0.151,
      0.059,
      urgent ? (flag ? mint : coral) : flag ? gold : '547287',
    );
    if (urgent) b.box(x, y, -0.494, 0.048, 0.095, 0.026, dark);
  }
  b.box(-0.808, 2.555, -0.688, 3.77, 0.087, 0.201, teal);
  b.box(-0.808, 2.407 - 1.95 * s.k, -0.46, 3.461, 0.021, 0.034, sky);
  b.box(-0.808, 0.369, -0.582, 3.873, 0.182, 0.624, ink);
  for (let i = 0; i < 3; i++) {
    const x = -1.982 + i * 1.191;
    b.box(x, 0.357, 0.65, 1.019, 0.185, 0.893, ink);
    b.box(x, 0.476, 0.65, 0.938, 0.068, 0.792, shell);
    b.tube(x, 0.548, 0.65, 0.564, 0.104, [mint, coral, gold][i]);
  }
  for (let j = 0; j < 5; j++)
    b.box(1.399 + j * 0.261, 0.338, 0.877, 0.203, 0.132, 0.203, j < s.found ? mint : coral);
}
function hall(b, s) {
  bot(b, -2.144, -0.226, teal, s.k);
  bot(b, 2.144, -0.226, violet, s.k);
  b.box(0, 1.363, -0.772, 2.495, 1.975, 0.283, ink);
  b.box(0, 1.365, -0.601, 2.347, 1.81, 0.067, dark);
  b.box(0, 2.316, -0.747, 2.568, 0.138, 0.387, coral);
  for (const x of [-0.853, 0.853]) b.box(x, 2.389, -0.716, 0.137, 0.322, 0.192, steel);
  const colours = { A: teal, B: violet, 'A + B': red, '×': red, '–': steel };
  for (let i = 0; i < 3; i++) {
    const y = 1.935 - i * 0.562,
      c = colours[s.slots[i]];
    number(b, -0.661, y, -0.537, 9 + i, white, 0.769);
    b.box(0.383, y, -0.527, 1.261, 0.406, 0.092, c);
    if (s.slots[i] === '×') {
      for (let j = -1; j <= 1; j++) b.box(0.38 + j * 0.214, y, -0.469, 0.107, 0.26, 0.026, white);
    } else if (s.slots[i] !== '–') {
      for (let j = 0; j < (s.slots[i] === 'A' ? 1 : 2); j++)
        b.box(0.277 + 0.213 * j, y, -0.46, 0.121, 0.214, 0.054, ivory);
    }
  }
  b.box(0, 0.351, -0.69, 2.747, 0.179, 0.68, ink);
  for (let i = 0; i < 2; i++) {
    const a = i ? 'B' : 'A',
      sign = i ? 1 : -1;
    b.box(sign * 1.149, 0.351, 0.817, 2.23, 0.106, 0.321, steel);
    const k = s.first === a ? Math.min(1, s.k * 2) : Math.max(0, 2 * s.k - 1);
    b.box(sign * (2.01 - 1.738 * k), 0.51, 0.817, 0.391, 0.204, 0.39, i ? violet : teal);
    b.box(sign * (2.01 - 1.738 * k), 0.625, 0.817, 0.22, 0.032, 0.176, ivory);
  }
}
function scout(b, x, z, k) {
  for (const dx of [-0.147, 0, 0.147]) {
    b.tube(x + dx, 0.577, z, dx === 0 ? 0.144 : 0.196, 0.154, plum, 0.84);
    for (const side of [-1, 1]) {
      const stride = 0.038 * Math.sin(k * 44 + dx * 23) * side;
      b.box(x + dx + stride, 0.483, z + 0.112 * side, 0.044, 0.067, 0.211, plum);
    }
  }
  for (const side of [-1, 1]) {
    b.box(x + 0.247, 0.666, z + side * 0.062, 0.121, 0.029, 0.033, plum);
    b.box(x + 0.208, 0.601, z + side * 0.077, 0.043, 0.046, 0.047, white);
  }
}
function paths(b, s) {
  const winner = shortest(s.lengths);
  b.box(0, 0.302, 0, 5.94, 0.08, 2.717, '80b486');
  const longest = Math.max(...s.lengths);
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 0.872,
      colour = [blue, teal, violet][i];
    b.box(0.258, 0.357, z, 4.193, 0.082, 0.607, 'a27045');
    for (let j = 0; j < 12; j++)
      b.box(-1.626 + j * 0.345, 0.412, z, 0.323, 0.068, 0.566, j % 2 ? 'efd199' : 'f5dcae');
    const rise = (2 - i) * 0.51;
    b.box(-2.375, 0.795 + rise / 2, z, 0.891, 0.906 + rise, 0.154, ink);
    b.box(-2.375, 1.238 + rise, z, 0.925, 0.094, 0.212, colour);
    number(b, -2.375, 0.831 + rise, z + 0.095, s.lengths[i], white, 0.876);
    const travel = Math.min(1, (s.k * longest) / s.lengths[i]);
    scout(b, -1.544 + 3.514 * travel, z, travel);
    // Scouts explore every route. Followers use the marks left in earlier rounds.
    for (let j = 0; j < Math.min(3, s.marks[i]); j++) {
      const follow = travel - 0.21 * (j + 1);
      if (follow > 0) scout(b, -1.544 + 3.514 * follow, z, follow);
    }
    const score = s.marks[i] + (winner[i] && travel >= 1 ? 1 : 0);
    b.tube(2.594, 0.411, z, 0.544, 0.139, ink);
    for (let j = 0; j < score; j++) b.tube(2.594, 0.548 + 0.115 * j, z, 0.475, 0.103, gold);
  }
  for (const side of [-1, 1])
    for (let j = 0; j < 4; j++) {
      const x = -1.433 + 1.105 * j,
        z = 1.281 * side;
      b.tube(x, 0.416, z, 0.204, 0.189, leaf, 0.356);
      b.tube(x + 0.11, 0.403, z, 0.16, 0.143, '519758', 0.42);
    }
}
export function trendFrame(s, angle = 0) {
  const ai = s.id === 'auditAI',
    agents = s.id === 'hallAgents';
  return produceBench(
    angle,
    ai || agents ? 1.035 : 0.96,
    (b) => (ai ? auditDesk(b, s) : agents ? hall(b, s) : paths(b, s)),
    (t) => {
      if (ai)
        return [
          [t('Requests', 'ඉල්ලීම්'), 100],
          [t('Need help', 'උදව් අවශ්‍ය'), 5],
          [t('Flagged', 'සලකුණු කළ'), s.flags],
        ];
      if (agents) return s.slots.map((slot, i) => [['09:00', '10:00', '11:00'][i], slot]);
      return s.lengths.map((len, i) => ['ABC'[i], len + ' m']);
    },
  );
}
export function trendModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const k = Math.max(0, Math.min(1, p));
  if (id === 'auditAI')
    return trendFrame({ id, k, ...audit(n === 3 ? Math.round(10 * k) : 0) }, angle);
  if (id === 'hallAgents') {
    const slots = reserve('A', [false, false, false], n === 0 ? 0 : n === 1 ? Number(k >= 0.5) : 1);
    if (n === 2 || n === 3) {
      const h = n === 2 ? v : 10;
      if (k >= 0.88) slots[h - 9] = h === 9 ? 'A + B' : 'B';
    }
    return trendFrame({ id, k, first: 'A', slots }, angle);
  }
  return trendFrame({ id, k, lengths: [25, 18, 22], marks: [0, n, 0] }, angle);
}
export function trendView(id, n, v, t, lesson, p = 1, reveal = true) {
  const [code, result] = {
    auditAI: [
      [t('Labelled examples', 'වර්ග කළ උදාහරණ'), t('Learn patterns', 'රටා ඉගෙනීම')],
      ['(100 − 5) ÷ 100 × 100', '95%'],
      [
        t('5 need help · 0 alerts', 'උදව් අවශ්‍ය 5 · ඇඟවීම් 0'),
        t('0 found · 5 missed', 'හඳුනාගත් 0 · මඟ හැරුණු 5'),
      ],
      [t('10 alerts', 'ඇඟවීම් 10'), t('5 found + 5 false alerts', 'හඳුනාගත් 5 + වැරදි ඇඟවීම් 5')],
    ],
    hallAgents: [
      ['A → 09:00   B → 09:00', t('Check availability', 'හිස් වේලා බලන්න')],
      ['A → B', '09:00 · A'],
      ['09:00 + 1 h', '10:00 · B'],
      [t('Shared calendar', 'පොදු කාලසටහන'), '09:00 A · 10:00 B'],
    ],
    antPaths: [
      ['min(25, 18, 22)', 'B · 18 m'],
      ['25 − 18', '7 m'],
      [t('3 rounds', 'වට 3'), 'A 0 · B 3 · C 0'],
      [t('Swarm search', 'සාමූහික සෙවුම'), t('Classical simulation', 'සාම්ප්‍රදායික අනුකරණය')],
    ],
  }[id][n];
  return {
    title: lesson.steps[n].label,
    content:
      '<div class="pyTrace"><code>' +
      code +
      '</code><output>→ ' +
      (reveal ? result : t('Predict the result', 'ප්‍රතිඵලය අනුමාන කරන්න')) +
      '</output></div>',
  };
}
