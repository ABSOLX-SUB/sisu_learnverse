import { graphBench } from './graph-bench.js';
import { fiveBenchCampus } from './five-bench.js';
import { environmentCourse, water, rainfall, waste, saved } from './environment.js';
const navy = '16324d',
  steel = '91a9ba',
  white = 'f4faf9',
  grass = '8cbc59',
  leaf = '238850',
  pine = '146452',
  lime = 'b0db58',
  soil = '905638',
  sand = 'd69c60',
  gold = 'ffbe37',
  red = 'ec6342',
  teal = '087d78',
  mint = '54e3c4',
  sky = '5fdaff',
  blue = '217ccb',
  river = '28add9',
  violet = '9260c5';
const courses = [environmentCourse((a) => a), environmentCourse((a, b) => b)];
const answer = (id, n) => courses[0][id].steps[n].answer;
const round = (x) => Math.round(x * 100) / 100;
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => x * x * (3 - 2 * x);
const phase = (id, n, v, p) => (v === answer(id, n) ? ease(p) : 0);
const tween = (from, to, p) => round(from + (to - from) * p);
export function rainState(n, v, p = 1) {
  return [
    n === 0 ? 0 : n === 1 ? tween(0, v, p) : rainfall / 120,
    n < 2 ? 0 : n === 2 ? tween(15, v, p) : rainfall / 90,
  ];
}
export function auditState(n, v, p = 1) {
  const days = n === 3 ? 5 : 1;
  const before = waste.before * days;
  const cut =
    n === 0 ? saved * phase('wasteAudit', n, v, p) : n === 2 ? (before * v * p) / 100 : v * p;
  return {
    before,
    cut: round(cut),
    after: round(before - round(cut)),
    percent: round((100 * cut) / before),
  };
}
function base(b, c) {
  b.box(0, 0.075, 0, 6, 0.24, 2.82, navy);
  b.box(0, 0.227, 0, 5.97, 0.076, 2.79, c === grass ? soil : steel);
  b.box(0, 0.305, 0, 5.94, 0.09, 2.76, c);
  for (const x of [-2.85, 2.85]) b.box(x, 0.09, 1.419, 0.113, 0.11, 0.035, gold);
}
function tree(b, x, z, h, y = 0.35) {
  b.tube(x, y + 0.2 * h, z, 0.126 * h, 0.42 * h, soil);
  for (let j = 0; j < 3; j++)
    b.tube(
      x,
      y + h * (0.47 + 0.195 * j),
      z,
      h * (0.713 - 0.13 * j),
      h * 0.48,
      [pine, leaf, grass][j],
      0.04,
    );
}
function cloud(b, x, z, y) {
  for (const [dx, w, h] of [
    [-0.49, 0.43, 0.24],
    [0, 0.682, 0.44],
    [0.45, 0.46, 0.293],
  ])
    b.box(x + dx, y + h / 2, z, w, h, 0.446, white);
}
function rain(b, x, z, p) {
  for (let i = 0; i < 8; i++) {
    const k = (p * 1.5 + i * 0.37) % 1;
    b.box(
      x + ((i % 4) - 0.5) * 0.28 - 0.28,
      2.096 - 1.507 * k,
      z + 0.25 * (i % 2),
      0.042,
      0.147,
      0.049,
      blue,
      -1,
      -0.13,
    );
  }
}
function stream(b, x, p) {
  b.box(x, 0.36, 0, 1.248, 0.04, 2.76, river);
  for (let i = 0; i < 6; i++)
    b.box(
      x + 0.365 * Math.sin(i * 3.7),
      0.393,
      ((i * 0.395 + p) % 1) * 2.42 - 1.21,
      0.27,
      0.021,
      0.042,
      'a3eeff',
    );
}
function forest(b, n, v, p) {
  const k = phase('forestCycles', n, v, p);
  base(b, grass);
  stream(b, 1.34, k);
  for (const [x, z, h] of [
    [-2.25, -0.55, 1.29],
    [-1.24, -0.31, 1.77],
    [-0.38, -0.65, 1.32],
    [2.46, 0.46, 1.04],
    [-2.39, 0.67, 0.78],
  ])
    tree(b, x, z, h);
  for (let j = 0; j < 5; j++) {
    const x = -1.7 + 0.46 * j;
    b.box(x, 0.379, 0.77, 0.414, 0.075, 0.83, soil);
    for (const z of [0.52, 0.78, 1.031]) b.tube(x, 0.413, z, 0.105, 0.085, lime);
    if (n === 3 && k > 0.01) tree(b, x, 0.815, 0.87 * k, 0.4);
  }
  cloud(b, 1.42, -0.426, 2.119);
  if (n === 3) rain(b, 1.42, -0.426, k);
  // Moving beads show the direction of transfer between the canopy, soil and air.
  const routes = [
    [-1.15, 1.43, 0.9, 2.2, sky],
    [1.012, 2.16, -1.212, 1.59, gold],
    [0.362, 2.25, -0.47, 0.494, violet],
    [1.42, 1.91, 1.42, 0.418, blue],
  ];
  const [x0, y0, x1, y1, color] = routes[n];
  // The path remains visible when playback finishes.
  const point = (u) => [x0 + u * (x1 - x0), y0 + (y1 - y0) * u + 0.29 * Math.sin(u * Math.PI)];
  for (let i = 0; i < 8 * k; i++) {
    const [x, y] = point(i / 8);
    b.tube(x, y, 0.325, 0.104, 0.115, color);
  }
  if (k === 0) return;
  const [x, y] = point(k);
  const direction = Math.atan2(y1 - y0 + 0.29 * Math.PI * Math.cos(k * Math.PI), x1 - x0);
  for (const s of [-1, 1]) {
    const a = direction + s * 0.6;
    b.box(
      x - 0.135 * Math.cos(a),
      y - 0.135 * Math.sin(a),
      0.325,
      0.321,
      0.076,
      0.087,
      color,
      -1,
      a,
    );
  }
}
function meter(b, x, h, colour) {
  b.tube(x, 0.45, -0.082, 1.416, 0.191, navy);
  if (h > 0) b.tube(x, 0.555 + h / 2, -0.082, 1.032, h, colour);
  b.tube(x, 1.344, -0.082, 1.137, 1.609, '9deaf4', 1, 0.15);
  b.tube(x, 2.159, -0.082, 1.204, 0.057, steel);
  for (let j = 0; j <= 6; j++)
    b.box(x, 0.555 + j * 0.256, 0.503, j % 2 ? 0.173 : 0.302, 0.027, 0.044, navy);
}
function samples(b, n, v, p) {
  const k = phase('riverSamples', n, v, p);
  base(b, 'dce9ee');
  for (const side of [-1, 1]) {
    const x = side * 1.795;
    meter(b, x, 1.034, side < 0 ? river : 'bb964f');
    b.box(x, 0.418, 0.91, 1.273, 0.129, 0.485, side < 0 ? blue : teal);
  }
  // Move the sensor over the two samples. Oxygen demand is read from the reports.
  const u = n === 0 ? k : n === 1 ? (v * p) / 12 : n === 2 ? (v * p) / 60 : k;
  b.box(0, 0.919, -0.25, 1.444, 1.141, 0.878, navy);
  b.box(0, 0.971, 0.214, 1.27, 0.701, 0.075, steel);
  b.box(0, 0.978, 0.259, 1.181, 0.592, 0.034, navy);
  for (let i = 0; i < 8; i++)
    b.box(
      -0.495 + i * 0.142,
      0.978,
      0.289,
      0.092,
      0.256 + 0.03 * i,
      0.024,
      i / 8 < u ? mint : '45627a',
    );
  for (const x of [-0.355, 0.355]) b.tube(x, 1.581, -0.241, 0.235, 0.181, x < 0 ? gold : red);
  b.box(0, 2.024, -0.506, 0.107, 1.105, 0.104, steel);
  b.box(0, 2.569, -0.506, 4.222, 0.124, 0.166, steel);
  const x = -1.795 + 3.59 * u;
  b.box(x, 2.569, -0.295, 0.317, 0.237, 0.735, gold);
  b.tube(x, 2.346, -0.066, 0.135, 0.439, navy);
}
function skyline(b, n, v, p) {
  const k = phase('skyWatch', n, v, p);
  base(b, grass);
  b.box(0, 0.371, 0.889, 5.93, 0.055, 0.818, '465770');
  for (let i = -5; i <= 5; i++) b.box(i * 0.537, 0.407, 0.885, 0.29, 0.024, 0.052, white);
  for (let j = 0; j < 3; j++) {
    const x = j * 1.04 - 2.3,
      h = [0.958, 0.623, 1.278][j];
    b.box(x, 0.35 + h / 2, -0.387, 0.89, h, 1.062, ['f1c271', white, '7eaed4'][j]);
    b.box(x, 0.37 + h, -0.387, 0.99, 0.125, 1.134, navy);
    for (let row = 0; row < Math.floor(h / 0.279); row++)
      for (let col = 0; col < 3; col++)
        b.box(x - 0.26 + 0.26 * col, 0.53 + row * 0.27, 0.154, 0.146, 0.161, 0.04, teal);
  }
  for (const x of [-2.59, -1.594])
    for (let i = 0; i < 4; i++)
      b.tube(x, 1.39 + i * 0.237, -0.613, 0.307, 0.237, i % 2 ? white : red);
  for (let j = 0; j < 5; j++)
    b.box(
      -2.591 + j * 0.22 + 0.573 * k,
      2.29 + j * 0.063,
      -0.622,
      0.241 + j * 0.057,
      0.189 + j * 0.046,
      0.209,
      'a2b5c3',
    );
  for (let j = -3; j <= 3; j++) {
    b.tube(2.079, 2.122 + j * 0.096, -0.753, 0.68 * Math.sqrt(1 - (j / 3.5) ** 2), 0.096, gold);
  }
  for (let j = 0; j < 8; j++) {
    const angle = (j * Math.PI) / 4;
    b.box(
      2.079 + 0.46 * Math.cos(angle),
      2.122 + 0.46 * Math.sin(angle),
      -0.753,
      0.153,
      0.052,
      0.064,
      gold,
      -1,
      angle,
    );
  }
  for (let i = 0; i < 3; i++) {
    const f = n === 2 ? 0.343 * k : k;
    b.box(
      1.672 + i * 0.297 - 0.531 * f,
      2.048 - 1.508 * f,
      -0.482,
      0.059,
      0.328,
      0.065,
      gold,
      -1,
      -0.327,
    );
  }
  if (n === 2) b.box(1.814, 1.447, -0.476, 2.223, 0.083, 1.03, violet);
  if (n === 1) {
    cloud(b, 0.811, 0.176, 1.971);
    rain(b, 0.811, 0.176, k);
  }
  tree(b, 2.627, -0.164, 0.875);
  const x = -2.226 + 4.452 * k;
  b.box(x, 0.595, 0.965, 0.967, 0.277, 0.46, red);
  b.box(x - 0.054, 0.817, 0.965, 0.543, 0.217, 0.415, sky);
  for (const s of [-1, 1]) b.box(x + s * 0.278, 0.492, 0.965, 0.199, 0.187, 0.496, navy);
  if (n === 3)
    for (let i = 0; i < 6 * k; i++)
      b.box(
        x - 0.64 - i * 0.303,
        0.711 + i * 0.074,
        0.955,
        0.217 + i * 0.061,
        0.097 + i * 0.034,
        0.202,
        'b79e77',
      );
}

