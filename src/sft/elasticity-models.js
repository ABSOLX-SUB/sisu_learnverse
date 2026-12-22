import { bench } from '../bst/bench.js';
import { tray } from './biomolecules-models.js';
import { badge, ellipse } from './lab-art.js';

const navy = '173453',
  steel = '91a9ba',
  chrome = 'c7d7df',
  blue = '3378d7',
  teal = '008d86',
  amber = 'ffb52d',
  orange = 'e76724',
  white = 'f7fcfe';
const { PI, cos, sin } = Math;
const smooth = (p) => p * p * (3 - 2 * p);
const fmt = (x, d = 2) => Number(x.toFixed(d));
// SI constitutive law. The public readings use mm, mm² and MPa throughout.
const Y = 2e11;
export function wireReading(force, length = 2, area = 1) {
  const stress = force / (area * 1e-6),
    strain = stress / Y;
  return {
    force,
    length,
    area,
    stress: stress / 1e6,
    strain,
    extension: 1000 * length * strain,
    stiffness: (Y * area * 1e-6) / length,
  };
}
export function tensionState(n, v, p = 1) {
  const target = n === 1 || n === 4 ? v : 100;
  return wireReading((n === 4 ? 100 : 0) * (1 - smooth(p)) + target * smooth(p));
}
export function pairState(n, v, p = 1) {
  const ratio = n === 1 ? v : n === 2 || n === 3 ? 1 : 2;
  const length = n === 3 ? v : n === 2 ? 1 : 2;
  const force = 100 * smooth(p);
  return { ratio, a: wireReading(force), b: wireReading(force, length, ratio ** 2) };
}
export function springState(n, v, p = 1) {
  const k = 200;
  const target = [2, v, 6, (k * v) / 100, v][n];
  const force = (n === 4 ? 6 : 0) * (1 - smooth(p)) + target * smooth(p);
  const x = force / k;
  return { force, x, energy: (force * x) / 2 };
}

// The local Y axis of a cylinder follows the segment, including its depth change.
function shaft(b, [x, y, z], [u, h, w], d, col, overlap = 0) {
  const dx = u - x,
    dy = h - y,
    dz = w - z;
  b.box(
    (x + u) / 2,
    (y + h) / 2,
    (z + w) / 2,
    d,
    Math.hypot(dx, dy, dz) + overlap,
    d,
    col,
    1,
    -Math.atan2(Math.hypot(dx, dz), dy),
    Math.atan2(-dz, dx),
  );
}
function line(ctx, [x, y], [a, b], color, width = 3, dashed = false) {
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(a, b);
  ctx.lineWidth = width;
  ctx.strokeStyle = color;
  ctx.setLineDash(dashed ? [8, 6] : []);
  ctx.stroke();
  ctx.setLineDash([]);
}
function dial(ctx, x, y, reading) {
  const r = 101;
  ellipse(ctx, x, y + 5, r + 6, r + 6, '#13314c');
  ellipse(ctx, x, y, r + 3, r + 3, '#9fbac9');
  ellipse(ctx, x, y, r - 3, r - 3, '#f8fcff');
  const at = (a, d) => [x + d * cos(a), y + d * sin(a)];
  const angle = (f) => PI * (0.85 + (1.3 * f) / 100);
  ctx.lineCap = 'round';
  ctx.beginPath();
  ctx.arc(x, y, 86, angle(0), angle(100));
  ctx.lineWidth = 9;
  ctx.strokeStyle = '#d5e3e9';
  ctx.stroke();
  if (reading > 0) {
    ctx.beginPath();
    ctx.arc(x, y, 86, angle(0), angle(reading));
    ctx.strokeStyle = '#009888';
    ctx.stroke();
  }
  for (let f = 0; f <= 100; f += 5)
    line(ctx, at(angle(f), 79), at(angle(f), f % 25 ? 73 : 65), '#173453', f % 25 ? 2 : 4);
  line(ctx, at(angle(reading), -13), at(angle(reading), 69), '#df541a', 6);
  ellipse(ctx, x, y, 11, 11, '#173453');
  ellipse(ctx, x, y, 5, 5, '#bbd1e0');
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#163454';
  ctx.font = 'bold 30px system-ui';
  ctx.fillText(fmt(reading, 1) + ' N', x, y + 46);
}

