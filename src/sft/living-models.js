import { bench, labelledBench } from '../bst/bench.js';
import { readings, nursery } from './living.js';
const { sin, cos, PI, atan2, hypot } = Math;
const green = '229462',
  lime = '96c841',
  blue = '2086c9',
  aqua = '53cbdc',
  ink = '1b394f',
  gold = 'ffb62e',
  paper = 'fffbef',
  rust = 'b55b34',
  violet = '8753c6';
function line(b, [x, y, z], [X, Y, Z], w, col) {
  const dx = X - x,
    dy = Y - y,
    dz = Z - z,
    d = hypot(dx, dy, dz);
  if (d > 0.001)
    b.box(
      (x + X) / 2,
      (y + Y) / 2,
      (z + Z) / 2,
      d,
      w,
      w,
      col,
      -1,
      atan2(dy, hypot(dx, dz)),
      -atan2(dz, dx),
    );
}
function oval(b, x, y, z, w, h, d, c, r = 0, tilt = 0) {
  b.box(x, y, z, w, h, d, c, 1, tilt, r);
}
function cells(b, n, v, p) {
  const { box, tube, tag } = b;
  for (const s of [-1, 1]) {
    const x = s * 1.46;
    box(x, 0.1, 0, 2.7, 0.09, 2.97, ink);
    box(x, 0.164, 0, 2.6, 0.05, 2.87, 'bfe3ed');
    if (n < 2) tag(x, 1.36, 0, s === 1 ? 'B' : 'A');
    if (n < 2 && v === (s + 1) / 2) box(x, 0.2, 1.35, 2.47, 0.04, 0.08, gold);
  }
  const x = -1.46;
  box(x, 0.31, 0, 2.24, 0.24, 2.35, green);
  box(x, 0.37, 0, 2.05, 0.16, 2.16, lime);
  box(x, 0.407, 0, 1.94, 0.1, 2.05, 'f5edb0');
  oval(b, x + 0.12, 0.492, 0, 1.15, 0.1, 1.25, n === 3 ? '27ace2' : '85daeb');
  tube(1.46, 0.31, 0, 2.35, 0.23, 'ce6e5d');
  tube(1.46, 0.407, 0, 2.21, 0.08, 'ffc6af');
  for (const X of [x - 0.68, 1.5]) {
    tube(X, 0.55, 0, 0.49, 0.2, violet, 0.82);
    tube(X, 0.668, 0, 0.22, 0.07, '583392', 0.77);
  }
  for (let i = 0; i < 6; i++) {
    const a = (i * PI) / 3 + PI / 6;
    oval(
      b,
      x + 0.89 * cos(a),
      0.525 + (n === 2 && i < v ? 0.08 * p : 0),
      0.85 * sin(a),
      0.36,
      0.13,
      0.24,
      '187b42',
      PI / 2 - a,
    );
    oval(b, 1.46 + 0.76 * cos(a), 0.49, 0.74 * sin(a), 0.32, 0.09, 0.16, 'eb865f', a);
  }
}
const slots = [0, 3, 1, 2];
function sources(b, n, v, p) {
  for (let i = 0; i < 4; i++) {
    const x = i % 2 ? 1.42 : -1.42,
      z = i < 2 ? -0.77 : 0.77;
    b.box(x, 0.17, z, 2.72, 0.26, 1.43, i < 2 ? 'f9d774' : '8bc5e4');
    b.box(x, 0.31, z, 2.56, 0.06, 1.3, i % 2 ? 'd4efbf' : 'eff9fc');
    const k = slots.indexOf(i),
      placed = k < n || (k === n && v === i);
    if (placed) {
      const y = 0.44 + (k === n ? 0.94 * (1 - p) : 0);
      b.box(x, y, z, 1.27, 0.18, 0.89, [green, blue, violet, rust][k]);
      b.box(x, y + 0.1, z, 0.96, 0.04, 0.62, paper);
    }
    b.tag(x, 0.72, z, i + 1 + (placed ? ' · ' + 'ABCD'[k] : ''));
  }
}
function products(b, n, v, p) {
  const x = (i) => -1.86 + 1.86 * i,
    y = (a) => 0.37 + (a - 4) * 0.88;
  b.box(0, 1.72, -0.38, 5.6, 3.17, 0.16, ink);
  for (let i = 0; i <= 6; i++) {
    const h = y(4 + i * 0.5);
    b.box(0, h, -0.28, 5.12, 0.022, 0.04, i % 2 ? '46657c' : 'a0bfce');
    if (!(i % 2)) b.tag(-2.52, h, -0.22, String(4 + i * 0.5));
  }
  for (let i = 0; i < 3; i++) {
    const value = i === n ? v : readings[i];
    b.box(x(i), 0.14, -0.37, 0.46, 0.2, 0.72, '91a9ba');
    b.tag(x(i), 0.18, 0.62, String(i + 1));
    if (i > n) continue;
    const h = y(value);
    if (i > 0) line(b, [x(i - 1), y(readings[i - 1]), -0.16], [x(i), h, -0.16], 0.065, aqua);
    b.box(x(i), h, -0.09, 0.26, 0.11, 0.26, n === i ? gold : '68e3b8', 1, PI / 2, PI / 2);
  }
}
function stems(b, n, v, p) {
  if (n < 2) {
    oval(b, -1.4, 0.2, 0, 0.89, 0.25, 3, green);
    oval(b, 1.3, 0.2, 0, 2.25, 0.25, 3, '46a44c');
    for (let j = -2; j <= 2; j++) {
      const len = 1.39 * Math.sqrt(1 - (j * 0.38) ** 2);
      b.box(-1.4 + j * 0.17, 0.35, 0, 0.045, 0.045, len * 2, 'dcf38e');
    }
    b.box(1.3, 0.35, 0, 0.05, 0.056, 2.92, paper);
    for (const s of [-1, 1])
      for (let j = -1; j <= 1; j++) {
        const z = j * 0.68;
        line(b, [1.3, 0.35, z + 0.31], [1.3 + s * 0.86, 0.35, z - 0.29], 0.044, paper);
        line(b, [1.3 + s * 0.43, 0.35, z], [1.3 + s * 0.49, 0.35, z - 0.38], 0.036, paper);
      }
  }
  if (n === 0) {
    for (const s of [-1, 1]) b.tag(s * 1.37, 1.13, 0, s < 0 ? 'A' : 'B');
    return;
  }
  if (n < 3) {
    for (const s of [-1, 1]) {
      const x = s * 1.4;
      b.tube(x, 0.68, 0, 2.28, 0.59, green);
      b.tube(x, 0.98, 0, 2.08, 0.06, 'e5edb6');
      for (let i = 0; i < 8; i++) {
        const a = (i * PI) / 4,
          r = s === 1 ? 0.77 : [0.24, 0.83, 0.55, 0.82, 0.5, 0.82, 0.52, 0.76][i];
        b.tube(
          x + r * cos(a),
          1.06 + (n === 2 && s === 1 && i < v ? 0.07 : 0),
          r * sin(a),
          0.24,
          0.12,
          gold,
        );
      }
      if (n === 1) b.tag(x, 1.96, 0, s < 0 ? 'A' : 'B');
    }
    return;
  }
  b.tube(0, 0.85, 0, 2.98, 1.6, '733e29');
  b.tube(0, 1.66, 0, 2.77, 0.06, 'f5cc8e');
  b.tube(0, 1.7, 0, 1.68, 0.04, 'a65432');
  for (let i = 0; i < 8; i++) {
    const a = (i * PI) / 4,
      X = 1.13 * cos(a),
      Z = 1.13 * sin(a);
    b.tube(X, 1.704, Z, 0.15, 0.04, blue);
    b.tube(X, 1.75 + 1.04 * p, Z, 0.125, 0.27, aqua, 0.35);
  }
}
function runoff(b, n, v, p) {
  for (const s of [-1, 1]) {
    const x = s * 1.36,
      water = s > 0 && n === 1 ? v : 200;
    // Each ramp falls toward the cup at the front.
    const ramp = (y, w, h, d, c) => b.box(x, y, -0.39, w, h, d, c, -1, -0.23, -PI / 2);
    for (const dx of [-0.8, 0.8])
      for (const z of [-1.27, 0.42]) {
        const height = 0.76 - (z + 0.39) * 0.23;
        b.box(x + dx, height / 2, z, 0.1, height, 0.1, '91a9ba');
      }
    ramp(0.89, 2.27, 0.27, 1.99, ink);
    ramp(1.05, 2.24, 0.15, 1.83, '8c4f35');
    for (const side of [-1, 1])
      b.box(x + side * 0.96, 1.09, -0.39, 2.31, 0.24, 0.09, '91a9ba', -1, -0.23, -PI / 2);
    if (s === 1)
      for (let i = 0; i < 20; i++) {
        const z = -1.22 + 0.43 * Math.floor(i / 4);
        oval(
          b,
          x - 0.63 + (i % 4) * 0.42,
          1.19 - (z + 0.39) * 0.23,
          z,
          0.46,
          0.07,
          0.25,
          [lime, 'd4933a', green][i % 3],
          i * 2,
        );
      }
    if (n === 0) b.tag(x, 1.99, 0, s < 0 ? 'A' : 'B');
    if (n === 1) {
      b.tube(x, 1.58 + water / 600, -0.5, 0.86, water / 300, blue);
      b.tube(x, 2.18, -0.5, 0.94, 1.2, 'a7e6fa', 1, 0.22);
    }
    b.tube(x, 0.46, 1.18, 0.86, 0.82, 'b1e8fa', 1, 0.25);
    b.tube(x, 0.06, 1.18, 0.9, 0.04, ink);
    if (n >= 2) {
      const h = 0.58 * p + 0.04;
      b.tube(x, 0.09 + h / 2, 1.18, 0.78, h, s < 0 ? '9d542c' : '94cfe1');
      if (p < 1) {
        for (let j = 0; j < 21; j++) {
          const z = -1.16 + 0.51 * (j % 4);
          b.tube(
            x - 0.7 + 0.35 * (j % 5),
            1.2 - (z + 0.39) * 0.23 + 1.7 * ((j * 0.37 + 1 - p) % 1),
            z,
            0.053,
            0.21,
            blue,
          );
        }
        line(b, [x, 0.86, 0.67], [x, 0.34, 1.15], 0.12, s < 0 ? rust : aqua);
      }
    }
  }
}
function sprout(b, x, y, z, k) {
  b.tube(x, y + 0.62 * k, z, 0.14 * k, 1.24 * k, green, 0.8);
  for (const s of [-1, 1])
    for (let j = 0; j < 2; j++) {
      oval(
        b,
        x + s * k * (0.45 - 0.19 * j),
        y + k * (0.84 + 0.41 * j),
        z,
        0.99 * k,
        0.1 * k,
        0.48 * k,
        j ? lime : green,
        0,
        s * (0.38 + 0.55 * j),
      );
    }
}
function plantlets(b, n, v, p) {
  if (n === 0) {
    for (const s of [-1, 1]) {
      const x = s * 1.45;
      b.tube(x, 0.15, 0, 2, 0.22, '448798');
      b.tube(x, 0.28, 0, 1.86, 0.05, 'c7f4ed');
      sprout(b, x, 1.13, 0, 1);
      if (s === 1)
        for (let i = -2; i <= 2; i++) {
          const end = [x + i * 0.29, 0.35, 0.23 * (i % 2)];
          line(b, [x, 1.13, 0], end, 0.06, 'd6aa73');
          line(
            b,
            [x + i * 0.145, 0.74, 0.115 * (i % 2)],
            [x + i * 0.14 + 0.16, 0.49, -0.29],
            0.04,
            'd6aa73',
          );
        }
      b.tag(x, 2.96, 0, s < 0 ? 'A' : 'B');
    }
    return;
  }
  b.box(0, 0.13, 0, 5.78, 0.17, 3.14, ink);
  for (let i = 0; i < nursery.total; i++) {
    const x = -2.52 + (i % 10) * 0.56,
      z = -1.33 + Math.floor(i / 10) * 0.38;
    b.box(x, 0.27, z, 0.5, 0.12, 0.32, n === 1 ? 'b7d7de' : i < nursery.survived ? green : gold);
    if (n > 1 && i < nursery.survived)
      b.box(x, 0.34 + 0.12 * p, z, 0.23, 0.055, 0.16, lime, -1, 0.25);
  }
  if (n === 4 && v > 0) b.box(-2.8 + (2.8 * v) / 100, 0.63, 1.52, (5.6 * v) / 100, 0.09, 0.1, aqua);
}
function bee(b, x, y, z, k, p) {
  const block = (X, Y, Z, w, h, d, c, r = 0) =>
    oval(b, x + X * k, y + Y * k, z + Z * k, w * k, h * k, d * k, c, 0, r);
  const limb = (a, c) =>
    line(
      b,
      a.map((u, i) => [x, y, z][i] + u * k),
      c.map((u, i) => [x, y, z][i] + u * k),
      0.055 * k,
      ink,
    );
  for (let i = 0; i < 6; i++) {
    const d = 0.76 - 0.044 * (i - 3) ** 2;
    oval(
      b,
      x + (-0.91 + i * 0.162) * k,
      y,
      z,
      d * k,
      0.17 * k,
      d * k,
      i % 2 ? gold : ink,
      0,
      PI / 2,
    );
  }
  block(0.32, 0, 0, 0.64, 0.69, 0.71, 'b57324');
  block(0.84, 0.06, 0, 0.55, 0.59, 0.58, ink);
  for (const s of [-1, 1]) {
    block(0.99, 0.16, s * 0.24, 0.16, 0.19, 0.1, '75cde1');
    limb([0.92, 0.26, s * 0.14], [1.25, 0.65, s * 0.29]);
    for (let i = -1; i <= 1; i++) {
      const knee = [0.3 + i * 0.38, -0.27, s * 0.55];
      limb([0.31 + i * 0.13, 0, s * 0.18], knee);
      limb(knee, [0.34 + i * 0.54, -0.78, s * 0.63]);
    }
    oval(
      b,
      x - 0.03 * k,
      y + (0.38 + 0.12 * sin(p * PI * 8)) * k,
      z + s * 0.59 * k,
      1.11 * k,
      0.09 * k,
      0.58 * k,
      'bfecfc',
      s * 0.7,
    );
  }
}
function animals(b, n, v, p) {
  if (n === 4) {
    for (const s of [-1, 1]) {
      const x = s * 1.85;
      b.tube(x, 0.59, 0, 0.095, 1.11, green);
      for (let i = 0; i < 7; i++)
        b.tube(
          x + 0.44 * cos((i * PI * 2) / 7),
          1.16,
          0.44 * sin((i * PI * 2) / 7),
          0.57,
          0.15,
          s === 1 ? 'f77a77' : 'b894f9',
        );
      b.tube(x, 1.24, 0, 0.53, 0.18, gold);
    }
    bee(b, -1.85 + 3.7 * p, 1.93 + 0.85 * sin(PI * p), 0, 0.61, p);
    return;
  }
  if (n === 1) {
    bee(b, 0, 1.32, 0, 1.56, p);
    return;
  }
  bee(b, -1.44, 1.06, 0, 0.96, p);
  b.tube(1.49, 0.12, 0, 2.48, 0.14, '8bd9eb');
  // Rounded body, with a line of iridescent scales down each flank.
  for (let j = -6; j <= 6; j++) {
    const f = Math.sqrt(1 - (j / 6.55) ** 2);
    oval(
      b,
      1.29 + j * 0.146,
      1,
      0,
      f * 1.09,
      0.15,
      f * 0.73,
      j % 2 ? '319bac' : '358ea2',
      0,
      PI / 2,
    );
    if (j > -2 && j < 5)
      for (const side of [-1, 1])
        oval(b, 1.29 + j * 0.146, 1.13, f * 0.355 * side, 0.09, 0.06, 0.08, '9be2d3');
  }
  for (const s of [-1, 1]) {
    oval(b, 2.27, 1 + s * 0.22, 0, 0.68, 0.29, 0.12, blue, 0, s * 0.62);
    b.tube(0.68, 1.17, s * 0.305, 0.15, 0.14, ink);
    oval(b, 1.33, 0.9, s * 0.34, 0.62, 0.11, 0.31, gold, 0, 0.3);
  }
  oval(b, 1.36, 1.54, 0, 0.95, 0.18, 0.12, blue);
  if (n === 0) for (const s of [-1, 1]) b.tag(s * 1.43, 2.13, 0, s < 0 ? 'A' : 'B');
}
const render = { cells, sources, products, stems, runoff, plantlets, animals };
export function livingModel(id, n, v, angle = 0, p = 1) {
  // Limit the upright board to readable angles in either direction.
  const b = bench(id === 'products' ? 0.66 + (sin(angle) * PI) / 4 : angle + 0.42);
  render[id](b, n, v, p);
  if (id === 'products') {
    // Keep the raised edge inside the viewport and align ticks with their grid lines.
    // The interactive pin spacing used by the other benches would shift the axis labels.
    const offset = 0.65 * Math.abs(sin(angle));
    for (const part of b.parts) part[1] -= offset;
    for (const pin of b.pins) pin[1] += offset * 84.87;
    return { parts: b.parts, pins: b.pins };
  }
  return labelledBench(b);
}

