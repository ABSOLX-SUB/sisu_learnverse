import { project } from '../et/projection.js';
import { chips, samplePairs, masses } from './soil-course.js';

// World coordinates use the same projection and lighting as the ET benches.
// Angle also transforms the anchors for the interactive sample labels.
export function fieldModel(id, stage = 0, value = 0, angle = 0, time = 0, move = null) {
  const parts = [],
    pins = [];
  const yaw = angle - 0.18,
    c = Math.cos(yaw),
    s = Math.sin(yaw);
  function pos(x, y, z) {
    return [x * c + z * s, y + 0.18, z * c - x * s];
  }
  function box(x, y, z, w, h, d, color, top = -1, tilt = 0, r = 0, glass = 0) {
    parts.push([...pos(x, y, z), w, h, d, color, top, yaw + r, tilt, glass]);
  }
  function tube(x, y, z, d, h, color, top = 1, glass = 0) {
    box(x, y, z, d, h, d, color, top, 0, 0, glass);
  }
  function tag(x, y, z, label) {
    pins.push([...project(pos(x, y, z)).slice(0, 2), label]);
  }
  const ink = '20394e',
    metal = '91a9ba',
    pale = 'e3f0f0',
    green = '138477',
    gold = 'ffbd40',
    aqua = '63c9ed',
    soil = '8c4f35';
  box(0, -0.17, 0, 6.15, 0.27, 3.45, ink);
  box(0, -0.045, 0, 6.24, 0.12, 3.53, 'b9d6d7');
  box(0, 0.015, 0, 6.04, 0.045, 3.32, 'def0ee');
  for (const x of [-2.92, 2.92])
    for (const z of [-1.56, 1.56]) tube(x, 0.055, z, 0.095, 0.04, metal);
  function balance(x, z) {
    box(x, 0.17, z, 1.95, 0.27, 1.57, ink);
    box(x, 0.33, z, 1.96, 0.09, 1.58, 'd0e3e8');
    box(x, 0.195, z + 0.792, 0.83, 0.15, 0.02, '67d8c4');
    for (const i of [0, 1])
      box(x + 0.59 + i * 0.18, 0.19, z + 0.794, 0.115, 0.1, 0.035, i ? gold : pale);
    tube(x, 0.42, z, 1.38, 0.11, metal);
    tube(x, 0.49, z, 1.32, 0.04, 'c7d7df');
  }
  function beaker(x, z, fill, color) {
    tube(x, 0.6, z, 0.95, 1.1, 'bce6ed', 1, 0.18);
    tube(x, 1.16, z, 1.01, 0.055, 'aacdd4', 1, 0.47);
    tube(x, 0.083, z, 0.94, 0.08, metal, 1, 0.5);
    if (fill > 0) tube(x, 0.1 + fill / 2, z, 0.89, fill, color, 1);
    for (let j = 0; j < 7; j++)
      box(x, 0.22 + j * 0.13, z + 0.477, j % 2 ? 0.12 : 0.24, 0.022, 0.018, ink);
  }
  function probe(x, z) {
    // Lift above the rim before travelling horizontally, then lower into the next sample.
    const t = move?.progress ?? 1;
    const y = 0.96 * Math.min(1, 4 * t, 4 * (1 - t));
    if (move) {
      const f = Math.max(0, Math.min(1, (t - 0.25) * 2));
      const base = move.from < 0 ? x : (move.from - 1) * (id === 1 ? 1.95 : 1.82);
      x = base + (x - base) * f * f * (3 - 2 * f);
    }
    tube(x, 0.9 + y, z, 0.115, 1.16, '40586b');
    tube(x, 1.67 + y, z, 0.245, 0.52, metal);
    box(x, 2.12 + y, z, 0.76, 0.9, 0.43, ink);
    box(x, 2.12 + y, z + 0.2, 0.69, 0.81, 0.09, green);
    box(x, 2.25 + y, z + 0.25, 0.57, 0.31, 0.025, 'c0efcf');
    for (let i = -1; i <= 1; i++)
      box(x + i * 0.18, 1.94 + y, z + 0.26, 0.115, 0.105, 0.04, i ? ink : gold);
    tube(x, 2.6 + y, z, 0.22, 0.09, metal);
  }
  if (id === 0) {
    box(0, 0.075, 0, 5.86, 0.1, 3.16, '739756');
    tube(-1.8, 0.24, 0, 1.04, 0.27, ink);
    tube(-1.8, 1.46, 0, 0.16, 2.35, metal);
    tube(-1.8, 2.61, 0, 0.36, 0.36, green);
    for (let i = 0; i < 3; i++) {
      const a = time * 2 + (i * Math.PI * 2) / 3;
      box(-1.8 + 0.44 * Math.cos(a), 2.63, -0.44 * Math.sin(a), 0.94, 0.07, 0.07, ink, -1, 0, a);
      box(
        -1.8 + 0.94 * Math.cos(a),
        2.63,
        -0.94 * Math.sin(a),
        0.44,
        0.37,
        0.44,
        gold,
        0.5,
        Math.PI / 2,
        a + Math.PI / 2,
      );
    }
    tube(0, 0.23, 0.57, 0.99, 0.23, ink);
    tube(0, 1.17, 0.57, 0.76, 1.75, 'caeefa', 1, 0.24);
    tube(0, 2.13, 0.57, 0.8, 0.42, metal, 1.5);
    tube(0, 2.35, 0.57, 1.23, 0.045, ink);
    const h = 0.06 + Math.min(20, stage === 1 ? value : 12) * 0.067;
    tube(0, 0.35 + h / 2, 0.57, 0.7, h, aqua);
    for (let i = 0; i < 9; i++) box(0, 0.4 + 0.17 * i, 0.956, i % 2 ? 0.1 : 0.2, 0.023, 0.025, ink);
    for (let i = 0; i < 2; i++) {
      const x = 1.5 + i * 0.64;
      box(x, 1.25, -0.17, 0.56, 2.31, 0.22, pale);
      tube(x, 0.42, 0.02, 0.23, 0.24, i ? aqua : 'ef7049');
      tube(x, 1.33, 0.02, 0.095, 1.8, metal);
      const h = i ? 1.19 : 1.47;
      tube(x, 0.45 + h / 2, 0.05, 0.085, h, i ? aqua : 'ef7049');
      for (let j = 0; j < 10; j++) box(x + 0.15, 0.6 + j * 0.17, -0.04, 0.11, 0.018, 0.03, ink);
    }
    if (stage === 2) {
      tag(1.5, 2.72, -0.17, '32 °C');
      tag(2.14, 2.35, 0.12, '26 °C');
    }
  } else if (id === 1) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.95;
      box(x, 0.18, -0.88, 1.61, 0.28, 1.26, 'a86030');
      box(x, 0.34, -0.88, 1.53, 0.08, 1.17, ['a6693c', soil, '875030'][i]);
      for (let j = -1; j <= 1; j++) {
        const u = x + j * 0.46,
          z = -0.88 + (j % 2) * 0.15;
        tube(u, 0.64, z, 0.05, 0.56, '488752');
        for (let k = -1; k <= 1; k += 2) {
          box(u + k * 0.11, 0.75, z, 0.36, 0.08, 0.22, k === 1 ? '78b942' : '3d9559', -1, k * 0.56);
          box(u + k * 0.065, 0.93, z, 0.23, 0.07, 0.14, '97c751', -1, k * 0.85);
        }
      }
      tube(x, 0.055, 0.76, 1.29, 0.05, i === value ? gold : ink);
      beaker(x, 0.76, 0.65, ['b88959', '98623a', 'ab7753'][i]);
      tag(x, 0.12, 1.66, 'ABC'[i]);
    }
    if (value >= 0) probe((value - 1) * 1.95, 0.76);
  } else if (id === 2) {
    if (stage === 2) {
      balance(-1.36, 0.18);
      tube(-1.36, 0.6, 0.18, 1.26, 0.16, ink, 1.07);
      tube(-1.36, 0.68 + value * 0.006, 0.18, 1.22, 0.04 + value * 0.012, soil, 0.77);
      tag(-1.36, 0.15, 1.24, value + ' g');
      tube(1.24, 0.28, -0.12, 1.97, 0.46, metal, 1.05);
      tube(1.24, 0.51, -0.12, 1.91, 0.06, ink);
      for (let i = -6; i <= 6; i++) {
        const d = 2 * Math.sqrt(0.92 ** 2 - (i * 0.14) ** 2);
        box(1.24 + i * 0.14, 0.55, -0.12, 0.025, 0.024, d, metal);
        box(1.24, 0.55, -0.12 + i * 0.14, d, 0.024, 0.025, metal);
      }
      tube(1.24, 0.59, -0.12, 1.05, 0.16, soil, 0.62);
      tag(1.24, 0.15, 1.24, '2 mm');
    } else {
      for (let i = 0; i < 3; i++) {
        const x = (i - 1) * 1.82;
        tube(x, 0.06, 0.16, 1.32, 0.065, i === Math.min(2, stage) ? gold : ink);
        beaker(
          x,
          0.16,
          i < 2 ? 0.72 : stage === 3 ? 0.15 + value * 0.005 : stage === 4 ? 0.65 : 0.14,
          ['ee9388', '65ca9f', soil][i],
        );
        tag(
          x,
          0.11,
          1.25,
          i === 0 ? 'pH 4' : i === 1 ? 'pH 7' : stage === 3 ? value + ' mL' : '20 g',
        );
      }
      if (stage !== 3) probe((Math.min(2, stage) - 1) * 1.82, 0.16);
      else {
        tube(1.82, 2.14, 0.16, 0.47, 1.1, 'a2ddea', 1, 0.38);
        tube(1.82, 1.54, 0.16, 0.47, 0.12, metal, 0.3);
        if (value > 0 && value < 150) tube(1.82, 1.13, 0.16, 0.055, 0.82, aqua);
      }
    }
  } else if (id === 3) {
    const active = Math.min(2, Math.floor(stage / 2));
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.85,
        wet = i === active && stage % 2 === 1;
      tube(x, 0.16, -0.82, 1.44, 0.22, i === active ? gold : metal, 1.11);
      tube(x, 0.29, -0.82, 1.41, 0.14, chips[samplePairs[i][+wet]][1], 0.96);
      tag(x, 0.99, -0.82, 'ABC'[i]);
    }
    box(0, 0.09, 0.69, 5.35, 0.1, 1.33, ink);
    chips.forEach((chip, i) => {
      const x = (i - 2.5) * 0.84;
      box(x, 0.17, 0.69, 0.76, 0.07, 1.08, pale);
      box(x, 0.22, 0.69, 0.67, 0.05, 0.95, chip[1]);
    });
  } else {
    const air = stage === 1;
    const filled = stage >= 2;
    for (let i = 0; i < 2; i++) {
      const x = (i - 0.5) * 2.8,
        z = 0.12;
      balance(x, z);
      const water = i === 1 ? filled : air || filled;
      const solids = (i === 0 && stage > 0) || (i === 1 && stage === 0);
      tube(x, 1.15, z, 1.15, 1.25, 'bfe4eb', 1, 0.2);
      tube(x, 1.95, z, 1.15, 0.35, 'bfe4eb', 0.37, 0.28);
      tube(x, 2.35, z, 0.43, 0.5, 'bfe4eb', 1, 0.32);
      tube(x, 2.31, z, 0.47, 0.035, 'df624e');
      if (solids) tube(x, 0.78, z, 1.08, 0.52, soil);
      if (water) {
        const base = solids ? 1.04 : 0.54;
        tube(x, (1.77 + base) / 2, z, 1.09, 1.77 - base, aqua, 1, 0.5);
        tube(x, 1.93, z, 1.09, 0.35, aqua, 0.34, 0.52);
        tube(x, 2.21, z, 0.37, 0.2, aqua, 1, 0.58);
      }
      if (air && i === 0)
        for (let k = 0; k < 6; k++)
          tube(
            x + 0.29 * Math.sin(k * 8),
            1.15 + 0.55 * ((k * 0.25 + time * 0.27) % 1),
            z + 0.49,
            0.12,
            0.11,
            pale,
          );
      if (filled || stage === 0) tube(x, 2.62, z, 0.5, 0.23, green, 0.86);
      tag(x, 0.18, 1.24, air ? (i ? 'M₁' : '?') : masses[(filled ? 2 : 0) + i] + ' g');
    }
  }
  return { parts, pins };
}
