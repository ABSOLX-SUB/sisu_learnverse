import { worktop } from './worktop.js';

// A is the low bit, but appears first in the learner's AB readout.
export function lights(id, v) {
  const a = Boolean(v & 1),
    b = Boolean(v & 2);
  return id === 29 ? [a === b] : [a, b];
}
export function sockets(id) {
  return id === 29
    ? [
        [-2.12, 0.42, 0.52],
        [2.14, 2, 0.52],
      ]
    : [
        [-1.32, 0.29, 1.48],
        [1.32, 0.29, 1.48],
      ];
}
export function model(id, step, done, value) {
  const navy = '1c364e',
    trim = '94b6c6',
    white = 'f4f1df',
    teal = '168989',
    gold = 'efa438';
  const p = worktop(navy, trim, '42576b');
  const box = (x, y, z, w, h, d, c, yaw = 0, roll = 0) => p.push([x, y, z, w, h, d, c, -1, yaw, roll]);
  const disk = (x, y, z, w, h, c, top = 1) => p.push([x, y, z, w, h, w, c, top, 0]);
  if (id === 30) {
    // The colours group the controls, they do not indicate electrical connections.
    box(0, 0.2, 0, 5.16, 0.31, 3.39, 'b7c9d3');
    box(0, 0.36, 0, 4.89, 0.05, 3.15, navy);
    for (const z of [-1.44, 1.44]) box(0, 0.44, z, 5, 0.12, 0.16, white);
    for (const side of [-1, 1]) {
      const x = side * 1.13;
      box(x, 0.49, -1.06, 2.02, 0.18, 0.31, side === 1 ? '66b890' : '6ea1da');
      for (let i = -3; i <= 3; i++) disk(x + i * 0.26, 0.61, -1.06, 0.14, 0.08, 'f4c470');
    }
    box(0, 0.47, 0.34, 4.71, 0.14, 1.43, trim);
    for (const [i, x] of [-1.77, -0.68, 0.36, 1.1, 1.84].entries()) {
      const width = i < 2 ? 1 : 0.69;
      const c = ['d74f3b', '3884d1', teal, step >= 5 ? gold : '9475db', '9475db'][i];
      box(x, 0.69, 0.31, width, 0.43, 1.55, white);
      box(x, 0.94, 0.29, width - 0.08, 0.13, 0.85, 'd8e6ea');
      box(x, 1.02, 0.35, width - 0.23, 0.04, 0.46, navy);
      box(x, 1.13, 0.44, width - 0.32, 0.21, 0.21, i < 2 ? c : navy, 0, 0.09);
      box(x, 0.913, 0.93, width - 0.15, 0.03, 0.17, c);
      if (i === 1) disk(x, 1.04, -0.015, 0.16, 0.09, gold);
      for (const z of [-0.31, 1.03]) disk(x, 0.923, z, 0.11, 0.025, '6b8794');
    }
    return p;
  }
  const v = step < 4 ? value : 0;
  const lit = lights(id, v);
  const wall = (x, w, on) => {
    box(x, 1.37, -1.51, w, 2.6, 0.14, on ? 'ffe1a1' : '89a7b5');
    box(x, 2.7, -1.51, w, 0.08, 0.2, navy);
    box(x, 0.27, -1.4, w, 0.25, 0.08, 'edf2e7');
  };
  const fixture = (x, y, on, c) => {
    box(x, y + 0.36, -1.19, 0.081, 0.08, 0.64, navy);
    disk(x, y + 0.24, -0.9, 0.082, 0.24, navy);
    disk(x, y + 0.12, -0.9, 0.27, 0.16, c);
    disk(x, y, -0.9, 0.77, 0.22, c, 0.4);
    disk(x, y - 0.135, -0.9, 0.72, 0.06, on ? 'ffec78' : trim);
    disk(x, y - 0.239, -0.9, 0.33, 0.17, on ? 'fffed8' : 'b7ced7', 1.23);
    disk(x, y - 0.366, -0.9, 0.18, 0.09, on ? 'fffbc4' : '8aa5b4', 1.8);
    if (on)
      for (const d of [-1, 1])
        box(x + 0.4 * d, y - 0.4, -0.86, 0.049, 0.22, 0.055, 'ffbd28', 0, d * 0.75);
  };
  const windowAt = (x, y) => {
    box(x, y, -1.41, 1.03, 1.18, 0.08, white);
    box(x, y, -1.35, 0.88, 1.02, 0.05, '284c70');
    box(x, y, -1.31, 0.05, 1.02, 0.03, white);
    box(x, y, -1.31, 0.88, 0.05, 0.03, white);
    box(x, y - 0.58, -1.27, 1.17, 0.1, 0.33, white);
  };
  if (id === 29) {
    wall(0, 5.26, lit[0]);
    windowAt(-1.84, 1.65);
    fixture(0, 2.21, lit[0], gold);
    for (let i = 0; i < 10; i++) {
      const x = -1.71 + i * 0.38,
        h = 0.16 + i * 0.176;
      box(x, h / 2 + 0.06, -0.27, 0.38, h, 1.55, lit[0] ? 'e9c28a' : '879fad');
      box(x, h + 0.085, -0.27, 0.4, 0.052, 1.62, lit[0] ? 'ffde99' : 'c4d3db');
      if (i % 2 === 0 || i === 9) disk(x, h + 0.45, 0.465, 0.06, 0.72, navy);
    }
    box(0, 1.76, 0.465, 3.92, 0.088, 0.105, '754439', 0, Math.atan(0.176 / 0.38));
    for (const side of [-1, 1]) {
      const h = side === 1 ? 1.79 : 0.2;
      box(side * 2.25, 0.06 + h / 2, -0.27, 0.72, h, 1.62, '50728a');
      box(side * 2.25, h + 0.085, -0.27, 0.72, 0.06, 1.62, white);
    }
  } else {
    for (const side of [-1, 1]) {
      const x = 1.32 * side,
        on = id === 76 ? side < 0 || step >= 3 : lit[side === 1 ? 1 : 0];
      wall(x, 2.63, on);
      for (let k = 0; k < 9; k++)
        box(
          x,
          0.1,
          -1.29 + k * 0.315,
          2.62,
          0.079,
          0.308,
          on ? (k % 2 ? 'ffd18a' : 'fbc072') : k % 2 ? '8f786d' : 'a18c7f',
        );
      fixture(x - side * 0.47, 2.19, on, side === 1 ? teal : 'ca5e39');
      windowAt(side * 1.98, 1.7);
      if (on) disk(x, 0.152, 0.48, 1.42, 0.02, 'ffe399');
    }
    box(0, 1.24, -0.98, 0.1, 2.31, 1.03, 'f7ead7');
    box(0, 0.54, 0.4, 0.1, 0.82, 1.76, 'e4dbcc');
    // Study desk, book stack and chair.
    for (const x of [-2.24, -0.54])
      for (const z of [-1.14, -0.35]) box(x, 0.51, z, 0.09, 0.74, 0.09, navy);
    box(-1.39, 0.93, -0.74, 1.97, 0.12, 1.04, 'aa5c32');
    for (let i = 0; i < 3; i++)
      box(-2.04, 1.04 + i * 0.09, -0.77, 0.45, 0.09, 0.66, [teal, white, gold][i], 0.09 * i);
    box(-1.12, 1.012, -0.68, 0.77, 0.04, 0.56, white, 0.12);
    disk(-1.43, 0.28, 0.37, 0.49, 0.3, navy);
    disk(-1.43, 0.5, 0.37, 0.67, 0.15, teal);
    box(-1.43, 0.76, 0.67, 0.59, 0.52, 0.1, teal);
    box(-0.4, 0.57, 1.03, 0.55, 0.68, 0.14, white);
    for (const x of [-0.52, -0.28]) box(x, 0.58, 1.108, 0.063, 0.14, 0.02, navy);
    box(-0.4, 0.75, 1.108, 0.064, 0.14, 0.02, navy);
    // Bed, headboard and folded blanket.
    box(1.45, 0.34, -0.08, 1.64, 0.39, 2.39, navy);
    box(1.45, 0.76, -1.23, 1.67, 1.07, 0.12, '8f583e');
    box(1.45, 0.62, -0.06, 1.61, 0.21, 2.29, white);
    box(1.45, 0.8, -0.83, 1.1, 0.16, 0.48, 'fffdf2');
    box(1.45, 0.758, 0.45, 1.65, 0.125, 1.36, '4383b9');
    box(1.45, 0.83, -0.14, 1.66, 0.073, 0.26, '9edbe5');
    box(1.45, 0.828, 0.86, 1.65, 0.024, 0.055, white);
  }
  if (id !== 76)
    sockets(id).forEach(([x, y, z], i) => {
      box(x, y - 0.1, z, 0.54, 0.26, 0.46, white);
      box(x, y + 0.04, z, 0.41, 0.056, 0.35, navy);
      box(x, y + 0.113, z, 0.27, 0.108, 0.28, v & (1 << i) ? gold : trim);
    });
  return p;
}
