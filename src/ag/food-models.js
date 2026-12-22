import { bench, labelledBench } from '../bst/bench.js';
import { project } from '../et/projection.js';
import { platform } from './seven-bench.js';
import { ink, earth, soil, leaf, lime, gold, red, white, sky, teal, steel } from './field.js';
import { foodCourse, jobs, grams, factors, energy, serving, prices } from './food.js';

const mint = '6fe6b9',
  orange = 'f68227',
  ivory = 'fffaf0',
  ruby = 'be3430',
  blue = '3888bd';
const lessons = foodCourse((a) => a);

function state(id, n, v, p) {
  const q = lessons[id].steps[n];
  const k = q.dial || v === q.answer ? p : 0;
  const value = q.dial ? Math.round(v * p) : v;
  return { n, k, value };
}
function plate(b, x, y, z, d, c) {
  b.tube(x, y + 0.08, z, d, 0.15, ink);
  b.tube(x, y + 0.165, z, d, 0.06, c);
  b.tube(x, y + 0.218, z, d * 0.95, 0.053, ivory);
}
function rice(b, x, y, z) {
  b.tube(x, y + 0.235, z, 0.86, 0.47, teal, 1.56);
  b.tube(x, y + 0.47, z, 1.385, 0.08, mint);
  b.tube(x, y + 0.54, z, 1.27, 0.107, ivory, 0.86);
  for (let i = 0; i < 39; i++) {
    const r = 0.56 * Math.sqrt(i / 39),
      a = i * 2.4;
    b.box(
      x + r * Math.cos(a),
      y + 0.72 - 0.22 * r,
      z + r * Math.sin(a),
      0.177,
      0.099,
      0.084,
      i % 4 ? ivory : white,
      -1,
      0.26 * Math.sin(a),
      a,
    );
  }
}
function egg(b, x, y, z) {
  b.tube(x, y + 0.135, z, 0.44, 0.27, ivory, 2);
  b.tube(x, y + 0.29, z, 0.89, 0.051, white);
  b.tube(x, y + 0.345, z, 0.49, 0.077, orange, 0.87);
  b.tube(x, y + 0.4, z, 0.42, 0.054, gold, 0.78);
}
function oil(b, x, y, z) {
  b.tube(x, y + 0.43, z, 0.65, 0.86, 'd3f0ee', 1, 0.21);
  b.tube(x, y + 0.365, z, 0.56, 0.692, 'efa21a');
  b.tube(x, y + 0.71, z, 0.56, 0.046, gold);
  b.tube(x, y + 0.96, z, 0.65, 0.21, 'a8ded6', 0.44, 0.32);
  b.tube(x, y + 1.168, z, 0.28, 0.232, 'a8ded6', 1, 0.4);
  b.tube(x, y + 1.31, z, 0.355, 0.161, teal);
  b.tube(x, y + 1.388, z, 0.366, 0.047, mint);
  b.tube(x, y + 0.399, z, 0.665, 0.298, white);
  b.box(x, y + 0.4, z + 0.34, 0.19, 0.146, 0.02, leaf, -1, 0.57);
}
function energyBench(b, s, tag) {
  const { n, k, value } = s;
  const amounts =
    n === 0 ? factors : n === 1 ? [0, 0, value] : n === 4 ? energy.map((x) => 2 * x) : energy;
  const max = n === 0 ? 9 : n >= 3 ? 240 : 120;
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.94,
      c = [mint, sky, gold][i],
      z = 0.39;
    plate(b, x, 0.266, z, 1.69, c);
    if (!i) rice(b, x, 0.524, z);
    if (i === 1) {
      egg(b, x - 0.34, 0.52, z - 0.26);
      egg(b, x + 0.34, 0.52, z + 0.26);
    }
    if (i === 2) oil(b, x, 0.52, z);
    tag(x, 0.42, 1.22, 'ABC'[i]);
    b.box(x, 0.423, -0.84, 1.38, 0.29, 0.68, ink);
    const fraction =
      n === 0 || n === 2 ? k : n === 1 ? 1 : Math.min(1, value / (n === 4 ? 2 * serving : serving));
    const height = (amounts[i] / max) * 1.85 * fraction;
    if (height > 0) b.box(x, 0.591 + height / 2, -0.84, 0.99, height, 0.46, c);
    b.box(x, 0.596 + height, -0.84, 1.05, 0.066, 0.5, ink);
    if (n === 4 && height > 0) b.box(x, 0.593 + height / 2, -0.84, 1.01, 0.04, 0.47, ivory);
  }
}

