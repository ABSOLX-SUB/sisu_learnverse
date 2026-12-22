import { bench, labelledBench } from '../bst/bench.js';
import { ink, leaf, lime, pine, gold, white, sky, teal, soil, steel } from './field.js';
import { before, after, gap } from './greenhouse.js';

const mint = '77e9c5',
  porcelain = 'edf6e9',
  amber = 'ff984d',
  cladding = '258d86',
  coral = 'ed482a',
  blue = '158ec7';
const { sin, cos, PI } = Math;
export function ventState(n, v, p = 1) {
  const paired = n === 0 ? (v === 1 ? p : 0) : 1;
  const opening = n < 2 ? 0 : n === 2 ? (v * p) / 100 : 1;
  // Keep the guide's two measurements separate from the animated vent position.
  const reading =
    paired < 1 || (opening > 0 && opening < 1) ? null : opening === 1 ? after : before;
  return { paired, opening, reading, answer: Math.round(v * p) };
}

function tomato(b, x, z, h) {
  const y = 0.64;
  b.tube(x, y + h / 2, z, 0.054, h, pine);
  for (let j = 0; j < 6; j++) {
    const a = j * 2.4,
      h1 = y + h * (0.25 + j * 0.127);
    const radius = 0.18 - 0.009 * j;
    b.box(
      x + radius * cos(a),
      h1,
      z - radius * sin(a),
      0.38 - j * 0.021,
      0.065,
      0.164,
      j % 3 === 0 ? lime : leaf,
      -1,
      0.42,
      a,
    );
  }
  for (let j = 0; j < 3; j++) {
    const dx = x + (j - 1) * 0.135,
      dy = y + h * 0.63 + (j % 2) * 0.153,
      dz = z + 0.124;
    b.tube(dx, dy, dz, 0.166, 0.139, j === 0 ? 'fa8a24' : coral, 0.94);
    b.tube(dx, dy + 0.076, dz, 0.106, 0.041, pine, 0.45);
  }
}
function thermometer(b, x, z, level, color) {
  const y = 1.29 + level;
  b.tube(x, 0.35, z, 0.432, 0.105, ink);
  b.tube(x, (y + 0.12) / 2, z, 0.074, y - 0.61, steel);
  b.tube(x, y, z, 0.16, 0.53, color);
  for (let i = -2; i <= 2; i++) b.tube(x, y + i * 0.095, z, 0.372, 0.046, porcelain, 0.83);
  b.tube(x, y + 0.276, z, 0.479, 0.086, color, 0.71);
}
function arrow(b, x, y, z, a, c, size) {
  b.box(x, y, z, 0.534 * size, 0.089, 0.1, c, -1, a);
  for (const s of [-1, 1]) {
    const tip = a + s * 0.647;
    b.box(
      x + 0.262 * size * cos(a) - 0.127 * size * cos(tip),
      y + 0.262 * size * sin(a) - 0.127 * size * sin(tip),
      z,
      0.305 * size,
      0.09,
      0.115,
      c,
      -1,
      tip,
    );
  }
}

