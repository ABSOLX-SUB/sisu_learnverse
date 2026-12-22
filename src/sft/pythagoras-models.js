import { bench, labelledBench } from '../bst/bench.js';

const teal = '0c9188',
  blue = '3879c8',
  gold = 'ffad23',
  ink = '19364e',
  white = 'f6f5ea',
  steel = '91a9ba';
const { hypot, sin, cos, atan2, PI } = Math;
const between = ([a, b], [c, d], p) => [a + (c - a) * p, b + (d - b) * p];

// The frame keeps both rail lengths fixed, even during the hinge animation.
export function geometry(diagonal) {
  const x = (8 ** 2 + 6 ** 2 - diagonal ** 2) / 16,
    z = Math.sqrt(36 - x * x);
  return {
    corners: [
      [0, 0],
      [8, 0],
      [8 + x, -z],
      [x, -z],
    ],
    degrees: (Math.acos(x / 6) * 180) / PI,
  };
}
function beam(b, a, c, y, w, h, color) {
  const [x, z] = between(a, c, 0.5);
  b.box(
    x,
    y,
    z,
    hypot(c[0] - a[0], c[1] - a[1]),
    h,
    w,
    color,
    -1,
    0,
    -atan2(c[1] - a[1], c[0] - a[0]),
  );
}
function post(b, [x, z], h, color) {
  b.tube(x, h / 2 + 0.05, z, 0.19, h, color);
  b.tube(x, h + 0.065, z, 0.25, 0.08, ink);
  b.tube(x, h + 0.112, z, 0.15, 0.025, steel);
}

// Two loose ends turn around the bends at marks 3 and 7. Change only the
// display scale as the rope folds so all twelve intervals remain equal.
export function ropePath(p) {
  const a = (p * PI) / 2,
    b = p * atan2(3, -4);
  const path = [
    [-3 * cos(a), -3 * sin(a)],
    [0, 0],
    [4, 0],
    [4 + 5 * cos(b), -5 * sin(b)],
  ];
  const width = 4 + 3 * cos(a) + Math.max(0, 5 * cos(b)),
    height = Math.max(3 * sin(a), 5 * sin(b));
  const scale = Math.min(0.72, 5.28 / width, height ? 2.45 / height : Infinity);
  return path.map(([x, z]) => [(x - path[0][0] - width / 2) * scale, (z + height / 2) * scale]);
}
function rope(b, n, v, p) {
  b.box(0, 0.08, 0, 5.74, 0.08, 3.12, '517b59');
  for (let i = -4; i <= 4; i++) b.box(i * 0.6, 0.127, 0, 0.012, 0.01, 3, '80a879');
  for (let i = -2; i <= 2; i++) b.box(0, 0.127, i * 0.6, 5.65, 0.01, 0.012, '80a879');
  if (n < 3) {
    const first = n === 1 ? v : 3,
      second = n === 2 ? v : 7;
    const pos = (i) => [(i - 6) * 0.44, 0];
    for (let i = 0; i < 12; i++) {
      beam(
        b,
        pos(i),
        pos(i + 1),
        0.31,
        0.087,
        0.087,
        n === 0 ? gold : i < first ? teal : i < second ? blue : gold,
      );
      b.box(pos(i)[0] + 0.22, 0.17, 0.87, 0.41, 0.07, 0.28, i % 2 ? 'd2ad66' : 'e9ca89');
    }
    for (let i = 0; i <= Math.round(12 * p); i++) {
      const [x, z] = pos(i);
      b.tube(x, 0.32, z, 0.13, 0.14, white);
      b.box(x, 0.23, 0.84, 0.027, 0.065, 0.33, ink);
      if (i === 0 || i === 12 || (n > 0 && i === first) || (n === 2 && i === second))
        post(b, [x, z], 0.82, 'cf7a36');
    }
    return;
  }
  const [d, a, c, endPoint] = ropePath(n === 3 ? p : 1);
  for (const [start, end, count, color] of [
    [a, d, 3, teal],
    [a, c, 4, blue],
    [c, endPoint, 5, gold],
  ]) {
    beam(b, start, end, 0.43, 0.099, 0.099, color);
    for (let i = 1; i < count; i++) {
      const [x, z] = between(start, end, i / count);
      b.tube(x, 0.43, z, 0.153, 0.15, white);
    }
  }
  for (const point of [a, c]) post(b, point, 0.93, 'cf7a36');
  if (n === 3 && p < 1) {
    for (const [x, z] of [d, endPoint]) b.tube(x, 0.43, z, 0.18, 0.17, white);
    return;
  }
  post(b, d, 0.93, 'cf7a36');
  for (let i = 0; i <= Math.round(18 * p); i++) {
    const t = (i * PI) / 36;
    b.box(
      a[0] + 0.92 * cos(t),
      0.15,
      a[1] - 0.92 * sin(t),
      i % 3 ? 0.07 : 0.17,
      0.035,
      0.035,
      white,
      -1,
      0,
      t,
    );
  }
  if (n === 4) {
    b.box(a[0] + 0.36, 0.45, a[1] - 0.18, 0.041, 0.035, 0.4, white);
    b.box(a[0] + 0.18, 0.45, a[1] - 0.36, 0.4, 0.035, 0.041, white);
  }
}