function blend(a, b, k) {
  return a
    .match(/../g)
    .map((v, i) =>
      Math.round(parseInt(v, 16) * (1 - k) + parseInt(b.slice(2 * i, 2 * i + 2), 16) * k)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
}
// Colours illustrate a possible observation, not a measured reaction rate.
function apples(b, s, tag) {
  const { n, k } = s;
  const elapsed = n < 2 ? 0 : n === 2 ? k : 1;
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.49 : -1.49,
      z = 0.05;
    const lift = ((n === 0 || n === 3) && !i) || (n === 4 && i) ? 0.28 * k : 0;
    const y = 0.551 + lift;
    if (lift > 0) b.tube(x, 0.27 + lift / 2, z, 1.95, lift, teal);
    plate(b, x, 0.27 + lift, z, 2.64, i ? gold : teal);
    const brown = elapsed * (i ? 0.21 : 1);
    b.tube(x, y + 0.19, z, 1.04, 0.38, ruby, 1.79);
    b.tube(x, y + 0.495, z, 1.86, 0.23, red, 1.15);
    b.tube(x, y + 0.66, z, 2.14, 0.108, ruby);
    b.tube(x, y + 0.716, z, 2.015, 0.045, blend('fff0bc', 'b96526', brown));
    b.tube(x, y + 0.747, z, 1.86, 0.028, blend('fff6cf', 'c3803f', brown));
    b.tube(x, y + 0.776, z, 0.54, 0.04, blend('ebd9a2', 'ac6229', brown));
    for (let j = 0; j < 5; j++) {
      const a = j * Math.PI * 0.4;
      b.box(
        x + 0.165 * Math.cos(a),
        y + 0.806,
        z - 0.165 * Math.sin(a),
        0.169,
        0.04,
        0.089,
        '673d27',
        -1,
        0,
        a,
      );
    }
    b.box(x, y + 0.6, -0.998, 0.1, 0.11, 0.47, soil);
    b.box(x + 0.2, y + 0.653, -1.074, 0.49, 0.07, 0.24, leaf, -1, 0.2, 0.33);
    if (n >= 2)
      for (let j = 0; j < 17; j++) {
        const a = j * 2.4,
          r = 0.44 + (0.39 * (j % 4)) / 3;
        b.tube(
          x + r * Math.cos(a),
          y + 0.765,
          z + r * Math.sin(a),
          0.085 + (j % 3) * 0.044,
          0.011,
          blend('fff6cf', 'a55621', brown),
        );
      }
    if (i && n <= 1) {
      const h = 2.37 - (n === 1 ? 0.21 * k : 0);
      b.tube(x, h, z, 0.68, 0.14, gold);
      b.tube(x, h + 0.078, z, 0.585, 0.037, 'ffe577');
      for (let j = 0; j < 3; j++)
        b.box(x, h + 0.1, z, 0.57, 0.014, 0.029, white, -1, 0, (j * Math.PI) / 3);
      if (n === 1 && k > 0 && k < 1)
        for (let j = 0; j < 3; j++) {
          const f = (j / 3 + k * 2) % 1;
          b.tube(
            x + (j - 1) * 0.227,
            h - 0.108 - (h - y - 0.96) * f * f,
            z + 0.075,
            0.137,
            0.176,
            'ffdf51',
            0.4,
          );
        }
    }
    tag(x, 0.45 + lift, 1.32, 'AB'[i]);
  }
}

