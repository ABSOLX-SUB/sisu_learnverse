import { bench, labelledBench } from '../bst/bench.js';
import { fiveBenchCampus } from './five-bench.js';
const { PI, sin, cos } = Math;
const navy = '193954',
  light = 'e9f6f8',
  teal = '009d91',
  red = 'e34a3b',
  blue = '2776cf',
  steel = '91a9ba',
  gold = 'ffb42d',
  copper = 'cc692e',
  mint = '61ffe4';

export function ohmState(n, v) {
  const volts = n === 0 ? 1 : n === 4 ? 3 : v;
  return { volts, mA: volts * 10 };
}
export function branchState(n, v) {
  const r = n === 1 || n === 4 ? v : n === 0 ? 0 : 1;
  const load = 1 / (1 / 6 + 1 / 3),
    amps = 6 / (r + load),
    volts = load * amps;
  return { r, load, amps, volts, upper: volts / 6, lower: volts / 3 };
}
export function billState(n, v, p = 1) {
  const hours = n === 0 ? 1 : n === 1 ? v : 5,
    minutes = n < 2 ? 0 : n === 3 ? 12 : v;
  return { hours, minutes, lamp: 0.06 * hours * (n < 2 ? p : 1), heater: (minutes * p) / 60 };
}
export function driveState(n, v, p = 1) {
  if (n >= 3) return { amps: v, force: 0.2 * v * 0.1, angle: (PI * v * p * p) / 3 };
  const dir = n === 1 ? 0 : v;
  // Smooth travel with the needle at zero at both stops. Positive is defined by the meter leads.
  const fraction = dir === 0 ? 1 : (1 - dir * cos(PI * p)) / 2;
  return { dir, fraction, needle: p === 1 ? 0 : dir * sin(PI * p) };
}
export function transformerState(n, v) {
  const turns = n < 3 ? v : n === 3 ? 600 : 300;
  return { turns, volts: (12 * turns) / 600 };
}

