import { bench, labelledBench } from '../bst/bench.js';
const navy = '193954',
  teal = '0e9387',
  gold = 'ffb42d',
  white = 'f8fcfd';

// Size the five workbenches to fit the same camera in all four map views.
export function fiveBenchCampus(angle, models, layout) {
  const b = bench(angle + 0.39, true);
  b.box(0, -0.31, 0, 6.8, 0.54, 6.08, navy);
  b.box(0, -0.02, 0, 6.84, 0.13, 6.1, '98b7bf');
  b.box(0, 0.055, 0, 6.65, 0.04, 5.94, 'd8e8e9');
  for (let i = -5; i <= 5; i++) {
    b.box(i * 0.595, 0.086, 0, 0.015, 0.016, 5.84, 'accacf');
    b.box(0, 0.086, i * 0.55, 6.55, 0.016, 0.015, 'accacf');
  }
  for (const side of [-1, 1]) {
    b.box(3.31 * side, 0.1, 0, 0.09, 0.06, 5.87, teal);
    for (let i = -6; i <= 6; i++) b.box(i * 0.49, 0.095, side * 2.88, 0.26, 0.052, 0.079, gold);
  }
  layout.forEach(([id, n, v, x, z, p], i) => {
    const mini = bench(0.18, true),
      k = 0.44;
    models[id](mini, n, v, p);
    b.box(x, 0.17, z, 2.88, 0.15, 1.61, navy);
    b.box(x, 0.268, z, 2.79, 0.06, 1.54, white);
    b.box(x, 0.18, z + 0.82, 1.6, 0.06, 0.04, gold);
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + k * X,
        0.29 + k * (Y - 0.18),
        z + k * Z,
        k * w,
        k * h,
        k * d,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 1.02, z, String(i + 1));
  });
  return labelledBench(b);
}
