import { bench, labelledBench } from '../bst/bench.js';
import { graphBench } from '../sft/graph-bench.js';
import { soilCourse, core, coreState, roots, tests, fractions, totalMass, jobs } from './soil.js';
import {
  sprout,
  ink,
  soil,
  earth,
  grass,
  leaf,
  pine,
  lime,
  gold,
  white,
  sky,
  water,
  teal,
  steel,
  positions,
  readout,
} from './field.js';

const courses = [soilCourse((a) => a), soilCourse((_, b) => b)];
const sand = 'edc17d',
  clay = 'c45131',
  peat = '573426',
  mist = 'cbe3df',
  mint = '71edbb';
const colors = [sand, earth, clay];
const round = (v) => Math.round(v * 10) / 10;
const mix = (from, to, p) => from + (to - from) * p;
const pair = [-1.48, 1.48];
const ease = (p) => p * p * (3 - 2 * p);
function stage(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial ? mix(q.dial.start, v, p) : q.answer === v ? ease(p) : 0;
}
function platform(b) {
  b.box(0, 0.04, 0, 6.08, 0.21, 2.84, ink);
  b.box(0, 0.2, 0, 6.12, 0.12, 2.9, mist);
  for (const x of [-2.9, 2.9]) for (const z of [-1.3, 1.3]) b.tube(x, 0.273, z, 0.095, 0.04, steel);
}
function rootFan(b, x, y, z, length) {
  if (length < 0.01) return;
  b.box(x, y - length / 2, z, 0.055, length, 0.047, white);
  for (let i = 0; i < 6; i++) {
    const s = i % 2 ? 1 : -1,
      h = length * (0.38 - i * 0.023);
    b.box(
      x + s * h * 0.36,
      y - length * (0.24 + 0.105 * i),
      z,
      h,
      0.032,
      0.043,
      sand,
      -1,
      -s * 0.79,
    );
  }
}
function profile(b, n, v, p) {
  const k = stage('soilProfile', n, v, p);
  pair.forEach((x, i) => {
    const rock = i ? 0.94 : 0.25;
    b.box(x, 0.26 + rock / 2, 0, 2.61, rock, 1.93, '687d86');
    for (let j = 0; j < 7; j++)
      b.box(
        x + (j - 3) * 0.363,
        0.26 + rock * 0.47,
        0.967,
        0.316,
        rock * (j % 2 ? 0.78 : 0.55),
        0.06,
        '8999a4',
        -1,
        j % 2 ? 0.11 : -0.08,
      );
    let y = 0.26 + rock;
    const layers = [0.4, 0.47, 0.39, 0.15];
    layers.forEach((h, l) => {
      const height = i ? [0.13, 0.21, 0.23, 0.15][l] : h;
      const focus = n === 3 - l && n !== 3 ? k : 0;
      b.box(x, y + height / 2, 0, 2.61, height, 1.93, [sand, earth, soil, peat][l]);
      if (focus > 0) b.box(x, y + height / 2, 0.989, 2.57 * focus, 0.042, 0.04, gold);
      for (let j = 0; j < 6; j++)
        b.box(
          x - 1.1 + j * 0.424,
          y + height * (j % 2 ? 0.7 : 0.32),
          0.971,
          0.128,
          0.04,
          0.024,
          [earth, soil, peat, earth][l],
          -1,
          j % 2 ? 0.29 : -0.34,
        );
      y += height;
    });
    for (let j = -3; j <= 3; j++) {
      b.box(
        x + j * 0.33,
        y + 0.036,
        0.04 + (j % 3) * 0.24,
        0.44,
        0.054,
        0.183,
        j % 2 ? gold : leaf,
        -1,
        0.12,
        j * 0.77,
      );
      if (j % 2 === 0) sprout(b, x + j * 0.333, y, -0.2, j ? 0.32 : 0.54);
    }
    const length = (i ? 0.65 : 1.29) * (n === 3 ? 0.4 + 0.6 * k : 0.5 + 0.12 * n);
    rootFan(b, x, y, 0.996, length);
  });
}
function mineral(b, n, v, p) {
  const live = stage('mineralMix', n, v, p);
  const amount = n === 0 ? live / totalMass : live / 100;
  for (let i = 0; i < 3; i++) {
    const x = 1.88 * (i - 1);
    b.box(x, 0.405, 0.03, 1.72, 0.29, 1.96, teal);
    b.box(x, 0.575, 0.03, 1.62, 0.083, 1.84, white);
    b.box(x, 0.4, 1.03, 0.89, 0.188, 0.052, ink);
    const mass = fractions[i];
    const f = n === 0 ? Math.min(1, amount) : n === i + 1 ? amount : mass / totalMass;
    for (let j = 0; j < 10 * f; j++)
      b.box(x - 0.35 + 0.075 * j, 0.406, 1.067, 0.044, 0.11, 0.023, mint);
    b.tube(x, 0.7, 0, 1.47, 0.179, steel, 1.08);
    const h = 0.14 + mass * 0.009 * (n === 0 ? Math.min(1, amount) : 1);
    b.tube(x, 0.78 + h / 2, 0, 1.42, h, colors[i], 0.48);
    for (let j = 0; j < 14; j++) {
      const r = 0.29 * Math.sqrt(j / 14);
      b.box(
        x + r * Math.cos(j * 2.4),
        0.78 + h,
        0.0 + r * Math.sin(j * 2.4),
        0.13 - i * 0.023,
        0.09,
        0.11,
        colors[i],
        -1,
        j * 0.47,
        j,
      );
    }
    if (n === i + 1) {
      b.box(x, 0.9 + 0.62 * amount, 0.82, 1.45, 0.095, 0.096, gold);
      b.box(x - 0.76, 1.23, 0.82, 0.05, 1.14, 0.05, ink);
    }
  }
}
export function pressReading(n, v, p) {
  const volume = n < 2 ? core.initial : n === 2 ? mix(core.initial, v, p) : core.pressed;
  return { volume, ...coreState(volume) };
}
function press(b, n, v, p) {
  const { volume } = pressReading(n, v, p);
  const k = stage('corePress', n, v, p);
  const h = volume * 0.014;
  b.box(-1.34, 0.36, 0, 2.57, 0.18, 2.32, teal);
  for (const s of [-1, 1]) b.tube(-1.34 + s * 1.08, 1.38, 0, 0.135, 1.95, steel);
  b.box(-1.34, 2.29, 0, 2.42, 0.16, 0.58, ink);
  b.tube(-1.34, 1.42 + h / 2, 0, 0.38, 1.76 - h, steel);
  b.tube(-1.34, 0.53 + h, 0, 1.88, 0.16, gold);
  b.tube(-1.34, 1.135, 0, 1.96, 1.45, sky, 1, 0.17);
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 11; j++) {
      const a = (j * Math.PI * 2) / 11 + 0.27 * (i % 2);
      b.tube(
        -1.34 + 0.68 * Math.sin(a),
        0.445 + (h * (i + 0.5)) / 5,
        0.68 * Math.cos(a),
        0.363,
        0.164,
        (i + j) % 2 ? earth : soil,
        0.88,
      );
    }
    b.tube(-1.34, 0.445 + (h * (i + 0.5)) / 5, 0, 1.04, 0.164, clay);
  }
  // The cutaway column separates the same core into solid and pore volumes.
  const solid = n === 1 ? k : 50;
  const pore = volume - solid;
  b.box(1.39, 0.351, 0, 2.25, 0.16, 2.04, ink);
  if (solid > 0) b.box(1.39, 0.431 + 0.007 * solid, 0, 1.88, 0.014 * solid, 1.48, earth);
  if (pore > 0) b.box(1.39, 0.431 + 0.014 * solid + 0.007 * pore, 0, 1.88, 0.014 * pore, 1.48, sky);
  for (let j = 0; j <= 10; j++)
    b.box(2.22 - (j % 2) * 0.04, 0.43 + j * 0.14, 0.769, j % 2 ? 0.14 : 0.26, 0.024, 0.045, ink);
  const y = n === 0 ? 1.13 + 0.7 * k : n === 3 ? 0.43 + h * (1 - k / 100) : 0.43 + 0.014 * solid;
  b.box(1.39, y, 0.8, 1.88, 0.066, 0.074, gold);
}
export function moisture(n, v, p) {
  const value = stage('rootReserve', n, v, p);
  if (n < 2) return value;
  return (n === 2 ? roots.wilt : roots.current) + (100 * value) / roots.depth;
}
function reserve(b, n, v, p) {
  const content = moisture(n, v, p);
  b.box(-0.76, 1.02, 0, 3.93, 1.5, 2.05, soil);
  b.box(-0.76, 1.79, 0, 3.93, 0.077, 2.05, grass);
  for (let i = 0; i < 3; i++) {
    const x = -2.08 + i * 1.32;
    sprout(b, x, 1.83, 0.01, 0.46);
    for (let j = 0; j < 8; j++)
      for (let l = 0; l < 3; l++) {
        const y = 0.36 + 0.184 * j;
        const wet = Math.max(0, Math.min(1, content / 5 - j));
        b.tube(x + (l - 1) * 0.395 + 0.067 * (j % 2), y, 1.032, 0.126, 0.128, peat);
        if (wet > 0)
          b.tube(
            x + (l - 1) * 0.395 + 0.067 * (j % 2),
            y - 0.064 + 0.064 * wet,
            1.052,
            0.127,
            0.128 * wet,
            j < 3 ? '23688e' : '38cde8',
          );
      }
    rootFan(b, x, 1.795, 1.138, 1.42);
  }
  b.tube(2.04, 0.345, 0, 1.39, 0.144, ink);
  b.tube(2.04, 1.209, 0, 1.18, 1.62, sky, 1, 0.23);
  if (content > 0) b.tube(2.04, 0.42 + 0.019 * content, 0, 1.1, 0.038 * content, water);
  for (let j = 0; j <= 8; j++) {
    const ref = j === 3 || j === 6;
    b.box(2.04, 0.42 + 0.19 * j, 0.626, ref ? 1.22 : 0.32, 0.046, 0.05, ref ? gold : ink);
  }
}
function meters(b, n, v, p) {
  const k = stage('soilMeters', n, v, p);
  pair.forEach((x, i) => {
    b.tube(x, 0.37, 0, 1.96, 0.214, teal);
    b.tube(x, 1.011, 0, 1.68, 1.07, sky, 1, 0.19);
    b.tube(x, 0.654, 0, 1.56, 0.39, earth);
    b.tube(x, 1.04, 0, 1.55, 0.38, '61cae5', 1, 0.4);
    const drop = n <= 1 ? 0.4 * (1 - k) : 0;
    b.tube(x, 1.454 + drop, -0.21, 0.129, 0.91, steel);
    b.box(x, 1.902 + drop, -0.21, 1.18, 0.593, 0.41, i ? gold : teal);
    b.box(x, 1.932 + drop, 0.01, 0.91, 0.325, 0.032, ink);
    const count = n === 0 ? 5 : i ? (n === 2 ? k : 6) : 1;
    for (let j = 0; j < count; j++)
      b.box(x - 0.369 + 0.081 * j, 1.932 + drop, 0.038, 0.048, 0.2, 0.032, mint);
    if (n < 3)
      for (let j = 0; j < (i ? 12 : 4); j++)
        b.tube(
          x + 0.55 * Math.sin(j * 2.4),
          1 + 0.088 * Math.cos(j + 6 * p),
          0.56 * Math.cos(j * 2.4),
          0.107,
          0.116,
          j % 2 ? gold : white,
        );
    else
      for (let j = 0; j < 5; j++) {
        const xx = x + (j - 2) * 0.31;
        b.box(xx, 0.73, 0.854, 0.231, 0.06, 0.04, white);
        const y = 1.34 - 0.429 * k;
        b.box(xx, y, 0.854, 0.158, 0.046, 0.054, gold);
        b.box(xx, y, 0.854, 0.046, 0.158, 0.054, gold);
      }
  });
}

