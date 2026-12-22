import { graphBench } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import { climateCourse, rainSeries, drying, gauge, depthMM, catchVolume } from './climate.js';
import {
  ground,
  sprout,
  ink,
  soil,
  earth,
  grass,
  leaf,
  pine,
  lime,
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

const courses = [climateCourse((a) => a), climateCourse((_, b) => b)];
const { PI, sin, cos } = Math;
const ease = (p) => p * p * (3 - 2 * p);
const active = (id, n, v, p) => (courses[0][id].steps[n].answer === v ? ease(p) : 0);
const xs = [-1.48, 1.48];
export function weather(n, v, p) {
  const week = n === 0 ? Math.round(1 + (v - 1) * p) : n === 2 ? 1 + Math.round(3 * p) : 1;
  return { week, rain: rainSeries.map((row) => row[week - 1]) };
}
function rain(b, n, v, p) {
  ground(b);
  const { week, rain } = weather(n, v, p);
  xs.forEach((x, i) => {
    const wet = rain[i] > 0;
    b.box(x, 0.435, 0, 2.67, 0.15, 2.58, earth);
    for (let j = -1; j <= 1; j++) {
      b.box(x + 0.74 * j, 0.54, -0.1, 0.62, 0.11, 2.14, wet ? '76402c' : 'b77744');
      for (let k = -1; k <= 1; k++)
        sprout(b, x + 0.74 * j, 0.59, 0.66 * k - 0.1, 0.51 - (i ? 0.05 * (week - 1) : 0));
    }
    // A collection trench at the foot of each plot.
    b.box(x, 0.525, 1.13, 2.63, 0.055, 0.27, soil);
    if (rain[i] === 80) {
      b.box(x, 0.57, 1.13, 2.63, 0.05, 0.23, water);
      for (const s of [-1, 1]) {
        b.box(x + s * 0.37, 0.55, -0.06, 0.11, 0.055, 2.17, water);
        b.box(x + s * 0.37, 0.588, -1 + 2 * p, 0.07, 0.024, 0.23, sky);
      }
      for (let j = 0; j < 4; j++)
        b.box(x - 1.18 + 0.6 * j + 0.34 * p, 0.6, 1.13, 0.21, 0.02, 0.04, sky);
    }
    if (wet) {
      for (const j of [-1, 0, 1]) {
        const h = j ? 0.31 : 0.52;
        b.tube(
          x + 0.49 * j,
          1.92 + h / 2,
          -0.3,
          0.82,
          h,
          rain[i] === 80 ? '98aec4' : 'f3fbfd',
          0.72,
        );
      }
      for (let k = 0; k < (rain[i] === 80 ? 32 : 12); k++) {
        const f = (k * 0.38197 + 2 * p) % 1;
        b.box(
          x + (((k * 7) % 17) - 8) * 0.115 - 0.09 * f,
          1.87 - 1.14 * f,
          (k % 5) * 0.36 - 0.8,
          0.035,
          0.17,
          0.04,
          '46caff',
          -1,
          -0.14,
        );
      }
    } else {
      b.tube(x, 1.8, -0.44, 0.7, 0.27, gold, 0.94);
      for (let k = 0; k < 8; k++) {
        const a = (k * PI) / 4 + 0.5 * p;
        b.box(x + 0.54 * cos(a), 1.8, -0.44 - 0.54 * sin(a), 0.22, 0.085, 0.075, gold, -1, 0, a);
      }
    }
  });
}
export function scaleReadings(n, v, p) {
  const time = n === 0 ? 0 : n === 1 ? v * p : drying.minutes;
  return {
    time,
    mass: drying.loss.map(
      (loss) => Math.round(10 * (drying.start - (loss * time) / drying.minutes)) / 10,
    ),
  };
}
function cloths(b, n, v, p) {
  const { time, mass } = scaleReadings(n, v, p);
  b.box(0, 0.12, 0, 6.1, 0.3, 2.9, ink);
  b.box(0, 0.31, 0, 6.15, 0.09, 2.95, 'abc7d0');
  xs.forEach((x, i) => {
    b.box(x, 0.5, 0.34, 2.39, 0.29, 1.86, teal);
    b.box(x, 0.66, 0.13, 2.24, 0.11, 1.42, white);
    b.box(x, 0.52, 1.29, 1.04, 0.21, 0.05, ink);
    for (let j = 0; j < Math.round(mass[i] / 5); j++)
      b.box(x - 0.419 + j * 0.093, 0.52, 1.32, 0.06, 0.114, 0.03, '72fcd3');
    // The drying front retreats towards the middle of each folded cloth.
    const width = 1.94 * (1 - (drying.start - mass[i]) / 12);
    for (let k = 0; k < 8; k++) {
      const z = -0.393 + k * 0.15,
        y = 0.782 + 0.032 * (k % 2);
      b.box(x, y, z, 1.96, 0.115, 0.156, 'b1e6f0');
      b.box(x, y + 0.018, z, width, 0.124, 0.156, '237eca');
    }
    b.box(x - 0.93, 0.85, 0.13, 0.044, 0.029, 1.2, gold);
    b.box(x + 0.93, 0.85, 0.13, 0.044, 0.029, 1.2, gold);
  });
  const x = xs[0],
    z = -0.91,
    y = 1.59;
  b.box(x, 0.41, z, 1.1, 0.08, 0.72, ink);
  b.tube(x, 0.98, z, 0.155, 1.1, steel);
  b.box(x, y, z, 0.54, 0.49, 0.54, ink);
  const spin =
    n === 0 ? active('windCloths', n, v, p) * 4 * PI : n === 1 ? time * 0.83 : p * PI * 4;
  for (let j = 0; j < 12; j++) {
    const a = (j * PI) / 6;
    b.box(x + 0.74 * cos(a), y + 0.74 * sin(a), z + 0.33, 0.075, 0.4, 0.18, teal, -1, a);
  }
  for (let j = 0; j < 4; j++) {
    const a = (j * PI) / 2 + spin;
    b.box(x + 0.37 * cos(a), y + 0.37 * sin(a), z + 0.33, 0.58, 0.231, 0.072, white, -1, a + 0.18);
  }
  b.box(x, y, z + 0.425, 0.32, 0.32, 0.16, gold, -1, spin);
  if (spin > 0)
    for (let j = 0; j < 6; j++) {
      const t = (spin / 6 + j * 0.667) % 1;
      b.box(
        x + ((j % 3) - 1) * 0.43,
        1.52 - 0.4 * t + (j % 2) * 0.18,
        -0.29 + t,
        0.04,
        0.042,
        0.36,
        '37e6ee',
      );
    }
}
const depth = depthMM(gauge.volume, gauge.area);
export function collectors(n, v, p) {
  const area =
    n < 2 ? gauge.area : n === 2 ? Math.round(gauge.area + (v - gauge.area) * p) : 2 * gauge.area;
  return [gauge.area, area].map((a) => ({
    area: a,
    volume: Math.round(10 * catchVolume(depth, a) * (n < 2 ? p : 1)) / 10,
  }));
}
function station(b, n, v, p) {
  ground(b);
  const meters = collectors(n, v, p);
  xs.forEach((x, i) => {
    const { volume, area } = meters[i];
    const d = 1.18 * Math.sqrt(area / 100);
    b.box(x, 0.408, 0.18, 2.03, 0.11, 2.21, 'c6d5cd');
    b.tube(x, 0.509, 0.18, 1.16, 0.12, ink);
    b.tube(x, 1.114, 0.18, 0.95, 1.11, 'b8e6f5', 1, 0.22);
    const h = (volume / 240) * 0.99;
    if (h > 0.002) {
      b.tube(x, 0.566 + h / 2, 0.18, 0.89, h, water);
      b.tube(x, 0.57 + h, 0.18, 0.9, 0.025, sky);
    }
    for (let j = 0; j < 10; j++)
      b.box(x, 0.575 + j * 0.104, 0.672, j % 2 ? 0.14 : 0.31, 0.026, 0.028, ink);
    b.tube(x, 1.68, 0.18, 0.99, 0.075, ink);
    b.tube(x, 1.846, 0.18, 0.54, 0.29, steel, d / 0.54);
    b.tube(x, 2.007, 0.18, d + 0.06, 0.066, i ? gold : teal);
    b.tube(x, 2.043, 0.18, d - 0.085, 0.014, ink);
    b.tube(x, 2.055, 0.18, d * 0.4, 0.02, '36677c');
  });
  // Wind cups and louvred weather screen.
  b.tube(0, 1.32, -0.75, 0.082, 1.96, ink);
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * PI) / 3 + p * PI * 3;
    b.box(0.272 * cos(a), 2.21, -0.75 - 0.272 * sin(a), 0.56, 0.048, 0.05, ink, -1, 0, a);
    b.tube(0.55 * cos(a), 2.21, -0.75 - 0.55 * sin(a), 0.237, 0.195, gold, 0.72);
  }
  b.tube(0, 2.33, -0.75, 0.17, 0.16, red);
  for (const x of [-0.28, 0.28]) b.box(x, 0.74, 0.72, 0.068, 0.78, 0.08, steel);
  b.box(0, 1.21, 0.72, 0.68, 0.6, 0.53, ink);
  for (let k = 0; k < 6; k++) b.box(0, 1 + 0.092 * k, 0.72, 0.78, 0.055, 0.61, white);
  b.box(0, 1.55, 0.72, 0.91, 0.104, 0.74, teal);
}

