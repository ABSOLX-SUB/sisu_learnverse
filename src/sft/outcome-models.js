import { bench } from '../bst/bench.js';
import { graphBench, chart } from './graph-bench.js';

export const gates = ['AND', 'XOR', 'NAND'];
// A is held high throughout the three gate trials.
export const signal = (n, v) => (n === 0 ? v : 1 - v);
const navy = '18344d',
  steel = '91a9ba',
  gold = 'ffbd36',
  mint = '45f1b2',
  teal = '0c837d',
  blue = '378bea',
  red = 'eb564d';
const { PI, cos, sin } = Math;

function carbonLab(b, n, v, p) {
  // Separate colour-coded counting trays for a schematic nucleus.
  for (let side = 0; side < 2; side++) {
    const x = side ? 1.44 : -1.44,
      c = side ? blue : red;
    b.box(x, 0.18, 0, 2.74, 0.25, 2.95, navy);
    b.box(x, 0.33, 0, 2.55, 0.08, 2.72, 'c7d7df');
    b.box(x, 0.21, 1.49, 2.36, 0.1, 0.05, c);
    const count = side ? v : 6;
    for (let j = 0; j < 8; j++) {
      const px = x + ((j % 3) - 1 + (j >= 6 ? 0.5 : 0)) * 0.77,
        z = (Math.floor(j / 3) - (side ? 1 : 0.5)) * 0.82;
      if (!side && j >= 6) break;
      b.tube(px, 0.39, z, 0.71, 0.07, navy);
      if (j >= count) continue;
      const dy = side && j >= 6 ? 1.38 * (1 - p) ** 2 : 0;
      for (let k = -2; k <= 2; k++)
        b.tube(px, 0.76 + dy + k * 0.136, z, 0.7 * Math.sqrt(1 - (k * 0.38) ** 2), 0.145, c);
    }
    b.tag(x, 1.66, -1.25, (side ? 'N = ' : 'Z = ') + count);
  }
}
function stringLab(b, n, v, p) {
  b.box(0, 0.29, 0, 5.64, 0.45, 1.61, 'a86030');
  b.box(0, 0.56, 0, 5.7, 0.09, 1.69, 'efa45b');
  for (const x of [-2.5, 2.5]) {
    b.tube(x, 1.28, 0, 0.2, 1.65, steel);
    b.tube(x, 0.71, 0, 0.54, 0.19, navy);
    b.tube(x, 1.99, 0, 0.38, 0.34, navy);
  }
  for (let i = 0; i <= 50; i++)
    b.box((i - 25) * 0.1, 0.62, 0.66, 0.023, 0.03, i % 5 ? 0.15 : 0.3, navy);
  // Join consecutive samples so steep high harmonics stay continuous.
  const count = 20 * v,
    dx = 5 / count;
  const height = (i) => 2 + 0.93 * sin((PI * i) / 20) * cos(4 * PI * p);
  for (let i = 0; i < count; i++) {
    const y = height(i),
      dy = height(i + 1) - y;
    b.box(
      (i + 0.5) * dx - 2.5,
      y + dy / 2,
      0,
      Math.hypot(dx, dy) + 0.016,
      0.082,
      0.09,
      teal,
      -1,
      Math.atan2(dy, dx),
    );
    if (i && i % 20 === 0) b.tube(i * dx - 2.5, 2, 0, 0.2, 0.21, gold);
  }
}
function rowLab(b, n, v, p) {
  b.box(0, 0.13, 0, 3.2, 0.2, 3.2, '7e462c');
  for (let j = 0; j < 4; j++) {
    const z = (j - 1.5) * 0.75;
    b.box(0, 0.27, z, 3, 0.15, 0.64, 'a86030');
    for (let i = 0; i < v; i++) {
      const x = 3 * ((i + 0.5) / v - 0.5),
        growth = Math.min(1, Math.max(0, 4 * p - (3 * (j * v + i)) / (4 * v)));
      b.tube(x, 0.35, z, 0.32, 0.05, '673f30');
      b.tube(x, 0.39 + 0.16 * growth, z, 0.08, 0.1 + 0.32 * growth, '258254');
      for (const side of [-1, 1])
        b.box(
          x + side * 0.08,
          0.42 + growth * 0.3,
          z,
          0.2,
          0.073,
          0.19,
          side === 1 ? '8dd954' : '38b778',
          -1,
          side * 0.52,
        );
    }
  }
  for (let i = 0; i <= v; i++) b.box(3 * (i / v - 0.5), 0.29, 1.6, 0.036, 0.14, 0.13, gold);
}
function gateLab(b, n, v, p) {
  b.box(0, 0.18, 0, 5.56, 0.26, 2.92, '14685f');
  const y = signal(n, v);
  for (const [j, input] of [1, v].entries()) {
    const z = j ? 0.76 : -0.76;
    b.box(-2, 0.38, z, 0.96, 0.2, 0.94, navy);
    b.box(-2, 0.51, z, 0.67, 0.1, 0.8, steel);
    b.box(-2, 0.62, z + (input ? -0.18 : 0.18), 0.6, 0.17, 0.38, input ? gold : navy);
    b.tag(-2, 0.97, z, j ? 'B' : 'A');
    b.box(-1, 0.37, z, 1.12, 0.09, 0.105, input ? mint : steel);
    if (input && p < 0.5) b.tube(-1.5 + p * 2, 0.46, z, 0.17, 0.1, gold);
  }
  for (const s of [-1, 1])
    for (let i = 0; i < 7; i++) b.box(0.55 * s, 0.41, (i - 3) * 0.255, 0.24, 0.14, 0.12, steel);
  b.box(0, 0.58, 0, 1, 0.51, 1.98, navy);
  b.box(0, 0.85, 0, 0.83, 0.05, 1.79, '315777');
  b.tag(0, 1.34, 0, gates[n]);
  b.box(1.19, 0.37, 0, 1.31, 0.09, 0.12, y ? mint : steel);
  if (y && p > 0.5) b.tube(0.6 + (p - 0.5) * 2.5, 0.47, 0, 0.17, 0.13, gold);
  b.tube(2, 0.48, 0, 0.95, 0.32, navy);
  b.tube(2, 0.68, 0, 0.84, 0.13, steel);
  for (let i = 0; i < 5; i++)
    b.tube(2, 0.8 + i * 0.1, 0, 0.69 - 0.023 * i * i, 0.11, y ? mint : '526879');
  b.tag(2, 1.68, 0, 'Y = ' + y);
}
function lensLab(b, n, v, p) {
  b.box(0.99, 0.2, 0, 2.56, 0.28, 2.24, navy);
  b.tube(0.65, 0.45, 0.24, 0.79, 0.24, steel);
  b.tube(0.65, 0.6, 0.24, 0.62, 0.085, mint);
  b.box(1.76, 1.53, -0.32, 0.31, 2.58, 0.58, teal);
  b.box(1.21, 2.65, -0.18, 1.46, 0.41, 0.57, teal);
  b.box(0.83, 1.14, 0.06, 1.94, 0.18, 1.57, navy);
  b.box(0.63, 1.26, 0.24, 1.31, 0.06, 0.68, '96e5de');
  b.tube(0.65, 1.32, 0.24, 0.23, 0.065, 'd25884');
  b.tube(0.65, 2.2, 0.24, 0.4, 1.19, steel);
  b.tube(0.65, 2.46, 0.24, 0.66, 0.85, navy);
  b.tube(0.65, 2.13, 0.24, 0.69, 0.088, gold);
  b.tube(0.65, 3.06, 0.24, 0.43, 0.49, steel);
  b.tube(0.65, 3.34, 0.24, 0.61, 0.16, navy);
  b.tube(0.65, 3.43, 0.24, 0.36, 0.04, blue);
  for (let i = 0; i < 2; i++) b.tube(1.76, 1.56 + i * 0.22, -0.32, 0.7 - i * 0.16, 0.2, navy);
  // All three eyepieces use the same underlying cell pattern.
  b.lettering = (canvas) => {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    ctx.translate(193, 197);
    ctx.beginPath();
    ctx.arc(0, 0, 142, 0, 2 * PI);
    ctx.fillStyle = '#e2f6e1';
    ctx.fill();
    ctx.lineWidth = 15;
    ctx.strokeStyle = '#19354f';
    ctx.stroke();
    ctx.clip();
    const k = (v / 5) * (0.84 + 0.16 * p);
    ctx.scale(k, k);
    for (let j = -6; j <= 6; j++)
      for (let i = -4; i <= 4; i++) {
        const x = i * 64 + (j % 2) * 32,
          y = j * 32;
        ctx.beginPath();
        ctx.roundRect(x - 31, y - 15, 62, 30, 7);
        ctx.fillStyle = '#9bdabc';
        ctx.fill();
        ctx.lineWidth = 1.6;
        ctx.strokeStyle = '#2e876f';
        ctx.stroke();
        ctx.beginPath();
        ctx.ellipse(x + 10 * sin(i + j), y, 6, 4, 0.4, 0, 2 * PI);
        ctx.fillStyle = '#5b5292';
        ctx.fill();
      }
    ctx.restore();
  };
}
function curveLab(b, n, v, p) {
  b.box(0, 0.25, 0, 5.92, 0.4, 2.06, navy);
  for (let i = -4; i <= 4; i++) {
    const x = i * 0.5,
      h = 0.14 + (x * x - v + 4) * 0.102;
    b.box(i * 0.62, 0.45 + h / 2, 0, 0.49, h, 0.61, x * x === v ? gold : teal);
    b.box(i * 0.62, 0.5 + h, 0, 0.5, 0.1, 0.62, x * x === v ? gold : mint);
  }
  b.box(0, 1.048, 0.33, 5.8, 0.05, 0.04, gold);
}
function parabola(ctx, id, n, k, p) {
  const { line, dot, info } = chart(ctx, -3, 3, -4, 6, 1, 1, 'x', 'y');
  const end = Math.min(3, Math.sqrt(6 + k));
  for (let j = 0; j < 90 * p; j++) {
    const x = end * ((2 * j) / 90 - 1),
      u = x + (2 * end) / 90;
    line(x, x * x - k, u, u * u - k, '#63ead0', 5);
  }
  dot(0, -k, '#ff9578');
  if (k >= 0) for (const x of new Set([-Math.sqrt(k), Math.sqrt(k)])) dot(x, 0, '#ffcd4b');
  info([
    [k === 0 ? 'y = x²' : 'y = x² ' + (k < 0 ? '+ ' : '− ') + Math.abs(k), '#f3ffff'],
    ['(0, ' + -k + ')', '#ff9578'],
    ['y = 0   ' + (k < 0 ? '∅' : k === 0 ? 'x = 0' : '±√' + k), '#ffcd4b'],
  ]);
}
const models = { carbonLab, stringLab, rowLab, lensLab, gateLab, curveLab };
export function outcomeModel(id, n, v, angle = 0, p = 1) {
  if (id === 'curveLab') return graphBench(models, parabola, id, n, v, angle, p);
  const b = bench(angle + (id === 'stringLab' ? 0.64 : 0.4));
  models[id](b, n, v, p);
  return b;
}
