import { worktop } from './worktop.js';

// Deliberately enlarged travel and gaps for the cutaway trainers.
// The final two angles are yaw and local Z rotation (radians).
const ink = '1c3048',
  steel = '91a9ba',
  silver = 'c7d7df',
  white = 'ecf8f6',
  gold = 'ffb32e',
  coral = 'ef563f',
  blue = '258ae4',
  green = '15be94',
  dark = '38556c',
  copper = 'cc692e',
  pi = Math.PI;
export function sockets(id) {
  if (id === 10)
    return [
      [-1.22, 2.08, 0],
      [1.22, 2.08, 0],
    ];
  if (id === 14)
    return [
      [-0.74, 1.68, -0.35],
      [1.46, 1.68, -0.35],
    ];
  if (id === 15)
    return [
      [-1.45, 0.36, 1.02],
      [1.45, 0.36, 1.02],
    ];
  return [];
}
export function model(id, s, done, value) {
  const parts = worktop(ink, '9fbfc9', dark);
  const box = (x, y, z, w, h, d, c, angle = 0, tilt = 0) =>
    parts.push([x, y, z, w, h, d, c, -1, angle, tilt]);
  const disk = (x, y, z, w, h, c, top = 1, tilt = 0, yaw = 0) =>
    parts.push([x, y, z, w, h, w, c, top, yaw, tilt]);
  const axle = (x, y, z, d, len, c) => disk(x, y, z, d, len, c, 1, pi / 2);
  const socket = (n, i) => s > n || (s === n && done.includes(i));
  const line = (x, z, x2, z2, h, w, c) =>
    box(
      (x + x2) / 2,
      h,
      (z + z2) / 2,
      Math.hypot(x2 - x, z2 - z) + 0.02,
      w,
      w,
      c,
      Math.atan2(z - z2, x2 - x),
    );
  const circle = (x, y, z, r, w, h, c, n = 32, skip = 0) => {
    for (let i = skip; i < n; i++) {
      const a = (2 * pi * i) / n;
      box(x + r * Math.cos(a), y, z + r * Math.sin(a), w, h, 2 * (r + w / 2) * Math.tan(pi / n), c, -a);
    }
  };
  if (id === 10) {
    // Raised crown, open skirt and rod. Retainers are shown in an exploded view.
    disk(0, 2.88, 0, 2.6, 0.62, silver);
    for (const y of [2.72, 2.88, 3.04]) {
      disk(0, y, 0, 2.63, 0.076, ink);
      disk(0, y, 0, 2.65, 0.042, steel);
    }
    disk(0, 3.198, 0, 2.59, 0.035, silver, 0.95);
    disk(0, 3.22, 0, 2.22, 0.04, steel);
    disk(0, 3.24, 0, 0.46, 0.06, dark);
    for (const side of [-1, 1]) {
      box(side * 0.84, 2.19, 0, 0.45, 0.94, 1.26, silver);
      axle(side * 0.86, 2.08, 0, 0.98, 0.5, steel);
      axle(side * 1.12, 2.08, 0, 0.63, 0.04, ink);
      if (socket(2, side === 1 ? 1 : 0)) {
        axle(side * 1.22, 2.08, 0, 0.69, 0.09, gold);
        axle(side * 1.28, 2.08, 0, 0.42, 0.05, blue);
      }
    }
    const x = s === 0 ? -1.84 : 0;
    box(x, 1.36, 0, 0.41, 1.43, 0.36, gold);
    box(x, 1.36, 0.19, 0.2, 1.12, 0.04, copper);
    for (const [y, d] of [
      [0.64, 1.15],
      [2.08, 0.73],
    ]) {
      axle(x, y, 0, d, 0.63, gold);
      axle(x, y, 0, d * 0.63, 0.656, ink);
    }
    if (s >= 1) axle(s === 1 ? value * 0.12 : 0, 2.08, 0, 0.43, 2.4, blue);
    else axle(1.35, 0.33, 1.26, 0.51, 2.25, blue);
  }
  if (id === 11 || id === 80) {
    const mock = id === 80;
    const contact = mock || s > 1 ? 0.4 : s === 1 ? value : 0.22;
    const gap = s === 2 ? value : s > 2 ? 0.8 : mock ? 0.95 : 0.65;
    disk(-1.41, 0.23, 0, 2.28, 0.36, steel);
    disk(-1.41, 0.44, 0, 2.14, 0.12, ink);
    for (let i = 0; i < 4; i++) {
      const angle = pi * (0.25 + i * 0.5);
      const x = -1.41 + 0.94 * Math.cos(angle),
        z = 0.94 * Math.sin(angle);
      disk(x, 0.52, z, 0.16, 0.06, steel, 0.83);
      box(x, 0.55, z, 0.11, 0.012, 0.019, ink, angle);
    }
    box(-1.41, 0.75, 0, 1, 0.48, 1, gold, s ? pi / 4 : 0);
    disk(-1.41, 1.03, 0, 0.37, 0.17, steel);
    for (const side of [-1, 1]) {
      const x = -1.41 + side * (0.26 + contact * 0.8);
      box(x, 1, 0, 0.25, 1.12, 0.39, silver);
      axle(x - side * 0.12, 1.43, 0, 0.36, 0.31, coral);
    }
    const x = 1.31;
    disk(x, 0.27, 0, 0.44, 0.44, steel);
    disk(x, 0.84, 0, 0.76, 0.88, white, 0.8);
    for (let i = 0; i < 4; i++) disk(x, 0.61 + i * 0.14, 0, 0.86, 0.075, white);
    disk(x, 1.115, 0, 0.99, 0.09, silver, 0.94);
    // Three overlapping flats form a hexagonal wrench seat.
    for (let i = 0; i < 3; i++) box(x, 1.32, 0, 1.13, 0.35, 1.13 / Math.sqrt(3), steel, (pi * i) / 3);
    disk(x, 1.505, 0, 1.07, 0.047, dark);
    disk(x, 1.58, 0, 1.17, 0.11, silver);
    disk(x, 1.96, 0, 0.81, 0.72, dark);
    for (let i = 0; i < 7; i++) {
      disk(x, 1.665 + i * 0.1, 0, 0.815, 0.043, steel, 1.14);
      disk(x, 1.707 + i * 0.1, 0, 0.93, 0.043, silver, 0.88);
    }
    disk(x, 2.39, 0, 0.45, 0.24, white, 0.59);
    disk(x, 2.56, 0, 0.19, 0.18, copper);
    const h = 0.05 + (gap - 0.6) * 1.38;
    box(x - 0.36, 2.5 + h / 2, 0, 0.14, 0.43 + h, 0.22, gold);
    box(x - 0.14, 2.72 + h, 0, 0.58, 0.14, 0.22, gold);
    if (mock && s === 0) box(x + 0.06, 2.65 + value * 0.7, 0.14, 0.68, 0.025 + value * 1.38, 0.12, blue);
  }
  if (id === 12) {
    const dz = s === 1 ? value / 20 : s === 0 ? 0.2 : 0.45;
    for (const x of [-1.91, 1.91]) {
      disk(x, 0.53, -0.41, 1.75, 0.93, ink);
      disk(x, 1, -0.41, 1.66, 0.08, steel);
      disk(x, 1.09, -0.41, 1.25, 0.12, dark);
      disk(x, 1.19, -0.41, 0.47, 0.12, gold);
      for (let i = 0; i < 6; i++)
        disk(
          x + 0.44 * Math.cos((pi * i) / 3),
          1.16,
          -0.41 + 0.44 * Math.sin((pi * i) / 3),
          0.12,
          0.08,
          silver,
        );
      line(x, 0.43, 0, 0.43 - dz, 0.91, 0.16, ink);
    }
    line(-1.91, -1.25, 1.91, -1.25, 0.91, 0.16, ink);
    box(0, 1.39, 0.57 - dz, 0.19, 1, 0.21, coral);
    box(0, 1.92, 0.57 - dz, 0.77, 0.14, 0.32, gold);
    for (const [y, d, c] of [
      [0.18, 0.99, ink],
      [0.34, 0.65, steel],
      [0.53, 0.86, coral],
      [0.7, 1.24, silver],
      [0.84, 1.05, blue],
    ])
      disk(1, y, 1.31, d, 0.16, c);
    box(1, 0.7, 1.31, 1.61, 0.14, 0.38, silver);
  }
  if (id === 13) {
    for (const [k, x] of [-1.05, 1.05].entries()) {
      disk(x, 0.28, 0, 2.61, 0.44, steel);
      disk(x, 0.52, 0, 2.46, 0.11, ink);
      disk(x, 0.83, 0, 1.92, 0.6, k ? gold : blue);
      for (let i = 0; i < 12; i++) {
        const a = ((i + k * 0.5) * pi) / 6;
        box(x + Math.cos(a), 0.84, Math.sin(a), 0.26, 0.57, 0.24, k ? gold : blue, -a);
      }
      disk(x, 1.16, 0, 0.99, 0.1, dark);
      disk(x, 1.31, 0, 0.61, 0.32, silver);
      disk(x, 1.5, 0, 0.34, 0.08, ink);
    }
    for (const z of [-1.54, 1.54]) disk(0, 0.28, z, 0.6, 0.44, z < 0 ? green : coral);
    if (s > 0) {
      const v = s === 1 ? value : s === 2 ? 0.15 + value : 0.18;
      box(1.25, 1.16 + v * 0.67, 0.65, 0.54, 0.04 + v * 1.34, 1.89, coral);
      box(1.04, 1.29 + v * 1.34, 0.1, 2.69, 0.21, 0.34, silver);
    }
  }
  if (id === 14) {
    box(0, 0.32, 0, 5.22, 0.49, 1.43, steel);
    box(0, 1.01, -0.66, 5.22, 1, 0.14, silver);
    box(0, 0.55, 0.63, 5.22, 0.21, 0.14, dark);
    const shift = s === 2 ? (18 - value) * 0.036 : 0;
    for (const [i, x] of [-2.02, 0.18].entries()) {
      const p = x + shift;
      axle(p, 1, 0, 0.92, 0.66, i ? blue : coral);
      for (const offset of [-0.29, 0.29]) axle(p + offset, 1, 0, 0.99, 0.08, ink);
      for (let j = 0; j < 8; j++) axle(p + 0.43 + (j * (1.31 - shift)) / 7, 1, 0, 0.53, 0.057, silver);
      box(x + 1.28, 1.36, -0.35, 0.22, 0.54, 0.22, dark);
      if (socket(1, i)) {
        disk(x + 1.28, 1.92, -0.35, 0.81, 0.68, '56c4ca');
        disk(x + 1.28, 2.3, -0.35, 0.88, 0.12, ink);
      }
    }
    axle(-2.56 + shift, 1, 0, 0.32, 1.02, steel);
    axle(2.26, 1, 0, 1.16, 0.31, dark);
  }
  if (id === 15) {
    const flags = s >= 4 ? 2 : value;
    for (const [i, x] of [-1.45, 1.45].entries()) {
      const wire = i ? gold : blue,
        closed = flags & (1 << i);
      for (const side of [-1, 1]) {
        line(x + side * 0.79, 1.02, x + side * 0.79, -0.78, 0.18, 0.12, wire);
        line(x + side * 0.79, -0.78, x, -0.78, 0.18, 0.12, wire);
        line(x + side * 0.79, 1.02, x + side * 0.38, 1.02, 0.18, 0.12, wire);
        disk(x + side * 0.38, 0.29, 1.02, 0.22, 0.26, silver);
      }
      if (socket(1, i)) {
        const a = closed ? 0 : 0.64;
        box(
          x - 0.38 + 0.38 * Math.cos(a),
          0.43 + 0.38 * Math.sin(a),
          1.02,
          0.83,
          0.12,
          0.19,
          wire,
          0,
          a,
        );
      }
      disk(x, 0.45, -0.78, 1.12, 0.62, ink);
    }
    for (let i = 0; i < 7; i++)
      disk(-1.45, 0.74 + i * 0.11, -0.78, 0.94, 0.085, flags & 1 ? gold : copper);
    disk(-1.45, 1.49, -0.78, 1.12, 0.12, silver);
    line(-0.9, -0.78, 0.9, -0.78, 0.48, 0.12, flags & 1 ? green : steel);
    disk(1.45, 0.94, -0.78, 1.05, 0.42, flags === 3 ? gold : steel, 1.12);
    disk(1.45, 1.31, -0.78, 1.18, 0.34, flags === 3 ? 'fff693' : dark, 0.64);
    if (flags === 3) circle(1.45, 0.19, -0.78, 1, 0.09, 0.09, gold);
  }
  if (id === 72) {
    for (const [i, x] of [-1.42, 1.42].entries()) {
      disk(x, 0.43, 0, 2.21, 0.76, steel);
      disk(x, 0.84, 0, 1.94, 0.11, ink);
      circle(x, 0.93, 0, 0.8, 0.16, 0.07, gold, 32, i ? 0 : 6);
      if (i && s > 0) {
        disk(x, 1.07, 0, 1.65, 0.3, silver, 0.46);
        disk(x, 1.78, 0, 0.36, 1.15, steel);
        const y = 2.4 + (s === 1 ? value : 0.24) * 1.82;
        box(x - 0.32, y, 0, 1.21, 0.2, 0.4, gold);
      }
    }
  }
  if (id === 73) {
    const len = (s === 0 ? value : 0.25) * 8;
    disk(-1.82, 0.58, 0, 1.75, 1.06, steel);
    disk(-1.82, 1.12, 0, 1.55, 0.14, ink);
    disk(-1.82, 1.39, 0, 0.76, 0.51, silver);
    box(-1.82 + len / 2, 1.38, 0, len, 0.26, 0.3, silver);
    box(-1.82 + len, 1.38, 0, 0.62, 0.4, 0.48, coral);
    for (let i = 0; i <= 16; i++)
      box(-1.82 + i * 0.25, 0.1, 1.26, 0.04, 0.06, i % 4 ? 0.22 : 0.4, white);
    const force = s === 1 ? value : s === 2 ? 80 : 0;
    const h = 0.15 + force * 0.01;
    disk(-1.82 + len, 1.89 + h / 2, 0, 0.15, h, gold);
    disk(-1.82 + len, 1.74, 0, 0.02, 0.32, gold, 24);
    box(-1.82 + len, 0.16, 1.26, 0.12, 0.13, 0.51, coral);
  }
  return parts;
}
