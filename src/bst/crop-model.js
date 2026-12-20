import { bench } from './bench.js';
import { colourBatch, inRange, mangoReadings, samples } from './crop-course.js';
const ink = '20394e',
  steel = '91a9ba',
  teal = '128476',
  cream = 'fff5df',
  gold = 'ffbf37',
  leaf = '4f952f',
  blue = '418bd2',
  orange = 'ea7130';
const xs = [-1.95, 0, 1.95],
  shades = ['7ca838', 'f9c438', 'f28b26'];
const half = Math.PI / 2;
export const progressValue = (a, b, p) => a + (b - a) * p;

function fruit({ tube, box }, x, y, z, s, col, papaya = false, small = false) {
  const profile = small
    ? [0.26, 0.83, 1, 0.78, 0.21]
    : papaya
      ? [0.18, 0.56, 0.82, 0.98, 1, 0.94, 0.84, 0.68, 0.46, 0.29]
      : [0.18, 0.55, 0.83, 0.97, 1, 0.98, 0.85, 0.62, 0.26];
  const height = (papaya ? 1.63 : 1.16) * s,
    dy = height / (profile.length - 1);
  for (let j = 1; j < profile.length; j++) {
    const r = profile[j - 1],
      k = (j - 0.5) / (profile.length - 1);
    tube(
      x + (papaya ? 0 : 0.105 * s * (k - 0.6)),
      y + dy * (j - 0.5),
      z,
      r * s,
      dy + 0.003,
      col,
      profile[j] / r,
    );
  }
  const head = x + (papaya ? 0 : 0.04 * s);
  box(head, y + height + 0.053 * s, z, 0.08 * s, 0.18 * s, 0.08 * s, '86532e', 0.8, -0.17);
  if (!small) {
    box(
      head + 0.217 * s,
      y + height + 0.136 * s,
      z,
      0.166 * s,
      0.47 * s,
      0.255 * s,
      leaf,
      0.08,
      -1.36,
    );
    box(
      head - 0.127 * s,
      y + height + 0.149 * s,
      z,
      0.14 * s,
      0.351 * s,
      0.197 * s,
      '87b446',
      0.07,
      1.17,
    );
  }
}
function stand({ box, tag }, x, i, selected, depth = 2.12) {
  box(x, 0.14, 0, 1.73, 0.18, depth, ink);
  box(x, 0.255, 0, 1.63, 0.063, depth - 0.09, selected ? '57d9b1' : 'b9d6d7');
  tag(x, 0.23, 1.28, 'ABC'[i]);
}
function instrument(b, x, y, z, i, s) {
  const { box, tube } = b;
  if (i === 0) {
    box(x, y + 1.12 * s, z, 0.65 * s, 1.16 * s, 0.39 * s, teal);
    box(x, y + 1.31 * s, z + 0.205 * s, 0.5 * s, 0.38 * s, 0.036 * s, 'cdf4d8');
    tube(x, y + 0.85 * s, z, 0.17 * s, 0.14 * s, ink);
    box(x, y + 0.87 * s, z + 0.21 * s, 0.22 * s, 0.13 * s, 0.041 * s, gold);
    tube(x, y + 0.28 * s, z, 0.152 * s, 0.6 * s, steel);
    tube(x, y + 0.067 * s, z, 0.167 * s, 0.16 * s, ink);
  } else if (i === 1) {
    tube(x, y + 0.54 * s, z, 0.19 * s, 1.02 * s, steel);
    tube(x, y + 0.13 * s, z, 0.33 * s, 0.24 * s, ink);
    box(x, y + 1.2 * s, z, 1.12 * s, 0.43 * s, 1.12 * s, ink, 1, half, half);
    box(x, y + 1.2 * s, z + 0.225 * s, 0.92 * s, 0.048 * s, 0.92 * s, cream, 1, half, half);
    for (let j = -4; j <= 4; j++) {
      const a = j * 0.54;
      box(
        x + 0.37 * s * Math.sin(a),
        y + (1.2 + 0.37 * Math.cos(a)) * s,
        z + 0.26 * s,
        0.04 * s,
        0.09 * s,
        0.036 * s,
        ink,
        -1,
        -a,
      );
    }
    box(
      x + 0.09 * s,
      y + 1.31 * s,
      z + 0.28 * s,
      0.049 * s,
      0.36 * s,
      0.042 * s,
      'd8442b',
      -1,
      -0.61,
    );
    tube(x, y + 1.21 * s, z + 0.275 * s, 0.1 * s, 0.12 * s, ink);
  } else {
    tube(x, y + 0.26 * s, z, 0.41 * s, 0.51 * s, steel, 1.37);
    box(x, y + 0.19 * s, z + 0.226 * s, 0.282 * s, 0.42 * s, 0.09 * s, '8cd7db', -1, -0.07);
    tube(x, y + 0.91 * s, z, 0.563 * s, 0.8 * s, ink);
    for (let k = 0; k < 4; k++) tube(x, y + (0.64 + 0.163 * k) * s, z, 0.58 * s, 0.031 * s, teal);
    tube(x, y + 1.43 * s, z, 0.477 * s, 0.27 * s, steel, 0.72);
    tube(x, y + 1.66 * s, z, 0.495 * s, 0.23 * s, ink, 1.34);
    tube(x, y + 1.78 * s, z, 0.39 * s, 0.044 * s, blue);
  }
}
// Raise yellow fruit first so the percentage always corresponds to the visible group.
const selectionOrder = colourBatch
  .map((_, i) => i)
  .sort((a, b) => Number(colourBatch[b]) - Number(colourBatch[a]));