// Seven round plinths leave the same gap between neighbouring exhibits and the centre.
export function livingCampus(angle) {
  const b = bench(angle + 0.66, true);
  b.tube(0, -0.34, 0, 7.76, 0.54, '825139');
  b.tube(0, -0.07, 0, 7.85, 0.16, '81b873');
  b.tube(0, 0.035, 0, 6.16, 0.04, 'e2d19e');
  b.tube(0, 0.068, 0, 4.96, 0.034, '81b873');
  const samples = [
    ['cells', 2, 6],
    ['sources', 4, 1],
    ['products', 4, 1],
    ['stems', 3, 1],
    ['runoff', 2, 0],
    ['plantlets', 0, 1],
    ['animals', 4, 0],
  ];
  samples.forEach(([id, n, v], i) => {
    const a = ((i - 1) * PI) / 3;
    const x = i === 0 ? 0 : 2.72 * sin(a),
      z = i === 0 ? 0 : -2.72 * cos(a);
    b.tube(x, 0.14, z, 2.33, 0.19, ink);
    b.tube(x, 0.25, z, 2.26, 0.07, paper);
    const mini = bench(0.18, true);
    render[id](mini, n, v, 0.65);
    const k = id === 'plantlets' ? 0.42 : 0.345;
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + X * k,
        0.29 + (Y - 0.18) * k,
        z + Z * k,
        w * k,
        h * k,
        d * k,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 0.93, z, String(i + 1));
    if (i) {
      const X = 3.28 * sin(a + PI / 6),
        Z = -3.28 * cos(a + PI / 6);
      b.tube(X, 0.28, Z, 0.13, 0.55, '86542e');
      b.tube(X, 0.65, Z, 0.62, 0.92, green, 0.12);
      b.tube(X, 0.95, Z, 0.43, 0.72, lime, 0.03);
    }
  });
  return labelledBench(b);
}
// While a question is open (asking), the value it asks for shows as “?”.
export function livingView(id, n, v, t, lesson, p = 1, asking = false) {
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([name, val]) => '<span>' + name + '<b>' + val + '</b></span>').join(''),
  });
  switch (id) {
    case 'cells':
      return show(
        ['A', t('Leaf', 'පත්‍රය')],
        ['B', t('Animal', 'සත්ත්වයා')],
        [t('Purple', 'දම්'), n < 4 || asking ? '?' : t('Nucleus', 'න්‍යෂ්ටිය')],
      );
    case 'sources':
      return show(
        ['1 · 2', t('Light', 'ආලෝකය')],
        ['3 · 4', t('Chemical', 'රසායනික')],
        ['1 · 3', 'CO₂'],
        ['2 · 4', t('Organic', 'කාබනික')],
      );
    case 'products':
      return show(
        [t('Record', 'වාර්තාව'), readings.join(' → ')],
        [
          n < 3 ? t('Point ', 'ලක්ෂ්‍යය ') + (n + 1) : t('Drop', 'අඩුව'),
          n < 3 ? 'pH ' + v.toFixed(1) : n === 3 ? v.toFixed(1) : '2.0',
        ],
      );
    case 'stems':
      return n < 3
        ? show(
            ['A', asking && n === 0 ? '?' : t('Grass', 'තණ')],
            ['B', asking && n === 0 ? '?' : t('Mango', 'අඹ')],
          )
        : show(
            [t('Pale', 'ලා පාට'), t('Sapwood', 'එළය')],
            [t('Dark', 'තද පාට'), t('Heartwood', 'අරටුව')],
          );
    case 'runoff':
      return show(
        ['A · ' + t('Bare', 'නිරාවරණ'), '200 mL'],
        ['B · ' + t('Covered', 'ආවරණය කළ'), (n === 1 ? v : 200) + ' mL'],
      );
    case 'plantlets':
      return n === 0
        ? show(['A', t('Shoot', 'අංකුරය')], ['B', t('Rooted', 'මුල් සහිත')])
        : show(
            [t('Rows', 'පේළි'), '8 × 10'],
            [t('Green', 'කොළ'), t('Survived', 'පැවතුණු')],
            [t('Amber', 'කහ'), t('Lost', 'අහිමි වූ')],
          );
    case 'animals':
      return n === 4
        ? show([t('From', 'සිට'), 'A → B'], [t('Visitor', 'ආගන්තුකයා'), t('Bee', 'මී මැස්සා')])
        : n === 1
          ? show([t('Insect', 'කෘමියා'), t('Bee', 'මී මැස්සා')], [t('Pairs', 'යුගල'), v])
          : show(['A', t('Bee', 'මී මැස්සා')], ['B', t('Tilapia', 'තිලාපියා')]);
  }
}