function house(b, state) {
  const { opening, paired } = state;
  b.box(0, 0.026, 0, 6.92, 0.33, 3.98, ink);
  b.box(0, 0.191, 0, 6.947, 0.093, 4.005, steel);
  b.box(0, 0.274, 0, 6.84, 0.105, 3.914, 'a6cc63');
  b.box(-0.78, 0.37, 0, 4.63, 0.1, 3.31, 'c9e1da');
  // A paved path joins the two raised beds to the measuring station.
  for (let i = 0; i < 10; i++) b.box(-2.689 + i * 0.602, 0.432, 0, 0.561, 0.05, 0.561, porcelain);
  for (const s of [-1, 1]) {
    b.box(-0.832, 0.507, s * 0.85, 3.888, 0.199, 0.799, 'a86030');
    b.box(-0.832, 0.616, s * 0.85, 3.742, 0.052, 0.684, soil);
    for (let i = 0; i < 5; i++) {
      if (s === 1 && i === 2) continue;
      tomato(b, -2.31 + i * 0.74, s * 0.847, 0.922 + 0.137 * sin(i + s));
    }
  }
  thermometer(b, -0.831, 0.859, 0, coral);
  thermometer(b, 2.38, 0.841, 0.754 * (1 - paired), blue);
  // Three glazed bays, with low inlets on both ends.
  const centre = -0.78,
    half = 2.181,
    span = 1.49,
    eaves = 2.05,
    ridge = 2.91;
  const slope = Math.atan2(ridge - eaves, span),
    len = Math.hypot(span, ridge - eaves);
  for (const side of [-1, 1]) {
    const z = side * span;
    for (const x of [centre - half, centre - 1.19, centre + 1.19, centre + half]) {
      b.box(x, 1.249, z, 0.084, 1.683, 0.089, cladding);
      b.box(x, 0.49, z, 0.144, 0.179, 0.145, ink);
    }
    b.box(centre, 1.25, z, half * 2, 1.588, 0.026, sky, -1, 0, 0, 0.105);
    for (const y of [0.51, eaves]) b.box(centre, y, z, half * 2 + 0.105, 0.112, 0.103, cladding);
    const x = centre + side * half;
    b.box(x, 1.51, 0, 0.038, 1.075, 2.956, sky, -1, 0, 0, 0.154);
    b.box(x, 1.227, 0, 0.07, 1.59, 0.638, sky, -1, 0, 0, 0.127);
    for (const t of [-1, 1]) {
      b.box(x, 1.21, t * 0.36, 0.079, 1.657, 0.065, teal);
      b.box(
        x,
        0.746 + 0.2425 * opening,
        t * 0.914,
        0.059,
        0.485 * (1 - opening) + 0.02,
        1.034,
        cladding,
      );
      b.box(x, 0.995, t * 0.914, 0.085, 0.084, 1.1, steel);
    }
    b.box(x, eaves, 0, 0.105, 0.081, span * 2, teal);
    b.box(x, (eaves + ridge) / 2, 0, 0.075, ridge - eaves, 0.071, teal);
    for (const s of [-1, 1])
      b.box(
        x,
        (eaves + ridge) / 2,
        (s * span) / 2,
        len,
        0.087,
        0.082,
        cladding,
        -1,
        -s * slope,
        -PI / 2,
      );
  }
  b.box(centre, ridge, 0, 4.55, 0.111, 0.142, ink);
  function roof(x, width, side, a, hinged) {
    const y = ridge + (sin(a) * len) / 2,
      z = (side * cos(a) * len) / 2;
    b.box(x, y, z, len, 0.053, width, sky, -1, a, (-side * PI) / 2, 0.23);
    for (const s of [-1, 1]) {
      b.box(
        x + (s * width) / 2,
        y,
        z,
        len,
        0.068,
        0.074,
        hinged ? gold : steel,
        -1,
        a,
        (-side * PI) / 2,
      );
    }
    b.box(x, 2 * y - ridge, z * 2, width, 0.083, 0.095, hinged ? gold : cladding);
  }
  roof(centre, half * 2, -1, -slope, false);
  for (const s of [-1, 1]) {
    const w = half - 1.19;
    roof(centre + s * (1.19 + w / 2), w, 1, -slope, false);
    b.box(centre + s * 1.041, ridge + 0.057, 0, 0.253, 0.123, 0.191, gold);
  }
  roof(centre, 2.36, 1, -slope + opening * 0.798, true);

  if (opening > 0) {
    // Warm air exits through the raised roof, cooler air enters below.
    for (const i of [-1, 0, 1]) {
      arrow(
        b,
        centre + i * 0.749,
        2.32 + opening * 0.63 + (i === 0 ? 0.17 : 0),
        1.87,
        PI / 2,
        amber,
        opening,
      );
    }
    arrow(b, 2.05 - 0.177 * opening, 0.783, -0.92, PI, blue, opening);
    arrow(b, 1.86 - 0.234 * opening, 0.783, 0.895, PI, blue, opening);
  }
  // A freestanding ten-division gauge follows the student's dial.
  b.box(2.594, 0.403, -0.984, 0.886, 0.147, 0.614, teal);
  b.box(2.594, 1.234, -0.984, 0.729, 1.617, 0.278, ink);
  b.box(2.594, 2.08, -0.984, 0.79, 0.107, 0.339, teal);
  for (let j = 0; j < 10; j++) {
    b.box(
      2.594,
      0.577 + 0.149 * j,
      -0.831,
      0.522,
      0.107,
      0.05,
      j < state.gauge ? state.tint : '456277',
    );
  }
}
function dial(n, state) {
  return {
    ...state,
    gauge: n === 0 ? 0 : n === 2 ? state.opening * 10 : state.answer,
    tint: n === 2 ? sky : gold,
  };
}

