import { bench } from '../bst/bench.js';
import { tray, glass, drawGlass } from './biomolecules-models.js';
import { badge, ball, ellipse } from './lab-art.js';
import { fiveBenchCampus } from './five-bench.js';

const navy = '193754',
  steel = '91a9ba',
  silver = 'c7d7df',
  teal = '008782',
  mint = '39dfc1',
  gold = 'ffaf1b',
  white = 'f7fcfe';
const { PI, cos, sin } = Math;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const fmt = (x) => String(+x.toFixed(2));
const stations = [-1.56, 1.56];
function tag(ctx, point, x, y, text, color = '#163b55') {
  const [u, w] = point(x, y, 0);
  badge(ctx, u, w, text, color);
}
function leaf(b, x, y, z, a, len, c) {
  // Build a tapered blade in the local plane of the stem, with a midrib and branching veins.
  const piece = (u, off, w, h, d, col, k = -1, tilt = 0, zOffset = 0) =>
    b.box(
      x - u * sin(a) + off * cos(a),
      y + u * cos(a) + off * sin(a),
      z + zOffset,
      w,
      h,
      d,
      col,
      k,
      a + tilt,
    );
  const profile = [0.04, 0.29, 0.46, 0.5, 0.45, 0.32, 0.16, 0.01];
  for (let i = 0; i < 7; i++)
    piece(
      (len * (i + 0.5)) / 7,
      0,
      profile[i],
      len / 7,
      profile[i] * 0.22,
      c,
      profile[i + 1] / profile[i],
    );
  piece(len * 0.44, 0, 0.024, len * 0.88, 0.02, 'cfeb88', -1, 0, 0.052);
  for (const side of [-1, 1])
    for (let i = 0; i < 3; i++) {
      const width = [0.19, 0.22, 0.15][i];
      piece(
        len * (0.32 + 0.15 * i),
        side * width * 0.39,
        0.013,
        width,
        0.014,
        '9dce5a',
        -1,
        -side * 0.91,
        0.05,
      );
    }
}
function plantGallery(b, n, v, p) {
  tray(b);
  const fibres = n === 2 || n === 3;
  const rise = ease(p),
    base = 0.57 + 0.28 * rise;
  for (const x of stations) {
    b.tube(x, 0.39, 0, 2.36, 0.16, navy);
    b.tube(x, (0.46 + base) / 2, 0, 2.15, base - 0.46, steel);
    b.tube(x, base, 0, 2.25, 0.09, x < 0 ? mint : gold);
    b.tube(x, base + 0.061, 0, 2.17, 0.045, 'f8efd6');
  }
  const [left, right] = stations;
  if (fibres) {
    for (let i = 0; i < 3; i++) {
      const x = left + (i - 1) * 0.47,
        z = i === 1 ? -0.32 : 0.17;
      const h = [0.66, 0.88, 0.58][i];
      for (let j = 0; j < 3; j++) {
        b.tube(x, base + 0.08 + (j + 0.5) * h, z, 0.45, h, '98bf3e', 0.91);
        b.tube(x, base + 0.08 + j * h, z, 0.49, 0.09, '748137');
        b.tube(x, base + 0.14 + j * h, z, 0.47, 0.038, 'd6d868');
      }
      b.tube(x, base + 0.09 + 3 * h, z, 0.38, 0.03, 'fff1b2');
    }
    b.tube(right, base + 0.84, 0, 0.13, 1.54, '895236');
    for (const s of [-1, 1])
      leaf(b, right, base + 0.62, 0, s * (0.75 + 0.35 * rise), 1.1, '709733');
    for (let i = 0; i < 4; i++) {
      const x = right + [0, -0.55, 0.55, 0][i],
        y = base + [2.16, 1.68, 1.68, 1.5][i],
        z = i === 3 ? 0.38 : 0;
      b.tube(x, y - 0.26, z, 0.58, 0.54, 'd1d9e4', 1.86);
      b.tube(x, y + 0.19, z, 1.08, 0.39, white, 0.47);
    }
    return (ctx, point) => {
      for (const [dx, dy, z] of [
        [0, 2.16, 0],
        [-0.55, 1.68, 0],
        [0.55, 1.68, 0],
        [0, 1.5, 0.38],
      ]) {
        const [x, y] = point(right + dx, base + dy, z);
        ball(ctx, x, y, 53, '#ffffff', '#fffdf7', '#ccd7de');
        for (let i = 0; i < 9; i++) {
          const a = (2 * PI * i) / 9;
          ellipse(ctx, x + cos(a) * 43, y + sin(a) * 43, 14, 14, '#ffffff47');
        }
      }
    };
  }
  b.tube(left, base + 1.22, 0, 0.105, 2.35, '608334');
  for (let i = 0; i < 5; i++) {
    const angle = (i % 2 ? -1 : 1) * (1.17 - i * 0.12) * (0.6 + 0.4 * rise);
    leaf(
      b,
      left,
      base + 0.55 + i * 0.37,
      0,
      angle,
      1.31 - i * 0.087,
      i < 2 ? '08674e' : i < 4 ? '1e9758' : '75bb41',
    );
  }
  leaf(b, left, base + 2.09, -0.02, -0.22, 0.84, 'a0d34b');
  // A cut orange with a layer of pith surrounding the radial segments.
  const y = base + 1.32;
  for (let j = 0; j < 6; j++) {
    const radius = (i) => Math.sqrt(1 - ((6 - i) / 6.35) ** 2);
    b.tube(
      right,
      y - 1.1 + j * 0.2,
      0,
      2.31 * radius(j),
      0.205,
      'ff790a',
      radius(j + 1) / radius(j),
    );
  }
  b.tube(right, y + 0.012, 0, 2.14, 0.03, 'fff5c7');
  b.tube(right, y + 0.033, 0, 1.96, 0.02, 'ffac19');
  for (let i = 0; i < 5; i++)
    b.box(right, y + 0.05, 0, 1.99, 0.016, 0.038, 'fff1af', -1, 0, (i * PI) / 5);
  b.tube(right, y + 0.06, 0, 0.36, 0.026, 'fff4c3');
  if (n === 1)
    for (let i = 0; i < 5; i++) {
      const a = 2.4 * i;
      b.tube(
        right + 0.83 * cos(a),
        y + 0.18 + rise * (0.56 + 0.13 * i),
        0.77 * sin(a),
        0.129,
        0.22,
        gold,
        0.15,
      );
    }
  return (ctx, point) => {
    for (let j = 0; j < 10; j++) {
      const a = (2 * PI * j) / 10;
      ctx.beginPath();
      const at = (r, angle) => point(right + r * cos(angle), y + 0.065, r * sin(angle));
      ctx.moveTo(...at(0.16, a + 0.13).slice(0, 2));
      for (let k = 0; k <= 9; k++) ctx.lineTo(...at(0.98, a + 0.03 + 0.063 * k).slice(0, 2));
      ctx.lineTo(...at(0.16, a + 0.48).slice(0, 2));
      ctx.fillStyle = j % 2 ? '#ff9d12' : '#ffb522';
      ctx.fill();
      for (let k = 0; k < 5; k++) {
        const [u, w] = at(0.42 + 0.1 * k, a + 0.2 + 0.12 * sin(j + k));
        ellipse(ctx, u, w, 3.7, 2, '#ffe681');
      }
    }
  };
}

