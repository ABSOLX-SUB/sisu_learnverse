import { bench } from '../bst/bench.js';
import { badge, ball, ellipse } from './lab-art.js';
import { tray, drawGlass } from './biomolecules-models.js';
import { fiveBenchCampus } from './five-bench.js';

const navy = '173453',
  steel = '91a9ba',
  silver = 'c7d7df',
  teal = '008d86',
  mint = '32dfbf',
  gold = 'ffb52d',
  blue = '137dd0',
  white = 'f7fcfe';
const ink = '#153953',
  sea = '#006b68',
  amber = '#984707',
  ocean = '#075a9a';
const smooth = (x) => x * x * (3 - 2 * x);
const num = (x) => String(+x.toFixed(3));
function label(ctx, point, x, y, value, color) {
  const [u, w] = point(x, y, 0);
  badge(ctx, u, w, value, color);
}
function vessel(b, x, d, top, fill, color) {
  b.tube(x, 0.37, 0, d + 0.17, 0.14, navy);
  b.tube(x, 0.46, 0, d + 0.09, 0.075, color);
  b.tube(x, (top + 0.47) / 2, 0, d, top - 0.47, silver, 1, 0.1);
  b.tube(x, top, 0, d + 0.04, 0.06, steel, 1, 0.29);
  b.tube(x, (fill + 0.5) / 2, 0, d - 0.08, fill - 0.5, color, 1, color === gold ? 0.045 : 0.24);
  b.tube(x, 0.518, 0, d - 0.08, 0.034, color);
}
function meniscus(ctx, point, x, d, h, oil = false) {
  const [u, w] = point(x, h, 0),
    bottom = point(x, 0.51, 0)[1],
    r = (d - 0.08) * 49;
  const g = ctx.createLinearGradient(u - r, w, u + r, w);
  g.addColorStop(0, oil ? '#df800da8' : '#027fba88');
  g.addColorStop(0.3, oil ? '#ffbc2782' : '#09bce83b');
  g.addColorStop(1, oil ? '#e8831499' : '#0786d475');
  ctx.beginPath();
  ctx.ellipse(u, w, r, r / 2, 0, 0, Math.PI);
  ctx.ellipse(u, bottom, r, r / 2, 0, Math.PI, 0, true);
  ctx.closePath();
  ctx.fillStyle = g;
  ctx.fill();
  ellipse(ctx, u, w, r, r / 2, oil ? '#ffc22963' : '#03d8fc38');
  ctx.strokeStyle = oil ? '#ef9205' : '#21a3cf';
  ctx.lineWidth = 2;
  ctx.stroke();
}
export function depthState(n, v, p = 1) {
  const h = (n === 1 || n === 3 ? v : 30) * smooth(p);
  return { h, water: h * 100, oil: h * 80 };
}
function depthProbes(b, n, v, p) {
  tray(b);
  const { h, water, oil } = depthState(n, v, p),
    tip = 3.03 - h * 0.055;
  for (const x of [-1.56, 1.56]) {
    const c = x < 0 ? blue : gold;
    vessel(b, x, 2.15, 3.34, 3.03, c);
    b.tube(x, (tip + 3.88) / 2, 0, 0.07, 3.88 - tip, navy);
    b.tube(x, tip + 0.18, 0, 0.38, 0.41, navy);
    b.tube(x, tip + 0.22, 0, 0.39, 0.21, c);
    b.tube(x, tip + 0.02, 0, 0.3, 0.1, silver);
    b.tube(x, 3.89, 0, 0.29, 0.18, steel);
    b.tube(x, 4, 0, 0.31, 0.08, c);
  }
  return (ctx, point) => {
    for (const x of [-1.56, 1.56]) {
      meniscus(ctx, point, x, 2.15, 3.03, x > 0);
      drawGlass(ctx, point, x, 2.15, 3.34);
      const [u, y] = point(x, 3.03, 0);
      for (let i = 0; i <= 8; i++) {
        const yy = y + i * 0.275 * 84.87;
        ctx.fillStyle = ink;
        ctx.fillRect(u - 68, yy, i % 2 ? 13 : 24, 3);
      }
      const [a, f] = point(x, tip, 0);
      ctx.strokeStyle = '#ffffffdb';
      ctx.lineWidth = 3;
      ctx.setLineDash([6, 5]);
      ctx.beginPath();
      ctx.moveTo(a, f);
      ctx.lineTo(a - 60, f);
      ctx.stroke();
      ctx.setLineDash([]);
      ball(ctx, a, f, 7, '#fff', '#f74b37', '#992520');
      label(ctx, point, x, 4.48, Math.round(x < 0 ? water : oil) + ' Pa', x < 0 ? ocean : amber);
    }
  };
}
export function liftState(n, v, p = 1) {
  const travel = (n === 1 ? v : n === 0 ? 3 : 5) * smooth(p),
    force = n === 3 ? v : 20;
  return {
    travel,
    rise: travel / 5,
    force,
    output: force * 5,
    volume: 2 * travel,
    work: (force * travel) / 100,
  };
}
function pipe(b, x, y, d, len, c, ratio = 1, opacity = 0) {
  b.box(x, y, 0, d, len, d, c, ratio, -Math.PI / 2, 0, opacity);
}
function hydraulicLift(b, n, v, p, asking) {
  tray(b);
  const { travel, rise, force, output } = liftState(n, v, p);
  pipe(b, -0.21, 0.72, 0.34, 3.3, steel);
  pipe(b, -0.21, 0.72, 0.36, 1.64, teal);
  for (let i = 0; i < 3; i++) pipe(b, -0.96 + (i + travel / 5) * 0.44, 0.72, 0.37, 0.1, mint);
  for (const x of [-1.86, 1.44]) {
    const a = x < 0,
      d = a ? 0.86 : 0.86 * Math.sqrt(5),
      c = a ? gold : teal,
      top = a ? 2.62 : 1.96,
      y = a ? 2.48 - 0.18 * travel : 1.39 + 0.18 * rise;
    vessel(b, x, d, top, y, blue);
    b.tube(x, top, 0, d + 0.08, 0.11, steel);
    b.tube(x, y, 0, d - 0.055, 0.23, navy);
    b.tube(x, y, 0, d - 0.04, 0.085, c);
    b.tube(x, y + 0.65, 0, a ? 0.31 : 0.66, 1.18, silver);
    b.tube(x, y + 1.2, 0, a ? 1.12 : 2.22, 0.16, navy);
    b.tube(x, y + 1.3, 0, a ? 1.09 : 2.18, 0.07, c);
    if (!a) {
      for (let i = 0; i < 5; i++) {
        const theta = (i * Math.PI * 2) / 5,
          xx = x + 0.61 * Math.cos(theta),
          z = 0.61 * Math.sin(theta);
        b.tube(xx, y + 1.52, z, 0.6, 0.38, steel);
        b.tube(xx, y + 1.58, z, 0.61, 0.085, teal);
        b.tube(xx, y + 1.73, z, 0.3, 0.06, navy);
      }
    }
  }
  return (ctx, point) => {
    for (const x of [-1.86, 1.44]) {
      const a = x < 0;
      drawGlass(ctx, point, x, a ? 0.86 : 0.86 * Math.sqrt(5), a ? 2.62 : 1.96);
      label(
        ctx,
        point,
        x,
        a ? 4.48 - 0.18 * travel : 4.16 + 0.18 * rise,
        (a ? 'A ↓ ' + force : 'B ↑ ' + (asking && n === 2 ? '?' : output)) + ' N',
        a ? amber : sea,
      );
    }
  };
}
export function buoyancyState(n, v, p = 1) {
  const boat = n >= 3,
    load = boat ? Math.round((n === 3 ? v : 3) * p) : 0;
  const immersion = boat ? 0 : (n === 1 ? v / 100 : 1) * smooth(Math.min(1, n === 2 ? p * 1.5 : p));
  const extra = n === 2 ? 0.52 * smooth(Math.max(0, p * 3 - 2)) : 0;
  const displaced = boat ? (1 + load) * 100 : 500 * immersion,
    up = displaced / 100;
  return { boat, load, immersion, extra, displaced, up, meter: boat ? 0 : 12 - up };
}
function buoyantLoad(b, n, v, p) {
  tray(b);
  const { boat, load, immersion, extra, up, meter } = buoyancyState(n, v, p);
  const surface = 2.21;
  b.box(0, 0.41, 0, 5.18, 0.21, 2.48, steel);
  b.box(0, 0.54, 0, 5, 0.06, 2.3, blue);
  b.box(0, 1.39, 0, 5, 1.64, 2.28, blue, -1, 0, 0, 0.38);
  // The glass renderer leaves end caps open. Put a broad side across the water.
  b.box(0, surface, 0, 0.014, 5, 2.28, blue, -1, Math.PI / 2, 0, 0.36);
  for (const s of [-1, 1]) {
    b.box(0, surface, s * 1.14, 5, 0.025, 0.025, '53e7f8');
    b.box(s * 2.5, surface, 0, 0.025, 0.025, 2.28, '53e7f8');
  }
  b.box(0, 1.56, 0, 5.13, 2.06, 2.43, silver, -1, 0, 0, 0.13);
  for (const s of [-1, 1]) {
    b.box(0, 2.59, s * 1.19, 5.2, 0.055, 0.08, steel);
    b.box(s * 2.55, 2.59, 0, 0.09, 0.06, 2.39, steel);
    for (const side of [-1, 1]) {
      b.box(2.52 * s, 1.55, side * 1.18, 0.08, 2.07, 0.08, silver);
      for (let i = 0; i < 9; i++)
        b.box(s * 2.22, 0.69 + 0.2 * i, side * 1.23, i % 2 ? 0.12 : 0.24, 0.03, 0.03, white);
    }
  }
  if (!boat) {
    const y = surface - 0.92 * immersion - extra;
    b.box(0, y + 0.46, 0, 1.13, 0.92, 1.02, gold);
    if (immersion > 0 && immersion < 1) b.box(0, surface, 0, 1.16, 0.034, 1.05, white);
    for (let i = 1; i <= 9; i++)
      b.box(0, y + i * 0.092, 0, 1.14, 0.016, 1.03, i === 5 ? navy : 'bb6417');
    b.tube(0, y + 0.96, 0, 0.36, 0.09, steel);
    b.tube(0, (y + 1 + 3.43) / 2, 0, 0.05, 3.43 - y - 1, navy);
    b.tube(0, 3.63, 0, 0.42, 0.6, teal);
    b.tube(0, 3.36, 0, 0.46, 0.1, navy);
    b.tube(0, 3.93, 0, 0.46, 0.11, steel);
    for (const x of [-2.88, 2.88]) {
      b.tube(x, 2.18, 0, 0.105, 3.75, steel);
      b.tube(x, 0.47, 0, 0.35, 0.31, navy);
      b.tube(x, 4.06, 0, 0.16, 0.2, navy);
    }
    b.box(0, 4.05, 0, 5.83, 0.12, 0.16, navy);
  } else {
    const y = surface - 0.185 * up;
    b.box(0, y + 0.38, 0, 3.25, 0.76, 1.21, navy);
    b.box(0, y + 0.785, 0, 3.31, 0.12, 1.26, 'eb5537');
    b.box(0, y + 0.88, 0, 3.33, 0.08, 1.28, white);
    b.box(-1.19, y + 1.27, 0, 0.71, 0.7, 0.99, white);
    b.box(-1.19, y + 1.36, 0, 0.73, 0.24, 1.01, navy);
    b.box(-1.19, y + 1.65, 0, 0.87, 0.1, 1.11, teal);
    b.tube(-1.26, y + 1.86, 0, 0.19, 0.37, steel);
    b.tube(-1.26, y + 2.04, 0, 0.24, 0.11, 'eb5537');
    for (let i = 0; i < load; i++) {
      const x = -0.38 + i * 0.78;
      b.box(x, y + 1.26, 0, 0.72, 0.67, 0.93, [gold, teal, 'e76530'][i]);
      for (let j = -1; j <= 1; j++) b.box(x + j * 0.19, y + 1.27, 0, 0.05, 0.55, 0.95, white);
    }
  }
  return (ctx, point) => {
    label(ctx, point, 0, 4.65, (boat ? 'W = ' + up : 'T = ' + num(meter)) + ' N', ink);
    for (const s of [-1, 1]) {
      const [x, y] = point(s * 1.21, surface, 0);
      ctx.strokeStyle = sea;
      ctx.lineWidth = 6;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      if (!up) continue;
      const a = y + 108,
        b = a - 20 - up * 16;
      ctx.beginPath();
      ctx.moveTo(x, a);
      ctx.lineTo(x, b);
      ctx.moveTo(x - 11, b + 12);
      ctx.lineTo(x, b);
      ctx.lineTo(x + 11, b + 12);
      ctx.stroke();
    }
  };
}
export function flowState(n, v) {
  const time = n === 1 ? v : 10,
    area = n === 3 ? v : 2,
    q = 0.002 / time,
    a = q / 0.0004,
    b = q / (area * 0.0001);
  return { time, area, q, a, b, delta: 500 * (b * b - a * a) };
}
// Integrate cross-sectional area along the taper. Equal increments in
// swept volume carry a tracer farther in the narrower section.
function tracerPath(ratio) {
  const volumes = [0];
  for (let i = 0; i < 120; i++) {
    const x = -3 + (i + 0.5) * 0.05;
    const r = 1 + (ratio - 1) * Math.min(1, Math.max(0, (x + 0.9) / 1.8));
    volumes.push(volumes[i] + 0.05 * r * r);
  }
  return (j0, distance) => {
    const target = ((j0 * volumes[120]) / 8 + distance) % volumes[120];
    const j = volumes.findIndex((v) => v > target);
    return -3 + 0.05 * (j - 1 + (target - volumes[j - 1]) / (volumes[j] - volumes[j - 1]));
  };
}
function venturiFlow(b, n, v, p) {
  tray(b);
  const { area, a, delta } = flowState(n, v),
    ratio = Math.sqrt(area / 4),
    y = 1.44;
  pipe(b, 0, y, 1.08, 1.8, blue, ratio, 0.35);
  for (const side of [-1, 1]) {
    const d = side < 0 ? 1.08 : 1.08 * ratio,
      x = side * 1.7;
    pipe(b, side * 1.95, y, d, 2.1, blue, 1, 0.35);
    for (const pos of [0.92, 2.75, 2.97])
      pipe(b, side * pos, y, d + 0.12, 0.085, pos === 0.92 ? teal : steel);
    b.box(side * 2.75, 0.84, 0, 0.17, 0.96, 0.43, steel);
    b.box(side * 2.75, 0.38, 0, 0.64, 0.16, 1.39, navy);
    b.tube(x, 2.72, 0, 0.39, 2.56, silver, 1, 0.22);
    b.tube(x, 4, 0, 0.45, 0.07, steel, 1, 0.4);
    b.tube(x, y + d / 2, 0, 0.49, 0.14, navy);
    const h = 3.7 - (side > 0 ? delta * 0.0024 : 0);
    b.tube(x, (h + y) / 2, 0, 0.3, h - y, blue);
    b.tube(x, h, 0, 0.32, 0.065, mint);
    for (let j = 0; j < 7; j++) b.tube(x, 2.32 + j * 0.24, 0, 0.4, 0.021, steel);
  }
  const at = tracerPath(ratio);
  for (let j = 0; j < 8; j++) {
    const x = at(j, 0.18 + p * 7.3 * a);
    pipe(b, x, y, 0.24, 0.18, gold, 0.12);
    pipe(b, x - 0.13, y, 0.079, 0.14, white);
  }
  return (ctx, point) => {
    label(ctx, point, -1.7, 4.52, 'A · 4 cm²', ocean);
    label(ctx, point, 1.7, 4.52, 'B · ' + area + ' cm²', sea);
    const [u, w] = point(-1.7, 3.7, 0),
      [t, f] = point(1.7, 3.7, 0);
    ctx.beginPath();
    ctx.setLineDash([7, 6]);
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#007d8eaa';
    ctx.moveTo(u, w);
    ctx.lineTo(t, f);
    ctx.stroke();
  };
}
const models = { depthProbes, hydraulicLift, buoyantLoad, venturiFlow };
export function fluidsCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['depthProbes', 0, 0, -1.58, -1.41, 1],
    ['hydraulicLift', 1, 5, 1.58, -1.41, 1],
    ['buoyantLoad', 4, 0, -1.58, 1.41, 1],
    ['venturiFlow', 2, 0, 1.58, 1.41, 1],
  ]);
}
export function fluidsModel(id, n, v, angle = 0, p = 1, asking = false) {
  const turn = ((Math.round((angle * 4) / Math.PI) % 8) + 8) % 8;
  const yaw = [9, -17, -33, -147, -171, -197, -213, -327][turn];
  const b = bench(0.66 - (yaw * Math.PI) / 180, true);
  const draw = models[id](b, n, v, p, asking);
  const lift = 1.23;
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
// While a question is open, the value it asks for shows as “?”.
export function fluidsView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const ask = (step, text) => (asking && n === step ? '?' : text);
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'depthProbes') {
    const { h, water, oil } = depthState(n, v, p);
    return show(
      [t('Water', 'ජලය'), Math.round(water) + ' Pa'],
      [t('Depth', 'ගැඹුර'), num(h) + ' cm'],
      [t('Oil', 'තෙල්'), Math.round(oil) + ' Pa'],
    );
  }
  if (id === 'hydraulicLift') {
    const { travel, rise, work, volume } = liftState(n, v, p);
    return show(
      ['A ↓', num(travel) + ' cm'],
      n === 4
        ? [t('Work', 'කාර්යය'), ask(4, num(work)) + ' J']
        : [t('Volume', 'පරිමාව'), num(volume) + ' cm³'],
      ['B ↑', num(rise) + ' cm'],
    );
  }
  if (id === 'buoyantLoad') {
    const { boat, load, meter, displaced, up } = buoyancyState(n, v, p);
    return show(
      boat ? [t('Cargo', 'භාරය'), load + ' N'] : [t('Meter', 'මානය'), num(meter) + ' N'],
      [t('Displaced', 'විස්ථාපිත'), ask(2, num(displaced)) + ' cm³'],
      [t('Upthrust', 'තෙරපුම'), ask(0, num(up)) + ' N'],
    );
  }
  const { a, b, delta } = flowState(n, v);
  return show(
    ['A', num(a) + ' m/s'],
    ['pA − pB', ask(4, num(delta)) + ' Pa'],
    ['B', ask(2, num(b)) + ' m/s'],
  );
}