export function greenhouseCampus(angle = 0) {
  const b = bench(angle + 0.23, true);
  house(b, dial(2, ventState(2, 100)));
  b.tag(-0.779, 2.28, 0.541, '1');
  return labelledBench(b);
}

function display(canvas, n, state, t = (a) => a) {
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(canvas.width / 840, canvas.height / 640);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  function label(value, x, y, size, c, w) {
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.fillStyle = '#' + c;
    ctx.fillText(value, x, y, w);
  }
  ctx.fillStyle = '#' + ink;
  ctx.beginPath();
  ctx.roundRect(42, 24, 756, 143, 23);
  ctx.fill();
  const { reading, opening, answer } = state;
  const values =
    n === 4
      ? [
          [t('First gap', 'මුල් වෙනස'), gap(before) + ' °C', amber],
          [t('New gap', 'නව වෙනස'), gap(after) + ' °C', sky],
          [t('Reduction', 'අඩුව'), answer + ' °C', mint],
        ]
      : [
          [t('Inside', 'ඇතුළත'), reading ? reading.inside + ' °C' : '—', amber],
          [t('Outside', 'පිටත'), reading ? reading.outside + ' °C' : '—', sky],
          n === 2
            ? [t('Vent', 'විවරය'), Math.round(opening * 100) + '%', mint]
            : n === 0
              ? [
                  t('Height', 'උස'),
                  state.paired === 1 ? t('Equal', 'සමානයි') : t('Unequal', 'අසමානයි'),
                  mint,
                ]
              : [t('Your gap', 'ඔබේ වෙනස'), answer + ' °C', mint],
        ];
  for (const [i, [title, value, c]] of values.entries()) {
    const x = 168 + i * 252;
    label(title, x, 63, 29, white, 222);
    label(value, x, 117, 47, c, 221);
  }
  ctx.restore();
}

export function greenhouseModel(id, n, v, angle = 0, p = 1) {
  const state = dial(n, ventState(n, v, p));
  const b = bench(angle + 0.28, true);
  house(b, state);
  // Reserve a fixed header for the two thermometers in every rotation.
  const yaw = angle - 0.38;
  const scale = Math.abs(sin(yaw)) < 0.4 ? 0.796 : 0.69;
  // Leave clearance for the raised hatch when it rotates behind the ridge.
  const offset = 1.25 + 0.169 * Math.max(0, -cos(yaw));
  for (const part of b.parts) {
    for (let i = 0; i < 6; i++) part[i] *= scale;
    part[1] -= offset;
  }
  return { parts: b.parts, pins: [], lettering: (canvas, t) => display(canvas, n, state, t) };
}

export function greenhouseView(id, n, v, t, course, p = 1) {
  const { reading, opening, answer } = ventState(n, v, p);
  const pairs =
    n === 4
      ? [
          [t('Before', 'පෙර'), gap(before) + ' °C'],
          [t('After', 'පසු'), gap(after) + ' °C'],
          [t('Reduction', 'අඩුව'), answer + ' °C'],
        ]
      : n === 2
        ? [
            [t('Opening', 'විවරය'), Math.round(opening * 100) + '%'],
            [
              t('Air exchange', 'වායු හුවමාරුව'),
              opening ? t('Venting', 'වාතය ගලයි') : t('Closed', 'වසා ඇත'),
            ],
          ]
        : [
            [t('Inside', 'ඇතුළත'), reading ? reading.inside + ' °C' : '—'],
            [t('Outside', 'පිටත'), reading ? reading.outside + ' °C' : '—'],
          ];
  return {
    title: course.steps[n].label,
    content: pairs.map(([k, x]) => '<span>' + k + '<b>' + x + '</b></span>').join(''),
  };
}
