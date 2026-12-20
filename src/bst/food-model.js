import { bench } from './bench.js';
import { acidity, gravity, juice, cabbage, activity, heat, records } from './food-course.js';

const ink = '20394e',
  metal = '91a9ba',
  cream = 'fff3d7',
  white = 'f8faf9',
  teal = '148578',
  lime = '98c749',
  gold = 'ffbd3d',
  red = 'e45c32',
  blue = '399fe4';
const mix = (a, b, p) => a + (b - a) * p;
const positions = [-1.95, 0, 1.95];
export function frameIndex(id, n, v, p = 1) {
  if (id === 26) return [mix(1, v, p), mix(1, 5, p), 5, mix(4, 5, p)][n];
  return [mix(1, 3, p), mix(1, v, p), 3 + v * p, mix(5, 7, p)][n];
}
export function graphValue(values, frame) {
  const i = Math.floor(frame) - 1;
  return mix(values[i], values[i + 1] ?? values[i], frame % 1);
}
function graph({ box, tube }, values, frame) {
  const x = (i) => -0.38 + (3.03 * i) / (values.length - 1);
  const y = (a) =>
    0.68 + ((a - Math.min(...values)) * 1.67) / (Math.max(...values) - Math.min(...values));
  box(1.13, 1.42, -0.69, 3.68, 2.66, 0.17, ink);
  box(1.13, 1.43, -0.587, 3.48, 2.41, 0.05, 'e6f4f4');
  for (let i = 0; i < 5; i++) box(1.13, 0.68 + i * 0.417, -0.548, 3.18, 0.019, 0.02, metal);
  values.forEach((a, i) => {
    box(x(i), 1.42, -0.55, 0.014, 2, 0.015, metal);
    if (i) {
      const dx = x(i) - x(i - 1),
        dy = y(a) - y(values[i - 1]);
      box(
        x(i) - dx / 2,
        y(a) - dy / 2,
        -0.48,
        0.059,
        Math.hypot(dx, dy),
        0.06,
        teal,
        -1,
        -Math.atan2(dx, dy),
      );
    }
    box(x(i), y(a), -0.43, 0.139, 0.09, 0.139, ink, 1, Math.PI / 2, Math.PI / 2);
  });
  const cx = x(frame - 1),
    cy = y(graphValue(values, frame));
  box(cx, cy / 2 + 0.21, -0.37, 0.033, cy - 0.42, 0.03, red);
  box(cx, cy, -0.295, 0.227, 0.112, 0.227, red, 1, Math.PI / 2, Math.PI / 2);
  for (const a of [0, 2.2]) tube(a, 0.097, -0.69, 0.62, 0.09, metal);
}
function burette({ box, tube }, n, v, p) {
  const reading = n === 0 ? mix(1.2, v, p) : 1.2 + v * p;
  box(-0.76, 0.165, 0, 3.72, 0.238, 2.13, ink);
  tube(-2.03, 1.73, -0.24, 0.116, 2.96, metal);
  for (const y of [1.82, 2.85]) {
    box(-1.18, y, -0.24, 1.7, 0.09, 0.12, metal);
    tube(-2.03, y, -0.24, 0.24, 0.21, teal);
  }
  const x = -0.36;
  tube(x, 2.21, -0.22, 0.36, 1.94, white, 1, 0.15);
  const surface = 3.04 - (reading - 1.2) * 0.55;
  tube(x, (surface + 1.27) / 2, -0.22, 0.287, surface - 1.27, '42bbd5');
  tube(x, surface, -0.22, 0.34, 0.036, ink);
  for (let i = 0; i <= 30; i++)
    box(x + 0.21, 3.04 - i * 0.055, -0.02, i % 5 ? 0.15 : 0.32, 0.016, 0.045, ink);
  box(x, 1.25, -0.22, 0.6, 0.11, 0.14, teal);
  tube(x, 1.12, -0.22, 0.084, 0.23, metal);
  tube(x, 0.56, -0.22, 0.97, 0.55, white, 0.34, 0.14);
  tube(x, 0.91, -0.22, 0.34, 0.18, white, 1, 0.14);
  const h = 0.12 + (reading - 1.2) * 0.078;
  tube(x, 0.29 + h / 2, -0.22, 0.94, h, reading >= 2.6 ? 'f5b1bc' : cream, 1 - h);
  if (p < 1 && reading > 1.2)
    tube(x, 0.71 + 0.29 * (1 - ((6 * p) % 1)), -0.22, 0.084, 0.117, blue, 0.31);
  tube(1.96, 0.69, 0, 1.21, 1.28, cream);
  tube(1.96, 1.47, 0, 1.21, 0.31, cream, 0.47);
  tube(1.96, 1.71, 0, 0.56, 0.21, cream);
  tube(1.96, 1.86, 0, 0.63, 0.154, teal);
  tube(1.96, 0.68, 0, 1.22, 0.54, teal);
}
function compare(b, id, n, v, p) {
  const { box, tube, tag } = b;
  const selectable =
    (id === 23 && n === 2) ||
    (id === 24 && n === 1) ||
    (id === 25 && (n === 0 || n === 2)) ||
    (id === 27 && n === 2) ||
    (id === 30 && n === 0);
  positions.forEach((x, i) => {
    const focus = selectable && v === i;
    box(x, 0.16, 0, 1.72, 0.23, 2.34, focus ? teal : ink);
    box(x, 0.303, 0, 1.62, 0.056, 2.22, focus ? '91edcb' : 'c7d7df');
    tag(x, 0.28, 1.36, 'ABC'[i]);
    if (id === 24) {
      tube(x, 1.24, 0, 0.92, 1.8, white, 1, 0.105);
      tube(x, 1.01, 0, 0.86, 1.35, cream);
      tube(x, 0.375, 0, 1.3, 0.09, teal);
      const reading = n === 2 && i === 2 ? mix(1.02, v, p) : gravity[i];
      const y = 1.34 + (reading - 1.026) * 48 + (1 - p) * 0.22;
      tube(x, y, 0, 0.42, 0.53, red, 0.6);
      tube(x, y + 0.69, 0, 0.129, 0.94, white);
      for (let k = 0; k < 8; k++) tube(x, y + 0.33 + k * 0.094, 0, 0.144, 0.031, k % 2 ? ink : red);
      tube(x, y + 1.168, 0, 0.15, 0.072, teal);
      return;
    }
    if (id === 30) {
      const pure = n === 1 && i === 0 ? 100 - v : n === 2 && i === 2 ? 100 - v * 0.4 : records[i];
      const filled = 1.69 * (0.4 + 0.6 * p);
      if (n === 3) {
        tube(x, 0.44, 0, 1.46, 0.21, teal);
        tube(x, 0.71, 0, 1.38, 0.37, i === 2 ? 'dc9b5d' : 'e9bc84', 0.3);
      } else {
        tube(x, 1.25, 0, 1.18, 1.78, white, 1, 0.1);
        if (pure > 0) tube(x, 0.36 + (filled * pure) / 200, 0, 1.1, (filled * pure) / 100, gold);
        if (pure < 100)
          tube(
            x,
            0.36 + (filled * (100 + pure)) / 200,
            0,
            1.1,
            (filled * (100 - pure)) / 100,
            blue,
          );
        tube(x, 2.17, 0, 1.24, 0.14, teal);
        for (let k = 1; k < 10; k++)
          box(x + 0.1, 0.36 + k * 0.169, 0.596, k % 5 ? 0.2 : 0.43, 0.023, 0.034, ink);
      }
      return;
    }
    let height = 0;
    if (id === 23) height = acidity[i] * 12;
    if (id === 25) height = n < 2 ? (juice[i].ph - 3) * 1.62 : juice[i].brix * 0.16;
    if (id === 27) height = activity[i] * 0.02;
    const h = 0.1 + height * p;
    box(x, 0.34 + h / 2, -0.58, 0.83, h, 0.43, [teal, blue, red][i]);
    box(x, h + 0.35, -0.58, 0.87, 0.064, 0.46, ink);
    if (id === 27) {
      tube(x, 0.38, 0.39, 1.22, 0.095, cream);
      for (let k = 0; k < 4; k++)
        carrot(b, x + 0.23 * (k % 2 ? 1 : -1), 0.52, 0.39 + 0.24 * (k < 2 ? 1 : -1));
    } else {
      tube(x, 0.835, 0.4, 0.952, 1, white, 1, 0.085);
      tube(x, 0.735, 0.4, 0.89, 0.78, id === 25 ? 'ec892a' : cream);
      tube(x, 1.34, 0.4, 0.972, 0.043, steelBlue);
    }
  });
}
const steelBlue = '86bcca';
function carrot({ tube }, x, y, z) {
  tube(x, y, z, 0.406, 0.173, 'f17620');
  tube(x, y + 0.089, z, 0.227, 0.018, 'ffad36');
}
function basket(b, n, p) {
  const { tube, box } = b;
  for (const k of [-1, 1]) {
    const x = 1.46 * k;
    tube(x, 0.16, 0, 2.61, 0.23, ink);
    tube(x, 0.56, 0, 2.42, 0.71, metal);
    tube(x, 0.931, 0, 2.29, 0.045, k < 0 ? 'e58a4f' : '3eb6e4');
    box(x, 0.215, 1.25, 0.72, 0.143, 0.108, k < 0 ? red : blue);
    for (const s of [-1, 1]) box(x + s * 1.2, 0.81, 0, 0.34, 0.12, 0.55, ink);
  }
  const x = n === 0 ? -1.46 : mix(-1.46, 1.46, p);
  const y = n === 0 ? mix(1.72, 0.97, p) : 0.97 + 0.82 * Math.sin(Math.PI * p);
  tube(x, y, 0, 1.86, 0.075, ink);
  for (let i = 0; i < 12; i++) {
    const a = (i * Math.PI) / 6;
    tube(x + 0.907 * Math.sin(a), y + 0.165, 0.907 * Math.cos(a), 0.044, 0.36, metal);
  }
  for (const s of [-1, 1]) tube(x + s * 0.89, y + 0.57, 0, 0.06, 1.16, ink);
  box(x, y + 1.15, 0, 1.84, 0.084, 0.095, ink);
  for (let k = 0; k < 9; k++)
    carrot(b, x + ((k % 3) - 1) * 0.46, y + 0.13, (Math.floor(k / 3) - 1) * 0.46);
}
function chartLab(b, id, n, v, p) {
  const { tube, box } = b;
  const frame = frameIndex(id, n, v, p);
  const values = id === 26 ? cabbage : heat;
  graph(b, values, frame);
  const x = -1.85;
  const level = graphValue(values, frame);
  if (id === 26) {
    tube(x, 1.01, 0, 1.57, 1.91, white, 1, 0.11);
    tube(x, 0.916, 0, 1.5, 1.68, 'c4db68', 1, 0.08);
    for (let j = 0; j < 32; j++) {
      const a = j * 2.4;
      box(
        x + 0.418 * Math.sin(a),
        0.15 + j * 0.045,
        0.418 * Math.cos(a),
        0.51,
        0.14,
        0.45,
        [lime, 'd2e875', '75a948', 'f2e891'][j % 4],
        0.62,
        0.18 * Math.sin(j),
        a,
      );
    }
    tube(x, 2.01, 0, 1.63, 0.2, teal);
    tube(x, 2.13, 0, 1.43, 0.061, ink);
  } else {
    box(x, 0.22, 0, 1.85, 0.34, 1.92, ink);
    tube(x, 0.421, 0, 1.69, 0.112, level > 3 ? red : blue);
    tube(x, 1.05, 0, 1.57, 1.19, metal, 0.99, 0.11);
    tube(x, 0.95, 0, 1.46, 0.93, cream);
    tube(x, 1.65, 0, 1.62, 0.09, ink);
    tube(x, 1.77, 0, 1.56, 0.17, metal, 0.34);
    tube(x, 1.95, 0, 0.27, 0.3, ink);
    box(x, 0.24, 0.98, 0.83, 0.135, 0.052, level > 3 ? red : blue);
  }
  const bar = id === 26 ? (level - 4) * 0.74 : level * 0.32;
  box(x, 1.06, 0.88, 0.33, 1.87, 0.12, ink);
  box(x, 0.21 + bar / 2, 0.958, 0.19, bar, 0.055, id === 26 ? lime : gold);
}
function labels({ tube, box }, n, v, p) {
  if (n === 3) {
    box(0, 0.22, 0, 5.24, 0.334, 2.27, ink);
    for (const k of [-1, 1]) {
      const x = k * 1.37;
      tube(x, 0.47, 0, 1.91, 0.15, metal);
      tube(x, 1.31, 0, 1.44, 1.54, cream, 1, 0.102);
      if (k < 0) tube(x, 1.23, 0, 1.37, 1.35, 'b43e49');
      tube(x, 2.13, 0, 1.52, 0.165, gold);
      box(x, 0.24, 1.15, 1.42, 0.216, 0.067, teal);
      const h = (k < 0 ? 120 + v * p : 120) * 0.002;
      box(x, 0.24, 1.196, h, 0.095, 0.033, white);
    }
    return;
  }
  const x = -1.35;
  tube(x, 1.05, 0, 1.57, 1.97, cream);
  tube(x, 2.24, 0, 1.57, 0.42, cream, 0.47);
  tube(x, 2.5, 0, 0.73, 0.18, cream);
  tube(x, 2.71, 0, 0.827, 0.29, teal);
  tube(x, 1.07, 0, 1.59, 1.22, teal);
  tube(x, 0.512, 0, 1.61, 0.093, gold);
  box(x, 1.26, 0.798, 0.924, 0.114, 0.045, cream);
  box(x, 0.922, 0.798, 0.63, 0.08, 0.045, cream);
  // An enlarged proof alongside the bottle shows the label taking shape.
  box(1.1, 1.33, -0.07, 2.86, 2.45, 0.15, ink);
  box(1.1, 1.33, 0.021, 2.68, 2.26, 0.05, white);
  box(1.1, 2.1, 0.07, 2.68, 0.56, 0.045, teal);
  box(1.1, 1.805, 0.081, 2.67, 0.044, 0.036, gold);
  box(1.1, 0.79, 0.063, 2.39, 0.027, 0.022, metal);
  for (let i = 0; i < 19; i++)
    box(0.23 + i * 0.097, 0.514, 0.092, i % 3 ? 0.041 : 0.076, 0.306, 0.04, ink);
}
export function foodModel(id, n = 0, v = 0, angle = 0, p = 1) {
  const b = bench(angle + 0.43);
  if (id === 23 && n < 2) burette(b, n, v, p);
  else if (id === 26 || id === 28) chartLab(b, id, n, v, p);
  else if (id === 27 && n < 2) basket(b, n, p);
  else if (id === 29) labels(b, n, v, p);
  else compare(b, id, n, v, p);
  return {
    parts: b.parts,
    pins: b.pins,
    lettering:
      id === 29 && n < 3
        ? (canvas, t) => printLabel(canvas, b.projectPoint, t, n, v, p)
        : undefined,
  };
}

