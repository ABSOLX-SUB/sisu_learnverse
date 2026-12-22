import { bench, labelledBench } from '../bst/bench.js';
import { project } from '../et/projection.js';
import { graphBench, fmt } from '../sft/graph-bench.js';
import {
  ink,
  soil,
  leaf,
  pine,
  lime,
  gold,
  white,
  sky,
  teal,
  steel,
  ground,
  positions,
  readout,
} from './field.js';
import { breedingCourse, square, draws, recessiveCount, expected, varieties } from './breeding.js';

const courses = [breedingCourse((a) => a), breedingCourse((_, b) => b)];
const purple = '9858df',
  mint = '7be6bb',
  slate = '34596e',
  ivory = 'edf7f2',
  amber = 'f08b35';
function progress(id, n, v, p) {
  const q = courses[0][id].steps[n];
  if (id === 'alleleDraw' && n === 3) return v === q.answer ? p : 1;
  if (q.dial) return Number((Math.round((v * p) / q.dial.step) * q.dial.step).toFixed(1));
  return v === q.answer ? p * p * (3 - 2 * p) : 0;
}

export function flower(b, x, y, z, c, size = 1) {
  b.tube(x, y + 0.42 * size, z, 0.062 * size, 0.84 * size, pine);
  for (const s of [-1, 1]) {
    b.box(
      x + s * 0.176 * size,
      y + size * (0.359 + s * 0.084),
      z,
      0.458 * size,
      0.08 * size,
      0.16 * size,
      s < 0 ? leaf : lime,
      -1,
      s * 0.53,
    );
  }
  for (let j = 0; j < 8; j++) {
    const a = (j * Math.PI) / 4;
    b.box(
      x + 0.219 * size * Math.cos(a),
      y + (0.87 + 0.176 * Math.sin(a)) * size,
      z - 0.135 * size * Math.sin(a),
      0.245 * size,
      0.24 * size,
      0.205 * size,
      j % 2 || c === white ? c : 'c48bf8',
      -1,
      a,
    );
  }
  b.tube(x, y + 0.93 * size, z + 0.085 * size, 0.263 * size, 0.215 * size, gold, 0.8);
}

function cardTray(b, n, k, tag) {
  b.box(0, 0.06, 0, 6.12, 0.23, 2.97, ink);
  b.box(0, 0.23, 0, 6.15, 0.13, 3, steel);
  b.box(0, 0.31, 0, 5.98, 0.055, 2.87, slate);
  if (n < 2) {
    square.forEach((pair, i) => {
      const x = (i - 1.5) * 1.44,
        hidden = n === 0 && i === 2 && !k;
      const lift = n === 0 ? (i === 2 ? k : 0) : Number(i < k);
      b.box(x, 0.4, 0, 1.3, 0.11, 2.52, n === 0 && i === 2 ? gold : ivory);
      b.tube(x, 0.52, -0.34, 1, 0.16, teal);
      b.tube(x, 0.73, -0.34, 0.76, 0.37, 'c45131', 1.24);
      b.tube(x, 0.924, -0.34, 1.04, 0.116, 'ed8a50');
      b.tube(x, 0.993, -0.34, 0.895, 0.044, soil);
      if (!hidden) flower(b, x, 1, -0.34, pair === 'aa' ? white : purple, 0.82 + 0.24 * lift);
      b.box(x, 0.48, 1.18, 0.84, 0.041, 0.15, ink);
      tag(hidden ? '?' : pair);
      for (let j = 0; j < 2; j++) {
        const c = hidden ? steel : pair[j] === 'A' ? purple : white;
        b.box(x + 0.27 * (2 * j - 1), 0.516 + lift * 0.12, 0.77, 0.47, 0.102, 0.658, c);
      }
    });
    return;
  }
  const count = n === 2 ? draws.length : Math.round(k * draws.length);
  for (let i = 0; i < draws.length; i++) {
    const x = ((i % 10) - 4.5) * 0.573,
      z = (Math.floor(i / 10) - 1.5) * 0.671;
    b.tube(x, 0.37, z, 0.54, 0.07, ink);
    if (i >= count) continue;
    const light = n === 2 ? i < k : draws[i] === 'aa';
    const h = light ? 0.27 : 0.135;
    b.tube(x, 0.4 + h / 2, z, 0.464, h, light ? white : purple, 0.96);
    if (light) b.tube(x, 0.41 + h, z, 0.145, 0.024, gold);
  }
}

function grain(b, x, z, h) {
  b.tube(x, 0.5 + h / 2, z, 0.045, h, pine);
  for (const s of [-1, 1]) {
    b.box(x + 0.103 * s, 0.5 + h * 0.5, z, 0.388, 0.051, 0.093, s < 0 ? lime : leaf, -1, s * 0.85);
    for (let i = 0; i < 3; i++)
      b.box(
        x + 0.056 * s,
        0.47 + h + i * 0.09,
        z,
        0.132,
        0.076,
        0.091,
        s < 0 ? gold : 'ffdf76',
        -1,
        0.58 * s,
      );
  }
}

