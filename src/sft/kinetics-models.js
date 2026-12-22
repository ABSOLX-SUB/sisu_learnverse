import { bench } from '../bst/bench.js';
import { badge, ball, ellipse } from './lab-art.js';

const { sin, cos, PI } = Math;
const navy = '162e49',
  slate = '315370',
  steel = '91a9ba',
  silver = 'c7d7df',
  white = 'f7fcfe',
  teal = '008a81',
  mint = '47e4c4',
  orange = 'ef6c28',
  gold = 'ffbc39',
  blue = '2577c8';
const clamp = (x) => Math.max(0, Math.min(1, x));

// Quadratic progress with a declining rate and the same final yield.
// This illustrative run is independent of the three readings on page 39.
export function tabletState(n, v, p = 1) {
  const time = [6, v, 30, 40, 40][n] * p;
  function cup(duration) {
    const remaining = (1 - clamp(time / duration)) ** 2;
    return {
      remaining,
      volume: 60 * (1 - remaining),
      rate: (120 / duration) * Math.sqrt(remaining),
    };
  }
  return { time, whole: cup(40), pieces: cup(20) };
}
export function syringeState(n, v, p = 1) {
  const time = n === 0 ? v * p : n === 1 ? 10 * p : n === 2 || n === 3 ? 10 + 10 * p : 20 * p;
  const volume = time <= 10 ? 3 * time : 30 + 1.5 * (time - 10);
  return { time, volume, trial: n === 3 ? 30 + v * (time - 10) : null };
}
const smooth = (t) => t * t * (3 - 2 * t);
function height(peak, t) {
  return t <= 0.5 ? 40 + (peak - 40) * smooth(2 * t) : peak + (10 - peak) * smooth(2 * t - 1);
}
export function pathState(n, v, p = 1) {
  const a = n === 1 ? v : 110,
    b = n === 2 ? v : 80;
  // An illustrative 50 kJ/mol collision turns back where E = 40 + 50.
  let u = p;
  if (n === 4) {
    let lo = 0,
      hi = 0.5;
    for (let i = 0; i < 22; i++) {
      const m = (lo + hi) / 2;
      if (height(a, m) < 90) lo = m;
      else hi = m;
    }
    u = lo * sin(PI * p);
  }
  return {
    a,
    b,
    ea: a - 40,
    eb: b - 40,
    deltaH: 10 - 40,
    u,
    w: p,
    energyA: height(a, u),
    energyB: height(b, p),
  };
}
function base(b, x, r, accent) {
  for (const [y, d, h, col] of [
    [0.05, 2 * r - 0.16, 0.18, navy],
    [0.17, 2 * r, 0.14, slate],
    [0.258, 2 * r, 0.043, accent],
    [0.32, 2 * r, 0.085, silver],
    [0.37, 2 * r - 0.17, 0.04, navy],
    [0.398, 2 * r - 0.3, 0.027, accent],
    [0.42, 2 * r - 0.36, 0.023, slate],
  ])
    b.tube(x, y, 0, d, h, col);
}
function race(b, n, v, p) {
  const state = tabletState(n, v, p);
  for (const s of [-1, 1]) {
    const x = s * 1.69,
      accent = s < 0 ? gold : mint,
      sample = s < 0 ? state.whole : state.pieces;
    base(b, x, 1.48, accent);
    b.tube(x, 0.52, 0, 2.4, 0.16, silver, 1, 0.26);
    b.tube(x, 2.02, 0, 2.4, 3.04, silver, 1, 0.14);
    b.tube(x, 3.55, 0, 2.46, 0.085, silver, 1, 0.22);
    b.tube(x, 1.67, 0, 2.26, 2.17, blue, 1, 0.23);
    b.tube(x, 0.59, 0, 2.22, 0.05, '126c9b');
    for (let i = 0; i < 10; i++) {
      const a = 0.89;
      b.box(
        x + 1.198 * sin(a),
        0.8 + i * 0.252,
        1.198 * cos(a),
        i % 2 ? 0.13 : 0.24,
        0.029,
        0.025,
        white,
        -1,
        0,
        a,
      );
    }
    const size = Math.cbrt(sample.remaining);
    if (size > 0) {
      if (s === -1) {
        b.tube(x, 0.623 + 0.165 * size, 0, 1.33 * size, 0.33 * size, white);
        b.box(x, 0.627 + 0.33 * size, 0, 1.24 * size, 0.01, 0.045 * size, silver, -1, 0, 0.34);
      } else {
        for (let i = 0; i < 8; i++) {
          const a = i * 2.4,
            r = 0.76 * Math.sqrt(i / 8);
          b.box(
            x + sin(a) * r,
            0.624 + 0.16 * size,
            cos(a) * r,
            0.46 * size,
            0.32 * size,
            0.39 * size,
            white,
            -1,
            0.12 * sin(3 * a),
            a,
          );
        }
      }
    }
  }
}
// Orthographic projected spheres rise from the remaining tablet and pop
// at the surface. Bubble density follows the rate, not cumulative volume.
function drawRace(ctx, point, n, v, p) {
  const { time, whole, pieces } = tabletState(n, v, p);
  const positions = [point(-1.69, 3.55, 0), point(1.69, 3.55, 0)];
  for (const [index, sample] of [whole, pieces].entries()) {
    const [x, y] = positions[index];
    const offset = index ? 1.69 : -1.69;
    ctx.lineWidth = 3;
    ctx.strokeStyle = '#6396ab9e';
    ctx.beginPath();
    ctx.ellipse(x, y, 119, 60, 0, 0, 2 * PI);
    ctx.stroke();
    const [, water] = point(offset, 2.76, 0);
    ellipse(ctx, x, water, 111, 55, '#35c0ec35');
    ctx.strokeStyle = '#4dabc585';
    ctx.stroke();
    const glow = ctx.createLinearGradient(x - 114, 0, x + 114, 0);
    for (const [at, c] of [
      [0, '#047aaf40'],
      [0.12, '#64daff49'],
      [0.17, '#ffffff78'],
      [0.21, '#a8e3ff1a'],
      [0.85, '#2ebaf71c'],
      [1, '#047aaf66'],
    ])
      glow.addColorStop(at, c);
    ctx.beginPath();
    ctx.ellipse(x, water, 112, 56, 0, 0, PI);
    ctx.ellipse(x, water + 181, 112, 56, 0, PI, 0, true);
    ctx.closePath();
    ctx.fillStyle = glow;
    ctx.fill();
    const count = sample.rate * 10;
    for (let i = 0; i < count; i++) {
      const h = (i * 0.618 + index * 0.37 + time * (0.61 + (i % 7) * 0.04)) % 1;
      if (h > Math.min(1, time * 0.93)) continue;
      const a = i * 2.4 + index * 1.3;
      const spread = 0.24 + 0.47 * ((i * 0.27) % 1) + 0.17 * h;
      const [u, w] = point(
        offset + spread * cos(a) + 0.062 * sin(11 * h + a),
        0.92 + 1.83 * h,
        spread * sin(a),
      );
      const r = (4 + (i % 5) * 1.25) * Math.min(1, 10 * h, 15 * (1 - h), count - i);
      if (r < 0.1) continue;
      ellipse(ctx, u, w, r + 0.9, r + 0.9, '#1577a7b0');
      ball(ctx, u, w, r, '#ffffff', '#d0f6ff', '#3aabc9');
    }
    const close = Math.abs(x - 420) < 92;
    badge(
      ctx,
      close ? 420 + (index ? 155 : -155) : x,
      Math.max(32, y - 87),
      index ? 'B' : 'A',
      index ? '#006e64' : '#984211',
    );
  }
}
// Fixed-length plunger, with the gold seal aligned to a 0–50 mL scale.
const barrelX = (ml) => -0.28 + 0.0384 * ml;
function collector(b, n, v, p) {
  const { volume } = syringeState(n, v, p);
  const x = -2.12;
  base(b, x, 1.27, mint);
  b.tube(x, 0.56, 0, 2.04, 0.24, silver, 1, 0.2);
  b.tube(x, 1.53, 0, 2.04, 1.78, silver, 0.39, 0.16);
  b.tube(x, 2.7, 0, 0.8, 0.59, silver, 1, 0.13);
  b.tube(x, 2.98, 0, 0.96, 0.11, silver, 1, 0.26);
  b.tube(x, 1.09, 0, 1.93, 0.9, '119ac7', 0.69);
  b.tube(x, 3.03, 0, 0.77, 0.33, navy, 1.16);
  b.tube(x, 3.41, 0, 0.13, 0.52, steel);
  b.box(-1.45, 3.63, 0, 1.42, 0.14, 0.14, steel);
  b.tube(-0.79, 3.15, 0, 0.14, 0.98, steel);
  b.box(-0.64, 2.68, 0, 0.4, 0.14, 0.14, steel);
  for (const i of [0.06, 1.29]) {
    b.box(i, 0.14, 0, 0.73, 0.23, 1.6, navy);
    b.box(i, 0.27, 0, 0.66, 0.055, 1.54, teal);
    b.tube(i, 1.24, 0, 0.17, 1.94, steel);
    b.box(i, 2.15, 0, 0.24, 0.2, 1.04, navy);
  }
  const axial = (x, w, d, c, glass = 0) => b.box(x, 2.68, 0, d, w, d, c, 1, PI / 2, 0, glass);
  axial(barrelX(0) - 0.127, 0.23, 0.49, navy);
  axial(barrelX(0) - 0.025, 0.065, 1.13, teal);
  axial(barrelX(25), barrelX(50) - barrelX(0), 1.04, silver, 0.14);
  axial(barrelX(50), 0.14, 1.19, steel, 0.17);
  const pos = barrelX(volume);
  axial(pos + 0.08, 0.15, 0.95, navy);
  axial(pos + 0.027, 0.054, 0.98, gold);
  axial(pos + 1.13, 2, 0.28, steel);
  axial(pos + 2.15, 0.11, 0.93, teal);
  for (let ml = 0; ml <= 50; ml += 2) {
    b.box(barrelX(ml), 2.82, 0.51, 0.023, ml % 10 ? 0.14 : 0.32, 0.028, navy);
  }
  for (let i = 0; i < 8; i++) {
    const a = i * 2.4 + 3 * p;
    b.tube(x + 0.44 * sin(a), 1.56 + 0.061 * sin(a * 3), 0.44 * cos(a), 0.125, 0.105, white);
  }
}
function drawCollector(ctx, point, n, v, p) {
  const { volume, time } = syringeState(n, v, p);
  const [x, y] = point(barrelX(volume), 3.18, 0);
  ctx.strokeStyle = '#a85412';
  ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x, y);
  ctx.lineTo(x, y - 53);
  ctx.stroke();
  badge(ctx, x, Math.max(31, y - 72), Number(volume.toFixed(1)) + ' mL', '#90410a');
  const [fx, fy] = point(-2.12, 1.53, 0);
  for (let i = 0; i < 14; i++) {
    const h = (time * 0.71 + i * 0.618) % 1;
    if (h > time || !h) continue;
    const r = (4 + (i % 4)) * Math.min(1, 6 * h, 7 * (1 - h));
    ball(
      ctx,
      fx + (42 - 19 * h) * sin(i * 2.4 + h * 2),
      fy - h * 74,
      r,
      '#ffffff',
      '#e2fbff',
      '#289cc2',
    );
  }
}
// Two rails share the same horizontal reaction coordinate and energy scale.
const railY = (e) => 0.45 + 0.025 * e;
function tracks(b, n, v, p) {
  const { a, b: peakB, u, w } = pathState(n, v, p);
  b.box(0, 0.03, 0, 6.16, 0.28, 3.28, navy);
  b.box(0, 0.185, 0, 6.24, 0.08, 3.34, silver);
  b.box(0, 0.235, 0, 6.1, 0.044, 3.2, slate);
  for (const [z, peak, f, col] of [
    [-0.95, a, u, orange],
    [0.95, peakB, w, teal],
  ]) {
    const length = 5.18;
    for (let j = 0; j < 48; j++) {
      const x = length * ((j + 0.5) / 48 - 0.5),
        dx = length / 48;
      const start = railY(height(peak, j / 48)),
        end = railY(height(peak, (j + 1) / 48));
      const tilt = Math.atan2(end - start, dx),
        len = Math.hypot(dx, end - start) + 0.012;
      b.box(x, (start + end) / 2, z, len, 0.14, 0.53, col, -1, tilt);
      b.box(x, (start + end) / 2 + 0.075, z, len, 0.016, 0.07, white, -1, tilt);
      if (j % 6 === 0 || j === 47) {
        const h = start - 0.31;
        b.tube(x, 0.26 + h / 2, z, 0.097, h, steel);
        b.tube(x, 0.34, z, 0.23, 0.14, col);
      }
    }
    const x = length * (f - 0.5),
      y = railY(height(peak, f)) + 0.27;
    b.tube(x, y, z, 0.36, 0.32, gold);
  }
}
function drawTracks(ctx, point, n, v, p) {
  const s = pathState(n, v, p);
  const markers = [
    [-0.95, s.a, s.u, 'A', '#a13810'],
    [0.95, s.b, s.w, 'B', '#00695e'],
  ];
  for (const [z, peak, f, name, col] of markers) {
    const [x, y] = point(5.18 * (f - 0.5), railY(height(peak, f)) + 0.27, z);
    ball(ctx, x, y, 22, '#fffbe7', '#ffcb37', '#ae5117');
  }
  for (const [z, peak, , name, col] of markers) {
    const [x, y] = point(0, railY(peak), z);
    const dx = z < 0 ? -1 : 1;
    const bx = x + dx * 152,
      by = Math.max(36, y - 92);
    ctx.beginPath();
    ctx.moveTo(x, y - 8);
    ctx.lineTo(x + dx * 40, by);
    ctx.lineTo(bx, by);
    ctx.strokeStyle = col;
    ctx.lineWidth = 3;
    ctx.stroke();
    badge(ctx, bx, by, name + ' · ' + peak, col);
  }
}
export const kineticsExhibits = [
  (b) => race(b, 0, 0, 1),
  (b) => collector(b, 0, 10, 1),
  (b) => tracks(b, 0, 0, 0.3),
];
export function kineticsModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.34, true);
  const [model, overlay, offset] = {
    tabletRace: [race, drawRace, 1.03],
    gasSyringe: [collector, drawCollector, 1.2],
    energyBarrier: [tracks, drawTracks, 1.04],
  }[id];
  model(b, n, v, p);
  for (const part of b.parts) part[1] -= offset;
  const point = (x, y, z) => b.projectPoint(x, y - offset, z);
  const lettering = (canvas) => {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    overlay(ctx, point, n, v, p);
    ctx.restore();
  };
  return { parts: b.parts, pins: [], lettering };
}