export function yieldState(n, v) {
  const peel = n === 2 ? 40 : 60,
    extract = n === 2 ? 1.6 : v;
  return {
    peel,
    extract,
    percent: (100 * extract) / peel,
    target: n === 2 ? (peel * v) / 100 : 2.4,
  };
}
function teaYield(b, n, v, p) {
  tray(b);
  if (n < 2) {
    const fill = ease(p);
    for (const x of stations) {
      const color = x > 0 ? '9c3810' : 'ef9c2e';
      glass(b, x, 1.94, 2.61);
      b.tube(x, 0.56 + 0.725 * fill, 0, 1.85, 0.1 + 1.45 * fill, color);
      b.tube(x, 0.62 + 1.45 * fill, 0, 1.85, 0.025, x > 0 ? 'c66016' : 'ffbf41');
      b.tube(x, 2.57, 0, 0.23, 0.68, silver);
      b.tube(x, 2.62, 0, 2.08, 0.06, steel);
      b.tube(x, 3.14, 0, 0.31, 0.68, white, 6.2);
      b.tube(x, 3.48, 0, 1.94, 0.075, teal);
      b.tube(x, 3.53, 0, 1.69, 0.06, '69462d');
      for (let j = 0; j < 21; j++) {
        const a = 2.4 * j,
          r = 0.16 * Math.sqrt(j);
        b.box(
          x + r * cos(a),
          3.57 + 0.03 * sin(j),
          r * sin(a),
          0.24,
          0.061,
          0.09,
          j % 2 ? '39321c' : '8f662a',
          -1,
          0.19,
          a,
        );
      }
      const drop = 2.25 - ((p * 7) % 1) * (1.62 - 1.45 * fill);
      if (p < 1) b.tube(x, drop, 0, 0.129, 0.174, color, 0.38);
    }
    return (ctx, point) => {
      for (const x of stations) drawGlass(ctx, point, x, 1.94, 2.61);
    };
  }
  if (n === 4) {
    const k = ease(p);
    glass(b, 0, 2.59, 3.39);
    b.tube(0, 1.65, 0, 2.45, 2.28, '339fcd', 1, 0.25);
    for (let j = 0; j < 13; j++) {
      const a = j * 2.4,
        r = 0.27 * Math.sqrt(j),
        h = 0.09 + k * (1.35 + 0.44 * sin(j));
      const x = r * cos(a),
        z = r * sin(a);
      b.box(x, 0.51 + h / 2, z, 0.31, h, 0.32, j % 2 ? '50c4dd' : '62e1d1', -1, 0, a);
      b.box(x, 0.51 + h + 0.19 * k, z, 0.44, 0.01 + 0.37 * k, 0.44, 'aff8fb', 0.01, 0, a);
    }
    return (ctx, point) => {
      drawGlass(ctx, point, 0, 2.59, 3.39);
      tag(ctx, point, 0, 4.33, 'T ↓', '#11687b');
    };
  }
  const { peel, extract } = yieldState(n, v);
  for (const x of stations) {
    const mass = x < 0 ? peel : extract;
    const y = 1.27 + 0.89 * (1 - ease(p));
    b.box(x, 0.56, 0, 2.44, 0.51, 2.04, teal);
    b.box(x, 0.85, 0, 2.48, 0.13, 2.08, silver);
    b.box(x, 0.93, 0.78, 1.27, 0.05, 0.27, navy);
    b.tube(x, 0.97, -0.14, 1.87, 0.11, steel);
    b.tube(x, y, -0.14, 1.55, 0.46, white, 1.31);
    b.tube(x, y + 0.229, -0.14, 1.88, 0.012, 'cddce2');
    if (mass > 0) {
      const h = x < 0 ? peel / 68 : mass / 6;
      b.tube(x, y + 0.24 + h / 2, -0.14, 1.8, h, x < 0 ? 'de683c' : 'eca852', 0.24);
      for (let j = 0; j < 23; j++) {
        const a = j * 2.4,
          r = 0.176 * Math.sqrt(j);
        b.box(
          x + r * cos(a),
          y + 0.27 + h * (1 - r),
          -0.14 + r * sin(a),
          x < 0 ? 0.3 : 0.111,
          x < 0 ? 0.14 : 0.074,
          x < 0 ? 0.17 : 0.093,
          x < 0 ? (j % 2 ? 'ffac1b' : 'fb8738') : 'ce7832',
          -1,
          0.37,
          a,
        );
      }
    }
  }
  return (ctx, point) => {
    tag(ctx, point, stations[0], 4, peel + ' g');
    tag(ctx, point, stations[1], 4, fmt(extract) + ' g', '#006961');
  };
}

