import { produceBench } from '../ag/produce-bench.js';
import { ink, teal, sky, steel, gold, white, red } from '../ag/field.js';
import { mint, dark, shell, number, violet } from './bench.js';

export function quotes(qty) {
  const a = 90 * qty + 900,
    b = 95 * qty + 100;
  return { a, b, best: a === b ? 'TIE' : a < b ? 'A' : 'B', saving: Math.abs(a - b) };
}
export function rates(views, clicks, sales) {
  const percent = (part, base) => (base ? Number(((100 * part) / base).toFixed(2)) + '%' : '—');
  return [percent(clicks, views), percent(sales, clicks), percent(sales, views)];
}
export const roles = ['B2B', 'B2C', 'C2C', 'C2B'];
export function businessState(id, n, v, p = 1, reveal = true) {
  const k = Math.min(1, Math.max(0, p));
  if (id === 'shopSupply')
    return {
      id,
      n,
      k,
      reveal,
      qty: 100,
      stock: n === 3 ? Math.round(20 + (v - 20) * k) : 20,
      cost: n === 1 ? Math.round(9000 + (v - 9000) * k) : null,
    };
  if (id === 'shopTrade') return { id, n, k, reveal, code: roles[n] };
  return {
    id,
    n,
    k,
    reveal,
    views: 2000,
    clicks: n === 3 ? Math.round(100 + 50 * k) : 100,
    sales: n === 3 ? Math.round(8 + k) : 8,
  };
}
const coral = 'ec603f',
  paper = 'fff4dd',
  kraft = 'c27734',
  sea = '087c7a';
