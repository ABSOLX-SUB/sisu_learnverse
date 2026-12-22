import { produceBench, blend } from '../ag/produce-bench.js';
import {
  ink,
  steel,
  soil,
  earth,
  pine,
  teal,
  sky,
  water,
  gold,
  white,
  red,
  sprout,
} from '../ag/field.js';
import {
  foundationsCourse,
  counts,
  seats,
  visitors,
  copies,
  loans,
  sensors,
  threshold,
} from './foundations.js';

const lessons = foundationsCourse((a) => a);
const mint = '58efbc',
  dark = '0c2134',
  shell = 'd4e7eb',
  violet = '7059b9';
const xs = [-1.94, 0, 1.94];
function stage(id, n, v, p) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const value = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  const k = d
    ? Math.max(0, Math.min(1, (value - d.start) / (q.answer - d.start)))
    : v === q.answer
      ? p
      : 0;
  return { n, value, marked: q.marked, at: (i) => (n > i ? 1 : n === i ? k : 0) };
}
// Seven-segment digits stay attached to the physical display as the bench turns.
function number(b, x, y, z, val, color = mint, scale = 1) {
  const digits = String(val);
  const segments = [
    [0, 0.22, 0.21, 0.045],
    [0.11, 0.11, 0.045, 0.21],
    [0.11, -0.11, 0.045, 0.21],
    [0, -0.22, 0.21, 0.045],
    [-0.11, -0.11, 0.045, 0.21],
    [-0.11, 0.11, 0.045, 0.21],
    [0, 0, 0.21, 0.045],
  ];
  [...digits].forEach((digit, j) => {
    const mask = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111][digit];
    segments.forEach(([dx, dy, w, h], i) => {
      if (mask & (1 << i))
        b.box(
          x + (dx + (j - (digits.length - 1) / 2) * 0.37) * scale,
          y + dy * scale,
          z,
          w * scale,
          h * scale,
          0.025,
          color,
        );
    });
  });
}
function screen(b, x, y, z, col = teal) {
  b.box(x, y, z, 1.62, 1.06, 0.17, ink);
  b.box(x, y, z + 0.095, 1.46, 0.89, 0.035, dark);
  b.box(x, y + 0.368, z + 0.12, 1.42, 0.095, 0.025, col);
  b.box(x, y - 0.47, z + 0.09, 0.11, 0.032, 0.03, mint);
  b.box(x, (y + 0.26) / 2, z, 0.21, y - 0.26, 0.16, steel);
  b.box(x, 0.31, z, 0.88, 0.09, 0.5, ink);
}
function keyboard(b, x, z, k) {
  b.box(x, 0.32, z, 1.51, 0.123, 0.66, ink);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 9; j++) {
      const hit = Math.max(0, 1 - Math.abs(9 * i + j - 35 * k));
      b.box(
        x + (j - 4) * 0.157,
        0.416 - hit * 0.039,
        z + (i - 1.5) * 0.15,
        0.133,
        0.072,
        0.122,
        blend(i === 3 ? steel : shell, gold, hit),
      );
    }
}
function printer(b, x, k) {
  b.box(x, 0.64, -0.04, 1.47, 0.73, 1.11, shell);
  b.box(x, 0.98, -0.04, 1.52, 0.18, 1.16, ink);
  b.box(x, 1.24, -0.47, 1.04, 0.67, 0.045, white);
  b.box(x, 0.79, 0.526, 1.17, 0.16, 0.04, dark);
  b.box(x + 0.59, 1.08, 0.3, 0.14, 0.04, 0.11, mint);
  if (k > 0) {
    b.box(x, 0.77, 0.55 + 0.36 * k, 1.02, 0.035, 0.72 * k, white);
    b.box(x, 0.8, 0.55 + 0.57 * k, 0.83, 0.025, 0.106 * k, teal);
    b.box(x - 0.095, 0.8, 0.55 + 0.27 * k, 0.64, 0.02, 0.066 * k, ink);
  }
}
function gateCounts(b, { n, value, at }) {
  if (!n) {
    xs.forEach((x, i) => {
      const k = i === 0 ? at(0) : 0;
      for (const side of [-1, 1]) {
        b.box(x + side * 0.61, 0.97, 0, 0.15, 1.4, 0.29, steel);
        b.box(x + side * 0.61, 0.44, 0, 0.29, 0.34, 0.5, ink);
        b.box(x + side * 0.61, 1.01, 0.17, 0.13, 0.69, 0.05, blend(sky, mint, k));
      }
      b.box(x, 1.86, 0, 1.49, 0.74, 0.36, ink);
      number(b, x, 1.86, 0.2, counts[i], blend(white, mint, k));
      b.box(x, 0.29, 0, 1.03, 0.04, 1.92, blend(water, teal, k));
      b.box(x - 0.49, 0.93, 0.34, 0.24, 0.27, 0.21, ink);
      b.box(
        x - 0.49 + 0.49 * Math.cos(k * 1.31),
        0.93 + 0.49 * Math.sin(k * 1.31),
        0.34,
        1.04,
        0.108,
        0.108,
        blend(gold, mint, k),
        -1,
        k * 1.31,
      );
    });
    return;
  }
  const filled = n === 1 ? value : n === 2 ? seats - value : visitors;
  for (let i = 0; i < seats; i++) {
    const x = ((i % 10) - 4.5) * 0.537,
      z = Math.floor(i / 10) * 0.71 - 0.7,
      h = 0.56 - 0.055 * Math.floor(i / 10);
    const c = i < filled ? teal : gold;
    b.box(x, (h + 0.26) / 2, z, 0.29, h - 0.26, 0.26, ink);
    b.box(x, h, z, 0.45, 0.105, 0.45, c);
    b.box(x, h + 0.21, z - 0.2, 0.45, 0.415, 0.08, c);
  }
  b.box(0, 1.64, -1.18, 2.34, 0.78, 0.21, ink);
  number(b, -0.54, 1.64, -1.05, filled, mint);
  number(b, 0.54, 1.64, -1.05, seats - filled, gold);
  b.box(0, 1.64, -1.05, 0.036, 0.58, 0.029, steel);
  if (n === 3) b.box(-1 + 2 * at(3), 2.06, -1.18, 0.36, 0.065, 0.22, mint);
}
function noticeLink(b, { at }) {
  for (const side of [-1, 1]) {
    const x = side * 1.94,
      k = side < 0 ? at(0) : at(2);
    screen(b, x, 1.2, -0.27, blend(water, teal, k));
    number(b, x, 1.14, -0.13, k === 1 ? 4 : 2, k === 1 ? mint : white, 1.18);
    b.box(x - 0.69 + 0.69 * k, 0.87, -0.13, Math.max(0.01, 1.38 * k), 0.04, 0.04, gold);
    b.box(side * 1.21, 0.306, -0.24, 1.46, 0.08, 0.095, teal);
  }
  keyboard(b, -1.94, 0.27, at(0));
  b.box(0, 0.54, -0.24, 1.48, 0.51, 0.89, ink);
  b.box(0, 0.81, -0.24, 1.51, 0.08, 0.92, steel);
  for (let i = 0; i < 6; i++) {
    b.box((i - 2.5) * 0.214, 0.54, 0.215, 0.15, 0.16, 0.037, dark);
    b.box((i - 2.5) * 0.214, 0.695, 0.215, 0.094, 0.052, 0.04, at(1) > i / 7 ? mint : gold);
  }
  b.box((at(1) - 0.5) * 3.7, 0.94, -0.25, 0.27, 0.2, 0.21, gold);
}
function availableCopies({ n, value }) {
  return n === 1 ? value : n === 2 ? copies - loans : copies;
}
function libraryFlow(b, s) {
  const { at } = s;
  const left = availableCopies(s);
  b.box(-1.94, 0.4, 0, 1.32, 0.25, 1.12, violet);
  b.box(-1.94, 0.544, 0, 1.22, 0.043, 1.04, white);
  for (let i = 0; i < 12; i++)
    b.box(-2.39 + i * 0.081, 0.58, 0, i % 3 ? 0.038 : 0.067, 0.021, 0.58, dark);
  b.box(-1.94, 1, -0.86, 0.22, 1.45, 0.22, steel);
  b.box(-1.94, 1.69, -0.39, 0.88, 0.37, 1.26, ink);
  b.box(-1.94, 1.48, 0.06, 0.74, 0.067, 0.24, red);
  b.box(-1.94, 0.61, -0.29 + 0.58 * at(0), 1.08, 0.03, 0.044, 'ff5142');
  b.box(0, 0.88, -0.72, 1.44, 1.2, 0.58, ink);
  b.box(0, 1.24, -0.42, 1.12, 0.085, 0.05, mint);
  b.box(0, 0.37, 0.23, 1.66, 0.18, 0.94, earth);
  for (let i = 0; i < copies; i++) {
    const x = (i - 2.5) * 0.25,
      c = i < left ? [teal, water, violet, gold, red, pine][i] : steel;
    if (i >= left) {
      b.box(x, 0.47, 0.23, 0.206, 0.03, 0.72, steel);
      continue;
    }
    b.box(x, 0.942, 0.23, 0.21, 0.94, 0.74, c);
    b.box(x, 1.413, 0.23, 0.158, 0.031, 0.68, white);
    b.box(x, 1.16, 0.61, 0.15, 0.082, 0.02, white);
  }
  screen(b, 1.94, 1.17, 0, blend(steel, teal, at(2)));
  number(b, 1.94, 1.12, 0.14, left, blend(white, mint, at(2)));
}
function deskParts(b, { at }) {
  screen(b, -1.94, 1.13, -0.07);
  keyboard(b, 0, 0.12, at(0));
  printer(b, 1.94, at(2));
  for (let i = 0; i < 3; i++) {
    const y = 1.28 - i * 0.21;
    b.box(-2.45, y, 0.077, 0.124, 0.122, 0.02, blend(steel, mint, at(1)));
    const w = 0.19 + at(1) * (0.8 - 0.15 * i);
    b.box(-2.29 + w / 2, y, 0.077, w, 0.08, 0.027, shell);
  }
  b.box(0, 0.35, -0.71, 1.19, 0.16, 0.58, water);
  b.box(0.32, 0.44, -0.71, 0.34, 0.027, 0.27, gold);
}
function scores({ n, value }) {
  return [16, n === 0 ? 24 : n === 1 ? value : 14, 12];
}
function scoreAudit(b, s) {
  const { n, value, at } = s;
  const height = (v) => 0.335 + 0.065 * v;
  const entries = scores(s);
  xs.forEach((x, i) => {
    const v = entries[i],
      h = v * 0.065;
    b.box(x, 0.3, 0, 1.36, 0.086, 1.08, ink);
    if (h)
      b.box(
        x,
        0.335 + h / 2,
        0,
        1.03,
        h,
        0.78,
        i === 1 ? blend(water, v > 20 ? red : v === 14 ? teal : gold, at(0)) : water,
      );
    if (h > 0.46) number(b, x, height(v) - 0.26, 0.412, v, white, 0.81);
  });
  const mark = n === 2 ? value : 20;
  b.box(0, height(mark), 0.575, 5.42, 0.047, 0.055, gold);
  for (const x of [-2.7, 2.7]) b.box(x, 1.13, 0.575, 0.045, 1.72, 0.045, steel);
}
function gardenLink(b, { n, value, at }) {
  xs.forEach((x, i) => {
    b.box(x, 0.44, 0, 1.64, 0.36, 1.91, earth);
    b.box(x, 0.62, 0, 1.51, 0.1, 1.77, soil);
    for (const z of [-0.89, 0.89]) b.box(x, 0.64, z, 1.72, 0.14, 0.135, 'ebae68');
    for (const a of [-0.51, 0.03, 0.55])
      for (const z of [0.58, 0.04]) sprout(b, x + a, 0.67, z, 0.39 + (i + 1) * 0.096);
    b.tube(x, 1.05, -0.48, 0.092, 0.81, steel);
    b.box(x, 1.72, -0.48, 1.01, 0.68, 0.25, ink);
    number(b, x, 1.72, -0.34, sensors[i], sky, 0.89);
    b.tube(x, 2.126, -0.48, 0.17, 0.14, i === 0 ? blend(steel, gold, at(0)) : mint);
    if (i === 0) {
      const k = n === 1 ? value / 30 : at(2);
      b.box(x - 0.63, 0.93 + k * 0.49, -0.36, 0.18, 0.088, 0.32, n === 1 ? gold : mint);
      b.box(x - 0.63, 1.19, -0.44, 0.08, 0.78, 0.1, steel);
    }
  });
}
function fairAccess(b, { at }) {
  const k = at(0),
    j = at(1),
    r = at(2);
  b.box(-1.94, 0.41, -0.22, 1.78, 0.28, 1.26, earth);
  screen(b, -1.94, 1.29, -0.22, blend(teal, violet, r));
  for (let i = 0; i < 3; i++) {
    const y = 1.43 - 0.236 * i;
    b.box(-2.44, y, -0.08, 0.187, 0.126, 0.02, i ? blend(red, dark, k) : gold);
    b.box(-1.86, y, -0.08, 0.81, 0.083, 0.025, i ? blend(sky, dark, k) : mint);
  }
  printer(b, 0, j);
  b.box(1.94, 1.29, -0.56, 1.68, 1.49, 0.16, earth);
  b.box(1.94, 1.29, -0.46, 1.53, 1.34, 0.04, pine);
  for (const x of [1.36, 2.52]) b.box(x, 0.49, -0.56, 0.122, 0.46, 0.13, soil);
  if (j) {
    const x = 1.94 * j,
      y = 0.85 + 0.44 * j,
      z = 1.1 - 1.52 * j;
    b.box(x, y, z, 1.08, 0.82, 0.035, white);
    b.box(x, y + 0.19, z + 0.03, 0.79, 0.103, 0.028, teal);
    b.box(x, y - 0.06, z + 0.03, 0.65, 0.07, 0.028, ink);
    b.box(x, y + 0.36, z + 0.045, 0.08, 0.08, 0.052, red);
  }
  for (let i = 0; i < 3; i++)
    b.box(
      -1.94,
      0.37 + 0.138 * i,
      0.95,
      1.21,
      0.131,
      0.64,
      blend(steel, [water, teal, gold][i], r),
    );
}
const scenes = {
  gateCounts,
  noticeLink,
  libraryFlow,
  deskParts,
  scoreAudit,
  gardenLink,
  fairAccess,
};
function readings(id, s, t) {
  const { n, value, at } = s;
  const abc = (values) => values.map((v, i) => ['ABC'[i], String(v)]);
  switch (id) {
    case 'gateCounts': {
      if (!n) return abc(counts);
      const taken = n === 1 ? value : n === 2 ? seats - value : visitors;
      return [
        [t('Occupied', 'පිරුණු ආසන'), String(taken)],
        [t('Capacity', 'මුළු ආසන'), String(seats)],
        [t('Free', 'හිස් ආසන'), String(seats - taken)],
      ];
    }
    case 'noticeLink':
      return [
        [t('Office', 'කාර්යාලය'), at(0) === 1 ? '4' : '2'],
        [t('Transfer', 'යැවීම'), Math.round(at(1) * 100) + '%'],
        [t('Lobby', 'පිවිසුම'), at(2) === 1 ? '4' : '2'],
      ];
    case 'libraryFlow':
      return [
        [t('Start', 'මුලදී'), String(copies)],
        [t('Loans', 'නිකුත් කළ'), String(n ? loans : 0)],
        [t('Shelf', 'රාක්කය'), String(availableCopies(s))],
      ];
    case 'deskParts':
      return abc([t('Screen', 'තිරය'), t('Keyboard', 'යතුරු පුවරුව'), t('Printer', 'මුද්‍රකය')]);
    case 'scoreAudit':
      return abc(scores(s));
    case 'gardenLink':
      return abc(sensors.map((v) => v + '%'));
    case 'fairAccess':
      return [
        [t('Display', 'තිරය'), at(0) === 1 ? t('Team', 'කණ්ඩායම') : t('Draft', 'කෙටුම්පත')],
        [t('Paper', 'කඩදාසි'), at(1) === 1 ? '1' : '0'],
        [t('Reuse', 'යළි භාවිතය'), at(2) === 1 ? '✓' : '–'],
      ];
  }
}
export function foundationsModel(id, n, v, angle = 0, p = 1) {
  const s = stage(id, n, v, p);
  return produceBench(
    angle,
    0.79,
    (b, tag) => {
      scenes[id](b, s);
      if (s.marked) xs.forEach((x, i) => tag(x, 0.56, 1.12, 'ABC'[i]));
    },
    (t) => readings(id, s, t),
  );
}
export function foundationsView(id, n, v, t, course, p = 1) {
  const s = stage(id, n, v, p);
  const notes = {
    gateCounts: [t('Gate counts', 'දොරටු ගණන්'), counts.join(' + '), t('Seats', 'ආසන'), seats],
    noticeLink: [t('Old room', 'පෙර කාමරය'), 2, t('New room', 'නව කාමරය'), 4],
    libraryFlow: [
      t('Reader', 'කියවනය'),
      'A',
      t('Computer', 'පරිගණකය'),
      'B',
      t('Display', 'තිරය'),
      'C',
    ],
    deskParts: [t('Task', 'කාර්යය'), t('Registration', 'ලියාපදිංචිය')],
    scoreAudit: [
      t('Range', 'පරාසය'),
      '0–20',
      ...(n === 2
        ? [t('Mean line', 'මධ්‍යන්‍ය රේඛාව'), s.value]
        : n === 1
          ? [t('Original B', 'මුල් B'), 14]
          : []),
    ],
    gardenLink: [
      t('Alert', 'සංඥාව'),
      '&lt; ' + threshold + '%',
      ...(n === 1 ? [t('Gap', 'වෙනස'), s.value] : []),
    ],
    fairAccess: [t('Audience', 'ප්‍රේක්ෂකයන්'), t('Families', 'පවුල්')],
  }[id];
  let content = '';
  for (let i = 0; i < notes.length; i += 2)
    content += '<span>' + notes[i] + ' <b>' + notes[i + 1] + '</b></span>';
  return { title: course.steps[n].label, content };
}
