import { bench, labelledBench } from '../bst/bench.js';
import { project } from '../et/projection.js';
import {
  ink,
  leaf,
  lime,
  pine,
  gold,
  sky,
  white,
  soil,
  steel,
  teal,
  water,
  earth,
  grass,
} from './field.js';
import { applied, drainage, retained, soillessCourse } from './soilless.js';

const mint = '67f1cb',
  porcelain = 'ebf4f1',
  amber = 'ed873b';
const lessons = soillessCourse((a) => a);

function deck(b) {
  b.box(0, -0.11, 0, 6.42, 0.26, 3.1, ink);
  b.box(0, 0.02, 0, 6.48, 0.09, 3.16, steel);
  b.box(0, 0.08, 0, 6.36, 0.06, 3.04, 'd8e8e6');
  for (const x of [-3, 3]) for (const z of [-1.36, 1.36]) b.tube(x, 0.13, z, 0.105, 0.045, ink);
}
function lettuce(b, x, y, z) {
  b.tube(x, y, z, 0.39, 0.24, ink, 1.22);
  b.tube(x, y + 0.12, z, 0.51, 0.05, teal);
  for (let i = 0; i < 11; i++) {
    const a = i * 2.4,
      r = i < 6 ? 0.21 : 0.11;
    b.box(
      x + r * Math.cos(a),
      y + (i < 6 ? 0.235 : 0.32),
      z - r * Math.sin(a),
      0.45,
      0.075,
      0.226,
      [pine, leaf, grass, leaf, grass, leaf, lime, grass, lime, grass, lime][i],
      -1,
      i < 6 ? 0.53 : 1.1,
      a,
    );
  }
}

