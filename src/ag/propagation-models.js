import { graphBench } from '../sft/graph-bench.js';
import { project } from '../et/projection.js';
import { platform, sevenBenchCampus } from './seven-bench.js';
import {
  ink,
  earth,
  soil,
  pine,
  leaf,
  lime,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
  sprout,
  readout,
  positions,
} from './field.js';
import { jobs, propagationCourse, trays, labels, batches, sample } from './propagation.js';
const courses = [propagationCourse((a) => a), propagationCourse((_, b) => b)];
const { PI, sin, cos } = Math;
const peach = 'ffad77',
  rose = 'e65c76',
  ivory = 'ffedb9',
  mint = '6eebba',
  amber = 'd98b27',
  slate = '39647a',
  plum = '944666',
  tan = 'efc07b',
  loam = '673d30';
const ease = (p) => p * p * (3 - 2 * p);
function progress(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial ? Math.round(v * p) : q.answer === v ? ease(p) : 0;
}
// Stem segments are positioned by endpoints in the vertical plane.
function stem(b, x, y, X, Y, z, d = 0.08, c = pine) {
  b.box(
    (x + X) / 2,
    (y + Y) / 2,
    z,
    Math.hypot(X - x, Y - y),
    d,
    d,
    c,
    -1,
    Math.atan2(Y - y, X - x),
  );
}
function leaves(b, x, y, z, size) {
  for (const s of [-1, 1]) {
    b.box(
      x + s * size * 0.42,
      y + size * 0.21,
      z,
      size,
      0.096 * size,
      0.41 * size,
      s < 0 ? leaf : '7abc42',
      1,
      s * 0.47,
    );
    stem(b, x, y, x + s * size * 0.79, y + size * 0.4, z + 0.035, 0.026, lime);
  }
}
function pot(b, x, z = 0) {
  b.tube(x, 0.325, z, 1.31, 0.115, slate);
  b.tube(x, 0.608, z, 0.87, 0.504, 'c45131', 1.3);
  b.tube(x, 0.863, z, 1.203, 0.132, 'ee8852');
  b.tube(x, 0.933, z, 1.07, 0.054, loam);
}
function oval(b, x, y, z, w, h, d, c, yaw = 0) {
  b.box(x, y, z, w, h * 0.53, d, c, 0.83, 0, yaw);
  b.box(x, y + h * 0.375, z, w * 0.83, h * 0.233, d * 0.83, c, 0.45, 0, yaw);
  b.box(x, y - h * 0.375, z, w * 0.41, h * 0.229, d * 0.41, c, 2.02, 0, yaw);
}
function seeds(b, n, k, tag) {
  if (n < 2) {
    const x = n === 0 ? 0 : -1.37;
    b.tube(x, 0.9, 0, 0.142, 1.29, pine);
    leaves(b, x, 0.63, 0, 0.97);
    for (let j = 0; j < 8; j++) {
      const a = (PI * j) / 4;
      b.box(
        x + 0.69 * cos(a),
        1.56,
        -0.69 * sin(a),
        1.322,
        0.23,
        0.695,
        j % 2 ? rose : 'ff89a0',
        0.84,
        0.34,
        a,
      );
    }
    oval(b, x, 1.518, 0, 0.676, 0.536, 0.676, lime);
    b.tube(x, 1.94, 0, 0.13, 0.76, leaf);
    b.tube(x, 2.33, 0, 0.408, 0.161, lime, 0.71);
    for (let j = 0; j < 5; j++) {
      const a = (PI * j) / 2.5;
      b.tube(x + 0.45 * cos(a), 1.78, 0.45 * sin(a), 0.056, 0.6, ivory);
      oval(b, x + 0.45 * cos(a), 2.072, 0.45 * sin(a), 0.194, 0.184, 0.172, gold);
    }
    if (n === 0) {
      for (let j = 0; j < 3; j++)
        b.tube(
          -1.84 * (1 - k) + 0.135 * (j - 1),
          2.44 + 0.31 * sin(PI * k) + 0.09 * (j % 2),
          0.056,
          0.128,
          0.136,
          gold,
        );
    } else {
      const d = 0.51 + 1.51 * k;
      oval(b, 1.35, 1.24, 0, d, d * 0.829, d, rose);
      b.tube(1.35, 1.24 + 0.439 * d, 0, 0.433, 0.22, leaf, 0.2);
      b.box(1.35, 1.27, 0.414 * d, 0.898 * d, 0.115, 0.715 * d, peach, 1, PI / 2, PI / 2);
      for (const s of [-1, 1])
        oval(b, 1.35 + s * 0.165 * d, 1.207, 0.494 * d, 0.23 * d, 0.31 * d, 0.124, ivory);
    }
    return;
  }
  // Expose two bean cotyledons and the embryo against the maize endosperm.
  const split = n === 2 ? k : 1;
  for (const s of [-1, 1]) {
    const x = -1.42 + s * (0.46 + 0.223 * split);
    b.box(x, 1.29, 0, 1.813, 0.455, 1.094, amber, 0.79, PI / 2, PI / 2);
    b.box(x, 1.29, 0.238, 1.674, 0.104, 0.95, ivory, 0.98, PI / 2, PI / 2);
    // One embryo axis lies between the two cotyledons and stays on one half.
    if (s < 0) {
      stem(b, x + 0.3, 0.84, x + 0.133, 1.266, 0.32, 0.091, pine);
      stem(b, x + 0.133, 1.266, x + 0.184, 1.577, 0.32, 0.091, pine);
      leaves(b, x + 0.184, 1.572, 0.32, 0.31);
    }
  }
  // The scutellum separates the embryo axis from the maize food store.
  b.box(1.41, 1.33, 0, 1.06, 1.958, 0.754, amber, 1.55);
  b.box(1.41, 1.33, 0.375, 0.925, 1.808, 0.284, gold, 1.51);
  const lift = n === 3 ? k : 0;
  b.box(1.199, 1.12, 0.634 + 0.258 * lift, 0.584, 1.17, 0.141, ivory, 0.85, -0.198);
  stem(b, 1.19, 0.669, 1.14, 1.324, 0.716 + 0.258 * lift, 0.079, pine);
  leaves(b, 1.14, 1.328, 0.716 + 0.258 * lift, 0.246);
  tag(-1.42, 0.43, 0.511, 'A');
  tag(1.41, 0.34, 0.815, 'B');
}
function germination(b, n, k, tag) {
  const fraction = n === 1 || n === 2 ? k / 100 : k;
  trays.forEach((count, i) => {
    const x = (i - 1.5) * 1.46,
      highlight = n === 0 && i === 2 && k > 0.2;
    b.box(x, 0.411, 0, 1.378, 0.297, 2.416, highlight ? gold : teal);
    b.box(x, 0.575, 0, 1.293, 0.047, 2.279, white);
    for (let j = 0; j < 25; j++) {
      const X = x + ((j % 5) - 2) * 0.231,
        Z = (Math.floor(j / 5) - 2) * 0.431;
      const normal = j < count;
      b.tube(X, 0.62, Z, 0.139, 0.074, normal ? pine : n === 3 && k > 0.4 ? red : tan);
      if (normal) {
        const h = n === 0 ? 0.24 + 0.44 * k : 0.68;
        sprout(b, X, 0.65, Z, h * 0.76);
      } else if (n === 3 && k > 0) b.tube(X, 0.68 + k * 0.23, Z, 0.057, k * 0.477, red);
    }
    tag(x, 0.423, 1.24, 'ABCD'[i]);
  });
  // A measuring rail follows the combined count or percentage.
  b.box(0, 0.447, -1.219, 5.72, 0.128, 0.095, ink);
  if (fraction > 0)
    b.box(-2.82 + 2.82 * fraction, 0.583, -1.219, 5.64 * fraction, 0.135, 0.15, gold);
  b.box(5.64 * (fraction - 0.5), 0.656, -1.219, 0.121, 0.41, 0.144, gold);
}
function purity(b, n, k, tag) {
  if (n === 3) {
    b.tube(0, 0.372, 0, 3.179, 0.185, slate);
    oval(b, 0, 1.232, 0, 2.35, 1.44, 1.446, amber);
    oval(b, 0, 1.24, 0.317 + 0.36 * k, 2.082, 1.221, 1.202, ivory);
    stem(b, -0.435, 1.004, 0.164, 1.342, 0.914 + 0.36 * k, 0.104, pine);
    leaves(b, 0.164, 1.342, 0.914 + 0.36 * k, 0.459);
    return;
  }
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.913,
      selected = n === 0 ? i > 0 : i === 0;
    const portion = n === 0 ? k / 10 : k / 100;
    const y = 0.68 + (selected ? 0.613 * portion : 0);
    b.tube(x, 0.377, 0, 1.737, 0.185, ink);
    b.tube(x, (0.431 + y) / 2, 0, 0.435, y - 0.43, steel);
    b.tube(x, y, 0, 1.287, 0.243, [teal, amber, slate][i], 1.333);
    b.tube(x, y + 0.124, 0, 1.554, 0.045, ivory);
    for (let j = 0; j < [23, 4, 6][i]; j++) {
      const r = 0.127 * Math.sqrt(j);
      b.box(
        x + r * cos(j * 2.4),
        y + 0.217,
        r * sin(j * 2.4),
        i === 2 ? 0.246 : 0.192,
        0.125,
        0.149,
        [leaf, red, loam][i],
        i === 2 ? -1 : 0.81,
        0,
        j * 0.98,
      );
    }
    tag(x, 0.395, 0.875, [sample.pure, sample.other, sample.inert][i] + 'g');
  }
}
function packets(b, n, k, tag) {
  labels.forEach(({ lot }, i) => {
    const x = (i - 0.5) * 2.768,
      active = n === 0 ? i === 1 : n === 1 ? i === 0 : i === 1;
    const z = active ? 0.511 * k : 0;
    b.box(x, 1.344, z, 1.899, 2.07, 0.615, i ? teal : slate);
    b.box(x, 2.441, z, 2.039, 0.179, 0.489, i ? lime : gold);
    b.box(x, 1.45, z + 0.315, 1.593, 1.38, 0.043, white);
    for (let j = 0; j < 9; j++)
      b.box(x + (j - 4) * 0.129, 0.954, z + 0.355, j % 3 === 0 ? 0.089 : 0.044, 0.251, 0.041, ink);
    sprout(b, x, 1.149, z + 0.37, 0.774);
    if (n === 2 && i === 1 && k > 0)
      for (let j = 0; j < 4; j++)
        b.tube(
          x - 0.55 + 0.35 * j,
          2.287 - 0.724 * k - j * 0.105,
          z + 0.412,
          0.179 * k,
          0.259 * k,
          water,
          0.25,
        );
    tag(x, 0.45, z + 0.43, lot);
  });
  if (n === 3)
    for (let j = 0; j < 4; j++)
      b.box((j - 1.5) * 1.09, 0.42, 1.204, 1.032, 0.227, 0.369, j < k * 4 ? gold : steel);
}
function organs(b, n, k, tag) {
  if (n < 2) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.942;
      b.tube(x, 0.352, 0, 1.806, 0.152, slate);
      b.tube(x, 0.454, 0, 1.672, 0.102, ivory);
      tag(x, 0.397, 0.89, 'ABC'[i]);
    }
    for (let j = -1; j <= 1; j++) {
      const x = -1.942 + j * 0.449;
      oval(b, x, 0.817, j * 0.186, 0.64, 0.6, 0.695, tan);
      b.tube(x, 0.981, j * 0.186, 0.382, 0.34, amber, 0.68);
      if (n === 0) sprout(b, x, 1.118, j * 0.186, 0.196 + k * (j === 0 ? 1.084 : 0.552));
    }
    oval(b, -2.27, 0.855, -0.516, 0.502, 0.604, 0.782, tan);
    oval(b, 0, 1.042, 0, 1.521, 1.082, 1.259, 'dfa754');
    for (let j = 0; j < 4; j++) {
      const x = 0.408 * cos(j * 1.6),
        z = 0.376 * sin(j * 1.6);
      b.tube(x, 1.47, z, 0.16, 0.091, loam);
      if (n === 1) sprout(b, x, 1.508, z, 0.182 + 0.818 * k);
    }
    oval(b, 1.934, 1.041, 0, 0.984, 1.037, 1.741, plum, 0.5);
    for (let j = 0; j < 4; j++)
      stem(b, 2.246 + j * 0.061, 0.79, 2.423 + j * 0.081, 0.59, 0.619, 0.023, peach);
    return;
  }
  b.tube(0, 0.4, 0, 1.798, 0.203, teal);
  b.tube(0, 1.49, 0, 0.183, 2.212, pine);
  for (let i = 0; i < 2; i++) {
    const y = 1.047 + i * 0.885;
    b.tube(0, y, 0, 0.31, 0.171, n === 2 && k > i ? gold : lime);
    leaves(b, 0, y, 0, i === 0 && n === 3 ? 1.17 - 0.998 * k : 1.17);
  }
  if (n === 2)
    for (let i = 0; i < 4; i++)
      b.box(-1.998, 0.687 + i * 0.499, 0, 0.482, 0.235, 0.47, i < k ? gold : steel);
}
function graft(b, n, k, tag) {
  if (n < 2) {
    for (const s of [-1, 1]) {
      const x = s * 1.36;
      b.box(x, 0.465, 0, 2.567, 0.391, 1.548, soil);
      b.box(x, 0.677, 0, 2.552, 0.064, 1.558, '9fca58');
      b.tube(x - 0.78, 1.566, 0, 0.13, 1.783, earth);
      leaves(b, x - 0.78, 2.274, 0, 0.563);
      const y = s < 0 ? 0.706 : 1.58;
      stem(b, x - 0.78, 1.684, x + 0.046, y, 0, 0.102, earth);
      stem(b, x + 0.046, y, x + 0.835, y + 0.738, 0, 0.11, pine);
      leaves(b, x + 0.835, y + 0.738, 0, 0.448);
      if (s > 0) {
        oval(b, x, y, 0, 0.724, 0.731, 0.79, loam);
        b.tube(x, y, 0, 0.805, 0.411, sky, 1, 0.29);
      }
      const amount = n === 0 ? k : 1;
      if (amount > 0)
        for (const dx of [-0.17, 0, 0.17])
          stem(b, x + dx, y, x + dx * 1.46, y - 0.316 * amount, 0.43, 0.046, ivory);
      if (n === 1) b.tube(x - 0.78 + 0.826 * k, 1.684 + (y - 1.684) * k, 0.099, 0.181, 0.177, sky);
      tag(x, 0.44, 0.81, s < 0 ? 'A' : 'B');
    }
    return;
  }
  if (n === 2) {
    // One grid unit is 0.39 world units. Cambium lies just inside each edge.
    const strip = (x, y, w, c) => {
      b.box(x, y, 0, w + 0.324, 1.069, 0.63, loam);
      b.box(x, y, 0.08, w + 0.114, 1.069, 0.578, c);
      for (const s of [-1, 1]) b.box(x + (s * w) / 2, y, 0.403, 0.095, 1.069, 0.076, leaf);
    };
    strip(0, 0.869, 3.12, tan);
    strip(0.39 * (1 - k), 1.938, 1.56, ivory);
    for (let j = -6; j <= 6; j++)
      b.box(j * 0.39, 0.324, 0.704, 0.05, j % 2 ? 0.12 : 0.224, 0.159, steel);
    return;
  }
  for (const s of [-1, 1]) {
    const x = s * 1.388;
    pot(b, x);
    b.tube(x, 1.553, 0, 0.409, 1.246, earth);
    if (s < 0) {
      b.tube(x, 2.263, 0, 0.158, 0.913, pine);
      for (let j = 0; j < 3; j++)
        b.tube(x + (j % 2 ? 1 : -1) * 0.111, 2.24 + j * 0.203, 0, 0.159, 0.238, lime, 0.19);
    } else {
      const z = 0.929 - 0.669 * k;
      b.box(x, 1.622, z, 0.307, 0.634, 0.139, leaf);
      b.tube(x, 1.68, z + 0.125, 0.211, 0.298, lime, 0.135);
    }
    tag(x, 0.483, 0.622, s < 0 ? 'A' : 'B');
  }
}
function nursery(b, n, k, tag) {
  for (let i = 0; i < 2; i++) {
    const x = (i - 0.5) * 2.91;
    b.box(x, 0.443, 0, 2.676, 0.341, 2.065, teal);
    b.box(x, 0.624, 0, 2.51, 0.053, 1.896, soil);
    const selected = n === 0 || n === 1 ? i === 0 : i === 1;
    const f = n === 0 ? k / 60 : n === 3 ? k : k / 100;
    // Plants illustrate the nursery. Records, not the number of icons, give the totals.
    for (let j = 0; j < 9; j++) {
      const X = x + ((j % 3) - 1) * 0.78,
        Z = (Math.floor(j / 3) - 1) * 0.591;
      b.tube(X, 0.72, Z, 0.416, 0.218, loam, 1.13);
      sprout(b, X, 0.826, Z, 0.74 + 0.09 * (j % 3));
    }
    for (const dx of [-1.24, 1.24])
      for (const z of [-0.899, 0.899]) b.tube(x + dx, 1.362, z, 0.068, 1.921, steel);
    const h = 2.016 + (selected ? f * 0.471 : 0);
    b.box(x, h, 0, 2.738, 0.085, 2.026, sky, -1, 0, 0, 0.18);
    for (const s of [-1, 1]) b.box(x, h, s * 0.991, 2.738, 0.104, 0.059, selected ? gold : teal);
    tag(x, 0.45, 1.071, i ? 'B' : 'A');
  }
}
const rigs = {
  seedParts: seeds,
  seedTrays: germination,
  pureSeed: purity,
  seedLabels: packets,
  plantOrgans: organs,
  graftJoin: graft,
  nurseryRecords: nursery,
};
function build(b, id, n, v, p, tag = () => {}) {
  platform(b);
  rigs[id](b, n, progress(id, n, v, p), tag);
}
export function propagationCampus(angle = 0) {
  const preview = [0, 0, 1, 0, 0, 0, 2];
  return sevenBenchCampus(angle, (b, i) => {
    const id = jobs[i].id,
      n = preview[i];
    build(b, id, n, courses[0][id].steps[n].answer, 1);
  });
}
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = progress(id, n, v, p);
  const panel = readout(ctx, q, v, k);
  if (!panel) return;
  const { text, box } = panel;
  function cards(rows) {
    const w = 706 / rows.length;
    rows.forEach(([label, value, ratio], j) => {
      const x = 67 + w * (j + 0.5);
      text(label, x, 102, w - 18, sky, 29);
      text(value, x, 159, w - 18, white, 34);
      box(x - 0.425 * w, 203, 0.85 * w, 17, slate);
      if (ratio > 0) box(x - 0.425 * w, 203, 0.85 * w * ratio, 17, mint);
    });
  }
  if (id === 'seedParts') {
    text(t('Pollen', 'පරාග'), 420, 110, 630, gold, 40);
    text(
      t('Anther → ?', 'පරාගධානිය → ?').replace('?', k > 0.9 ? t('Stigma', 'කලංකය') : '?'),
      420,
      193,
      630,
    );
  } else if (id === 'seedTrays') {
    trays.forEach((count, i) => {
      const x = 150 + i * 180;
      text('ABCD'[i], x, 93, 112, sky);
      text(count + ' / 25', x, 142, 153, white, 30);
      box(x - 68, 169, 136, 14, slate);
      box(x - 68, 169, (136 * count) / 25, 14, mint);
    });
    text(
      n === 0
        ? t('Normal seedlings', 'සාමාන්‍ය පැළ')
        : n === 1
          ? 'Σ   ' + k
          : n === 2
            ? k + '%'
            : t('10 gaps', 'හිස් තැන් 10'),
      420,
      222,
      630,
      gold,
      33,
    );
  } else if (id === 'pureSeed') {
    if (n === 3) {
      text(t('Living embryo', 'ජීවී කලලය'), 420, 109, 624, mint, 36);
      text(t('No germination yet', 'තවම ප්‍රරෝහණය වී නැත'), 420, 192, 630);
    } else
      cards([
        [t('Target', 'ඉලක්ක බීජ'), sample.pure + ' g', 0.95],
        [t('Other', 'වෙනත් බීජ'), sample.other + ' g', 0.02],
        [t('Debris', 'අපද්‍රව්‍ය'), sample.inert + ' g', 0.03],
      ]);
  } else if (id === 'seedLabels') {
    if (n === 2) {
      text('L71   ·   ' + labels[1].date + '   ·   92%', 420, 105, 668, white, 38);
      text(t('Moisture damage', 'තෙතමනයෙන් හානි'), 420, 192, 637, peach);
    } else {
      const stages = [
        ...q.choices.slice(0, 2),
        t('Registered', 'ලියාපදිංචි'),
        k > 0.9 ? q.choices[2] : '?',
      ];
      stages.forEach((s, i) => {
        const x = 151 + i * 179;
        text(i + 1, x, 109, 90, sky);
        text(s, x, 186, 161, i === 3 ? gold : white, 27);
      });
    }
  } else if (id === 'plantOrgans') {
    text(t('Coleus stem', 'කෝලියස් දණ්ඩ'), 420, 106, 676, mint, 37);
    text(
      n === 2 ? t('Nodes', 'ගැට') + '   ' + k : t('Before rooting', 'මුල් ඇති වීමට පෙර'),
      420,
      191,
      674,
    );
  } else if (id === 'graftJoin') {
    if (n === 1) {
      text(t('Parent → Branch', 'මව් ශාකය → අත්ත'), 420, 104, 663, white, 37);
      text(t('Water path', 'ජල මාර්ගය'), 420, 193, 610, sky);
    } else {
      const plate = (x, y, w, c) => {
        box(x - w / 2 - 16, y, w + 32, 68, c, 3);
        for (const side of [-1, 1]) box(x + (side * w) / 2 - 6, y, 12, 68, pine, 1);
      };
      plate(420, 154, 408, tan);
      plate(420 + 51 * (1 - k), 86, 204, ivory);
      text(t('Scion', 'අනුජය'), 420 + 51 * (1 - k), 120, 172, ink, 27);
      text(t('Rootstock', 'ග්‍රාහකය'), 420, 188, 343, ink, 27);
      for (let j = -6; j <= 6; j++) box(418 + j * 51, 226, 4, 16, white, 1);
    }
  } else cards(batches.map(([alive, total], i) => ['AB'[i], alive + ' / ' + total, alive / total]));
}
export function propagationModel(id, n, v, angle = 0, p = 1) {
  const anchors = [];
  // Send invisible label anchors through the same camera transform as the rig.
  const frame = graphBench(
    {
      [id]: (b, n, v, p) =>
        build(b, id, n, v, p, (x, y, z, text) => {
          b.box(x, y, z, 0, 0, 0, ink);
          anchors.push([b.parts.at(-1), text]);
        }),
    },
    display,
    id,
    n,
    v,
    angle,
    p,
  );
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'ABC'[i]]);
  if (anchors.length) {
    frame.parts = frame.parts.filter((part) => part[3] > 0);
    const draw = frame.lettering;
    frame.lettering = (canvas, t) => {
      draw(canvas, t);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      for (const [anchor, value] of anchors) {
        const [X, Y] = project(anchor);
        const w = 23 + value.length * 20;
        ctx.beginPath();
        ctx.roundRect(X - w / 2, Y - 21, w, 42, 13);
        ctx.fillStyle = '#' + ink;
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 29px system-ui';
        ctx.fillText(value, X, Y + 1);
      }
      ctx.restore();
    };
  }
  return frame;
}
export function propagationView(id, n, v, t, course, p = 1, asking = false) {
  const k = progress(id, n, v, p);
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  const choices = course.steps[n].choices;
  if (id === 'seedLabels' && n < 2)
    return strip(
      ...labels.map((l) => [
        l.lot + ' · ' + (n === 0 ? t('Test', 'පරීක්ෂණය') : t('Purity', 'පාරිශුද්ධතාව')),
        n === 0 ? l.date : l.purity + '%',
      ]),
    );
  if (id === 'seedParts' && n === 0)
    return strip(
      [t('Yellow', 'කහ'), t('Pollen', 'පරාග')],
      [t('Pink', 'රෝස'), t('Petals', 'දල පත්‍ර')],
    );
  if (id === 'seedTrays')
    return strip([t('Trays', 'තැටි'), 4], [t('Seeds per tray', 'තැටියක බීජ'), 25]);
  if (id === 'pureSeed')
    return strip(
      [t('Sample', 'සාම්පලය'), '100 g'],
      n === 2 ? [t('Germination', 'ප්‍රරෝහණය'), '80%'] : [t('Target', 'ඉලක්ක බීජ'), asking && n === 0 ? '?' : '95 g'],
    );
  if (id === 'seedLabels')
    return strip([
      t('Example', 'ආදර්ශය'),
      n === 2 ? t('Germination', 'ප්‍රරෝහණය') + ' 92%' : t('Seed classes', 'බීජ පන්ති'),
    ]);
  if (id === 'plantOrgans' && n >= 2)
    return strip(
      [t('Plant', 'ශාකය'), t('Coleus', 'කෝලියස්')],
      [t('Rings', 'වළලු'), t('Nodes', 'ගැට')],
    );
  if (id === 'graftJoin' && n === 2)
    return strip([t('Green', 'කොළ'), t('Cambium', 'කැම්බියම')], [t('Move left', 'වමට'), k]);
  if (id === 'graftJoin' && n === 1)
    return strip(['A', course.steps[0].choices[0]], ['B', course.steps[0].choices[1]]);
  if (id === 'nurseryRecords')
    return strip(...batches.map(([alive, total], i) => ['AB'[i], alive + ' / ' + total]));
  return strip(...choices.map((c, i) => ['ABC'[i], c]));
}
