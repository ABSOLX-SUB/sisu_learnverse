import { blend } from '../ag/produce-bench.js';
import { ink, steel, teal, gold, white } from '../ag/field.js';
export const mint = '58efbc',
  dark = '0c2134',
  shell = 'd4e7eb',
  violet = '7059b9';
export const xs = [-1.94, 0, 1.94];
export function stage(q, n, v, p) {
  const d = q.dial;
  const value = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : v;
  const k = d
    ? Math.max(0, Math.min(1, (value - d.start) / (q.answer - d.start)))
    : v === q.answer
      ? p
      : 0;
  return { n, value, marked: q.marked, at: (i) => (n > i ? 1 : n === i ? k : 0) };
}
// Seven-segment digits stay attached to the physical display as the bench turns.
export function number(b, x, y, z, val, color = mint, scale = 1) {
  const digits = String(val);
  const segments = [
    [0, 0.22, 0.21, 0.045],
    [0.11, 0.11, 0.045, 0.21],
    [0.11, -0.11, 0.045, 0.21],
    [0, -0.22, 0.21, 0.045],
    [-0.11, -0.11, 0.045, 0.21],
    [-0.11, 0.11, 0.045, 0.21],
    [0, 0, 0.21, 0.045],
  ];
  [...digits].forEach((digit, j) => {
    const mask = [63, 6, 91, 79, 102, 109, 125, 7, 127, 111][digit];
    segments.forEach(([dx, dy, w, h], i) => {
      if (mask & (1 << i))
        b.box(
          x + (dx + (j - (digits.length - 1) / 2) * 0.37) * scale,
          y + dy * scale,
          z,
          w * scale,
          h * scale,
          0.025,
          color,
        );
    });
  });
}
export function screen(b, x, y, z, col = teal) {
  b.box(x, y, z, 1.62, 1.06, 0.17, ink);
  b.box(x, y, z + 0.095, 1.46, 0.89, 0.035, dark);
  b.box(x, y + 0.368, z + 0.12, 1.42, 0.095, 0.025, col);
  b.box(x, y - 0.47, z + 0.09, 0.11, 0.032, 0.03, mint);
  b.box(x, (y + 0.26) / 2, z, 0.21, y - 0.26, 0.16, steel);
  b.box(x, 0.31, z, 0.88, 0.09, 0.5, ink);
}
export function keyboard(b, x, z, k) {
  b.box(x, 0.32, z, 1.51, 0.123, 0.66, ink);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 9; j++) {
      const hit = Math.max(0, 1 - Math.abs(9 * i + j - 35 * k));
      b.box(
        x + (j - 4) * 0.157,
        0.416 - hit * 0.039,
        z + (i - 1.5) * 0.15,
        0.133,
        0.072,
        0.122,
        blend(i === 3 ? steel : shell, gold, hit),
      );
    }
}
export function printer(b, x, k) {
  b.box(x, 0.64, -0.04, 1.47, 0.73, 1.11, shell);
  b.box(x, 0.98, -0.04, 1.52, 0.18, 1.16, ink);
  b.box(x, 1.24, -0.47, 1.04, 0.67, 0.045, white);
  b.box(x, 0.79, 0.526, 1.17, 0.16, 0.04, dark);
  b.box(x + 0.59, 1.08, 0.3, 0.14, 0.04, 0.11, mint);
  if (k > 0) {
    b.box(x, 0.77, 0.55 + 0.36 * k, 1.02, 0.035, 0.72 * k, white);
    b.box(x, 0.8, 0.55 + 0.57 * k, 0.83, 0.025, 0.106 * k, teal);
    b.box(x - 0.095, 0.8, 0.55 + 0.27 * k, 0.64, 0.02, 0.066 * k, ink);
  }
}
