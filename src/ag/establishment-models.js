import { graphBench, fmt } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import {
  ground,
  sprout,
  ink,
  soil,
  earth,
  gold,
  white,
  sky,
  water,
  teal,
  steel,
  red,
  positions,
  readout,
} from './field.js';
import {
  establishmentCourse,
  pass,
  plot,
  trial,
  areaPerHour,
  netArea,
  population,
  percentage,
} from './establishment.js';

const courses = [establishmentCourse((a) => a), establishmentCourse((_, b) => b)];
const { PI, sin, cos } = Math;
const mint = '7debc2',
  loam = '633c2b',
  straw = 'f5c56b',
  dark = '172635',
  rim = 'eaece5',
  orange = 'f47b28';
const clamp = (x) => Math.min(1, Math.max(0, x));
function progress(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial
    ? q.dial.start + q.dial.step * Math.round(((v - q.dial.start) * p) / q.dial.step)
    : v === q.answer
      ? p * p * (3 - 2 * p)
      : 0;
}
function benchTop(b) {
  b.box(0, 0.08, 0, 6.16, 0.24, 2.98, ink);
  b.box(0, 0.25, 0, 6.1, 0.13, 2.92, steel);
  b.box(0, 0.34, 0, 6.08, 0.07, 2.91, 'e1eeee');
}
function bed(b, n, v, p) {
  const k = progress('seedbed', n, v, p);
  if (n === 3) {
    ground(b);
    b.box(0, 0.46, 0, 5.82, 0.2, 2.7, soil);
    for (let j = -1; j <= 1; j++) {
      const z = j * 0.87;
      b.box(0, 0.6, z, 5.78, 0.1, 0.34, loam);
      for (let i = 0; i < 7; i++) {
        const x = i * 0.78 - 2.34;
        sprout(b, x, 0.65, z, 0.22 + 0.57 * clamp(k * 2 - i / 6));
        for (const s of [-1, 1])
          b.box(
            x + 0.14 * s,
            0.58,
            z + s * 0.31,
            0.58,
            0.041,
            0.084,
            (i + j) % 2 ? straw : gold,
            -1,
            0,
            s * 0.21,
          );
      }
    }
    return;
  }
  benchTop(b);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.98;
    const active = i === n ? k : 0;
    b.box(x, 0.46, 0, 1.85, 0.16, 2.47, active > 0.1 ? mint : ink);
    b.box(x, 0.75, 0, 1.62, 0.45, 2.19, soil);
    for (const s of [-1, 1]) {
      b.box(x + 0.83 * s, 0.78, 0, 0.07, 0.57, 2.25, teal);
      b.box(x, 0.89, s * 1.12, 1.73, 0.11, 0.08, teal);
    }
    if (i === 2) b.box(x, 1.045, 0, 1.59, 0.14, 2.17, earth);
    else {
      const cols = i ? 5 : 2,
        rows = i ? 6 : 3;
      for (let j = 0; j < rows; j++)
        for (let l = 0; l < cols; l++) {
          const dx = ((l - (cols - 1) / 2) * 1.48) / cols,
            dz = ((j - (rows - 1) / 2) * 2.04) / rows;
          const h = (i ? 0.16 : 0.43) + 0.045 * sin(j * 4 + l * 7);
          b.tube(
            x + dx,
            0.966 + h / 2,
            dz,
            i ? 0.317 : 0.66,
            h,
            (j + l) % 3 ? earth : 'a65b34',
            0.68,
          );
        }
    }
    if (n < 2) {
      const y = 1.98 - k * (i === 0 ? 0.93 : 0.77);
      b.tube(x, y, 0, 0.185, 0.18, gold, 0.61);
      b.tube(x, y + 0.1, 0, 0.067, 0.058, white, 0.21);
    } else {
      for (let j = 0; j < 5; j++) {
        const a = (j * 2 * PI) / 5;
        b.tube(
          x + 0.53 * cos(a),
          2.04 - k * (i === 2 ? 0.84 : 1.45),
          0.64 * sin(a),
          0.139,
          0.208,
          water,
          0.23,
        );
      }
      if (i === 2 && k > 0.1) b.tube(x, 1.135, 0, 1.43 * k, 0.056, sky);
    }
  }
}
function axle(b, x, y, z, d, w, color, angle = 0) {
  b.box(x, y, z, d, w, d, color, 1, PI / 2, angle);
}
function implement(b, i, x, z, y) {
  if (i === 0) {
    b.box(x, y + 0.65, z, 1.32, 0.13, 0.18, red);
    for (const s of [-1, 1]) {
      b.box(x + 0.31 * s, y + 0.38, z, 0.11, 0.55, 0.12, ink, -1, -0.26);
      for (let j = 0; j < 3; j++)
        b.box(
          x + 0.31 * s + 0.074 * j,
          y + 0.1 + 0.096 * j,
          z,
          0.19,
          0.11,
          0.54,
          j === 0 ? dark : steel,
          -1,
          0.23 + j * 0.27,
          -0.24,
        );
    }
  } else if (i === 1) {
    for (const s of [-1, 1]) {
      b.box(x, y + 0.41, z + 0.28 * s, 1.38, 0.091, 0.106, orange);
      b.box(x + 0.53 * s, y + 0.41, z, 0.093, 0.121, 0.74, orange);
      for (let j = -2; j <= 2; j++)
        b.box(x + 0.3 * j, y + 0.21, z + 0.28 * s, 0.049, 0.39, 0.066, ink, -1, 0.18);
    }
  } else {
    axle(b, x, y + 0.34, z, 0.16, 1.25, ink);
    for (let j = -2; j <= 2; j++) {
      const a = j * 0.72;
      b.box(x + j * 0.24, y + 0.34, z, 0.05, 0.59, 0.08, steel, -1, a, PI / 2);
      b.box(x + j * 0.24, y + 0.34, z, 0.056, 0.59, 0.08, dark, -1, a + PI / 2, PI / 2);
    }
    b.box(x, y + 0.73, z, 1.49, 0.18, 0.79, teal);
    for (const s of [-1, 1]) b.box(x + 0.7 * s, y + 0.5, z, 0.123, 0.52, 0.73, teal);
  }
  for (const s of [-1, 1]) b.box(x + s * 0.18, y + 0.83, z, 0.09, 0.74, 0.08, ink, -1, s * 0.56);
  b.box(x, y + 1.15, z, 0.25, 0.102, 0.1, gold);
}
function tractor(b, x, z) {
  const y = 0.57;
  b.box(x, y + 0.35, z, 1.36, 0.24, 0.61, ink);
  b.box(x + 0.38, y + 0.63, z, 0.81, 0.49, 0.65, red);
  b.box(x + 0.8, y + 0.64, z, 0.056, 0.32, 0.47, dark);
  for (let j = -1; j <= 1; j++) b.box(x + 0.834, y + 0.64, z + 0.14 * j, 0.026, 0.24, 0.036, steel);
  b.box(x - 0.28, y + 1.05, z, 0.68, 0.68, 0.67, '78c5d1');
  b.box(x - 0.28, y + 1.431, z, 0.87, 0.1, 0.89, red);
  b.tube(x + 0.49, y + 1.09, z - 0.18, 0.082, 0.55, dark);
  b.tube(x + 0.49, y + 1.38, z - 0.18, 0.119, 0.069, steel);
  for (const s of [-1, 1]) {
    for (const a of [-1, 1])
      b.box(x - 0.28 + a * 0.317, y + 1.05, z + s * 0.33, 0.067, 0.68, 0.055, ink);
    b.box(x - 0.37, y + 0.91, z + 0.46 * s, 0.87, 0.079, 0.33, red);
    b.box(x + 0.793, y + 0.805, z + s * 0.246, 0.066, 0.126, 0.136, white);
    for (const [dx, r] of [
      [-0.4, 0.42],
      [0.56, 0.28],
    ]) {
      axle(b, x + dx, y + r, z + 0.449 * s, 2 * r, 0.266, dark, PI / 2);
      axle(b, x + dx, y + r, z + 0.59 * s, r * 1.18, 0.047, rim, PI / 2);
      axle(b, x + dx, y + r, z + 0.62 * s, r * 0.69, 0.044, orange, PI / 2);
    }
  }
  b.box(x - 0.91, y + 0.3, z, 0.73, 0.1, 0.11, steel);
  b.box(x - 1.17, y + 0.2, z, 0.23, 0.24, 1.55, gold);
  for (let j = -3; j <= 3; j++)
    b.box(x - 1.22, y + 0.091, z + 0.215 * j, 0.11, 0.226, 0.048, ink, -1, 0.24);
}
function field(b, n, v, p) {
  const k = progress('fieldPass', n, v, p);
  ground(b);
  if (n < 2) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.94;
      b.box(x, 0.51, 0, 1.8, 0.31, 2.41, soil);
      for (let j = -2; j <= 2; j++) b.box(x + 0.32 * j, 0.68, 0, 0.26, 0.089, 2.24, earth);
      const travel = n === i ? k : 0;
      if (travel > 0) b.box(x, 0.74, 0.85 * travel - 0.85, 1.45, 0.05, travel * 1.7, loam);
      implement(b, i, x, 1.7 * travel - 0.85, 0.72);
    }
    return;
  }
  const f = clamp(n === 2 ? k / areaPerHour(pass) : k / 100);
  b.box(0, 0.445, 0, 5.84, 0.17, 2.31, earth);
  for (let j = -3; j <= 3; j++) {
    b.box(0, 0.552, j * 0.295, 5.81, 0.061, 0.23, 'c48a50');
    // The measured run ends at the last stake. Leave a headland beyond it for the tractor.
    if (f > 0) b.box(-2.76 + 1.8 * f, 0.6, j * 0.295, 3.6 * f, 0.05, 0.23, loam);
  }
  for (let j = 0; j < 5; j++) {
    b.box(-2.76 + 0.9 * j, 0.62, -1.21, 0.053, 0.53, 0.053, white);
    b.box(-2.76 + 0.9 * j, 0.92, -1.21, 0.092, 0.13, 0.1, gold);
  }
  tractor(b, -1.59 + 3.6 * f, 0);
}

