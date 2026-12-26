import { worktop } from './worktop.js';

const ink = '1b344a',
  metal = '91a9ba',
  bright = 'd9e7e7',
  dark = '466079',
  amber = 'ffb729',
  rust = 'c45131',
  teal = '138882';
const pi = Math.PI;
export function sockets(id) {
  switch (id) {
    case 31:
      return [
        [-1.4, 0.35, 0],
        [1.8, 0.35, 0],
      ];
    case 33:
      return [-1, 0, 1].map((z) => [-0.74 * z, 0.76, z]);
    case 34:
      return [
        [-1.15, 1.28, 0],
        [1.15, 1.28, 0],
      ];
    case 35:
      return [-1.5, 1.5].map((x) => [x, 0.71, -0.76]);
    case 67:
      return [
        [-1.93, 0.2, 1.2],
        [-1.23, 0.44, -0.4],
        [0.43, 1.55, -0.68],
        [1.91, 0.21, 0.76],
      ];
    default:
      return [];
  }
}
export function model(id, s, done, v) {
  const p = worktop(ink, metal, '35516b');
  const box = (x, y, z, w, h, d, c, yaw = 0, tilt = 0) => p.push([x, y, z, w, h, d, c, -1, yaw, tilt]);
  const round = (x, y, z, w, h, c, tilt = 0, yaw = 0, top = 1) =>
    p.push([x, y, z, w, h, w, c, top, yaw, tilt]);
  const shaft = (x, y, z, d, l, c) => round(x, y, z, d, l, c, pi / 2);
  const pin = (x, y, z, c = amber) => {
    round(x, y, z, 0.21, 0.1, c);
    box(x, y + 0.053, z, 0.14, 0.012, 0.03, ink, 0.5);
  };
  const has = (stage, index) => s > stage || (s === stage && done.includes(index));
  const strip = (a, b, y, w, h, c) => {
    const [x, z] = a,
      dx = b[0] - x,
      dz = b[1] - z;
    box(x + dx / 2, y, z + dz / 2, Math.hypot(dx, dz) + 0.013, h, w, c, -Math.atan2(dz, dx));
  };
  const arc = (x, z, r, from, to, n, y, w, h, col) => {
    const pt = (a) => [x + r * Math.cos(a), z + r * Math.sin(a)];
    for (let k = 0; k < n; k++)
      strip(pt(from + ((to - from) * k) / n), pt(from + ((to - from) * (k + 1)) / n), y, w, h, col);
  };
  if (id === 31) {
    if (s < 3) {
      box(0, 0.17, 0, 4.59, 0.19, 2.34, metal);
      if (s > 0) {
        const z = 1.17 - 0.045 * (s === 1 ? v : 1);
        for (const side of [-1, 1]) {
          box(0, 0.27, z * side, 4.51, 0.018, 0.026, rust);
          box(2.25 * side, 0.27, 0, 0.026, 0.018, 2.27, rust);
        }
        box(0, 0.275, 0, 4.5, 0.019, 0.024, ink);
        arc(-1.4, 0, 0.64, 0, 2 * pi, 32, 0.28, 0.03, 0.02, ink);
        sockets(id).forEach(([x], i) => {
          box(x, 0.278, 0, 0.023, 0.025, 0.61, ink);
          if (has(2, i)) pin(x, 0.33, 0);
        });
      }
    } else {
      arc(-1.4, 0, 0.72, 0, 2 * pi, 32, 0.185, 0.35, 0.22, bright);
      box(0.71, 0.18, 0, 2.82, 0.2, 0.68, metal);
      arc(1.94, 0, 0.23, -pi / 2, pi / 2, 12, 0.185, 0.22, 0.22, metal);
      box(0.66, 0.31, 0, 1.87, 0.046, 0.41, teal);
      box(-0.94, 0.18, 0, 0.19, 0.21, 0.66, bright);
      if (s > 3) {
        round(-1.4, 0.18, 0, 0.8, 0.245, rust);
        round(-1.4, 0.33, 0, 0.72, 0.065, amber);
        for (let i = 0; i < 18; i++)
          box(
            -1.4 + 0.4 * Math.cos((i * pi) / 9),
            0.19,
            0.4 * Math.sin((i * pi) / 9),
            0.081,
            0.21,
            0.072,
            amber,
            (-i * pi) / 9,
          );
      }
    }
    for (let i = 0; i <= 20; i++)
      box(-2.2 + i * 0.22, 0.156, 1.47, 0.024, 0.014, i % 5 ? 0.13 : 0.25, ink);
    box(0, 0.105, 1.47, 4.66, 0.085, 0.32, amber);
  } else if (id === 32) {
    if (!s) shaft(0, 0.18, 0, 0.22, 5, bright);
    else {
      const end = -0.68 - 1.19 * (s === 1 ? v / 80 : 1);
      arc(end, 0, 0.54, pi / 2, pi * 1.5, 20, 0.23, 0.22, 0.22, amber);
      for (const side of [-1, 1]) {
        shaft((end - 0.68) / 2, 0.23, side * 0.54, 0.22, -0.68 - end, amber);
        strip([-0.68, 0.54 * side], [-0.3, 0], 0.23, 0.21, 0.21, amber);
      }
      shaft(0.77, 0.23, 0, 0.2, 2.27, bright);
      shaft(-0.19, 0.23, 0, 0.35, 0.44, teal);
      if (s > 2) box(2.05, 0.23, 0, 0.46, 0.095, 0.32, metal);
      if (s === 4) {
        shaft(2.43, 0.23, 0, 0.53, 0.27, dark);
        for (const k of [-1, 1]) box(2.27, 0.23 + k * 0.15, 0, 0.14, 0.18, 0.3, metal);
      }
    }
    box(-1.39, 0.083, 0, 2.62, 0.043, 1.61, dark);
    for (const side of [-1, 1]) box(-1.4, 0.109, 0.66 * side, 2.22, 0.02, 0.04, bright);
    for (let i = 0; i <= 16; i++)
      box(i * 0.27 - 2.16, 0.09, 1.3, 0.022, 0.05, i % 4 ? 0.13 : 0.32, bright);
  } else if (id === 33) {
    for (const x of [-1.83, 1.83]) {
      box(x, 0.55, 0, 0.29, 0.42, 2.91, teal);
      box(x, 1, -1.41, 0.29, 1.89, 0.21, teal);
      box(x, 0.305, -0.51, 1.85, 0.11, 0.14, metal, pi / 2, -0.25);
      for (const y of [1, 1.67]) round(x, y, -1.28, 0.145, 0.1, bright, pi / 2, pi / 2);
    }
    sockets(id).forEach(([x, y, z], i) => {
      for (const a of [-1.83, 1.83]) round(a, 0.774, z, 0.23, 0.032, ink);
      if (has(1, i)) {
        shaft(0, y, z, 0.17, 4.18, bright);
        for (const edge of [-2.09, 2.09]) shaft(edge, y, z, 0.235, 0.115, amber);
      }
    });
    if (s === 2 || s === 3)
      for (const side of [-1, 1]) strip([-1.83, -side], [1.83, side], 0.885, 0.032, 0.026, amber);
  } else if (id === 34) {
    const offset = s < 3 ? 1.94 : 0.84;
    for (const side of [-1, 1]) {
      const x = side * offset;
      box(x, 0.82, 0, 0.17, 1.45, 0.86, teal);
      shaft(x, 1.28, 0, 0.85, 0.18, teal);
      shaft(x, 1.28, 0, 0.32, 0.19, ink);
      box(x, 0.13, 0, 0.54, 0.14, 1.66, dark);
      if (has(1, side < 0 ? 0 : 1)) {
        shaft(side * (s < 3 ? 1.15 : 0.68), 1.28, 0, 0.68, 0.094, bright);
        shaft(side * (s < 3 ? 1.15 : 0.68), 1.28, 0, 0.26, 0.102, ink);
      }
    }
    shaft(0, 1.28, 0, 1.84, 1.06, 'd98426');
    for (const side of [-1, 1]) {
      shaft(0.531 * side, 1.28, 0, 2.21, 0.16, amber);
      shaft(0.609 * side, 1.28, 0, 1.69, 0.032, 'd98426');
    }
    shaft(0, 1.28, 0, 0.46, 1.29, metal);
    shaft(0, 1.28, 0, 0.28, 1.31, ink);
    if (s >= 3) shaft(0, 1.28, 0, 0.254, 2.25, bright);
    else shaft(0, 0.215, 1.45, 0.25, 2.29, bright);
    if (s >= 4) for (const side of [-1, 1]) shaft(side * 1, 1.28, 0, 0.47, 0.16, ink);
  } else if (id === 35) {
    box(0, 0.139, 0.29, 3, 0.15, 2.33, metal);
    const fold = s >= 2;
    for (const side of [-1, 1]) {
      const w = s === 0 ? Math.max(0.03, (v - 200) * 0.0075) : 0.6;
      box(
        (1.5 + (fold ? 0 : w / 2)) * side,
        fold ? 0.463 : 0.14,
        0.29,
        fold ? 0.09 : w,
        fold ? 0.68 : 0.14,
        2.33,
        bright,
      );
      if (!fold) box(1.5 * side, 0.222, 0.29, 0.032, 0.021, 2.26, teal);
      if (has(2, side < 0 ? 0 : 1)) pin(side * 1.5, 0.824, -0.76);
    }
    box(
      0,
      fold ? 0.472 : 0.14,
      fold ? -0.84 : -1.17,
      3.06,
      fold ? 0.68 : 0.14,
      fold ? 0.096 : 0.66,
      teal,
    );
    if (s >= 3) {
      round(0, 0.86, -1.19, 0.28, 1.35, amber, pi / 2, pi / 2);
      box(0, 0.68, -0.93, 0.37, 0.42, 0.3, dark);
    }
    if (s >= 4) box(0, 0.16, 1.43, 3.06, 0.12, 0.17, bright);
  } else if (id === 66) {
    const cut = s === 0 ? 0 : s === 1 ? v : 10;
    box(-0.68, 1.09, 0, 2.72, 2.04, 2.72, teal);
    box(1.36, 1.09 - cut * 0.034, 0, 1.36, 2.04 - cut * 0.068, 2.72, amber);
    for (let i = 0; i <= 12; i++)
      box(-2.04 + i * 0.34, 0.077, 1.56, 0.021, 0.035, i % 2 ? 0.1 : 0.22, bright);
  } else if (id === 67) {
    // Audit flags never imply that the virtual equipment is safe to operate.
    box(0.45, 0.22, -0.69, 1.36, 0.32, 1.55, dark);
    round(0.46, 1.17, -1.2, 0.22, 2.05, bright);
    box(0.45, 2.08, -0.74, 1, 0.54, 1.38, teal);
    round(0.45, 1.61, -0.42, 0.35, 0.43, ink);
    round(0.45, 1.17, -0.42, 0.106, 0.58, metal);
    box(-1.37, 0.27, -0.51, 1.04, 0.4, 0.71, amber, -0.28);
    arc(-1.64, 0.78, 0.69, 0, pi * 1.6, 20, 0.122, 0.09, 0.11, rust);
    strip([-0.95, 0.78], [0.46, -1.19], 0.122, 0.09, 0.11, rust);
    box(2.05, 0.36, -0.48, 0.71, 0.59, 0.23, bright);
    for (const x of [1.9, 2.2]) box(x, 0.39, -0.35, 0.072, 0.17, 0.038, ink);
    for (const [x, z, d] of [
      [1.97, 0.62, 0.83],
      [1.65, 0.95, 0.58],
      [2.3, 0.21, 0.37],
      [2.3, 1.16, 0.16],
    ])
      round(x, 0.076, z, d, 0.036, '50ccea');
    sockets(id).forEach(([x, y, z], i) => {
      if (has(0, i)) {
        round(x, y + 0.26, z, 0.064, 0.58, bright);
        box(x + 0.18, y + 0.54, z, 0.4, 0.26, 0.06, rust);
      }
    });
  } else if (id === 68) {
    const gap = s ? 1.23 : 0;
    box(0, 0.29, -0.26, 5.02, 0.17, 0.61, bright);
    for (let i = 0; i <= 40; i++)
      box(-1.71 + 0.1 * i, 0.389, -0.37, 0.02, 0.03, i % 5 ? 0.15 : 0.33, ink);
    for (const side of [-1, 1]) {
      const x = -1.72 + (side > 0 ? gap : 0);
      box(x + 0.135 * side, 0.34, 0.45, 0.27, 0.26, 1.49, metal);
      box(x + 0.135 * side, 0.34, -0.87, 0.27, 0.26, 0.86, dark);
    }
    box(-0.97 + gap, 0.48, -0.055, 1.51, 0.16, 0.46, teal);
    for (let i = 0; i <= 14; i++)
      box(-1.72 + gap + i * 0.098, 0.572, -0.154, 0.019, 0.026, i % 5 ? 0.12 : 0.22, bright);
    round(-0.66 + gap, 0.624, 0.2, 0.22, 0.23, amber);
    if (s) round(-1.105, 0.32, 0.73, 1.23, 0.49, 'd08442');
  } else if (id === 69) {
    arc(-0.98, 0.19, 1.22, 0, pi, 32, 0.456, 0.42, 0.51, teal);
    for (const x of [-2.2, 0.24]) box(x, 0.456, -0.21, 0.42, 0.51, 0.87, teal);
    shaft(-1.81, 0.456, -0.61, 0.32, 0.63, metal);
    shaft(-0.47, 0.456, -0.61, 0.27, 1.64, bright);
    if (s) box(-1.392, 0.437, -0.61, 0.205, 0.75, 0.85, amber);
    shaft(0.76, 0.456, -0.61, 0.55, 0.9, metal);
    shaft(1.57, 0.456, -0.61, 0.81, 0.98, bright);
    shaft(2.27, 0.456, -0.61, 0.48, 0.48, dark);
    for (let i = 0; i < 20; i++) {
      const a = (pi * i) / 10;
      box(1.21, 0.456 + 0.407 * Math.cos(a), -0.61 + 0.407 * Math.sin(a), 0.23, 0.024, 0.024, ink);
    }
    for (let j = 0; j < 6; j++)
      box(0.48 + 0.094 * j, 0.737, -0.61, 0.024, 0.026, j % 2 ? 0.13 : 0.26, ink);
  } else if (id === 70) {
    for (const [x, n, col, angle] of [
      [s === 0 && !v ? -1.99 : -1.45, 12, amber, 0],
      [0.87, 36, teal, pi / 36],
    ]) {
      const r = (n * 0.58) / 12;
      round(x, 0.37, 0, 2 * r - 0.115, 0.445, col);
      for (let k = 0; k < n; k++) {
        const a = angle + (2 * pi * k) / n;
        box(x + r * Math.cos(a), 0.37, r * Math.sin(a), 0.225, 0.445, 0.138, k ? col : bright, -a);
      }
      round(x, 0.6, 0, r * 1.46, 0.04, dark);
      round(x, 0.64, 0, r * 1.24, 0.06, col);
      round(x, 0.775, 0, 0.52, 0.27, bright);
      round(x, 0.94, 0, 0.25, 0.09, ink);
      if (n > 12)
        for (let i = 0; i < 6; i++)
          round(
            x + 0.76 * Math.cos((i * pi) / 3),
            0.68,
            0.76 * Math.sin((i * pi) / 3),
            0.39,
            0.026,
            dark,
          );
    }
  } else if (id === 75) {
    const count = s === 2 || s === 4 ? v : s === 5 ? 15 : 20;
    for (let i = 0; i < 20; i++) {
      const x = ((i % 4) - 1.5) * 1.25,
        z = (Math.floor(i / 4) - 2) * 0.69;
      box(x, 0.08, z, 1.16, 0.042, 0.63, dark);
      if (i >= count) continue;
      const c = i < (s >= 4 ? 15 : 12) ? teal : amber;
      box(x, 0.18, z, 1.12, 0.17, 0.58, c);
      box(x, 0.27, z, 0.96, 0.019, 0.45, ink);
    }
  }
  return p;
}
