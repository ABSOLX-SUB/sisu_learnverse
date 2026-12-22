import { graphBench, fmt } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import {
  ground,
  sprout,
  ink,
  soil,
  earth,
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
import {
  nutritionCourse,
  bag,
  plan,
  samples,
  target,
  labelledMass,
  dryMass,
  remainingN,
} from './nutrition.js';
const courses = [nutritionCourse((a) => a), nutritionCourse((_, b) => b)];
const yellow = 'ffe247',
  mint = '68e4ae',
  clay = 'ce5b33',
  dark = '563529';
const { PI, sin, cos } = Math;
function phase(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial ? v * p : v === q.answer ? p * p * (3 - 2 * p) : 0;
}
function lab(b) {
  b.box(0, 0.04, 0, 6.12, 0.18, 2.98, ink);
  b.box(0, 0.21, 0, 6.04, 0.16, 2.92, steel);
  b.box(0, 0.32, 0, 6.08, 0.08, 2.95, 'd9eeee');
  for (const x of [-2.89, 2.89]) for (const z of [-1.32, 1.32]) b.tube(x, 0.37, z, 0.1, 0.03, ink);
}
function leaves(b, n, v, p) {
  lab(b);
  const k = phase('leafClues', n, v, p);
  [-1.47, 1.47].forEach((x, i) => {
    const lift = n === 3 && i === 1 ? k * 0.46 : 0;
    b.tube(x, 0.42, 0, 1.65 + (n === i ? k * 0.46 : 0), 0.11, n === i && k > 0.1 ? mint : teal);
    b.tube(x, 0.76, 0, 0.99, 0.59, clay, 1.35);
    b.tube(x, 1.02, 0, 1.46, 0.14, 'ed8545');
    b.tube(x, 1.1, 0, 1.31, 0.04, dark);
    for (let j = 0; j < 8; j++) {
      const a = (PI * j) / 4;
      b.tube(x + 0.48 * cos(a), 1.13, 0.48 * sin(a), 0.087, 0.043, earth);
    }
    if (lift > 0)
      for (let j = -2; j <= 2; j++) {
        b.box(x + j * 0.058, 1.1 + lift / 2, 0, 0.032, lift * 1.15, 0.04, white, -1, j * 0.24);
      }
    b.tube(x, 1.64 + lift, 0, 0.075, 1.14, pine, 0.58);
    for (let tier = 0; tier < 3; tier++)
      for (const side of [-1, 1]) {
        const a = (side < 0 ? PI : 0) + [0.12, -0.86, 0.32][tier];
        const angle = [0.16, 0.44, 0.73][tier],
          len = [1.12, 0.96, 0.75][tier];
        const y = 1.28 + tier * 0.29 + lift;
        const yellowing = tier === i * 2;
        const blade = yellowing ? yellow : tier === 2 ? '7cce46' : leaf;
        const vein = yellowing ? (i ? pine : gold) : lime;
        function segment(f, offset, w, h, d, c, tilt = 0, raise = 0) {
          const r = f * len * cos(angle);
          b.box(
            x + r * cos(a) + offset * sin(a),
            y + f * len * sin(angle) + raise,
            -r * sin(a) + offset * cos(a),
            w,
            h,
            d,
            c,
            -1,
            angle,
            a + tilt,
          );
        }
        // Taper both ends of each blade and branch the veins across the yellow tissue.
        segment(0.13, 0, len * 0.28, 0.05, 0.055, pine);
        for (let j = 0; j < 5; j++)
          segment(
            0.27 + j * 0.16,
            0,
            len * 0.166,
            0.05,
            len * [0.26, 0.47, 0.56, 0.38, 0.17][j],
            blade,
          );
        segment(0.57, 0, len * 0.74, 0.023, 0.037, vein, 0, 0.038);
        if (yellowing)
          for (const s of [-1, 1])
            for (const f of [0.43, 0.66])
              segment(f, s * 0.106 * len, 0.27 * len, 0.022, 0.032, vein, -s * 0.87, 0.043);
      }
    if (n === 2 && i === 0)
      for (let j = 0; j < 3; j++) b.tube(x, 1.32 + 0.18 * j + 0.51 * k, 0.09, 0.113, 0.11, sky);
  });
}
const colors = [mint, gold, 'c193ff'],
  labels = ['N', 'P₂O₅', 'K₂O'];
function packet(b, x, z, accent, lift = 0) {
  b.box(x, 1.13 + lift, z, 1.19, 1.47, 0.65, white);
  b.box(x, 1.13 + lift, z, 1.21, 0.75, 0.67, accent);
  b.box(x, 1.91 + lift, z, 1.25, 0.11, 0.45, accent);
  b.box(x, 0.46 + lift, z, 1.23, 0.13, 0.7, accent);
  for (const s of [-1, 1])
    b.box(x + s * 0.115, 1.18 + lift, z + 0.35, 0.38, 0.17, 0.042, white, -1, s * 0.76);
  b.box(x, 1.02 + lift, z + 0.35, 0.04, 0.28, 0.046, white);
}
function weigh(b, n, v, p) {
  lab(b);
  packet(b, -2.07, -0.14, n === 3 ? water : teal);
  const k = phase('gradeBag', n, v, p);
  const reverse = n === 3;
  for (let i = 0; i < (reverse ? 1 : 3); i++) {
    const x = reverse ? 0.76 : -0.63 + i * 1.35;
    const w = reverse ? 2.42 : 1.09;
    const value = reverse || n === i ? k : n > i ? labelledMass(bag.kg, bag.grade[i]) : 0;
    const h = (value / (reverse ? 40 : 12)) * 1.52;
    b.box(x, 0.5, 0, w + 0.11, 0.25, 1.65, ink);
    b.box(x, 0.67, 0, w, 0.09, 1.43, steel);
    b.box(x, 0.49, 0.835, w * 0.59, 0.11, 0.03, reverse ? sky : colors[i]);
    if (h > 0) b.box(x, 0.72 + h / 2, 0, w * 0.83, h, 1.12, reverse ? water : colors[i]);
    for (const s of [-1, 1]) b.box(x + s * w * 0.47, 1.47, -0.58, 0.04, 1.55, 0.05, ink);
    for (let j = 0; j <= 4; j++)
      b.box(x + w * 0.47 - 0.08, 0.72 + j * 0.38, -0.58, 0.18, 0.033, 0.05, ink);
  }
}
function organic(b, n, v, p) {
  const k = phase('organicCards', n, v, p);
  if (n < 2) {
    ground(b);
    for (const x of [-2, 0]) {
      b.box(x, 0.63, 0, 1.48, 0.52, 1.74, dark);
      for (const s of [-1, 1])
        for (let j = 0; j < 3; j++) {
          b.box(x, 0.49 + j * 0.21, s * 0.9, 1.61, 0.17, 0.1, earth);
          b.box(x + s * 0.76, 0.49 + j * 0.21, 0, 0.1, 0.17, 1.7, soil);
        }
      for (let j = 0; j < 9; j++) {
        const z = (Math.floor(j / 3) - 1) * 0.49,
          dx = x + ((j % 3) - 1) * 0.46;
        if (x === 0) {
          b.box(
            dx,
            1.03,
            z,
            0.55,
            0.09,
            0.18,
            j % 2 ? leaf : lime,
            -1,
            ((j % 3) - 1) * 0.49,
            j * 0.87,
          );
        } else
          b.tube(dx, 0.96 + (n === 1 ? k * 0.14 : 0), z, 0.45, 0.24, j % 2 ? soil : earth, 0.6);
        if (n === 1 && k > 0.03) b.tube(dx, 1.68 - k * 0.43, z, 0.13, 0.19, water, 0.16);
      }
    }
    b.tube(2, 0.44, 0, 1.7, 0.13, n === 0 && k > 0.1 ? mint : pine);
    packet(b, 2, 0, teal, 0.12 + (n === 0 ? k * 0.29 : 0));
    return;
  }
  lab(b);
  samples.forEach((s, i) => {
    const x = i ? 1.47 : -1.47;
    const dry = dryMass(s),
      height = 0.145;
    const removed = i < n - 2 ? 1 : i === n - 2 ? Math.min(1, k / dry) : 0;
    const wet = (s.wet - dry) * (1 - removed);
    b.tube(x, 0.47, 0, 1.86, 0.21, ink);
    b.tube(x, 0.59, 0, 1.65, 0.07, steel);
    b.tube(x, 0.63 + (dry * height) / 2, 0, 1.44, dry * height, earth);
    if (wet > 0.001) b.tube(x, 0.63 + (dry + wet / 2) * height, 0, 1.44, wet * height, water);
    for (let j = 0; j <= 10; j++)
      b.box(x + 0.83, 0.63 + j * height, 0, j % 5 ? 0.14 : 0.27, 0.027, 0.07, ink);
    b.box(x + 0.91, 1.36, 0, 0.048, 1.49, 0.065, steel);
    if (i === n - 2) b.box(x, 0.63 + height * k, 0.8, 1.5, 0.046, 0.07, gold);
  });
}
function plots(b, n, v, p) {
  ground(b);
  const k = phase('nitrogenGap', n, v, p);
  for (let j = 0; j < 3; j++) {
    const x = (j - 1) * 1.91;
    b.box(x, 0.46, 0, 1.7, 0.18, 2.53, soil);
    const growth = n === 3 ? Math.min(1, Math.max(0, k * 3 - j)) : 0;
    for (const side of [-1, 1]) {
      b.box(x + side * 0.4, 0.6, 0, 0.65, 0.14, 2.31, earth);
      for (let i = -1; i <= 1; i++) {
        const h = n === 3 ? 0.4 + growth * (0.38 + 0.27 * j) : 0.46 + j * 0.16;
        const cx = x + side * 0.4;
        if (h > 0.55) {
          for (const sign of [-1, 1])
            b.box(
              cx + sign * 0.145,
              0.67 + h * 0.42,
              i * 0.69,
              0.36,
              0.052,
              0.15,
              sign > 0 ? leaf : pine,
              -1,
              sign * 0.43,
              0.32,
            );
        }
        sprout(b, x + side * 0.4, 0.67, i * 0.69, h);
      }
    }
    if (n === 3) b.box(x, 0.555, 1.25, 1.58, 0.11, 0.09, growth > 0.4 ? mint : gold);
  }
  if (n < 3) {
    const ratio = n === 1 ? k : k / plan.need;
    b.box(0, 0.76, 1.29, 5.66, 0.36, 0.22, ink);
    if (ratio > 0)
      b.box(-2.74 + 2.74 * ratio, 0.76, 1.415, 5.48 * ratio, 0.19, 0.05, n === 1 ? mint : gold);
  }
}
const models = { leafClues: leaves, gradeBag: weigh, organicCards: organic, nitrogenGap: plots };
export function nutritionCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['leafClues', 0, 0, -1.56, -1.275, 1],
    ['gradeBag', 2, 8, 1.56, -1.275, 1],
    ['organicCards', 0, 2, -1.56, 1.275, 1],
    ['nitrogenGap', 3, 2, 1.56, 1.275, 1],
  ]);
}

