import { bench } from './bench.js';
import { emitters, lengthCm, head, catchTest } from './pump-course.js';
const ink = '20394e',
  metal = '91a9ba',
  teal = '108479',
  gold = 'ffb835',
  orange = 'ea692b',
  water = '22bcee',
  light = '9feafb',
  white = 'f6faf8',
  green = '5ca735';
const half = Math.PI / 2;
function pipe(b, x, y, z, len, d, col, alongZ = false) {
  b.box(x, y, z, d, len, d, col, 1, half, alongZ ? half : 0);
}
function tank(b, x, y, z, w, h, d, level) {
  b.box(x, y, z, w, 0.07, d, ink);
  b.box(x, y + h / 2, z, w, h, d, 'a9dce7', -1, 0, 0, 0.22);
  b.box(x, y + level / 2, z, w - 0.05, level, d - 0.05, water, -1, 0, 0, 0.77);
  for (const a of [-1, 1]) {
    b.box(x, y + h, z + (a * d) / 2, w, 0.055, 0.048, metal);
    b.box(x + (a * w) / 2, y + h, z, 0.05, 0.055, d, metal);
  }
}
function fittings(b, v, p, types) {
  const { box, tube, tag } = b;
  types.forEach((part, i) => {
    const x = (i - 1) * 1.92,
      y = 0.23 + (i === v ? 0.32 * p : 0),
      z = 1.07;
    box(x, 0.11, z, 1.38, 0.12, 0.86, i === v ? '4ad7ab' : ink);
    tag(x, 0.19, 1.66, 'ABC'[i]);
    if (part === 'foot') {
      tube(x, y + 0.18, z, 0.47, 0.32, metal);
      for (let k = 0; k < 3; k++) tube(x, y + 0.05 + 0.105 * k, z, 0.49, 0.036, ink);
      tube(x, y + 0.38, z, 0.48, 0.11, gold);
      tube(x, y + 0.51, z, 0.25, 0.21, teal);
    } else if (part === 'cap' || part === 'lid') {
      const d = part === 'cap' ? 0.46 : 0.75;
      tube(x, y + 0.16, z, d, 0.3, ink);
      tube(x, y + 0.31, z, d + 0.04, 0.105, orange);
    } else if (part === 'piston') {
      tube(x, y + 0.12, z, 0.55, 0.21, metal);
      tube(x, y + 0.09, z, 0.57, 0.065, ink);
      tube(x, y + 0.52, z, 0.13, 0.65, metal);
      tube(x, y + 0.85, z, 0.31, 0.09, gold);
    } else if (part === 'filter') {
      tube(x, y + 0.24, z, 0.51, 0.46, metal, 0.67);
      for (let k = 0; k < 5; k++) tube(x, y + 0.07 + 0.085 * k, z, 0.54, 0.026, ink);
      tube(x, y + 0.48, z, 0.65, 0.06, teal);
    } else {
      const tee = part === 'tee';
      pipe(b, x + (tee ? 0 : 0.22), y + 0.18, z, tee ? 0.98 : 0.54, 0.29, teal);
      tube(x, y + 0.34, z, 0.24, 0.43, teal);
      tube(x, y + 0.57, z, 0.33, 0.16, gold);
      for (const sign of tee ? [-1, 1] : [1])
        pipe(b, x + sign * 0.49, y + 0.18, z, 0.16, 0.39, teal);
    }
  });
}
// A marker traverses each segment of the pipe centreline in sequence.
function flow(b, path, p) {
  for (let i = 1; i < path.length; i++) {
    const start = path[i - 1],
      end = path[i];
    for (let j = 0; j < 3; j++) {
      const f = (p * 2 + j / 3) % 1;
      const point = start.map((a, k) => a + (end[k] - a) * f);
      b.tube(...point, 0.123, 0.13, water);
    }
  }
}
function pump(b, n, v, p) {
  const { box, tube, tag } = b,
    x = -0.42,
    z = -0.39,
    h = 1.15,
    base = 0.47,
    unit = (h - base) / head.suction,
    top = h + unit * head.delivery;
  const connected = n > 1 || (n === 1 && v === 2),
    running = n >= 3;
  tank(b, -2.22, 0.08, -0.17, 1.24, 0.66, 1.29, base - 0.08);
  box(0.28, 0.27, z, 2.5, 0.4, 1.24, ink);
  box(0.28, 0.5, z, 2.6, 0.08, 1.3, metal);
  // Parallel shafts with a rear belt drive and a cutaway impeller.
  pipe(b, 0.86, h, z, 1, 0.94, teal, true);
  for (let i = 0; i < 6; i++) pipe(b, 0.86, h, z - 0.4 + i * 0.143, 0.036, 1.018, '075b59', true);
  pipe(b, 0.86, h, z + 0.526, 0.082, 0.89, metal, true);
  pipe(b, 0.86, h, z + 0.573, 0.036, 0.67, ink, true);
  for (let i = -2; i <= 2; i++) box(0.86, h + i * 0.1, z + 0.596, 0.44, 0.028, 0.021, metal);
  for (const cx of [x, 0.86]) {
    pipe(b, cx, h, -1, 0.6, 0.15, metal, true);
    pipe(b, cx, h, -1.27, 0.156, 0.64, ink, true);
    pipe(b, cx, h, -1.357, 0.026, 0.51, gold, true);
    box(cx, h, -1.376, 0.46, 0.056, 0.018, teal, -1, running ? p * 4.7 : 0);
  }
  for (const dy of [-0.31, 0.31]) box((x + 0.86) / 2, h + dy, -1.27, 0.86 - x, 0.05, 0.145, ink);
  box(0.86, 1.7, z, 0.65, 0.23, 0.51, ink);
  box(0.86, 1.84, z, 0.69, 0.07, 0.56, gold);
  for (const a of [0.59, 1.13]) box(a, 0.61, z, 0.17, 0.2, 0.86, metal);
  pipe(b, x, h, z, 0.73, 1.21, ink, true);
  pipe(b, x, h, z + 0.37, 0.085, 1.15, metal, true);
  pipe(b, x, h, z + 0.42, 0.06, 1.02, teal, true);
  for (let k = 0; k < 6; k++) {
    const a = (k * Math.PI) / 3 + (running ? p * 4.7 : 0);
    box(
      x + 0.305 * Math.cos(a),
      h + 0.305 * Math.sin(a),
      z + 0.48,
      0.35,
      0.083,
      0.088,
      gold,
      -1,
      a + 0.25,
    );
  }
  pipe(b, x, h, 0.245, 0.34, 0.29, metal, true);
  pipe(b, -1.32, h, 0.39, 1.8, 0.155, ink);
  tube(-2.22, 0.686, 0.39, 0.163, 0.96, ink);
  if (n > 0 || v === 1) {
    tube(-2.22, 0.29, 0.39, 0.35, 0.25, metal);
    tube(-2.22, 0.41, 0.39, 0.36, 0.086, gold);
  }
  tube(x, 1.82, z, 0.29, 0.31, metal);
  if (connected) {
    const rise = (top - 1.91) * (n === 1 ? p : 1);
    tube(x, 1.91 + rise / 2, z, 0.156, 0.02 + rise, ink);
    if (n !== 1 || p > 0.7) {
      pipe(b, 0.92, 1.91 + rise, z, 2.85, 0.16, ink);
      tube(2.34, 1.81 + rise, z, 0.18, 0.32, metal);
    }
    tank(b, 2.36, 0.08, z, 1.01, 1.22, 1.07, running ? 0.25 + 0.73 * (n === 3 ? p : 1) : 0.18);
  }
  if (n === 0) fittings(b, v, p, ['elbow', 'foot', 'tee']);
  if (n === 1) {
    tag(-1.47, h + 0.12, 0.4, 'A');
    tag(0.91, 1.39, 0.18, 'B');
    tag(x, 2.09, z, 'C');
  }
  if (n === 2 && v === 1) {
    pipe(b, -2.21 + 0.9 * p, h, 0.46, 0.01 + 1.8 * p, 0.062, water);
    tube(-2.22, 0.72, 0.464, 0.07, 0.9, water);
    pipe(b, x, h, 0.125, 0.027, 0.01 + 0.91 * p, water, true);
  }
  if (running) {
    flow(
      b,
      [
        [-2.22, 0.4, 0.46],
        [-2.22, h, 0.46],
        [x, h, 0.46],
        [x, h, 0.1],
        [x, top, z + 0.078],
        [2.34, top, z + 0.078],
        [2.34, 1.13, z + 0.078],
      ],
      n === 3 ? p : 0.16,
    );
  }
  if (n === 4) {
    const height = v * p * unit;
    box(-2.89, base + 1.7, 0.86, 0.052, 3.42, 0.048, metal);
    for (let k = 0; k <= 20; k++)
      box(-2.89, base + k * unit, 0.87, k % 5 === 0 ? 0.28 : 0.12, 0.023, 0.06, ink);
    box(-2.89, base + height / 2, 0.93, 0.075, 0.015 + height, 0.06, gold);
    box(-2.89, base + height, 0.93, 0.34, 0.063, 0.08, orange);
    for (const level of [base, h, top]) box(-1.62, level, 0.77, 2.42, 0.023, 0.025, teal);
  }
}
function drip(b, n, v, p) {
  const { box, tube } = b;
  const origin = -2.39,
    at = (cm) => origin + cm * 0.0164,
    z = n === 0 ? -0.14 : 0.69,
    h = 0.76;
  pipe(b, origin, h, -0.08, 2.75, 0.22, ink, true);
  tube(origin, 0.43, -0.97, 0.47, 0.68, teal);
  tube(origin, 0.79, -0.97, 0.51, 0.12, gold);
  for (const side of [-1, 1]) box(origin, 0.38, side * 0.81, 0.15, 0.67, 0.14, metal);
  box(0.26, 0.16, -0.64, 4.41, 0.2, 1.25, 'a86030');
  box(0.26, 0.274, -0.64, 4.32, 0.08, 1.18, '755031');
  for (const cm of emitters) {
    const x = at(cm);
    tube(x, 0.62, -0.66, 0.069, 0.68, green);
    for (const s of [-1, 1]) {
      box(
        x + s * 0.184,
        0.85,
        -0.66,
        0.51,
        0.096,
        0.27,
        s === 1 ? '77bb38' : '328155',
        -1,
        s * 0.59,
      );
      box(x + s * 0.107, 1.067, -0.66, 0.32, 0.073, 0.18, green, -1, s * 0.98);
    }
    if (n === 4) tube(x, 0.334, -0.41, 0.2 + 0.56 * p, 0.027, '396d65');
  }
  if (n !== 0 || v === 0) {
    pipe(b, origin, h, z, 0.63, 0.31, teal, true);
    pipe(b, origin + 0.145, h, z, 0.38, 0.21, teal);
  }
  if (n === 0) {
    fittings(b, v, p, ['tee', 'cap', 'elbow']);
    return;
  }
  const end = n === 3 ? 225 + (v - 225) * p : lengthCm;
  const span = at(end) - origin;
  pipe(b, origin + span / 2, h, z, span, 0.145, ink);
  for (const x of [origin + 0.35, at(end) - 0.16]) box(x, 0.375, z, 0.122, 0.65, 0.12, metal);
  const pos =
    n === 1 ? [v * p] : n === 2 ? [...emitters.slice(0, 2), 135 + (v - 135) * p] : emitters;
  for (const [i, cm] of pos.entries()) {
    const x = at(cm);
    tube(x, h, z, 0.254, 0.23, i === pos.length - 1 && n < 3 ? gold : teal);
    pipe(b, x, h, 0.38, 0.64, 0.097, metal, true);
    tube(x, h - 0.085, 0.066, 0.135, 0.21, orange);
    if (n === 4) {
      for (let k = 0; k < 2; k++) {
        const f = (p * 2 + k * 0.5) % 1;
        tube(x, 0.575 - 0.23 * f, 0.064 - 0.49 * f, 0.082, 0.111, water);
      }
    }
  }
  if (n >= 3) pipe(b, at(end), h, z, 0.13, 0.265, orange);
  if (n === 4)
    flow(
      b,
      [
        [origin, h + 0.09, z],
        [at(225), h + 0.09, z],
      ],
      p,
    );
  box(0.19, 0.1, 1.28, 5.34, 0.078, 0.39, 'ffe099');
  for (let cm = 0; cm <= 315; cm += 5)
    box(at(cm), 0.144, 1.22, cm % 45 ? 0.012 : 0.042, 0.014, cm % 45 ? 0.117 : 0.313, ink);
  if (n < 4) box(at(n === 3 ? end : pos.at(-1)), 0.165, 1.31, 0.101, 0.053, 0.38, orange);
}
export const isIntake = (p) => (p > 0 && p <= 0.5 ? p > 0.25 : p > 0.75);
function sprayer(b, n, v, p) {
  const { box, tube, tag } = b,
    z = -0.54,
    tx = -1.67;
  const stroke = (1 - Math.cos(4 * Math.PI * p)) * 0.5;
  // Backpack tank with shoulder straps, sight window and filling strainer.
  for (const s of [-1, 1]) {
    box(tx + s * 0.88, 1.28, z - 0.14, 0.18, 1.93, 0.32, ink);
    box(tx + s * 0.655, 2.2, z - 0.14, 0.56, 0.16, 0.31, ink);
  }
  box(tx, 1.17, z, 1.55, 2.02, 1.01, 'f3f4da');
  box(tx, 0.21, z, 1.68, 0.27, 1.11, teal);
  box(tx, 2.13, z, 1.62, 0.22, 1.09, teal);
  tube(tx, 2.33, z, 0.81, 0.19, ink);
  tube(tx, 2.458, z, 0.85, 0.117, orange);
  box(tx, 1.21, z + 0.522, 0.71, 1.41, 0.046, metal);
  box(tx, 1, z + 0.554, 0.61, 0.93, 0.057, water);
  for (let k = 0; k < 6; k++)
    box(tx - 0.192, 0.66 + k * 0.21, z + 0.59, 0.193, 0.027, 0.041, white);
  const x = -0.17;
  pipe(b, -0.56, 0.49, z, 0.83, 0.175, ink);
  tube(x, 1.06, z, 0.79, 1.76, '9cdbdf', 1, 0.29);
  for (const y of [0.19, 1.94]) tube(x, y, z, 0.84, 0.185, teal);
  if (n > 0 || v === 1) {
    const y = n === 0 ? 2.08 - 1.15 * p : 1.55 - 0.94 * stroke;
    tube(x, (y + 0.28) / 2, z, 0.61, y - 0.26, water);
    tube(x, y, z, 0.68, 0.17, ink);
    tube(x, y + 0.071, z, 0.66, 0.092, gold);
    tube(x, y + 0.74, z, 0.113, 1.45, metal);
    pipe(b, x, y + 1.48, z, 0.92, 0.164, orange);
  }
  if (!n) {
    fittings(b, v, p, ['filter', 'piston', 'lid']);
    return;
  }
  pipe(b, 0.426, 0.344, z, 1.21, 0.14, ink);
  tube(0.99, 0.95, z, 0.148, 1.35, ink);
  tube(0.99, 1.718, z, 0.238, 0.64, teal);
  box(1.17, 1.82, z, 0.138, 0.43, 0.15, orange, -1, 0.38);
  pipe(b, 1.77, 2.02, z, 1.64, 0.11, metal);
  if (n === 1) {
    const intake = isIntake(p);
    tube(-0.67, 0.49, z, 0.253, 0.215, intake ? green : gold);
    tube(0.53, 0.344, z, 0.253, 0.215, intake ? gold : green);
    flow(
      b,
      intake
        ? [
            [-0.9, 0.49, z + 0.08],
            [x, 0.49, z + 0.08],
          ]
        : [
            [x, 0.344, z + 0.08],
            [0.99, 0.344, z + 0.08],
            [0.99, 1.56, z + 0.08],
          ],
      p,
    );
  }
  if (n > 2 || (n === 2 && v === 2)) {
    tube(2.54, 1.93 + (n === 2 ? 0.48 * (1 - p) : 0), z, 0.26, 0.28, teal);
    tube(2.54, 1.755 + (n === 2 ? 0.48 * (1 - p) : 0), z, 0.31, 0.145, gold, 0.54);
  }
  if (n === 2) {
    tag(tx, 1.41, 0.17, 'A');
    tag(1.06, 1.79, z + 0.24, 'B');
    tag(2.54, 2.17, z, 'C');
  }
  if (n >= 3) {
    const level = n === 4 ? 0.055 + catchTest.ml / 1000 : 0.032;
    tube(2.54, 0.601, z, 1.03, 1.08, 'b6e7ed', 1, 0.28);
    tube(2.54, 0.073 + level / 2, z, 0.956, level, water);
    for (let k = 0; k < 10; k++)
      box(2.54, 0.128 + k * 0.1, z + 0.522, k % 3 === 0 ? 0.34 : 0.162, 0.023, 0.039, ink);
    if (n === 4) tube(2.54, 0.13 + (v * p) / 1000, z, 1.096, 0.033, orange);
    for (let k = 0; k < 28; k++) {
      const f = (p * 2 + k / 28) % 1,
        a = k * 2.4;
      tube(
        2.54 + 0.389 * f * Math.cos(a),
        1.63 - (1.49 - level) * f,
        z + 0.389 * f * Math.sin(a),
        0.055,
        0.086,
        water,
      );
    }
  }
}
export function pumpModel(id, n = 0, v = -1, angle = 0, p = 1) {
  const b = bench(angle + 0.415);
  if (id === 34) pump(b, n, v, p);
  else if (id === 35) drip(b, n, v, p);
  else sprayer(b, n, v, p);
  return { parts: b.parts, pins: b.pins };
}