function parcel(b, x, y, z, w = 0.46) {
  b.box(x, y, z, w, 0.73 * w, 0.81 * w, kraft);
  b.box(x, y + 0.37 * w, z, 0.21 * w, 0.014, 0.82 * w, gold);
  b.box(x, y, z + 0.411 * w, 0.21 * w, 0.746 * w, 0.015, gold);
  b.box(x + w * 0.25, y, z + 0.42 * w, w * 0.185, w * 0.138, 0.016, paper);
}
function shop(b, x, colour) {
  const z = -0.62;
  b.box(x, 0.952, z, 1.72, 1.34, 1.12, paper);
  b.box(x, 0.335, z, 1.846, 0.122, 1.19, ink);
  b.box(x, 1.681, z, 1.864, 0.16, 1.269, colour);
  b.box(x, 1.783, z, 1.614, 0.055, 1.027, paper);
  b.box(x - 0.473, 0.816, -0.034, 0.478, 0.914, 0.074, ink);
  b.box(x - 0.473, 0.962, 0.009, 0.346, 0.496, 0.032, sky);
  b.box(x - 0.312, 0.68, 0.032, 0.054, 0.062, 0.035, gold);
  b.box(x + 0.297, 0.852, -0.034, 0.84, 0.658, 0.087, ink);
  b.box(x + 0.297, 0.866, 0.019, 0.737, 0.557, 0.026, sky);
  for (let j = 0; j < 2; j++) {
    for (let i = 0; i < 6; i++) {
      const h = 0.157 + 0.047 * ((i + j) % 3);
      b.box(
        x - 0.007 + i * 0.12,
        0.619 + j * 0.261 + h / 2,
        0.061,
        0.089,
        h,
        0.067,
        [red, white, violet, teal, gold, ink][(i + j) % 6],
      );
    }
    b.box(x + 0.298, 0.61 + j * 0.261, 0.079, 0.802, 0.036, 0.082, paper);
  }
  for (let i = 0; i < 9; i++) {
    const c = i % 2 ? paper : colour;
    b.box(x + (i - 4) * 0.201, 1.417, 0.074, 0.202, 0.134, 0.538, c);
    b.box(x + (i - 4) * 0.201, 1.301, 0.3, 0.202, 0.157, 0.103, c);
  }
  // An open book mounted above the awning.
  b.box(x, 1.906, -0.154, 0.852, 0.477, 0.1, ink);
  for (const side of [-1, 1]) {
    b.box(x + side * 0.155, 1.92, -0.082, 0.276, 0.283, 0.062, paper);
    for (let j = 0; j < 3; j++)
      b.box(x + side * 0.155, 1.99 - 0.076 * j, -0.041, 0.187, 0.023, 0.035, colour);
  }
}
function warehouse(b) {
  b.box(-1.9, 0.948, -0.661, 1.77, 1.33, 1.04, shell);
  b.box(-1.9, 1.669, -0.661, 1.934, 0.157, 1.197, sea);
  b.box(-1.9, 0.85, -0.127, 1.46, 1.069, 0.032, ink);
  for (let i = 0; i < 4; i++) b.box(-1.9, 1.38 - 0.101 * i, -0.067, 1.474, 0.082, 0.09, steel);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 2; j++) parcel(b, -2.356 + i * 0.458, 0.453 + j * 0.338, 0.088, 0.435);
  for (let i = 0; i < 2; i++) {
    b.box(-2.35 + i * 0.907, 1.848, -0.698, 0.563, 0.236, 0.55, steel);
    b.tube(-2.35 + i * 0.907, 1.985, -0.698, 0.403, 0.073, ink);
  }
}
function van(b, x, c) {
  b.box(x, 0.554, 0.886, 1.173, 0.143, 0.552, ink);
  b.box(x - 0.202, 0.825, 0.886, 0.746, 0.478, 0.592, c);
  b.box(x + 0.381, 0.73, 0.886, 0.376, 0.373, 0.532, gold);
  b.box(x + 0.405, 0.798, 0.886, 0.345, 0.174, 0.553, ink);
  b.box(x + 0.374, 0.923, 0.886, 0.409, 0.071, 0.558, gold);
  for (const s of [-1, 1]) {
    b.box(x - 0.22, 0.81, 0.886 + s * 0.307, 0.439, 0.092, 0.021, white);
    for (const dx of [-0.37, 0.349]) {
      b.box(x + dx, 0.457, 0.886 + 0.294 * s, 0.258, 0.264, 0.116, dark);
      b.box(x + dx, 0.457, 0.886 + 0.357 * s, 0.127, 0.131, 0.029, shell);
    }
    b.box(x + 0.576, 0.61, 0.886 + s * 0.174, 0.029, 0.066, 0.073, white);
  }
}
function supply(b, s) {
  warehouse(b);
  shop(b, 1.946, coral);
  b.box(0, 0.296, 0.886, 6.106, 0.049, 0.969, '465762');
  for (let i = -6; i <= 6; i++) b.box(i * 0.45, 0.327, 0.891, 0.21, 0.014, 0.05, white);
  const travel = s.n === 3 ? s.k : s.n === 2 ? 0.18 * s.k : 0;
  van(b, -2.02 + 4.04 * travel, s.vendor === 'A' ? violet : teal);
  b.box(0.017, 0.85, -0.752, 1.377, 1.149, 0.119, dark);
  b.box(0.017, 1.448, -0.752, 1.39, 0.113, 0.136, gold);
  number(b, 0.017, 1.084, -0.675, s.qty, mint, 0.75);
  const q = quotes(s.qty);
  for (let i = 0; i < 2; i++) {
    const w = (1.113 * (i ? q.b : q.a)) / Math.max(q.a, q.b);
    b.box(-0.547 + w / 2, 0.75 - i * 0.219, -0.671, w, 0.12, 0.055, i ? teal : violet);
  }
  parcel(b, -0.613 + 1.23 * s.k, 0.518, 0.068, 0.544);
}
function person(b, x, colour, side) {
  b.tube(x, 0.361, -0.452, 1.169, 0.153, ink);
  for (const dx of [-0.189, 0.189]) {
    b.box(x + dx, 0.661, -0.451, 0.237, 0.474, 0.282, '344267');
    b.box(x + dx, 0.467, -0.337, 0.288, 0.137, 0.492, paper);
    b.box(x + 2.15 * dx, 1.171, -0.451, 0.179, 0.452, 0.289, colour);
    b.box(x + 2.15 * dx, 0.949, -0.415, 0.159, 0.166, 0.246, 'c67c4d');
  }
  b.box(x, 1.106, -0.451, 0.65, 0.602, 0.391, colour);
  b.box(x, 1.277, -0.223, 0.26, 0.062, 0.034, paper);
  b.box(x, 1.687, -0.451, 0.644, 0.584, 0.569, 'd59464');
  b.box(x, 2.002, -0.456, 0.725, 0.199, 0.655, '3b2525');
  b.box(x - 0.261 * side, 1.851, -0.481, 0.203, 0.242, 0.65, '3b2525');
  for (const dx of [-0.122, 0.122])
    b.box(x + dx + 0.053 * side, 1.69, -0.149, 0.063, 0.084, 0.051, dark);
  b.box(x + 0.047 * side, 1.556, -0.151, 0.129, 0.038, 0.052, '7b3832');
}
function trade(b, s) {
  for (const side of [-1, 1]) {
    const x = side * 2.043,
      c = side === -1 ? teal : coral;
    if (s.code[side === -1 ? 0 : 2] === 'B') shop(b, x, c);
    else person(b, x, c, -side);
  }
  b.box(0, 1.115, -0.689, 0.932, 1.604, 0.18, dark);
  b.box(0, 1.167, -0.581, 0.799, 1.288, 0.056, white);
  b.box(0, 1.668, -0.537, 0.679, 0.137, 0.029, teal);
  b.box(0, 1.262, -0.535, 0.436, 0.425, 0.029, coral);
  b.box(0, 1.266, -0.512, 0.08, 0.431, 0.022, gold);
  b.box(0, 0.771, -0.533, 0.547, 0.112, 0.027, ink);
  b.box(0, 0.404, 0.838, 4.583, 0.207, 0.69, ink);
  for (let i = 0; i < 17; i++) b.box((i - 8) * 0.255, 0.529, 0.838, 0.162, 0.057, 0.635, steel);
  parcel(b, -1.96 + s.k * 3.92, 0.825, 0.838, 0.71);
}
function ads(b, s) {
  const counts = [s.views, s.clicks, s.sales],
    cols = [teal, violet, coral];
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.931,
      c = cols[i];
    b.box(x, 1.288, -0.688, 1.71, 1.858, 0.242, ink);
    b.box(x, 1.336, -0.548, 1.518, 1.562, 0.062, dark);
    b.box(x, 2.14, -0.531, 1.611, 0.127, 0.087, c);
    number(b, x, 1.737, -0.486, counts[i], white, 1.028);
    b.box(x, 0.386, -0.392, 1.777, 0.194, 1.081, steel);
    if (i === 0) {
      for (let j = 0; j < 4; j++)
        b.box(
          x + (j - 1.5) * 0.271,
          1.066,
          -0.466,
          0.196,
          0.5,
          0.077,
          [teal, gold, paper, violet][j],
        );
    } else if (i === 1) {
      for (let j = 0; j < 4; j++)
        b.box(
          x - 0.17 + 0.075 * j,
          1.307 - j * 0.096,
          -0.457,
          0.103 + 0.152 * j,
          0.119,
          0.082,
          sky,
        );
      b.box(x + 0.107, 0.88, -0.458, 0.127, 0.193, 0.085, sky);
    } else parcel(b, x, 1.098, -0.312, 0.74);
    b.tube(x, 0.354, 0.586, 1.122, 0.156, ink);
    b.tube(x, 0.446, 0.586, 0.997, 0.054, steel);
    const fraction = counts[0] ? counts[i] / counts[0] : 0;
    if (fraction > 0) b.tube(x, 0.482 + 0.627 * fraction, 0.586, 0.811, 1.254 * fraction, c);
  }
  b.box(0, 0.328, 1.226, 4.357, 0.052, 0.085, steel);
  b.box(-2.015 + 4.03 * s.k, 0.429, 1.226, 0.227, 0.174, 0.168, gold);
}