function tomato(b, x, y, z, i) {
  const c = i % 3 ? red : 'e65b32';
  b.tube(x, y - 0.129, z, 0.358, 0.234, c, 1.8);
  b.tube(x, y + 0.08, z, 0.645, 0.191, c, 0.838);
  b.tube(x, y + 0.208, z, 0.54, 0.072, c, 0.51);
  for (let j = 0; j < 3; j++)
    b.box(x, y + 0.263, z, 0.382, 0.035, 0.087, leaf, -1, 0, (j * Math.PI) / 3);
  b.tube(x, y + 0.32, z, 0.064, 0.099, leaf);
}
function packaging(b, s, tag) {
  const { n, k, value } = s;
  const x = -1.54;
  b.box(x, 0.382, 0, 2.53, 0.24, 2.3, ink);
  b.box(x, 1.44, 0, 1.914, 1.87, 0.688, 'e98d24');
  b.box(x, 1.45, 0, 1.77, 1.79, 0.86, gold);
  b.box(x, 0.6, 0, 1.93, 0.18, 1.05, orange);
  b.box(x, 2.44, 0, 1.94, 0.16, 0.35, teal);
  const close = n === 0 ? k : 1;
  for (const d of [-1, 1])
    b.box(x, 2.56, d * (0.044 + 0.19 * (1 - close)), 1.94, 0.143, 0.075, teal);
  b.box(x, 1.58, 0.44, 1.52, 1.166, 0.04, ivory);
  b.box(x, 2.015, 0.475, 1.52, 0.178, 0.046, teal);
  for (let j = -1; j <= 1; j++) {
    b.box(x + j * 0.36, 1.61, 0.484, 0.39, 0.456, 0.056, j === 0 ? orange : gold, -1, j * 0.45);
    b.box(x + j * 0.36 + 0.05, 1.829, 0.536, 0.222, 0.096, 0.051, leaf, -1, 0.44);
  }
  for (let i = 0; i < 11; i++)
    b.box(x - 0.526 + i * 0.102, 1.176, 0.484, i % 2 ? 0.024 : 0.062, 0.161, 0.042, ink);
  if (n >= 3) b.box(x, 1.98 - 0.89 * k, 0.542, 1.43, 0.042, 0.024, n === 3 ? teal : red);
  const cx = 1.36;
  b.box(cx, 0.389, 0, 2.87, 0.24, 2.42, ink);
  b.box(cx, 0.562, 0, 2.74, 0.127, 2.32, earth);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) b.box(cx + side * 1.266, 1.135, end, 0.16, 1.23, 0.16, soil);
    for (let j = 0; j < 3; j++) {
      const y = 0.747 + j * 0.407;
      b.box(cx, y, side * 1.11, 2.75, 0.24, 0.131, earth);
      b.box(cx + side * 1.36, y, 0, 0.14, 0.242, 2.31, earth);
      for (const end of [-1, 1]) b.box(cx + end * 1.266, y, side * 1.18, 0.064, 0.064, 0.03, steel);
    }
  }
  for (let j = 0; j < 6; j++) {
    const tx = cx + ((j % 3) - 1) * 0.78,
      tz = j < 3 ? -0.43 : 0.43;
    tomato(b, tx, 0.89, tz, j);
    tomato(b, tx, 1.448 + (n === 1 ? 0.69 * (1 - k) : 0), tz, j + 1);
  }
  if (n === 2)
    for (let j = 0; j < Math.min(16, Math.ceil(value / 2)); j++) {
      b.tube(-0.1, 0.48 + 0.069 * j, 1.064, 0.397, 0.065, j % 2 ? gold : orange);
    }
  tag(x, 0.46, 1.15, 'A');
  tag(cx, 0.46, 1.2, 'B');
}

const scenes = { servingEnergy: energyBench, appleBrowning: apples, producePacks: packaging };
export function foodCampus(angle = 0) {
  const b = bench(angle + 0.48, true);
  b.box(0, -0.14, 0, 6.9, 0.395, 5.96, ink);
  b.box(0, 0.084, 0, 6.93, 0.136, 6, 'a9cdce');
  b.box(0, 0.16, 0, 6.75, 0.073, 5.84, 'f3ecdc');
  const locations = [
    [0, -1.37, 0.86],
    [-1.625, 1.36, 0.502],
    [1.625, 1.36, 0.502],
  ];
  for (const [i, [x, z, scale]] of locations.entries()) {
    const mini = bench(0.18, true),
      id = jobs[i].id,
      n = [2, 3, 3][i];
    platform(mini);
    scenes[id](mini, state(id, n, lessons[id].steps[n].answer, 1), () => {});
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + scale * X,
        0.205 + scale * Y,
        z + scale * Z,
        scale * w,
        scale * h,
        scale * d,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 0.71, z + scale * 1.35, String(i + 1));
  }
  return labelledBench(b);
}

