import { bench } from '../bst/bench.js';
import { badge, ball, ellipse } from './lab-art.js';
import { tray, glass, drawGlass } from './biomolecules-models.js';
import { fiveBenchCampus } from './five-bench.js';
const navy = '193754',
  steel = '91a9ba',
  silver = 'c7d7df',
  teal = '008782',
  mint = '39dfc1',
  gold = 'ffaf1b',
  blue = '177acf',
  red = 'e34e33',
  white = 'f7fcfe';
const ink = '#143550',
  sea = '#006961',
  amber = '#984707';
const { PI, sin, cos } = Math;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const fmt = (x) => String(+x.toFixed(2));
function tag(ctx, point, x, y, value, color = ink) {
  const [u, w] = point(x, y, 0);
  badge(ctx, u, w, value, color);
}
export function lineState(n, v) {
  const time = n === 1 ? v : 30,
    rejects = n === 3 ? v : n === 4 ? 5 : 10;
  return { time, saved: (50 - time) * 2, rejects, good: 110 - rejects, rate: (110 - rejects) / 2 };
}
function toolBoard(b, n, v, p) {
  tray(b);
  const { time, saved, rejects, good } = lineState(n, v);
  if (n >= 3) {
    for (const s of [-1, 1]) {
      b.box(0, 1.02, s * 0.85, 5.93, 0.26, 0.14, teal);
      for (const x of [-2.55, 2.55]) b.box(x, 0.7, s * 0.82, 0.21, 0.79, 0.22, silver);
    }
    for (let i = 0; i < 16; i++)
      b.box((i - 7.5) * 0.36, 1, 0, 0.32, 1.63, 0.32, steel, 1, PI / 2, PI / 2);
    for (let i = 0; i < 22; i++) {
      const rejected = i >= good / 5,
        k = ease((p - 0.014 * i) * 1.44);
      const x = ((i % 11) - 5) * 0.51,
        z = i < 11 ? -0.35 : 0.35,
        y = 1.43 + (rejected ? 0.71 * k : 0);
      b.box(x, y, z, 0.46, 0.5, 0.59, rejected ? red : teal);
      b.box(x, y + 0.25, z, 0.13, 0.025, 0.59, rejected ? gold : mint);
      b.box(x, y, z + 0.3, 0.26, 0.13, 0.018, white);
    }
    const x = -2.88 + 5.76 * p;
    for (const side of [-1, 1]) b.box(x, 1.92, side * 0.95, 0.12, 1.96, 0.15, steel);
    b.box(x, 2.93, 0, 0.25, 0.24, 2.1, navy);
    b.box(x, 2.77, 0, 0.16, 0.09, 1.74, mint);
    b.box(x, 1.98, 0, 0.05, 1.45, 1.55, mint, -1, 0, 0, 0.25);
    return (ctx, point) => {
      tag(ctx, point, -1.4, 3.8, '✓ ' + good, sea);
      tag(ctx, point, 1.4, 3.8, '× ' + rejects, '#aa351b');
    };
  }
  b.box(0, 2, -0.48, 5.82, 3.35, 0.19, navy);
  for (const s of [-1, 1]) {
    b.box(0, 2 + s * 1.61, -0.36, 5.84, 0.1, 0.1, steel);
    b.box(s * 2.87, 2, -0.37, 0.1, 3.32, 0.12, steel);
    b.box(s * 2.83, 0.42, 0, 0.24, 0.2, 1.87, steel);
  }
  for (let i = 0; i < 10; i++) {
    const match = [0, 4, 7].includes(i),
      x = ((i % 5) - 2) * 1.09,
      y = i < 5 ? 2.78 : 1.26;
    const k = ease((p - i * 0.027) * 1.36),
      theta = (1 - k) * (0.72 * sin(5 * i + 2)),
      z = -0.12 + 0.94 * (1 - k);
    b.box(x, y, -0.36, 0.96, 1.39, 0.06, '2b506b');
    b.box(x, y - 0.6, -0.31, 0.53, 0.09, 0.04, match ? gold : steel);
    const piece = (u, w, h, d, c, off = 0, type = -1) =>
      b.box(
        x + off * cos(theta) - u * sin(theta) + (1 - k) * 0.26 * cos(3 * i),
        y + u * cos(theta) + off * sin(theta) + (1 - k) * 0.34 * sin(4 * i),
        z,
        w,
        h,
        d,
        c,
        type,
        theta,
      );
    piece(-0.22, 0.21, 0.55, 0.21, match ? gold : mint, 0, 1);
    piece(-0.024, 0.22, 0.09, 0.22, navy, 0, 1);
    piece(0.18, 0.092, 0.45, 0.09, silver, 0, 1);
    if (i % 3 === 0) {
      piece(0.41, 0.61, 0.19, 0.21, steel);
      piece(0.41, 0.12, 0.26, 0.24, silver, -0.27);
    } else if (i % 3 === 1) {
      piece(0.32, 0.39, 0.12, 0.15, steel);
      for (const side of [-1, 1]) piece(0.45, 0.1, 0.22, 0.15, silver, side * 0.145);
    } else piece(0.42, 0.17, 0.17, 0.15, silver, 0, 0.55);
  }
  return (ctx, point) => {
    tag(ctx, point, -1.38, 4.47, '50 s');
    tag(ctx, point, 1.38, 4.47, time + ' s', sea);
    const [x, y] = point(0, 0.52, 1.05);
    ctx.fillStyle = '#10293f';
    ctx.fillRect(x - 129, y - 8, 258, 16);
    ctx.fillStyle = '#41dac2';
    ctx.fillRect(x - 129, y - 8, 258 * (1 - saved / 100) * p, 16);
  };
}