function loop(b, n, v, p, mark) {
  const progress = v === lessons.nutrientLoop.steps[n].answer ? p : 0;
  const flow = n === 0 ? progress : n === 2 ? 0 : 1;
  const z = -0.57,
    pump = -2.24,
    outlet = 2.45;
  const level = (x) => 1.88 - 0.05 * x;
  // Open reservoir with a sight window and an inlet from the return pipe.
  b.box(0.9, 0.2, 0.48, 3.65, 0.16, 1.58, ink);
  b.box(0.9, 0.51, 0.48, 3.47, 0.51, 1.41, water);
  b.box(0.9, 0.77, 0.48, 3.46, 0.035, 1.4, sky);
  for (const x of [-0.84, 2.64]) {
    b.box(x, 0.62, 0.48, 0.1, 0.8, 1.55, teal);
    b.box(x, 1, 0.48, 0.15, 0.1, 1.57, porcelain);
  }
  for (const edge of [-0.25, 1.21]) {
    b.box(0.9, 1, edge, 3.6, 0.1, 0.11, porcelain);
    b.box(0.9, 0.64, edge, 3.45, 0.7, 0.05, sky, -1, 0, 0, 0.23);
  }
  for (let i = 0; i < 5; i++)
    b.box(2.24, 0.33 + i * 0.123, 1.25, i % 2 ? 0.18 : 0.32, 0.032, 0.03, white);
  // Pump housing, intake, supply riser and elbows.
  b.box(pump, 0.19, 0.42, 1.1, 0.15, 1.04, ink);
  b.tube(pump, 0.58, 0.42, 0.84, 0.69, amber);
  for (let i = 0; i < 4; i++) b.tube(pump, 0.4 + 0.137 * i, 0.42, 0.91, 0.06, gold);
  b.tube(pump, 0.95, 0.42, 0.85, 0.12, ink);
  b.tube(pump, 1.03, 0.42, 0.52, 0.08, flow ? mint : steel);
  b.box(pump, 1.08, 0.42, 0.39, 0.027, 0.07, ink, -1, 0, flow ? progress * 9 : 0);
  b.box(-1.38, 0.57, 0.42, 0.99, 0.19, 0.19, teal);
  b.box(pump, 0.65, -0.18, 0.21, 0.21, 0.85, teal);
  b.tube(pump, 1.37, z, 0.21, 1.5, teal);
  for (const h of [0.69, 1.57, 2.1]) b.tube(pump, h, z, 0.28, 0.11, ink);
  for (const x of [-1.61, 1.61]) {
    b.box(x, 0.93, -0.86, 0.12, 1.64, 0.13, steel);
    b.box(x, 0.16, -0.8, 0.52, 0.11, 0.75, ink);
    b.box(x, level(x) - 0.11, z, 0.24, 0.14, 0.9, ink);
  }
  b.box(0, 1.84, z, 5.39, 0.1, 0.85, porcelain, -1, -0.05);
  b.box(0, 2.09, z - 0.39, 5.39, 0.4, 0.08, teal, -1, -0.05);
  b.box(0, 2.09, z + 0.4, 5.39, 0.4, 0.04, sky, -1, -0.05, 0, 0.18);
  b.box(0, 2.3, z, 5.39, 0.08, 0.84, porcelain, -1, -0.05);
  // On shutdown the remaining film drains towards the lower end.
  const length = n === 2 ? 1 - progress : flow;
  const centre = (n === 0 ? -1 : 1) * 2.65 * (1 - length);
  if (length > 0)
    b.box(centre, level(centre) + 0.04, z, 5.3 * length, 0.09, 0.76, water, -1, -0.05);
  for (let i = -2; i <= 2; i++) {
    const x = 0.91 * i,
      h = level(x);
    lettuce(b, x, h + 0.47, z);
    for (let k = -1; k <= 1; k++) {
      b.box(
        x + k * 0.087,
        h + 0.166 + (n === 2 ? 0.04 * progress : 0),
        z + 0.12,
        0.035,
        0.31,
        0.038,
        n === 2 && x < centre - length * 2.65 ? gold : white,
        -1,
        0.16 * k,
      );
    }
  }
  b.tube(outlet, 1.53, z, 0.22, 0.48, teal);
  b.box(outlet, 1.31, -0.17, 0.21, 0.21, 0.99, teal);
  b.tube(outlet, 1.24, 0.27, 0.22, 0.28, teal);
  if (flow) {
    if (length === 1) b.tube(outlet, 0.95, 0.27, 0.113, 0.36, water);
    // Follow the supply, then the sloping film and the return to the tank.
    for (let i = 0; i < 6; i++) {
      const x = -2.3 + ((i + progress * 2) % 6) * 0.795;
      if (x > centre + length * 2.65) continue;
      b.box(x, level(x) + 0.09, z + 0.33, 0.24, 0.066, 0.1, mint, -1, -0.05);
    }
    for (let i = 0; i < 3; i++)
      b.tube(pump, 0.77 + ((i + progress * 2) % 3) * 0.37, z + 0.116, 0.09, 0.18, mint);
    if (length === 1)
      b.tube(outlet, 0.8 + (1 - ((progress * 3) % 1)) * 0.25, 0.27, 0.17, 0.095, mint);
  }
  if (n >= 3)
    for (let i = 0; i < 2; i++) {
      const x = 0.17 + i * 0.71,
        h = (n === 3 ? 1 - progress : 0) * 0.62;
      b.tube(x, 0.93 + h, 0.71, 0.09, 0.75, steel);
      b.box(x, 1.42 + h, 0.71, 0.48, 0.54, 0.21, i ? gold : teal);
      b.box(x, 1.48 + h, 0.83, 0.36, 0.23, 0.05, ink);
      if (n === 4) mark(x, 1.48, 0.85, i ? 'pH' : 'EC');
      b.tube(x, 1.71 + h, 0.71, 0.16, 0.075, n === 4 && i && progress ? mint : white);
    }
  if (n < 4) {
    mark(0.77, 0.6, 1.23, 'A');
    mark(pump, 0.61, 0.84, 'B');
    mark(0.09, 2.19, -0.1, 'C');
  }
}

