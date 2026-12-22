import { bench } from '../bst/bench.js';
import { fiveBenchCampus } from './five-bench.js';
const navy = '183650',
  steel = '91a9ba',
  silver = 'c7d7df',
  teal = '008782',
  gold = 'ffad17',
  mint = '41ebca',
  white = 'f9fcff';
const { sin, cos, PI } = Math;
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const fmt = (x) => String(+x.toFixed(2)).replace('-', '−');
const pair = (x, y) => '(' + fmt(x) + ', ' + fmt(y) + ')';

// The graph, live readout and miniature all use the same coordinates.
export function routeState(n, v) {
  const y = n === 1 ? v : 9,
    scale = n === 3 ? v : 5,
    dx = 6,
    dy = y - 1;
  const direct = Math.hypot(dx, dy) * scale,
    grid = (dx + dy) * scale;
  return { y, scale, dx, dy, direct, grid, extra: grid - direct };
}
export function bridgeState(n, v, p = 1) {
  const second = n >= 3;
  const a = second ? [1, 4] : [-2, 3],
    b = second ? [n === 3 ? v : 9, 4 - ((n === 3 ? v : 9) - 1) / 4] : [6, 7];
  const target = second ? 5 : n === 0 ? v : 2,
    x = a[0] + (target - a[0]) * ease(p),
    ratio = (x - a[0]) / (b[0] - a[0]);
  const m = [x, a[1] + ratio * (b[1] - a[1])];
  const length = Math.hypot(b[0] - a[0], b[1] - a[1]);
  return { a, b, m, ratio, am: length * ratio, mb: length * (1 - ratio) };
}
export function sensorState(n, v, p = 1) {
  const c = n === 1 ? v : 3,
    x = (n === 2 || n === 3 ? v : n === 0 ? 5 : 3) * ease(p);
  return { x, c, y: 2 * x + c, second: 15 - x };
}
export function plotState(n, v) {
  const width = n === 3 ? 5 : v,
    length = 10 - width;
  return { width, length, area: width * length, limit: n === 4 ? 4 : 10 };
}
function platform(b, d, c) {
  b.box(0, 0.04, 0, 6.16, 0.28, d, navy);
  b.box(0, 0.18, 0, 6.21, 0.07, d + 0.045, silver);
  b.box(0, 0.25, 0, 6.05, 0.11, d - 0.09, c);
  for (const s of [-1, 1]) {
    b.box(0, 0.05, s * (d / 2), 1.68, 0.065, 0.025, mint);
    for (const x of [-2.88, 2.88]) b.tube(x, 0.32, s * (d / 2 - 0.17), 0.12, 0.045, steel);
  }
}
function tree(b, x, z, h) {
  b.tube(x, 0.45, z, 0.108, 0.32, '90552e');
  for (let i = 0; i < 3; i++)
    b.tube(
      x,
      0.57 + i * h * 0.24,
      z,
      h * (0.7 - 0.12 * i),
      h * 0.47,
      ['17644f', '248554', '53ab53'][i],
      0.02,
    );
}
function pipeRoute(b, n, v, p) {
  platform(b, 3.46, '98c767');
  const { dy, dx, scale } = routeState(n, v);
  const k = 0.331,
    ax = (-dx * k) / 2,
    bx = -ax,
    az = 1.42,
    bz = az - dy * k;
  for (let i = -8; i <= 8; i++) b.box(i * k, 0.31, 0, 0.014, 0.01, 3.25, '75ab60');
  for (let i = 0; i <= 9; i++) b.box(0, 0.31, az - i * k, 5.86, 0.01, 0.014, '75ab60');
  for (const [x, z, h] of [
    [-2.36, -0.92, 0.75],
    [-1.85, -0.58, 0.56],
    [-2.63, 0.08, 0.6],
    [2.51, 1.08, 0.55],
    [2.2, 0.83, 0.77],
    [2.64, 0.38, 0.47],
  ])
    tree(b, x, z, h);
  for (const [x, z] of [
    [ax, az],
    [bx, bz],
  ]) {
    b.tube(x, 0.38, z, 0.59, 0.13, navy);
    b.tube(x, 0.66, z, 0.39, 0.48, silver);
    b.tube(x, 0.91, z, 0.48, 0.08, teal);
    b.tube(x, 1, z, 0.27, 0.11, mint);
  }
  const straight = Math.hypot(bx - ax, bz - az);
  const along = (x, z, u, w, color, t, height) => {
    const d = Math.hypot(u - x, w - z),
      angle = Math.atan2(u - x, w - z);
    b.box((x + u) / 2, height, (z + w) / 2, 0.144, 0.144, d, color, -1, 0, angle);
    for (let i = 1; i < d / 0.46; i++) {
      const fraction = (i * 0.46) / d;
      b.box(
        x + (u - x) * fraction,
        height,
        z + (w - z) * fraction,
        0.182,
        0.182,
        0.06,
        navy,
        -1,
        0,
        angle,
      );
    }
    if (t >= 0 && t <= 1) b.tube(x + (u - x) * t, height + 0.1, z + (w - z) * t, 0.21, 0.14, white);
  };
  const time = p * (dx + dy);
  along(ax, az, bx, az, gold, time / dx, 0.51);
  along(bx, az, bx, bz, gold, (time - dx) / dy, 0.51);
  b.tube(bx, 0.52, az, 0.255, 0.25, 'e87b11');
  along(ax, az, bx, bz, teal, Math.min(1, (time * k) / straight), 0.72);
  // Scale bars on the edge of the surveyed plot.
  for (let i = 0; i < scale; i++)
    b.box(-2.81 + i * 0.16, 0.332, 1.39, 0.145, 0.029, 0.118, i % 2 ? white : navy);
}
function bridgeCentre(b, n, v, p) {
  platform(b, 3.05, '249bc4');
  const { ratio, a, b: end } = bridgeState(n, v, p);
  const left = -2.34,
    right = left + (end[0] - a[0]) * 0.51;
  for (const side of [-1, 1]) {
    const x = side < 0 ? left : right;
    const coast = side < 0 ? -3 : 3;
    b.box((x + coast) / 2, 0.365, 0, Math.abs(coast - x) + 0.43, 0.12, 2.93, '88bd53');
    tree(b, x + side * 0.15, -0.96, 0.6);
    b.box(x, 0.61, 0, 0.45, 0.51, 1.38, steel);
    b.box(x, 0.839, 0, 0.53, 0.098, 1.45, silver);
  }
  for (let i = 0; i < 16; i++) {
    const x = left + 0.4 + (right - left - 0.8) * (((i * 7) % 16) / 16);
    b.box(
      x,
      0.32,
      (i % 2 ? 1 : -1) * (0.78 + 0.52 * ((p + i * 0.27) % 1)),
      0.22 + 0.11 * sin(i),
      0.015,
      0.043,
      '96effa',
    );
  }
  const length = right - left;
  b.box((left + right) / 2, 0.86, 0, length, 0.18, 1.18, navy);
  for (let i = 0; i < 20; i++)
    b.box(left + (length * (i + 0.5)) / 20, 0.988, 0, length * 0.047, 0.076, 1.12, 'efa45b');
  for (const s of [-1, 1]) {
    for (let i = 0; i <= 8; i++)
      b.box(left + (i * length) / 8, 1.16, s * 0.55, 0.06, 0.48, 0.06, white);
    b.box((left + right) / 2, 1.39, s * 0.55, length + 0.07, 0.082, 0.082, teal);
  }
  const pos = left + length * ratio;
  b.box(pos, 1.06, 0, 0.22, 0.062, 1.07, gold);
  b.tube(pos, 1.35, 0, 0.074, 0.57, navy);
  b.box(pos + 0.185, 1.55, 0, 0.39, 0.246, 0.065, gold);
}
function sensorLine(b, n, v, p) {
  platform(b, 2.78, '305575');
  const { x: reading, c } = sensorState(n, v, p);
  const a = PI * (0.76 - (1.52 * reading) / 5);
  b.tube(-1.83, 0.46, 0, 1.9, 0.28, navy);
  b.tube(-1.83, 0.66, 0, 1.6, 0.16, silver);
  b.tube(-1.83, 0.86, 0, 1.33, 0.29, teal);
  for (let i = 0; i <= 10; i++) {
    const u = PI * (0.76 - (1.52 * i) / 10);
    b.box(
      -1.83 + 0.99 * sin(u),
      0.335,
      0.99 * cos(u),
      0.059,
      0.046,
      0.21,
      i % 2 ? steel : white,
      -1,
      0,
      u,
    );
  }
  b.box(-1.83 + 0.4 * sin(a), 1.021, 0.4 * cos(a), 0.107, 0.04, 0.55, gold, -1, 0, a);
  b.tube(-1.83, 1.025, 0, 0.31, 0.053, navy);
  for (const s of [-1, 1]) {
    const y = s === -1 ? 2 * reading + c : 15 - reading;
    const active = s === -1 || n === 3;
    b.box(1.11, 0.44, s * 0.514, 3.42, 0.24, 0.78, navy);
    for (let i = 0; i < 15; i++)
      b.box(
        -0.39 + i * 0.215,
        0.62,
        s * 0.514,
        0.166,
        0.14,
        0.52,
        active && i < Math.round(y) ? (s < 0 ? mint : gold) : '415c70',
      );
    b.box(1.11, 0.645, s * 0.514, 3.43, 0.21, 0.785, silver, -1, 0, 0, 0.13);
  }
  for (let i = 0; i < 3; i++) {
    b.tube(-0.12 + 0.38 * i, 0.46, 1.065, 0.224, 0.3, silver);
    b.tube(-0.12 + 0.38 * i, 0.633, 1.065, 0.19, 0.079, i < 2 ? teal : gold);
  }
}
function fencePlot(b, n, v, p) {
  platform(b, 3.46, '7ab455');
  const { width } = plotState(n, v);
  const w = animatedWidth(width, p),
    l = 10 - w;
  const dx = 0.34 * w,
    dz = 0.34 * l;
  for (const x of [-2.64, 2.64])
    for (let j = 0; j < 3; j++) tree(b, x, j * 0.83 - 0.87, 0.45 + 0.11 * cos(j * 3));
  b.box(0, 0.34, 0, dx, 0.06, dz, 'b9d971');
  for (let i = 0; i < Math.floor(w); i++)
    b.box((i + 0.5) * 0.34 - dx / 2, 0.379, 0, 0.19, 0.018, dz, '9aca67');
  for (const s of [-1, 1]) {
    for (const y of [0.525, 0.736]) {
      b.box(0, y, (s * dz) / 2, dx, 0.09, 0.057, white);
      b.box((s * dx) / 2, y, 0, 0.057, 0.09, dz, white);
    }
    for (let j = 1; j < Math.ceil(w); j++)
      b.box(s * (dx / 2 - 0.34 * j), 0.576, (s * dz) / 2, 0.082, 0.52, 0.085, 'a86030');
    for (let j = 1; j < Math.ceil(l); j++)
      b.box((s * dx) / 2, 0.576, s * (dz / 2 - 0.34 * j), 0.085, 0.52, 0.082, 'a86030');
    b.box((s * dx) / 2, 0.576, (s * dz) / 2, 0.082, 0.52, 0.085, 'a86030');
    b.box((s * dx) / 2, 0.853, (s * dz) / 2, 0.133, 0.082, 0.134, gold);
    b.box((-s * dx) / 2, 0.576, (s * dz) / 2, 0.082, 0.52, 0.085, 'a86030');
    b.box((-s * dx) / 2, 0.853, (s * dz) / 2, 0.133, 0.082, 0.134, gold);
  }
}
const models = { pipeRoute, bridgeCentre, sensorLine, fencePlot };
export function coordinatesCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['pipeRoute', 2, 2, -1.58, -1.4, 1],
    ['bridgeCentre', 0, 2, 1.58, -1.4, 1],
    ['sensorLine', 3, 4, -1.58, 1.4, 1],
    ['fencePlot', 2, 5, 1.58, 1.4, 1],
  ]);
}

