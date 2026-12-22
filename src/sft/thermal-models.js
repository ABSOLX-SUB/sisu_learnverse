import { bench, labelledBench } from '../bst/bench.js';
const navy = '193954',
  steel = '91a9ba',
  pale = 'c7d7df',
  paper = 'f8fcfd',
  teal = '04998e',
  blue = '228fce',
  gold = 'ffbd2b',
  heat = 'f26739',
  red = 'cc4432';
const { sin, cos, PI } = Math;
export function bridgeState(n, v, p = 1) {
  const rise = (n === 1 ? v : 30) * p,
    gap = n === 3 ? v : n === 4 ? 4 : 10;
  const extension = 12e-6 * 20 * rise * 1000;
  return {
    rise,
    gap,
    extension,
    remaining: Math.max(0, gap - extension),
    blocked: extension > gap,
  };
}
export function mixState(warmGrams, p = 1) {
  const poured = warmGrams * p;
  return { poured, temperature: (100 * 20 + poured * 40) / (100 + poured) };
}
export function meltState(kJ, p = 1) {
  const energy = kJ * p,
    latent = 0.1 * 334;
  const fraction = Math.min(1, energy / latent);
  return {
    energy,
    ice: 100 * (1 - fraction),
    water: 100 * fraction,
    temperature: Math.max(0, energy - latent) / (0.1 * 4.2),
  };
}
// Illustrative cooling curves at 20 °C. Each two-minute interval retains
// 90% or 95% of the temperature excess over the room.
export function coolingState(minutes, p = 1) {
  const time = minutes * p;
  return { time, bare: 20 + 60 * 0.9 ** (time / 2), wrapped: 20 + 60 * 0.95 ** (time / 2) };
}
function bridgeJoint(b, n, v, p) {
  const { gap, remaining, blocked } = bridgeState(n, v, p);
  const left = -2.33,
    end = 1.58 + (gap - remaining) * 0.068,
    fixed = 1.58 + gap * 0.068;
  const w = end - left,
    x = (left + end) / 2;
  b.box(0, 0.1, 0, 6, 0.11, 3.28, '45bad0');
  for (let i = -3; i <= 3; i++)
    for (const s of [-1, 1])
      b.box(i * 0.49, 0.165, s * (1.2 + 0.18 * cos(i * 3)), 0.25, 0.018, 0.045, 'ace8ed');
  for (const s of [-1, 1]) {
    const a = s * 2.58;
    b.box(a, 0.59, 0, 0.84, 0.87, 3.26, 'b8986e');
    b.box(a, 1.06, 0, 0.84, 0.09, 3.27, '75af5c');
    b.box(s * 2.01, 0.65, 0, 0.41, 1, 1.68, steel);
    b.box(s * 2.01, 1.17, 0, 0.98, 0.14, 1.86, pale);
    b.box(s * 2.01, 1.282, 0, 0.51, 0.085, 1.41, navy);
    for (const z of [-1.31, 1.31]) {
      b.tube(a, 1.3, z, 0.11, 0.44, '854b2b');
      b.tube(a, 1.71, z, 0.54, 0.84, '198669', 0.05);
      b.tube(a, 1.98, z, 0.4, 0.64, '38a668', 0.035);
    }
  }
  b.box(0, 1.22, 0, 5.98, 0.22, 1.69, navy);
  for (const [a, width] of [
    [(-3 + left) / 2, 3 + left],
    [x, w],
    [(3 + fixed) / 2, 3 - fixed],
  ]) {
    b.box(a, 1.44, 0, width, 0.21, 1.75, '435568');
    for (const s of [-1, 1]) b.box(a, 1.55, s * 0.7, width, 0.026, 0.038, paper);
  }
  for (let i = 0; i < 8; i++) b.box(left + ((i + 0.5) * w) / 8, 1.558, 0, 0.24, 0.02, 0.045, paper);
  // The sliding deck stops at the abutment. Highlight contact instead of
  // drawing two solids passing through each other.
  for (const edge of [end - 0.05, fixed + 0.05])
    b.box(edge, 1.56, 0, 0.1, 0.045, 1.74, blocked ? red : gold);
  for (const s of [-1, 1]) {
    const z = s * 0.84;
    b.box(x, 1.54, z, w, 0.15, 0.14, teal);
    b.box(x, 2.35, z, w, 0.105, 0.12, teal);
    for (let i = 0; i <= 6; i++) {
      const a = left + (i * w) / 6;
      b.box(a, 1.94, z, 0.076, 0.81, 0.09, teal);
      if (i < 6)
        b.box(
          a + w / 12,
          1.94,
          z,
          Math.hypot(w / 6, 0.81),
          0.073,
          0.075,
          teal,
          -1,
          (i % 2 ? -1 : 1) * Math.atan2(0.81, w / 6),
        );
    }
  }
  b.tag((end + fixed) / 2, 2.09, 0, blocked ? '!' : remaining.toFixed(1) + ' mm');
}
function thermometer(b, x, z, fraction) {
  const f = Math.min(1, Math.max(0, fraction));
  b.box(x, 1.57, z, 0.58, 3.04, 0.18, navy);
  b.box(x, 1.59, z + 0.1, 0.49, 2.89, 0.04, paper);
  for (let j = 0; j <= 10; j++)
    b.box(x + 0.116, 0.55 + 0.223 * j, z + 0.14, j % 2 ? 0.095 : 0.18, 0.022, 0.04, navy);
  b.box(x - 0.088, 1.64, z + 0.14, 0.088, 2.39, 0.049, pale);
  b.box(x - 0.088, 0.49 + 1.115 * f, z + 0.17, 0.088, 0.12 + 2.23 * f, 0.056, red);
  b.box(x - 0.088, 0.42, z + 0.174, 0.24, 0.09, 0.24, red, 1, PI / 2, PI / 2);
}
function beaker(b, x, z, d, h, level, color) {
  b.tube(x, 0.16, z, d + 0.11, 0.21, navy);
  b.tube(x, 0.26 + h / 2, z, d, h, pale, 1, 0.13);
  b.tube(x, h + 0.27, z, d + 0.025, 0.064, steel, 1, 0.12);
  if (level > 0) b.tube(x, 0.265 + level / 2, z, d - 0.076, level, color);
  for (let i = 1; i < 6; i++)
    b.box(x - 0.16, 0.27 + (h * i) / 6, z + d / 2, i % 2 ? 0.15 : 0.29, 0.021, 0.03, navy);
}
function iceLab(b, n, v, p) {
  if (n < 2) {
    const grams = n === 0 ? 100 : v;
    const { poured, temperature } = mixState(grams, p);
    const level = (100 + poured) * 0.0048;
    beaker(b, -1.89, -0.25, 1.15, 2.04, (grams - poured) * 0.007, heat);
    beaker(b, 0.44, 0.18, 2.05, 1.94, level, poured > 0 ? teal : blue);
    // Delivery tube and falling stream from the measured reservoir.
    b.box(-0.9, 2.67, -0.25, 2.0, 0.12, 0.12, steel);
    b.box(-1.89, 1.52, -0.25, 0.12, 2.32, 0.12, steel);
    b.box(0.056, 2.56, -0.25, 0.12, 0.28, 0.12, steel);
    if (p < 1) {
      const h = 2.16 - level;
      b.tube(0.056, 2.42 - h / 2, -0.25, 0.096, h, heat);
    }
    thermometer(b, 2.24, -0.21, (temperature - 20) / 20);
    b.tag(-1.89, 2.91, -0.25, '40 °C');
    b.tag(0.44, 0.57, 1.23, Math.round(100 + poured) + ' g');
    return;
  }
  const { energy, water, ice, temperature } = meltState(v, p);
  b.box(-0.49, 0.23, 0, 3.45, 0.37, 2.94, navy);
  b.tube(-0.49, 0.46, 0, 2.65, 0.12, energy > 0 ? heat : steel);
  b.box(-0.49, 0.25, 1.49, 1.47, 0.16, 0.06, energy > 0 ? gold : steel);
  b.tube(-0.49, 1.61, 0, 2.54, 2.16, pale, 1, 0.13);
  b.tube(-0.49, 2.69, 0, 2.59, 0.08, pale, 1, 0.16);
  // Ice volume decreases in proportion to its remaining mass.
  const size = 0.81 * Math.cbrt(ice / 100),
    level = water * 0.011;
  if (level > 0) b.tube(-0.49, 0.53 + level / 2, 0, 2.44, level, '289ed0');
  if (size > 0)
    for (const i of [-1, 1])
      for (const j of [-1, 1]) {
        const x = -0.49 + 0.486 * i,
          z = j * 0.48;
        const y = 0.54 + Math.max(size / 2, level - 0.34 * size);
        b.box(x, y, z, size, size, size, '89d9f8', -1, 0, 0.1 * i * j);
        b.box(
          x,
          y + 0.49 * size,
          z,
          0.9 * size,
          0.034 * size,
          0.91 * size,
          'e3faff',
          -1,
          0,
          0.1 * i * j,
        );
      }
  thermometer(b, 1.99, 0.06, temperature / 20);
  b.tag(1.99, 3.32, 0.06, temperature.toFixed(1) + ' °C');
}
function insulatedCups(b, n, v, p) {
  if (n === 0) {
    beaker(b, -1.06, 0, 2.03, 1.87, 1.31, 'efa555');
    // Warm colour advances from the submerged bowl along the handle.
    const a = 0.72;
    b.tube(-1.45, 1.32, 0, 0.67, 0.16, steel);
    for (let j = 0; j < 18; j++) {
      const d = 0.1 + 0.19 * j;
      b.box(
        -1.45 + d * cos(a),
        1.38 + d * sin(a),
        0,
        0.195,
        0.1,
        0.24,
        j < 18 * p ? heat : steel,
        -1,
        a,
      );
    }
    b.tag(1.18, 3.79, 0, 'B');
    b.tag(-1.45, 1.32, 0, 'A');
  } else if (n === 1) {
    b.box(0, 0.19, 0, 4.24, 0.29, 1.91, navy);
    b.box(-1.08, 0.39, 0, 1.54, 0.13, 1.58, heat);
    b.box(0, 1.51, -0.79, 3.96, 2.02, 0.03, 'b6e3f4');
    for (const side of [-1, 1]) b.box(1.97 * side, 1.62, 0, 0.052, 2.29, 1.64, steel);
    b.box(0, 1.62, 0, 3.99, 2.26, 1.63, pale, -1, 0, 0, 0.14);
    for (let i = 0; i < 16; i++) {
      const a = 2 * PI * (i / 16 + p);
      const x = -1.47 * cos(a),
        y = 1.58 + 0.83 * sin(a);
      b.tube(x, y, 0.15, 0.17, 0.19, cos(a) > 0 ? heat : blue);
    }
    b.tag(-1.39, 2.81, 0, '↑');
    b.tag(1.39, 2.81, 0, '↓');
  } else if (n === 2) {
    for (const s of [-1, 1]) {
      b.box(s * 2.1, 0.15, 0, 1.25, 0.21, 2.12, navy);
      b.box(s * 2.1, 1.46, 0, 0.23, 2.46, 1.83, s === 1 ? navy : red);
    }
    for (let i = 0; i < 6; i++) b.box(-1.94, 0.52 + i * 0.37, 0, 0.11, 0.13, 1.61, gold);
    for (let j = 0; j < 3; j++)
      for (let k = 0; k < 16; k++) {
        const u = (k / 16 + p) % 1;
        b.box(
          -1.86 + 3.72 * u,
          0.84 + 0.69 * j + 0.14 * sin(6 * PI * (u - p)),
          0,
          0.158,
          0.075,
          0.087,
          j % 2 ? heat : gold,
        );
      }
  } else {
    const { bare, wrapped } = coolingState(n === 3 ? v : 6, p);
    for (const [x, temp, c] of [
      [-1.44, bare, blue],
      [1.44, wrapped, teal],
    ]) {
      b.tube(x, 0.17, 0, 1.91, 0.23, navy);
      b.tube(x, 1.02, 0, 1.65, 1.61, paper);
      if (x > 0)
        for (let j = 0; j < 9; j++)
          b.tube(x, 0.37 + j * 0.16, 0, 1.86, 0.146, j % 2 ? 'd88b39' : 'f2ab55');
      b.tube(x, 1.88, 0, 1.82, 0.17, c);
      b.tube(x, 2.01, 0, 0.35, 0.12, navy);
      b.tube(x, 2.44, 0, 0.17, 0.95, paper);
      b.tube(x, 2.04 + (temp - 20) / 144, 0.08, 0.082, (temp - 20) / 72, red);
      b.tag(x, 3.22, 0, temp.toFixed(1) + ' °C');
    }
  }
}
export const thermalExhibits = [
  (b) => bridgeJoint(b, 0, 0, 0.6),
  (b) => iceLab(b, 2, 16.7, 1),
  (b) => insulatedCups(b, 3, 6, 1),
];
export function thermalModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.39);
  ({ bridgeJoint, iceLab, insulatedCups })[id](b, n, v, p);
  const offset = id === 'bridgeJoint' ? 0.31 : 0.39;
  for (const part of b.parts) part[1] -= offset;
  for (const pin of b.pins) pin[1] += offset * 84.87;
  return labelledBench(b);
}
function coolingChart(time, t) {
  const { bare, wrapped } = coolingState(time);
  const label = t('Bare', 'නොඔතා'),
    cloth = t('Wrapped', 'ඔතා');
  const line = (key, color) => {
    const points = Array.from({ length: 31 }, (_, i) => {
      const sample = coolingState(time, i / 30);
      return 34 + sample.time * 17 + ',' + (12 + (80 - sample[key]) * 1.83);
    });
    const last = points.at(-1).split(',');
    return `<polyline points="${points.join(' ')}" stroke="${color}" stroke-width="2.6" fill="none"/><circle cx="${last[0]}" cy="${last[1]}" r="3.8" fill="${color}"/>`;
  };
  return `<svg class="sfScale" viewBox="0 0 360 84" role="img" aria-label="${label} ${bare.toFixed(1)} °C, ${cloth} ${wrapped.toFixed(1)} °C" font-size="11" fill="#193954">
 <path d="M34 5V67H209" stroke="#193954" fill="none"/>
 ${[80, 70, 60, 50].map((a, i) => `<text x="9" y="${16 + 18.3 * i}">${a}</text><path d="M34 ${12 + 18.3 * i}h170" stroke="#c3d3db" stroke-dasharray="3 3"/>`).join('')}
 ${[0, 2, 4, 6, 8, 10].map((i) => `<text text-anchor="middle" x="${34 + 17 * i}" y="81">${i}</text>`).join('')}
 ${line('bare', '#2378bc')}${line('wrapped', '#008272')}
 <text x="232" y="17">${time.toFixed(1)} min</text>
 <text x="232" y="39" fill="#006e60">${cloth} · ${wrapped.toFixed(1)} °C</text>
 <text x="232" y="61" fill="#1968aa">${label} · ${bare.toFixed(1)} °C</text></svg>`;
}
// While a question is open (asking), the value it asks for shows as “?”.
export function thermalView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'bridgeJoint') {
    const { rise, extension, remaining, blocked } = bridgeState(n, v, p);
    return show(
      ['T', (20 + rise).toFixed(1) + ' °C'],
      [t('Free ΔL', 'නිදහස් ΔL'), asking && n === 2 ? '?' : extension.toFixed(1) + ' mm'],
      [t('Gap', 'පරතරය'), blocked ? t('Blocked', 'වැසී ඇත') : remaining.toFixed(1) + ' mm'],
    );
  }
  if (id === 'iceLab') {
    if (n < 2) {
      const { poured, temperature } = mixState(n === 0 ? 100 : v, p);
      return show(
        ['20 °C', '100 g'],
        ['40 °C', Math.round(poured) + ' g'],
        [t('Mixture', 'මිශ්‍රණය'), asking && n === 0 ? '?' : temperature.toFixed(1) + ' °C'],
      );
    }
    const { energy, ice, temperature } = meltState(v, p);
    return show(
      ['Q', energy.toFixed(1) + ' kJ'],
      [t('Ice', 'අයිස්'), ice.toFixed(1) + ' g'],
      ['T', temperature.toFixed(1) + ' °C'],
    );
  }
  if (n === 0)
    return show(
      [t('Heat path', 'තාප මාර්ගය'), 'A → B'],
      ['A', t('Tip', 'කෙළවර')],
      ['B', t('Handle', 'මිට')],
    );
  if (n === 1) return show([t('Warm water', 'උණු ජලය'), '↑'], [t('Cool water', 'සිසිල් ජලය'), '↓']);
  if (n === 2)
    return show(
      [t('Element', 'තාපකය'), '→'],
      [t('Vacuum', 'රික්තය'), '→'],
      [t('Plate', 'තහඩුව'), t('Absorbs', 'අවශෝෂණය')],
    );
  return { title, content: coolingChart((n === 3 ? v : 6) * p, t) };
}