function trialState(n, v, p) {
  const value = Math.round(v * p);
  const pour = n === 0 ? value : applied;
  const drained = drainage.map((x) =>
    n ? x : v === applied ? Math.round(x * Math.max(0, 2 * p - 1)) : null,
  );
  const held = retained.map((x, i) => (n > 2 + i ? x : n === 2 + i ? value : null));
  return { pour, drained, held };
}
function trial(b, n, v, p, mark) {
  const { drained, held, pour } = trialState(n, v, p);
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.54 : -1.54,
      c = i ? teal : 'c65838';
    b.tube(x, 0.19, 0, 2.29, 0.15, ink);
    b.tube(x, 0.28, 0, 2.15, 0.065, c);
    b.box(x, 1.36, -0.76, 0.18, 2.28, 0.16, steel);
    b.box(x, 1.77, -0.33, 1.98, 0.1, 0.99, ink);
    // Graduated clear cylinder. Level corresponds to the measured outflow only.
    b.tube(x, 0.37, 0.19, 1.21, 0.095, steel);
    b.tube(x, 0.94, 0.19, 1.12, 1.08, sky, 1, 0.2);
    b.tube(x, 1.47, 0.19, 1.19, 0.049, '9fcede');
    const H = drained[i] / applied;
    if (H > 0) {
      b.tube(x, 0.42 + H / 2, 0.19, 1.04, H, water);
      b.tube(x, 0.42 + H, 0.19, 1.04, 0.03, sky);
    }
    for (let k = 0; k <= 10; k++)
      b.box(x, 0.42 + 0.1 * k, 0.76, k % 2 ? 0.18 : 0.32, 0.023, 0.03, ink);
    b.tube(x, 1.65, 0.19, 0.25, 0.18, steel);
    if (n === 0 && v === applied && p > 0.5 && p < 1)
      b.tube(x, 1.02 + H / 2, 0.19, 0.088, 1.11 - H, water);
    // Same pot geometry and fill height, different textures and pore sizes.
    b.tube(x, 2.2, 0, 1.35, 0.78, c, 1.3);
    b.tube(x, 2.58, 0, 1.85, 0.14, c);
    b.tube(x, 2.655, 0, 1.63, 0.045, soil);
    for (let k = 0; k < (i ? 22 : 43); k++) {
      const a = k * 2.4,
        r = Math.sqrt(k / (i ? 22 : 43)) * 0.71;
      b.tube(
        x + r * Math.cos(a),
        2.69,
        r * Math.sin(a),
        i ? 0.266 : 0.15,
        i ? 0.13 : 0.065,
        [earth, soil, i ? 'c8875a' : 'a56134'][k % 3],
        0.68,
      );
    }
    if (n === 0 && pour > 0 && p < 1) b.tube(x, 2.96, 0, 0.125, 0.51, sky);
    // Amber scale on each pot represents the student's estimate, never extra drainage.
    if (n >= 2) b.box(x, 2.22, 0.85, 1.16, 0.25, 0.07, ink);
    if (held[i] > 0) {
      const width = held[i] / applied;
      b.box(x - 0.5 + width / 2, 2.22, 0.895, width, 0.13, 0.03, gold);
    }
    if (n === 1 || n === 4) {
      if (v === i) b.tube(x, 0.329, 0, 1.3 + 0.74 * p, 0.028, mint);
      mark(x, n === 4 ? 2.73 : 2.2, n === 4 ? 0 : 0.94, 'AB'[i]);
    } else mark(x, 2.76, 0, 'AB'[i]);
  }
}

export function soillessCampus(angle = 0) {
  const b = bench(angle + 0.34, true);
  for (const [i, build] of [loop, trial].entries()) {
    const mini = bench(0.18, true),
      z = i ? 1.56 : -1.56;
    deck(mini);
    build(mini, i ? 4 : 1, -1, 1, () => {});
    for (const [x, y, d, w, h, l, c, top, r, tilt, glass] of mini.parts)
      b.box(
        x * 0.94,
        (y - 0.18) * 0.94,
        z + d * 0.94,
        w * 0.94,
        h * 0.94,
        l * 0.94,
        c,
        top,
        tilt,
        r,
        glass,
      );
    b.tag(0, 1.5, z, String(i + 1));
  }
  return labelledBench(b);
}

