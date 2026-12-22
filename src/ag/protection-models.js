import { bench, labelledBench } from '../bst/bench.js';
import { project } from '../et/projection.js';
import { platform, sevenBenchCampus } from './seven-bench.js';
import {
  ink,
  earth,
  soil,
  pine,
  leaf,
  lime,
  grass,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
  sprout,
} from './field.js';
import { jobs, counts, weeks, volumes, protectionCourse } from './protection.js';

const mint = '68f1c9',
  orange = 'f78735',
  slate = '305573',
  ivory = 'eff6ee';
const course = protectionCourse((a) => a);
const three = [-1.96, 0, 1.96];
const four = [-2.16, -0.72, 0.72, 2.16];

function stand(b, x, lift) {
  b.tube(x, 0.36, 0, 1.74, 0.19, ink);
  b.tube(x, 0.47, 0, 1.63, 0.06, lift ? mint : steel);
  b.tube(x, 0.54, 0, 1.46, 0.1, teal);
  b.tube(x, 0.9 + lift / 2, -0.15, 0.09, 0.87 + lift, steel);
}

// Slice each blade across the midrib, omitting the tissue inside each bite.
function leaves(b, s, tag) {
  three.forEach((x, i) => {
    const lift = s.focus === i ? 0.32 * s.k : 0,
      y = 1.87 + lift;
    stand(b, x, lift);
    b.tube(x, y - 0.64, 0, 0.063, 1.3, pine);
    for (let j = -15; j <= 15; j++) {
      const dy = j * 0.064,
        half = 0.78 * Math.pow(1 - dy * dy, 0.78);
      const hole =
        i === 0 &&
        [
          [-0.33, -0.26, 0.165],
          [0.32, 0.09, 0.21],
          [-0.23, 0.48, 0.125],
        ].find(([, h, r]) => Math.abs(h - dy) < r);
      const cut = hole ? Math.sqrt(hole[2] ** 2 - (hole[1] - dy) ** 2) : 0;
      const edge = i === 2 ? 0.44 : 1;
      const spans = hole
        ? [
            [-half, hole[0] - cut],
            [hole[0] + cut, half],
          ]
        : [[-half, half * edge]];
      for (const [l, r] of spans)
        if (r > l) b.box(x + (l + r) / 2, y + dy, 0, r - l, 0.068, 0.09, i === 1 ? leaf : grass);
      if (i === 2)
        b.box(x + half * 0.42, y + dy, 0.12, half * 0.56, 0.068, 0.12, leaf, -1, 0, -1.07);
    }
    b.box(x, y, 0.064, 0.048, 1.98, 0.045, pine);
    for (const side of [-1, 1])
      for (let j = -1; j <= 1; j++) {
        const r = i === 2 && side === 1 ? 0.12 : 0.265;
        b.box(
          x + r * side,
          y + 0.39 * j,
          0.064,
          r * 2.1,
          0.031,
          0.027,
          i === 1 ? grass : leaf,
          -1,
          0.48 * side,
        );
      }
    if (i === 1)
      for (let j = 0; j < 4; j++)
        b.box(
          x + (j % 2 ? 0.29 : -0.27),
          y - 0.49 + j * 0.33,
          0.1,
          0.37,
          0.09,
          0.03,
          'd7e9f0',
          -1,
          0.23,
        );
    tag(x, 0.56, 0.66, 'ABC'[i]);
  });
}