// Distances are relative to the baseline. A square-root curve illustrates capillary rise.
export function inkState(n, v, p = 1) {
  const front = (n === 1 ? v : 7.5) * Math.sqrt(p);
  return { front, blue: front * 0.4, pink: front * 0.8, pointer: n === 3 ? v : null };
}
function inkTrail(b, n, v, p) {
  tray(b);
  const { front, blue, pink, pointer } = inkState(n, v, p);
  const base = 1.03,
    scale = 0.385,
    top = base + front * scale;
  const x = n === 4 ? -0.85 : 0;
  b.box(0, 0.41, 0, 4.91, 0.21, 1.73, teal);
  b.box(0, 0.63, 0, 4.66, 0.23, 1.51, '46c4e8', -1, 0, 0, 0.38);
  for (const s of [-1, 1]) {
    b.box(s * 2.38, 2.42, 0, 0.12, 4, 0.21, steel);
    b.box(0, 0.71, s * 0.801, 4.87, 0.46, 0.06, 'a2c7ce', -1, 0, 0, 0.27);
  }
  b.box(0, 4.46, 0, 4.97, 0.15, 0.43, navy);
  b.box(0, 2.5, 0, 3.38, 3.8, 0.057, 'fffdf1');
  b.box(0, 4.32, 0.097, 0.81, 0.27, 0.16, teal);
  b.box(0, (0.6 + top) / 2, 0.044, 3.37, top - 0.6, 0.025, 'cbebef');
  b.box(0, base, 0.072, 3.38, 0.029, 0.02, navy);
  b.box(0, top, 0.09, 3.38, 0.026, 0.02, 'd56a1b');
  for (let i = 0; i <= 16; i++) {
    const w = i % 2 ? 0.13 : 0.22;
    b.box(-1.68 + w / 2, base + (i * scale) / 2, 0.096, w, 0.021, 0.016, navy);
  }
  const spot = (u, d, c) => b.box(u, base + d * scale, 0.124, 0.205, 0.405, 0.06, c, 1, PI / 2);
  spot(x, blue, '245edc');
  spot(x, pink, 'db2573');
  if (n === 4) spot(0.85, blue, '245edc');
  if (pointer !== null) {
    b.box(1, base + pointer * scale, 0.185, 1.95, 0.034, 0.021, teal);
    b.box(2, base + pointer * scale, 0.18, 0.31, 0.27, 0.21, teal);
  }
  return (ctx, point) => {
    const place = (u, d) => point(u, base + d * scale, 0.135);
    for (const [u, d, color] of [
      [x, blue, '#1745cd'],
      [x, pink, '#dc1871'],
      ...(n === 4 ? [[0.85, blue, '#1745cd']] : []),
    ]) {
      const [a, h] = place(u, d);
      const g = ctx.createRadialGradient(a, h, 1, a, h, 28);
      g.addColorStop(0, color);
      g.addColorStop(0.49, color + 'e6');
      g.addColorStop(1, color + '00');
      ellipse(ctx, a, h, 30, 21, g);
    }
    ctx.font = 'bold 21px system-ui';
    ctx.fillStyle = '#193754';
    ctx.textAlign = 'center';
    for (let i = 0; i <= 8; i += 2) {
      const [a, h] = place(-1.27, i);
      ctx.fillText(i, a, h - 4);
    }
    const [a, h] = place(1.59, front);
    badge(ctx, a, h - 20, fmt(front) + ' cm', '#9d4415');
  };
}
const models = { plantGallery, teaYield, inkTrail };
export function naturalCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['plantGallery', 0, 0, -1.56, -1.43, 1],
    ['teaYield', 0, 1, 1.56, -1.43, 1],
    ['inkTrail', 4, 2, 0, 1.36, 1],
  ]);
}

