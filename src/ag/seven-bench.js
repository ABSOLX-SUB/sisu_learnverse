import { bench, labelledBench } from '../bst/bench.js';
import { ink, earth, leaf, pine, white, gold, steel } from './field.js';
const mist = 'cbe3df';
export function platform(b) {
  b.box(0, 0.04, 0, 6.08, 0.21, 2.84, ink);
  b.box(0, 0.2, 0, 6.12, 0.12, 2.9, mist);
  for (const x of [-2.9, 2.9]) for (const z of [-1.3, 1.3]) b.tube(x, 0.273, z, 0.095, 0.04, steel);
}
export function sevenBenchCampus(angle, render) {
  const b = bench(angle + 0.365, true);
  b.box(0, -0.21, 0, 6.88, 0.479, 5.92, ink);
  b.box(0, 0.049, 0, 6.91, 0.104, 5.95, mist);
  b.box(0, 0.123, 0, 6.72, 0.08, 5.76, '8fb574');
  for (const z of [-0.948, 0.948]) b.box(0, 0.187, z, 6.68, 0.062, 0.378, 'ebdbb9');
  for (const x of [-1.069, 1.069]) b.box(x, 0.186, 0, 0.264, 0.06, 5.74, 'ebdbb9');
  for (const x of [-2.927, 2.927])
    for (const z of [-2.391, 2.391]) {
      b.tube(x, 0.453, z, 0.106, 0.58, earth);
      for (let j = 0; j < 3; j++)
        b.tube(x, 0.67 + 0.22 * j, z, 0.6 - j * 0.131, 0.55, j === 2 ? leaf : pine, 0.04);
    }
  const layout = [
    [-1.37, -1.886],
    [1.37, -1.886],
    [-2.168, 0],
    [0, 0],
    [2.168, 0],
    [-1.37, 1.886],
    [1.37, 1.886],
  ];
  layout.forEach(([x, z], i) => {
    const mini = bench(0.18, true),
      scale = 0.322;
    render(mini, i);
    b.box(x, 0.205, z, 2.03, 0.124, 1.36, white);
    b.box(x, 0.226, z + 0.668, 1.62, 0.07, 0.072, gold);
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + scale * X,
        0.245 + scale * Y,
        z + scale * Z,
        scale * w,
        scale * h,
        scale * d,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 0.99, z, String(i + 1));
  });
  return labelledBench(b);
}
