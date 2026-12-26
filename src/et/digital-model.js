import { worktop } from './worktop.js';
import { digitalState } from './digital-state.js';

const ink = '18283d',
  metal = '91a9ba',
  white = 'd9e7e7',
  mint = '59ffcf',
  gold = 'ffbf38',
  red = 'e85542',
  blue = '2572af',
  green = '14736d';
export function sockets(id) {
  if (id === 52) return [-1.25, 1.25].map((x) => [x, 0.51, 1.21]);
  if ([51, 53, 83].includes(id)) return [-1.83, 0, 1.83].map((x) => [x, 0.51, 1.21]);
  return [];
}
export function model(id, s, done = [], v = 0, pulse = false) {
  const p = worktop(ink, metal, '135b56'),
    r = digitalState(id, s, v);
  const box = (x, y, z, w, h, d, c, yaw = 0, tilt = 0) => p.push([x, y, z, w, h, d, c, -1, yaw, tilt]);
  const disk = (x, y, z, d, h, c, top = 1) => p.push([x, y, z, d, h, d, c, top, 0]);
  const track = (x, z, a, b, c = '80ba8e') => {
    box((x + a) / 2, 0.075, z, Math.abs(x - a) + 0.055, 0.027, 0.055, c);
    box(a, 0.075, (z + b) / 2, 0.055, 0.027, Math.abs(z - b) + 0.055, c);
    for (const [u, w] of [
      [x, z],
      [a, b],
    ])
      disk(u, 0.088, w, 0.16, 0.045, 'd19354');
  };
  function chip(x, z, k = 1) {
    for (const side of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const a = x + (0.44 * i - 0.66) * k;
        box(a, 0.32 * k, z + 0.59 * k * side, 0.13 * k, 0.08 * k, 0.42 * k, white);
        box(a, 0.18 * k, z + 0.76 * k * side, 0.13 * k, 0.29 * k, 0.09 * k, metal);
      }
    box(x, 0.44 * k, z, 1.87 * k, 0.52 * k, 1.1 * k, ink);
    disk(x - 0.66 * k, 0.71 * k, z + 0.28 * k, 0.16 * k, 0.028 * k, metal);
    for (let i = -1; i <= 1; i++)
      box(x, 0.71 * k, z + i * 0.159 * k, (i ? 0.54 : 0.86) * k, 0.02 * k, 0.06 * k, metal);
  }
  function light(x, z, on, k = 1, hue = mint) {
    disk(x, 0.07 + 0.09 * k, z, 0.71 * k, 0.18 * k, ink);
    disk(x, 0.07 + 0.27 * k, z, 0.61 * k, 0.19 * k, metal);
    disk(x, 0.07 + 0.51 * k, z, 0.52 * k, 0.32 * k, on ? hue : '30465a');
    disk(x, 0.07 + 0.738 * k, z, 0.52 * k, 0.14 * k, on ? hue : '39546a', 0.63);
    disk(x, 0.07 + 0.818 * k, z, 0.32 * k, 0.04 * k, on ? 'fff9d1' : '597285', 0.58);
  }
  for (const [i, [x, , z]] of sockets(id).entries()) {
    const on = r.bits & (1 << i);
    track(x, z, x, 0.24, on ? mint : metal);
    box(x, 0.155, z, 1.27, 0.17, 0.9, ink);
    box(x, 0.26, z, 1.1, 0.07, 0.74, metal);
    box(x, 0.31, z, 0.92, 0.046, 0.56, ink);
    box(
      x + (on ? 0.22 : -0.22),
      0.43,
      z,
      0.5,
      0.21,
      0.53,
      on ? mint : i === 0 && id === 52 ? red : gold,
    );
  }
  if (id === 51) {
    for (const [i, x] of [-1.75, 0, 1.75].entries()) {
      const angle = r.bits & (1 << i) ? -1.22 : 0;
      for (const side of [-1, 1]) box(x + side * 0.64, 0.89, -0.94, 0.135, 1.68, 0.27, white);
      box(x, 1.77, -0.94, 1.42, 0.16, 0.29, white);
      const door = (u, z, y, w, h, d, c) =>
        box(
          x - 0.55 + Math.cos(angle) * u + Math.sin(angle) * z,
          y,
          -0.94 - Math.sin(angle) * u + Math.cos(angle) * z,
          w,
          h,
          d,
          c,
          angle,
        );
      door(0.55, 0, 0.88, 1.1, 1.55, 0.11, blue);
      door(0.55, 0.065, 1.18, 0.79, 0.54, 0.038, '97dcec');
      door(0.93, 0.114, 0.78, 0.14, 0.14, 0.15, gold);
    }
    box(0, 1.93, -0.94, 0.89, 0.15, 0.32, ink);
    box(0, 2.08, -0.94, 0.74, 0.19, 0.25, r.y ? red : '542f3f');
  } else if (id === 52) {
    chip(-1.41, -0.54, 0.83);
    chip(0.83, -0.54, 0.83);
    light(2.18, -0.67, (r.bits & 4) !== 0, 1.21);
    const c = r.bits & 4 ? mint : gold;
    track(1.37, -0.99, 1.37, -1.57, c);
    track(1.37, -1.57, -2, -1.08, c);
    track(-0.87, -0.11, 0.34, 0.12);
  } else if (id === 53 || id === 83) {
    chip(-1.68, -0.59, 0.77);
    chip(0.05, -0.59, 0.77);
    track(-1.22, -1.18, -0.4, -1.16);
    track(0.52, -1.17, 1.88, -0.69);
    light(-0.8, 0.19, !r.quiz && r.x, 0.64);
    disk(1.83, 0.26, -0.59, 1.12, 0.41, ink);
    for (let j = 0; j < 3; j++) disk(1.83, 0.49 + j * 0.102, -0.59, 0.72, 0.085, metal);
    const c = r.quiz ? '476179' : r.y ? 'ffdf68' : 'bed2da';
    disk(1.83, 0.9, -0.59, 0.73, 0.34, c, 1.59);
    disk(1.83, 1.29, -0.59, 1.16, 0.45, c);
    disk(1.83, 1.65, -0.59, 1.16, 0.27, c, 0.58);
    disk(1.83, 1.81, -0.59, 0.68, 0.06, r.y && !r.quiz ? 'fffacb' : c, 0.38);
  } else if (id === 54) {
    box(-0.49, 0.99, -1.04, 3.49, 1.88, 1.05, metal);
    box(-0.49, 1, -0.49, 3.33, 1.68, 0.1, ink);
    box(-0.83, 1, -0.423, 2.34, 1.38, 0.05, '092836');
    for (let i = 0; i < 5; i++) box(-0.83, 0.46 + i * 0.27, -0.391, 2.27, 0.013, 0.018, '245063');
    for (const y of [0.58, 1.32])
      p.push([0.76, y, -0.36, 0.39, 0.29, 0.39, y > 1 ? gold : white, 1, Math.PI / 2, Math.PI / 2]);
    const span = r.single ? 1800 : 650;
    let prev = 0,
      from = 0;
    for (let i = 1; i <= 100; i++) {
      const ms = (span * i) / 100;
      const next = Number(r.single ? ms >= 200 && ms < 200 + r.width : ms % r.period < r.high);
      if (next !== prev || i === 100) {
        box(
          -1.95 + 0.0112 * (i + from),
          0.62 + prev * 0.75,
          -0.364,
          0.0224 * (i - from),
          0.053,
          0.03,
          mint,
        );
        if (next !== prev) box(-1.95 + 0.0224 * i, 1, -0.364, 0.047, 0.8, 0.03, mint);
        prev = next;
        from = i;
      }
    }
    chip(-0.46, 0.85, 0.89);
    disk(1.89, 0.73, -0.97, 0.77, 1.32, blue);
    disk(1.89, 1.42, -0.97, 0.76, 0.07, white);
    box(1.89, 1.47, -0.97, 0.5, 0.04, 0.055, ink);
    box(1.89, 1.47, -0.97, 0.055, 0.04, 0.5, ink);
    light(-1.99, 0.91, pulse, 1.06, gold);
    disk(1.75, 0.25, 0.89, 0.94, 0.37, ink);
    disk(1.75, 0.51, 0.89, 0.7, 0.2, r.single ? red : gold);
    if (!r.single) box(1.75, 0.62, 0.89, 0.58, 0.045, 0.066, ink, (Math.PI * (r.cap - 10)) / 20);
  } else if (id === 55) {
    for (const [index, count] of [r.binary, r.decimal].entries()) {
      const z = index * 1.68 - 0.85;
      chip(-1.66, z, 0.84);
      for (let i = 0; i < 4; i++) {
        const x = -0.26 + 0.82 * i;
        track(-1.14, z - 0.61 + i * 0.08, x, z);
        light(x, z, count & (8 >> i), 1, index ? gold : mint);
      }
    }
  } else if (id === 56) {
    for (const x of [-1.22, 1.22]) chip(x, -0.73, 0.94);
    for (let i = 0; i < 10; i++) {
      const x = -2.26 + i * 0.5;
      track(x, 0.26, x, 0.49);
      light(x, 0.49, true, 0.56);
      light(x, 1.32, i < r.divisor, 0.56, gold);
    }
  }
  return p;
}