function harvest(b, n, v, p) {
  const { box, tube } = b;
  if (n === 4) {
    box(0, 0.187, 0, 5.61, 0.27, 3.12, 'a86030');
    for (const k of [-1, 1]) {
      box(2.73 * k, 0.447, 0, 0.123, 0.49, 3.13, 'd08442');
      box(0, 0.447, k * 1.51, 5.59, 0.49, 0.094, 'e4a752');
    }
    const target = Math.round((v * p * colourBatch.length) / 100);
    colourBatch.forEach((matched, i) => {
      const selected = selectionOrder.indexOf(i) < target;
      const x = ((i % 5) - 2) * 1.035,
        z = (Math.floor(i / 5) - 1.5) * 0.724;
      box(x, 0.35, z, 0.969, 0.07, 0.69, selected ? '54d9b6' : 'f9e9c5');
      fruit(
        b,
        x,
        0.4 + (selected ? 0.146 : 0),
        z,
        0.635,
        matched ? shades[1] : shades[0],
        false,
        true,
      );
    });
    return;
  }
  xs.forEach((x, i) => {
    const selected = n === 1 ? v >= 0 && Math.floor(v / 3) === i : v === i;
    stand(b, x, i, selected);
    if (!n) {
      tube(x, 0.37, 0, 0.92, 0.154, ink);
      instrument(b, x, 0.45 + (selected ? 0.31 * p : 0), 0, i, 1.12);
      return;
    }
    if (n === 1) {
      const k = selected ? v % 3 : -1;
      if (k === 0 || k === 2) {
        tube(x, 0.67, 0, 0.82, 0.76, cream, 1, 0.13);
        tube(x, 0.57, 0, 0.758, 0.51, 'ffb93b');
        instrument(b, x, 1.62 - 0.89 * p, 0, k, 0.77);
      } else {
        fruit(b, x, 0.3, 0.08, 0.977, shades[i]);
        if (selected) instrument(b, x + 0.236, 1.92 - 0.67 * p, 0.08, 1, 0.758);
      }
      return;
    }
    fruit(b, x, 0.308 + (selected ? 0.25 * p : 0), 0.18, 1.2, shades[i]);
    const a = n === 2 ? samples[i].firmness / 12 : samples[i].brix / 9;
    box(x, 0.32 + a / 2, -0.727, 0.63, a, 0.245, n === 2 ? blue : teal);
    box(x, 0.33 + a, -0.727, 0.68, 0.057, 0.28, ink);
  });
}
function optics(b, n, v, p) {
  const { box, tube, tag } = b;
  if (n >= 3) {
    xs.forEach((x, i) => {
      const h = 0.11 + mangoReadings[i] * 0.128;
      stand(b, x, i, n === 4 && inRange(mangoReadings[i]) && p >= (i + 1) / mangoReadings.length);
      box(x, 0.29 + h / 2, -0.45, 0.74, h, 0.54, [teal, blue, orange][i]);
      fruit(b, x, 0.31, 0.53, 0.76, shades[i]);
    });
    if (n === 3) box(0, 0.4 + 0.128 * v * p, -0.106, 5.43, 0.055, 0.05, gold);
    else
      for (const limit of [10, 17]) box(0, 0.4 + 0.128 * limit, -0.106, 5.43, 0.048, 0.043, gold);
    return;
  }
  if (!n) {
    for (const k of [-1, 1]) {
      const x = k * 1.41;
      tube(x, 0.19, 0, 1.98, 0.29, ink);
      tube(x, 0.348, 0, 1.8, 0.052, k === -1 ? teal : blue);
      instrument(b, x, 0.4 + (k < 0 ? 0.27 * p : 0), 0, 2, 1.19);
      tag(x, 0.32, 1.19, k < 0 ? '0–32 °Bx' : '42–72 °Bx');
    }
    return;
  }
  // Sample cups and the refractometer's magnified optical scale.
  const current = n === 1 ? progressValue(3, v, p) : v < 0 ? 0 : mangoReadings[v] * p;
  const x = -1.58;
  box(x, 1.5, -0.5, 2.32, 2.8, 0.21, ink);
  box(x, 1.52, -0.378, 2.03, 2.52, 0.047, cream);
  const fraction = n === 1 ? (current + 4) / 8 : current / 32;
  const boundary = 0.298 + 2.41 * fraction;
  const fill = 2.74 - boundary;
  box(x, 2.74 - fill / 2, -0.332, 1.99, fill, 0.035, blue);
  for (let k = 0; k <= 16; k++) {
    const y = 0.298 + (k * 2.41) / 16;
    box(x, y, -0.29, k % 4 ? 0.35 : 0.77, 0.022, 0.05, ink);
  }
  box(x, boundary, -0.234, 2.15, 0.051, 0.05, gold);
  tube(0.86, 0.17, 0, 1.43, 0.24, ink);
  instrument(b, 0.86, 0.31, -0.09, 2, 1.22);
  for (let i = 0; i < (n === 1 ? 1 : 3); i++) {
    const z = n === 1 ? 0 : (i - 1) * 0.984;
    const lift = n === 2 && v === i ? 0.37 * p : 0;
    tube(2.24, 0.13, z, 0.858, 0.13, lift ? teal : ink);
    tube(2.24, 0.58 + lift, z, 0.77, 0.73, cream, 1, 0.14);
    tube(2.24, 0.49 + lift, z, 0.708, 0.53, n === 1 ? '77d3ef' : shades[i]);
  }
}