const log = [39, 41, 44, 43];
export function processState(n, v, p = 1) {
  const index = n === 1 ? v : Math.min(4, 1 + Math.floor(4 * p)),
    upper = n === 3 ? v : 42,
    temp = log[index - 1];
  return { index, temp, upper, inBand: temp >= 38 && temp <= upper };
}
function processLog(b, n, v, p) {
  tray(b);
  const { index, temp, upper, inBand } = processState(n, v, p);
  const x = -1.25;
  glass(b, x, 2.29, 3.26);
  b.tube(x, 1.45, 0, 2.14, 1.9, teal, 1, 0.23);
  b.tube(x, 0.52, 0, 2.15, 0.06, teal);
  b.tube(x, 3.26, 0, 2.42, 0.15, steel);
  b.tube(x, 3.42, 0, 2.29, 0.22, silver, 0.52);
  b.tube(x, 3.84, 0, 0.76, 0.67, teal);
  b.tube(x, 4.2, 0, 0.82, 0.1, navy);
  for (let j = 0; j < 4; j++) b.tube(x, 3.64 + j * 0.13, 0, 0.8, 0.055, mint);
  b.tube(x, 1.94, 0, 0.12, 2.8, silver);
  for (const y of [0.97, 1.82]) {
    b.tube(x, y, 0, 0.31, 0.26, steel);
    for (const r of [0, PI / 2]) b.box(x, y, 0, 1.85, 0.19, 0.13, gold, -1, 0, 6 * PI * p + r);
  }
  for (let i = 0; i < 12; i++) {
    const a = 4 * PI * p + i * 2.4,
      r = 0.72 + 0.19 * sin(i);
    b.tube(
      x + r * cos(a),
      1.54 + 0.66 * sin(i + 6 * p),
      r * sin(a),
      0.117,
      0.115,
      i % 2 ? white : mint,
    );
  }
  for (let i = 0; i < 2; i++) {
    const y = 0.86 + i * 1.57;
    b.tube(x, y, 0, 2.41, 0.16, blue, 1, 0.48);
  }
  for (const side of [-1, 1]) b.tube(x + side * 1.14, 1.64, 0, 0.14, 1.68, blue);
  b.tube(x - 0.76, 3.67, 0, 0.22, 0.78, steel);
  b.box(x - 1.16, 4.02, 0, 0.22, 0.91, 0.22, steel, 1, -PI / 2);
  b.box(x + 1.49, 0.57, 0, 0.2, 0.8, 0.2, steel, 1, -PI / 2);
  b.tube(x + 0.64, 2.85, 0, 0.1, 1.65, navy);
  b.tube(x + 0.64, 3.73, 0, 0.28, 0.21, inBand ? mint : red);
  b.box(1.8, 0.47, 0, 1.99, 0.31, 1.19, navy);
  b.tube(1.8, 1.29, 0, 0.21, 1.58, steel);
  b.box(1.8, 2.54, 0, 2.22, 2.06, 0.27, navy);
  return (ctx, point) => {
    drawGlass(ctx, point, x, 2.29, 3.26);
    const [cx, cy] = point(1.8, 2.54, 0),
      left = cx - 104,
      y = (d) => cy + 50 - (d - 37) * 16;
    ctx.fillStyle = ink;
    ctx.beginPath();
    ctx.roundRect(cx - 129, cy - 112, 258, 224, 16);
    ctx.fill();
    ctx.fillStyle = '#145e60';
    ctx.fillRect(left, y(upper), 208, y(38) - y(upper));
    ctx.strokeStyle = '#73ead7';
    ctx.lineWidth = 2;
    for (const d of [38, upper]) {
      ctx.beginPath();
      ctx.moveTo(left, y(d));
      ctx.lineTo(left + 208, y(d));
      ctx.stroke();
    }
    ctx.strokeStyle = '#e3faff';
    ctx.lineWidth = 4;
    ctx.beginPath();
    log.forEach((d, i) => ctx.lineTo(left + 26 + 52 * i, y(d)));
    ctx.stroke();
    ctx.font = 'bold 24px system-ui';
    ctx.textAlign = 'center';
    log.forEach((d, i) => {
      const xx = left + 26 + 52 * i,
        yy = y(d);
      if (i === index - 1) ellipse(ctx, xx, yy, 13, 13, '#fff');
      ellipse(ctx, xx, yy, 8, 8, d > upper ? '#ff8366' : '#43e8c6');
      ctx.fillStyle = '#fff';
      ctx.fillText(String(d), xx, yy - 17);
      ctx.fillStyle = i === index - 1 ? '#ffd359' : '#a7bfcf';
      ctx.fillText(String(i + 1), xx, cy + 87);
    });
    tag(ctx, point, 1.8, 4.26, temp + ' °C', inBand ? sea : '#ac3819');
  };
}