function panel(id, s, t) {
  const { n, value } = s;
  if (id === 'servingEnergy') {
    const labels = [t('Carbs', 'කාබෝහයිඩ්‍රේට්'), t('Protein', 'ප්‍රෝටීන'), t('Fat', 'මේදය')];
    return labels.map((name, i) => [
      name,
      n === 0
        ? factors[i] + ' kcal/g'
        : n === 1
          ? grams[i] + ' g'
          : (n === 4 ? 2 : 1) * energy[i] + ' kcal',
    ]);
  }
  if (id === 'appleBrowning') {
    return [
      ['A', t('No juice', 'යුෂ නැත')],
      [
        t('Observation', 'නිරීක්ෂණය'),
        n < 2 || (n === 2 && s.k === 0)
          ? t('Start', 'මුල')
          : n === 2 && s.k < 1
            ? t('Later', 'පසුව')
            : t('End', 'අවසානය'),
      ],
      ['B', t('Lemon', 'ලෙමන්')],
    ];
  }
  if (n < 2)
    return [
      ['A', t('Sealed pouch', 'මුද්‍රා කළ මල්ල')],
      ['B', t('Vented crate', 'විවර ඇති පෙට්ටිය')],
    ];
  if (n === 2)
    return [
      ['A', 'Rs ' + prices[0]],
      [t('Gap', 'වෙනස'), 'Rs ' + value],
      ['B', 'Rs ' + prices[1]],
    ];
  return [
    [t('Product', 'නිෂ්පාදනය'), t('Dried fruit', 'වියළි පලතුරු')],
    [t('Net weight', 'ශුද්ධ බර'), '100 g'],
    [t('Batch', 'කාණ්ඩය'), 'F17'],
  ];
}

export function foodModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.39, true),
    anchors = [],
    s = state(id, n, v, p);
  function tag(x, y, z, name) {
    b.box(x, y, z, 0, 0, 0, ink);
    anchors.push([b.parts.pop(), name]);
  }
  platform(b);
  scenes[id](b, s, tag);
  const scale = Math.abs(Math.sin(angle - 0.27)) < 0.38 ? 0.914 : 0.8;
  for (const part of [...b.parts, ...anchors.map((a) => a[0])]) {
    for (let j = 0; j < 6; j++) part[j] *= scale;
    part[1] -= id === 'appleBrowning' ? 0.72 : 0.955;
  }
  b.pins.push(...anchors.map(([a, name]) => [...project(a).slice(0, 2), name]));
  const f = labelledBench(b);
  return {
    ...f,
    lettering(canvas, t = (a) => a) {
      f.lettering?.(canvas);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const rows = panel(id, s, t),
        width = 764 / rows.length;
      ctx.fillStyle = '#' + ink;
      ctx.beginPath();
      ctx.roundRect(38, 20, 764, 122, 23);
      ctx.fill();
      rows.forEach(([label, value], i) => {
        const x = 38 + (i + 0.5) * width;
        ctx.fillStyle = '#' + ivory;
        ctx.font = 'bold 29px system-ui, sans-serif';
        ctx.fillText(label, x, 53, width - 20);
        ctx.fillStyle = '#' + [mint, sky, gold][i];
        ctx.font = 'bold 40px system-ui, sans-serif';
        ctx.fillText(value, x, 101, width - 20);
      });
      ctx.restore();
    },
  };
}
export function foodView(id, n, v, t, c, p = 1) {
  const s = state(id, n, v, p),
    q = c.steps[n];
  let pairs;
  if (id === 'servingEnergy') {
    pairs =
      n === 1
        ? [
            [t('Fat', 'මේදය'), '9 kcal/g'],
            [q.label, s.value + ' kcal'],
          ]
        : n >= 3
          ? [
              [t('Servings', 'කොටස්'), n === 4 ? 2 : 1],
              [t('Your total', 'ඔබේ එකතුව'), s.value + ' kcal'],
            ]
          : grams.map((g, i) => ['ABC'[i], g + ' g']);
  } else if (id === 'appleBrowning') {
    pairs = [
      [t('Light', 'ආලෝකය'), t('Same', 'සමානයි')],
      [t('Pieces', 'කොටස්'), t('Equal size', 'සමාන ප්‍රමාණය')],
    ];
  } else {
    pairs =
      n < 3
        ? [
            [t('Pouch', 'මල්ල'), t('Moisture barrier', 'තෙතමන බාධකය')],
            [t('Crate', 'පෙට්ටිය'), t('Airflow', 'වාතාශ්‍රය')],
          ]
        : [
            [t('Label', 'ලේබලය'), t('Example', 'ආදර්ශය')],
            [t('Pack', 'ඇසුරුම'), 'A'],
          ];
  }
  return {
    title: q.label,
    content: pairs.map(([key, x]) => '<span>' + key + '<b>' + x + '</b></span>').join(''),
  };
}