function aloe({ box }, x, y, z, s, tilt = 0, col = leaf, clear = false) {
  box(x, y, z, 0.93 * s, 1.98 * s, 0.42 * s, col, 0.068, tilt, 0, clear ? 0.16 : 0);
  if (clear) {
    box(x, y - 0.039 * s, z, 0.77 * s, 1.85 * s, 0.32 * s, 'a9e7bb', 0.07);
    return;
  }
  for (let i = 0; i < 6; i++) {
    const h = (i * 0.247 - 0.77) * s,
      w = (0.416 - i * 0.049) * s;
    for (const sign of [-1, 1]) {
      const dx = w * sign;
      box(
        x + dx * Math.cos(tilt) - h * Math.sin(tilt),
        y + dx * Math.sin(tilt) + h * Math.cos(tilt),
        z,
        0.089 * s,
        0.177 * s,
        0.091 * s,
        'bddc66',
        0.02,
        tilt - 0.54 * sign,
      );
    }
  }
}
function jar({ tube }, x, y, z, h, latex) {
  tube(x, y + 0.534, z, 1.14, 1.04, cream, 1, 0.123);
  tube(x, y + 0.048, z, 1.16, 0.076, steel);
  if (h > 0) tube(x, y + 0.093 + h / 2, z, 1.025, h, latex ? 'fffdf2' : '9ddfbc', 0.996);
  tube(x, y + 1.081, z, 1.19, 0.109, latex ? gold : teal);
}
function products(b, n, v, p) {
  const { box, tube, tag } = b;
  if (n === 0) {
    xs.forEach((x, i) => {
      stand(b, x, i, v === i);
      if (i === 1) aloe(b, x, 1.33, 0, 1.035);
      else fruit(b, x, 0.3 + (v === i ? 0.218 * p : 0), 0, 1.32, i === 2 ? leaf : gold, true);
    });
  } else if (n === 1) {
    box(-1.62, 0.17, 0, 2.13, 0.25, 1.85, ink);
    tube(-1.62, 0.48, 0, 1.31, 0.36, teal, 0.92);
    fruit(b, -1.62, 0.683, 0, 1.22, '70a939', true);
    // A visible stream follows the sloped collection channel.
    box(-0.725, 1.69, 0.205, 1.33, 0.083, 0.45, cream, -1, -0.331);
    box(-0.725, 1.75, 0.205, 1.35, 0.062, 0.228, 'ffffff', -1, -0.331);
    for (let i = 0; i < 3; i++) {
      const f = (p * 2 + i / 3) % 1;
      tube(-0.052, 1.514 - 0.886 * f * f, 0.202, 0.097, 0.153, cream, 0.53);
    }
    tube(-0.022, 0.448, 0.202, 1.06, 0.79, steel, 1, 0.14);
    tube(-0.022, 0.112 + 0.262 * p, 0.202, 0.952, 0.073 + 0.524 * p, cream);
    jar(b, 1.921, 0.05, -0.06, 0.716, true);
  } else if (n === 2) {
    xs.forEach((x, i) => {
      stand(b, x, i, v === i);
      const pos = 1.95 * (i - 1) * p;
      aloe(
        b,
        pos,
        1.49 + (v === i ? 0.222 * p : 0),
        (i - 1) * 0.378 * (1 - p),
        1.18,
        0,
        i === 2 ? '62a33d' : leaf,
        i === 1,
      );
    });
  } else if (n === 3) {
    for (const k of [-1, 1]) {
      const x = k * 1.396;
      box(x, 0.26, 0, 2.369, 0.424, 2.364, ink);
      box(x, 0.519, 0, 2.288, 0.09, 2.292, teal);
      tube(x, 0.634, -0.21, 1.92, 0.163, steel);
      jar(b, x, 0.715, -0.21, k > 0 ? 0.79 : 0, false);
      box(x, 0.581, 0.88, 1.58, 0.056, 0.362, 'bfeadb');
      tag(x, 0.378, 1.26, k > 0 ? '125 g' : '45 g');
    }
    const h = 0.2 + 0.019 * v * p;
    box(0, 0.15 + h / 2, 0, 0.162, h, 0.27, gold);
  } else {
    fruit(b, -2.242, 0.069, -0.29, 1.17, '70a939', true);
    for (const k of [-1, 0, 1]) aloe(b, 2.247 - 0.276 * k, 0.984, -0.3 + 0.285 * k, 0.88, k * 0.39);
    for (const k of [-1, 1]) {
      const x = k * (1.4 - 0.55 * p);
      jar(b, x, 0.055, 0.44, 0.747, k < 0);
      tag(x, 0.267, 1.337, k < 0 ? 'A' : 'B');
    }
  }
}
export function cropModel(id, n = 0, v = -1, angle = 0, p = 1) {
  const b = bench(angle + 0.41);
  if (id === 31) harvest(b, n, v, p);
  else if (id === 32) optics(b, n, v, p);
  else products(b, n, v, p);
  return { parts: b.parts, pins: b.pins };
}
