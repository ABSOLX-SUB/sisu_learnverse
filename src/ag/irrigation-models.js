import { graphBench, fmt } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import {
  ground,
  sprout,
  ink,
  soil,
  earth,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
  positions,
  readout,
} from './field.js';
import {
  irrigationCourse,
  tap,
  flowLps,
  field,
  waterBudget,
  mean,
  catches,
  lowOutlet,
} from './irrigation.js';
const courses = [irrigationCourse((a) => a), irrigationCourse((_, b) => b)];
const straw = 'e6b570',
  mint = '66e6bf',
  navy = '123046',
  pipe = '376277',
  pale = 'd6e9ef',
  dark = '593826',
  orange = 'ff9264';
const { PI, sin, cos } = Math;
const clamp = (x) => Math.max(0, Math.min(1, x));
const budget = waterBudget(field);
// Collect for two thirds of the demo, then slide the mean marker into place.
const catchFraction = (n, p) => (n === 2 ? clamp(p * 1.5) : 1);
function progress(id, n, v, p) {
  if (id === 'dripLine' && n === 2) p = clamp(p * 3 - 2);
  const q = courses[0][id].steps[n];
  if (q.dial) return Math.round((v * p) / q.dial.step) * q.dial.step;
  return v === q.answer ? p : 0;
}
function deck(b) {
  b.box(0, 0.08, 0, 6.12, 0.21, 2.96, ink);
  b.box(0, 0.24, 0, 6.04, 0.16, 2.89, steel);
  b.box(0, 0.345, 0, 6.1, 0.075, 2.92, pale);
  for (const x of [-2.89, 2.89])
    for (const z of [-1.29, 1.29]) b.tube(x, 0.389, z, 0.09, 0.026, pipe);
}
function horizontal(b, x, y, z, d, length, c, yaw = 0) {
  b.box(x, y, z, d, length, d, c, 1, PI / 2, yaw);
}
function drop(b, x, y, z, d = 0.103) {
  b.tube(x, y, z, d, d * 0.72, water, 0.8);
  b.tube(x, y + d * 0.72, z, d * 0.82, d, sky, 0.08);
}
function jug(b, x, z, d, level, accent = teal) {
  b.tube(x, 0.45, z, d + 0.21, 0.121, ink);
  b.tube(x, 0.542, z, d + 0.07, 0.07, accent);
  b.tube(x, 1.23, z, d, 1.31, sky, 1, 0.14);
  const h = clamp(level) * 1.23;
  if (h > 0.005) {
    b.tube(x, 0.585 + h / 2, z, d * 0.96, h, water);
    b.tube(x, 0.598 + h, z, d * 0.96, 0.037, sky);
  }
  b.tube(x, 1.88, z, d + 0.04, 0.054, steel, 1, 0.25);
  for (let j = 0; j <= 5; j++)
    b.box(
      x - 0.14 * d,
      0.6 + 0.246 * j,
      z + 0.491 * d,
      j === 5 ? 0.31 : 0.19,
      0.027,
      0.033,
      j === 5 ? gold : navy,
    );
}
function header(b, x, width, z, y) {
  for (const s of [-1, 1]) {
    const u = x + s * (width / 2 - 0.06);
    b.tube(u, (y + 0.39) / 2, z, 0.118, y - 0.39, pipe);
    b.tube(u, 0.48, z, 0.3, 0.19, steel);
    b.tube(u, y, z, 0.19, 0.18, teal);
  }
  horizontal(b, x, y, z, 0.13, width, pipe);
}
function spout(b, x, z, y, flowing, phase) {
  horizontal(b, x, y, z - 0.59, 0.097, 1.19, steel, PI / 2);
  b.tube(x, y - 0.069, z, 0.157, 0.26, teal);
  b.tube(x, y - 0.199, z, 0.118, 0.072, ink);
  if (flowing) drop(b, x, y - 0.328 - 0.25 * ((phase * 5) % 1), z);
}
function tapRig(b, n, v, p) {
  deck(b);
  const k = progress('tapFlow', n, v, p);
  if (n === 0) {
    header(b, 0, 4.89, -0.87, 2.51);
    tap.seconds.forEach((time, i) => {
      const x = (i - 1) * 1.81;
      jug(b, x, 0.32, 1.22, k / time);
      spout(b, x, 0.32, 2.51, k < time, k / 40);
    });
    return;
  }
  // A cutaway receiver, a pump and a supply tank.
  b.tube(-2.04, 0.47, -0.27, 1.59, 0.17, ink);
  b.tube(-2.04, 1.24, -0.27, 1.44, 1.39, teal);
  for (let j = 0; j < 5; j++) b.tube(-2.04, 0.63 + j * 0.304, -0.27, 1.49, 0.053, '58cfc0');
  b.tube(-2.04, 1.998, -0.27, 1.45, 0.182, steel, 0.63);
  b.tube(-2.04, 2.136, -0.27, 0.53, 0.126, navy);
  b.box(-0.55, 0.51, -0.25, 1.13, 0.22, 0.98, ink);
  horizontal(b, -0.64, 0.87, -0.25, 0.213, 1.7, pipe);
  horizontal(b, -0.58, 0.91, -0.25, 0.68, 0.84, orange, PI / 2);
  horizontal(b, -0.58, 0.91, 0.19, 0.55, 0.085, ink, PI / 2);
  horizontal(b, -0.58, 0.91, 0.251, 0.19, 0.12, steel, PI / 2);
  for (const s of [-1, 1])
    b.box(-0.58, 0.91, 0.258, 0.42, 0.056, 0.044, gold, -1, k * s * 0.5 + (s * PI) / 4);
  b.tube(0.21, 1.69, -0.25, 0.149, 1.64, pipe);
  b.tube(0.21, 2.46, -0.25, 0.218, 0.177, teal);
  horizontal(b, 1, 2.46, -0.25, 0.143, 1.61, pipe);
  b.tube(1.79, 2.35, -0.25, 0.198, 0.33, teal);
  const ratio = n === 1 ? k / 5 : n === 2 ? k / 30 : (k * flowLps * 60) / tap.tank;
  jug(b, 1.79, -0.25, 1.81, ratio, ratio > 1 ? red : teal);
  if (ratio < 1) b.tube(1.79, (2.2 + 0.6 + 1.23 * ratio) / 2, -0.25, 0.08, 1.6 - 1.23 * ratio, sky);
  if (ratio > 1) b.tube(1.79, 0.395, 0.79, 0.28 + (ratio - 1), 0.025, water);
}
function fieldState(n, k) {
  const supplied = n === 3 ? k / field.area : k;
  const rain = n === 0 ? 0 : field.rain;
  const root = n === 0 ? 0 : n === 1 ? k : supplied * field.efficiency;
  return { rain, root, loss: n < 2 ? 0 : supplied - root, total: rain + root };
}
function crop(b, n, v, p) {
  const k = progress('cropWater', n, v, p);
  const { root, rain, loss } = fieldState(n, k);
  ground(b);
  // Separate root-zone storage from water lost during delivery.
  const useful = n === 0 ? k : root + rain;
  b.box(0.79, 0.72, 0, 4.23, 0.71, 2.62, soil);
  for (let row = -1; row <= 1; row++) {
    const z = row * 0.81;
    b.box(0.79, 1.127, z, 4.18, 0.14, 0.674, earth);
    for (let i = 0; i < 4; i++)
      sprout(b, -0.7 + i * 0.99, 1.187, z, 0.63 + 0.22 * clamp(useful / budget.crop));
  }
  b.box(0.79, 0.739, 1.325, 4.12, 0.53, 0.045, navy);
  const scale = 4.02 / Math.max(useful, budget.crop);
  if (rain) b.box(-1.22 + (scale * rain) / 2, 0.74, 1.369, scale * rain, 0.36, 0.05, sky);
  const fill = n === 0 ? k : root;
  if (fill)
    b.box(
      -1.22 + scale * (rain + fill / 2),
      0.74,
      1.369,
      scale * fill,
      0.36,
      0.05,
      n === 0 ? gold : water,
    );
  b.box(-1.22 + scale * budget.crop, 0.74, 1.409, 0.04, 0.49, 0.043, white);
  jug(b, -2.15, 0.09, 1.27, n === 0 ? k / 60 : n === 3 ? k / 30000 : k / 60);
  b.tube(-1.65, 1.21, -0.84, 0.083, 1.62, pipe);
  horizontal(b, 0.43, 2.01, -0.84, 0.099, 4.24, pipe);
  for (let j = 0; j < 4; j++) {
    const x = j * 0.99 - 0.7;
    horizontal(b, x, 2.01, 0.02, 0.066, 1.78, pipe, PI / 2);
    for (let i = 0; i < 3; i++) {
      const z = (i - 1) * 0.81;
      b.tube(x, 1.97, z, 0.109, 0.109, teal);
      if (n > 0 && k > 0)
        drop(
          b,
          x + 0.19,
          1.78 - ((k / (n === 3 ? 4000 : 9) + j * 0.25 + i * 0.13) % 1) * 0.48,
          z,
          0.078,
        );
    }
  }
  if (loss > 0) b.tube(-2.1, 0.388, 1.12, 0.21 + 0.84 * clamp(loss / 15), 0.04, water);
}
function methods(b, n, k) {
  ground(b);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.94;
    b.box(x, 0.5, 0, 1.76, 0.29, 2.56, soil);
    for (const s of [-1, 1]) {
      b.box(x + s * 0.51, 0.68, 0, 0.67, 0.237, 2.38, earth);
      for (let j = -1; j <= 1; j++) sprout(b, x + s * 0.51, 0.798, j * 0.76, 0.49);
    }
    if (i === 0) b.box(x, 0.672, 0, 0.32, 0.08, 2.51, water);
    if (i === 1) {
      b.tube(x, 1.16, 0, 0.119, 1.11, steel);
      b.tube(x, 1.727, 0, 0.34, 0.151, teal);
      b.tube(x, 1.842, 0, 0.195, 0.08, gold);
      // Spray follows short arcs. Wind shifts both sides to the right.
      for (const s of [-1, 1])
        for (let j = 0; j < 10; j++) {
          const u = (j / 10 + (n === 1 ? k : 0)) % 1;
          const wind = n === 1 ? k * 0.62 * u * u : 0;
          drop(b, x + s * 0.9 * u + wind, 1.78 + 1.69 * u - 2.62 * u * u, s * 0.73 * u, 0.076);
        }
    }
    if (i === 2) {
      b.tube(x, 1.01, -1.09, 0.12, 0.74, pipe);
      horizontal(b, x, 1.35, 0, 0.098, 2.26, pipe, PI / 2);
      for (const j of [-1, 0, 1]) {
        b.tube(x, 1.289, j * 0.764, 0.128, 0.139, gold);
        drop(b, x, 1.13 - 0.386 * (((n === 0 ? k : 0) * 3 + j * 0.17 + 1) % 1), j * 0.764);
      }
    }
  }
}
function drippers(b, n, v, p) {
  const k = progress('dripLine', n, v, p);
  if (n < 2) return methods(b, n, k);
  deck(b);
  header(b, 0, 5.47, -0.9, 2.51);
  catches.forEach((m, i) => {
    const x = (i - 1.5) * 1.35;
    jug(
      b,
      x,
      0.29,
      1.01,
      (m * catchFraction(n, p)) / 350,
      n === 3 && v === i && k > 0.1 ? gold : teal,
    );
    spout(b, x, 0.29, 2.51, catchFraction(n, p) < 1, (p * 0.65 * m) / 150);
    if (n === 3 && k > 0 && i === lowOutlet)
      b.tube(x, 1.914, 0.29, 0.23 + 0.57 * k, 0.077, gold, 0.2);
  });
  const level = n === 2 ? k : mean(catches);
  b.box(0, 0.6 + (1.23 * level) / 350, 0.85, 5.34, 0.047, 0.044, gold);
}
function drainage(b, n, v, p) {
  deck(b);
  const k = progress('rootDrain', n, v, p);
  const progressTime = n === 0 ? k : 1;
  for (const s of [-1, 1]) {
    const x = s * 1.42,
      open = s === -1;
    b.box(x, 0.45, 0, 2.39, 0.13, 1.92, ink);
    for (const edge of [-1, 1]) {
      b.box(x + edge * 1.12, 0.57, 0, 0.117, 0.18, 1.92, steel);
      b.box(x, 0.57, edge * 0.89, 2.26, 0.18, 0.093, steel);
      b.box(x + 0.91 * edge, 1.26, 0, 0.135, 1.34, 1.49, teal);
    }
    b.box(x, 1.383, 0, 1.76, 0.932, 1.437, earth);
    b.box(x, 1.371, 0.738, 1.68, 0.87, 0.067, dark);
    b.box(x, 0.873, 0, 1.88, 0.106, 1.41, teal);
    b.tube(x, 0.792, 0.58, 0.288, 0.151, open ? pipe : red);
    if (!open) b.tube(x, 0.705, 0.58, 0.37, 0.067, red);
    for (let j = -1; j <= 1; j++) {
      const dx = x + j * 0.536;
      sprout(b, dx, 1.854, 0.07, 0.55);
      b.box(dx, 1.53, 0.796, 0.052, 0.571, 0.047, white, -1, j * 0.12);
      for (const r of [-1, 1]) {
        b.box(dx + r * 0.091, 1.51, 0.804, 0.047, 0.303, 0.047, straw, -1, r * 0.67);
        b.box(dx + r * 0.076, 1.244, 0.81, 0.037, 0.237, 0.039, straw, -1, r * 0.77);
      }
    }
    // Qualitative cross-section only. The guide reports no measured drainage volumes.
    const wet = open ? 0.64 - 0.52 * progressTime : 0.64 - (n === 3 ? 0.54 * k : 0);
    b.box(x, 0.952 + wet / 2, 0.857, 1.69, wet, 0.042, sky, -1, 0, 0, 0.47);
    if (open && progressTime > 0) {
      b.box(x, 0.53, 0.04, 1.98 * progressTime, 0.065, 1.56, water);
      if (progressTime < 1) drop(b, x, 0.678 - 0.096 * ((progressTime * 5) % 1), 0.58, 0.073);
    }
    if (n === 0 && k < 0.49)
      for (let j = -1; j <= 1; j++) drop(b, x + 0.48 * j, 2.24 - k * 0.83, -0.38);
    if (n === 1 && !open) b.box(x, 1.011, 0.91, 1.72, 0.047 + 0.11 * k, 0.046, sky);
    if (n === 2 && open)
      for (let j = -1; j <= 1; j++)
        b.tube(x + j * 0.45, 1.73 - 0.38 * k, 0.899, 0.105, 0.107, mint);
    if (n === 3 && !open && k > 0)
      for (let j = 0; j < 8; j++) {
        const dx = x - 0.723 + j * 0.207;
        b.box(
          dx,
          1.39 + 0.479 * k,
          0.853,
          0.06 + 0.097 * k,
          0.059 + 0.029 * k,
          0.071,
          white,
          -1,
          j * 0.53,
        );
        if (k < 0.98) b.tube(dx, 1.91 + k * 0.46, -0.26, 0.052, 0.107, sky);
      }
  }
}