function leafDetail(ctx, x, y, blade, vein) {
  ctx.beginPath();
  ctx.moveTo(x - 99, y);
  ctx.quadraticCurveTo(x - 16, y - 91, x + 99, y);
  ctx.quadraticCurveTo(x + 6, y + 91, x - 99, y);
  ctx.fillStyle = '#' + blade;
  ctx.fill();
  ctx.lineWidth = 5;
  ctx.strokeStyle = '#' + vein;
  ctx.beginPath();
  ctx.moveTo(x - 113, y);
  ctx.lineTo(x + 88, y);
  for (const s of [-1, 1])
    for (const d of [-72, -32, 8, 48]) {
      ctx.moveTo(x + d, y);
      ctx.lineTo(x + d + 27, y + s * (d === 48 ? 17 : 33));
    }
  ctx.stroke();
}
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = phase(id, n, v, p);
  if (id === 'leafClues') {
    const { box, text } = readout(ctx, {}, v, k);
    const young = n === 1 || n === 3;
    positions(2).forEach((x, i) => {
      const affected = Number(young) === i;
      box(x - 165, 72, 330, 106, n === i && k > 0.2 ? mint : white, 12);
      text('AB'[i], x - 133, 124, 41, ink, 39);
      leafDetail(
        ctx,
        x + 20,
        124,
        affected ? yellow : leaf,
        affected ? (i ? pine : 'ecb02b') : lime,
      );
    });
    if (n >= 2)
      text(
        n === 2 ? t('Older leaves', 'පැරණි පත්‍ර') : t('Young leaves', 'ළපටි පත්‍ර'),
        420,
        219,
        650,
      );
    return;
  }
  const board = readout(ctx, q, v, k);
  if (!board) return;
  const { box, text } = board;
  if (id === 'gradeBag') {
    if (n < 3) {
      text(bag.kg + ' kg   ·   ' + bag.grade.join(' – '), 420, 95, 640);
      labels.forEach((s, i) => {
        const x = 197 + i * 223;
        box(x - 106, 128, 212, 107, i === n ? colors[i] : '305466');
        text(s + '  ' + bag.grade[i] + '%', x, 157, 199, i === n ? ink : colors[i], 29);
        text(
          n === i ? fmt(k) + ' kg' : n > i ? labelledMass(bag.kg, bag.grade[i]) + ' kg' : '?',
          x,
          205,
          192,
          i === n ? ink : white,
          36,
        );
      });
    } else {
      text(t('Target', 'ඉලක්කය') + '   ' + target.kgN + ' kg N', 420, 102, 659, gold);
      text(
        fmt(k) +
          ' kg  ×  ' +
          target.percent +
          '%  =  ' +
          fmt(labelledMass(k, target.percent)) +
          ' kg N',
        420,
        185,
        665,
        white,
        42,
      );
    }
  } else if (id === 'organicCards') {
    if (n === 1) {
      text(t('Organic matter', 'කාබනික ද්‍රව්‍ය'), 420, 97, 650);
      for (let i = 0; i < 5; i++) {
        const x = 166 + i * 126;
        for (let j = 0; j < 4; j++)
          box(
            x - 45 + (j % 2) * (53 - 17 * k),
            137 + Math.floor(j / 2) * (53 - 17 * k),
            40,
            40,
            earth,
            18,
          );
        if (i < 4 && k > 0.1) box(x + 39, 167, 35, 48, sky, 17);
      }
    } else {
      text(t('Water', 'ජලය') + ' %', 246, 94, 294, sky);
      text(t('Dry mass', 'වියළි ස්කන්ධය'), 589, 94, 300, gold);
      samples.forEach((s, i) => {
        const y = 150 + i * 63;
        text('AB'[i], 102, y, 44);
        box(227, y - 21, 211, 42, earth);
        box(227, y - 21, (211 * s.water) / 100, 42, water);
        text(s.water + '%', 171, y, 90, sky, 31);
        text(
          i === n - 2 ? fmt(k) + ' kg' : i < n - 2 ? dryMass(s) + ' kg' : '?',
          586,
          y,
          285,
          i === n - 2 ? gold : white,
        );
      });
    }
  } else {
    const organicN = n === 0 ? 0 : n === 1 ? k * plan.organic : plan.organic;
    const gap =
      n === 0 || n === 2 ? k : n === 1 ? plan.need - plan.soil - organicN : remainingN(plan);
    text(t('Crop need', 'බෝග අවශ්‍යතාව') + '   ' + plan.need + ' kg N/ha', 420, 94, 665);
    const segments = [
      [t('Soil', 'පස'), plan.soil, sky],
      [t('Organic', 'කාබනික'), organicN, mint],
      [t('Gap', 'හිඟය'), gap, gold],
    ];
    const total = plan.soil + organicN + gap;
    let x = 84;
    const scale = 672 / Math.max(total, plan.need);
    box(x, 131, 672, 38, '385568');
    segments.forEach(([label, value, c], i) => {
      if (value > 0) box(x, 131, value * scale, 38, c, 3);
      x += value * scale;
      text(label + ' ' + fmt(value), 191 + i * 229, 215, 212, c, 30);
    });
    box(84 + plan.need * scale - 3, 121, 6, 59, total > plan.need ? 'ff795d' : white, 2);
  }
}
export function nutritionModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'ABC'[i]]);
  return frame;
}
export function nutritionView(id, n, v, t, course, p = 1, asking = false) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  const k = phase(id, n, v, p);
  if (id === 'leafClues')
    return strip(
      [
        t('Compare', 'සසඳන්න'),
        n % 2 ? t('Young leaves', 'ළපටි පත්‍ර') : t('Older leaves', 'පැරණි පත්‍ර'),
      ],
      [t('Position', 'පිහිටීම'), n % 2 ? t('Upper stem', 'කඳේ ඉහළ') : t('Lower stem', 'කඳේ පහළ')],
    );
  if (id === 'gradeBag')
    return n < 3
      ? strip(
          [t('Bag', 'බෑගය'), bag.kg + ' kg'],
          [labels[n], bag.grade[n] + '%'],
          [t('Mass', 'ස්කන්ධය'), fmt(k) + ' kg'],
        )
      : strip(
          [t('Product', 'පොහොර'), fmt(k) + ' kg'],
          ['N', fmt(labelledMass(k, target.percent)) + ' kg'],
        );
  if (id === 'organicCards')
    return n < 2
      ? strip(['A + B', t('Organic matter', 'කාබනික ද්‍රව්‍ය')], ['C', asking && n === 0 ? '?' : t('Bacteria', 'බැක්ටීරියා')])
      : strip(
          [t('Wet', 'තෙත්'), samples[n - 2].wet + ' kg'],
          [t('Water', 'ජලය'), samples[n - 2].water + '%'],
          [t('Dry', 'වියළි'), fmt(k) + ' kg'],
        );
  return strip(
    [t('Need', 'අවශ්‍යතාව'), plan.need + ' kg N/ha'],
    [t('Soil', 'පස'), plan.soil + ' kg N/ha'],
    [
      t('Organic', 'කාබනික'),
      fmt(n === 0 ? 0 : n === 1 ? k * plan.organic : plan.organic) + ' kg N/ha',
    ],
  );
}
