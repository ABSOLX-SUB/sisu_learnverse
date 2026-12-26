import { worktop } from './worktop.js';
import { rotation, resistance } from './machines.js';

const ink = '172e43',
  steel = '91a9ba',
  light = 'd9e7e7',
  blue = '206184',
  teal = '128781',
  gold = 'ffbd35',
  copper = 'd86c32',
  mint = '51f4bd',
  red = 'f35f41',
  pi = Math.PI;
export function sockets(id) {
  if (id === 36) return [0.02, 1.47].flatMap((z) => [-1.8, 0, 1.8].map((x) => [x, 0.32, z]));
  if (id === 37 || id === 41) return [-1.34, 1.34].map((x) => [x, 0.34, 1.38]);
  return [];
}
export function model(id, s, done = [], v = 0) {
  const p = worktop('1b344b', steel, '355169');
  const box = (x, y, z, w, h, d, c, tilt = 0) => p.push([x, y, z, w, h, d, c, -1, 0, tilt]);
  const disk = (x, y, z, d, h, c, tilt = 0) => p.push([x, y, z, d, h, d, c, 1, 0, tilt]);
  const shaft = (x, y, z, d, len, c) => disk(x, y, z, d, len, c, pi / 2);
  const lamp = (x, z, on) => {
    disk(x, 0.15, z, 0.67, 0.18, ink);
    for (let i = 0; i < 3; i++) disk(x, 0.29 + i * 0.09, z, 0.4, 0.075, steel);
    disk(x, 0.55, z, 0.49, 0.17, on ? gold : steel);
    disk(x, 0.77, z, 0.68, 0.29, on ? 'ffdf76' : light);
    p.push([x, 0.98, z, 0.68, 0.15, 0.68, on ? 'fff5c1' : light, 0.56, 0]);
  };
  // Cast motor feet, fluted casing, end bells and bearing caps. Axis runs along X.
  function motor(x, z, k, color, open = false) {
    const y = 0.055 + k;
    const ring = (a, d, l, c) => shaft(x + a * k, y, z, d * k, l * k, c);
    for (const side of [-1, 1]) {
      box(x, 0.055 + 0.1 * k, z + side * 0.57 * k, 2.2 * k, 0.2 * k, 0.41 * k, steel);
      for (const a of [-0.88, 0.88])
        disk(x + a * k, 0.055 + 0.24 * k, z + side * 0.63 * k, 0.19 * k, 0.1 * k, ink);
      box(x, 0.055 + 0.37 * k, z + side * 0.41 * k, 1.45 * k, 0.43 * k, 0.24 * k, color);
      ring(side * 1.03, 1.67, 0.19, color);
      ring(side * 1.15, 1.46, 0.07, steel);
      ring(side * 1.22, 1.25, 0.13, color);
      ring(side * 1.33, 0.71, 0.13, ink);
      ring(side * 1.41, 0.48, 0.12, steel);
      for (let i = 0; i < 6; i++)
        shaft(
          x + side * 1.3 * k,
          y + 0.51 * k * Math.cos((i * pi) / 3),
          z + 0.51 * k * Math.sin((i * pi) / 3),
          0.096 * k,
          0.08 * k,
          light,
        );
    }
    ring(0, 0.27, 3.8, light);
    ring(0, open ? 0.86 : 1.52, 1.92, open ? steel : color);
    if (open) {
      for (let i = 0; i < 14; i++) ring(-0.8 + i * 0.122, 1.08, 0.097, i % 3 ? copper : 'f69d56');
      for (const a of [-0.55, 0.55])
        box(x + a * k, y + 0.64 * k, z, 0.86 * k, 0.38 * k, 1.06 * k, a > 0 ? red : blue);
    } else {
      for (let i = 0; i < 24; i++) {
        const angle = (i * pi) / 12;
        box(
          x,
          y + Math.sin(angle) * 0.76 * k,
          z + Math.cos(angle) * 0.76 * k,
          1.84 * k,
          0.093 * k,
          0.093 * k,
          color,
        );
      }
      box(x, y + 0.89 * k, z, 1.07 * k, 0.36 * k, 0.9 * k, color);
      box(x, y + 1.1 * k, z, 1.13 * k, 0.08 * k, 0.97 * k, steel);
      box(x, y + 1.15 * k, z, 0.59 * k, 0.03 * k, 0.33 * k, ink);
      box(x, y, z + 0.818 * k, 0.8 * k, 0.42 * k, 0.052 * k, light);
      for (let i = 0; i < 3; i++)
        box(
          x,
          y + (0.1 - i * 0.1) * k,
          z + 0.85 * k,
          (i === 0 ? 0.56 : 0.34) * k,
          0.042 * k,
          0.02 * k,
          ink,
        );
    }
  }
  if (id === 36) {
    motor(-0.8, -1, 0.67, teal);
    box(1.49, 0.48, -1.16, 1.47, 0.85, 0.71, ink);
    box(1.49, 0.93, -1.16, 1.53, 0.09, 0.76, gold);
    box(1.49, 0.54, -0.79, 1.19, 0.45, 0.04, '83b99d');
    sockets(id).forEach(([x, y, z], i) => {
      const active = s > 0 || done.includes(i);
      box(x, 0.12, z, 1.37, 0.13, 0.78, ink);
      disk(x, 0.21, z, 0.68, 0.08, steel);
      disk(x, 0.28, z, 0.57, 0.1, active ? (resistance[i] ? mint : gold) : blue);
      if (active) box(1.05 + i * 0.17, 0.54, -0.76, 0.093, resistance[i] ? 0.31 : 0.1, 0.039, ink);
    });
  } else if (id === 37 || id === 41) {
    const bits = s >= 3 ? (id === 37 ? 3 : 1) : v;
    motor(-0.38, -0.46, 1, id === 37 ? teal : blue, id === 41);
    if (id === 37) {
      shaft(-0.38, 1.88, 0.2, 0.51, 1.72, light);
      shaft(0.51, 1.88, 0.2, 0.49, 0.11, ink);
    }
    shaft(1.45, 1.055, -0.46, 1.08, 0.22, steel);
    shaft(1.59, 1.055, -0.46, 0.78, 0.11, ink);
    shaft(1.68, 1.055, -0.46 + rotation(bits) * 0.28, 0.16, 0.09, gold);
    sockets(id).forEach(([x, y, z], i) => {
      const sign = bits & (1 << i) ? -1 : 1;
      box(x, 0.15, z, 1.25, 0.19, 0.68, ink);
      box(x, 0.27, z, 1.13, 0.074, 0.56, steel);
      box(x + 0.29 * sign, 0.345, z, 0.46, 0.11, 0.48, sign > 0 ? mint : gold);
    });
  } else if (id === 38) {
    // Three colour-coded winding groups around the rotor, shown in section.
    const colors = ['f56447', 'ffba32', '25c4ba'];
    disk(0, 0.17, 0, 3.35, 0.22, ink);
    disk(0, 0.32, 0, 3.14, 0.11, steel);
    for (let i = 0; i < 6; i++) {
      const a = (i * pi) / 3,
        x = 1.19 * Math.cos(a),
        z = 1.19 * Math.sin(a);
      disk(x, 0.93, z, 0.6, 1.17, steel);
      for (let j = 0; j < 6; j++)
        disk(x, 0.53 + j * 0.14, z, 0.81, 0.11, j === 5 ? colors[i % 3] : copper);
      disk(x, 1.5, z, 0.42, 0.09, colors[i % 3]);
    }
    disk(0, 1, 0, 1.34, 1.32, blue);
    disk(0, 1.69, 0, 1.21, 0.08, light);
    disk(0, 1.89, 0, 0.42, 0.42, steel);
    disk(0.43 * Math.cos(s * 2), 1.76, 0.43 * Math.sin(s * 2), 0.21, 0.095, ink);
    for (let i = 0; i < 3; i++)
      disk(
        2.13,
        0.18,
        i - 0.99,
        0.45,
        0.24,
        colors[
          [
            [0, 1, 2],
            [0, 2, 1],
            [1, 2, 0],
          ][Math.min(s, 2)][i]
        ],
      );
  } else if (id === 39) {
    motor(-0.91, -0.23, 0.86, blue);
    shaft(1.27, 0.915, -0.23, 0.24, 1.89, steel);
    for (let i = 0; i < 5; i++)
      shaft(0.94 + i * 0.17, 0.915, -0.23, i % 2 ? 1.36 : 1.52, 0.17, i % 2 ? ink : steel);
    shaft(1.85, 0.915, -0.23, 0.73, 0.34, copper);
    box(1.26, 1.03, -1.25, 0.46, 1.96, 0.39, steel);
    box(1.26, 1.92, -0.86, 0.46, 0.32, 0.87, steel);
    box(1.26, 1.94, -0.23, 1.08, 0.44, 0.48, gold);
    box(1.26, 1.67, -0.23, 1.04, 0.13, 0.46, ink);
    box(0, 0.14, 1.23, 4.32, 0.16, 0.69, ink);
    const load = s === 0 ? 0 : s === 1 ? Math.round((v - 0.12) * 100) : 8;
    for (let i = 0; i <= 8; i++)
      box((i - 4) * 0.45, 0.25, 1.23, 0.32, 0.08, 0.42, i <= load ? (i < 6 ? mint : gold) : '426176');
  } else if (id === 40) {
    motor(-1.37, -0.39, 0.65, blue);
    motor(1.37, -0.39, 0.65, teal);
    shaft(0, 0.705, -0.39, 0.52, 0.65, ink);
    shaft(0, 0.705, -0.39, 0.55, 0.24, gold);
    box(0, 0.13, 1.17, 4.5, 0.15, 0.76, ink);
    for (let i = 0; i < 2; i++) {
      const active = i === 0 ? s === 1 || s === 2 : s >= 3;
      shaft(i * 2 - 1, 0.41, 1.17, 0.34, 1.55, steel);
      for (let j = 0; j < 10; j++)
        shaft(i * 2 - 1.52 + j * 0.116, 0.41, 1.17, 0.45, 0.088, active ? copper : light);
      disk(i * 2 - 0.18, 0.24, 1.17, 0.22, 0.11, active ? mint : blue);
    }
  } else if (id === 42) {
    for (const side of [-1, 1]) {
      const x = 1.19 * side;
      for (const y of [0.23, 1.97]) box(x, y, -0.33, 2.06, 0.35, 0.85, steel);
      for (const end of [-1, 1]) {
        const leg = x + 0.73 * end;
        box(leg, 1.08, -0.33, 0.41, 1.57, 0.51, ink);
        const n = side === end ? 12 : 3;
        for (let i = 0; i < n; i++)
          disk(leg, 1.1 + (i - (n - 1) / 2) * 0.105, -0.33, 0.87, 0.093, n === 3 ? gold : copper);
        disk(leg, 2.17, -0.33, 0.18, 0.09, ink);
      }
    }
    lamp(0, 1.17, s >= 2);
    for (let i = 0; i < 2; i++) {
      box(i * 2.72 - 1.36, 0.16, 1.14, 1.63, 0.2, 0.55, ink);
      box(i * 2.72 - 1.36, 0.28, 1.14, 1.44, 0.06, 0.37, s >= i ? mint : steel);
    }
  }
  return p;
}