// A vertical board keeps the grid readable in front view. The local axes
// extend each square outwards from the corresponding edge of the triangle.
const grids = [
  { side: 3, base: [0, 0], u: [0, 1], v: [-1, 0], color: teal },
  { side: 4, base: [0, 0], u: [1, 0], v: [0, -1], color: blue },
  { side: 5, base: [4, 0], u: [-0.8, 0.6], v: [0.6, 0.8], color: gold },
];
function squares(b, n, v, p) {
  const s = 0.342,
    X = (x) => (x - 2) * s,
    Y = (y) => (y + 4) * s + 0.25;
  b.box(0, 0.12, 0, 4.32, 0.13, 1.08, ink);
  for (const x of [-1.5, 1.5]) b.box(x, 2.05, -0.15, 0.14, 3.93, 0.17, steel);
  b.box(0, 2.13, -0.055, 3.94, 3.94, 0.09, '233e50');
  for (const [index, { side, base, u, v: out, color }] of grids.entries()) {
    const count = n > index ? side ** 2 : n === index ? Math.round(v * p) : 0;
    const tilt = atan2(u[1], u[0]);
    for (let i = 0; i < side ** 2; i++) {
      const x = (i % side) + 0.5,
        y = Math.floor(i / side) + 0.5;
      const [a, c] = base.map((start, k) => start + u[k] * x + out[k] * y);
      b.box(X(a), Y(c), 0.057, s - 0.018, s - 0.018, 0.122, i < count ? color : '60798c', -1, tilt);
    }
    b.box(
      X(base[0] + (u[0] * side) / 2),
      Y(base[1] + (u[1] * side) / 2),
      0.15,
      s * side,
      0.048,
      0.07,
      white,
      -1,
      tilt,
    );
  }
  b.box(X(0.2), Y(0.4), 0.15, s * 0.4, 0.03, 0.07, white);
  b.box(X(0.4), Y(0.2), 0.15, 0.03, s * 0.4, 0.07, white);
}
function frameReading(n, v, p) {
  return n < 3 ? 10.2 : n === 3 ? 10.2 + (v - 10.2) * p : 10;
}
function frame(b, n, v, p) {
  const diagonal = frameReading(n, v, p);
  const { corners, degrees } = geometry(diagonal);
  const [mx, mz] = between(corners[0], corners[2], 0.5);
  const points = corners.map(([x, z]) => [(x - mx) * 0.49, (z - mz) * 0.49]);
  for (const [i, a] of points.entries()) {
    const c = points[(i + 1) % 4];
    beam(b, a, c, 0.24, 0.24, 0.32, 'a86030');
    beam(b, a, c, 0.418, 0.21, 0.04, 'efa45b');
    post(b, a, 0.52, i === 0 ? teal : steel);
  }
  const [A, B, C, D] = points;
  if (p > 0 || n === 3) beam(b, B, between(B, D, n === 3 ? 1 : p), 0.496, 0.117, 0.045, gold);
  for (let i = 1; i < diagonal * 2 * (n === 3 ? 1 : p); i++) {
    const [x, z] = between(B, D, i / (2 * diagonal));
    b.box(
      x,
      0.522,
      z,
      0.018,
      0.012,
      i % 2 ? 0.045 : 0.098,
      ink,
      -1,
      0,
      -atan2(D[1] - B[1], D[0] - B[0]),
    );
  }
  if (n === 4 && v === 2 && p > 0) beam(b, A, between(A, C, p), 0.551, 0.075, 0.038, blue);
  const theta = (degrees * PI) / 180;
  for (let i = 0; i <= 18; i++) {
    const a = (theta * i) / 18;
    b.box(A[0] + 0.86 * cos(a), 0.44, A[1] - 0.86 * sin(a), 0.105, 0.038, 0.086, teal, -1, 0, a);
  }
  if (diagonal === 10) {
    b.box(A[0] + 0.45, 0.45, A[1] - 0.225, 0.046, 0.04, 0.45, teal);
    b.box(A[0] + 0.225, 0.45, A[1] - 0.45, 0.45, 0.04, 0.046, teal);
  }
}
export const exhibits = [
  (b) => rope(b, 4, 1, 1),
  (b) => squares(b, 2, 25, 1),
  (b) => frame(b, 4, 2, 1),
];
export function pythagorasModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + (id === 'squares' ? 0.55 : 0.29));
  const draw = { rope, squares, frame }[id];
  draw(b, n, v, p);
  if (id === 'squares') {
    // Centre the tall board in the camera, including oblique views.
    for (const part of b.parts) {
      for (let i = 0; i < 6; i++) part[i] *= 0.935;
      part[1] -= 0.67;
    }
  }
  return labelledBench(b);
}