function gasGraph(n, v, p, t) {
  const { time, volume, trial } = syringeState(n, v, p);
  const x = 36 + 9 * time,
    y = 78 - 1.13 * volume,
    mid = time >= 10 ? '126,44.1' : '';
  const trialY = 78 - 1.13 * trial;
  const label = t('Trial', 'යෝජිත');
  const line =
    trial === null
      ? ''
      : `<path d="M126 44.1L${x} ${trialY}" stroke="#c44d0b" fill="none" stroke-dasharray="4 3" stroke-width="3"/><circle cx="${x}" cy="${trialY}" r="3" fill="#c44d0b"/>`;
  return `<svg class="sfScale" viewBox="0 0 360 98" fill="#1e4255" font-size="11" role="img" aria-label="${time.toFixed(1)} s, ${volume.toFixed(1)} mL${trial === null ? '' : ', ' + label + ' ' + trial.toFixed(1) + ' mL'}">
 <path d="M36 6V78H226" stroke="#244a61" fill="none"/>
 ${[0, 15, 30, 45, 60].map((a) => `<path d="M36 ${78 - 1.13 * a}h180" stroke="#bdced7" stroke-dasharray="3 3"/><text x="29" y="${82 - 1.13 * a}" text-anchor="end">${a}</text>`).join('')}
 ${[0, 5, 10, 15, 20].map((a) => `<text x="${36 + a * 9}" y="93" text-anchor="middle">${a}</text>`).join('')}
 <text x="48" y="20">V / mL</text><text x="231" y="93">t / s</text>
 <path d="M36 78L126 44.1L216 27.15" stroke="#9fbac9" stroke-width="2" fill="none"/>
 <polyline points="36,78 ${mid} ${x},${y}" stroke="#007f79" stroke-width="3" fill="none"/>
 <path d="M${x} 78V${y}H36" stroke="#10918a" stroke-dasharray="3 2" fill="none"/>
 <circle cx="126" cy="44.1" r="3" fill="#007f79"/><circle cx="216" cy="27.15" r="3" fill="#007f79"/>
 <circle cx="${x}" cy="${y}" r="4.5" fill="#007f79" stroke="white"/>${line}
 <g font-size="13"><text x="256" y="22">${time.toFixed(1)} s</text>
 <text x="256" y="43" fill="#00695e">${volume.toFixed(1)} mL</text>
 ${trial === null ? '' : `<text x="256" y="64" fill="#a54409">${label}</text><text x="256" y="81" fill="#a54409">${trial.toFixed(1)} mL</text>`}</g></svg>`;
}
export function kineticsView(id, n, v, t, lesson, p = 1) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'tabletRace') {
    const { time, whole, pieces } = tabletState(n, v, p);
    const value = (a) => Number(a.volume.toFixed(2)) + ' mL';
    return show(
      [t('A · Whole', 'A · පෙත්ත'), value(whole)],
      [t('Time', 'කාලය'), time.toFixed(1) + ' s'],
      [t('B · Pieces', 'B · කැබලි'), value(pieces)],
    );
  }
  if (id === 'gasSyringe') return { title, content: gasGraph(n, v, p, t) };
  const { ea, eb } = pathState(n, v, p);
  if (n === 4)
    return show(
      [t('Barrier A', 'බාධකය A'), ea + ' kJ/mol'],
      [t('Collision', 'ගැටුම'), '50 kJ/mol'],
      [t('Barrier B', 'බාධකය B'), eb + ' kJ/mol'],
    );
  return show(
    [t('Start', 'ආරම්භය'), '40 kJ/mol'],
    [t('Peaks A / B', 'මුදුන් A / B'), ea + 40 + ' / ' + (eb + 40)],
    [t('End', 'අවසානය'), '10 kJ/mol'],
  );
}
