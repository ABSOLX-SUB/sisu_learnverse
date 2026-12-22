import { produceBench, produceCampus, blend, tomato } from './produce-bench.js';
import { ink, leaf, pine, gold, white, soil, steel, teal, sky } from './field.js';
import {
  jobs,
  postharvestCourse,
  harvest,
  fieldLoss,
  loaded,
  transitLoss,
  delivered,
  totalLoss,
} from './postharvest.js';
const course = postharvestCourse((a) => a);
const amber = 'ed8c28',
  yellow = 'ffdf42',
  dark = '122737',
  mint = '6fe6b9',
  coral = 'ef6843';

function state(id, n, v, p) {
  const q = course[id].steps[n];
  const k = q.dial || v === q.answer ? p : 0;
  const value = q.dial ? Math.round((v * p) / q.dial.step) * q.dial.step : v;
  return { n, k, value: +value.toFixed(1) };
}

function stand(b, x, rise, c) {
  b.tube(x, 0.36 + rise / 2, 0, 1.79, 0.2 + rise, ink);
  b.tube(x, 0.49 + rise, 0, 1.8, 0.08, c);
  b.tube(x, 0.55 + rise, 0, 1.7, 0.06, white);
}

// Follow the centreline of a curved fruit, tapering each end.
function banana(b, x, y, z, full, ripe) {
  const c = blend(full ? '74b937' : '438d36', yellow, ripe);
  const point = (t) => [x + 1.26 * t - 0.63, y + 0.45 * (2 * t - 1) ** 2 + 0.08 * t];
  const width = (t) => (full ? 0.42 : 0.28) * (0.51 + 0.49 * Math.sin(Math.PI * t) ** 0.56);
  for (let j = 0; j < 16; j++) {
    const a = j / 16,
      d = (j + 1) / 16,
      [ax, ay] = point(a),
      [dx, dy] = point(d);
    const w = width(a);
    b.box(
      (ax + dx) / 2,
      (ay + dy) / 2,
      z,
      w,
      Math.hypot(dx - ax, dy - ay) + 0.05,
      w,
      c,
      width(d) / w,
      Math.atan2(dy - ay, dx - ax) - Math.PI / 2,
    );
  }
  b.box(x - 0.686, y + 0.51, z, 0.139, 0.16, 0.139, soil, 0.76, 0.59);
  b.box(x + 0.69, y + 0.662, z, 0.166, 0.338, 0.166, blend(pine, 'b6ac30', ripe), 0.76, -0.39);
  b.box(x + 0.756, y + 0.824, z, 0.127, 0.046, 0.127, soil, 1, -0.39);
}

function pineapple(b, x, y, ready) {
  const rind = ready ? 'e69323' : '78a034',
    eye = ready ? 'ffcf49' : 'b8d651';
  b.tube(x, y + 0.13, 0, 0.87, 0.26, rind, 1.34);
  b.tube(x, y + 0.61, 0, 1.17, 0.72, rind);
  b.tube(x, y + 1.08, 0, 1.17, 0.24, rind, 0.77);
  for (let j = 0; j < 5; j++) {
    const r = j === 0 || j === 4 ? 0.541 : 0.58;
    for (let i = 0; i < 11; i++) {
      const a = ((i + (j % 2) * 0.5) * Math.PI * 2) / 11;
      b.box(
        x + r * Math.sin(a),
        y + 0.156 + j * 0.222,
        r * Math.cos(a),
        0.205,
        0.205,
        0.074,
        eye,
        -1,
        Math.PI / 4,
        a,
      );
    }
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 7; i++) {
      const a = (i * Math.PI * 2) / 7 + j * 0.6,
        r = 0.334 - j * 0.13;
      b.box(
        x + r * Math.cos(a),
        y + 1.37 + 0.09 * j,
        -r * Math.sin(a),
        0.22,
        0.68 + 0.08 * j,
        0.22,
        [pine, leaf, '70ac32'][j],
        0.025,
        -1.12 + j * 0.43,
        a,
      );
    }
}