const models = { tapFlow: tapRig, cropWater: crop, dripLine: drippers, rootDrain: drainage };
export function irrigationCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['tapFlow', 3, 20, -1.56, -1.275, 1],
    ['cropWater', 2, 32, 1.56, -1.275, 1],
    ['dripLine', 2, 265, -1.56, 1.275, 1],
    ['rootDrain', 1, 1, 1.56, 1.275, 1],
  ]);
}
const cupX = [151, 330, 509, 688];
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = progress(id, n, v, p);
  const four = q.choices?.length === 4;
  const board = readout(ctx, four ? {} : q, v, k);
  if (!board) return;
  const { box, text } = board;
  const bar = (ratio, target = 1) => {
    box(103, 139, 634, 34, '405e74');
    if (ratio > 0) box(103, 139, 634 * clamp(ratio), 34, ratio > target ? orange : mint);
    box(103 + 634 * target - 3, 131, 6, 51, gold, 2);
  };
  if (id === 'tapFlow') {
    if (n === 0) {
      tap.seconds.forEach((time, i) => {
        const x = 193 + i * 227;
        box(x - 103, 81, 206, 82, teal);
        text('ABC'[i] + '   ' + time + ' s', x, 123, 181);
      });
      text(t('Mean', 'මධ්‍යන්‍යය') + '   ' + k + ' s', 420, 211, 650, gold, 37);
    } else if (n === 1) {
      text('5 L   ÷   25 s', 420, 94, 608);
      bar(k);
      text(k === 1 ? '0.20 L/s' : t('Flow per second', 'තත්පරයක ප්‍රවාහය'), 420, 215, 644, sky, 36);
    } else if (n === 2) {
      text('0.20 L/s   ×   60 s', 420, 94, 630);
      bar(k / 30, (flowLps * 60) / 30);
      text(k + ' L/min', 420, 215, 610, gold, 37);
    } else {
      const litres = k * flowLps * 60;
      text(k + ' min   ×   12 L/min', 420, 94, 615);
      bar(litres / tap.tank);
      text(
        litres > tap.tank
          ? t('Overflow', 'පිටාරය') + '  ' + fmt(litres - tap.tank) + ' L'
          : fmt(litres) + ' / 300 L',
        420,
        215,
        641,
        litres > tap.tank ? orange : sky,
        35,
      );
    }
  } else if (id === 'cropWater') {
    const { rain, root, loss, total } = fieldState(n, k);
    const scale = 640 / Math.max(budget.crop, total + loss);
    text(['0.9 × 40 mm', '36 mm − 12 mm', '24 mm ÷ 0.75', '32 mm × 500 m²'][n], 420, 93, 665);
    box(100, 137, 640, 37, '425e71');
    if (n === 0) {
      if (k) box(100, 137, 640 * clamp(k / 60), 37, gold);
      text('ETc    ' + k + ' mm', 420, 218, 580, gold);
    } else {
      let x = 100;
      const parts = [
        [t('Rain', 'වැසි'), rain, sky],
        [t('To roots', 'මුල් වෙත'), root, mint],
        [t('Loss', 'හානි'), loss, orange],
      ];
      parts.forEach(([label, mm, c], i) => {
        if (mm > 0) box(x, 137, mm * scale, 37, c, 3);
        x += mm * scale;
        text(label + ' ' + fmt(mm) + ' mm', 188 + 232 * i, 219, 213, c, 28);
      });
      box(100 + budget.crop * scale - 3, 129, 6, 54, white, 3);
    }
  } else if (id === 'dripLine') {
    cupX.forEach((x, i) => {
      box(x - 83, 77, 166, 85, four && v === i && k > 0.1 ? mint : white, 12);
      text(
        four ? catches[i] + ' mL' : 'ABCD'[i] + ' ' + Math.round(catches[i] * catchFraction(n, p)),
        x,
        121,
        153,
        ink,
        31,
      );
    });
    if (!four) text(t('Mean', 'මධ්‍යන්‍යය') + '   ' + k + ' mL', 420, 213, 650, gold, 34);
  } else {
    const air = n === 2;
    text(
      air
        ? t('Air in the root zone', 'මුල් කලාපයේ වාතය')
        : t('After evaporation', 'වාෂ්පීකරණයෙන් පසු'),
      420,
      98,
      660,
      white,
      34,
    );
    const left =
      k === 0 ? t('Open', 'විවෘත') : air ? t('More air', 'වාතය වැඩියි') : t('Drainage', 'ජලවහනය');
    const right =
      k === 0
        ? t('Blocked', 'වසා ඇත')
        : air
          ? t('Less air', 'වාතය අඩුයි')
          : t('Salt remains', 'ලවණ ඉතිරි වේ');
    for (const i of [0, 1]) {
      box(82 + 344 * i, 151, 329, 78, i ? straw : mint, 14);
      text('AB'[i] + '   ' + (i ? right : left), 246 + 344 * i, 191, 308, ink, 31);
    }
  }
}
export function irrigationModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) {
    const xs = q.choices.length === 4 ? cupX : positions(q.choices.length);
    frame.pins = xs.map((x, i) => [x, 218, 'ABCD'[i]]);
  }
  return frame;
}
export function irrigationView(id, n, v, t, course, p = 1, asking = false) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  const k = progress(id, n, v, p);
  if (id === 'tapFlow') {
    if (n === 0) return strip([t('Each fill', 'එක් වරකට'), '5 L'], [t('Trials', 'වාර'), 3]);
    if (n === 1)
      return strip([t('Time', 'කාලය'), fmt(k * 5) + ' s'], [t('Water', 'ජලය'), fmt(k) + ' L']);
    if (n === 2) return strip([t('Time', 'කාලය'), '60 s'], [t('Volume', 'පරිමාව'), k + ' L']);
    return strip(
      [t('Flow', 'ප්‍රවාහය'), '12 L/min'],
      [t('Tank', 'ටැංකිය'), Math.min(tap.tank, k * 12) + ' L'],
    );
  }
  if (id === 'cropWater') {
    if (n === 0) return strip(['ET₀', '40 mm'], ['Kc', '0.9'], ['ETc', k + ' mm']);
    if (n === 1)
      return strip(['ETc', '36 mm'], [t('Rain', 'වැසි'), '12 mm'], [t('Net', 'ශුද්ධ'), k + ' mm']);
    return strip(
      [t('Area', 'බිම'), '500 m²'],
      [t('Efficiency', 'කාර්යක්ෂමතාව'), '75%'],
      [t('Supply', 'සැපයුම'), n === 2 ? k + ' mm' : k + ' L'],
    );
  }
  if (id === 'dripLine')
    return n < 2
      ? strip(...course.steps[n].choices.map((c, i) => ['ABC'[i], c]))
      : strip(
          [t('Time', 'කාලය'), fmt(10 * catchFraction(n, p)) + ' min'],
          [t('Mean', 'මධ්‍යන්‍යය'), (n === 2 ? k : mean(catches)) + ' mL'],
        );
  return strip(
    ['A', asking && n < 2 ? '?' : t('Open', 'විවෘත')],
    ['B', asking && n < 2 ? '?' : t('Blocked', 'වසා ඇත')],
    [
      n === 3 ? t('Later', 'පසුව') : t('Each', 'බඳුනකට'),
      n === 3 ? (k > 0 ? t('Salt', 'ලවණ') : '?') : '100 mL',
    ],
  );
}
