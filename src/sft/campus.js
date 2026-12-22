import { campusCamera } from '../et/projection.js';
import { bench } from '../bst/bench.js';

const stone = 'ddd9c9',
  night = '213952',
  lawn = '90bb59',
  white = 'fff7da',
  road = '48555c';
export const roofs = ['127976', 'd95736', '386aa8', '72469e', 'e8971f', '248157'];
// Use the actual exhibits as landmarks. Fit each assembly to its own lot, including
// models that reserve space above their bench for a graph.
export function exhibit(lab, job, t) {
  const lesson = lab.course(t)[job.id];
  const [n, v] = lesson.demo[1] ?? lesson.demo[0];
  return lab.model(job.id, n, v).parts;
}
export function town(angle, exhibits) {
  const b = bench(angle + 0.015, true);
  const columns =
    exhibits.length === 1
      ? 1
      : exhibits.length > 12 && exhibits.length !== 16
        ? 5
        : exhibits.length > 9
          ? 4
          : exhibits.length > 4
            ? 3
            : 2;
  const rows = Math.ceil(exhibits.length / columns);
  const step = 8.23 / Math.hypot(columns + 0.28, rows + 0.28);
  const W = step * (columns + 0.21),
    D = step * (rows + 0.21);
  const box = (x, y, z, w, h, d, c, ...rest) =>
    b.box(x * step, y * step + 0.12, z * step, w * step, h * step, d * step, c, ...rest);
  b.box(0, -0.024, 0, W, 0.29, D, '81563e');
  b.box(0, 0.164, 0, W, 0.108, D, lawn);
  b.box(0, 0.224, 0, W - 0.06, 0.025, D - 0.06, road);
  const tree = (x, z, h) => {
    box(x, 0.097, z, 0.038, 0.17, 0.038, '78513b');
    for (let j = 0; j < 3; j++)
      box(
        x,
        0.15 + h * (0.27 + j * 0.22),
        z,
        h * (0.57 - 0.09 * j),
        0.54 * h,
        h * (0.57 - 0.09 * j),
        ['135136', '247444', '4d9943'][j],
        0.04,
      );
  };
  function car(x, z, c) {
    box(x, ground + 0.043, z, 0.19, 0.055, 0.087, c);
    box(x - 0.01, ground + 0.086, z, 0.11, 0.04, 0.08, '6296af');
    box(x - 0.01, ground + 0.11, z, 0.105, 0.018, 0.087, c);
    for (const s of [-1, 1]) box(x + 0.056 * s, ground + 0.024, z, 0.042, 0.042, 0.107, night);
  }
  const ground = 0.12 / step;
  // Paint dashed centre lines on the streets between lots.
  for (let k = 0; k <= columns; k++)
    for (let j = 0; j < rows * 6; j++)
      box(k - columns / 2, ground, j / 6 - rows / 2 + 0.08, 0.011, 0.005, 0.076, white);
  for (let k = 0; k <= rows; k++)
    for (let j = 0; j < columns * 6; j++)
      box(j / 6 - columns / 2 + 0.08, ground, k - rows / 2, 0.076, 0.005, 0.011, white);
  for (let r = 0; r <= rows; r++)
    car((r % columns) - columns / 2 + 0.52, r - rows / 2 + 0.037, roofs[(r + 1) % 6]);
  for (let i = 0; i < columns * rows; i++) {
    const col = i % columns,
      row = Math.floor(i / columns);
    const x = col - (columns - 1) / 2,
      z = row - (rows - 1) / 2;
    const accent = roofs[i % roofs.length];
    box(x, ground + 0.012, z, 0.825, 0.032, 0.825, lawn);
    tree(x - 0.334, z - 0.272, 0.23);
    tree(x + 0.315, z - 0.316, 0.31);
    if (!exhibits[i]) {
      box(x, ground + 0.04, z, 0.49, 0.04, 0.59, stone);
      box(x, ground + 0.067, z, 0.45, 0.022, 0.55, '3dbcd9');
      for (let j = 0; j < 3; j++) tree(x - 0.34, z - 0.08 + 0.19 * j, 0.23);
      continue;
    }
    box(x, ground + 0.034, z + 0.07, 0.68, 0.03, 0.664, stone);
    // Small lab building with a glazed strip and a rooftop ventilator.
    box(x, 0.19, z - 0.238, 0.478, 0.27, 0.256, white);
    box(x, 0.234, z - 0.236, 0.486, 0.085, 0.263, '33607a');
    for (let j = -2; j <= 2; j++) box(x + j * 0.099, 0.234, z - 0.106, 0.013, 0.09, 0.019, stone);
    box(x, 0.327, z - 0.238, 0.53, 0.047, 0.318, accent);
    box(x - 0.133, 0.369, z - 0.246, 0.15, 0.059, 0.125, stone);
    box(x - 0.133, 0.401, z - 0.246, 0.09, 0.014, 0.09, night, 1);
    tree(x - 0.34, z + 0.257, 0.212);
    for (let j = 0; j < 4; j++)
      box(x + 0.23 + j * 0.031, ground + 0.003, z + 0.5, 0.016, 0.005, 0.134, white);
    const parts = exhibits[i];
    const low = Math.min(...parts.map((a) => a[1] - a[4] / 2));
    const high = Math.max(...parts.map((a) => a[1] + a[4] / 2));
    const radius = Math.max(
      ...parts.map(([x, , z, w, , d]) => Math.max(Math.abs(x) + w / 2, Math.abs(z) + d / 2)),
    );
    const scale = Math.min(0.335 / radius, 0.5 / (high - low));
    for (const [a, h, c, w, y, d, color, top, turn, tilt, opacity] of parts) {
      if (Math.max(w, y, d) * scale < 0.025) continue;
      box(
        x + a * scale,
        ground + 0.052 + (h - low) * scale,
        z + 0.118 + c * scale,
        w * scale,
        y * scale,
        d * scale,
        color,
        top,
        tilt,
        turn,
        opacity,
      );
    }
    b.tag(x * step, 0.12 + step * 0.21, (z + 0.303) * step, String(i + 1), campusCamera);
  }
  return { ...b, camera: campusCamera };
}