function insects(b, s, tag) {
  three.forEach((x, i) => {
    const lift = s.focus === i ? 0.32 * s.k : 0,
      y = 1.76 + lift;
    stand(b, x, lift);
    const body = i === 2 ? slate : '432c39';
    b.tube(x, y - 0.27, 0, 0.34, 0.83, body, 0.73);
    b.tube(x, y + 0.12, 0, 0.43, 0.42, body, 0.89);
    b.tube(x, y + 0.46, 0, 0.34, 0.28, body, 0.71);
    for (const sign of [-1, 1]) {
      const X = (d) => x + sign * d;
      b.tube(
        X(0.135),
        y + 0.48,
        0.1,
        i === 2 ? 0.205 : 0.095,
        i === 2 ? 0.213 : 0.107,
        i === 2 ? red : gold,
      );
      b.box(X(0.16), y + 0.705, 0, 0.39, 0.034, 0.04, body, -1, 0.94 * sign);
      for (let j = -1; j <= 1; j++) {
        b.box(X(0.34), y + j * 0.23, -0.05, 0.4, 0.05, 0.052, body, -1, sign * j * 0.43);
        b.box(
          X(0.59),
          y + j * 0.34 - 0.08,
          -0.05,
          0.27,
          0.053,
          0.05,
          body,
          -1,
          sign * (j * 0.44 - 0.57),
        );
      }
      if (i === 0) {
        for (const a of [-1, 1]) {
          const w = a === 1 ? 0.73 : 0.56,
            dx = a === 1 ? 0.5 : 0.405;
          b.box(X(dx), y + a * 0.29, 0.13, w, 0.47, 0.1, soil, -1, a * sign * 0.46);
          b.box(
            X(dx),
            y + a * 0.29,
            0.195,
            w - 0.1,
            0.37,
            0.05,
            a === 1 ? orange : gold,
            -1,
            a * sign * 0.46,
          );
          b.box(X(dx + 0.115), y + a * 0.33, 0.23, 0.133, 0.14, 0.035, ink, -1, 0.78);
        }
      } else if (i === 1) {
        b.box(X(0.233), y - 0.18, 0.188, 0.427, 0.99, 0.26, red);
        for (const j of [-1, 0, 1])
          b.box(
            X(j === 0 ? 0.145 : 0.31),
            y - 0.18 + 0.274 * j,
            0.333,
            0.127,
            0.13,
            0.04,
            ink,
            -1,
            0.73,
          );
      } else {
        b.box(X(0.493), y + 0.1, 0.11, 0.84, 0.42, 0.095, '9cdff2', -1, 0.47 * sign);
        b.box(X(0.493), y + 0.1, 0.17, 0.79, 0.027, 0.034, teal, -1, 0.47 * sign);
        b.tube(X(0.31), y - 0.215, 0.15, 0.111, 0.11, gold);
      }
    }
    tag(x, 0.56, 0.66, 'ABC'[i]);
  });
}