function terrain(b, n, v, p) {
  ground(b);
  const k = active('cropTerrain', n, v, p);
  const rice = n === 0 ? k : 1,
    gate = n === 1 ? k : n > 1 ? 1 : 0,
    pepper = n === 2 ? k : n === 3 ? 1 : 0;
  const x = xs[0];
  b.box(x, 0.438, 0, 2.69, 0.16, 2.6, earth);
  b.box(x, 0.55 - 0.087 * gate, 0, 2.48, 0.14, 2.38, '46bacc');
  for (const s of [-1, 1]) {
    b.box(x + 1.3 * s, 0.59, 0, 0.12, 0.3, 2.59, soil);
    b.box(x + 0.766 * s, 0.59, 1.21, 1.02, 0.3, 0.16, soil);
    b.box(x + 0.265 * s, 0.71, 1.21, 0.07, 0.62, 0.17, ink);
  }
  b.box(x, 0.59 + gate * 0.25, 1.215, 0.48, 0.32, 0.108, gold);
  b.box(x, 0.59, -1.21, 2.68, 0.3, 0.16, soil);
  if (gate > 0.05) b.box(x, 0.471, 1.264, 0.4, 0.05, 0.375, sky);
  if (rice > 0.01)
    for (let i = -2; i <= 2; i++)
      for (let j = -1; j <= 1; j++) {
        for (const s of [-1, 1])
          b.box(
            x + i * 0.48 + s * 0.077 * rice,
            0.56 + 0.282 * rice,
            0.66 * j,
            0.073,
            0.637 * rice,
            0.077,
            s > 0 ? leaf : lime,
            -1,
            -0.27 * s,
          );
      }
  for (let j = 0; j < 3; j++) {
    const y = 0.5 + j * 0.28,
      z = 0.88 - 0.88 * j;
    b.box(1.5, (y + 0.36) / 2, z, 2.69, y - 0.36, 0.877, earth);
    b.box(1.5, y, z, 2.68, 0.09, 0.845, soil);
    if (n === 3 && k > 0) b.box(1.5, y + 0.058, z, 2.61 * k, 0.045, 0.784, grass);
    for (let i = -1; i <= 1; i++) {
      const xx = 1.5 + i * 0.91;
      if (pepper > 0.01) {
        const h = 0.94 * pepper;
        b.tube(xx, y + 0.05 + h * 0.5, z, 0.073, h, '743622');
        for (let l = 0; l < 4; l++) {
          const side = l % 2 ? 1 : -1;
          b.box(
            xx + 0.113 * side,
            y + 0.04 + h * (0.22 + 0.2 * l),
            z,
            0.34 * pepper,
            0.097,
            0.223,
            side > 0 ? leaf : pine,
            -1,
            side * 0.38,
          );
        }
        b.tube(xx + 0.19, y + 0.48 * h, z + 0.09, 0.089, 0.233 * pepper, gold, 0.58);
      }
    }
  }
  b.box(0.06, 0.385, 0, 0.128, 0.054, 2.85, water);
  for (let j = 0; j < 4; j++)
    b.box(0.06, 0.423, -1.3 + 0.66 * j + 0.57 * p, 0.086, 0.014, 0.206, sky);
}
const models = {
  monsoonPlots: rain,
  windCloths: cloths,
  schoolGauge: station,
  cropTerrain: terrain,
};
export function climateCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['monsoonPlots', 0, 1, -1.56, -1.275, 0.96],
    ['windCloths', 1, 20, 1.56, -1.275, 0.76],
    ['schoolGauge', 2, 200, -1.56, 1.275, 1],
    ['cropTerrain', 3, 2, 1.56, 1.275, 1],
  ]);
}
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n];
  const board = readout(ctx, q, v, active(id, n, v, p));
  if (!board) return;
  const { box, text } = board;
  if (id === 'monsoonPlots') {
    const { week } = weather(n, v, p);
    text(t('Week', 'සතිය'), 135, 96, 130, white, 26);
    for (let j = 0; j < 4; j++) {
      const x = 274 + 142 * j;
      if (n === 0 && week === j + 1) box(x - 68, 68, 136, 183, '335d72');
      text(j + 1, x, 96, 115, n === 0 && week === j + 1 ? gold : white, 28);
    }
    rainSeries.forEach((row, i) => {
      const y = 154 + i * 64,
        c = i ? gold : sky;
      text('AB'[i], 135, y, 100, c);
      row.forEach((mm, j) => {
        const x = 274 + 142 * j;
        if (mm) box(x - 59, y + 21, (118 * mm) / 80, 6, c, 3);
        text(mm + ' mm', x, y, 118, mm ? white : steel, 27);
      });
    });
    return;
  }
  function pair(i, title, value, ratio) {
    const x = 241 + i * 358,
      c = i ? gold : sky;
    text(title, x, 103, 319, c, 28);
    text(value, x, 163, 317, white, 36);
    box(x - 151, 213, 302, 15, '34576d');
    if (ratio > 0) box(x - 151, 213, 302 * ratio, 15, c);
  }
  if (id === 'windCloths') {
    const { mass } = scaleReadings(n, v, p);
    mass.forEach((m, i) =>
      pair(
        i,
        i ? t('B · Still air', 'B · නිශ්චල වාතය') : t('A · Fan', 'A · පංකාව'),
        drying.start + ' → ' + m + ' g',
        m / drying.start,
      ),
    );
  } else if (id === 'schoolGauge') {
    collectors(n, v, p).forEach(({ area, volume }, i) =>
      pair(i, 'AB'[i] + ' · ' + area + ' cm²', volume + ' cm³', volume / 240),
    );
  } else {
    pair(0, t('A · Lowland', 'A · පහත් බිම'), t('Slow drainage', 'සෙමින් ජලය බසී'), 0.22);
    pair(1, t('B · Slope', 'B · බෑවුම'), t('Fast drainage', 'වේගයෙන් ජලය බසී'), 0.9);
  }
}
export function climateModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'ABC'[i]]);
  return frame;
}
export function climateView(id, n, v, t, course, p = 1, asking = false) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  if (id === 'monsoonPlots') {
    const { week, rain } = weather(n, v, p);
    return strip(
      [t('Week', 'සතිය'), week + ' / 4'],
      ['A', rain[0] + ' mm'],
      ['B', rain[1] + ' mm'],
    );
  }
  if (id === 'windCloths') {
    const { time, mass } = scaleReadings(n, v, p);
    return strip(
      [t('Time', 'කාලය'), Math.round(time * 10) / 10 + ' min'],
      ['A', mass[0] + ' g'],
      ['B', mass[1] + ' g'],
    );
  }
  if (id === 'schoolGauge')
    return strip(
      ...collectors(n, v, p).map(({ area, volume }, i) => [
        'AB'[i] + ' · ' + area + ' cm²',
        volume + ' cm³',
      ]),
    );
  return strip(
    ['A', asking && n === 0 ? t('Flat', 'තැනිතලාව') : t('Lowland', 'පහත් බිම')],
    ['B', t('Slope', 'බෑවුම')],
    [t('Rain', 'වැසි'), t('Similar', 'සමානයි')],
  );
}