function tensileTest(b, n, v, p) {
  tray(b);
  const { force, extension } = tensionState(n, v, p);
  const fixed = -2.32,
    home = 0.68,
    move = home + extension * 1.13,
    h = 1.64;
  for (const z of [-0.68, 0.68]) {
    shaft(b, [-2.76, 0.66, z], [2.76, 0.66, z], 0.17, chrome);
    for (const s of [-1, 1]) b.box(s * 2.72, 0.52, z, 0.31, 0.44, 0.4, steel);
  }
  b.box(0, 0.355, 0, 5.4, 0.083, 0.56, navy);
  for (let i = 0; i < 27; i++) b.box(-2.55 + i * 0.194, 0.402, 0, 0.066, 0.02, 0.52, steel);
  for (const [x, color, sign] of [
    [fixed, blue, 1],
    [move, orange, -1],
  ]) {
    b.box(x, 0.84, 0, 0.69, 0.39, 1.91, navy);
    b.box(x, 1.23, 0, 0.53, 0.68, 1.14, steel);
    b.box(x, h, 0, 0.72, 0.9, 1.31, color);
    for (const z of [-0.67, 0.67]) {
      b.box(x, h, z, 0.54, 0.59, 0.055, navy);
      for (const d of [-1, 1])
        shaft(b, [x, h + d * 0.164, z], [x, h + d * 0.164, z * 1.08], 0.126, chrome);
    }
    for (const z of [-0.4, 0.4]) b.tube(x, 2.13, z, 0.18, 0.09, chrome);
    shaft(b, [x + 0.34 * sign, h, 0], [x + 0.56 * sign, h, 0], 0.61, navy);
    shaft(b, [x + 0.54 * sign, h, 0], [x + 0.69 * sign, h, 0], 0.39, chrome);
  }
  shaft(b, [fixed + 0.66, h, 0], [move - 0.66, h, 0], 0.088, amber);
  b.box(2.79, 1, 0, 0.41, 1.36, 1.43, navy);
  shaft(b, [move + 0.33, h, 0], [2.64, h, 0], 0.26, chrome);
  shaft(b, [2.46, h, 0], [3.09, h, 0], 0.77, teal);
  for (const x of [2.49, 3.07]) shaft(b, [x - 0.06, h, 0], [x + 0.06, h, 0], 0.85, steel);
  for (const z of [-1.13, 1.13]) {
    b.box(1.245, 0.39, z, 1.5, 0.15, 0.26, chrome);
    for (let i = 0; i <= 10; i++)
      b.box(home + i * 0.113, 0.474, z, 0.028, 0.025, i % 5 ? 0.128 : 0.25, navy);
    b.box(move, 0.59, z, 0.065, 0.28, 0.12, orange);
    b.box(move, 0.72, 0.92 * z, 0.075, 0.073, 0.36, orange);
  }
  return (ctx) => {
    dial(ctx, 274, 132, force);
    // The readout spans only the change in length, in 0.1 mm divisions.
    const left = 432,
      cursor = left + 224 * extension;
    badge(ctx, 544, 79, 'ΔL  ' + extension.toFixed(2) + ' mm', '#00695e');
    ctx.fillStyle = '#173453';
    line(ctx, [left, 153], [656, 153], '#91a9ba', 6);
    if (extension > 0) line(ctx, [left, 153], [cursor, 153], '#008d86', 6);
    for (let i = 0; i <= 10; i++) {
      const u = left + i * 22.4;
      line(ctx, [u, 157], [u, i % 5 ? 165 : 174], '#173453', 3);
      if (i % 5 === 0) ctx.fillText(i / 10, u, 197);
    }
    line(ctx, [cursor, 127], [cursor, 152], '#d54b14', 6);
    ellipse(ctx, cursor, 150, 9, 9, '#d54b14');
  };
}

function frame(b, half, color) {
  tray(b);
  for (const x of [-half, half]) {
    b.tube(x, 0.405, 0, 0.68, 0.21, navy);
    b.tube(x, 0.524, 0, 0.57, 0.08, color);
    b.tube(x, 2.23, 0, 0.196, 3.5, chrome);
    for (const y of [0.7, 3.78]) {
      b.tube(x, y, 0, 0.343, 0.282, steel);
      b.tube(x, y, 0, 0.362, 0.078, navy);
    }
    b.tube(x, 4.22, 0, 0.28, 0.16, navy);
    b.tube(x, 4.307, 0, 0.177, 0.035, chrome);
  }
  b.box(0, 4.02, 0, 2 * half + 0.48, 0.31, 0.53, color);
  for (const z of [-0.27, 0.27]) b.box(0, 4.02, z, 2 * half - 0.2, 0.07, 0.023, navy);
}
function socket(b, x, col) {
  b.box(x, 3.99, 0, 0.6, 0.42, 0.64, navy);
  b.tube(x, 3.72, 0, 0.39, 0.18, steel);
  b.tube(x, 3.62, 0, 0.31, 0.089, col);
}