function market(b, { n, k }, tag) {
  if (n < 3) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.971,
        rise = (n === 0 && i === 1) || (n === 1 && i === 2) ? 0.31 * k : 0;
      stand(b, x, rise, [sky, mint, gold][i]);
      const ripe = i === 2 ? 1 : i === 1 && n === 2 ? k : 0;
      for (let j = 0; j < 3; j++) {
        const y = (i ? 0.78 : 0.71) + rise + (j === 2 ? (i ? 0.351 : 0.21) : 0);
        banana(b, x, y, [0.224, -0.224, 0][j], i !== 0, ripe);
      }
      tag(x, 0.43 + rise, 0.99, 'ABC'[i]);
    }
  } else {
    for (let i = 0; i < 2; i++) {
      const x = i ? 1.4 : -1.4,
        rise = (n === 3 ? i : 1 - i) * 0.25 * k;
      stand(b, x, rise, i ? gold : mint);
      pineapple(b, x, 0.58 + rise, i);
      tag(x, 0.43 + rise, 1, 'AB'[i]);
    }
  }
}

function crate(b, x, y, z) {
  b.box(x, y + 0.05, z, 1.62, 0.1, 1.49, teal);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1])
      b.box(x + side * 0.749, y + 0.4, z + end * 0.68, 0.122, 0.8, 0.129, teal);
    for (let j = 0; j < 3; j++) {
      b.box(x, y + 0.18 + j * 0.25, z + side * 0.705, 1.6, 0.142, 0.082, teal);
      b.box(x + side * 0.769, y + 0.18 + j * 0.25, z, 0.082, 0.142, 1.44, teal);
    }
  }
  for (let i = 0; i < 4; i++)
    tomato(b, x + (i % 2 ? 0.344 : -0.344), y + 0.36, z + (i < 2 ? 0.319 : -0.319), i);
}

function truck(b, x, z, stack) {
  b.box(x, 0.98, z, 3.71, 0.228, 1.55, dark);
  b.box(x - 0.64, 1.119, z, 2.52, 0.118, 1.61, steel);
  b.box(x + 1.22, 1.316, z, 1.35, 0.565, 1.56, 'ee9229');
  b.box(x + 1.11, 1.846, z, 1.134, 0.536, 1.5, '285169');
  b.box(x + 1.11, 2.155, z, 1.256, 0.118, 1.601, gold);
  b.box(x + 1.949, 1.055, z, 0.21, 0.162, 1.64, steel);
  b.box(x + 1.909, 1.28, z, 0.064, 0.281, 0.77, ink);
  for (const s of [-1, 1]) {
    b.box(x + 1.918, 1.365, z + 0.565 * s, 0.082, 0.178, 0.302, white);
    b.box(x + 0.624, 1.844, z + s * 0.741, 0.158, 0.531, 0.047, gold);
    b.box(x + 1.59, 1.844, z + s * 0.741, 0.135, 0.532, 0.048, gold);
    b.box(x + 0.86, 1.453, z + 0.79 * s, 0.201, 0.055, 0.045, ink);
    b.box(x + 1.61, 1.885, z + s * 0.864, 0.12, 0.224, 0.226, ink);
    for (const dx of [-1.14, 1.22]) {
      for (const [r, w, off, c] of [
        [0.92, 0.352, 0.671, dark],
        [0.54, 0.079, 0.858, steel],
        [0.24, 0.06, 0.919, ink],
      ])
        b.box(x + dx, 0.766, z + s * off, r, w, r, c, 1, Math.PI / 2, Math.PI / 2);
    }
  }
  crate(b, x - 0.667, 1.18, z);
  if (stack !== null) crate(b, x - 0.667, 1.98 + 0.39 * (1 - stack), z);
}

