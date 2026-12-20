import { worktop } from './worktop.js';
import { waterState } from './water-state.js';

const navy = '16324a',
  slate = '355970',
  steel = '91a9ba',
  silver = 'c7d7df',
  porcelain = 'edf7f8',
  blue = '148dcc',
  mint = '12b49f',
  gold = 'ffb536',
  coral = 'eb5944',
  brass = 'bf8136';
const half = Math.PI / 2;
export function model(id, step, done = [], v = 0) {
  const s = waterState(id, step, v, done);
  const parts = worktop(navy, steel, slate);
  const box = (x, y, z, w, h, d, c, r = 0) => parts.push([x, y, z, w, h, d, c, -1, r]);
  const tube = (x, y, z, d, h, c, top = 1) => parts.push([x, y, z, d, h, d, c, top, 0]);
  const horizontal = (x, y, z, d, len, c, r = 0) => parts.push([x, y, z, d, len, d, c, 1, r, half]);
  const glass = (x, y, z, d, h) => parts.push([x, y, z, d, h, d, 'b6efff', 1, 0, 0, 0.18]);
  function tray(x, z, w, d) {
    box(x, 0.09, z, w, 0.09, d, steel);
    box(x, 0.145, z, w - 0.11, 0.035, d - 0.1, navy);
    for (let i = -4; i <= 4; i++) box(x + (i * w) / 10, 0.18, z, 0.054, 0.05, d - 0.2, silver);
    for (const k of [-1, 1]) box(x, 0.18, z + k * (d / 2 - 0.06), w, 0.14, 0.1, silver);
  }
  function handle(x, y, z, open) {
    tube(x, y - 0.13, z, 0.15, 0.25, brass);
    tube(x, y - 0.03, z, 0.23, 0.11, steel);
    box(x, y + 0.06, z, 0.66, 0.105, 0.15, open ? mint : coral, open ? 0 : half);
    tube(x, y + 0.13, z, 0.116, 0.05, silver);
  }
  if (id === 77) {
    // Gravity tank, draw-off valve, calibrated two-litre receiver and recovery tray.
    const x = -1.58,
      z = -0.36,
      cx = 1.12;
    tray(cx, z, 2.31, 2.21);
    for (const dx of [-0.57, 0.57])
      for (const dz of [-0.52, 0.52]) {
        tube(x + dx, 0.84, z + dz, 0.132, 1.57, steel);
        tube(x + dx, 0.15, z + dz, 0.28, 0.18, navy);
      }
    box(x, 1.65, z, 1.76, 0.14, 1.74, steel);
    tube(x, 1.82, z, 1.61, 0.24, navy);
    tube(x, 2.54, z, 1.58, 1.24, blue);
    for (let i = 0; i < 3; i++) tube(x, 2.04 + i * 0.52, z, 1.61, 0.082, steel);
    tube(x, 3.22, z, 1.66, 0.16, navy, 0.84);
    tube(x, 3.34, z, 0.5, 0.12, mint);
    horizontal(0.12, 2.37, z, 0.22, 2.03, silver);
    for (const dx of [-0.75, -0.06, 0.98]) horizontal(dx, 2.37, z, 0.34, 0.24, brass);
    handle(-0.06, 2.68, z, true);
    tube(cx, 2.25, z, 0.3, 0.46, steel);
    tube(cx, 2.05, z, 0.34, 0.11, navy);
    tube(cx, 0.25, z, 1.48, 0.12, porcelain);
    glass(cx, 1.08, z, 1.33, 1.6);
    const level = 0.31 + s.litres * 0.75;
    if (s.litres > 0) tube(cx, (level + 0.31) / 2, z, 1.29, level - 0.31, blue);
    if (s.filling) tube(cx, (level + 2) / 2, z, s.setting ? 0.058 : 0.09, 2 - level, '58d9ff');
    for (let k = 0; k <= 20; k++) {
      const y = 0.31 + k * 0.075;
      box(
        cx + 0.18,
        y,
        z + 0.646,
        k % 5 === 0 ? 0.36 : 0.14,
        0.024,
        0.038,
        k === 15 ? gold : porcelain,
      );
    }
    for (let i = 0; i < 24; i++) {
      const r = (i * Math.PI) / 12;
      box(cx + Math.sin(r) * 0.671, 1.435, z + Math.cos(r) * 0.671, 0.18, 0.039, 0.028, gold, r);
    }
    for (let i = 0; i < 24; i++) {
      const r = (i * Math.PI) / 12;
      box(cx + Math.sin(r) * 0.671, 1.9, z + Math.cos(r) * 0.671, 0.18, 0.045, 0.039, silver, r);
    }
    // A tabletop stopwatch with a hand linked to elapsed seconds.
    const a = (s.elapsed * Math.PI) / 30;
    tube(-0.31, 0.17, 1.04, 1.17, 0.21, navy);
    tube(-0.31, 0.29, 1.04, 1.03, 0.05, porcelain);
    for (let i = 0; i < 12; i++) {
      const r = (i * Math.PI) / 6;
      box(
        -0.31 + Math.sin(r) * 0.436,
        0.326,
        1.04 - Math.cos(r) * 0.436,
        0.029,
        0.015,
        0.083,
        navy,
        -r,
      );
    }
    box(-0.31 + Math.sin(a) * 0.19, 0.35, 1.04 - Math.cos(a) * 0.19, 0.047, 0.04, 0.43, coral, -a);
    tube(-0.31, 0.39, 1.04, 0.115, 0.05, brass);
    return parts;
  }
  const z = -0.65,
    x = -0.38;
  // Enamel backing, mounting rails and two drip trays.
  // Step the backplate down above the inlet so it clears the Lite camera.
  for (const [cx, width, height] of [
    [-1.7, 1.96, 2.35],
    [0.98, 3.4, 3.38],
  ]) {
    box(cx, height / 2 + 0.05, -1.44, width, height, 0.16, navy);
    box(cx, height / 2 + 0.05, -1.34, width - 0.13, height - 0.18, 0.065, '54758a');
  }
  for (const k of [-2.35, -0.38, 1.42, 2.27]) {
    const top = k === -2.35 ? 2.04 : 3.12;
    box(k, (top + 0.4) / 2, -1.28, 0.104, top - 0.14, 0.08, steel);
    for (const y of [0.4, 1.65, top]) horizontal(k, y, -1.22, 0.09, 0.09, silver, half);
  }
  tray(0.88, 0.86, 1.46, 1.54);
  tray(2.08, -0.52, 1.02, 1.28);
  horizontal(-2.17, 0.72, z, 0.29, 1.04, blue);
  horizontal(-2.52, 0.72, z, 0.45, 0.14, steel);
  horizontal(-2.12, 0.72, z, 0.37, 0.22, brass);
  horizontal(-1.72, 0.72, z, 0.39, 0.42, steel);
  handle(-1.72, 1.05, z, s.mask & 1);
  if (s.main) horizontal(-0.97, 0.72, z, 0.21, 1.16, porcelain);
  tube(x, 1.89, z, 0.21, 2.36, porcelain);
  for (const h of [0.72, 1.53, 3.04]) {
    tube(x, h, z, 0.325, 0.39, steel);
    horizontal(x + (h === 0.72 ? -0.11 : 0.11), h, z, 0.32, 0.37, steel);
  }
  for (const h of [1.1, 2.7]) {
    horizontal(x, h, -1, 0.11, 0.59, steel, half);
    tube(x, h, z, 0.26, 0.09, navy);
  }
  if (s.branch) horizontal(0.27, 1.53, z, 0.21, 1.24, porcelain);
  horizontal(0.88, 1.53, z, 0.34, 0.41, brass);
  handle(0.88, 1.85, z, s.mask & 2);
  horizontal(0.88, 1.53, 0.09, 0.2, 1.5, silver, half);
  tube(0.88, 1.41, 0.84, 0.27, 0.39, steel);
  tube(0.88, 1.24, 0.84, 0.305, 0.09, navy);
  if (s.tap && !s.mock) tube(0.88, 0.704, 0.84, 0.089, 0.99, '3acbff');
  // Vertical shutoff with a horizontal spindle projecting toward the student.
  tube(x, 2.23, z, 0.34, 0.37, brass);
  horizontal(x, 2.23, -0.426, 0.14, 0.41, silver, half);
  parts.push([
    x,
    2.23,
    -0.19,
    0.119,
    0.59,
    0.122,
    s.mask & 4 ? mint : coral,
    -1,
    0,
    s.mask & 4 ? 0 : half,
  ]);
  horizontal(x, 2.23, -0.1, 0.143, 0.09, steel, half);
  horizontal(0.85, 3.04, z, 0.211, 2.5, porcelain);
  horizontal(1.32, 3.04, z, 0.29, 0.15, steel);
  tube(2.08, 2.88, z, 0.29, 0.51, steel);
  tube(2.08, 2.63, z, 0.89, 0.25, silver, 0.36);
  tube(2.08, 2.48, z, 0.9, 0.09, navy);
  for (let i = 0; i < 9; i++) {
    const a = (i * Math.PI) / 4,
      r = i === 8 ? 0 : 0.32;
    const dx = 2.08 + r * Math.cos(a),
      dz = z + r * Math.sin(a);
    tube(dx, 2.424, dz, 0.065, 0.047, mint);
    if (s.shower && !s.mock) tube(dx, 1.302, dz, 0.026, 2.2, '58d9ff');
  }
  if (s.leak) {
    for (let i = 0; i < 3; i++) tube(x, 1.26 - i * 0.39, z + 0.18, 0.094, 0.14, blue, 0.35);
  }
  if (!s.main && !s.measuring) horizontal(-1.65, 0.22, 0.47, 0.21, 1.16, porcelain);
  if (!s.branch && !s.measuring) horizontal(-1.65, 0.22, 0.94, 0.21, 1.24, porcelain);
  if (s.measuring) {
    const w = s.length * 0.006;
    horizontal(-2.57 + w / 2, 0.29, 0.98, 0.21, w, porcelain);
    for (const xx of [-2.45, -2.69 + w]) horizontal(xx, 0.29, 0.98, 0.216, 0.038, coral);
    box(-1.3, 0.13, 1.37, 2.74, 0.12, 0.28, gold);
    for (let i = 0; i <= 42; i++)
      box(-2.57 + i * 0.06, 0.196, 1.32, 0.013, 0.018, i % 5 ? 0.08 : 0.17, navy);
  }
  return parts;
}
