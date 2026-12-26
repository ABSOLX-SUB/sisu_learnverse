import { bench } from './bench.js';
import { chamber, penRadius } from './poultry-course.js';
const ink = '20394e',
  steel = '91a9ba',
  cream = 'fff5df',
  teal = '198881',
  gold = 'ffba32',
  red = 'df5833';
const tau = Math.PI * 2;
const mix = (a, b, p) => a + (b - a) * p;
const units = 0.079;
export const wallHeight = (v, p) => mix(15, v, p);
export const meshHeight = (v, p) => mix(8, v, p);
export const diameter = (v, p) => mix(80, v, p);

function partsBench({ box, tube, tag }, v) {
  for (let i = 0; i < 3; i++) {
    const x = 1.97 * (i - 1);
    box(x, 0.12, 0, 1.8, 0.16, 2.3, v === i ? teal : ink);
    box(x, 0.21, 0, 1.68, 0.045, 2.16, v === i ? '7ce6c1' : 'c1d7dc');
    tag(x, 0.25, 1.33, 'ABC'[i]);
  }
}
function bulb({ tube }, x, y, z, s, hot) {
  tube(x, y + 0.16 * s, z, 0.36 * s, 0.38 * s, ink);
  tube(x, y - 0.08 * s, z, 0.4 * s, 0.14 * s, steel);
  tube(x, y - 0.28 * s, z, 0.62 * s, 0.29 * s, hot ? gold : cream, 0.62);
  tube(x, y - 0.51 * s, z, 0.35 * s, 0.18 * s, hot ? 'ffe267' : cream, 1.77);
}
function incubator(b, n, v, p) {
  const { box, tube } = b;
  function thermometer(x, y, z, s, level) {
    box(x, y + s, z, 0.51 * s, 2 * s, 0.14 * s, cream);
    for (let i = 0; i < 10; i++)
      box(
        x + 0.135 * s,
        y + (0.46 + i * 0.148) * s,
        z + 0.077 * s,
        (i % 2 ? 0.077 : 0.15) * s,
        0.028 * s,
        0.02 * s,
        ink,
      );
    tube(x - 0.06 * s, y + 1.05 * s, z + 0.135 * s, 0.108 * s, 1.6 * s, 'c7d7df');
    tube(
      x - 0.06 * s,
      y + (0.26 + level * 0.71) * s,
      z + 0.175 * s,
      0.071 * s,
      level * 1.42 * s,
      red,
    );
    tube(x - 0.06 * s, y + 0.255 * s, z + 0.188 * s, 0.233 * s, 0.212 * s, red);
  }
  function mesh(x, y, s) {
    for (let k = -6; k <= 6; k++) {
      const r = k * 0.22 * s;
      box(x + r, y, 0, 0.026 * s, 0.03, 2.7 * s, steel);
      box(x, y + 0.01, r, 2.7 * s, 0.03, 0.026 * s, steel);
    }
    for (const k of [-1, 1]) {
      box(x + 1.36 * s * k, y, 0, 0.078, 0.071, 2.79 * s, ink);
      box(x, y, 1.36 * s * k, 2.79 * s, 0.071, 0.078, ink);
    }
  }
  function tray(x, y, z, w, d) {
    box(x, y + 0.047, z, w, 0.094, d, teal);
    box(x, y + 0.099, z, w - 0.12, 0.02, d - 0.12, '52cfea');
  }
  if (n === 1) {
    partsBench(b, v);
    tray(-1.97, 0.24, 0, 1.49, 1.29);
    box(0, 0.32, 0, 1.13, 0.18, 0.8, teal);
    thermometer(0, 0.41, 0, 1.06, 0.68);
    mesh(1.97, 0.34, 0.54);
    return;
  }
  const side = chamber.side * units,
    r = side / 2,
    base = 0.21;
  const height = (n === 0 ? wallHeight(v, p) : chamber.height) * units,
    top = base + height;
  box(0, 0.124, 0, side + 0.18, 0.16, side + 0.14, 'b47540');
  box(0, base + height / 2, -r, side, height, 0.11, 'ebc997');
  for (const k of [-1, 1]) {
    box(k * r, base + height / 2, 0, 0.11, height, side, 'dca76b');
    box(k * r, base + height / 2, r, 0.135, height, 0.09, 'aa713b');
    box(k * r, top, 0, 0.15, 0.05, side + 0.11, 'e5af73');
    for (let i = -2; i <= 2; i++)
      if (height > 0.56) box(k * r, base + 0.26, i * 0.47, 0.125, 0.13, 0.13, ink, 1, Math.PI / 2);
  }
  if (n <= 2) {
    const x = 2.04;
    box(x, 1.58, 1.19, 0.32, 3.06, 0.088, 'f1ce76');
    for (let i = 0; i <= 35; i++)
      box(x + (i % 5 ? 0.072 : 0), base + units * i, 1.25, i % 5 ? 0.12 : 0.27, 0.017, 0.02, ink);
    const y = n === 0 ? top : base + units * meshHeight(v, p);
    box(x, y, 1.285, 0.43, 0.064, 0.07, red);
    box(1.78, y, 1.28, 0.3, 0.034, 0.035, red);
    if (n === 0) return;
  }
  tray(0, base, 0.55, 2.38, 1.25);
  const deck = base + (n === 2 ? meshHeight(v, p) : chamber.clearance) * units;
  mesh(0, deck, 1);
  if (n === 2) return;
  for (let i = 0; i < 6; i++) {
    const x = ((i % 3) - 1) * 0.65,
      z = i < 3 ? -0.47 : 0.43;
    const color = ['fff2d9', 'f2c895', 'ffe6bd'][i % 3];
    const widths = [0.105, 0.36, 0.46, 0.47, 0.43, 0.37, 0.27, 0.11];
    for (let j = 1; j < widths.length; j++) {
      tube(
        x,
        deck + 0.04 + (j - 0.5) * 0.085,
        z,
        widths[j - 1],
        0.085,
        color,
        widths[j] / widths[j - 1],
      );
    }
  }
  const lid = top + 0.07 + (n === 3 ? 0.58 * (1 - p) : 0);
  // The cutaway keeps a clear view of the suspended bulb and the viewing panel.
  for (const sign of [-1, 1]) {
    box(0, lid, sign * 1.31, side + 0.22, 0.14, 0.67, 'c58d54');
    box(sign * 1.32, lid, 0, 0.74, 0.14, 1.96, 'c58d54');
  }
  box(0, lid, 0, 1.94, 0.047, 1.96, steel, -1, 0, 0, 0.2);
  for (const k of [-1, 1]) {
    box(k * 0.964, lid + 0.07, 0, 0.06, 0.05, 2, ink);
    box(0, lid + 0.07, k * 0.97, 2, 0.05, 0.06, ink);
  }
  const cooling = n === 4 && v === 1;
  bulb(b, -0.67, lid - 0.27, -1.18, 1.18, !cooling);
  thermometer(1.14, deck + 0.04, 0.72, 0.86, n === 4 ? 0.58 + 0.32 * (cooling ? 1 - p : p) : 0.58);
  box(-2.21, 0.19, 0.45, 0.96, 0.28, 1.06, ink);
  tube(-2.21, 0.422, 0.45, 0.61, 0.19, teal);
  box(-2.21, 0.526, 0.45, 0.08, 0.04, 0.42, cream, -1, 0, 0.64);
}

