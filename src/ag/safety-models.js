import { bench, labelledBench } from '../bst/bench.js';
import { produceBench, blend } from './produce-bench.js';
import {
  ink,
  earth,
  soil,
  grass,
  pine,
  leaf,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
} from './field.js';
import { cow } from './livestock-models.js';
import { register, safetyCourse } from './safety.js';

const steps = safetyCourse((a) => a).farmHazards.steps;
const mint = '56e1ab',
  wood = 'd08442',
  slate = '365669';
const locations = [
  [-1.55, -0.31],
  [-1.55, 1.93],
  [1.55, 1.93],
  [2.11, -0.69, 1.47],
];
// Scrubbing affects only the current control. Earlier decisions remain on the map.
function stage(n, v, p) {
  const k = v === steps[n].answer ? p : 0;
  const at = (i) => (n > i ? 1 : n === i ? k : 0);
  return { at, done: Math.min(4, n + Number(k === 1)), k };
}
function drive(b, guard, check) {
  b.box(-1.55, 0.47, -1.22, 2.18, 0.17, 1.16, ink);
  b.box(-1.55, 0.865, -1.38, 1.93, 0.73, 0.72, teal);
  for (let i = 0; i < 9; i++) b.box(-2.35 + i * 0.15, 1.24, -1.38, 0.065, 0.1, 0.63, '37b2a2');
  b.box(-0.89, 1.28, -1.38, 0.45, 0.12, 0.53, ink);
  b.tube(-0.89, 1.38, -1.38, 0.22, 0.115, red);
  // Stopped pulleys face the viewer. The cover rises over the whole belt.
  for (const x of [-2.11, -0.99]) {
    for (const [z, d, h, c] of [
      [-1, 0.64, 0.22, ink],
      [-0.88, 0.526, 0.04, red],
      [-0.84, 0.245, 0.07, steel],
      [-0.8, 0.115, 0.038, ink],
    ])
      b.box(x, 0.897, z, d, h, d, c, 1, Math.PI / 2, Math.PI / 2);
  }
  for (const y of [0.598, 1.196]) b.box(-1.55, y, -0.97, 1.12, 0.046, 0.116, ink);
  if (guard > 0) {
    b.box(-1.55, 0.51 + 0.39 * guard, -0.735, 2, 0.78 * guard, 0.106, gold);
    for (const s of [-1, 1])
      b.box(-1.55 + s * 0.985, 0.51 + 0.39 * guard, -0.89, 0.068, 0.78 * guard, 0.36, gold);
    b.box(-1.55, 0.51 + 0.78 * guard, -0.89, 2.06, 0.065, 0.43, gold);
    for (let i = -3; i <= 3; i++)
      b.box(
        -1.55 + i * 0.135,
        0.51 + 0.39 * guard,
        -0.676,
        0.064,
        0.38 * guard,
        0.026,
        ink,
        -1,
        -0.28,
      );
    for (const s of [-1, 1])
      b.box(
        -1.55 + s * 0.8,
        0.51 + 0.39 * guard,
        -0.66,
        0.194,
        0.24 * guard,
        0.04,
        blend(slate, mint, check),
      );
  }
}
function walkway(b, closure, drain) {
  for (let i = 0; i < 5; i++)
    for (let j = 0; j < 3; j++)
      b.box(-2.61 + 0.527 * i, 0.381, 0.55 + j * 0.526, 0.506, 0.076, 0.508, 'd8d3bf');
  const wet = 1 - Math.max(0, closure * 2 - 1);
  if (wet > 0) {
    for (const [x, z, d] of [
      [-1.6, 1, 0.89],
      [-1.15, 1.14, 0.615],
      [-1.94, 1.22, 0.54],
      [-1.18, 0.6, 0.15],
      [-2.26, 0.93, 0.19],
    ]) {
      b.tube(x, 0.436, z, d * wet, 0.028, water);
      b.tube(x, 0.454, z, d * wet * 0.83, 0.012, sky);
    }
    b.box(-1.62, 0.469, 1.1, 0.44 * wet, 0.012, 0.061, white);
  }
  const h = Math.min(closure * 2, 1);
  if (h)
    for (const x of [-2.66, -0.47]) {
      for (const z of [0.45, 1.68]) {
        b.box(x, 0.454, z, 0.26, 0.074, 0.242, ink);
        b.box(x, 0.47 + h * 0.284, z, 0.07, 0.568 * h, 0.07, slate);
      }
      b.box(x, 0.47 + 0.48 * h, 1.07, 0.095, 0.246 * h, 1.39, white);
      for (let i = -2; i <= 2; i++)
        b.box(x, 0.47 + 0.48 * h, 1.07 + 0.26 * i, 0.11, 0.247 * h, 0.136, red);
    }
  b.box(-1.55, 0.396, 2, 2.61, 0.062, 0.23, slate);
  for (let i = -8; i <= 8; i++) b.box(-1.55 + i * 0.148, 0.44, 2, 0.052, 0.03, 0.23, steel);
  for (let i = 0; i < 5; i++) {
    if (drain < 1) b.tube(-1.96 + 0.21 * i, 0.486, 2, 0.251 * (1 - drain), 0.098, soil);
    if (drain > 0) b.box(-2.67 + 0.46 * i + 0.34 * drain, 0.47, 2, 0.26, 0.036, 0.124, sky);
  }
}
function pen(b, k) {
  b.box(1.56, 0.37, 0.87, 2.64, 0.07, 1.28, 'b6d767');
  cow(b, 1.21, 0.406, 0.85, 0.624);
  for (const x of [0.32, 2.79]) {
    for (const z of [0.33, 1.46]) b.box(x, 0.733, z, 0.093, 0.709, 0.095, wood);
    for (const y of [0.59, 0.82]) b.box(x, y, 0.91, 0.065, 0.078, 1.15, wood);
  }
  for (const y of [0.59, 0.82]) {
    b.box(1.55, y, 0.33, 2.47, 0.078, 0.064, wood);
    b.box(0.65, y, 1.46, 0.653, 0.078, 0.064, wood);
    if (k) b.box(2.79 - 0.91 * k, y, 1.46, 1.82 * k, 0.08, 0.07, teal);
  }
  b.box(0.98, 0.743, 1.46, 0.095, 0.69, 0.095, wood);
  b.box(1.55, 0.365, 1.89, 2.64, 0.061, 0.47, blend('e4c587', teal, k));
  for (let i = 0; i < 6; i++) b.box(0.46 + 0.388 * i, 0.407, 1.9, 0.24, 0.02, 0.068, white);
  // Basin, tap and soap dispenser beside the exit.
  b.box(2.46, 0.648, 0.94, 0.46, 0.5, 0.398, teal);
  b.box(2.46, 0.895, 0.94, 0.59, 0.134, 0.52, white);
  b.box(2.46, 0.971, 0.98, 0.432, 0.026, 0.31, sky);
  b.tube(2.49, 1.081, 0.756, 0.068, 0.25, steel);
  b.box(2.49, 1.201, 0.862, 0.067, 0.065, 0.256, steel);
  b.tube(2.251, 1.047, 0.79, 0.111, 0.194, gold);
  b.box(2.251, 1.158, 0.79, 0.074, 0.06, 0.089, ink);
}
function store(b, k) {
  b.box(1.56, 0.411, -1.14, 2.31, 0.156, 1.364, slate);
  b.box(1.56, 1.011, -1.716, 2.16, 1.139, 0.1, soil);
  for (const x of [0.524, 2.596]) b.box(x, 1.011, -1.14, 0.115, 1.139, 1.21, earth);
  b.box(1.56, 1.591, -1.14, 2.39, 0.15, 1.494, red);
  for (let i = -5; i <= 5; i++) b.box(1.56 + i * 0.206, 1.68, -1.14, 0.052, 0.046, 1.488, 'f38a4c');
  for (const y of [0.5, 1.01]) {
    b.box(1.56, y, -1.088, 2, 0.075, 0.79, wood);
    for (let i = 0; i < 4; i++) {
      const x = 0.859 + i * 0.47;
      b.tube(x, y + 0.205, -0.954, 0.29, 0.339, i % 2 ? gold : sky);
      b.tube(x, y + 0.386, -0.954, 0.155, 0.084, ink);
      b.box(x, y + 0.21, -0.814, 0.184, 0.149, 0.017, white);
      b.box(x, y + 0.21, -0.797, 0.082, 0.082, 0.013, red, -1, 0.785);
    }
  }
  if (k > 0) {
    const h = Math.min(1, k * 1.25);
    b.box(1.56, 1.56 - 0.535 * h, -0.513, 2.074, 1.07 * h, 0.108, 'ed9c2d');
    for (let i = 0; i < 6; i++)
      b.box(1.56, 1.56 - (i + 0.5) * 0.172 * h, -0.445, 2.04, 0.035 * h, 0.052, gold);
    if (k > 0.8) {
      const y = 1.19 - (k - 0.8) * 1.1;
      for (const x of [1.46, 1.66]) b.box(x, y + 0.147, -0.358, 0.064, 0.22, 0.069, ink);
      b.box(1.56, y + 0.26, -0.358, 0.264, 0.058, 0.066, ink);
      b.box(1.56, y, -0.36, 0.396, 0.31, 0.103, teal);
      b.box(1.56, y, -0.297, 0.069, 0.13, 0.035, white);
    }
  }
}
function farm(b, { at }, tag) {
  b.box(0, 0.072, 0, 6.19, 0.345, 4.61, ink);
  b.box(0, 0.268, 0, 6.23, 0.094, 4.65, 'b9d6d7');
  b.box(0, 0.327, 0, 6.12, 0.067, 4.54, grass);
  b.box(0, 0.365, 0, 0.343, 0.03, 4.5, 'efdfb7');
  b.box(0, 0.365, 0, 6.09, 0.03, 0.335, 'efdfb7');
  for (const x of [-2.82, -0.37, 0.335, 2.85]) {
    b.tube(x, 0.553, -1.927, 0.105, 0.43, earth);
    for (let j = 0; j < 2; j++)
      b.tube(x, 0.817 + 0.289 * j, -1.927, 0.515 - 0.134 * j, 0.654, j ? leaf : pine, 0.06);
  }
  drive(b, at(1), at(4));
  walkway(b, at(0), at(5));
  pen(b, at(3));
  store(b, at(2));
  if (tag) locations.forEach(([x, z, y = 0.485], i) => tag(x, y, z, 'ABCD'[i]));
}
export function safetyCampus(angle = 0) {
  const b = bench(angle + 0.39, true);
  farm(b, stage(0, -1, 0));
  b.tag(0, 0.4, 0, '1');
  return labelledBench(b);
}
export function safetyModel(id, n, v, angle = 0, p = 1) {
  const s = stage(n, v, p);
  return produceBench(
    angle,
    0.19,
    (b, tag) => farm(b, s, n < 4 ? tag : null),
    (t) => [
      [t('Hazards mapped', 'හඳුනාගත් අනතුරු'), s.done + ' / 4'],
      [
        t('Safety plan', 'ආරක්ෂක සැලැස්ම'),
        n < 4
          ? s.done > n
            ? 'ABCD'[steps[n].answer] + ' ✓'
            : t('Find the site', 'ස්ථානය සොයන්න')
          : n === 4
            ? t('Guard check', 'ආවරණ පරීක්ෂාව')
            : t('Drainage', 'ජලවහනය'),
      ],
    ],
  );
}
export function safetyView(id, n, v, t, course, p = 1) {
  const { k, done } = stage(n, v, p);
  const text = (s) => t(...s.split('~'));
  const block = (a, b) => '<span>' + a + '<b>' + b + '</b></span>';
  const title = course.steps[n].label;
  if (n < 4) {
    const [, hazard, people, control] = register[steps[n].answer].map(text);
    return {
      title,
      content:
        block(t('Hazard', 'අනතුර'), hazard) +
        block(t('At risk', 'අවදානමට ලක්වන අය'), people) +
        block(t('Action', 'පියවර'), done > n ? control : '—'),
    };
  }
  const rows = register.map(([place, hazard, people, control, owner], i) => {
    const action =
      i === 1 && n === 5 && k === 1 ? t('Restore drainage', 'ජලවහනය සකසන්න') : text(control);
    const who = i === 0 && n === 4 && k < 1 ? '?' : text(owner);
    return (
      '<tr><th scope="row">' +
      place[0] +
      '</th><td>' +
      text(hazard) +
      '<br>' +
      text(people) +
      '</td><td>' +
      action +
      '<br>' +
      who +
      '</td></tr>'
    );
  });
  return {
    title,
    content:
      '<table class="agPlan"><thead><tr><th scope="col">' +
      t('Site', 'තැන') +
      '</th><th scope="col">' +
      t('Hazard / At risk', 'අනතුර / කාටද') +
      '</th><th scope="col">' +
      t('Action / In charge', 'පියවර / වගකීම') +
      '</th></tr></thead><tbody>' +
      rows.join('') +
      '</tbody></table>',
  };
}