function litter(b, x, y, z, j) {
  b.box(x, y, z, 0.397, 0.052, 0.158, [gold, leaf, 'd3852a', lime][j % 4], -1, 0.068, j * 1.64);
}
function paths(b, n, v, p) {
  const k = stage('soilPaths', n, v, p);
  pair.forEach((x, i) => {
    b.box(x, 0.813, 0, 2.65, 1.1, 2.27, earth);
    b.box(x, 1.415, 0, 2.65, 0.201, 2.27, i ? 'a66543' : peat);
    if (!i) {
      for (let j = 0; j < 22; j++)
        litter(b, x + ((j % 5) - 2) * 0.482, 1.551, Math.floor(j / 5) * 0.436 - 0.861, j);
      for (let j = 0; j < 3; j++) sprout(b, x + j - 0.98, 1.57, -0.62, 0.49);
      for (let j = 0; j < 16; j++) {
        const h = n === 2 ? k : 1;
        const X = x + 0.28 * Math.sin(0.56 * j),
          Y = 1.43 - j * 0.063;
        b.box(X, Y, 1.15, 0.185, 0.14, 0.054, peat, -1, j * 0.37);
        if (j <= h * 15) b.tube(X, Y, 1.202, 0.115, 0.102, j % 2 ? 'f69883' : 'd66058');
      }
    } else {
      for (let j = 0; j < 3; j++)
        b.box(
          x + 0.72 * (j - 1),
          1.527,
          0.55 * (j % 2 ? 1 : -1),
          0.326,
          0.032,
          0.557,
          soil,
          -1,
          0,
          0.16,
        );
      b.tube(x, 1.55, 0.01, 0.73 + (n === 0 ? k : 1) * 0.42, 0.055, water);
    }
    for (let j = 0; j < 3; j++) {
      const y = 1.38 - (n === 1 ? k : 1) * (i ? 0.226 : 0.938);
      b.box(x + 0.786 * (j - 1), y, 1.18, 0.095, 0.216, 0.061, sky);
    }
    for (let j = 0; j < 9; j++) {
      const f = i && n === 3 ? k : 0;
      b.box(
        x + (j - 4) * 0.252,
        0.39 + 0.74 * (1 - f) + 0.073 * (j % 2),
        1.18 + 0.156 * f,
        0.152,
        0.096,
        0.11,
        soil,
        -1,
        j * 0.33,
      );
    }
    if (n === 1) {
      b.tube(x, 1.816, 0, 1.22, 0.571, sky, 1, 0.21);
      const d = 0.506 * (1 - k * (i ? 0.32 : 1));
      if (d > 0.01) b.tube(x, 1.56 + d / 2, 0, 1.151, d, water);
    }
  });
}
function runoff(b, n, v, p) {
  const k = stage('coverTrays', n, v, p);
  pair.forEach((x, i) => {
    const rate = n === 1 && i ? k : 10;
    for (let j = 0; j < 6; j++) {
      const z = -1.198 + j * 0.302,
        h = 1.31 - j * 0.1;
      b.box(x, 0.26 + h / 2, z, 2.194, h, 0.306, soil);
      b.box(x, 0.288 + h, z, 2.16, 0.072, 0.306, earth);
      for (const s of [-1, 1]) b.box(x + s * 1.112, h + 0.309, z, 0.094, 0.235, 0.306, teal);
      if (i)
        for (let a = 0; a < 5; a++) {
          if (n !== 0 || j * 5 + a < 30 * k) litter(b, x + (a - 2) * 0.41, h + 0.359, z, j * 5 + a);
        }
    }
    b.box(x, 1.025, 0.591, 1.4, 0.069, 0.453, steel);
    b.tube(x, 0.627, 1.123, 1.07, 0.715, sky, 1, 0.24);
    if (n > 0) {
      if (n === 1)
        for (let j = 0; j < Math.round(rate * 1.8); j++) {
          const f = (j * 0.368 + p * 2) % 1;
          b.box(
            x + (((j * 7) % 11) - 5) * 0.173,
            2.33 - f * 0.665,
            -1 + (j % 6) * 0.296,
            0.042,
            0.166,
            0.045,
            water,
          );
        }
      const fill = n === 1 ? Math.min(0.664, ((i ? 0.319 : 0.596) * rate) / 10) : i ? 0.319 : 0.596;
      const settled = n === 2 ? k : n === 3 ? 1 : 0;
      // Illustrative sediment levels only. The exercise compares deposits after equal time.
      const mud = (i ? 0.062 : 0.21) * settled;
      b.tube(
        x,
        0.279 + mud + (fill - mud) / 2,
        1.123,
        0.981,
        fill - mud,
        settled > 0.78 ? water : i ? '7fc7b0' : 'c08c63',
        1,
        0.76,
      );
      if (mud > 0.001) b.tube(x, 0.28 + mud / 2, 1.123, 0.98, mud, clay);
      for (let j = 0; j < (i ? 4 : 12); j++) {
        const y = 0.29 + mud + (0.22 + 0.67 * ((j * 0.31) % 1)) * (fill - mud) * (1 - settled);
        b.box(
          x + 0.33 * Math.sin(j * 2.4),
          y,
          1.123 + 0.31 * Math.cos(j * 2.4),
          0.068,
          0.064,
          0.063,
          earth,
        );
      }
      if (n === 1) b.box(x, 0.62 + fill / 2, 0.852, 0.05 * rate, 0.71 - fill, 0.08, water);
      if (n === 3) b.box(x, 0.291 + mud, 1.682, 0.234 + 0.67 * k, 0.04, 0.031, gold);
    }
  });
}
const models = {
  soilProfile: profile,
  mineralMix: mineral,
  corePress: press,
  rootReserve: reserve,
  soilMeters: meters,
  soilPaths: paths,
  coverTrays: runoff,
};
const previews = [
  [3, 0],
  [3, 20],
  [2, 80],
  [3, 32],
  [1, 1],
  [2, 0],
  [3, 1],
];
export function soilCampus(angle = 0) {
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
    platform(mini);
    models[jobs[i].id](mini, ...previews[i], 1);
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
const arrangements = Object.fromEntries(
  Object.entries(models).map(([id, render]) => [
    id,
    (b, n, v, p) => {
      platform(b);
      render(b, n, v, p);
    },
  ]),
);
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = stage(id, n, v, p);
  const board = readout(ctx, q, v, k);
  if (!board) return;
  const { box, text } = board;
  function bars(rows) {
    const w = 708 / rows.length;
    rows.forEach(([label, val, f, c], j) => {
      const x = 66 + w * (j + 0.5);
      text(label, x, 104, w - 19, c, 29);
      text(val, x, 162, w - 18, white, 35);
      box(x - w * 0.414, 209, w * 0.828, 16, '385971');
      if (f > 0) box(x - w * 0.414, 209, w * 0.828 * Math.min(1, f), 16, c);
    });
  }
  if (id === 'mineralMix') {
    const labels = [t('Sand', 'වැලි'), t('Silt', 'රොන්මඩ'), t('Clay', 'මැටි')];
    bars(fractions.map((m, i) => [labels[i], m + ' g', m / 100, [gold, sky, mint][i]]));
  } else if (id === 'corePress') {
    const r = pressReading(n, v, p);
    const solid = n === 1 ? k : r.solids;
    bars([
      [t('Solids', 'ඝන අංශු'), round(solid) + ' cm³', solid / 100, gold],
      [t('Pores', 'සිදුරු'), round(r.volume - solid) + ' cm³', (r.volume - solid) / 100, sky],
      [t('Volume', 'පරිමාව'), round(r.volume) + ' cm³', r.volume / 100, mint],
    ]);
  } else if (id === 'rootReserve') {
    const value = moisture(n, v, p);
    text(t('Root zone', 'මුල් කලාපය') + ' · ' + roots.depth + ' mm', 224, 102, 303, white, 28);
    text(round(value) + '%', 597, 102, 249, sky, 35);
    box(100, 148, 640, 33, '375970');
    if (value > 0) box(100, 148, value * 16, 33, water);
    for (const [r, label] of [
      [roots.wilt, t('Wilt', 'මැලවීම')],
      [roots.capacity, t('Capacity', 'ධාරිතාව')],
    ]) {
      box(97 + r * 16, 136, 6, 57, gold, 2);
      text(label + ' · ' + r + '%', 100 + r * 16, 221, 217, gold, 25);
    }
  } else if (id === 'soilMeters') {
    bars(
      tests.map(({ ec }, i) => [
        'AB'[i] + ' · EC',
        ec.toFixed(1) + ' dS/m',
        ec / tests[1].ec,
        i ? gold : sky,
      ]),
    );
  } else if (id === 'soilPaths') {
    bars([
      [t('A · Leaf litter', 'A · කොළ රොඩු'), t('Open pores', 'විවෘත සිදුරු'), 0.84, mint],
      [t('B · Footpath', 'B · මාවත'), t('Fewer gaps', 'හිඩැස් අඩුයි'), 0.32, gold],
    ]);
  } else if (id === 'coverTrays') {
    if (n === 2) {
      for (let i = 0; i < 2; i++) {
        const x = 241 + i * 358;
        text(
          i ? t('B · Mulch', 'B · වසුන') : t('A · Bare', 'A · විවෘත'),
          x,
          99,
          314,
          i ? mint : gold,
          28,
        );
        box(x - 125, 129, 250, 109, mist);
        const fill = i ? 59 : 94,
          sediment = (i ? 11 : 37) * k;
        box(x - 120, 233 - fill, 240, fill, water, 5);
        for (let j = 0; j < (i ? 5 : 16); j++)
          box(
            x - 111 + ((j * 53) % 212),
            222 - (fill - 14) * ((j * 0.61) % 1) * (1 - k),
            10,
            10,
            sand,
          );
        if (sediment > 0) box(x - 120, 233 - sediment, 240, sediment, earth, 3);
      }
      return;
    }
    const rates = [10, round(k)];
    bars(
      rates.map((rate, i) => [
        i ? t('B · Mulch', 'B · වසුන') : t('A · Bare', 'A · විවෘත'),
        rate + ' mL/s',
        rate / 18,
        i ? mint : gold,
      ]),
    );
  }
}
export function soilModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(arrangements, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked)
    frame.pins = positions(q.choices.length).map((x, i) => [
      x,
      218,
      id === 'soilProfile' && n < 3 ? q.choices[i] : 'ABC'[i],
    ]);
  return frame;
}
export function soilView(id, n, v, t, course, p = 1) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  if (id === 'soilProfile')
    return strip(['1', t('Deep rock', 'ගැඹුරු ගල')], ['2', t('Shallow rock', 'නොගැඹුරු ගල')]);
  if (id === 'mineralMix')
    return strip(
      ...[t('Sand', 'වැලි'), t('Silt', 'රොන්මඩ'), t('Clay', 'මැටි')].map((s, i) => [
        s,
        fractions[i] + ' g',
      ]),
    );
  if (id === 'corePress')
    return strip(
      [t('Dry', 'වියළි'), core.mass + ' g'],
      [t('Volume', 'පරිමාව'), round(pressReading(n, v, p).volume) + ' cm³'],
      [t('Particle', 'අංශු'), '2.60 g/cm³'],
    );
  if (id === 'rootReserve')
    return strip(
      [t('Depth', 'ගැඹුර'), roots.depth + ' mm'],
      [t('Water', 'ජලය'), round(moisture(n, v, p)) + '%'],
    );
  if (id === 'soilMeters')
    return strip(
      ...tests.map(({ ph, ec }, i) => ['AB'[i] + ' · pH ' + ph, 'EC ' + ec.toFixed(1) + ' dS/m']),
    );
  if (id === 'soilPaths')
    return strip(['A', t('Leaf litter', 'කොළ රොඩු')], ['B', t('Footpath', 'මාවත')]);
  return strip(
    ['A', t('Bare soil', 'විවෘත පස')],
    ['B', t('Mulch', 'වසුන')],
    [t('Slope', 'බෑවුම'), t('Equal', 'සමානයි')],
  );
}