function plots(b, n, k, tag) {
  ground(b);
  for (const [i, { name, wet, dry }] of varieties.entries()) {
    const x = (i - 0.5) * 2.94;
    const active = n < 2 ? n === i : i === 1 && k > 0;
    b.box(x, 0.411, 0, 2.745, 0.105, 2.66, active ? gold : pine);
    b.box(x, 0.476, 0, 2.617, 0.061, 2.535, n === 3 && i === 1 ? ivory : soil);
    if (n === 3 && i === 1) {
      // A cutaway seed bank with three sample jars on a sliding shelf.
      b.box(x, 1.255, -0.955, 2.23, 1.53, 0.154, slate);
      for (const s of [-1, 1]) b.box(x + s * 1.047, 1.25, -0.423, 0.132, 1.5, 1.13, steel);
      b.box(x, 2, -0.415, 2.358, 0.176, 1.31, teal);
      b.box(x, 2.105, -0.415, 2.124, 0.067, 1.14, mint);
      for (let j = 0; j < 2; j++) {
        const z = -0.4 + (j === 0 ? k * 0.99 : 0),
          y = 0.574 + j * 0.71;
        b.box(x, y, z, 1.952, 0.12, 1.032, steel);
        b.box(x, y, z + 0.53, 1.98, 0.14, 0.06, ivory);
        for (let c = -1; c <= 1; c++) {
          const px = x + 0.621 * c;
          b.tube(px, y + 0.321, z, 0.499, 0.51, sky, 1, 0.32);
          b.tube(px, y + 0.239, z, 0.409, 0.303, [gold, 'a55136', lime][c + 1]);
          b.tube(px, y + 0.57, z, 0.53, 0.124, teal);
          b.box(px, y + 0.33, z + 0.247, 0.23, 0.143, 0.036, white);
        }
      }
    } else {
      for (let j = 0; j < (n === 3 ? 3 : 1); j++)
        for (let r = -1; r <= 1; r++)
          grain(b, x + 0.75 * r, -0.78 + j * 0.68, 0.88 + 0.1 * Math.cos(r * 3 + j));
      if (n < 3) {
        const heights = [wet, dry];
        heights.forEach((value, j) => {
          const h = value * 0.28,
            px = x + (j - 0.5) * 1.08;
          b.box(px, 0.51 + h / 2, 0.415, 0.767, h, 0.79, j ? amber : teal);
          b.box(px, 0.535 + h, 0.415, 0.79, 0.057, 0.82, j ? gold : sky);
        });
        if (n < 2 && active) {
          // The moving pointer starts at wet yield and tracks the proposed loss.
          b.box(x, 0.544 + (wet - k) * 0.28, 0.88, 1.95, 0.052, 0.083, white);
        }
      }
    }
    b.box(x, 0.524, 1.135, 0.82, 0.09, 0.24, ink);
    tag(name);
  }
}

function build(b, id, n, v, p, tag = () => {}) {
  const k = progress(id, n, v, p);
  if (id === 'alleleDraw') cardTray(b, n, k, tag);
  else plots(b, n, k, tag);
}

export function breedingCampus(angle = 0) {
  const b = bench(angle + 0.34, true);
  b.box(0, -0.202, 0, 6.78, 0.48, 6.86, ink);
  b.box(0, 0.065, 0, 6.8, 0.104, 6.88, steel);
  b.box(0, 0.138, 0, 6.63, 0.058, 6.72, ivory);
  for (const s of [-1, 1]) {
    b.box(3.23 * s, 0.19, 0, 0.12, 0.069, 6.56, teal);
    for (let j = -5; j <= 5; j++) b.box(j * 0.562, 0.193, 3.26 * s, 0.285, 0.066, 0.078, gold);
  }
  for (const [i, id] of ['alleleDraw', 'seasonYields'].entries()) {
    const mini = bench(0.18, true),
      z = (i - 0.5) * 3.14;
    build(mini, id, i ? 3 : 1, i ? 1 : 3, 1);
    for (const [x, y, d, w, h, l, c, top, r, tilt, glass] of mini.parts)
      b.box(
        x * 0.966,
        0.18 + (y - 0.18) * 0.966,
        z + d * 0.966,
        w * 0.966,
        h * 0.966,
        l * 0.966,
        c,
        top,
        tilt,
        r,
        glass,
      );
    b.tag(i ? 0 : -0.6, i ? 0.95 : 1.48, z, String(i + 1));
  }
  return labelledBench(b);
}

