import { site, plot, rad, surveyState, opposite } from './survey-state.js';

const { cos, sin, PI } = Math;
const cream = 'fdf2d4',
  white = 'f5fbff',
  red = 'ed5536',
  ink = '203249',
  gold = 'ffb628',
  grass = '80b96b',
  dark = '2d6556',
  steel = '91a9ba',
  mint = '42ddd2';
export function model(id, s, done = [], v = 0) {
  const r = surveyState(id, s, v),
    p = [];
  const box = (x, y, z, w, h, d, c, angle = 0, tilt = 0) =>
    p.push([x, y, z, w, h, d, c, -1, angle, tilt]);
  const disk = (x, y, z, w, h, c, top = 1) => p.push([x, y, z, w, h, w, c, top, 0]);
  function line([x, y, z], [u, b, w], c, d = 0.045) {
    const dx = u - x,
      dy = b - y,
      dz = w - z,
      l = Math.hypot(dx, dz);
    if (l + Math.abs(dy) < 0.0001) return;
    box(
      (x + u) / 2,
      (y + b) / 2,
      (z + w) / 2,
      Math.hypot(l, dy),
      d,
      d,
      c,
      -Math.atan2(dz, dx),
      Math.atan2(dy, l),
    );
  }
  const tape = ([x, z], [u, w], c = gold, d = 0.052, y = 0.064) => line([x, y, z], [u, y, w], c, d);
  const rod = ([x, z], y = 0, h = 1.05) => {
    disk(x, y + 0.045, z, 0.28, 0.09, ink);
    for (let i = 0; i < 6; i++) disk(x, y + (h * (i + 0.5)) / 6, z, 0.085, h / 6, i % 2 ? red : white);
    disk(x, y + h, z, 0.17, 0.07, red);
  };
  function pine(x, z, h) {
    disk(x, h * 0.19, z, h * 0.103, h * 0.38, '834933');
    for (let i = 0; i < 3; i++)
      disk(
        x,
        h * (0.404 + 0.183 * i),
        z,
        h * (0.45 - 0.079 * i),
        h * 0.462,
        ['285946', '327559', '45965c'][i],
        0.025,
      );
  }
  function tripod(x, z, h, yaw = 0, tilt = 0, base = 0) {
    const y = h + base;
    for (let i = 0; i < 3; i++) {
      const a = (2 * PI * i) / 3 + 0.52;
      const at = (f) => [
        x + (0.08 + 0.35 * f) * cos(a),
        y - 0.26 - f * (h - 0.26),
        z + (0.08 + 0.35 * f) * sin(a),
      ];
      line(at(0), at(0.68), gold, 0.088);
      line(at(0.68), at(1), ink, 0.056);
      line(at(0.6), at(0.73), steel, 0.097);
    }
    disk(x, y - 0.26, z, 0.48, 0.095, ink);
    disk(x, y - 0.177, z, 0.35, 0.096, gold);
    box(x, y - 0.07, z, 0.25, 0.22, 0.31, steel, yaw);
    box(x, y, z, 0.57, 0.234, 0.28, gold, yaw, tilt);
    for (const sign of [1, -1]) {
      const d = sign * 0.328 * cos(tilt);
      p.push([
        x + d * cos(yaw),
        y + sign * 0.328 * sin(tilt),
        z - d * sin(yaw),
        0.209,
        0.143,
        0.209,
        ink,
        1,
        yaw,
        tilt - PI / 2,
      ]);
    }
  }
  box(0, -0.362, 0, 6.22, 0.26, 4.32, '503f36');
  box(0, -0.196, 0, 6.23, 0.137, 4.33, 'a76e44');
  box(0, -0.068, 0, 6.26, 0.135, 4.36, grass);
  for (const [x, z, h] of [
    [-2.7, -1.8, 0.91],
    [-2.27, -1.94, 0.57],
    [2.72, -1.74, 0.8],
    [2.45, -1.93, 0.53],
    [-2.79, 1.82, 0.56],
  ])
    pine(x, z, h);
  for (const [x, z] of [
    [-2.4, 1.81],
    [-2.12, 1.89],
    [2.72, 1.9],
    [2.86, 1.55],
    [1.93, -1.86],
    [-1.69, -1.91],
  ])
    disk(x, 0.076, z, 0.255, 0.17, dark, 0.5);
  if (id === 58 || id === 59) {
    const {
        A,
        B,
        H: [hx, hz],
      } = site,
      T = id === 58 ? site.T : [0.52, -0.52];
    box(hx, 0.34, hz, 1.31, 0.68, 1.22, cream);
    for (const sign of [-1, 1])
      box(hx + 0.373 * sign, 0.87, hz, 0.88, 0.097, 1.46, 'cf5640', 0, -sign * 0.445);
    box(hx, 0.262, hz + 0.621, 0.295, 0.526, 0.06, '754330');
    for (const k of [-1, 1]) {
      box(hx + 0.45 * k, 0.399, hz + 0.625, 0.237, 0.27, 0.058, '3c728a');
      box(hx + 0.45 * k, 0.399, hz + 0.661, 0.031, 0.27, 0.021, cream);
    }
    box(-0.86, 0.015, 1.35, 1.97, 0.03, 0.41, 'ebd398');
    pine(...T, 1.76);
    pine(2.35, 1.37, 0.81);
    tape(A, B);
    rod(A);
    rod(B);
    if (id === 58) {
      if (s >= 2) tape(A, T, white);
    } else {
      const f = [0, A[1] - (r.chain * 3.12) / 18],
        target = [(r.offset * 3.12) / 18, f[1]];
      tape(f, T, white, 0.06, 0.095);
      tape(f, target, mint, 0.081, 0.108);
      disk(target[0], 0.145, target[1], 0.18, 0.26, red);
      disk(f[0], 0.1, f[1], 0.19, 0.105, ink);
      for (let i = 1; i < 18; i++)
        box(0, 0.069, A[1] - (3.12 * i) / 18, i % 3 ? 0.103 : 0.201, 0.024, 0.026, cream);
    }
  } else if (id === 60) {
    const x = 1.694 - r.distance * 0.31,
      y = 0.465;
    pine(1.694, 0, 0.31 * 8.502);
    // Tripod is drawn to the stated eye height, with a clear horizontal reference.
    tripod(x, 0, y, 0, rad(r.angle));
    line([x, y, 0], [1.694, y, 0], white, 0.028);
    const d = Math.min(r.distance, 8.6 / Math.max(0.01, Math.tan(rad(r.angle))));
    line([x, y, 0], [x + 0.31 * d, y + 0.31 * opposite(d, r.angle), 0], gold, 0.046);
    tape([x, 0.52], [1.694, 0.52], cream);
    for (let i = 0; i <= r.distance; i++) box(x + i * 0.31, 0.072, 0.52, 0.037, 0.03, 0.127, ink);
  } else if (id === 61) {
    const b = -1.26,
      a = 1.26,
      w = 1.5;
    box(0, 0.02, 0, 6.27, 0.057, 2.52, '2395b3');
    for (const sign of [-1, 1]) box(0, 0.055, 1.26 * sign, 6.26, 0.074, 0.104, 'e5c489');
    for (let i = 0; i < 22; i++)
      box(
        -2.9 + ((i * 1.31) % 5.83),
        0.057,
        -1.09 + ((i * 0.53) % 2.17),
        0.14 + (i % 4) * 0.091,
        0.017,
        0.033,
        '82dbe2',
      );
    for (const point of [
      [-w, a],
      [-w, b],
    ])
      rod(point, 0.08, 0.88);
    if (!s) rod([w, a], 0.08, 0.88);
    tape([-w, a], [-w, b], white, 0.042, 0.116);
    const angle = rad(r.turn);
    const length = Math.min(3, 0.8 / Math.max(0.01, -cos(angle)));
    tape([-w, a], [-w + length * sin(angle), a - length * cos(angle)], gold, 0.061, 0.143);
    if (s >= 1) {
      const sight = rad(r.angle),
        len = Math.min(3 / cos(sight), 2.95 / Math.max(0.01, sin(sight)));
      line([w, 0.76, a], [w - len * cos(sight), 0.76, a - len * sin(sight)], gold, 0.047);
      tripod(w, a, 0.76, PI - sight);
    }
  } else if (id === 62) {
    const { A, B, C, D } = plot;
    for (const point of Object.values(plot)) rod(point, 0, 0.76);
    tape(A, [A[0] + r.baseline * 0.09, A[1]], gold);
    if (s >= 1) for (const point of [A, B]) tape(point, C, white);
    if (s >= 2) for (const point of [A, B]) tape(point, D, white);
    if (s >= 3) tape(C, D, red, 0.078, 0.1);
  } else if (id === 64) {
    const a = rad(r.bearing),
      o = [0, 0],
      corners = [
        [0, -1.65],
        [Math.sqrt(3), -1],
        [1.13, 1.52],
        [-1.98, 0.69],
      ];
    for (const [i, point] of corners.entries()) {
      rod(point);
      if (s >= 2) tape(o, point, cream);
      if (s >= 3) tape(point, corners[(i + 1) % 4], mint);
    }
    tape(o, corners[0], white);
    tripod(0, 0, 1.25, PI / 2 - a);
    line([0, 1.25, 0], [2 * sin(a), 1.25, -2 * cos(a)], gold);
  } else {
    const exam = id === 84;
    const heights = exam ? [0.9, 0.59, 0.24, 0.1] : [0.56, 0.13];
    const x = exam ? [-2.38, -0.84, 0.81, 2.38] : [-1.8, 1.8];
    const y = r.second ? 1.2 : heights[0] + (exam ? 1.23 : 1.25);
    heights.forEach((h, i) => {
      const width = exam ? 1.57 : 2.84;
      const centre = exam ? x[i] : x[i] * 0.79;
      box(centre, h / 2, 0, width, h, 2.64, 'b59261');
      box(centre, h, 0, width, 0.041, 2.65, 'a0c667');
      const z = 0.37;
      box(x[i], h + 1.04, z, 0.142, 2.08, 0.083, cream);
      for (let j = 0; j < 10; j++)
        box(x[i], h + 0.106 + j * 0.2, z + 0.051, 0.139, 0.082, 0.023, j % 2 ? red : ink);
      if (s >= 3 && i) {
        const mid = (x[i - 1] + x[i]) / 2;
        line([x[i - 1], heights[i - 1] + 0.06, 0.95], [mid, heights[i - 1] + 0.06, 0.95], gold);
        line([mid, heights[i - 1] + 0.06, 0.95], [mid, h + 0.06, 0.95], gold);
        line([mid, h + 0.06, 0.95], [x[i], h + 0.06, 0.95], gold);
      }
    });
    const pos = r.second ? 1.59 : exam ? -1.54 : -0.54;
    tripod(pos, -0.45, y, 0, 0, r.second ? 0.1 : heights[0]);
    for (const i of r.second ? [2, 3] : exam ? [0, 1, 2] : [0, 1])
      line([pos, y, -0.45], [x[i], y, 0.37], mint, 0.026);
    if (s === 1) {
      const i = exam ? 0 : 1;
      box(x[i], heights[i] + v, 0.452, 0.363, 0.046, 0.093, gold);
    }
  }
  return p;
}