export function blendState(v) {
  return { bio: v, diesel: 50 - v, percent: 2 * v };
}
function soapSamples(b, n, v, p) {
  tray(b);
  if (n === 1) {
    const r = 1.19;
    b.tube(0, 0.48, 0, 4.64, 0.31, teal);
    b.tube(0, 0.66, 0, 4.38, 0.08, 'a6edfc');
    b.tube(0, 1, 0, r * 2, 0.68, gold);
    b.tube(0, 1.41, 0, r * 2, 0.16, 'ffd478', 0.86);
    for (let i = 0; i < 14; i++) {
      const a = (2 * PI * i) / 14,
        k = ease(p),
        d = 2.47 - 0.61 * k;
      b.box((d - 0.49) * cos(a), 1.22, (d - 0.49) * sin(a), 1.02, 0.086, 0.086, navy, -1, 0, -a);
      b.tube(d * cos(a), 1.24, d * sin(a), 0.35, 0.29, blue);
      b.tube(d * cos(a), 1.4, d * sin(a), 0.25, 0.06, mint);
    }
    return (ctx, point, t) => {
      tag(ctx, point, 0, 3.99, t('Oil droplet', 'තෙල් බිඳුව'), amber);
      const [x, y] = point(0, 1.49, 0);
      ellipse(ctx, x, y, 79, 39, '#ffb51d');
      ellipse(ctx, x - 20, y - 10, 25, 9, '#ffed9b');
    };
  }
  if (n === 4) {
    for (const side of [-1, 1]) {
      const x = side * 1.5;
      b.tube(x, 0.54, 0, 2.18, 0.44, navy);
      b.tube(x, 0.79, 0, 2.04, 0.09, side < 0 ? mint : gold);
      if (side < 0) {
        for (let i = 0; i < 3; i++) {
          const y = 0.95 + 0.24 * i + 0.28 * (1 - ease(p));
          b.box(x, y, 0, 1.47, 0.22, 0.86, [teal, mint, white][i], -1, 0, (i - 1) * 0.21);
        }
      } else {
        b.box(x, 1.59, 0, 1.28, 1.5, 0.78, gold);
        b.box(x, 2.31, 0, 1.31, 0.22, 0.81, 'e48916');
        b.tube(x - 0.34, 2.57, 0, 0.4, 0.31, navy);
        for (const s of [-1, 1]) b.box(x, 1.59, 0.397 * s, 0.92, 0.57, 0.04, teal);
      }
      const drop = 3.05 + 0.22 * sin(2 * PI * p);
      b.tube(x, drop, 0, 0.32, 0.27, blue, 0.12);
      b.tube(x, drop - 0.17, 0, 0.19, 0.095, blue, 1.68);
    }
    return (ctx, point, t) => {
      tag(ctx, point, -1.5, 4, t('Soap', 'සබන්'), sea);
      tag(ctx, point, 1.5, 4, t('Biodiesel', 'ජෛව ඩීසල්'), amber);
    };
  }
  for (const x of [-1.52, 1.52]) {
    glass(b, x, 1.84, 3.46);
    const blend = n === 3,
      soft = x < 0,
      liquid = blend ? (soft ? v : 50 - v) * 0.052 * ease(p) : 1.14;
    if (liquid > 0)
      b.tube(
        x,
        0.51 + liquid / 2,
        0,
        1.71,
        liquid,
        blend ? (soft ? gold : 'c36624') : '209ed1',
        1,
        blend ? 0 : 0.37,
      );
    b.tube(x, 0.505, 0, 1.71, 0.04, blend ? navy : blue);
    if (!blend) {
      const foam = soft || n === 2;
      for (let i = 0; i < (foam ? 30 : 7); i++) {
        const a = i * 2.4,
          r = 0.65 * Math.sqrt(((i % 10) + 1) / 10);
        b.tube(
          x + r * cos(a),
          1.67 + ease(p) * (0.13 + 0.29 * Math.floor(i / 10)),
          r * sin(a),
          0.36,
          0.27,
          white,
          0.8,
        );
      }
      if (!foam)
        for (let i = 0; i < 16; i++)
          b.box(
            x + 0.55 * cos(i * 2.4),
            0.6 + (1 - p) * 0.91 + (i % 4) * 0.064,
            0.54 * sin(i * 2.4),
            0.28,
            0.1,
            0.18,
            'e6d6b6',
            -1,
            0,
            i,
          );
      b.tube(x, 3.52, 0, 1.9, 0.14, soft ? teal : 'd37926');
      b.tube(x, 3.62, 0, 1.76, 0.07, navy);
    }
  }
  return (ctx, point, t) => {
    for (const x of [-1.52, 1.52]) {
      const soft = x < 0;
      drawGlass(ctx, point, x, 1.84, 3.46);
      if (n === 3) {
        tag(ctx, point, x, 4.22, (soft ? v : 50 - v) + ' L', soft ? sea : amber);
        continue;
      }
      const [cx, cy] = point(x, 1.65, 0);
      ellipse(ctx, cx, cy, 83, 41, '#41c7ec66');
      for (let i = 0; i < (soft || n === 2 ? 52 : 10); i++) {
        const a = i * 2.4,
          r = 0.62 * Math.sqrt(((i % 13) + 1) / 13);
        const [u, w] = point(
          x + r * cos(a),
          1.68 + ease(p) * (0.17 + 0.257 * Math.floor(i / 13) + 0.07 * sin(i)),
          r * sin(a),
        );
        ball(ctx, u, w, (9 + (i % 7)) * (0.35 + 0.65 * ease(p)), '#fff', '#e4f7fc', '#96c7df');
      }
      if (n !== 0)
        tag(ctx, point, x, 4.4, soft ? t('Soft', 'මෘදු') : t('Hard', 'තද'), soft ? sea : amber);
    }
  };
}