export function naturalModel(id, n, v, angle = 0, p = 1) {
  const turn = ((Math.round((angle * 4) / PI) % 8) + 8) % 8;
  // Keep the front of the paper and the lettering visible at all inspection angles.
  const yaw = [8, -8, -21, -34, -46, 46, 34, 21][turn];
  const b = bench(0.66 - (yaw * PI) / 180, true);
  const draw = models[id](b, n, v, p);
  const lift = 1.29;
  for (const part of b.parts) part[1] -= lift;
  const point = (x, y, z) => b.projectPoint(x, y - lift, z);
  const pair = id === 'plantGallery' || (id === 'teaYield' && n < 2);
  return {
    parts: b.parts,
    pins: pair ? stations.map((x, i) => [...point(x, 4.44, 0).slice(0, 2), i ? 'B' : 'A']) : [],
    lettering(canvas) {
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      draw(ctx, point);
      ctx.restore();
    },
  };
}

export function naturalView(id, n, v, t, lesson, p = 1) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows
      .map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>')
      .join(''),
  });
  if (id === 'plantGallery')
    return n === 2 || n === 3
      ? show(['A', t('Sugar cane', 'උක්')], ['B', t('Cotton', 'කපු')])
      : show(['A', t('Tea', 'තේ')], ['B', t('Orange', 'දොඩම්')]);
  if (id === 'teaYield') {
    if (n < 2)
      return show(['A', t('Room temperature', 'කාමර උෂ්ණත්වය')], ['B', t('Hot water', 'උණු ජලය')]);
    if (n === 4) return show([t('Temperature', 'උෂ්ණත්වය'), '↓'], [t('Crystals', 'ස්ඵටික'), '↑']);
    const { peel, extract, target, percent } = yieldState(n, v);
    return show(
      [t('Peel', 'පොතු'), peel + ' g'],
      [t('Extract', 'නිස්සාරකය'), fmt(extract) + ' g'],
      n === 2
        ? [t('Target mass', 'ඉලක්ක ස්කන්ධය'), fmt(target) + ' g']
        : [t('Yield', 'ඵලදාව'), fmt(percent) + '%'],
    );
  }
  const { blue, front, pointer } = inkState(n, v, p);
  return show(
    [t('Front', 'පෙරමුණ'), fmt(front) + ' cm'],
    [t('Blue', 'නිල්'), fmt(blue) + ' cm'],
    pointer !== null
      ? [t('Pointer', 'දර්ශකය'), fmt(pointer) + ' cm']
      : n === 4
        ? [t('Right', 'දකුණ'), t('Reference', 'සම්මතය')]
        : [t('Origin', 'ආරම්භය'), '0 cm'],
  );
}
