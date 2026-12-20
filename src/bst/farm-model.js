import { bench } from './bench.js';
import { crankRadius, rodLength, clearance, stroke } from './farm-course.js';

const ink = '20394e',
  teal = '138879',
  dark = '09535b',
  steel = '91a9ba',
  silver = 'c7d7df',
  gold = 'ffbf35',
  copper = 'cc692e',
  half = Math.PI / 2;
// Positive angles turn clockwise from TDC. Both joints stay exactly one rod length apart.
export function linkage(degrees) {
  const a = (degrees * Math.PI) / 180;
  const x = crankRadius * Math.sin(a),
    y = crankRadius * Math.cos(a);
  const wrist = y + Math.sqrt(rodLength ** 2 - x ** 2);
  return {
    x,
    y,
    wrist,
    depth: clearance + crankRadius + rodLength - wrist,
    tilt: Math.atan2(x, wrist - y),
  };
}
export function angleAt(n, v, p) {
  if (n === 3) return 72;
  if (n === 4) return 360 * p;
  if (n === 5) return 90 + (v - 90) * p;
  if (n === 6) return v * p;
  return 180;
}
function shaft(b, x, y, z, diameter, len, col) {
  b.box(x, y, z, diameter, len, diameter, col, 1, half, half);
}
function ring(b, x, y, z, r, h, col, gap = 1) {
  const count = 32;
  for (let i = gap; i < count; i++) {
    const a = (i * 2 * Math.PI) / count;
    b.box(
      x + r * Math.sin(a),
      y,
      z + r * Math.cos(a),
      (2 * Math.PI * r) / count + 0.007,
      h,
      0.063,
      col,
      -1,
      0,
      a,
    );
  }
}
function eye(b, x, y, r, z) {
  shaft(b, x, y, z, 2 * r, 0.265, steel);
  shaft(b, x, y, z + 0.14, 1.62 * r, 0.037, copper);
  shaft(b, x, y, z + 0.16, 1.22 * r, 0.028, ink);
}
function rod(b, x, y, wrist, tilt, z = 0) {
  const length = Math.hypot(x, wrist - y);
  b.box(x / 2, (wrist + y) / 2, z, 0.204, length, 0.156, steel, -1, tilt);
  b.box(x / 2, (wrist + y) / 2, z + 0.08, 0.106, length - 0.12, 0.03, dark, -1, tilt);
  eye(b, x, y, 0.253, z);
  eye(b, 0, wrist, 0.17, z);
}
function piston(b, y, z, s, upper, lower, pin) {
  const { tube } = b;
  const part = (dy, d, h, col) => tube(0, y + dy * s, z, d * s, h * s, col);
  part(0.143, 1.02, 0.79, steel);
  part(0.528, 1.035, 0.056, silver);
  part(-0.218, 1.031, 0.065, silver);
  for (const level of [0.429, 0.325, 0.194]) {
    const oil = level === 0.194;
    part(level, 1.035, oil ? 0.097 : 0.068, ink);
    if (oil ? lower : upper) part(level, 1.066, oil ? 0.074 : 0.051, oil ? copper : gold);
  }
  shaft(b, 0, y, z, 0.311 * s, 1.055 * s, ink);
  if (pin > 0) {
    shaft(b, 0, y, z + (1 - pin) * 0.63 * s, 0.247 * s, 1.09 * s, silver);
    shaft(b, 0, y, z + (0.551 + (1 - pin) * 0.63) * s, 0.135 * s, 0.02 * s, ink);
  }
}
function assembly(b, n, v, p) {
  const { box, tube, tag } = b;
  const z = -0.62,
    wrist = 2.22;
  box(0, 0.143, z, 2.51, 0.196, 1.24, ink);
  box(0, 0.266, z, 2.39, 0.064, 1.17, teal);
  for (const side of [-1, 1]) {
    tube(side * 0.99, 1.115, z, 0.118, 1.65, steel);
    tube(side * 0.99, 0.38, z, 0.28, 0.186, gold);
    box(side * 0.881, 1.91, z, 0.427, 0.164, 0.54, teal);
  }
  rod(b, 0, 0.677, wrist, 0, z);
  piston(b, wrist, z, 1.42, n > 0 || v === 1, n > 1 || v === 2, n === 2 && v === 0 ? p : 0);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.982,
      sy = 0.246 + (i === v ? 0.344 * p : 0);
    box(x, 0.112, 1, 1.62, 0.136, 1.23, i === v ? teal : ink);
    box(x, 0.187, 1, 1.49, 0.021, 1.141, i === v ? '79dcc2' : 'bad7dc');
    tag(x, 0.218, 1.645, 'ABC'[i]);
    if (i === 0) {
      box(x, sy + 0.151, 1, 0.398, 1.15, 0.398, silver, 1, half);
      box(x, sy + 0.151, 1, 0.245, 1.16, 0.245, ink, 1, half);
    } else if (i === 1) {
      for (const offset of [0, 0.245]) ring(b, x, sy + offset, 1, 0.526, 0.088, gold);
    } else {
      ring(b, x, sy + 0.07, 1, 0.526, 0.226, copper);
      for (let j = 0; j < 16; j++) {
        const a = (2 * Math.PI * j) / 16;
        box(
          x + 0.557 * Math.sin(a),
          sy + 0.07,
          1 + 0.557 * Math.cos(a),
          0.094,
          0.088,
          0.015,
          ink,
          -1,
          0,
          a,
        );
      }
    }
  }
}
const scale = 1 / 60,
  axis = 0.946;
