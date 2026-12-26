import { project } from '../et/projection.js';
import { chain, diagonal, levels, sights } from './survey-course.js';

export function offsetGuide(target, peg) {
  const dx = peg - target;
  return {
    angle: (Math.atan2(chain.offset, Math.abs(dx)) * 180) / Math.PI,
    length: Math.hypot(dx, chain.offset),
  };
}

// Horizontal scale is compressed on the staff stations to show the entire line of sight.
export function surveyModel(id, stage = 0, value = 0, angle = 0, progress = 1) {
  const parts = [],
    pins = [];
  const yaw = angle + (id === 6 ? 0.12 : -0.24),
    c = Math.cos(yaw),
    s = Math.sin(yaw);
  const pos = (x, y, z) => [x * c + z * s, y + 0.19, z * c - x * s];
  const mark = (x, y, z, label) => {
    let [px, py] = project(pos(x, y, z));
    py = Math.max(38, py);
    // Separate labels when a rotation puts two rods in the same sight line.
    while (pins.some(([u, w]) => Math.abs(u - px) < 66 && Math.abs(w - py) < 72)) py += 72;
    pins.push([px, py, label]);
  };
  const box = (x, y, z, w, h, d, color, r = 0, tilt = 0, shape = -1) =>
    parts.push([...pos(x, y, z), w, h, d, color, shape, yaw + r, tilt]);
  const tube = (x, y, z, w, h, color, top = 1) => box(x, y, z, w, h, w, color, 0, 0, top);
  function beam([x, y, z], [u, v, w], width, color, shape = -1) {
    const flat = Math.hypot(u - x, w - z);
    box(
      (x + u) / 2,
      (y + v) / 2,
      (z + w) / 2,
      width,
      Math.hypot(flat, v - y),
      width,
      color,
      Math.atan2(z - w, u - x),
      -Math.atan2(flat, v - y),
      shape,
    );
  }
  const ink = '1d384c',
    pale = 'f7f6e8',
    red = 'ed5534',
    gold = 'ffb524',
    steel = 'b9d6d7',
    teal = '01796c',
    grass = '91bd5b';
  const plan = id === 6;
  const half = plan ? 2.34 : 1.85;
  box(0, -0.32, 0, 6.45, 0.31, 2 * half, '855236');
  box(0, -0.15, 0, 6.48, 0.1, 2 * half + 0.02, 'b57748');
  box(0, -0.06, 0, 6.5, 0.14, 2 * half + 0.04, grass);
  function tree(x, z, base, h) {
    tube(x, base + h * 0.27, z, 0.085, h * 0.54, '72412b');
    for (let i = 0; i < 3; i++)
      tube(
        x,
        base + h * (0.48 + 0.21 * i),
        z,
        (0.56 - 0.09 * i) * h,
        0.46 * h,
        ['245f45', '328454', '549f51'][i],
        0.04,
      );
  }
  function rod(x, z, label) {
    tube(x, 0.075, z, 0.24, 0.12, ink);
    for (let i = 0; i < 6; i++) tube(x, 0.17 + 0.13 * i, z, 0.075, 0.13, i % 2 ? pale : red);
    tube(x, 0.92, z, 0.105, 0.06, red);
    mark(x, 1.23, z, label);
  }
  if (plan) {
    const scale = 4.86 / diagonal,
      base = -0.53,
      at = (m) => -2.43 + m * scale;
    const A = [at(0), base],
      B = [0, base + 2.43],
      C = [at(diagonal), base],
      D = [at(chain.d), base - scale * chain.offset],
      E = [at(chain.e), D[1]];
    const corners = [A, B, C, D, E];
    tree(-2.8, -1.45, 0, 1.07);
    tree(2.8, 1.34, 0, 0.95);
    tree(-2.45, 1.6, 0, 0.62);
    // Narrow strips keep the triangular field surfaces inside the surveyed boundary.
    for (let i = 0; i < 40; i++) {
      const m = ((i + 0.5) * diagonal) / 40,
        x = at(m);
      const below = Math.min(m, diagonal - m) * scale;
      const above =
        Math.min(m / chain.e, 1, (diagonal - m) / (diagonal - chain.d)) * chain.offset * scale;
      box(
        x,
        0.028,
        base + below / 2,
        0.123,
        0.036,
        below,
        stage === 3 ? 'ffcb64' : i % 4 < 2 ? '60ab76' : '6eb67b',
      );
      box(
        x,
        0.028,
        base - above / 2,
        0.123,
        0.036,
        above,
        stage >= 4
          ? m < chain.e || m > chain.d
            ? 'ffce65'
            : 'efa446'
          : i % 4 < 2
            ? 'c7d872'
            : 'c3d369',
      );
    }
    corners.forEach(([x, z], i) => {
      const [u, w] = corners[(i + 1) % 5];
      beam([x, 0.1, z], [u, 0.1, w], 0.044, pale);
      rod(x, z, 'ABCDE'[i]);
    });
    const length = stage === 0 ? progress : 1;
    beam([A[0], 0.12, base], [at(diagonal * Math.max(0.01, length)), 0.12, base], 0.085, ink);
    for (let m = 0; m <= 14 * length; m++)
      box(at(m), 0.17, base, 0.03, 0.015, 0.11, m % 5 ? steel : gold);
    for (const [i, target] of [chain.e, chain.d].entries()) {
      if (stage <= i) continue;
      const active = stage === i + 1;
      const m = active ? (i ? 4 : 8) * (1 - progress) + value * progress : target;
      const x = at(m),
        straight = m === target;
      beam([x, 0.16, base], [at(target), 0.16, D[1]], 0.072, straight ? teal : red);
      if (straight) {
        const dx = i ? -0.2 : 0.2;
        box(x + dx / 2, 0.18, base - 0.2, 0.22, 0.028, 0.035, ink);
        box(x + dx, 0.18, base - 0.1, 0.035, 0.028, 0.22, ink);
      }
      tube(x, 0.24, base, 0.15, 0.23, active ? gold : teal);
      if (active) tube(x, 0.38, base, 0.24, 0.08, gold);
    }

    return { parts, pins };
  }
  const gradient = id === 5;
  const stations = gradient ? sights : levels;
  const active = gradient ? (stage < 2 ? 0 : 1) : stage < 2 ? 0 : stage < 4 ? 1 : 2;
  const sight = 2.06;
  const points = stations.map((row, i) => ({
    x: gradient ? (i ? 2.5 : -2.08) : (i - 1) * 2.43,
    z: gradient ? 0 : i === 1 ? -1.23 : 0.62,
    y: sight - (row.middle ?? row.reading) * 0.0072,
    label: row.station,
  }));
  const cx = 0,
    cz = gradient ? 0 : 0.62;
  const ground = gradient ? 0.55 : 0.48;
  const pads = gradient
    ? [
        [-2.19, 1.99, points[0].y],
        [0, 2.39, ground],
        [2.19, 1.99, points[1].y],
      ]
    : [
        [-2.2, 1.98, points[0].y],
        [0, 2.42, ground],
        [2.2, 1.98, points[2].y],
      ];
  function bank(x, z, w, d, y) {
    box(x, y / 2, z, w, y, d, 'b87c4d');
    box(x, y - 0.025, z, w + 0.02, 0.057, d + 0.02, grass);
  }
  for (const [x, w, y] of pads) bank(x, 0, w, 3.62, y);
  if (!gradient) bank(0, -1.19, 2.4, 1.2, points[1].y);
  tree(-2.77, -1.19, points[0].y, 1.18);
  tree(-2.16, -1.38, points[0].y, 0.7);
  tree(2.87, -1.32, points.at(-1).y, 0.82);
  for (const [i, { x, y, z, label }] of points.entries()) {
    const h = sight - y + 0.35;
    tube(x, y + 0.025, z, 0.46, 0.055, i === active ? gold : ink);
    box(x, y + h / 2, z, 0.19, h, 0.085, pale);
    for (let k = 0; k < h / 0.072 - 1; k++) {
      box(
        x + (k % 2 ? 0.041 : 0),
        y + (k + 0.5) * 0.072,
        z + 0.047,
        k % 2 ? 0.085 : 0.165,
        0.039,
        0.02,
        k % 10 < 5 ? red : ink,
      );
    }
    box(x, y + h, z, 0.205, 0.05, 0.11, ink);
    mark(x, y + h + 0.33, z, label);
  }
  // Optical level on a three-legged stand. The telescope pivots about the sight line.
  for (let k = 0; k < 3; k++) {
    const r = (k * 2 * Math.PI) / 3 + 0.25;
    const leg = (d, h) => [cx + Math.cos(r) * d, h, cz + Math.sin(r) * d];
    beam(leg(0.73, ground), leg(0.17, sight - 0.34), 0.072, ink);
    beam(leg(0.62, ground + 0.21), leg(0.17, sight - 0.34), 0.127, gold);
    beam(leg(0.74, ground), leg(0.67, ground + 0.12), 0.11, steel);
  }
  tube(cx, sight - 0.37, cz, 0.62, 0.13, gold);
  tube(cx, sight - 0.25, cz, 0.45, 0.13, ink);
  tube(cx, sight - 0.15, cz, 0.36, 0.1, steel);
  const pt = points[active];
  const heading = Math.atan2(cz - pt.z, pt.x - cx);
  const tilt = stage === 0 ? 0.035 * (value * progress - 4 * (1 - progress)) : 0;
  const axis = (d) => [
    cx + Math.cos(heading) * d,
    sight + Math.sin(tilt) * d,
    cz - Math.sin(heading) * d,
  ];
  box(cx, sight, cz, 0.89, 0.35, 0.42, gold, heading, tilt);
  beam(axis(-0.67), axis(-0.41), 0.25, ink, 1);
  beam(axis(0.43), axis(0.63), 0.37, ink, 1);
  beam(axis(0.63), axis(0.65), 0.25, '50d4ee', 1);
  tube(cx, sight + 0.2, cz, 0.24, 0.07, ink);
  const span = Math.hypot(pt.x - cx, pt.z - cz);
  if (stage > 0 || !tilt) {
    const reach = 0.66 + (span - 0.66) * progress;
    beam(axis(0.65), axis(reach), 0.041, 'ff6036');
    if (progress === 1) box(pt.x, sight, pt.z + 0.065, 0.31, 0.055, 0.04, 'ff7e27');
  }
  if (gradient) mark(0, ground + 0.12, 0.93, 'C');
  return { parts, pins };
}