const guideRing = 1.28;
// Four staggered groups of five. Use the same positions for the counters and the drawing.
const rings = [
  [0.37, 0.68, 0.93, 1.14],
  [0.43, 0.79, 1.11, 1.57],
  [0.52, 1.04, 1.48, 1.88],
  [0.9, 1.4, 1.68, 1.92],
  [1.39, 1.57, 1.77, 1.94],
];
export function flock(n, v, p = 1) {
  const from = n === 2 ? 2 : n === 3 ? 0 : 4,
    to = n === 2 ? 0 : n === 3 ? 4 : v;
  return Array.from({ length: 20 }, (_, i) => {
    const row = Math.floor(i / 5);
    const r = mix(rings[from][row], rings[to][row], p);
    const a =
      (((i % 5) + [0, 0.5, 0.24, 0.76][row]) * tau) / 5 + 0.17 + 0.05 * Math.sin(i + Math.PI * p);
    return {
      x: r * Math.sin(a),
      z: r * Math.cos(a),
      heading: a + (n === 2 ? Math.PI : 0),
      inside: r < guideRing,
    };
  });
}
function chick({ tube, box }, x, z, a, i) {
  const dx = Math.sin(a),
    dz = Math.cos(a);
  const shade = i % 3 === 0 ? 'ffd782' : 'ffbf34';
  const y = 0.135;
  tube(x, y + 0.113, z, 0.24, 0.15, shade, 1.32);
  tube(x, y + 0.23, z, 0.317, 0.09, shade, 0.67);
  const hx = x + 0.1 * dx,
    hz = z + 0.1 * dz;
  tube(hx, y + 0.294, hz, 0.235, 0.139, 'ffda65', 1.07);
  tube(hx, y + 0.392, hz, 0.251, 0.061, 'ffe281', 0.56);
  for (const k of [-1, 1]) {
    tube(
      hx + 0.085 * dx + k * 0.083 * dz,
      y + 0.333,
      hz + 0.085 * dz - k * 0.083 * dx,
      0.037,
      0.04,
      '231d21',
    );
    box(
      x + k * 0.142 * dz,
      y + 0.172,
      z - k * 0.142 * dx,
      0.068,
      0.116,
      0.184,
      'ffec9b',
      0.76,
      0,
      a,
    );
  }
  box(
    hx + 0.148 * dx,
    y + 0.29,
    hz + 0.148 * dz,
    0.103,
    0.115,
    0.091,
    'e5681c',
    0.06,
    -Math.PI / 2,
    a - Math.PI / 2,
  );
}
function brooder(b, n, v, p) {
  const { box, tube } = b;
  if (n === 1) {
    partsBench(b, v);
    tube(-1.97, 0.33, 0, 1.46, 0.18, red);
    tube(-1.97, 0.44, 0, 1.32, 0.07, 'd99b42');
    tube(-1.97, 0.92, 0, 0.69, 1.05, cream, 1.35);
    tube(-1.97, 1.47, 0, 1.04, 0.11, red);
    tube(-1.97, 1.54, 0, 0.28, 0.13, ink);
    bulb(b, 0, 1.51, 0, 1.43, true);
    tube(0, 1.65, 0, 1.44, 0.445, teal, 0.39);
    tube(0, 2.01, 0, 0.42, 0.31, ink);
    tube(1.97, 0.34, 0, 1.5, 0.21, '1f67aa');
    tube(1.97, 0.457, 0, 1.35, 0.043, '5bdafb');
    tube(1.97, 0.936, 0, 0.95, 1.04, '65c8f4');
    tube(1.97, 1.55, 0, 0.95, 0.23, cream, 0.62);
    tube(1.97, 1.71, 0, 0.56, 0.105, '1f67aa');
    return;
  }
  const r = n === 0 ? diameter(v, p) / 50 : (2 * penRadius) / 50;
  tube(0, -0.112, 0, 5.66, 0.255, ink);
  tube(0, 0.026, 0, 5.58, 0.068, 'bcd7dc');
  tube(0, 0.095, 0, 2 * r, 0.076, 'e6b873');
  for (let i = 0; i < 48; i++) {
    const a = (i * tau) / 48,
      s = Math.sin(a),
      c = Math.cos(a);
    const h = c > 0 ? 0.22 : 0.83;
    box(s * r, 0.133 + h / 2, c * r, r * 0.134, h, 0.063, 'ae7040', -1, 0, a);
    box(s * r, 0.135 + h, c * r, r * 0.134, 0.048, 0.073, teal, -1, 0, a);
    const radius = n === 0 ? (2 * penRadius) / 50 : guideRing;
    box(
      s * radius,
      n === 0 ? 0.162 : 0.14,
      c * radius,
      radius * 0.075,
      0.022,
      0.043,
      ink,
      -1,
      0,
      a,
    );
  }
  if (n === 0) {
    box(0, 0.217, 0, r * 2, 0.075, 0.102, cream);
    for (const x of [-r, 0, r]) box(x, 0.251, 0, 0.065, 0.083, 0.38, red);
    tube(0, 0.34, 0, 0.132, 0.21, ink);
    return;
  }
  // Rear support leaves the front of the pen unobstructed.
  tube(0, 1.42, -r, 0.095, 2.67, ink);
  box(0, 2.75, -r / 2, 0.1, 0.095, r + 0.05, ink);
  tube(0, 2.57, 0, 0.076, 0.37, ink);
  const level = mix(n === 2 ? 2 : n === 3 ? 0 : 4, n === 2 ? 0 : n === 3 ? 4 : v, p);
  tube(0, 2.29, 0, 0.36, 0.28, ink);
  tube(0, 2, 0, 1.05, 0.34, teal, 0.32);
  tube(0, 1.832, 0, 1.08, 0.06, level > 2 ? red : gold);
  tube(0, 1.71, 0, 0.24, 0.23, level > 2 ? 'ff8537' : 'ffdc71', 1.3);
  tube(0, 0.136, 0, 1.05 + 0.47 * level, 0.006, level > 2 ? 'f39547' : 'ffcd73');
  // Inner markings sit above the light patch.
  flock(n, v, p).forEach(({ x, z, heading }, i) => chick(b, x, z, heading, i));
}

export function poultryModel(id, n = 0, v = 0, angle = 0, p = 1) {
  const b = bench(angle + 0.39, id === 22 && n !== 1);
  if (id === 21) incubator(b, n, v, p);
  else brooder(b, n, v, p);
  return { parts: b.parts, pins: b.pins };
}
