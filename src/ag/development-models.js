import { graphBench } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import { developmentCourse, plots, productivity, land, rice } from './development.js';

const ink = '19394c',
  soil = '8c4f35',
  earth = 'b87445',
  grass = '9dc751',
  leaf = '2d8848',
  pine = '196543',
  lime = 'c3df54',
  gold = 'ffbe32',
  red = 'dc5534',
  white = 'fff6dc',
  sky = '87def2',
  water = '269ad5',
  teal = '068579',
  steel = '91a9ba';
const courses = [developmentCourse((a) => a), developmentCourse((_, b) => b)];
const answer = (id, n) => courses[0][id].steps[n].answer;
const ease = (p) => p * p * (3 - 2 * p);
const round = (x) => Math.round(10 * x) / 10;
function phase(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial ? Math.min(1, v / q.answer) * p : v === q.answer ? ease(p) : 0;
}
function ground(b) {
  b.box(0, 0.04, 0, 6.12, 0.18, 2.98, ink);
  b.box(0, 0.2, 0, 6.04, 0.17, 2.92, soil);
  b.box(0, 0.32, 0, 6.04, 0.085, 2.92, grass);
}
function sprout(b, x, y, z, h) {
  b.tube(x, y + h * 0.5, z, 0.044, h, pine);
  for (const s of [-1, 1])
    b.box(
      x + s * h * 0.22,
      y + h * 0.73,
      z,
      h * 0.59,
      0.055,
      0.125,
      s > 0 ? lime : leaf,
      -1,
      s * 0.67,
    );
}
function palm(b, x, z, h) {
  b.tube(x, 0.36 + h / 2, z, 0.119, h, 'a86030', 0.68);
  for (let i = 0; i < 6; i++) {
    const a = (i * Math.PI) / 3;
    b.box(
      x + 0.229 * Math.cos(a),
      0.36 + h,
      z - 0.229 * Math.sin(a),
      0.54,
      0.099,
      0.19,
      i % 2 ? leaf : pine,
      -1,
      -0.38,
      a,
    );
  }
  b.tube(x, 0.41 + h, z, 0.245, 0.23, grass, 0.1);
}
function shed(b, x, z, c) {
  b.box(x, 0.82, z, 1.18, 0.92, 1.04, white);
  b.box(x, 0.69, z + 0.53, 0.39, 0.65, 0.035, 'a86030');
  b.box(x, 1.07, z + 0.54, 0.46, 0.096, 0.043, ink);
  for (const s of [-1, 1]) {
    b.box(x + s * 0.35, 1.431, z, 0.83, 0.096, 1.28, c, -1, -s * 0.412);
    b.box(x + s * 0.41, 0.901, z + 0.53, 0.198, 0.236, 0.04, teal);
  }
  b.box(x, 1.58, z, 0.09, 0.11, 1.29, c);
  b.box(x, 1.328, z, 0.57, 0.131, 1.04, white);
}
function van(b, x, z, c) {
  b.box(x, 0.55, z, 1.06, 0.129, 0.48, ink);
  b.box(x - 0.193, 0.832, z, 0.656, 0.474, 0.49, white);
  b.box(x + 0.324, 0.74, z, 0.35, 0.29, 0.48, c);
  b.box(x + 0.324, 0.889, z, 0.346, 0.181, 0.475, ink);
  b.box(x + 0.324, 0.991, z, 0.364, 0.058, 0.505, c);
  for (const s of [-1, 1]) {
    b.box(x - 0.201, 0.776, z + s * 0.252, 0.62, 0.105, 0.02, c);
    for (const dx of [-0.326, 0.323]) {
      b.box(x + dx, 0.508, z + s * 0.238, 0.289, 0.129, 0.289, ink, 1, Math.PI / 2, Math.PI / 2);
      b.box(x + dx, 0.508, z + s * 0.305, 0.145, 0.035, 0.145, steel, 1, Math.PI / 2, Math.PI / 2);
    }
  }
}
function channel(b, x, z, w, k) {
  b.box(x, 0.389, z, w, 0.07, 0.264, ink);
  if (k > 0) b.box(x - (w * (1 - k)) / 2, 0.432, z, w * k, 0.035, 0.204, water);
  for (let i = 0; i < 5 * k; i++)
    b.box(x - w / 2 + (w * (i + k)) / 6, 0.458, z, 0.119, 0.021, 0.061, sky);
}
function harvest(b, n, v, p) {
  ground(b);
  for (const [i, x] of [-1.5, 1.5].entries()) {
    const active = n === i + 1 || n === 0 || (n === 3 && v === i);
    const k = active ? phase('waterHarvest', n, v, p) : 1;
    b.box(x, 0.389, 0, 2.75, 0.077, 2.602, i === 0 ? 'd8e7ab' : 'bad49b');
    for (let j = 0; j < 3; j++) {
      const z = j * 0.55 - 0.09;
      b.box(x, 0.483, z, 2.28, 0.118, 0.463, soil);
      for (let col = 0; col < 5; col++) {
        const cx = x - 0.89 + col * 0.443;
        sprout(b, cx, 0.539, z, 0.236 + 0.257 * k);
        if (k > 0.23)
          b.tube(cx, 0.69 + 0.21 * k, z + 0.106, 0.128 * k, 0.159 * k, i ? gold : red, 0.72);
      }
    }
    channel(b, x, -0.474, 2.343, k);
    b.tube(x - 0.889, 0.823, -0.956, 0.691, 0.88, teal);
    b.tube(x - 0.889, 1.28, -0.956, 0.735, 0.069, ink);
    b.tube(x - 0.889, 1.335, -0.956, 0.256, 0.071, steel);
    for (let r = 0; r < 3; r++) b.tube(x - 0.889, 0.508 + r * 0.269, -0.956, 0.703, 0.042, sky);
    for (let r = 0; r < (i ? 6 : 5); r++) {
      const cx = x - 0.189 + (r % 3) * 0.476,
        cy = 0.552 + Math.floor(r / 3) * 0.319;
      b.box(cx, cy, -0.985, 0.418, 0.283, 0.411, 'd08442');
      b.box(cx, cy + 0.119, -0.985, 0.431, 0.056, 0.427, white);
    }
  }
}
function village(b, n, v, p) {
  ground(b);
  const k = phase('tankVillage', n, v, p);
  b.box(-2.08, 0.404, -0.487, 1.76, 0.1, 1.58, earth);
  b.box(-2.08, 0.474, -0.487, 1.57, 0.076, 1.431, water);
  for (let j = 0; j < 5; j++)
    b.box(
      -2.49 + 0.65 * ((j * 0.7 + (n === 0 ? k : 1)) % 1),
      0.52,
      -1 + j * 0.258,
      0.36,
      0.019,
      0.044,
      sky,
    );
  channel(b, -1.61, 0.479, 2.443, n === 1 ? k : n === 0 ? 0 : 1);
  palm(b, -2.725, -1.08, 1.45);
  for (let j = 0; j < 3; j++) {
    const y = 0.461 + j * 0.172,
      z = 0.179 - j * 0.51;
    b.box(-0.324, y, z, 1.432, 0.251, 0.575, earth);
    for (let l = 0; l < 4; l++)
      b.tube(-0.848 + l * 0.34, y + 0.213, z, 0.43, 0.235, j % 2 ? pine : leaf, 0.76);
  }
  for (let i = 0; i < 8; i++)
    sprout(b, -2.65 + i * 0.362, 0.373, 0.954, n === 1 ? 0.2 + 0.32 * k : 0.475);
  b.box(1.857, 0.411, -0.426, 1.628, 0.11, 1.628, soil);
  for (let i = 0; i < 3; i++)
    for (let j = 0; j < 3; j++) sprout(b, 1.369 + i * 0.473, 0.464, -0.878 + j * 0.475, 0.57);
  for (const s of [-1, 1]) {
    // Hinge the moving roof panel at the ridge.
    const tilt = -s * 0.428 + (n === 3 && s === 1 ? 0.64 * k : 0);
    const roofX = 1.857 + s * 0.43 * Math.cos(tilt);
    const roofY = 1.875 + s * 0.43 * Math.sin(tilt);
    b.box(1.857 + s * 0.797, 0.994, -0.426, 0.037, 1.058, 1.643, sky, -1, 0, 0, 0.24);
    for (const z of [-1.241, -0.422, 0.39]) {
      b.box(1.857 + s * 0.78, 0.976, z, 0.047, 1.16, 0.05, white);
      b.box(roofX, roofY, z, 0.899, 0.066, 0.06, white, -1, tilt);
    }
    b.box(roofX, roofY, -0.426, 0.889, 0.05, 1.646, sky, -1, tilt, 0, 0.46);
  }
  b.box(1.493, 0.39, 0.963, 2.921, 0.061, 0.828, '50616c');
  van(b, 0.69 + (n === 2 ? k : 0) * 1.687, 0.978, red);
}
export function landState(n, v, p = 1) {
  const ha =
    n === 0
      ? ((land.total * v) / 100) * p
      : n === 1
        ? land.before + ((land.total * v) / 100 - land.before) * p
        : land.after;
  return { ha: round(ha), share: round((100 * ha) / land.total) };
}
function canal(b, n, v, p) {
  ground(b);
  const { ha } = landState(n, v, p);
  const k = phase('canalSurvey', n, v, p);
  channel(b, 0, 0.0, 5.87, n < 2 ? 1 : k);
  for (let j = 0; j < 12; j++) {
    const x = -2.385 + (j % 6) * 0.951,
      z = j < 6 ? -0.753 : 0.753;
    b.box(x, 0.427, z, 0.896, 0.105, 1.043, soil);
    const frac = Math.min(1, Math.max(0, ha / 10 - j));
    if (!frac) continue;
    const extra = j >= 6 && n >= 2;
    b.box(x - 0.435 * (1 - frac), 0.494, z, 0.87 * frac, 0.042, 1.012, extra ? gold : leaf);
    for (const s of [-1, 1])
      if (frac > (s === 1 ? 0.74 : 0.24))
        for (const dz of [-0.213, 0.213]) sprout(b, x + 0.216 * s, 0.523, z + dz, 0.474);
  }
  for (const x of [-2.875, 2.875]) {
    for (const s of [-1, 1]) b.box(x, 0.683, s * 0.158, 0.086, 0.623, 0.077, steel);
    b.box(x, 0.944, 0, 0.14, 0.116, 0.468, red);
    b.box(x, 0.572 + 0.28 * k, 0, 0.063, 0.33, 0.277, ink);
  }
}
function mill(b, n, v, p) {
  ground(b);
  const k = phase('riceChain', n, v, p);
  shed(b, -2.02, -0.53, red);
  palm(b, -2.72, 0.32, 1.321);
  for (const x of [0.36, 1.126]) {
    b.tube(x, 1.08, -0.67, 0.736, 1.404, 'c7d7df');
    for (let j = 0; j < 4; j++) b.tube(x, 0.604 + j * 0.367, -0.67, 0.757, 0.049, steel);
    b.tube(x, 1.931, -0.67, 0.812, 0.328, teal, 0.22);
  }
  shed(b, 2.162, -0.53, teal);
  b.box(0, 0.483, 0.809, 5.731, 0.207, 0.896, ink);
  for (const z of [0.407, 1.209]) b.box(0.32, 0.995, z, 0.119, 0.797, 0.105, teal);
  b.box(0.32, 1.459, 0.809, 0.695, 0.252, 0.94, teal);
  b.tube(0.32, 1.747, 0.809, 0.365, 0.371, steel, 1.84);
  b.tube(0.32, 1.943, 0.809, 0.686, 0.06, ink);
  b.tube(0.32, 1.98, 0.809, 0.557, 0.042, gold);
  for (let j = 0; j < 17; j++) b.box(-2.663 + 0.322 * j, 0.615, 0.809, 0.263, 0.081, 0.861, steel);
  for (let j = 0; j < 4; j++) {
    const x = -2.381 + j * 0.69 + (n < 2 ? k * 0.53 : k * 2.8);
    b.tube(x, 0.857, 0.8, 0.45, 0.41, x > 0.32 ? white : gold, 0.684);
    b.tube(x, 1.077, 0.8, 0.196, 0.074, earth, 0.54);
  }
}
function network(b, n, v, p) {
  ground(b);
  const k = phase('farmNetwork', n, v, p);
  for (let j = 0; j < 4; j++) {
    const x = -2.167 + j * 1.444;
    shed(b, x, -0.577, [leaf, water, teal, red][j]);
    if (j === 0) for (let i = 0; i < 3; i++) sprout(b, x - 0.285 + i * 0.292, 0.367, 0.188, 0.48);
    if (j === 1) channel(b, x, 0.226, 1.296, 1);
    if (j === 2)
      for (const dx of [-0.22, 0.22]) {
        b.tube(x + dx, 0.604, 0.153, 0.323, 0.476, 'c7d7df');
        b.tube(x + dx, 0.884, 0.153, 0.245, 0.092, ink);
      }
    if (j === 3) {
      b.box(x, 1.161, 0.019, 0.382, 0.121, 0.081, red);
      b.box(x, 1.161, 0.019, 0.121, 0.382, 0.081, red);
    }
  }
  b.box(0, 0.389, 0.974, 6, 0.059, 0.864, '526570');
  for (let j = 0; j < 13; j++) b.box(-2.757 + j * 0.451, 0.426, 0.993, 0.24, 0.019, 0.046, white);
  const dest = -2.167 + n * 1.444;
  const dist = (dest + 2.62) * k;
  if (dist > 0) b.box(-2.62 + dist / 2, 0.449, 0.663, dist, 0.036, 0.118, gold);
  van(b, -2.62 + dist, 1, teal);
  if (k > 0.88) b.tube(dest, 1.991, -0.56, 0.349, 0.395, gold, 0.04);
}
const models = {
  waterHarvest: harvest,
  tankVillage: village,
  canalSurvey: canal,
  riceChain: mill,
  farmNetwork: network,
};
export function developmentCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['waterHarvest', 0, 1, -1.56, -1.855, 1],
    ['tankVillage', 3, 1, 1.56, -1.855, 1],
    ['canalSurvey', 2, 1, -1.56, 0, 1],
    ['riceChain', 2, 40, 1.56, 0, 0.74],
    ['farmNetwork', 2, 1, 0, 1.85, 1],
  ]);
}
const positions = (count) => (count === 3 ? [181, 420, 659] : [241, 599]);
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n];
  const k = phase(id, n, v, p);
  function box(x, y, w, h, c, r = 9) {
    ctx.fillStyle = '#' + c;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function text(value, x, y, max, color = white, size = 32) {
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.fillStyle = '#' + color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(value, x, y, max);
  }
  box(47, 55, 746, 208, ink, 22);
  if (q.marked) {
    const xs = positions(q.choices.length),
      w = xs.length === 2 ? 340 : 219;
    q.choices.forEach((s, i) => {
      box(xs[i] - w / 2, 74, w, 102, v === i && k > 0.2 ? '68e4ae' : white, 13);
      text(s, xs[i], 126, w - 16, ink);
    });
    return;
  }
  if (q.dial) {
    const live = round(v * p);
    const rows =
      id === 'waterHarvest'
        ? [
            ['A', n === 1 ? live : productivity(plots[0])],
            ['B', n === 1 ? null : live],
          ]
        : id === 'canalSurvey'
          ? n === 3
            ? [
                [t('Original', 'මුලින්'), land.before],
                [t('Extra', 'අමතර'), round((land.before * live) / 100)],
              ]
            : [
                [t('Before', 'පෙර'), n === 0 ? live : 50],
                [t('After', 'පසු'), n === 0 ? null : landState(n, v, p).share],
              ]
          : [
              [t('Sale', 'විකුණුම'), n === 1 ? rice.paddy : rice.output],
              [t('Added', 'එකතු කළ'), live],
            ];
    const max =
      id === 'canalSurvey' && n === 3
        ? 60
        : id === 'riceChain'
          ? Math.max(120, q.dial.max)
          : q.dial.max;
    const unit =
      id === 'riceChain' ? '× 1,000' : id === 'canalSurvey' && n === 3 ? 'ha' : q.dial.unit;
    rows.forEach(([name, x], i) => {
      const y = 116 + 85 * i;
      text(name, 151, y, 160, i ? gold : sky, 30);
      box(244, y - 13, 285, 26, '3a5a65');
      if (x > 0) box(244, y - 13, 285 * Math.min(x / max, 1), 26, i ? gold : sky);
      text(x === null ? '—' : x + ' ' + unit, 657, y, 222);
    });
    return;
  }
  const steps =
    id === 'farmNetwork'
      ? [t('Advice', 'උපදෙස්'), t('Canal', 'ඇළ'), t('Milk', 'කිරි'), t('Risk', 'අවදානම')]
      : [t('Tank', 'වැව'), t('Paddy', 'වී'), t('Tea', 'තේ'), t('Cover', 'ආවරණය')];
  box(149, 179, 540, 9, '44676d');
  if (n + k > 1) box(149, 179, (n + k - 1) * 180, 9, sky);
  steps.forEach((s, i) => {
    text(s, 150 + 180 * i, 124, 161, i === n ? gold : white);
    box(136 + i * 180, 169, 28, 28, i === n ? gold : i < n ? sky : steel, 14);
  });
}
export function developmentModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.91;
    part[1] -= 0.55;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'ABC'[i]]);
  return frame;
}
export function developmentView(id, n, v, t, course, p = 1) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([a, b]) => '<span>' + a + '<b>' + b + '</b></span>').join(''),
  });
  if (id === 'waterHarvest')
    return strip(...plots.map(({ kg, litres }, i) => ['AB'[i], kg + ' kg / ' + litres + ' L']));
  if (id === 'canalSurvey')
    return strip(
      [t('Land', 'මුළු බිම'), land.total + ' ha'],
      [t('Before', 'පෙර'), land.before + ' ha'],
      [n === 0 ? t('Block', 'කොටස') : t('After', 'පසු'), (n === 0 ? 10 : land.after) + ' ha'],
    );
  if (id === 'riceChain') {
    const amount = (x) => (1000 * x).toLocaleString('en-US');
    return strip(
      [t('Inputs', 'යෙදවුම්'), amount(rice.inputs)],
      [t('Paddy', 'වී'), amount(rice.paddy)],
      [t('Rice + other', 'සහල් ආදිය'), amount(rice.output)],
    );
  }
  const names =
    id === 'tankVillage'
      ? [
          t('Village tank', 'ගමේ වැව'),
          t('Rice field', 'කුඹුර'),
          t('Tea garden', 'තේ වත්ත'),
          t('Greenhouse', 'ආවරණ ගෘහය'),
        ]
      : [
          t('Seed choice', 'බීජ තේරීම'),
          t('Canal care', 'ඇළ නඩත්තුව'),
          t('Milk collection', 'කිරි එකතුව'),
          t('Harvest risk', 'අස්වනු අවදානම'),
        ];
  return strip(
    [t('Stop', 'ස්ථානය'), n + 1 + ' / 4'],
    [t('Focus', 'අවධානය'), names[n]],
    [t('Route', 'ගමන් මඟ'), Math.round(100 * phase(id, n, v, p)) + '%'],
  );
}