export function sheetState(n, v) {
  const width = n === 4 ? v : 20,
    mass = n === 4 ? 8 : n === 3 ? v : 4,
    area = (width * 25) / 10000;
  return { width, mass, area, gsm: mass / area };
}
function paperMill(b, n, v, p) {
  tray(b);
  if (n === 0) {
    b.tube(0, 0.49, 0, 2.67, 0.38, steel);
    b.tube(0, 0.71, 0, 2.51, 0.11, navy);
    for (let i = 0; i < 12; i++) {
      const a = i * 2.4 + 1.8 * p,
        r = 1.39 * Math.sqrt(i / 12),
        h = 2.3 - 0.113 * i + 0.21 * cos(i);
      b.tube(
        r * cos(a),
        0.75 + h / 2,
        r * sin(a) * 0.67,
        0.91,
        h,
        ['528478', 'a1b886', '769969'][i % 3],
        0.74,
      );
      b.tube(r * cos(a), 0.75 + h + 0.19, r * sin(a) * 0.67, 0.674, 0.39, 'cedaac', 0.14);
    }
    return (ctx, point, t) => tag(ctx, point, 0, 4.11, t('Apatite', 'ඇපටයිට්'), sea);
  }
  if (n === 1) {
    const k = ease(p),
      x = -1.4 + 3.66 * k;
    b.tube(-2.36, 1.06, 0, 1.41, 1.51, steel);
    b.tube(-2.36, 1.83, 0, 1.46, 0.1, silver);
    b.tube(-2.36, 1.9, 0, 1.32, 0.05, teal);
    b.tube(-2.36, 1.11, 0, 1.43, 0.89, teal);
    b.box(0.72, 0.56, 0, 4.36, 0.48, 2.12, white);
    if (k > 0) b.box(-1.4 + 1.83 * k, 0.825, 0, 3.66 * k, 0.045, 1.74, teal);
    b.box(x, 1.18, 0, 0.7, 1.76, 0.7, teal, 1, PI / 2, PI / 2);
    b.box(x, 1.18, 0, 0.1, 2.18, 0.1, steel, 1, PI / 2, PI / 2);
    b.box(x, 1.9, -1.06, 0.1, 1.5, 0.1, steel);
    b.box(x, 2.63, -0.54, 0.1, 0.1, 1.14, steel);
    b.tube(x, 3.02, 0, 0.27, 0.88, gold);
    return (ctx, point, t) => tag(ctx, point, 0, 4.1, t('Paint film', 'තීන්ත පටලය'), sea);
  }
  const { width, mass } = sheetState(n, v);
  const w = width * 0.09,
    thickness = (0.047 * mass * 20) / width;
  for (const x of [-2.78, 2.78]) {
    b.tube(x, 2.1, 0, 0.18, 3.58, steel);
    b.tube(x, 0.5, 0, 0.44, 0.38, navy);
    b.tube(x, 3.87, 0, 0.33, 0.21, navy);
  }
  b.box(0, 3.64, 0, 5.8, 0.29, 0.56, teal);
  b.tube(0, 3.64, 0, 0.79, 0.61, navy);
  b.tube(0, 3.97, 0, 0.72, 0.09, gold);
  b.box(0, 0.54, 0, 5.16, 0.42, 2.44, navy);
  for (let i = -12; i <= 12; i++) b.box(0.2 * i, 0.78, 0, 0.036, 0.05, 2.3, steel);
  for (let i = -5; i <= 5; i++) b.box(0, 0.78, 0.21 * i, 4.93, 0.05, 0.034, steel);
  const k = ease(p / 0.32),
    down = ease((p - 0.32) / 0.31) - ease((p - 0.7) / 0.3),
    compressed = ease((p - 0.32) / 0.31);
  const top = 0.83 + thickness + 0.27 * (1 - compressed),
    y = 2.84 - (2.84 - top) * down;
  b.tube(0, (y + 3.78) / 2, 0, 0.37, 3.78 - y, steel);
  b.box(0, y + 0.15, 0, 4.87, 0.3, 2.4, teal);
  b.box(0, y + 0.025, 0, 4.91, 0.05, 2.42, silver);
  for (let i = -4; i <= 4; i++) b.box(i * 0.49, y + 0.16, 1.21, 0.17, 0.21, 0.022, gold, -1, -0.37);
  if (k > 0.001)
    b.box(0, (top + 0.83) / 2, 0, w * k, top - 0.83, 2.25, compressed > 0.9 ? 'fffae5' : 'dfd4b9');
  for (let i = 0; i < 40; i++) {
    const a = i * 2.4;
    b.box(
      cos(a) * w * 0.41 * (0.55 + 0.45 * k),
      top + 0.006 + (1 - k) * 0.29 * (1 + sin(i)),
      sin(a * 3.67) * 0.94,
      0.156,
      0.013,
      0.028,
      i % 2 ? 'c4b695' : 'fdf6ea',
      -1,
      0,
      a,
    );
  }
  return (ctx, point, t) =>
    tag(ctx, point, 0, 4.63, n === 2 ? t('Pulp', 'පල්පය') : width + ' × 25 cm');
}