function frames(b, s, tag) {
  counts.forEach((count, i) => {
    const x = four[i],
      z = i % 2 ? 0.52 : -0.52;
    b.box(x, 0.43, z, 1.39, 0.31, 1.39, soil);
    tag(x, 0.37, z + 0.71, 'ABCD'[i]);
    const h = 0.66 + ((s.n === 0 && i === 0) || s.n === 1 || s.n === 3 ? 0.42 * (1 - s.k) : 0);
    for (const side of [-1, 1]) {
      b.box(x + 0.66 * side, h, z, 0.075, 0.115, 1.39, gold);
      b.box(x, h, z + 0.66 * side, 1.32, 0.115, 0.075, white);
    }
    if (s.n < 2 && (s.n === 1 || i === 0)) {
      const ratio = Math.min(1, Math.max(0, 4 * s.v - i));
      if (ratio > 0) b.box(x - 0.63 * (1 - ratio), 0.605, z, 1.26 * ratio, 0.03, 1.26, teal);
    }
    for (let j = 0; j < count; j++) {
      const number = counts.slice(0, i).reduce((a, b) => a + b, 0) + j;
      sprout(
        b,
        x + ((j % 3) - 1) * 0.39,
        0.58,
        z + (Math.floor(j / 3) - 1) * 0.4,
        s.n === 2 && number >= s.v ? 0.32 : 0.55,
      );
    }
  });
}
function patchCount(s) {
  if (s.n < 2) return 3;
  return s.n === 2 && s.v !== -1 ? 3 + Math.round(s.k * 4) : 7;
}
function plots(b, s, tag) {
  const patch = [10, 16, 17, 18, 23, 24, 31];
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.49 : -1.49;
    const visiblePatch = patch.slice(0, patchCount(s));
    b.box(x, 0.4, 0, 2.83, 0.28, 2.58, soil);
    for (let col = 0; col < 7; col++) {
      const X = x + (col - 3) * 0.38;
      b.box(X, 0.573, 0, 0.31, 0.091, 2.52, earth);
      if (!i) b.box(X - 0.137, 0.64, 0, 0.048, 0.047, 2.5, col === 3 && s.n < 2 ? sky : ink);
      for (let row = 0; row < 6; row++) {
        const z = (row - 2.5) * 0.41;
        const affected = i ? visiblePatch.includes(row * 7 + col) : col === 3;
        const h = affected ? 0.295 : 0.48;
        b.tube(X, 0.63 + h * 0.5, z, 0.046, h, pine);
        b.tube(X, 0.63 + h, z, 0.28, 0.275, affected ? orange : leaf, 0.64);
        b.tube(X, 0.78 + h, z, 0.175, 0.061, affected ? gold : grass, 0.36);
      }
    }
    if ((s.n < 2 ? 0 : 1) === i) {
      const z = 1.25 - 2.5 * s.k;
      b.box(x, 1.36, z, 2.7, 0.044, 0.055, mint);
    }
    tag(x, 0.48, 1.31, 'AB'[i]);
  }
}
function chart(b, s, tag) {
  b.box(0, 1.59, -0.52, 5.91, 2.58, 0.12, ink);
  for (let j = 0; j <= 10; j++) {
    const line = slate;
    b.box(0, 0.51 + 0.21 * j, -0.435, 5.7, 0.028, 0.055, line);
  }
  const chosen = s.n === 1 || s.n === 2 ? s.v - 1 : -1;
  weeks.forEach((count, i) => {
    const h = 0.21 * count * (s.n === 3 ? s.k : 1),
      x = four[i];
    if (h > 0)
      b.box(x, 0.51 + h / 2, 0, 0.68, h, 0.55, i === chosen ? mint : [teal, teal, gold, orange][i]);
    b.box(x, 0.51 + h, 0, 0.72, 0.048, 0.58, white);
    b.box(x, 0.385, 0.38, 1.24, 0.145, 0.96, i === chosen ? mint : slate);
    tag(x, 0.39, 0.8, String(i + 1));
  });
  // Align reference lines with the front faces of the bars.
  b.box(0, 0.51 + 0.21 * 8, 0.306, 5.8, 0.047, 0.03, orange);
  b.box(0, 0.51 + 0.21 * (s.n === 0 ? s.v : 5), 0.31, 5.8, 0.047, 0.03, gold);
}
function cards(b, s, tag) {
  three.forEach((x, i) => {
    const lift = s.focus === i ? 0.33 * s.k : 0,
      y = 1.64 + lift;
    const c = [teal, slate, 'b75e37'][i];
    b.box(x, 0.38, 0, 1.83, 0.22, 1.62, ink);
    b.box(x, 0.73, 0, 1.42, 0.58, 0.22, steel);
    b.box(x, y, 0, 1.75, 2.14, 0.15, c);
    b.box(x, y, 0.083, 1.56, 1.89, 0.04, ivory);
    b.box(x, y + 0.79, 0.13, 1.5, 0.18, 0.04, c);
    b.box(x, y + 1, 0.13, 0.77, 0.27, 0.12, steel);
    if (i === 0) {
      b.box(x, y + 0.25, 0.16, 0.98, 0.65, 0.12, teal);
      b.box(x, y - 0.03, 0.16, 0.69, 0.69, 0.102, teal, -1, 0.785);
      b.box(x - 0.156, y + 0.099, 0.243, 0.32, 0.087, 0.045, white, -1, -0.75);
      b.box(x + 0.127, y + 0.184, 0.243, 0.555, 0.087, 0.045, white, -1, 0.88);
    } else if (i === 1) {
      for (let j = 0; j < 12; j++) {
        const a = (j * Math.PI) / 6;
        b.box(
          x + 0.49 * Math.cos(a),
          y + 0.1 + 0.49 * Math.sin(a),
          0.155,
          0.128,
          0.063,
          0.077,
          c,
          -1,
          a,
        );
      }
      b.box(x, y + 0.29, 0.19, 0.067, 0.42, 0.067, c);
      b.box(x + 0.159, y + 0.025, 0.19, 0.38, 0.07, 0.067, red, -1, -0.5);
    } else {
      for (let j = 0; j < 3; j++)
        b.tube(x + 0.351 * (j - 1), y + 0.205, 0.22, 0.39, 0.42, j === 1 ? orange : red, 0.89);
      for (const sign of [-1, 1])
        b.box(x + sign * 0.21, y + 0.474, 0.22, 0.38, 0.121, 0.162, leaf, -1, sign * 0.55);
      for (let j = 0; j < 3; j++)
        b.box(x, y - 0.3 + 0.155 * j, 0.28, 1 + 0.12 * j, 0.135, 0.21, earth);
    }
    if (s.n === 3) b.box(x, y + 0.61 - 1.36 * s.k, 0.48, 1.45, 0.055, 0.047, teal);
    tag(x, y - 0.76, 0.24, 'ABC'[i]);
  });
}
// The initial exercise shows the finished observation. Scrubbing replays collection from empty.
function fillFraction(s) {
  return s.n === 0 && s.v === 2 ? s.k : 1;
}
function collectors(b, s, tag) {
  b.box(0, 2.55, -0.5, 5.55, 0.52, 0.85, teal);
  b.box(0, 2.823, -0.5, 5.62, 0.094, 0.93, ink);
  b.box(0, 2.55, -0.062, 5.22, 0.237, 0.036, sky);
  for (const x of [-2.82, 2.82]) b.box(x, 1.44, -0.5, 0.14, 2.35, 0.19, steel);
  three.forEach((x, i) => {
    b.box(x, 2.17, -0.14, 0.19, 0.24, 0.93, steel);
    b.tube(x, 2.013, 0.24, 0.35, 0.23, ink, 0.66);
    b.tube(x, 1.897, 0.24, 0.33, 0.08, gold);
    b.tube(x, 0.365, 0.24, 1.48, 0.19, ink);
    b.tube(x, 0.994, 0.24, 1.22, 1.1, sky, 1, 0.18);
    b.tube(x, 1.57, 0.24, 1.28, 0.054, steel);
    const level = (volumes[i] / 600) * fillFraction(s);
    if (level > 0) b.tube(x, 0.465 + level / 2, 0.24, 1.14, level, water);
    if (level > 0) b.tube(x, 0.475 + level, 0.24, 1.14, 0.026, sky);
    if (s.n === 0 && s.k > 0 && s.k < 1)
      b.tube(x, 1.17 + level / 2, 0.24, 0.082, 1.39 - level, sky);
    for (let j = 0; j <= 6; j++)
      b.box(x, 0.466 + j / 6, 0.854, j % 2 ? 0.186 : 0.354, 0.025, 0.038, ink);
    if (s.n > 0) b.box(x, 0.466 + (s.n === 1 ? s.v : 500) / 600, 0.916, 1.17, 0.049, 0.039, gold);
    if (s.n >= 2 && i === 2) {
      const h = (s.n === 2 ? s.v : s.v * 5) / 600;
      if (h > 0) b.box(x + 0.47, 0.466 + 500 / 600 - h / 2, 0.941, 0.108, h, 0.048, orange);
    }
    tag(x, 0.36, 1, 'ABC'[i]);
  });
}