function face(b, x, y, z, d, h, c) {
  b.box(x, y, z, d, h, d, c, 1, PI / 2, PI / 2);
}
function meter(b, x, z, reading, color) {
  b.box(x, 0.17, z, 1.66, 0.24, 0.94, navy);
  b.box(x, 0.97, z, 1.54, 1.45, 0.65, color);
  b.box(x, 1.04, z + 0.34, 1.39, 1.06, 0.08, light);
  const point = (r, a) => [x - r * sin(a), 0.66 + r * cos(a)];
  for (let i = -4; i <= 4; i++) {
    const a = i * 0.21;
    b.box(...point(0.76, a), z + 0.401, 0.026, i % 2 ? 0.08 : 0.15, 0.033, navy, -1, a);
  }
  const a = -0.84 * reading;
  b.box(...point(0.34, a), z + 0.44, 0.049, 0.68, 0.044, red, -1, a);
  face(b, x, 0.66, z + 0.48, 0.17, 0.09, navy);
  for (const s of [-1, 1]) face(b, x + s * 0.47, 0.37, z + 0.35, 0.14, 0.13, s < 0 ? red : navy);
}
// Dots trace conventional current. Density encodes relative current on each branch.
function wire(b, x1, z1, x2, z2, p, count, color = navy, y = 0.12) {
  const dx = x2 - x1,
    dz = z2 - z1;
  b.box(
    x1 + dx / 2,
    y,
    z1 + dz / 2,
    Math.hypot(dx, dz) + 0.06,
    0.08,
    0.085,
    color,
    -1,
    0,
    -Math.atan2(dz, dx),
  );
  for (let i = 0; i < count; i++) {
    const u = (p + i / count) % 1;
    b.tube(x1 + dx * u, y + 0.07, z1 + dz * u, 0.104, 0.08, gold);
  }
}
function resistor(b, x, z, c, multiplier = gold) {
  b.box(x, 0.26, z, 1.37, 0.39, 0.51, 'efd3a5');
  for (const dx of [-0.57, -0.27, 0, 0.27, 0.57])
    b.box(
      x + dx,
      0.26,
      z,
      0.09,
      0.41,
      0.53,
      Math.abs(dx) > 0.5 ? steel : dx === 0 ? navy : dx > 0 ? multiplier : c,
    );
}
function cell(b, x) {
  b.box(x, 0.56, -1.02, 1.29, 1, 0.69, navy);
  b.box(x, 1.05, -1.02, 1.31, 0.19, 0.72, gold);
  for (const s of [-1, 1]) {
    b.tube(x + s * 0.42, 1.21, -1.02, 0.26, 0.17, s < 0 ? red : steel);
    b.box(x + s * 0.39, 0.68, -0.66, 0.22, 0.05, 0.04, light);
  }
  b.box(x - 0.39, 0.68, -0.66, 0.05, 0.22, 0.04, light);
}
function ohmBench(b, n, v, p) {
  const { volts } = ohmState(n, v),
    count = Math.round(2 * volts);
  cell(b, -1.96);
  wire(b, -2.38, -1.02, -2.38, 1.19, p, count, red);
  // Break the live path at A. No current dots flow down the ideal voltmeter leads.
  wire(b, -2.38, 1.19, -1.5, 1.19, p, count, red);
  wire(b, -0.56, 1.19, 0.24, 1.19, p, count, teal);
  wire(b, 1.6, 1.19, 2.49, 1.19, p, count, teal);
  for (const sign of [-1, 1]) {
    const x = -1.03 + 0.47 * sign;
    wire(b, x, 1.19, x, 0.85, p, 0, teal);
    b.tube(x, 0.24, 0.85, 0.08, 0.3, teal);
    b.tube(0.92 + sign * 0.47, 0.24, -0.29, 0.08, 0.3, blue);
  }
  wire(b, 2.49, 1.19, 2.49, -1.02, p, count);
  wire(b, 2.49, -1.02, -1.54, -1.02, p, count);
  resistor(b, 0.92, 1.19, '874427', '874427');
  meter(b, -1.03, 0.48, (2 * volts) / 3 - 1, teal);
  for (const s of [-1, 1]) {
    const x = 0.92 + s * 1.03;
    wire(b, x, 1.19, x, -0.32, p, 0, blue);
    wire(b, x, -0.32, 0.92 + s * 0.47, -0.32, p, 0, blue);
    b.tube(x, 0.18, 1.19, 0.2, 0.21, steel);
  }
  meter(b, 0.92, -0.64, (2 * volts) / 3 - 1, blue);
  b.tag(-1.03, 1.98, 0.48, 'A');
  b.tag(0.92, 1.98, -0.64, 'V');
}
function splitCurrent(b, n, v, p) {
  const { amps } = branchState(n, v);
  const phase = (p * amps) / 3;
  cell(b, 0);
  for (const s of [-1, 1]) {
    const x = s * 2.36;
    const c = s < 0 ? red : navy;
    const inner = s * 1.46;
    wire(b, s < 0 ? -0.42 : inner, -0.67, s < 0 ? inner : 0.42, -0.67, phase, 3, c);
    for (const pos of [inner, x]) b.tube(pos, 0.24, -0.68, 0.09, 0.3, c);
    wire(b, x, s < 0 ? -0.68 : 0.13, x, s < 0 ? 0.13 : -0.68, phase, 3, c);
    wire(b, x, s < 0 ? 0.13 : 1.32, x, s < 0 ? 1.32 : 0.13, phase, 2, c);
    b.tube(x, 0.18, 0.13, 0.2, 0.21, steel);
  }
  for (const [z, k, c] of [
    [0.13, 1, blue],
    [1.32, 2, teal],
  ]) {
    wire(b, -2.36, z, -0.66, z, phase, k, c);
    wire(b, 0.66, z, 2.36, z, phase, k, c);
    resistor(b, 0, z, k === 1 ? blue : 'fa8422');
    b.tag(0.94, 0.55, z, k === 1 ? '6 Ω' : '3 Ω');
  }
  meter(b, -1.93, -1.05, (2 * amps) / 3 - 1, teal);
  meter(b, 1.93, -1.05, (2 * amps) / 3 - 1, teal);
  for (const x of [-1.93, 1.93]) b.tag(x, 2.05, -1.05, 'A');
}
function energyBill(b, n, v, p) {
  const { lamp, heater } = billState(n, v, p);
  for (const [x, e, c] of [
    [-1.48, lamp, teal],
    [1.48, heater, red],
  ]) {
    b.box(x, 0.19, -0.2, 2.24, 0.28, 2.06, navy);
    b.box(x, 0.36, -0.2, 2.15, 0.09, 1.96, steel);
    b.box(x, 0.13, 1.25, 2.33, 0.15, 0.38, navy);
    if (e > 0) b.box(x - 1.1 + e * 2.75, 0.225, 1.25, e * 5.5, 0.06, 0.26, c);
  }
  b.tube(-1.48, 0.58, -0.19, 1.18, 0.36, teal);
  for (let i = 0; i < 4; i++)
    b.tube(-1.48, 0.79 + i * 0.082, -0.19, 0.69 - (i % 2) * 0.08, 0.09, i % 2 ? navy : steel);
  const glow = lamp > 0 ? 'ffda63' : 'bdcdd5';
  for (const [y, d, h, top] of [
    [1.27, 0.56, 0.36, 1.87],
    [1.65, 1.05, 0.4, 1.24],
    [1.99, 1.3, 0.28, 0.88],
    [2.22, 1.14, 0.18, 0.55],
    [2.34, 0.62, 0.06, 0.5],
  ])
    b.tube(-1.48, y, -0.19, d, h, glow, top);
  b.box(1.48, 1.27, -0.35, 1.88, 1.76, 0.93, light);
  b.box(1.48, 1.27, 0.15, 1.65, 1.48, 0.11, navy);
  for (let i = 0; i < 5; i++)
    b.box(1.48, 0.74 + 0.26 * i, 0.24, 1.39, 0.108, 0.08, heater > 0 ? 'ff7238' : steel);
  for (let i = -3; i <= 3; i++) b.box(1.48 + 0.2 * i, 1.27, 0.31, 0.029, 1.46, 0.033, steel);
  b.tag(-1.48, 0.53, 0.93, '60 W');
  b.tag(1.48, 0.53, 0.93, '1 kW');
}
function magneticDrive(b, n, v, p) {
  const state = driveState(n, v, p);
  if (n < 3) {
    meter(b, 1.95, -0.99, state.needle, teal);
    for (const side of [-1, 1]) {
      const x = 0.57 + side * 0.64;
      b.box(x, 0.58, 0.6, 0.12, 1.06, 1.52, navy);
      wire(b, x, 0.6, 1.95 + side * 0.47, -0.65, p, 0, side === -1 ? red : navy);
    }
    // Open, horizontal coil with room for the moving magnet.
    for (let i = 0; i < 10; i++) {
      const x = 0.03 + i * 0.12;
      for (const s of [-1, 1]) {
        b.box(x, 1.19 + s * 0.65, 0.6, 0.084, 0.086, 1.37, copper);
        b.box(x, 1.19, 0.6 + s * 0.65, 0.084, 1.3, 0.086, copper);
      }
    }
    const center = -2.02 + 1.81 * state.fraction;
    for (const s of [-1, 1])
      b.box(center + s * 0.47, 1.19, 0.6, 0.94, 0.58, 0.69, s === 1 ? red : blue);
    b.tag(center - 0.52, 1.87, 0.6, 'S');
    return;
  }
  const { angle, amps } = state;
  b.box(0, 0.22, 0, 5.46, 0.35, 2.42, navy);
  for (const s of [-1, 1]) {
    const x = s * 2.05;
    b.box(x, 1.22, 0, 1.03, 1.7, 1.72, s === -1 ? red : blue);
    b.box(x - s * 0.56, 1.43, 0, 0.12, 1.33, 1.64, steel);
    b.tag(x, 2.46, 0, s < 0 ? 'N' : 'S');
  }
  for (const z of [-1.3, 1.26]) {
    b.box(0, 0.87, z, 0.23, 1.45, 0.24, steel);
    b.box(0, 0.13, z, 0.74, 0.17, 0.49, navy);
  }
  face(b, 0, 1.55, 0, 0.19, 3.06, steel);
  for (const s of [-1, 1]) {
    b.box(0, 1.55, s * 0.93, 2.12, 0.13, 0.12, copper, -1, angle);
    b.box(s * cos(angle), 1.55 + s * sin(angle), 0, 0.13, 0.13, 1.87, copper, -1, angle);
    face(b, s * cos(angle), 1.55 + s * sin(angle), 1, 0.24, 0.12, s < 0 ? gold : teal);
  }
  face(b, 0, 1.55, 1.26, 0.53, 0.48, navy);
  b.box(0, 1.55, 1.52, 0.55, 0.11, 0.05, amps ? gold : steel, -1, angle);
}
function turnsRatio(b, n, v, p) {
  const { turns } = transformerState(n, v);
  for (const s of [-1, 1]) {
    b.box(0, 1.47 + s * 1.18, 0, 3.55, 0.39, 0.72, navy);
    b.box(s * 1.49, 1.47, 0, 0.56, 1.98, 0.7, steel);
    b.box(s * 1.49, 0.16, 0, 1.42, 0.22, 1.95, navy);
    const count = s < 0 ? 12 : turns / 50;
    for (let i = 0; i < count; i++)
      b.box(
        s * 1.49,
        1.47 + (i - (count - 1) / 2) * 0.104,
        0,
        1.08,
        0.087,
        1.14,
        s < 0 ? copper : teal,
      );
    for (const h of [-1, 1]) {
      b.box(
        s * 2.24,
        1.47 + h * Math.max(1, count - 1) * 0.052,
        0,
        0.82,
        0.06,
        0.06,
        s < 0 ? copper : teal,
      );
      b.tube(s * 2.65, 1.47 + h * Math.max(1, count - 1) * 0.052, 0, 0.14, 0.084, gold);
    }
    b.tag(s * 1.49, 3.04, 0, String(s < 0 ? 600 : turns));
  }
  // Alternating core flux indicated by a reciprocating line of markers.
  for (let i = -2; i <= 2; i++)
    b.box(i * 0.52 + sin(4 * PI * p) * 0.28, 2.65, 0.39, 0.22, 0.11, 0.06, mint);
}
const models = { ohmBench, splitCurrent, energyBill, magneticDrive, turnsRatio };
export function electricityCampus(angle = 0) {
  return fiveBenchCampus(angle, models, [
    ['ohmBench', 4, 0, -1.65, -1.75, 1],
    ['splitCurrent', 1, 1, 1.65, -1.75, 1],
    ['energyBill', 3, 0, 0, 0, 1],
    ['magneticDrive', 3, 3, -1.65, 1.75, 0.44],
    ['turnsRatio', 1, 300, 1.65, 1.75, 1],
  ]);
}
export function electricityModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.49);
  models[id](b, n, v, p);
  const lift = id === 'turnsRatio' ? 0.35 : 0.16;
  for (const part of b.parts) part[1] -= lift;
  for (const pin of b.pins) pin[1] += lift * 84.87;
  return labelledBench(b);
}
// While a question is open (asking), the value it asks for shows as “?”.
export function electricityView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'ohmBench') {
    const { volts, mA } = ohmState(n, v);
    const x = 39 + 5 * mA,
      y = 60 - 16 * volts;
    return {
      title,
      content: `<svg class="sfScale" viewBox="0 0 360 78" role="img" aria-label="${volts} V, ${mA} mA" font-size="12" fill="#193954">
 <path d="M39 6V60H210" fill="none" stroke="#193954"/>
 <text x="6" y="14">V</text><text x="21" y="64">0</text><text x="211" y="74">mA</text>
 ${[1, 2, 3].map((i) => `<path d="M39 ${60 - 16 * i}h${50 * i}v${16 * i}" fill="none" stroke="#94a8bd" stroke-dasharray="3 3"/><text x="21" y="${64 - 16 * i}">${i}</text><text x="${32 + 50 * i}" y="75">${i * 10}</text>`).join('')}
 <path d="M39 60L${x} ${y}" stroke="#098883" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4" fill="#e0790e"/>
 <text x="255" y="29">V = ${volts} V</text><text x="255" y="51">I = ${mA} mA</text></svg>`,
    };
  }
  if (id === 'splitCurrent') {
    const { r, amps, volts, upper, lower } = branchState(n, v);
    if (n === 3)
      return show(
        ['6 Ω', asking ? '?' : upper.toFixed(2) + ' A'],
        ['3 Ω', asking ? '?' : lower.toFixed(2) + ' A'],
        ['Σ I', amps.toFixed(2) + ' A'],
      );
    return show(
      ['r', r + ' Ω'],
      ['I', amps.toFixed(2) + ' A'],
      ['V', n === 2 && asking ? '?' : volts.toFixed(2) + ' V'],
    );
  }
  if (id === 'energyBill') {
    const { lamp, heater } = billState(n, v, p);
    return show(['60 W', lamp.toFixed(3) + ' kWh'], ['1 kW', heater.toFixed(3) + ' kWh']);
  }
  if (id === 'magneticDrive') {
    const state = driveState(n, v, p);
    const settled = asking && n === 1 ? '?' : '0';
    if (n < 3)
      return show(
        [
          t('Motion', 'චලිතය'),
          state.dir === 0
            ? t('Still', 'නිශ්චලයි')
            : state.dir > 0
              ? t('In', 'ඇතුළට')
              : t('Out', 'පිටතට'),
        ],
        [t('During pass', 'ගමනේදී'), state.dir === 0 ? settled : state.dir > 0 ? '→' : '←'],
        [t('At rest', 'නැවතුණු විට'), settled],
      );
    return show(
      ['I', state.amps + ' A'],
      ['B', '0.20 T'],
      ['|F|', Math.abs(state.force).toFixed(2) + ' N'],
    );
  }
  const { turns, volts } = transformerState(n, v);
  return show(['Vp', '12 V AC'], ['Ns / Np', turns + ' / 600'], ['Vs', volts + ' V AC']);
}