const models = { toolBoard, processLog, soapSamples, paperMill };
export function industryCampus(angle) {
  // The miniature scene renders geometry only, so put the four readings on the monitor.
  const campusModels = {
    ...models,
    processLog(b, n, v, p) {
      processLog(b, n, v, p);
      log.forEach((temp, i) => {
        const height = (temp - 36) * 0.19;
        b.box(1.14 + 0.44 * i, 1.75 + height / 2, 0.15, 0.29, height, 0.05, temp > 42 ? red : mint);
      });
      b.box(1.8, 1.7, 0.15, 1.93, 0.045, 0.055, silver);
    },
  };
  return fiveBenchCampus(angle, campusModels, [
    ['toolBoard', 0, 0, -1.58, -1.41, 1],
    ['processLog', 1, 3, 1.58, -1.41, 1],
    ['soapSamples', 0, 0, -1.58, 1.41, 1],
    ['paperMill', 2, 0, 1.58, 1.41, 1],
  ]);
}
export function industryModel(id, n, v, angle = 0, p = 1) {
  const turn = ((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8;
  // Keep the tool faces in sight when inspecting the one-sided rack.
  const yaw =
    id === 'toolBoard' && n < 3
      ? [9, -9, -21, -34, -47, 47, 34, 21][turn]
      : [9, -17, -33, -147, -171, -197, -213, -327][turn];
  const b = bench(0.66 - (yaw * Math.PI) / 180, true);
  const draw = models[id](b, n, v, p);
  const lift = 1.23;
  for (const part of b.parts) part[1] -= lift;
  const point = (x, y, z) => b.projectPoint(x, y - lift, z);
  function lettering(canvas, t = (a) => a) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    draw(ctx, point, t);
    ctx.restore();
  }
  return {
    parts: b.parts,
    pins:
      id === 'soapSamples' && n === 0
        ? [-1.52, 1.52].map((x, i) => [...point(x, 4.34, 0).slice(0, 2), i ? 'B' : 'A'])
        : [],
    lettering,
  };
}
// While a question is open, the value it asks for shows as “?”.
export function industryView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'toolBoard') {
    const { time, saved, rate, good, rejects } = lineState(n, v);
    return n < 3
      ? show(
          [t('Before', 'පෙර'), '50 s'],
          [t('After', 'පසු'), time + ' s'],
          [t('Saved', 'ඉතිරිය'), saved + '%'],
        )
      : show(
          [t('Good', 'හොඳ'), good],
          [t('Rejected', 'අසමත්'), rejects],
          n === 4 ? [t('Duration', 'කාලය'), '2 h'] : [t('Per hour', 'පැයකට'), rate],
        );
  }
  if (id === 'processLog') {
    const { index, temp, upper } = processState(n, v, p);
    return show(
      [t('Reading', 'අංකය'), index + ' / 4'],
      [t('Sensor', 'සංවේදකය'), temp + ' °C'],
      [t('Range', 'පරාසය'), '38–' + upper + ' °C'],
    );
  }
  if (id === 'soapSamples') {
    if (n === 3) {
      const { bio, diesel, percent } = blendState(v);
      return show(
        [t('Biodiesel', 'ජෛව ඩීසල්'), bio + ' L'],
        [t('Share', 'ප්‍රතිශතය'), percent + '%'],
        [t('Diesel', 'ඩීසල්'), diesel + ' L'],
      );
    }
    if (n === 1)
      return show(
        [t('Tail', 'වලිගය'), t('Dark line', 'තද පැහැ ඉර')],
        [t('Head', 'හිස'), t('Blue circle', 'නිල් රවුම')],
      );
    if (n === 4)
      return show(
        [t('Soap', 'සබන්'), t('Hydrolysis', 'ජලවිච්ඡේදනය')],
        [t('Biodiesel', 'ජෛව ඩීසල්'), t('Ester exchange', 'එස්ටර හුවමාරුව')],
      );
    return show(
      ['A', t('Soft', 'මෘදු')],
      [t('Test', 'පරීක්ෂාව'), n === 2 ? t('Detergent', 'සේදුම් ද්‍රව්‍ය') : t('Soap', 'සබන්')],
      ['B', t('Hard', 'තද')],
    );
  }
  if (n === 0)
    return show(
      [t('Source', 'මූලාශ්‍රය'), t('Eppawala', 'එප්පාවල')],
      [t('Nutrient', 'පෝෂකය'), t('Phosphorus', 'පොස්පරස්')],
    );
  if (n === 1)
    return show(
      [t('Surface', 'මතුපිට'), t('Panel', 'පුවරුව')],
      [t('Coat', 'ආලේපය'), '1'],
      [t('Roller travel', 'ගමන් කළ දුර'), Math.round(ease(p) * 100) + '%'],
    );
  if (n === 2)
    return show(
      ['01', asking ? '?' : t('Spread', 'අතුරමු')],
      ['02', t('Press', 'තෙරපමු')],
      ['03', t('Dry', 'වියළමු')],
    );
  const { area, mass, gsm } = sheetState(n, v);
  return show(
    [t('Area', 'වර්ගඵලය'), area + ' m²'],
    [t('Mass', 'ස්කන්ධය'), mass + ' g'],
    [t('Grammage', 'ස්කන්ධය / ව.ඵ.'), fmt(gsm) + ' g/m²'],
  );
}