const scenes = {
  leafDamageTray: leaves,
  wingKey: insects,
  weedFrames: frames,
  fieldPatterns: plots,
  pestTrend: chart,
  labelDesk: cards,
  waterCollectors: collectors,
};
function state(id, n, v, p) {
  const q = course[id].steps[n];
  const k = q.dial ? p : q.answer === v ? p : 0;
  let value = v;
  if (q.dial) {
    const { start, step } = q.dial;
    value = start + Math.round(((v - start) * p) / step) * step;
    value = Math.round(value * 100) / 100;
  }
  return { n, k, v: value, focus: q.marked ? q.answer : 0 };
}
export function protectionCampus(angle = 0) {
  return sevenBenchCampus(angle, (b, i) => {
    const id = jobs[i].id,
      n = [1, 1, 2, 2, 3, 1, 3][i];
    scenes[id](b, state(id, n, course[id].steps[n].answer, 1), () => {});
  });
}

function panel(id, s, t) {
  const { n } = s;
  if (s.v === -1 && (id === 'leafDamageTray' || id === 'wingKey')) {
    return [
      [
        t('Inspect all three specimens', 'ආදර්ශ තුනම බලන්න'),
        t('Choose A, B or C', 'A, B හෝ C තෝරන්න'),
      ],
    ];
  }
  switch (id) {
    case 'leafDamageTray':
      return [
        ['A', t('Holes', 'සිදුරු')],
        ['B', t('Streaks', 'ඉරි')],
        ['C', t('Curl', 'ඇකිළීම')],
      ];
    case 'wingKey':
      return [
        ['A', t('Scales', 'කොරපොතු')],
        ['B', t('Hard cases', 'දැඩි ආවරණ')],
        ['C', t('One pair', 'යුගලයක්')],
      ];
    case 'weedFrames':
      return counts.map((count, i) => ['ABCD'[i], count]);
    case 'fieldPatterns':
      return [
        ['A', n < 2 ? '6' : '6 → 6'],
        ['B', n < 2 ? '3' : '3 → ' + patchCount(s)],
        [t('Visit', 'වාරය'), n < 2 ? 1 : 2],
      ];
    case 'pestTrend':
      return weeks.map((count, i) => [t('Wk ', 'සතිය ') + (i + 1), count]);
    case 'labelDesk':
      return [
        ['A', 'PPE'],
        ['B', 'REI'],
        ['C', 'PHI'],
      ];
    case 'waterCollectors':
      return volumes.map((x, i) => ['ABC'[i], Math.round(x * fillFraction(s)) + ' mL']);
  }
}

