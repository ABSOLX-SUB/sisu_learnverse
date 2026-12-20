import { bench } from './bench.js';

const ink = '20394e',
  metal = '91a9ba',
  mint = '19bcaa',
  sun = 'ffc044',
  clay = 'c45131',
  white = 'f2fcfa',
  aqua = '52d8e3';
export const trackX = [-0.51, 0, 0.52, 0.03, -0.42, 0.06, 0.35];
export function aquaModel(id, n = 0, v = 0, angle = 0, p = 1) {
  const { parts, pins, box, tube, tag } = bench(angle + 0.37);
  const tri = [-1.94, 0, 1.94];
  function mark(i, x, y, z) {
    tag(x, y, z, 'ABC'[i]);
    if (v === i && (id !== 19 || n === 1)) tube(x, 0.09, z, 0.55, 0.08, mint);
  }
  function leaves(x, y, z, size, bad = false) {
    for (let i = -2; i <= 2; i++) {
      const h = size * (1 - 0.115 * Math.abs(i)),
        tilt = -i * 0.33;
      box(
        x - 0.5 * h * Math.sin(tilt),
        y + 0.5 * h * Math.cos(tilt),
        z + 0.055 * i,
        0.19 * size,
        h,
        0.1 * size,
        bad ? 'dca243' : ['198767', '6bc743', '25a85a', '97cc32', '207c55'][i + 2],
        0.035,
        tilt,
      );
    }
  }
  function tank(x, w, d, h, level) {
    const rim = 0.055;
    box(x, 0.13, 0, w, 0.17, d, ink);
    box(x, 0.23, 0, w - 0.08, 0.05, d - 0.08, '80c6ca');
    for (const sign of [-1, 1]) {
      box(x, h + 0.26, (sign * d) / 2, w, rim, rim, metal);
      box(x + (sign * w) / 2, h + 0.26, 0, rim, rim, d, metal);
      for (const side of [-1, 1])
        box(x + (sign * w) / 2, 0.25 + h / 2, (side * d) / 2, 0.042, h, 0.042, '85a9ae');
    }
    if (level > 0) {
      box(x, 0.25 + level / 2, 0, w - 0.03, level, d - 0.03, aqua, -1, 0, 0, 0.19);
      box(x, 0.25 + level, d / 2, w, 0.027, 0.021, '36baca');
    }
  }
  function fish(x, y, z, s) {
    const body = (dx, dy, w, h, d, c, k = 1, tilt = -Math.PI / 2) =>
      box(x + s * dx, y + s * dy, z, w * s, h * s, d * s, c, k, tilt);
    body(-0.46, 0, 0.5, 0.32, 0.13, 'ff7134', 0.13);
    body(-0.12, 0, 0.13, 0.51, 0.12, 'ff8f29', 1, 0.76);
    body(-0.17, 0, 0.21, 0.38, 0.18, 'f68020', 2.35);
    body(0.16, 0, 0.51, 0.31, 0.36, sun, 0.61);
    body(0.34, 0, 0.31, 0.08, 0.22, 'ffa229', 0.15);
    for (const side of [-1, 1]) {
      tube(x + 0.2 * s, y + 0.046 * s, z + side * 0.145 * s, 0.12 * s, 0.114 * s, white);
      tube(x + 0.217 * s, y + 0.05 * s, z + side * 0.185 * s, 0.069 * s, 0.08 * s, ink);
    }
  }
  if (id === 17) {
    const h = 2.28,
      water = ((n === 0 ? v * p : n === 2 ? 2 + (v - 2) * p : 4) * h) / 6;
    tank(0, 5.2, 2.39, h, water);
    for (let i = 0; i <= 6; i++)
      box(
        -2.36,
        0.26 + (i * h) / 6,
        1.21,
        i % 2 ? 0.19 : 0.38,
        0.033,
        0.035,
        i === Math.round((water * 6) / h) ? sun : ink,
      );
    for (let i = 0; i < 36; i++)
      tube(
        -2.28 + (i % 9) * 0.56,
        0.304,
        (Math.floor(i / 9) - 1.5) * 0.52,
        0.29 + (i % 3) * 0.064,
        0.137,
        ['daa365', 'f0ca8c', '878579', 'b2a28e'][i % 4],
        0.7,
      );
    if (n > 0) {
      leaves(-1.75, 0.34, -0.19, 1.37);
      leaves(-1.23, 0.34, 0.42, 0.76);
      leaves(1.15, 0.34, -0.54, 1.04);
      box(1.97, 1, -0.43, 0.63, 1.38, 0.64, ink);
      for (let i = 0; i < 6; i++) box(1.97, 0.57 + 0.145 * i, -0.09, 0.47, 0.045, 0.07, '6c91a0');
      box(1.97, 1.68, -0.43, 0.68, 0.19, 0.68, mint);
      box(0.81, 2.74, -1.09, 1.14, 0.39, 0.63, ink);
      box(0.81, 2.95, -1.09, 0.9, 0.064, 0.44, mint);
      tube(0.03, 2.05, -0.92, 0.079, 1.35, white);
      box(0.36, 2.7, -0.92, 0.69, 0.082, 0.082, white);
      tube(0.03, 0.92, -0.92, 0.079, 0.97, white);
      box(0.03, 0.47, -0.34, 0.08, 0.08, 1.18, white);
      tube(0.03, 0.49, 0.39, 0.54, 0.21, '667682');
      for (let i = 0; i < 9; i++) {
        const u = (i / 9 + p) % 1;
        tube(
          0.04 + 0.14 * Math.sin(14 * u),
          0.62 + u * Math.max(0, water - 0.43),
          0.39,
          0.069 + 0.07 * u,
          0.076 + 0.046 * u,
          i % 2 ? white : aqua,
        );
      }
      if (n === 1) tri.forEach((x, i) => mark(i, x, 0.53, 1.31));
      if (n >= 3) {
        const y = water + 0.25 + (n === 4 ? 0.36 * (1 - p) : 0);
        // Floating bag and two temperature indicators.
        for (const [x, temp] of [
          [-1.26, n === 4 ? 23 + 4 * p : 23],
          [1.16, 27],
        ]) {
          const fill = (temp - 18) * 0.096;
          tube(x, 1.37, 0.81, 0.105, 1.1, white, 1, 0.1);
          tube(x, 0.82 + fill / 2, 0.81, 0.078, fill, clay);
          tube(x, 0.82, 0.81, 0.16, 0.15, clay);
        }
        tube(-0.63, y - 0.05, 0.04, 1.09, 1.03, white, 0.87, 0.11);
        tube(-0.63, y + 0.6, 0.04, 0.95, 0.28, white, 0.15, 0.19);
        tube(-0.63, y + 0.77, 0.04, 0.24, 0.09, clay);
        fish(-0.56, y - 0.24, 0.07, 0.8);
      }
    }
  }
  if (id === 18) {
    if (n < 4) {
      box(-0.55, 0.21, 0, 3.58, 0.34, 2.62, ink);
      box(-0.55, 0.414, 0, 3.51, 0.088, 2.57, metal);
      box(-0.55, 0.47, 1.07, 1.43, 0.046, 0.38, '2c6975');
      const mass = n === 0 ? (p < 0.55 ? 12 : 0) : n === 1 ? v * p : n === 2 ? 10 + v * p : 50;
      for (let i = 0; i < 10; i++)
        box(
          -1.13 + 0.128 * i,
          0.5,
          1.07,
          0.09,
          0.02,
          0.22,
          i < mass / 5 ? (mass > 50 ? clay : mint) : '234554',
        );
      for (let i = 0; i < 2; i++) tube(0.44 + 0.32 * i, 0.51, 1, 0.23, 0.11, i ? sun : mint);
      tube(-0.55, 0.56, -0.23, 1.95, 0.19, 'c7d7df');
      tube(-0.55, 1.13, -0.23, 1.62, 0.97, white, 1.63, 0.1);
      // A narrow rim keeps the transparent weighing bowl legible.
      for (let i = 0; i < 36; i++) {
        const a = (i * Math.PI) / 18;
        box(
          -0.55 + 1.31 * Math.sin(a),
          1.61,
          -0.23 + 1.31 * Math.cos(a),
          0.24,
          0.05,
          0.05,
          '9fbfc9',
          -1,
          0,
          a,
        );
      }
      const binder = n === 1 ? v * p : 10,
        other = n === 2 ? v * p : 40;
      if (n > 0 && binder)
        tube(-0.55, 0.68 + binder * 0.005, -0.23, 1.6, binder * 0.01, 'ffdb8c', 1 + binder * 0.006);
      if (n >= 2 && other)
        tube(-0.55, 0.78 + other * 0.005, -0.23, 1.75, other * 0.01, 'b65a2f', 1 + other * 0.0056);
      if (n === 3) {
        for (let i = 0; i < 23; i++) {
          const a = i * 2.4 + 6 * p,
            r = 0.82 * Math.sqrt(i / 23);
          tube(
            -0.55 + Math.cos(a) * r,
            1.184,
            -0.23 + Math.sin(a) * r,
            0.17,
            0.043,
            i % 2 ? 'f6c977' : 'df8d56',
          );
        }
        box(
          -0.15 + 0.28 * Math.cos(6 * p),
          1.97,
          -0.23 + 0.26 * Math.sin(6 * p),
          0.14,
          1.86,
          0.14,
          'cf7a36',
          1,
          -0.43,
        );
      }
      for (let i = 0; i < 2; i++) {
        const z = i ? -0.66 : 0.66;
        tube(2.02, 0.64, z, 1.04, 1.19, white, 1, 0.12);
        tube(
          2.02,
          0.095 + (0.97 - i * 0.27) / 2,
          z,
          0.989,
          0.97 - i * 0.27,
          i ? 'b65a2f' : 'ffdb8c',
        );
        tube(2.02, 1.27, z, 1.11, 0.16, i ? ink : mint);
      }
    } else
      tri.forEach((x, i) => {
        box(x, 0.26, 0, 1.74, 0.4, 2.24, ink);
        box(x, 0.47, 0, 1.63, 0.05, 2.13, 'ffeac4');
        const count = [3, 4, 7][i];
        for (let k = 0; k < count * count; k++) {
          const r = i === 1 ? 0.13 + (k % 3) * 0.089 : 1.21 / count;
          tube(
            x + (((k % count) + 0.5) / count - 0.5) * 1.51,
            0.5 + r / 3,
            ((Math.floor(k / count) + 0.5) / count - 0.5) * 1.96,
            r,
            r * 0.68,
            k % 2 ? 'ba632f' : 'd28a40',
            0.86,
          );
        }
        mark(i, x, 0.33, 1.34);
      });
  }
  if (id === 19) {
    tri.forEach((x, i) => {
      tank(x, 1.74, 1.81, 2.57, 2.33);
      const color = [clay, 'f68c18', '6651bb'][i];
      const last = n === 0 ? v * p : 6 * p;
      const pos = (j) => {
        if (n === 3) return [x - 0.55 + j * 0.18, 1.45];
        if (i === 0) return [x, 2.32 - j * 0.288];
        if (i === 2) return [x, 1.53];
        return [x + trackX[j], 2.32 - j * 0.252];
      };
      for (let j = 0; j <= 6; j++) {
        const [a, b] = pos(j);
        tube(a, b, 0, 0.09, 0.09, j <= last ? ink : white);
      }
      const [a, b] = pos(Math.floor(last)),
        [c, d] = pos(Math.ceil(last)),
        f = last % 1;
      const cx = a + (c - a) * f,
        cy = b + (d - b) * f;
      tube(cx, cy, 0, 0.231, 0.192, color, 0.78);
      if (i === 1)
        for (const k of [-1, 1])
          box(cx + 0.103 * k, cy + 0.08, 0, 0.03, 0.24, 0.03, color, 1, -k * 0.72);
      mark(i, x, 0.235, 1.29);
    });
  }
  if (id === 20) {
    if (n === 0)
      tri.forEach((x, i) => {
        tube(x, 0.22, 0, 1.29, 0.33, '1e8787', 1.14);
        tube(x, 0.398, 0, 1.37, 0.04, '563f2f');
        leaves(x, 0.41, 0, (i === 2 ? 0.54 : 1.86) * (0.88 + 0.12 * p), i === 1);
        if (i === 2) box(x + 0.26, 0.75, 0, 0.077, 0.75, 0.077, '7baf36', 1, -0.25);
        mark(i, x, 0.28, 1.16);
      });
    else if (n === 2) {
      for (let k = -2; k <= 2; k++) {
        tube(k * 0.134, 0.87, 0, 0.102, 1.61, '469954');
        leaves(k * 0.37, 1.29, 0, 1.25 - 0.12 * Math.abs(k));
      }
      tube(0, 0.42, 0, 0.92 * p + 0.08, 0.73, white);
      tube(0, 0.43, 0, 1.08, 0.74, mint, 1, 0.15);
      tube(0, 0.85, 0, 0.95, 0.106, sun);
    } else {
      const count = n === 4 ? 7 : Math.round(v * p);
      box(0, 0.16, 0, 5.57, 0.22, 3.08, 'bd8958');
      box(0, 0.29, 0, 5.32, 0.07, 2.83, white);
      for (const k of [-1, 1]) {
        box(k * 2.74, 0.44, 0, 0.12, 0.56, 3.09, 'e3ad6d');
        box(0, 0.44, k * 1.47, 5.47, 0.56, 0.12, 'e3ad6d');
      }
      for (let i = 0; i < count; i++) {
        const x = ((i % 5) - 2) * 1.04,
          z = i < 5 ? -0.7 : 0.7;
        tube(x, 0.6, z, 0.61, 0.54, white);
        tube(x, 0.77, z, 0.64, 0.117, mint);
        leaves(x, 0.86, z, 0.83);
        if (n === 4) box(x, 1.01, z + 0.33, 0.45, 0.26, 0.035, sun, -1, -0.15);
      }
      if (n === 4) box(0, 2.67 - 0.65 * p, -0.13, 5.58, 0.14, 3.11, white, -1, 0, 0, 0.09);
    }
  }
  return { parts, pins };
}