// Map the printed text to the board's projected local axes. The reverse stays blank.
function printLabel(canvas, point, t, n, v, p) {
  const [x, y] = point(1.1, 2.4, 0.12);
  const [right, down] = point(2.1, 2.4, 0.12);
  if (right - x < 56) return;
  const [, below] = point(1.1, 1.4, 0.12);
  const ctx = canvas.getContext('2d');
  ctx.save();
  ctx.scale(canvas.width / 840, canvas.height / 640);
  ctx.transform((right - x) / 100, (down - y) / 100, 0, (below - y) / 100, x, y);
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillStyle = '#fff';
  ctx.font = 'bold 25px sans-serif';
  ctx.fillText(t('Sisu Dairy', 'සිසු කිරි නිෂ්පාදන'), 0, 29, 230);
  ctx.fillStyle = '#15354c';
  ctx.font = 'bold 23px sans-serif';
  ctx.fillText(t('Flavoured milk', 'රස කළ කිරි'), 0, 82, 231);
  ctx.font = 'bold 20px sans-serif';
  ctx.fillText('M07    •    ' + (n === 0 ? '—' : (n === 1 ? v : 500) + ' mL'), 0, 114);
  if (n === 2 && v === 1) {
    ctx.globalAlpha = p;
    ctx.font = 'bold 17px sans-serif';
    ctx.fillText('MFD   /   EXP', 0, 143);
  }
  ctx.restore();
}