function delivery(b, { n, value, k }) {
  b.box(0, 0.282, -0.269, 6.09, 0.047, 2.16, '505d66');
  for (let i = -4; i <= 4; i++) b.box(0.665 * i, 0.314, 0.59, 0.399, 0.02, 0.048, white);
  const travel = n < 2 ? Math.min(1, value / (n === 0 ? harvest : loaded)) : 1;
  truck(b, -0.85 + 1.54 * travel, -0.302, n === 5 ? k : null);
  // A narrow bar behind the student's estimate records the reference mass.
  const base = n === 4 ? loaded : harvest;
  const kg = n < 3 ? value : n < 5 ? (value * base) / 100 : delivered;
  const bar = (left, mass, y, z, c) => {
    if (mass > 0)
      b.box(-2.84 + ((left + mass / 2) * 5.68) / base, y, z, (5.68 * mass) / base, 0.093, 0.225, c);
  };
  b.box(0, 0.348, 1.06, 5.86, 0.151, 0.64, ink);
  if (n === 4) bar(0, loaded, 0.477, 0.919, sky);
  else {
    bar(0, n === 0 ? harvest : loaded, 0.477, 0.919, sky);
    if (n > 0) bar(loaded, fieldLoss, 0.477, 0.919, amber);
  }
  bar(0, kg, 0.479, 1.196, n >= 2 && n <= 4 ? coral : mint);
  if (n === 5) {
    bar(delivered, transitLoss, 0.479, 1.196, coral);
    bar(loaded, fieldLoss, 0.479, 1.196, amber);
  }
}

const scenes = { marketRipeness: market, tomatoDelivery: delivery };
export function postharvestCampus(angle = 0) {
  return produceCampus(
    angle - 0.35,
    [
      [0, 1.42, 0.87],
      [0, -1.445, 0.88, -0.4],
    ],
    (mini, i) => {
      const id = jobs[i].id;
      scenes[id](mini, { n: i ? 1 : 0, k: 1, value: 52 }, () => {});
    },
  );
}
function panel(id, { n, k, value }, t) {
  if (id === 'marketRipeness') {
    if (n < 3)
      return [
        ['A', t('Thin', 'සිහින්')],
        [
          'B',
          n === 2 && k > 0
            ? k === 1
              ? t('Ripe', 'ඉදුණු')
              : t('Ripening', 'ඉදෙමින්')
            : t('Full, firm', 'පිරුණු, තද'),
        ],
        ['C', t('Ripe', 'ඉදුණු')],
      ];
    return [
      ['A', '10 °Bx'],
      [t('Target', 'ඉලක්කය'), '≥ 12 °Bx'],
      ['B', '14 °Bx'],
    ];
  }
  const kg = (x) => x + ' kg';
  if (n === 5)
    return [
      [t('For sale', 'විකිණීමට'), kg(delivered)],
      [t('On trip', 'ගමනේදී'), kg(transitLoss)],
      [t('At harvest', 'නෙළීමේදී'), kg(fieldLoss)],
    ];
  const start = [harvest, loaded, harvest, harvest, loaded][n];
  const delta = [fieldLoss, transitLoss, delivered, totalLoss, transitLoss][n];
  return [
    [t('Start', 'ආරම්භය'), kg(start)],
    [n === 2 ? t('For sale', 'විකිණීමට') : t('Rejected', 'ඉවතට'), kg(delta)],
    [t('Your value', 'ඔබේ අගය'), n < 3 ? kg(value) : value + '%'],
  ];
}
export function postharvestModel(id, n, v, angle = 0, p = 1) {
  const s = state(id, n, v, p);
  return produceBench(
    angle,
    id === 'marketRipeness' && n < 3 ? 0.83 : 1.28,
    (b, tag) => scenes[id](b, s, tag),
    (t) => panel(id, s, t),
  );
}
export function postharvestView(id, n, v, t, c, p = 1) {
  const pairs =
    id === 'marketRipeness'
      ? n < 3
        ? [
            [t('Crop', 'බෝගය'), t('Banana', 'කෙසෙල්')],
            [t('Variety', 'ප්‍රභේදය'), t('Same', 'සමානයි')],
          ]
        : [
            [t('Crop', 'බෝගය'), t('Pineapple', 'අන්නාසි')],
            [t('Readings', 'පාඨාංක'), t('Sample lots', 'ආදර්ශ තොග')],
          ]
      : [
          [t('Full strip', 'මුළු තීරුව'), (n === 4 ? loaded : harvest) + ' kg'],
          [
            t('Lower bar', 'පහළ තීරුව'),
            n < 2
              ? t('Your load', 'ඔබේ තොගය')
              : n === 5
                ? t('Final split', 'අවසන් බෙදීම')
                : t('Your loss', 'ඔබේ හානිය'),
          ],
        ];
  return {
    title: c.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  };
}