export function shopFrame(s, angle = 0) {
  const supplyScene = s.id === 'shopSupply',
    tradeScene = s.id === 'shopTrade';
  return produceBench(
    angle,
    0.918,
    (b) => (supplyScene ? supply(b, s) : tradeScene ? trade(b, s) : ads(b, s)),
    (t) => {
      if (supplyScene) {
        const q = quotes(s.qty);
        return s.compare
          ? [
              ['A · Rs', q.a],
              ['B · Rs', q.b],
              [t('Difference', 'වෙනස'), 'Rs ' + q.saving],
            ]
          : [
              [t('Order', 'ඇණවුම'), s.qty],
              [t('Stock', 'තොගය'), s.stock],
              s.n === 0
                ? [t('A · Rs/book', 'A · රු./පොත'), 90]
                : [s.n === 1 ? 'A · Rs' : 'B · Rs', s.cost ?? q.b],
            ];
      }
      if (tradeScene) {
        const role = (c) => (c === 'B' ? t('Business', 'ව්‍යාපාරය') : t('Individual', 'පුද්ගලයා'));
        return [
          [t('Seller', 'විකුණුම්කරු'), role(s.code[0])],
          [t('Sale', 'ගනුදෙනුව'), s.reveal ? s.code : '?'],
          [t('Buyer', 'ගැනුම්කරු'), role(s.code[2])],
        ];
      }
      return [
        [t('Views', 'දර්ශන'), s.views],
        [t('Clicks', 'ක්ලික්'), s.clicks],
        [t('Sales', 'විකුණුම්'), s.sales],
      ];
    },
  );
}
export function businessModel(id, n, v, angle = 0, p = 1, reveal = true) {
  return shopFrame(businessState(id, n, v, p, reveal), angle);
}
export function businessView(id, n, v, t, lesson, p = 1, reveal = true) {
  const s = businessState(id, n, v, p, reveal);
  const [code, result] =
    id === 'shopSupply'
      ? [
          [
            t('One buyer ← A + B', 'එක් ගැනුම්කරුවෙක් ← A + B'),
            t('Reverse auction', 'ප්‍රතිවෙන්දේසිය'),
          ],
          ['100 × 90 + 900', 'Rs ' + s.cost],
          ['9,900 − (100 × 95 + 100)', 'Rs 300'],
          ['20 + 100', s.stock + ' ' + t('books', 'පොත්')],
        ][n]
      : id === 'shopTrade'
        ? [
            [
              t('Printer → Shop', 'මුද්‍රණාලය → පොත්හල'),
              t('Shop → Student', 'පොත්හල → සිසුවා'),
              t('Student → Student', 'සිසුවා → සිසුවා'),
              t('Designer → Publisher', 'නිර්මාණකරු → ප්‍රකාශකයා'),
            ][n],
            s.code,
          ]
        : [
            ['100 ÷ 2,000 × 100', '5%'],
            ['8 ÷ 100 × 100', '8%'],
            ['8 ÷ 2,000 × 100', '0.4%'],
            ['A · 8 / 100     B · 9 / 150', 'A · 8%     B · 6%'],
          ][n];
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