function planting(b, n, v, p) {
  const k = progress('plantGrid', n, v, p);
  ground(b);
  b.box(0, 0.49, 0, 5.82, 0.26, 2.71, soil);
  for (const s of [-1, 1]) b.box(s * 2.74, 0.91, -1.23, 0.085, 0.65, 0.085, white);
  b.box(0, 1.17, -1.23, 5.51, 0.035, 0.029, gold);
  for (let i = 0; i < 10; i++) b.box(-2.52 + 0.56 * i, 0.66, 0.99, 0.533, 0.09, 0.41, straw);
  if (n === 0) {
    const ratio = clamp(k / netArea(plot));
    if (ratio) b.box(-2.8 + 2.8 * ratio, 0.652, -0.26, 5.6 * ratio, 0.062, 2.09, earth);
    for (let j = 0; j <= 5; j++) b.box(0, 0.696, -1.31 + j * 0.42, 5.6, 0.03, 0.02, white);
    for (let i = 0; i <= 10; i++) b.box(-2.8 + 0.56 * i, 0.697, -0.26, 0.022, 0.022, 2.1, white);
    return;
  }
  const perRow = n === 1 ? 6 : 10,
    rows = n === 1 ? 3 : 4;
  for (let j = 0; j < rows; j++) {
    const z = ((j - (rows - 1) / 2) * 2) / rows - 0.26;
    b.box(0, 0.673, z, 5.6, 0.113, 1.73 / rows, earth);
    for (let i = 0; i < perRow; i++) {
      const x = ((i - (perRow - 1) / 2) * 5.54) / perRow;
      const visible =
        n === 1 ? clamp(k * 2 - j * 0.42) : n === 2 ? clamp(k / 10 - j * perRow - i) : 1;
      if (visible > 0) sprout(b, x, 0.73, z, (n === 1 ? 0.77 : 0.51) * visible);
      else b.tube(x, 0.738, z, 0.124, 0.028, loam);
    }
  }
  if (n === 3) {
    b.box(0, 0.79, 1, 5.47, 0.17, 0.425, ink);
    const spare = k - population(plot);
    if (spare > 0)
      b.box(-2.66 + (2.66 * spare) / 100, 0.907, 1, (5.32 * spare) / 100, 0.079, 0.34, gold);
  }
}
function nursery(b, n, v, p) {
  const k = progress('trayTrial', n, v, p);
  ground(b);
  if (n === 0) {
    b.box(0, 0.59, 0, 5.8, 0.44, 2.58, earth);
    for (const s of [-1, 1]) {
      const x = s * 1.44,
        y = s === -1 ? 1.18 : 0.82;
      if (s === -1) b.box(x, 0.99, 0, 2.25, 0.37, 1.88, soil);
      else
        for (const edge of [-1, 1]) {
          b.box(x + 1.07 * edge, 0.972, 0, 0.17, 0.326, 2, soil);
          b.box(x, 0.972, 0.94 * edge, 2.04, 0.326, 0.17, soil);
        }
      b.box(x, y, 0, 1.94, 0.037, 1.72, loam);
      for (let i = -1; i <= 1; i++)
        for (let j = -1; j <= 1; j++) sprout(b, x + i * 0.56, y, j * 0.49, 0.6);
      for (let i = -2; i <= 2; i++)
        b.tube(x + 0.37 * i, 2.29 - 1.21 * k, 0.77, 0.099, 0.19, water, 0.19);
      if (k > 0.01)
        b.box(
          x,
          s === -1 ? 0.83 : 0.86 + 0.091 * k,
          s === -1 ? 1.111 : 0,
          1.91 * k,
          s === -1 ? 0.03 : 0.18 * k,
          s === -1 ? 0.32 : 1.66,
          sky,
        );
    }
    return;
  }
  [trial.tray, trial.bed].forEach((live, g) => {
    const x = g ? 1.45 : -1.45;
    b.box(x, 0.48, 0, 2.73, 0.24, 2.55, g ? earth : teal);
    b.box(x, 0.615, 0, 2.56, 0.07, 2.4, loam);
    const rate = n === 3 ? 1 : n === g + 1 ? k / 100 : n === 2 ? 1 : 0;
    for (let i = 0; i < trial.planted; i++) {
      const dx = x + ((i % 8) - 3.5) * 0.309,
        z = (Math.floor(i / 8) - 2) * 0.451;
      if ((i * 13) % trial.planted >= live) b.tube(dx, 0.7, z, 0.23, 0.093, gold);
      else sprout(b, dx, 0.653, z, 0.246 + rate * 0.25);
    }
  });
  if (n === 3) {
    // Show the difference separately from the empty positions.
    b.box(0, 0.68, 1.32, 5.4, 0.105, 0.08, ink);
    if (k) b.box(-2.7 + (2.7 * k) / 30, 0.68, 1.38, (5.4 * k) / 30, 0.093, 0.06, sky);
  }
}
const models = { seedbed: bed, fieldPass: field, plantGrid: planting, trayTrial: nursery };
export function establishmentCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['seedbed', 2, 2, -1.56, -1.275, 1],
    ['fieldPass', 3, 75, 1.56, -1.275, 1],
    ['plantGrid', 1, 2, -1.56, 1.275, 1],
    ['trayTrial', 0, 0, 1.56, 1.275, 1],
  ]);
}