function wirePair(b, n, v, p) {
  frame(b, 2.73, teal);
  const { a, b: other, ratio } = pairState(n, v, p);
  const pair = [
    [-1.33, a, 1, blue, 'A'],
    [1.33, other, ratio, orange, 'B'],
  ];
  const unloaded = (s) => 3.58 - 0.685 * s.length;
  for (const [x, s, d, col] of pair) {
    socket(b, x, col);
    const zero = unloaded(s),
      tip = zero - 0.79 * s.extension;
    b.tube(x, (3.6 + tip) / 2, 0, 0.082 * d, 3.6 - tip, col);
    b.tube(x, tip - 0.059, 0, 0.31, 0.16, navy);
    b.tube(x, tip - 0.205, 0, 0.91, 0.18, chrome);
    b.tube(x, tip - 0.416, 0, 0.98, 0.276, col);
    b.tube(x, tip - 0.596, 0, 0.91, 0.091, navy);
    for (const z of [-0.4, 0.4]) b.box(x, tip - 0.41, z, 0.33, 0.1, 0.179, white);
    b.tube(x, 0.33, 0, 1.35, 0.052, navy);
    b.tube(x, 0.365, 0, 1.13, 0.024, col);
  }
  return (ctx, point) => {
    for (const [x, s, , col, name] of pair) {
      const zero = unloaded(s),
        [u, y] = point(x, zero, 0),
        end = point(x, zero - 0.79 * s.extension, 0)[1];
      const ink = col === blue ? '#20509e' : '#ad4512';
      line(ctx, [u - 61, y], [u + 61, y], ink, 3, true);
      line(ctx, [u + 58, y], [u + 58, end], ink, 4);
      line(ctx, [u + 49, end], [u + 66, end], ink, 4);
      badge(ctx, u, point(x, 0.32, 0)[1] + 53, name + '  ' + s.extension.toFixed(2) + ' mm', ink);
    }
  };
}

function springWork(b, n, v, p) {
  frame(b, 2.26, blue);
  const { x, force } = springState(n, v, p);
  const axis = -0.49,
    zero = 2.38,
    tip = zero - 36 * x;
  socket(b, axis, amber);
  const coil = (u) => [
    axis + 0.407 * cos(10 * PI * u),
    3.51 + (tip - 3.51) * u,
    0.407 * sin(10 * PI * u),
  ];
  shaft(b, [axis, 3.57, 0], coil(0), 0.094, steel);
  for (let i = 0; i < 100; i++) shaft(b, coil(i / 100), coil((i + 1) / 100), 0.099, teal, 0.018);
  shaft(b, coil(1), [axis, tip, 0], 0.094, steel);
  b.tube(axis, tip - 0.03, 0, 0.246, 0.15, navy);
  b.box(axis + 0.65, tip, 0, 1.34, 0.06, 0.1, orange);
  b.tube(axis + 1.29, tip, 0, 0.14, 0.1, orange);
  b.tube(axis, tip - 0.288, 0, 0.074, 0.55, steel);
  b.tube(axis, tip - 0.56, 0, 1.09, 0.101, navy);
  for (let i = 0; i < force / 2; i++) {
    const height = Math.min(1, force / 2 - i) * 0.125;
    b.tube(axis, tip - 0.51 + i * 0.141 + height / 2, 0, 0.96, height, amber);
    b.tube(axis, tip - 0.518 + i * 0.141, 0, 0.9, 0.016, orange);
  }
  b.tube(axis, 0.346, 0, 1.39, 0.073, steel);
  b.tube(axis, 0.407, 0, 1.21, 0.057, navy);
  const ruler = 1.066;
  b.box(ruler, 2.1, 0, 0.35, 3.58, 0.1, chrome);
  for (let i = 0; i <= 12; i++) {
    const w = i % 4 ? 0.136 : 0.314;
    b.box(ruler - 0.168 + w / 2, zero - 0.09 * i, 0, w, 0.028, 0.125, navy);
  }
  return (ctx, point) => {
    const [u, y] = point(ruler, zero, 0);
    const right = Math.sign(u - 420);
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold 26px system-ui';
    ctx.fillStyle = '#18364f';
    for (let i = 0; i <= 3; i++)
      ctx.fillText(i, u + right * 37, point(ruler, zero - 0.36 * i, 0)[1]);
    ctx.fillText('cm', u + right * 37, y - 39);
    const [a, h] = point(axis, tip - 0.42, 0);
    badge(ctx, a - right * 113, h, fmt(force, 1) + ' N', '#173453');
  };
}

