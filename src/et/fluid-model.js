import { worktop } from './worktop.js';
import { pumpState, liftState } from './fluid-state.js';
const steel = '91a9ba',
  silver = 'c7d7df',
  ink = '18283d',
  blue = '14689a',
  teal = '16a399',
  amber = 'ffb431',
  red = 'ed533d',
  water = '159fdd';
const { cos, sin, PI } = Math;
export function model(id, s, done = [], v = 0) {
  const p = worktop(ink, steel, '344e65');
  const box = (x, y, z, w, h, d, c, angle = 0) => p.push([x, y, z, w, h, d, c, -1, angle]);
  const disk = (x, y, z, d, h, c, top = 1) => p.push([x, y, z, d, h, d, c, top, 0]);
  const pipe = (x, y, z, d, w, c) => p.push([x, y, z, d, w, d, c, 1, 0, PI / 2]);
  const glass = (x, y, z, d, h) => p.push([x, y, z, d, h, d, 'c0efff', 1, 0, 0, 0.13]);
  const around = (n, fn) => {
    for (let i = 0; i < n; i++) fn((i * PI * 2) / n, i);
  };
  if (id === 57) {
    const r = pumpState(s, v),
      x = -1.36,
      z = 0.16;
    // Cast base, tangential outlet, flange and shaft
    box(x, 0.146, z, 2.54, 0.18, 2.58, blue);
    for (const dx of [-1.08, 1.08])
      for (const dz of [-1.11, 1.11]) {
        disk(x + dx, 0.25, z + dz, 0.23, 0.055, ink);
        disk(x + dx, 0.29, z + dz, 0.155, 0.09, silver);
      }
    disk(x, 0.48, z, 2.26, 0.54, blue);
    pipe(-0.31, 0.59, -0.69, 0.59, 1.65, blue);
    pipe(0.48, 0.59, -0.69, 0.9, 0.15, teal);
    pipe(0.568, 0.59, -0.69, 0.63, 0.06, silver);
    pipe(0.609, 0.59, -0.69, 0.47, 0.025, r.primed ? water : ink);
    disk(x, 0.76, z, 2.47, 0.14, teal);
    disk(x, 0.844, z, 2.23, 0.052, ink);
    // Raised lip around the rotor pocket.
    around(32, (a) => box(x + 1.071 * cos(a), 0.944, z + 1.071 * sin(a), 0.224, 0.23, 0.22, teal, -a));
    disk(x, 0.88, z, 1.95, 0.026, '193d53');
    disk(x, 0.955, z, 0.26, 0.32, steel);
    around(8, (a) => disk(x + 1.16 * cos(a), 0.833, z + 1.16 * sin(a), 0.105, 0.026, ink));
    if (s === 5)
      around(32, (a) =>
        box(x + 1.076 * cos(a), 1.077, z + 1.076 * sin(a), 0.144, 0.052, 0.22, amber, -a),
      );
    box(x, 0.777, z + 1.188, 0.115, 0.421, 0.15, amber);
    // Curved impeller blades, with the damaged rotor on the inspection mat.
    const ix = r.removed ? 1.48 : x,
      iy = r.removed ? 0.18 : 0.9;
    disk(ix, iy, z, 1.82, 0.055, 'b75b21');
    disk(ix, iy + 0.055, z, 0.51, 0.22, amber, 0.66);
    disk(ix, iy + 0.17, z, 0.27, 0.075, steel);
    disk(ix, iy + 0.21, z, 0.13, 0.024, ink);
    around(7, (a, i) => {
      for (let j = 0; j < 4; j++) {
        const chip = r.removed && i === 1;
        if (chip && j === 3) continue;
        const b = a + 0.155 * j,
          radius = 0.284 + 0.15 * j;
        box(
          ix + radius * cos(b),
          iy + 0.094,
          z + radius * sin(b),
          0.218,
          0.15,
          0.087,
          chip && j === 2 ? red : amber,
          -b - 0.18 - j * 0.13,
        );
      }
    });
    // Parts tray. Lift clear before translating the cover, then lower it onto the tray.
    box(1.48, 0.092, z, 2.56, 0.067, 2.69, '172d40');
    for (const k of [-1, 1]) {
      box(1.48, 0.14, z + k * 1.35, 2.62, 0.105, 0.06, steel);
      box(1.48 + k * 1.31, 0.14, z, 0.06, 0.105, 2.76, steel);
    }
    if (!r.removed) {
      const f = r.slide,
        cx = x + 2.84 * Math.max(0, Math.min(1, (f - 0.2) / 0.6)),
        cy = 1.145 + 0.47 * Math.min(1, f * 5) - 1.38 * Math.max(0, (f - 0.8) * 5);
      const rad = (r.angle * PI) / 180;
      disk(cx, cy, z, 2.48, 0.166, blue);
      disk(cx, cy + 0.19, z, 2.13, 0.26, teal, 0.68);
      disk(cx, cy + 0.46, z, 0.83, 0.43, blue);
      disk(cx, cy + 0.72, z, 1.12, 0.14, teal);
      disk(cx, cy + 0.81, z, 0.83, 0.08, silver);
      disk(cx, cy + 0.86, z, 0.635, 0.035, r.primed ? water : ink);
      around(8, (a) => {
        const b = a + rad;
        disk(
          cx + cos(b) * 1.143,
          cy + 0.1,
          z + sin(b) * 1.143,
          0.13,
          0.065,
          s >= 2 && s <= 6 ? ink : silver,
        );
        box(cx + 0.77 * cos(b), cy + 0.265, z + 0.77 * sin(b), 0.67, 0.17, 0.078, blue, -b);
      });
      box(cx + 1.17 * sin(rad), cy + 0.035, z + 1.17 * cos(rad), 0.13, 0.244, 0.22, amber, rad);
    }
    if (r.rub) box(x + 0.64, 0.95, z + 1, 0.48, 0.13, 0.22, red, -0.48);
    if (!r.slide) {
      // Organised tool tray with a combination spanner and parallel sockets
      box(1.47, 0.225, z, 0.22, 0.105, 1.71, silver);
      box(1.47, 0.281, z, 0.108, 0.02, 1.14, steel);
      disk(1.47, 0.22, z + 0.83, 0.5, 0.132, silver);
      disk(1.47, 0.293, z + 0.83, 0.265, 0.036, ink);
      disk(1.47, 0.22, z - 0.8, 0.55, 0.13, silver);
      for (const k of [-1, 1]) box(1.47 + 0.22 * k, 0.22, z - 1, 0.13, 0.13, 0.36, silver);
      for (const k of [-1, 0, 1]) {
        const d = 0.35 + k * 0.06;
        disk(2.24, 0.345, z + k * 0.69, d, 0.42, steel);
        disk(2.24, 0.564, z + k * 0.69, d * 0.62, 0.02, ink);
      }
    }
  } else {
    const r = liftState(s, v);
    // Both pistons share a travel scale. The bores scale with diameter.
    pipe(0, 0.32, 0.12, 0.224, 3.08, water);
    for (const k of [-1, 1]) {
      const x = k * 1.55,
        z = 0.12,
        d = k === -1 ? 0.61 : 0.061 * r.diameter;
      const top = k === -1 ? 1.78 - 0.0275 * r.stroke : 0.8 + 0.0275 * r.rise;
      disk(x, 0.235, z, d + 0.28, 0.36, ink);
      disk(x, 0.426, z, d + 0.25, 0.09, steel);
      pipe(k * 1.02, 0.325, z, 0.34, 0.23, steel);
      disk(x, (top + 0.46) / 2, z, d, top - 0.46, water);
      const rim = k === -1 ? 1.975 : 2.23;
      glass(x, (rim + 0.45) / 2, z, d + 0.091, rim - 0.45);
      disk(x, rim, z, d + 0.16, 0.082, steel);
      disk(x, rim + 0.049, z, d + 0.01, 0.021, ink);
      disk(x, top, z, d, 0.114, ink);
      disk(x, top + 0.08, z, d, 0.072, k === 1 ? amber : teal);
      const rodTop = k === -1 ? 3.275 - 0.0275 * r.stroke : 2.64 + 0.0275 * r.rise;
      disk(x, (top + rodTop) / 2, z, d * 0.44, rodTop - top, silver);
      disk(x, rodTop, z, d + 0.24, 0.172, k === -1 ? teal : amber);
      disk(x, rodTop + 0.098, z, d + 0.06, 0.045, k === -1 ? '71eed2' : 'ffe197');
      // A fixed external scale and a travelling coloured pointer
      const u = x + k * (d / 2 + 0.19);
      box(u, (rim + 0.45) / 2, z, 0.11, rim - 0.45, 0.15, silver);
      for (let i = 0; i <= 10; i++)
        box(u, 0.55 + 0.1375 * i, z + 0.08, i % 2 ? 0.063 : 0.11, 0.026, 0.023, ink);
      box(u, top, z + 0.115, 0.27, 0.061, 0.056, k === 1 ? amber : '4cfedb');
    }
    if (r.air)
      for (const [x, y, d] of [
        [-0.59, 0.33, 0.116],
        [-0.414, 0.314, 0.08],
        [-0.24, 0.34, 0.105],
        [0.46, 0.323, 0.117],
        [0.638, 0.34, 0.074],
      ]) {
        disk(x, y, 0.218, d, d, 'e7fcff');
      }
  }
  return p;
}