function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = progress(id, n, v, p);
  const board = readout(ctx, q, v, k);
  if (!board) return;
  const { box, text } = board;
  if (id === 'seedbed') {
    text(t('Planting strips', 'සිටුවන තීරු'), 420, 98, 655);
    for (let j = 0; j < 3; j++) {
      box(97, 133 + j * 39, 646, 26, earth);
      for (let i = 0; i < 10; i++)
        box(113 + i * 64, 138 + j * 39, 15, 15, i < 10 * k ? mint : straw);
      if (j < 2) for (let i = 0; i < 12; i++) box(107 + i * 53, 162 + j * 39, 32, 6, gold);
    }
  } else if (id === 'fieldPass') {
    const area = areaPerHour(pass);
    const ratio = n === 2 ? k / area : k / 100;
    text(
      n === 2
        ? '1.5 m  ×  4,000 m'
        : t('Actual ÷ theoretical', 'සැබෑ ÷ න්‍යායික') + '    0.45 ÷ 0.60',
      420,
      96,
      650,
    );
    box(104, 142, 632, 35, '406073');
    if (ratio > 0) box(104, 142, 632 * clamp(ratio), 35, ratio > 1 ? orange : mint);
    const goal = n === 2 ? 1 : pass.actualHa / (area / 10000);
    box(104 + 632 * goal - 3, 133, 6, 52, gold, 3);
    text(
      n === 2
        ? k + ' m²   ·   ' + fmt(k / 10000) + ' ha'
        : k + '%   ·   ' + ((ratio * area) / 10000).toFixed(3) + ' ha/h',
      420,
      219,
      655,
      white,
      34,
    );
  } else if (id === 'plantGrid') {
    if (n === 0) {
      text(t('Plot', 'බිම') + '  10 × 6 m', 240, 98, 317);
      text(t('Path', 'පාර') + '  10 m²', 593, 98, 305, straw);
      box(120, 134, 600, 43, '456076');
      box(620, 134, 100, 43, straw);
      if (k) box(120, 134, 10 * k, 43, k > netArea(plot) ? orange : mint);
      text(t('Planting area', 'වගා වර්ගඵලය') + '   ' + k + ' m²', 420, 221, 625);
    } else if (n === 1) {
      for (let i = 0; i < 6; i++)
        for (let j = 0; j < 2; j++) box(136 + i * 61, 118 + j * 113, 21, 21, mint, 10);
      box(148, 94, 61, 5, gold);
      text('25 cm', 260, 93, 99, straw, 25);
      box(490, 129, 5, 112, gold);
      text('50 cm', 571, 183, 121, straw, 28);
      text(k === 1 ? '0.125 m²' : '? m²', 665, 101, 193, white, 33);
    } else {
      const reserve = n === 3;
      text(
        reserve ? t('Reserve', 'අමතර පැළ') : t('One dot = 10 plants', 'ලකුණක් = පැළ 10'),
        420,
        94,
        635,
      );
      if (reserve) {
        text('400 + ' + (k - 400) + ' = ' + k, 420, 160, 583, gold, 44);
        text('+' + fmt((k - 400) / 4) + '%', 420, 221, 345, mint);
      } else {
        for (let j = 0; j < Math.max(40, k / 10); j++)
          box(
            100 + 32 * (j % 10) + (j >= 40 ? 345 : 0),
            133 + 28 * Math.floor((j % 40) / 10),
            20,
            20,
            j < k / 10 ? (j < 40 ? mint : orange) : '476378',
            10,
          );
        text(k, 679, 184, 137, gold, 46);
      }
    }
  } else {
    const rates = [trial.tray, trial.bed].map((c) => percentage(c, trial.planted));
    if (n === 3) text('95% − 85%   ·   ' + k + ' ' + t('points', 'ඒකක'), 420, 98, 676, gold);
    else text(t('Established / planted', 'පිහිටූ පැළ / සිටුවූ පැළ'), 420, 98, 660);
    [trial.tray, trial.bed].forEach((count, i) => {
      const y = 157 + 61 * i;
      const rate = n === 3 ? rates[i] : n === i + 1 ? k : n === 2 ? rates[i] : null;
      text(i ? t('Bed', 'පාත්තිය') : t('Tray', 'තැටිය'), 144, y, 156, white, 28);
      text(count + ' / 40', 295, y, 135, white, 29);
      box(391, y - 14, 256, 28, '415f72');
      if (rate) box(391, y - 14, 2.56 * rate, 28, i ? straw : mint);
      text(rate === null ? '?' : rate + '%', 717, y, 115, white, 30);
    });
  }
}
export function establishmentModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'ABC'[i]]);
  return frame;
}
export function establishmentView(id, n, v, t, course, p = 1, asking = false) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  const k = progress(id, n, v, p);
  if (id === 'seedbed')
    return n === 3
      ? strip([t('Green', 'කොළ'), t('Plants', 'පැළ')], [t('Gold', 'රන්'), t('Residue', 'අවශේෂ')])
      : strip(
          ...[t('Large clods', 'ලොකු කැට'), t('Crumbs', 'කුඩා කැට'), t('Pressed', 'තද කළ පස')].map(
            (label, i) => ['ABC'[i], asking ? '?' : label],
          ),
        );
  if (id === 'fieldPass')
    return n < 2
      ? strip(...course.steps[n].choices.map((label, i) => ['ABC'[i], label]))
      : strip(
          [t('Width', 'පළල'), pass.widthM + ' m'],
          [t('Speed', 'වේගය'), pass.kmh + ' km/h'],
          [t('Estimate', 'අනුමානය'), n === 2 ? k + ' m²' : k + '%'],
        );
  if (id === 'plantGrid')
    return n === 0
      ? strip([t('Plot', 'බිම'), '60 m²'], [t('Path', 'පාර'), '10 m²'])
      : n === 3
        ? strip(
            [t('Places', 'ස්ථාන'), '400'],
            [t('Spare', 'අමතර'), k - 400],
            [t('Total', 'මුළු ගණන'), k],
          )
        : strip(
            [t('Rows', 'පේළි'), '50 cm'],
            [t('Plants', 'පැළ'), '25 cm'],
            [t('Area', 'වර්ගඵලය'), '50 m²'],
          );
  if (n === 0) return strip(['A', course.steps[0].choices[0]], ['B', course.steps[0].choices[1]]);
  return strip(
    [t('Tray', 'තැටිය'), '38 / 40'],
    [t('Bed', 'පාත්තිය'), '34 / 40'],
    [t('Gaps', 'හිස් තැන්'), '2  /  6'],
  );
}