function readings(id, n, v, p, t) {
  if (id === 'nutrientLoop') {
    const on = n === 0 ? v === 1 && p > 0 : n !== 2;
    return [
      [t('Pump', 'පොම්පය'), on ? t('On', 'ක්‍රියා කරයි') : t('Off', 'නැවතී ඇත'), on ? mint : gold],
      [t('Roots', 'මුල්'), on ? t('Thin film', 'තුනී පටලය') : t('No flow', 'ගලා නොයයි'), sky],
      n < 3
        ? [t('Plants', 'පැළ'), '5', white]
        : [t('Meters', 'මීටර'), n === 3 && (v !== 0 || p < 0.99) ? '—' : 'EC · pH', gold],
    ];
  }
  const { pour, drained, held } = trialState(n, v, p);
  const ml = (x) => (x == null ? '—' : x + ' mL');
  return [
    [t('Per pot', 'බඳුනකට'), ml(pour), white],
    ...[0, 1].map((i) => [
      'AB'[i] + ' · ' + (n < 2 ? t('Drained', 'වෑස්සුණු') : t('Held', 'රැඳුණු')),
      ml(n < 2 ? drained[i] : held[i]),
      n < 2 ? sky : gold,
    ]),
  ];
}

export function soillessModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.36, true),
    anchors = [];
  function mark(x, y, z, name) {
    b.box(x, y, z, 0, 0, 0, ink);
    anchors.push([b.parts.pop(), name]);
  }
  deck(b);
  const isLoop = id === 'nutrientLoop';
  (isLoop ? loop : trial)(b, n, v, p, mark);
  const scale = Math.abs(Math.sin(angle - 0.3)) < 0.4 ? 0.87 : 0.74;
  for (const part of [...b.parts, ...anchors.map((a) => a[0])]) {
    for (let j = 0; j < 6; j++) part[j] *= scale;
    part[1] -= 1.08;
  }
  b.pins.push(...anchors.map(([a, label]) => [...project(a).slice(0, 2), label]));
  const f = labelledBench(b);
  const interactive = lessons[id].steps[n].marked;
  return {
    ...f,
    pins: interactive ? f.pins : [],
    lettering(canvas, t = (a) => a) {
      f.lettering?.(canvas);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      function text(label, x, y, size, c, w) {
        ctx.fillStyle = '#' + c;
        ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
        ctx.fillText(label, x, y, w);
      }
      ctx.fillStyle = '#' + ink;
      ctx.beginPath();
      ctx.roundRect(42, 22, 756, 121, 22);
      ctx.fill();
      readings(id, n, v, p, t).forEach(([title, value, color], i) => {
        text(title, 168 + i * 252, 54, 29, white, 221);
        text(value, 168 + i * 252, 103, 40, color, 223);
      });
      if (!interactive)
        for (const [x, y, name] of f.pins) {
          ctx.fillStyle = '#' + ink;
          ctx.beginPath();
          ctx.roundRect(x - 33, y - 21, 66, 42, 12);
          ctx.fill();
          text(name, x, y, 30, name === 'pH' ? gold : white, 54);
        }
      ctx.restore();
    },
  };
}

export function soillessView(id, n, v, t, course, p = 1) {
  const q = course.steps[n];
  const pairs =
    id === 'nutrientLoop'
      ? q.marked
        ? q.choices.map((c, i) => ['ABC'[i], c])
        : [
            [t('Teal meter', 'කොළ මීටරය'), 'EC'],
            [t('Yellow meter', 'කහ මීටරය'), 'pH'],
          ]
      : n < 2
        ? [
            [t('Medium A', 'A මාධ්‍යය'), t('Fine', 'සිහින්')],
            [t('Medium B', 'B මාධ්‍යය'), t('Coarse', 'රළු')],
          ]
        : drainage.map((x, i) => ['AB'[i] + ' · ' + t('Drained', 'වෑස්සුණු'), x + ' mL']);
  return {
    title: q.label,
    content: pairs.map(([k, x]) => '<span>' + k + '<b>' + x + '</b></span>').join(''),
  };
}