const models = { tensileTest, wirePair, springWork };
export const elasticityExhibits = [
  (b) => tensileTest(b, 0, 0, 1),
  (b) => wirePair(b, 0, 0, 1),
  (b) => springWork(b, 2, 0, 1),
];
export function elasticityModel(id, n, v, angle = 0, p = 1) {
  const turn = ((Math.round((angle * 4) / PI) % 8) + 8) % 8;
  const yaw = [9, -17, -33, -147, -171, -197, -213, -327][turn];
  const b = bench(0.66 - (yaw * PI) / 180, true);
  const draw = models[id](b, n, v, p);
  const lift = id === 'tensileTest' ? 1.38 : 1.26;
  for (const part of b.parts) part[1] -= lift;
  const point = (x, y, z) => b.projectPoint(x, y - lift, z);
  function lettering(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    draw(ctx, point);
    ctx.restore();
  }
  return { parts: b.parts, pins: [], lettering };
}

function chart({ force, x, energy }, hide) {
  const u = 32 + 6000 * x,
    h = 77 - 11 * force;
  const values = [
    'F = ' + fmt(force, 1) + ' N',
    'x = ' + (hide ? '?' : fmt(x, 4)) + ' m',
    'E = ' + fmt(energy, 4) + ' J',
  ];
  return (
    '<svg class="sfScale" viewBox="0 0 360 106" role="img" aria-label="' +
    values.join(', ') +
    '" fill="#173453" font-size="11">' +
    [0, 1, 2, 3]
      .map(
        (i) =>
          '<path d="M32 ' +
          (77 - i * 22) +
          ' H212 M' +
          (32 + 60 * i) +
          ' 11V77" stroke="#c6dae4" stroke-dasharray="3 3"/><text x="20" y="' +
          (81 - 22 * i) +
          '">' +
          2 * i +
          '</text><text x="' +
          (32 + 60 * i) +
          '" y="92" text-anchor="middle">' +
          fmt(i / 100) +
          '</text>',
      )
      .join('') +
    '<path d="M32 7V77H222" stroke="#173453" stroke-width="1.5" fill="none"/><text transform="translate(12,55) rotate(-90)">F / N</text><text x="233" y="92">x / m</text>' +
    '<path d="M32 77 L' +
    u +
    ' ' +
    h +
    ' V77Z" fill="#ffc657" fill-opacity=".68"/><path d="M32 77 L' +
    u +
    ' ' +
    h +
    '" stroke="#00877c" stroke-width="3"/>' +
    [0, 1, 2, 3]
      .filter((i) => 2 * i <= force)
      .map(
        (i) =>
          '<circle cx="' +
          (32 + 60 * i) +
          '" cy="' +
          (77 - 22 * i) +
          '" r="3.4" stroke="#00877c" fill="white" stroke-width="2"/>',
      )
      .join('') +
    '<circle cx="' +
    u +
    '" cy="' +
    h +
    '" r="4" fill="#173453"/><g font-size="14">' +
    values.map((s, i) => '<text x="244" y="' + (22 + i * 27) + '">' + s + '</text>').join('') +
    '</g></svg>'
  );
}
// While a question is open, the value it asks for shows as “?”.
export function elasticityView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'springWork') return { title, content: chart(springState(n, v, p), asking && n === 0) };
  if (id === 'wirePair') {
    const { b, ratio } = pairState(n, v, p);
    return show(
      [t('Diameter B/A', 'විෂ්කම්භ B/A'), fmt(ratio) + ' ×'],
      [t('Area B', 'වර්ගඵලය B'), fmt(b.area, 4) + ' mm²'],
      [t('Length B', 'දිග B'), fmt(b.length) + ' m'],
    );
  }
  const s = tensionState(n, v, p);
  return show(
    [t('Pull', 'බලය'), fmt(s.force, 1) + ' N'],
    [t('Stress', 'ප්‍රත්‍යාබලය'), fmt(s.stress, 1) + ' MPa'],
    [t('Strain', 'වික්‍රියාව'), asking && n === 3 ? '?' : fmt(s.strain, 6)],
  );
}