// Draw in screen space so rotating the physical model never distorts the plotted coordinates.
const sea = '#4ef0cd',
  sun = '#ffca55',
  paper = '#f5fbff',
  blue = '#89bbff';
function chart(ctx, xMin, xMax, yMin, yMax, xStep, yStep, xLabel, yLabel, equal = false) {
  const sx = equal ? Math.min(383 / (xMax - xMin), 182 / (yMax - yMin)) : 383 / (xMax - xMin);
  const sy = equal ? sx : 182 / (yMax - yMin);
  const tx = (x) => 300 + (x - (xMin + xMax) / 2) * sx,
    ty = (y) => 132 - (y - (yMin + yMax) / 2) * sy;
  const label = (text, x, y, color = paper, size = 23, align = 'center') => {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.font = '600 ' + size + 'px system-ui, sans-serif';
    ctx.fillText(text, x, y);
  };
  const line = (x1, y1, x2, y2, color, width = 4, dashed = false) => {
    ctx.beginPath();
    ctx.moveTo(tx(x1), ty(y1));
    ctx.lineTo(tx(x2), ty(y2));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dashed ? [8, 7] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const dot = (x, y, color, r = 8) => {
    ctx.beginPath();
    ctx.arc(tx(x), ty(y), r, 0, 2 * PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#0b263c';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  ctx.beginPath();
  ctx.roundRect(47, 12, 746, 258, 24);
  ctx.fillStyle = '#102c43';
  ctx.fill();
  ctx.strokeStyle = '#315570';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#365975';
  ctx.fillRect(546, 36, 2, 209);
  for (let x = xMin; x <= xMax; x += xStep) {
    line(x, yMin, x, yMax, x === 0 ? '#9ab8c9' : '#31516b', x === 0 ? 2.5 : 1.5);
    if (sx * xStep >= 29 || x % 2 === 0) label(fmt(x), tx(x), ty(yMin) + 21, '#c3d8e7', 21);
  }
  for (let y = yMin; y <= yMax; y += yStep) {
    line(xMin, y, xMax, y, y === 0 ? '#9ab8c9' : '#31516b', y === 0 ? 2.5 : 1.5);
    if (sy * yStep >= 27 || y % 2 === 0)
      label(fmt(y), tx(xMin) - 11, ty(y), '#c3d8e7', 21, 'right');
  }
  label(xLabel, tx(xMax) + 22, ty(yMin), paper, 22);
  label(yLabel, tx(xMin) - 47, ty(yMax), paper, 22);
  function info(rows) {
    rows.forEach(([s, color], i) => label(s, 670, 71 + 68 * i, color, 26));
  }
  return { line, dot, info };
}
function graph(ctx, id, n, v, p) {
  const k = ease(p);
  if (id === 'pipeRoute') {
    const { y, dy, scale } = routeState(n, v);
    const { line, dot, info } = chart(ctx, -5, 7, 0, 10, 1, 1, 'x', 'y', true);
    const run = Math.min(6, (6 + dy) * p),
      rise = Math.max(0, (6 + dy) * p - 6);
    line(-2, 1, 4, 1, '#60798a', 3, true);
    line(4, 1, 4, y, '#60798a', 3, true);
    line(-2, 1, -2 + run, 1, sun, 5);
    line(4, 1, 4, 1 + rise, sun, 5);
    const f = Math.min(1, (p * (6 + dy)) / Math.hypot(6, dy));
    line(-2, 1, -2 + 6 * f, 1 + dy * f, sea, 5);
    dot(-2, 1, paper);
    dot(4, y, sea);
    info([
      ['A (−2, 1)', paper],
      ['B ' + pair(4, y), sea],
      ['1 □ = ' + scale + ' m', sun],
    ]);
  } else if (id === 'bridgeCentre') {
    const { a, b, m } = bridgeState(n, v, p);
    const { line, dot, info } = chart(ctx, -4, 12, 0, 8, 1, 1, 'x', 'y', true);
    const [x, y] = m;
    line(x, 0, x, y, '#d3b466', 2, true);
    line(0, y, x, y, '#d3b466', 2, true);
    line(...a, ...b, blue, 6);
    line(...a, x, y, sea, 6);
    dot(...a, sea);
    dot(...b, blue);
    dot(x, y, sun, 10);
    info([
      ['A ' + pair(...a), sea],
      ['M ' + pair(...m), sun],
      ['B ' + pair(...b), blue],
    ]);
  } else if (id === 'sensorLine') {
    const { x, c, y, second } = sensorState(n, v, p);
    if (n === 4) {
      // Equal scales make the perpendicular pair meet at a visible right angle.
      const { line, dot, info } = chart(ctx, 0, 6, 6, 12, 1, 1, 'x', 'y', true);
      line(1.5, 6, 4.5, 12, sea, 5);
      line(0, 10.5, 6 * k, 10.5 - 3 * k, sun, 5);
      dot(3, 9, paper);
      info([
        ['y = 2x + 3', sea],
        ['m₁ × m₂ = −1', sun],
        ['(3, 9)', paper],
      ]);
      return;
    }
    const { line, dot, info } = chart(ctx, 0, 5, 0, 15, 1, 3, 'x', 'y');
    if (n === 3) line(0, 15, 5, 10, sun, 5);
    line(0, c, 5 * k, c + 10 * k, sea, 5);
    if (n === 0) {
      line(1, 5, 5, 5, sun, 3, true);
      line(5, 5, 5, 13, sun, 3, true);
    }
    for (const i of [1, 3, 5]) dot(i, 2 * i + 3, paper, 8);
    const u = x;
    line(u, 0, u, 2 * u + c, blue, 3, true);
    dot(u, 2 * u + c, sea, 9);
    if (n === 3) dot(u, 15 - u, sun, 7);
    info([
      [n === 0 ? 'm = Δy / Δx' : 'y = 2x + ' + c, sea],
      [n === 3 ? 'y = 15 − x' : n === 0 ? 'Δx = 4' : 'x = ' + fmt(x), sun],
      [n === 0 ? 'Δy = 8' : n === 3 ? fmt(y) + '  /  ' + fmt(second) : 'y = ' + fmt(y), paper],
    ]);
  } else {
    const { width, limit } = plotState(n, v);
    const { line, dot, info } = chart(ctx, 0, 10, 0, 25, 1, 5, 'x', 'A');
    const area = (x) => x * (10 - x);
    for (let i = 0; i < 50; i++)
      line(i / 5, area(i / 5), (i + 1) / 5, area((i + 1) / 5), i / 5 < limit ? sea : '#778c9a', 5);
    line(limit === 4 ? 4 : 5, 0, limit === 4 ? 4 : 5, 25, limit === 4 ? '#ff9676' : blue, 3, true);
    const w = animatedWidth(width, p);
    line(w, 0, w, area(w), sun, 3, true);
    line(0, area(w), w, area(w), sun, 3, true);
    if (n === 1) dot(3, 21, paper);
    dot(w, area(w), sun, 10);
    info([
      ['A = x(10 − x)', sea],
      ['x = ' + fmt(w) + ' m', sun],
      [fmt(area(w)) + ' m²', paper],
    ]);
  }
}
function animatedWidth(width, p) {
  const start = width === 1 ? 2 : 1;
  return start + (width - start) * ease(p);
}
export function coordinatesModel(id, n, v, angle = 0, p = 1) {
  const yaw = angle - 0.16;
  const b = bench(0.66 + yaw, true);
  const k = Math.abs(sin(yaw)) < 0.3 ? 0.95 : 0.76;
  models[id](b, n, v, p);
  for (const part of b.parts) {
    // Reserve the upper part of the canvas for a stable graph.
    for (let i = 0; i < 6; i++) part[i] *= k;
    part[1] -= 0.84 + 0.18 * k;
  }
  return {
    parts: b.parts,
    pins: [],
    lettering(canvas) {
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      graph(ctx, id, n, v, p);
      ctx.restore();
    },
  };
}
export function coordinatesView(id, n, v, t, lesson, p = 1) {
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'pipeRoute') {
    const { dy, direct, grid, scale } = routeState(n, v);
    return n < 3
      ? show(['Δx', 6], ['Δy', dy], [t('Scale', 'පරිමාණය'), scale + ' m'])
      : show(
          [t('Grid', 'ජාලය'), fmt(grid) + ' m'],
          [t('Direct', 'සෘජු'), fmt(direct) + ' m'],
          [t('Scale', 'පරිමාණය'), scale + ' m'],
        );
  }
  if (id === 'bridgeCentre') {
    const { am, mb, m } = bridgeState(n, v, p);
    return show(['AM', fmt(am)], ['M', pair(...m)], ['MB', fmt(mb)]);
  }
  if (id === 'sensorLine') {
    const { x, y, c, second } = sensorState(n, v, p);
    return show(
      [t('Input', 'ආදානය'), fmt(x)],
      [t('Output', 'ප්‍රතිදානය'), fmt(y)],
      n === 3 ? [t('Sensor 2', 'සංවේදකය 2'), fmt(second)] : [t('Intercept', 'අන්තඃඛණ්ඩය'), c],
    );
  }
  const { width } = plotState(n, v),
    w = animatedWidth(width, p);
  return show(
    [t('Width', 'පළල'), fmt(w) + ' m'],
    [t('Length', 'දිග'), fmt(10 - w) + ' m'],
    [t('Area', 'වර්ගඵලය'), fmt(w * (10 - w)) + ' m²'],
  );
}