function trays(b, n, v, p) {
  const k = phase('soilTerrace', n, v, p);
  if (n < 2) {
    base(b, 'dce9ee');
    for (const x of [-1.419, 1.419]) {
      b.box(x, 0.489, 0.143, 2.249, 0.28, 1.948, teal);
      b.box(x, 0.641, 0.143, 2.128, 0.079, 1.839, white);
      if (n === 0 && k < 1)
        b.box(x, 0.69 + 0.116 * (1 - k), 0.143, 2.044, 0.233 * (1 - k), 1.759, river);
      if (n === 0)
        for (let j = 0; j < 5; j++)
          b.tube(
            x + 0.316 * (j - 2),
            1.032 + k * (0.89 + j * 0.096),
            0.276 * Math.sin(j),
            0.118,
            0.207,
            sky,
          );
    }
    const g = n === 0 ? 4 * k : 4;
    for (let j = 0; j < g * 3; j++)
      b.box(
        0.75 + (j % 5) * 0.318,
        0.761,
        -0.486 + Math.floor(j / 5) * 0.29,
        0.206,
        0.189,
        0.194,
        'e6a238',
        -1,
        0,
        j * 0.31,
      );
    if (n === 1) {
      b.box(-1.39, 0.817, 0.114, 1.68, 0.286, 1.221, navy);
      b.box(-1.39, 0.991, 0.114, 1.425, 0.138, 1.029, steel);
      for (let j = 0; j < v * p; j++)
        b.tube(
          -1.828 + 0.288 * (j % 4),
          1.202,
          0.36 - 0.443 * Math.floor(j / 4),
          0.255,
          0.283,
          gold,
        );
    }
    return;
  }
  base(b, grass);
  for (let j = 0; j < 5; j++) {
    const x = -2.381 + j * 0.99,
      h = 1.267 - j * 0.225;
    b.box(x, 0.345 + h / 2, 0, 1.004, h, 2.584, soil);
    b.box(x, 0.375 + h, 0, 1.001, 0.074, 2.555, sand);
    const cover = n === 3 ? 1 : k;
    if (cover > 0)
      for (let i = 0; i < 6; i++)
        b.tube(
          x,
          0.425 + h + cover * 0.147,
          -1.013 + 0.393 * i,
          0.344,
          0.322 * cover,
          i % 2 ? leaf : lime,
          0.32,
        );
    b.box(x + 0.312, 0.435 + h, -1.122 + 2.24 * k, 0.14, 0.043, 0.191, blue);
  }
  stream(b, 2.371, k);
  if (n === 3)
    for (let i = 0; i < 5; i++)
      b.tube(
        -2.582 + i * 0.981 + k * 0.89,
        1.793 - i * 0.225 - k * 0.235,
        0.741,
        0.121,
        0.122,
        white,
      );
}
function weather(b, n, v, p) {
  const [a, c] = rainState(n, v, p);
  const k = n === 1 || n === 2 ? p : phase('rainGauge', n, v, p);
  base(b, grass);
  for (const [x, amount] of [
    [-1.842, a],
    [1.842, c],
  ]) {
    meter(b, x, (amount * 1.536) / 30, river);
    for (const z of [-1, 1]) b.box(x, 0.381, z, 1.548, 0.081, 0.218, sand);
  }
  cloud(b, 0, -0.531, 2.03);
  rain(b, 0, -0.498, k);
  b.tube(0, 0.724, 0.203, 1.516, 0.775, teal);
  b.tube(0, 1.139, 0.203, 1.639, 0.115, steel);
  b.tube(0, 1.214, 0.203, 1.392, 0.048, sky);
  for (let i = 0; i < 4; i++)
    b.box(0, 0.542 + i * 0.131, 0.967, 0.515, 0.036, 0.049, i / 4 < k ? mint : navy);
}
function workshop(b, n, v, p) {
  const r = auditState(n, v, p),
    k = n === 0 ? phase('wasteAudit', n, v, p) : p;
  base(b, 'dde8ea');
  for (const [x, mass, c] of [
    [-1.935, r.before, red],
    [1.935, r.after, teal],
  ]) {
    b.box(x, 0.492, 0.012, 1.571, 0.282, 1.991, navy);
    b.box(x, 0.656, 0.012, 1.644, 0.075, 2.034, steel);
    const h = (mass / r.before) * 1.39;
    if (h > 0)
      for (let j = 0; j < 5; j++)
        b.box(x, 0.704 + ((j + 0.5) * h) / 5, 0.014, 1.311, h * 0.179, 1.677, j % 2 ? c : sand);
    b.box(x, 0.452, 1.014, 0.678, 0.138, 0.046, c);
  }
  b.box(0, 0.582, -0.011, 1.632, 0.472, 1.96, teal);
  b.box(0, 0.844, -0.011, 1.77, 0.127, 2.016, white);
  for (let i = 0; i < 5; i++) b.box(0, 0.963, -0.759 + 0.349 * i, 1.461, 0.114, 0.316, sand);
  for (const x of [-0.742, 0.742]) b.box(x, 1.405, 0.015, 0.116, 1.237, 0.149, navy);
  b.box(0, 2.053, 0.015, 1.679, 0.139, 0.175, steel);
  b.box(-0.641 + 1.282 * k, 1.752, 0.049, 0.298, 0.63, 0.264, gold);
  b.box(-0.641 + 1.282 * k, 1.219, 0.049, 0.056, 0.442, 0.113, steel);
}
const models = {
  forestCycles: forest,
  riverSamples: samples,
  skyWatch: skyline,
  soilTerrace: trays,
  rainGauge: weather,
  wasteAudit: workshop,
};
export function environmentCampus(angle) {
  const steps = [0, 1, 3, 2, 2, 2];
  return fiveBenchCampus(
    angle,
    models,
    Object.keys(models).map((id, i) => [
      id,
      steps[i],
      answer(id, steps[i]),
      i % 2 ? 1.57 : -1.57,
      (Math.floor(i / 2) - 1) * 1.867,
      0.87,
    ]),
  );
}
const columns = (count) => (count === 2 ? [241, 599] : [183, 420, 657]);
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n];
  const k = phase(id, n, v, p);
  function rect(x, y, w, h, c, r = 9) {
    ctx.fillStyle = '#' + c;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function text(s, x, y, c = white, size = 30, width = 670) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#' + c;
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.fillText(s, x, y, width);
  }
  rect(47, 55, 746, 208, navy, 22);
  if (q.marked) {
    const xs = columns(q.choices.length),
      w = xs.length === 2 ? 342 : 224;
    q.choices.forEach((s, i) => {
      const active = k > 0.4 && v === i;
      rect(xs[i] - w / 2, 75, w, 104, active ? mint : white, 12);
      text(s, xs[i], 128, navy, 32, w - 16);
    });
    return;
  }
  function bars(left, right, max, unit, a = 'A', b = 'B') {
    [
      [a, left, sky],
      [b, right, mint],
    ].forEach(([key, x, c], i) => {
      const y = 118 + i * 83;
      text(key, 147, y, c, 29, 151);
      rect(236, y - 13, 345, 26, '395775');
      if (x > 0) rect(236, y - 13, 345 * clamp(x / max), 26, c);
      text(round(x) + ' ' + unit, 681, y, white, 30, 173);
    });
  }
  if (id === 'riverSamples') {
    const key = n === 2 ? 'cod' : 'bod';
    const a = water[0][key],
      b = water[1][key];
    bars(
      a,
      n === 1 ? a * tween(1, v, p) : n === 2 ? a + tween(0, v, p) : b,
      n === 2 ? 68 : 24,
      'mg/L',
      'A',
      n === 1 || n === 2 ? 'B ?' : 'B',
    );
  } else if (id === 'rainGauge') {
    const [a, b] = rainState(n, v, p);
    bars(a, b, 30, 'mm', '120 d', '90 d');
  } else if (id === 'wasteAudit') {
    const { before, after } = auditState(n, v, p);
    bars(before, after, before, 'kg', t('Before', 'පෙර'), t('After', 'පසු'));
  } else if (id === 'soilTerrace' && n === 1) {
    bars(4, tween(0, v, p), 8, 'g', t('Salt', 'ලුණු'), t('Scale', 'තරාදිය'));
  } else {
    const routes = {
      forestCycles: {
        2: ['N₂', 'NH₄⁺', 'NO₂⁻', 'NO₃⁻'],
        3: [t('Rain', 'වැස්ස'), t('Leaves', 'පත්‍ර'), t('Soil', 'පස')],
      },
      skyWatch: {
        2: ['UV-B', 'O₃', t('Absorption', 'අවශෝෂණය')],
        3: ['NOₓ + VOC', t('Sunlight', 'හිරු එළිය'), 'O₃'],
      },
      soilTerrace: {
        2: [t('Rain', 'වැස්ස'), t('Cover', 'ආවරණය'), t('Less runoff', 'අඩු ගලා යාම')],
        3: [t('Soil', 'පස'), t('Salts', 'ලවණ'), t('Drain', 'කාණුව')],
      },
    };
    const parts = routes[id][n],
      dx = 510 / (parts.length - 1);
    rect(165, 188, 510, 7, '395775');
    if (k) rect(165, 188, k * 510, 7, mint);
    parts.forEach((label, i) => {
      const x = 165 + dx * i;
      text(i === 0 || i <= k * (parts.length - 1) + 0.05 ? label : '?', x, 128, white, 32, dx - 28);
      rect(x - 13, 178, 26, 26, i <= k * (parts.length - 1) ? mint : steel, 13);
    });
    rect(150 + 510 * k, 176, 30, 30, gold, 15);
  }
}
export function environmentModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.87;
    part[1] -= 0.635;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = columns(q.choices.length).map((x, i) => [x, 219, 'ABC'[i]]);
  return frame;
}
// While a question is open (asking), the value it asks for shows as “?”.
export function environmentView(id, n, v, t, lesson, p = 1, asking = false) {
  const q = lesson.steps[n];
  const show = (...rows) => ({
    title: q.label,
    content: rows.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  const done = phase(id, n, v, p) > 0.75;
  if (id === 'forestCycles')
    return show(
      [t('Water', 'ජලය'), 'H₂O'],
      [t('Carbon', 'කාබන්'), asking && n < 2 ? '?' : 'CO₂'],
      [t('Nitrogen', 'නයිට්‍රජන්'), 'N₂'],
    );
  if (id === 'skyWatch')
    return show(
      ['N₂', done || n > 0 ? '78%' : '—'],
      ['O₂', done || n > 0 ? '21%' : '—'],
      [t('Other', 'වෙනත්'), done || n > 0 ? '≈ 1%' : '—'],
    );
  if (id === 'riverSamples') {
    const readings = (key) => water.map((row) => row[key]).join(' / ');
    return show(
      ['pH · A / B', readings('pH')],
      ['BOD · mg/L', readings('bod')],
      ['COD · mg/L', readings('cod')],
    );
  }
  if (id === 'soilTerrace')
    return n < 2
      ? show(
          ['A', '0 g'],
          ['B', '4 g'],
          [t('Scale', 'තරාදිය'), n === 1 ? tween(0, v, p) + ' g' : '—'],
        )
      : show(
          [t('Slope', 'බෑවුම'), t('Soil', 'පස')],
          [t('Rain', 'වැස්ස'), 'H₂O'],
          [t('Risk', 'අවදානම'), n === 2 ? t('Erosion', 'ඛාදනය') : t('Salts', 'ලවණ')],
        );
  if (id === 'rainGauge') {
    const [a, b] = rainState(n, v, p);
    return show(
      [t('Year', 'වසර'), rainfall + ' mm'],
      ['A · 120 d', n > 0 ? a + ' mm' : '—'],
      ['B · 90 d', n > 1 ? b + ' mm' : '—'],
    );
  }
  const r = auditState(n, v, p);
  return show(
    [t('Before', 'පෙර'), r.before + ' kg'],
    [t('After', 'පසු'), r.after + ' kg'],
    [t('Saved', 'ඉතිරිය'), n === 2 ? r.percent + '%' : r.cut + ' kg'],
  );
}