// While a question is open (asking), the value it asks for shows as “?”.
export function pythagorasView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'rope') {
    if (n === 0) return show([t('Length', 'දිග'), '12 m'], [t('Spacing', 'පරතරය'), '1 m']);
    if (n === 1)
      return show([t('First side', 'මුල් පාදය'), v + ' m'], [t('Left over', 'ඉතිරිය'), 12 - v + ' m']);
    if (n === 2) return show(['A', '3 m'], ['B', v - 3 + ' m'], ['C', 12 - v + ' m']);
    return show([t('Teal', 'නිල් කොළ'), '3 m'], [t('Blue', 'නිල්'), '4 m'], [t('Gold', 'රන්'), '5 m']);
  }
  if (id === 'squares' && n === 4)
    return show(['6 m × 6 m', '36 m²'], ['8 m × 8 m', '64 m²'], ['c²', v === 2 ? '100 m²' : '?']);
  if (id === 'squares')
    return show(
      ...grids.map(({ side }, i) => [
        asking && n === 3 && i === 2 ? '? m × ? m' : side + ' m × ' + side + ' m',
        n < i ? '—' : (n === i ? Math.round(p * v) : side ** 2) + ' m²',
      ]),
    );
  const d = frameReading(n, v, p);
  return show(
    [t('Rails', 'පැති'), '6 m × 8 m'],
    [t('Tape', 'පටිය'), d.toFixed(1) + ' m'],
    n < 3
      ? [t('Target', 'ඉලක්කය'), '90°']
      : [t('Angle', 'කෝණය'), geometry(d).degrees.toFixed(1) + '°'],
  );
}