const deck = axis + (rodLength + crankRadius + clearance) * scale + 0.556;
function rig(b, n, v, p) {
  const { box, tube } = b;
  const angle = angleAt(n, v, p),
    a = (angle * Math.PI) / 180;
  const pose = linkage(angle);
  const x = pose.x * scale,
    y = axis + pose.y * scale,
    wrist = axis + pose.wrist * scale;
  const offset = n === 3 ? (v === 2 ? 1 - p : 1) * 0.856 : 0;
  // The crank discs sit behind the rod so its moving end remains visible.
  box(0, 0.009, -0.27, 4.25, 0.162, 2.2, ink);
  box(0, 0.105, -0.27, 4.16, 0.044, 2.08, teal);
  for (const side of [-1, 1]) {
    for (const z of [-1.065, 0.53]) tube(1.84 * side, 0.153, z, 0.145, 0.084, silver);
    box(side * 0.807, 1.844, -0.48, 0.13, 3.398, 0.23, dark);
    box(side * 0.807, 0.328, -0.48, 0.396, 0.412, 0.65, steel);
  }
  box(0, 0.534, -0.914, 1.82, 0.813, 0.35, steel);
  shaft(b, 0, axis, -0.75, 0.292, 1.01, steel);
  shaft(b, 0, axis, -0.536, 1.546, 0.186, ink);
  shaft(b, 0, axis, -0.419, 1.401, 0.077, dark);
  for (let i = 0; i < 8; i++) {
    const phi = a + (i * Math.PI) / 4;
    shaft(b, 0.597 * Math.sin(phi), axis + 0.597 * Math.cos(phi), -0.362, 0.095, 0.055, silver);
  }
  box(x * 0.21, axis + (y - axis) * 0.21, -0.301, 0.364, 0.93, 0.136, teal, -1, -a);
  shaft(b, -x * 0.66, axis - (y - axis) * 0.66, -0.22, 0.49, 0.152, steel);
  shaft(b, 0, axis, -0.195, 0.236, 0.157, silver);
  rod(b, x, y, wrist, pose.tilt, offset);
  shaft(b, x, y, 0.03, 0.273, 0.53, gold);
  shaft(b, x, y, 0.302, 0.142, 0.028, copper);
  // Transparent barrel and witness marks on the fixed frame.
  const floor = axis + 0.788;
  tube(0, (floor + deck) / 2, 0, 1.125, deck - floor, 'addedf', 1, 0.107);
  for (const h of [floor, deck]) {
    if (h === deck) ring(b, 0, h, 0, 0.594, 0.054, steel, 0);
    for (const side of [-1, 1]) box(0.718 * side, h, -0.318, 0.234, 0.105, 0.394, steel);
  }
  piston(b, wrist, offset, 1, true, true, 1);
  if (n >= 5) {
    // Depth probe and sliding jaw read from a fixed datum, the top of the barrel.
    const crown = deck - pose.depth * scale;
    const gauge = 1.412;
    box(gauge, deck - 0.628, 0.085, 0.194, 1.53, 0.094, silver);
    box(1.018, deck + 0.052, 0.085, 0.982, 0.104, 0.124, ink);
    for (let mm = 0; mm <= 80; mm += 2) {
      box(gauge - 0.015, deck - mm * scale, 0.14, mm % 10 === 0 ? 0.162 : 0.091, 0.012, 0.009, ink);
    }
    box(0.943, crown + 0.043, 0.095, 1.162, 0.086, 0.152, gold);
    box(gauge, crown + 0.032, 0.106, 0.316, 0.167, 0.202, teal);
    box(gauge, crown, 0.213, 0.296, 0.024, 0.016, gold);
    if (n === 7) {
      const span = v * p * scale,
        top = deck - clearance * scale;
      box(-1.342, top - span / 2, 0, 0.074, Math.max(0.009, span), 0.072, gold);
      for (const at of [top, top - span]) box(-1.342, at, 0, 0.347, 0.058, 0.076, copper);
      for (const at of [top, top - stroke * scale])
        box(-0.921, at, -0.053, 0.786, 0.022, 0.03, teal);
    }
  }
}
export function farmModel(id, n = 4, v = 0, angle = 0, p = 1) {
  const b = bench(angle + 0.44, n >= 3);
  if (n < 3) {
    assembly(b, n, v, p);
    // Keep touch targets just outside the trays, including side and rear views.
    const [a, mid, c] = b.pins;
    if (Math.abs(c[0] - a[0]) < 140) {
      const side = mid[0] > 420 ? 1 : -1;
      for (const pin of b.pins) pin[0] += side * 84;
      a[1] += side * 21;
      c[1] -= side * 21;
    } else {
      const shift = c[0] > a[0] ? 54 : -56;
      for (const pin of b.pins) pin[1] = Math.min(502, pin[1] + shift);
    }
  } else {
    rig(b, n, v, p);
    // Centre the tall rig and keep the gauge in frame when it rotates to the back.
    for (const part of b.parts) part[1] -= 0.616;
  }
  return { parts: b.parts, pins: b.pins };
}