function display(ctx, id, n, v, p, t = (a) => a) {
  const q = courses[t(0, 1)][id].steps[n],
    k = progress(id, n, v, p);
  const panel = readout(ctx, q, v, k);
  if (!panel) return;
  const { box, text } = panel;
  if (id === 'alleleDraw') {
    if (n < 2) {
      text('Aa × Aa', 216, 123, 245, gold, 44);
      text(
        n === 0 ? t('Row × column', 'පේළිය × තීරුව') : t('Purple', 'දම්') + '   ' + k + ' / 4',
        216,
        193,
        284,
        white,
        32,
      );
      for (let i = 0; i < 2; i++) {
        text('Aa'[i], 517 + 152 * i, 91, 100, sky, 36);
        text('Aa'[i], 407, 151 + i * 64, 60, sky, 36);
      }
      square.forEach((pair, i) => {
        const x = 517 + (i % 2) * 152,
          y = 151 + Math.floor(i / 2) * 64;
        const focus = n === 0 && i === 2;
        box(x - 69, y - 28, 138, 56, focus ? gold : n === 1 && i < k ? mint : ivory);
        text(focus && !k ? '?' : pair, x, y, 104, ink, 38);
      });
    } else {
      const total = n === 2 ? draws.length : Math.round(draws.length * k),
        count = n === 2 ? k : recessiveCount(draws.slice(0, total));
      text(n === 2 ? t('Prediction', 'අනාවැකිය') : t('Sample', 'නියැදිය'), 231, 106, 286, sky);
      text(total ? count + ' / ' + total : '–', 231, 187, 292, white, 51);
      text(n === 2 ? 'P(aa)' : t('Expected in 40', 'වාර 40ක අපේක්ෂාව'), 596, 106, 330, mint);
      text(n === 2 ? '1 / 4' : expected, 596, 187, 250, gold, 51);
    }
    return;
  }
  const { name, wet, dry } = varieties[n];
  text(name + '  ·  t/ha', 196, 100, 224, gold, 34);
  text(t('Drop', 'අඩුව') + '   ' + fmt(k), 196, 187, 244, white, 32);
  [wet, dry].forEach((val, j) => {
    const y = 114 + j * 84;
    text(j ? t('Dry', 'වියළි') : t('Wet', 'තෙත්'), 372, y, 110, white, 29);
    box(441, y - 19, 248, 38, slate);
    box(441, y - 19, (248 * val) / 5, 38, j ? gold : sky);
    text(val, 737, y, 83, j ? gold : sky, 34);
  });
}

export function breedingModel(id, n, v, angle = 0, p = 1) {
  const labels = [];
  const frame = graphBench(
    {
      [id]: (b, n, v, p) =>
        build(b, id, n, v, p, (name) => {
          labels.push([b.parts.at(-1), name]);
        }),
    },
    display,
    id,
    n,
    v,
    angle,
    p,
  );
  for (const part of frame.parts) {
    for (let j = 0; j < 6; j++) part[j] *= 0.88;
    part[1] -= 0.59;
  }
  const q = courses[0][id].steps[n];
  if (q.marked) frame.pins = positions(2).map((x, i) => [x, 218, 'AB'[i]]);
  if (labels.length) {
    const draw = frame.lettering;
    frame.lettering = (canvas, t) => {
      draw(canvas, t);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      for (const [part, label] of labels) {
        const [x, y] = project(part);
        ctx.fillStyle = '#' + ink;
        ctx.beginPath();
        ctx.roundRect(x - 29, y - 11, 58, 37, 10);
        ctx.fill();
        ctx.fillStyle = '#fff';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.font = 'bold 28px system-ui';
        ctx.fillText(label, x, y + 8);
      }
      ctx.restore();
    };
  }
  return frame;
}
export function breedingView(id, n, v, t, course, p = 1) {
  const strip = (...pairs) => ({
    title: course.steps[n].label,
    content: pairs.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'alleleDraw') {
    if (n < 2) return strip([t('Purple', 'දම්'), 'AA, Aa'], [t('White', 'සුදු'), 'aa']);
    return strip([t('White', 'සුදු'), 'aa'], [t('Draws', 'වාර'), draws.length]);
  }
  if (n === 3) return strip(['A', course.steps[n].choices[0]], ['B', course.steps[n].choices[1]]);
  if (n === 2) return strip([t('Wet', 'තෙත්'), 't/ha'], [t('Dry', 'වියළි'), 't/ha']);
  return strip(
    [t('Wet', 'තෙත්'), varieties[n].wet],
    [t('Dry', 'වියළි'), varieties[n].dry],
    [t('Drop', 'අඩුව'), fmt(progress(id, n, v, p)) + ' t/ha'],
  );
}
