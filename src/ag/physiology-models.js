import { project } from '../et/projection.js';
import { graphBench, fmt } from '../sft/graph-bench.js';
import { fiveBenchCampus } from '../sft/five-bench.js';
import {
  ground,
  ink,
  soil,
  pine,
  leaf,
  lime,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
  positions,
  readout,
} from './field.js';
import { physiologyCourse, gross, respiration, net, masses, days } from './physiology.js';
const courses = [physiologyCourse((a) => a), physiologyCourse((_, b) => b)];
const mint = '72efbe',
  clay = 'c45131',
  rim = 'f09154',
  amber = 'ff9226',
  jade = '4aae4c',
  slate = '3a6073',
  pale = 'd7ecee';
const { sin, cos, PI } = Math;
function progress(id, n, v, p) {
  const q = courses[0][id].steps[n];
  return q.dial
    ? Number((Math.round((v * p) / q.dial.step) * q.dial.step).toFixed(1))
    : v === q.answer
      ? p * p * (3 - 2 * p)
      : 0;
}
function deck(b) {
  b.box(0, 0.08, 0, 6.14, 0.23, 2.96, ink);
  b.box(0, 0.235, 0, 6.08, 0.14, 2.9, steel);
  b.box(0, 0.337, 0, 6.11, 0.082, 2.93, pale);
  for (const x of [-2.89, 2.89])
    for (const z of [-1.29, 1.29]) b.tube(x, 0.39, z, 0.096, 0.032, ink);
}
function pot(b, x, d, c = clay, bases) {
  b.tube(x, 0.446, 0, d * 1.12, 0.121, ink);
  bases?.push(b.parts.at(-1));
  b.tube(x, 0.732, 0, d * 0.72, 0.52, c, 1.33);
  b.tube(x, 0.97, 0, d, 0.107, c === clay ? rim : teal);
  b.tube(x, 1.023, 0, d * 0.87, 0.038, soil);
}
// A tapered blade with a raised midrib. Angle is measured from the horizontal.
function blade(b, x, y, z, length, a, yaw, color) {
  const dx = cos(a) * cos(yaw),
    dy = sin(a),
    dz = -cos(a) * sin(yaw);
  const segment = (s, w, h, d, c, rise = 0) =>
    b.box(
      x + dx * length * s,
      y + dy * length * s + rise,
      z + dz * length * s,
      w * length,
      h * length,
      d * length,
      c,
      -1,
      a,
      yaw,
    );
  segment(0.44, 0.73, 0.093, 0.34, color);
  segment(0.45, 0.45, 0.099, 0.5, color);
  segment(0.86, 0.23, 0.075, 0.19, color);
  segment(0.46, 0.93, 0.026, 0.039, lime, 0.044 * length);
}
function plant(b, x, y, h, r, z = 0) {
  b.tube(x, y + h / 2, z, 0.068, h, pine, 0.7);
  for (let i = 0; i < 6; i++)
    blade(
      b,
      x,
      y + h * (0.27 + 0.121 * i),
      z,
      r * (1 - 0.064 * i),
      0.33 + 0.066 * i,
      PI * i + 0.53 * sin(i * 1.7),
      [leaf, jade, '79c446'][i % 3],
    );
  b.tube(x, y + h, z, 0.135, 0.213, lime, 0.2);
}
function carbonBalance(b, n, v, p) {
  deck(b);
  const k = progress('carbonBalance', n, v, p);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.89,
      active = n === 3 ? i === 1 : n === i;
    const gain = n === 3 && active ? k : gross[i];
    b.box(x, 0.421, 0, 1.69, 0.08, 2.47, active ? gold : steel);
    b.tube(x, 1.52, -0.92, 0.091, 2.15, ink);
    b.box(x, 2.58, -0.44, 0.1, 0.096, 1, ink);
    b.tube(x, 2.51, 0, 1.12, 0.24, active ? teal : slate, 0.68);
    b.tube(x, 2.38, 0, 0.988, 0.071, gain ? gold : steel);
    if (gain) b.tube(x, 1.64, 0, 1.55, 1.405, 'fff3a8', 0.64, 0.04 + (0.16 * gain) / 12);
    pot(b, x, 0.93);
    plant(b, x, 1.03, 0.98, 0.668);
    // The front gauge represents the student's net reading, centred on zero.
    const amount = n === 3 ? net(gain) : n === 0 ? net(gain) * k : k;
    b.box(x, 0.514, 1.02, 1.5, 0.116, 0.244, ink);
    if (active) {
      const offset = amount * 0.078;
      b.box(
        x - 0.32 + offset * 0.5,
        0.582,
        1.02,
        Math.max(0.01, Math.abs(offset)),
        0.033,
        0.175,
        offset < 0 ? red : mint,
      );
      b.box(x - 0.32 + offset, 0.62, 1.02, 0.075, 0.094, 0.227, white);
      for (let j = 0; j < Math.ceil(gain / 2); j++)
        b.tube(
          x + 0.57 * cos(j * 2.4),
          2.32 - 0.71 * ((j * 0.247 + k * 0.59) % 1),
          0.56 * sin(j * 2.4),
          0.071,
          0.107,
          gold,
        );
    }
  }
}
function transport(b, n, v, p, bases) {
  deck(b);
  const k = progress('leafTransport', n, v, p);
  if (n < 2) {
    // Cross section through a stem with a fruit below its source leaf.
    b.box(0, 0.674, 0, 4.64, 0.59, 1.74, soil);
    b.box(0, 0.988, 0, 4.72, 0.08, 1.8, '9cce4e');
    for (const s of [-1, 1]) {
      b.box(0.61 * s, 0.72, 0.91, 1.39, 0.068, 0.049, white, -1, -s * 0.295);
      for (let j = 1; j <= 3; j++)
        b.box(s * 0.31 * j, 0.814 - 0.1 * j, 0.926, 0.061, 0.32, 0.051, white, -1, -s * 0.4);
    }
    b.tube(0, 1.785, 0, 0.529, 1.56, pine);
    b.tube(-0.16, 1.57, 0.271, 0.183, 1.934, water);
    b.tube(0.16, 1.981, 0.271, 0.182, 1.173, amber);
    b.box(-0.16, 0.706, 0.59, 0.143, 0.77, 0.156, water, -1, PI / 2, PI / 2);
    blade(b, 0, 2.38, 0, 1.51, 0.32, 0.11, leaf);
    blade(b, 0, 2.28, 0, 1.68, 0.315, PI, jade);
    blade(b, 0, 1.58, 0, 1.09, 0.44, PI + 0.56, leaf);
    b.box(0.69, 1.65, 0.085, 1.057, 0.088, 0.093, pine, -1, 0.25);
    b.box(0.69, 1.65, 0.252, 1.057, 0.07, 0.075, amber, -1, 0.25);
    b.tube(1.2, 1.661, 0.085, 0.071, 0.292, pine);
    const d = 0.47 + (n === 1 ? 0.21 * k : 0);
    b.tube(1.2, 1.372, 0.085, d, 0.25, red, 0.77);
    b.tube(1.2, 1.177, 0.085, d * 0.56, 0.19, clay, 1.78);
    b.tube(1.2, 1.519, 0.085, 0.23, 0.063, leaf, 0.25);
    for (let j = 0; j < 4; j++) {
      const u = (j + k) / 4;
      if (n === 0) b.tube(-0.16, 0.687 + u * 1.91, 0.37, 0.122, 0.135, sky);
      else
        b.tube(
          0.16 + Math.max(0, 2 * u - 1) * 1.04,
          u < 0.5 ? 2.48 - 1.88 * u : 1.54 + (2 * u - 1) * 0.25,
          0.36,
          0.123,
          0.116,
          gold,
        );
    }
    return;
  }
  for (const s of [-1, 1]) {
    const x = 1.37 * s;
    pot(b, x, 1.19, slate, bases);
    if (s < 0) plant(b, x, 1.03, 1.36, 0.79);
    else b.tube(x, 1.706, 0, 0.067, 1.36, steel);
    // Lift the clear covers after observation.
    const lift = n === 3 ? k : 0,
      wet = n === 2 ? k : 1 - lift;
    if (lift < 1) {
      // Gather the film at the stem and taper the shoulders into a sealed top.
      const h = 1.49 * (1 - lift),
        y = 1.14 + lift * 1.49;
      b.tube(x, y + 0.105 * h, 0, 0.31, 0.21 * h, sky, 6, 0.25);
      b.tube(x, y, 0, 0.36, 0.067, gold);
      b.tube(x, y + 0.51 * h, 0, 1.86, 0.6 * h, sky, 1, 0.18);
      b.tube(x, y + 0.905 * h, 0, 1.86, 0.19 * h, sky, 0.32, 0.26);
      b.box(x, y + h, 0, 0.66, 0.039, 0.09, sky);
      for (const side of [-1, 1]) {
        b.box(
          x + side * 0.624,
          y + 0.904 * h,
          0,
          0.681,
          0.034,
          0.033,
          pale,
          -1,
          -side * Math.atan2(h * 0.19, 0.63),
        );
        b.box(x + side * 0.911, y + 0.51 * h, 0, 0.036, h * 0.6, 0.036, sky);
      }
      if (s < 0 && wet > 0)
        for (let j = 0; j < 16; j++) {
          const a = j * 2.4;
          b.tube(
            x + 0.932 * cos(a),
            y + h * (0.25 + 0.53 * ((0.39 * j) % 1)),
            0.932 * sin(a),
            0.137 * wet,
            0.184 * wet,
            water,
            0.38,
          );
        }
    }
  }
}
function shoots(b, n, v, p, bases) {
  deck(b);
  const k = progress('shootTips', n, v, p);
  for (const s of [-1, 1]) {
    const x = s * 1.4,
      t = n === 2 ? k : n === 3 ? 1 : 0;
    pot(b, x, 1.31, clay, bases);
    const h = s < 0 ? 1.358 + 0.34 * t : 1.264;
    b.tube(x, 1.032 + h / 2, 0, 0.108, h, pine, 0.72);
    if (s < 0) {
      b.tube(x, 1.06 + h, 0, 0.194, 0.294, lime, 0.22);
      if (n === 0 || n === 3)
        b.tube(x, 1.05 + h - (n === 3 ? 0.831 * k : 0), 0, 0.335 + 0.244 * k, 0.076, gold);
    } else b.tube(x, 1.036 + h, 0, 0.133, 0.056, 'ffdf9e');
    for (let j = 0; j < 4; j++) {
      const y = 1.315 + 0.225 * j,
        side = j % 2 ? 1 : -1,
        a = side > 0 ? 0 : PI;
      blade(b, x, y, 0, 0.738, 0.228, a + (j < 2 ? 0.37 : -0.38), leaf);
      const length = 0.124 + t * (s > 0 ? 0.836 : 0.112);
      const dx = side * 0.772 * length,
        dy = 0.636 * length;
      b.box(x + dx / 2, y + dy / 2, 0, length, 0.069, 0.074, jade, -1, side * 0.689);
      b.tube(x + dx, y + dy, 0, 0.118, 0.181, lime, 0.29);
      if (length > 0.28) {
        blade(b, x + dx, y + dy, 0, 0.47 * length, 0.716, a, jade);
        blade(b, x + dx, y + dy, 0, 0.455 * length, 0.752, a + 1.97, '83c844');
      }
    }
    if (n === 1) {
      b.tube(x, 2.81, 0, 0.766, 0.086, gold);
      for (let j = 0; j < 4; j++)
        b.tube(
          x + 0.61 * cos(j * 1.68),
          2.696 - 1.527 * ((j / 4 + 0.8 * k) % 1),
          0.63 * sin(j * 1.68),
          0.1,
          0.17,
          water,
          0.29,
        );
    }
  }
}
function curve(b, n, v, p) {
  ground(b);
  const k = progress('cropCurve', n, v, p);
  if (n === 3) {
    b.box(0, 0.441, 0, 3.55, 0.151, 1.824, soil);
    for (const x of [-1.84, 1.84]) b.tube(x, 1.47, 0, 0.056, 2.2, ink);
    for (let j = 0; j < k; j++) {
      const y = 0.68 + j * 0.352;
      b.box(0, y, 0, 3.55, 0.075, 1.824, j % 2 ? leaf : jade);
      for (const x of [-1.25, -0.42, 0.42, 1.25])
        for (const s of [-1, 1]) blade(b, x, y + 0.043, 0, 0.795, 0.035, (s * PI) / 2, lime);
      b.box(0, y, 0.917, 3.56, 0.081, 0.038, mint);
    }
    return;
  }
  const pair = n === 2 ? 3 : 1;
  masses.forEach((m, i) => {
    const x = (i - 2) * 1.13;
    const focus = i === pair || i === pair + 1;
    b.box(x, 0.415, 0, 1.066, 0.12, 2.393, focus && (n > 0 || k > 0) ? gold : teal);
    b.box(x, 0.55, 0, 0.961, 0.175, 2.3, soil);
    const h = 0.24 + m * 0.113;
    for (const z of [-0.518, 0.494]) plant(b, x, 0.635, h, 0.232 + Math.sqrt(m) * 0.081, z);
  });
  const span = n === 0 ? 1.13 * k : 1.13;
  b.box((pair - 2) * 1.13 + span / 2, 0.58, 1.27, span + 0.075, 0.074, 0.086, gold);
  if (n > 0) b.tube((pair - 1) * 1.13, 0.619 + 0.45 * k, 1.27, 0.094, 0.112 + 0.9 * k, gold);
}
const models = { carbonBalance, leafTransport: transport, shootTips: shoots, cropCurve: curve };
export function physiologyCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['carbonBalance', 2, 8, -1.56, -1.275, 1],
    ['leafTransport', 2, 0, 1.56, -1.275, 1],
    ['shootTips', 2, 1, -1.56, 1.275, 1],
    ['cropCurve', 1, 1.2, 1.56, 1.275, 1],
  ]);
}
// Keep the readouts facing the learner even when the bench rotates.
function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = progress(id, n, v, p);
  const panel = readout(ctx, q, v, k);
  if (!panel) return;
  const { box, text } = panel;
  if (id === 'carbonBalance') {
    const gain = n === 3 ? k : gross[n];
    const bars = [
      [t('Gross', 'දළ'), gain, mint],
      [t('Respiration', 'ශ්වසනය'), respiration, 'ff9b69'],
    ];
    bars.forEach(([name, value, c], i) => {
      const y = 100 + 53 * i;
      text(name, 186, y, 228, white, 30);
      box(319, y - 14, 369, 28, slate);
      if (value) box(319, y - 14, value * 30.75, 28, c);
      text(value, 737, y, 74, c);
    });
    const val = n === 3 ? net(k) : n === 0 ? (k > 0 ? -2 : '?') : k;
    text(
      t('Net change', 'ශුද්ධ වෙනස') + '   ' + (val === '?' ? '?' : fmt(val)),
      420,
      216,
      666,
      gold,
      36,
    );
  } else if (id === 'leafTransport' || id === 'shootTips') {
    const flow = id === 'leafTransport';
    const pair = flow
      ? n === 1
        ? [t('Mature leaf', 'මේරූ පත්‍රය'), t('Fruit', 'ඵලය')]
        : [t('Leafy twig', 'පත්‍ර සහිත රිකිල්ල'), t('Bare support', 'පත්‍ර රහිත ආධාරකය')]
      : courses[t(0, 1)].shootTips.steps[0].choices;
    pair.forEach((a, i) => {
      box(83 + i * 359, 90, 314, 80, slate);
      text(a, 240 + 359 * i, 131, 289, white, 31);
    });
    if (flow && n === 1) {
      text(t('Sugar', 'සීනි') + '   →', 420, 214, 628, gold);
      box(114 + 559 * k, 163, 36, 15, gold);
    } else
      text(
        flow
          ? t('After observation', 'නිරීක්ෂණයෙන් පසු')
          : n === 1
            ? t('Equal light and water', 'සමාන ආලෝකය හා ජලය')
            : t('Side buds', 'පාර්ශ්වික අංකුර'),
        420,
        213,
        661,
        mint,
      );
  } else if (n === 3) {
    text(
      t('One-sided leaf area', 'පත්‍රවල එක් පැත්තක වර්ගඵලය') + '   6 m²',
      420,
      97,
      688,
      white,
      30,
    );
    text(t('Ground area', 'බිම් වර්ගඵලය') + '   2 m²', 420, 151, 650, mint, 30);
    text('LAI    =    ' + k, 420, 214, 555, gold, 37);
  } else {
    const xs = days.map((d) => 189 + d * 26.4),
      ys = masses.map((m) => 195 - m * 7.27);
    const highlight = n === 0 ? (k > 0 ? 1 : -1) : n === 1 ? 1 : 3;
    box(132, 78, 3, 122, steel, 1);
    box(132, 199, 610, 3, steel, 1);
    text('g', 92, 109, 49, mint, 29);
    text(t('Day', 'දින'), 94, 230, 68, white, 24);
    for (let i = 1; i < days.length; i++) {
      const dx = xs[i] - xs[i - 1],
        dy = ys[i] - ys[i - 1];
      ctx.save();
      ctx.translate(xs[i - 1], ys[i - 1]);
      ctx.rotate(Math.atan2(dy, dx));
      box(0, -3, Math.hypot(dx, dy), 6, highlight === i - 1 ? gold : mint, 2);
      ctx.restore();
    }
    days.forEach((day, i) => {
      const bright = highlight >= 0 && (i === highlight || i === highlight + 1);
      box(xs[i] - 9, ys[i] - 9, 18, 18, bright ? gold : mint, 9);
      text(masses[i], xs[i], ys[i] - 24, 93, bright ? gold : white, 28);
      text(day, xs[i], 229, 92, bright ? gold : white, 27);
    });
  }
}
export function physiologyModel(id, n, v, angle = 0, p = 1) {
  const bases = [];
  const rig = { [id]: (...args) => models[id](...args, bases) };
  const frame = graphBench(rig, display, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  if (bases.length) {
    // Project both pot bases to keep A/B attached when the view is turned around.
    const draw = frame.lettering;
    frame.lettering = (canvas, t) => {
      draw(canvas, t);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      bases.forEach((part, i) => {
        const [x, y] = project(part);
        ctx.beginPath();
        ctx.roundRect(x - 22, y + 4, 44, 44, 13);
        ctx.fillStyle = '#' + ink;
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 31px system-ui, sans-serif';
        ctx.fillText('AB'[i], x, y + 26);
      });
      ctx.restore();
    };
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(q.choices.length).map((x, i) => [x, 218, 'AB'[i]]);
  return frame;
}
export function physiologyView(id, n, v, t, course, p = 1) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs
      .map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>')
      .join(''),
  });
  const k = progress(id, n, v, p);
  if (id === 'carbonBalance')
    return strip(
      [t('Gross', 'දළ'), n === 3 ? k : gross[n]],
      [t('Respiration', 'ශ්වසනය'), respiration],
    );
  if (id === 'leafTransport') {
    if (n < 2)
      return strip([t('Blue', 'නිල්'), t('Water', 'ජලය')], [t('Amber', 'රන්'), t('Sugar', 'සීනි')]);
    return strip(['A', course.steps[2].choices[0]], ['B', course.steps[2].choices[1]]);
  }
  if (id === 'shootTips')
    return strip(['A', course.steps[0].choices[0]], ['B', course.steps[0].choices[1]]);
  if (n === 0)
    return strip([t('Time', 'කාලය'), t('Days', 'දින')], [t('Dry mass', 'වියළි ස්කන්ධය'), 'g']);
  if (n === 3)
    return strip([t('Ground', 'බිම'), '2 m²'], [t('Leaves', 'පත්‍ර'), '6 m²'], ['LAI', k]);
  return strip(
    [t('Days', 'දින'), n === 1 ? '5–10' : '15–20'],
    [t('Gain', 'වැඩිවීම'), fmt(k) + ' g/d'],
  );
}