export function protectionModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.37, true),
    anchors = [],
    s = state(id, n, v, p);
  function tag(x, y, z, name) {
    b.box(x, y, z, 0, 0, 0, ink);
    anchors.push([b.parts.pop(), name]);
  }
  platform(b);
  scenes[id](b, s, tag);
  const flat = id === 'weedFrames' || id === 'fieldPatterns';
  const scale = Math.abs(Math.sin(angle - 0.29)) < 0.38 ? 0.91 : 0.79;
  for (const part of [...b.parts, ...anchors.map((a) => a[0])]) {
    for (let i = 0; i < 6; i++) part[i] *= scale;
    part[1] -= flat ? 0.34 : 1.05;
  }
  b.pins.push(...anchors.map(([a, name]) => [...project(a).slice(0, 2), name]));
  const f = labelledBench(b);
  return {
    ...f,
    lettering(canvas, t = (a) => a) {
      f.lettering?.(canvas);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const rows = panel(id, s, t),
        width = 764 / rows.length;
      ctx.fillStyle = '#' + ink;
      ctx.beginPath();
      ctx.roundRect(38, 20, 764, 122, 23);
      ctx.fill();
      rows.forEach(([label, value], i) => {
        const x = 38 + (i + 0.5) * width;
        ctx.fillStyle = '#' + white;
        ctx.font = 'bold 29px system-ui, sans-serif';
        ctx.fillText(String(label), x, 53, width - 20);
        ctx.fillStyle =
          '#' + (id === 'pestTrend' ? [mint, mint, gold, orange][i] : i % 2 ? sky : mint);
        ctx.font = 'bold 40px system-ui, sans-serif';
        ctx.fillText(String(value), x, 101, width - 20);
      });
      ctx.restore();
    },
  };
}
export function protectionView(id, n, v, t, c, p = 1, asking = false) {
  const q = c.steps[n],
    s = state(id, n, v, p);
  let pairs;
  switch (id) {
    case 'weedFrames':
      pairs = [
        [t('Side', 'පැත්ත'), '0.5 m'],
        [t('Frames', 'රාමු'), '4'],
      ];
      break;
    case 'pestTrend':
      pairs = [
        ['ETL', asking && n === 0 ? '?' : '5'],
        ['EIL', '8'],
      ];
      break;
    case 'fieldPatterns':
      pairs = [
        [t('Green', 'කොළ'), t('Healthy', 'නිරෝගී')],
        [t('Orange', 'තැඹිලි'), t('Wilted', 'මැලවුණු')],
      ];
      break;
    case 'waterCollectors':
      pairs = [
        [t('Water only', 'ජලය පමණි'), '1 min'],
        [t('Outlets', 'පිටවුම්'), '3'],
      ];
      break;
    case 'labelDesk':
      pairs = [
        ['A', t('Shield', 'පලිහ')],
        ['B', t('Clock', 'ඔරලෝසුව')],
        ['C', t('Basket', 'කූඩය')],
      ];
      break;
    default:
      pairs = c.steps[0].choices.map((choice, i) => ['ABC'[i], choice]);
  }
  if (q.dial) pairs.push([q.label, s.v + ' ' + q.dial.unit]);
  return {
    title: q.label,
    content: pairs.map(([key, x]) => '<span>' + key + '<b>' + x + '</b></span>').join(''),
  };
}
