import { chart, graphBench, fmt } from './graph-bench.js';
import { fiveBenchCampus } from './five-bench.js';
import { formulas } from './applications.js';

const ink = '152f49',
  slate = '365772',
  silver = 'c7d7df',
  steel = '91a9ba',
  teal = '078879',
  mint = '55eac6',
  blue = '468aed',
  gold = 'ffc044',
  coral = 'f47856',
  violet = '8860ec',
  white = 'f5fbff';
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => clamp(x) ** 2 * (3 - 2 * clamp(x));
const answers = {
  labReport: [1, 2, null, 1, 2],
  timeSheet: formulas,
  timeCurve: [1, 2],
  medianSlides: [1, 2, 1],
};
const progress = (id, n, v, p) => (answers[id][n] === v ? ease(p) : 0);
// Reuse the Grade 13 cycle-time table across the four applications.
const frequency = [2, 6, 8, 4];
const running = frequency.map((_, i) => frequency.slice(0, i + 1).reduce((a, b) => a + b, 0));
const total = running.at(-1);
const percentages = [0, ...running.map((c) => (c * 100) / total)];
const seconds = [0, 10, 20, 30, 40];
export function interpolate(x, xs = seconds, ys = percentages) {
  const i = xs.findIndex((a) => x <= a);
  if (i <= 0) return i === 0 ? ys[0] : ys.at(-1);
  return ys[i - 1] + ((ys[i] - ys[i - 1]) * (x - xs[i - 1])) / (xs[i] - xs[i - 1]);
}
const inverse = (y) => interpolate(y, percentages, seconds);
const median = inverse(50);
export function sheetState(n, v, p = 1) {
  const k = progress('timeSheet', n, v, p);
  const end = n === 3 ? Math.round(2 + (v - 2) * ease(p)) : 2 + Math.floor(k * 3);
  const rows = frequency.map((f, i) => [
    seconds[i + 1],
    f,
    n >= 2 || (n === 1 && i + 2 <= end && k > 0) ? running[i] : null,
    n === 3 || (n === 2 && i + 2 <= end && k > 0) ? percentages[i + 1] : null,
  ]);
  const sum = n > 0 || k > 0.65 ? total : null;
  const cell = n === 0 ? 'B6' : (n === 1 ? 'C' : 'D') + end;
  const formula =
    n === 0 ? formulas[0] : n === 1 ? '=SUM($B$2:B' + end + ')' : '=C' + end + '/$B$6';
  return { rows, sum, cell, end, formula: k > 0 || n === 3 ? formula : '=' };
}
export function pointState(n, v, p = 1) {
  if (n === 3) {
    const y = 40 + (v - 40) * ease(p);
    return { x: inverse(y), y };
  }
  const x = n === 2 ? 10 + (v - 10) * ease(p) : 40 * progress('timeCurve', n, v, p);
  return { x, y: interpolate(x) };
}
function reportState(n, v, p) {
  const k = progress('labReport', n, v, p);
  return {
    styled: n > 0 || k > 0.25,
    numbered: n > 1 || (n === 1 && k > 0.25),
    cols: n < 2 ? 0 : n === 2 ? Math.round(1 + (v - 1) * ease(p)) : 3,
    footer: n > 3 || (n === 3 && k > 0.5),
    output: n === 4 ? k : 0,
    k,
  };
}
function plinth(b, color) {
  b.box(0, 0.1, 0, 6, 0.29, 2.72, ink);
  b.box(0, 0.252, 0, 6.04, 0.085, 2.76, silver);
  b.box(0, 0.317, 0, 5.91, 0.055, 2.63, 'ddedf1');
  b.box(0, 0.103, 1.368, 2, 0.066, 0.036, color);
  for (const x of [-2.8, 2.8])
    for (const z of [-1.17, 1.17]) b.tube(x, 0.358, z, 0.115, 0.055, steel);
}
function printer(b, n, v, p) {
  const r = reportState(n, v, p);
  plinth(b, blue);
  b.box(-0.62, 0.81, -0.22, 3.63, 0.913, 1.767, slate);
  b.box(-0.62, 1.32, -0.22, 3.69, 0.18, 1.806, white);
  b.box(-0.62, 1.44, -0.33, 3.055, 0.059, 0.63, ink);
  b.box(-0.62, 0.93, 0.68, 3.055, 0.431, 0.137, ink);
  b.box(-0.62, 0.659, 0.878, 2.765, 0.065, 0.707, steel);
  // Feed the sheet forward as the output is produced.
  const h = 0.29 + r.output * 1.13;
  b.box(-0.62, 0.835, 0.667 + h / 2, 2.18, 0.047, h, white);
  for (let j = 0; j < 5; j++)
    if (h > 0.36 + 0.151 * j) b.box(-0.88, 0.873, 0.889 + 0.151 * j, 1.373, 0.028, 0.038, slate);
  b.box(-0.62, 1.82, -0.333, 2.4, 0.797, 0.045, white);
  b.box(-0.62, 2.07, -0.292, r.styled ? 1.97 : 1.24, 0.091, 0.037, r.styled ? blue : steel);
  for (let j = 0; j < 3; j++) {
    b.box(-0.827, 1.89 - 0.154 * j, -0.292, 1.18, 0.049, 0.034, steel);
    if (r.numbered) b.box(-1.54, 1.89 - 0.154 * j, -0.29, 0.1, 0.076, 0.038, teal);
  }
  for (let j = 0; j < r.cols; j++)
    b.box(-0.074 + (j * 0.593) / r.cols, 1.74, -0.29, 0.52 / r.cols, 0.394, 0.038, blue);
  b.box(0.88, 1.45, 0.35, 0.368, 0.091, 0.43, r.output > 0.1 ? mint : ink);
  // Stacked report covers and a wire-bound proof
  for (let i = 0; i < 3; i++) {
    b.box(2.063, 0.456 + 0.208 * i, 0.03, 1.31, 0.198, 1.81, [teal, blue, coral][i]);
    b.box(2.093, 0.46 + 0.208 * i, 0.035, 1.272, 0.127, 1.839, white);
  }
  b.box(2.09, 1.004, 0.02, 0.932, 0.055, 0.425, white);
  for (let j = 0; j < 5; j++) b.tube(1.534, 1.025, -0.655 + 0.33 * j, 0.116, 0.111, ink);
  const x = -1.884 + 2.25 * (n === 2 ? ease(p) : r.k);
  b.box(x, 0.99, 0.763, 0.197, 0.114, 0.065, mint);
}

function laptop(b, n, v, p) {
  plinth(b, teal);
  const { rows, end } = sheetState(n, v, p);
  b.box(-0.36, 0.433, 0.147, 4.27, 0.176, 2.07, steel);
  b.box(-0.36, 0.533, 0.147, 4.231, 0.043, 2.041, silver);
  b.box(-0.36, 1.43, -0.809, 4.255, 1.964, 0.158, ink);
  b.box(-0.36, 1.432, -0.718, 4.065, 1.747, 0.04, white);
  for (let j = 0; j < 4; j++) {
    const x = -1.86 + j;
    b.box(x, 2.115, -0.671, 0.97, 0.259, 0.044, teal);
    rows.forEach((row, i) => {
      const fill = row[j] !== null;
      b.box(
        x,
        1.842 - i * 0.291,
        -0.664,
        0.96,
        0.255,
        0.049,
        i + 2 === end && n > 0 ? 'ffe6aa' : 'd4e5ed',
      );
      if (fill)
        b.box(
          x,
          1.842 - i * 0.291,
          -0.62,
          0.29 + 0.004 * row[j],
          0.065,
          0.047,
          j >= 2 ? teal : slate,
        );
    });
  }
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 12; i++)
      b.box(
        -2.126 + i * 0.319,
        0.596,
        -0.317 + j * 0.286,
        0.273,
        0.07,
        0.231,
        i === 11 ? mint : ink,
      );
  b.box(-0.36, 0.569, 0.814, 1.313, 0.034, 0.461, steel);
  b.box(2.32, 0.515, 0.174, 0.615, 0.31, 1.076, slate);
  b.box(2.32, 0.677, -0.022, 0.077, 0.089, 0.319, mint);
  b.box(
    -2.08 + 3.44 * (n === 3 ? ease(p) : progress('timeSheet', n, v, p)),
    0.669,
    -0.036,
    0.24,
    0.066,
    0.187,
    gold,
  );
}
function plotter(b, n, v, p) {
  plinth(b, gold);
  const { x, y } = pointState(n, v, p);
  for (let i = 0; i < 5; i++) {
    const a = i * 1.21 - 2.42,
      h = 0.136 + percentages[i] * 0.014;
    b.box(a, 0.425, -0.296, 0.997, 0.171, 1.067, ink);
    b.box(a, 0.505 + h / 2, -0.296, 0.754, h, 0.813, x >= seconds[i] ? teal : steel);
    b.box(a, 0.547 + h, -0.296, 0.813, 0.098, 0.864, x >= seconds[i] ? mint : silver);
  }
  b.box(0, 0.473, 0.769, 5.445, 0.231, 0.328, slate);
  for (let i = 0; i <= 40; i++)
    b.box((i - 20) * 0.121, 0.602, 0.762, 0.026, 0.04, i % 10 === 0 ? 0.29 : 0.11, white);
  const at = (x - 20) * 0.121;
  b.box(at, 0.735, 0.766, 0.25, 0.205, 0.418, gold);
  b.box(at, 0.851 + 0.006 * y, 0.766, 0.067, 0.21 + 0.012 * y, 0.092, gold);
  b.tube(at, 0.955 + 0.012 * y, 0.766, 0.207, 0.134, coral);
}
function projector(b, n, v, p) {
  plinth(b, violet);
  const k = progress('medianSlides', n, v, p);
  // Projection screen, tripod feet and a short-throw projector
  for (const x of [-1.94, 1.94]) {
    b.box(x, 1.276, -0.885, 0.12, 1.853, 0.142, steel);
    b.box(x, 0.423, -0.772, 0.749, 0.113, 0.734, slate);
  }
  b.box(0, 1.475, -0.856, 4.746, 1.875, 0.137, white);
  for (const y of [0.563, 2.43]) b.box(0, y, -0.856, 4.962, 0.131, 0.205, ink);
  b.box(-0.539, 2.142, -0.754, 3.215, 0.142, 0.037, violet);
  // The small screen follows the same curve and guide lines as the enlarged slide.
  const trace = (x0, y0, x1, y1, color, z = -0.742) => {
    const dx = (x1 - x0) * 0.095,
      dy = (y1 - y0) * 0.011;
    if (Math.hypot(dx, dy) < 0.01) return;
    b.box(
      -1.9 + x0 * 0.095 + dx / 2,
      0.825 + y0 * 0.011 + dy / 2,
      z,
      Math.hypot(dx, dy),
      0.052,
      0.04,
      color,
      -1,
      Math.atan2(dy, dx),
    );
  };
  if (n === 0) {
    for (let i = 0; i < 4; i++) {
      const h = Math.max(0.02, percentages[i + 1] * 0.011 * k);
      b.box(-1.43 + i * 0.95, 0.825 + h / 2, -0.744, 0.65, h, 0.046, [blue, teal, gold, coral][i]);
    }
  } else {
    const limit = n === 1 ? 40 * k : 40;
    for (let i = 0; i < 4 && seconds[i] < limit; i++) {
      const end = Math.min(limit, seconds[i + 1]);
      trace(seconds[i], percentages[i], end, interpolate(end), teal);
    }
    if (n === 2) {
      trace(0, 50, median * ease(2 * k), 50, blue, -0.68);
      trace(median, 50, median, 50 * (1 - ease(2 * k - 1)), blue, -0.68);
    }
    if (n === 3) {
      const x = 20 + (v - 20) * ease(p);
      trace(0, 50, 40, 50, blue, -0.68);
      trace(x, 0, x, interpolate(x), coral, -0.621);
    }
  }
  b.box(0.124, 0.602, 0.668, 2.18, 0.513, 1.099, ink);
  b.box(0.124, 0.913, 0.668, 2.272, 0.168, 1.163, silver);
  b.tube(0.815, 1.04, 0.613, 0.266, 0.095, mint);
  for (let j = 0; j < 7; j++) b.box(-0.649 + 0.117 * j, 0.626, 1.24, 0.049, 0.258, 0.065, steel);
  for (let j = 0; j < 3; j++) {
    const active = j === (n === 0 ? 0 : n === 3 ? 2 : 1);
    b.box(1.72 + 0.36 * j, 0.434, 0.828, 0.274, 0.174, 0.51, active ? violet : steel);
  }
}
const models = {
  labReport: printer,
  timeSheet: laptop,
  timeCurve: plotter,
  medianSlides: projector,
};
export function applicationsCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['labReport', 4, 2, -1.56, -1.37, 0.6],
    ['timeSheet', 3, 4, 1.56, -1.37, 1],
    ['timeCurve', 3, 80, -1.56, 1.33, 1],
    ['medianSlides', 2, 1, 1.56, 1.33, 1],
  ]);
}
function panel(ctx) {
  const rect = (x, y, w, h, c, r = 5) => {
    ctx.fillStyle = '#' + c;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  };
  const text = (s, x, y, c = ink, size = 24, align = 'center') => {
    ctx.fillStyle = '#' + c;
    ctx.textAlign = align;
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.textBaseline = 'middle';
    ctx.fillText(s, x, y);
  };
  rect(46, 12, 748, 258, ink, 22);
  return { rect, text };
}
function sheet(ctx, n, v, p) {
  const { rect, text } = panel(ctx);
  const { rows, sum, end, cell, formula } = sheetState(n, v, p);
  rect(64, 24, 103, 39, mint);
  text(cell, 115, 43);
  text(formula, 195, 43, white, 26, 'left');
  const data = [
    ['', 'A · s', 'B · f', 'C · Σf', 'D · %'],
    ...rows.map(([a, b, c, d], i) => [i + 2, a, b, c ?? '', d === null ? '' : d + '%']),
    [6, '', sum ?? '', '', ''],
  ];
  data.forEach((row, i) =>
    row.forEach((val, j) => {
      const focus = cell === ' ABCD'[j] + (i + 1);
      const linked =
        n === 0
          ? j === 2 && i >= 1 && i <= 4
          : n === 1
            ? j === 2 && i >= 1 && i + 1 <= end
            : (j === 3 && i + 1 === end) || (j === 2 && i === 5);
      const x = 65 + 145 * j,
        y = 73 + i * 31;
      rect(x, y, 141, 29, focus ? gold : i === 0 || !j ? slate : linked ? 'adf2df' : white, 3);
      text(val, x + 70, y + 14, i === 0 || !j ? white : ink, 23);
    }),
  );
}
function documentPanel(ctx, n, v, p) {
  const { rect, text } = panel(ctx),
    r = reportState(n, v, p);
  rect(64, 27, 511, 227, white, 8);
  text('SFT   /   20', 91, 61, r.styled ? teal : slate, r.styled ? 37 : 23, 'left');
  rect(90, 87, 458, 3, steel);
  for (let i = 0; i < 3; i++) {
    if (r.numbered) text(i + 1, 101, 117 + i * 38, teal, 24);
    rect(126, 111 + i * 38, 119 - i * 12, 9, steel);
  }
  if (r.cols) {
    for (let i = 0; i < r.cols; i++) {
      const x = 278 + (i * 270) / r.cols,
        w = 270 / r.cols;
      rect(x, 103, w - 2, 29, teal, 2);
      text(['s', 'f', 'Σf', '', ''][i], x + w / 2, 117, white, 21);
      for (let j = 0; j < 4; j++) {
        rect(x, 134 + j * 23, w - 2, 22, 'd9e8f0', 1);
        if (i < 3)
          text([seconds[j + 1], frequency[j], running[j]][i], x + w / 2, 145 + j * 23, ink, 19);
      }
    }
  }
  if (r.footer) text('–  1  –', 314, 239, slate, 19);
  text('A4', 680, 61, white, 33);
  text('210 × 297', 680, 105, mint, 25);
  text('mm', 680, 139, silver, 23);
  if (r.output > 0.5) {
    rect(603, 176, 154, 54, coral);
    text('PDF', 680, 202, ink, 29);
  } else text('1 / 1', 680, 207, white, 27);
}
function plot(ctx, id, n, v, p) {
  const slides = id === 'medianSlides',
    k = progress(id, n, v, p);
  if (slides && n === 0) {
    const { rect, text } = panel(ctx);
    rect(79, 43, 8, 197, violet);
    text('1 / 3', 121, 73, mint, 28, 'left');
    text('50%   →   ? s', 120, 146, white, 55, 'left');
    text('n = 20', 120, 214, silver, 28, 'left');
    for (let i = 0; i < 4; i++) {
      const h = (44 + percentages[i + 1] * 1.37) * k;
      rect(521 + 59 * i, 232 - h, 43, Math.max(1, h), [blue, teal, gold, coral][i]);
    }
    return;
  }
  const { line, dot, info } = chart(ctx, 0, 40, 0, 100, 10, 25, 's', '%');
  const xMax = slides ? (n === 1 ? 40 * k : 40) : n === 0 ? 0 : n === 1 ? 40 * k : 40;
  for (let i = 0; i < 5; i++) {
    const x = seconds[i];
    if (x < xMax) {
      const end = Math.min(x + 10, xMax);
      line(x, percentages[i], end, interpolate(end), '#' + mint, 5);
    }
    if ((!slides && n === 1) || (n !== 0 && x <= xMax) || (n === 0 && x <= 40 * k && k > 0))
      dot(x, percentages[i], '#' + white, 6);
  }
  const yellow = '#' + gold,
    sea = '#' + mint,
    ice = '#' + white;
  if (slides) {
    if (n === 2) {
      line(0, 50, median * ease(k * 2), 50, yellow, 4, true);
      if (k > 0.5) line(median, 50, median, 50 * (1 - ease(2 * k - 1)), yellow, 4, true);
    } else if (n === 3) {
      const x = 20 + (v - 20) * ease(p);
      line(0, 50, 40, 50, yellow, 3, true);
      line(x, 0, x, interpolate(x), ice, 3, true);
      dot(x, interpolate(x), yellow, 9);
    }
    info([
      [n === 3 ? '3 / 3' : '2 / 3', ice],
      ['n = 20', sea],
      [n === 3 ? '≈ ' + fmt(20 + (v - 20) * ease(p)) + ' s' : '50%', yellow],
    ]);
  } else {
    const { x, y } = pointState(n, v, p);
    if (n >= 2) {
      line(0, y, x, y, yellow, 4, true);
      line(x, 0, x, y, yellow, 4, true);
      dot(x, y, yellow, 8);
    }
    info(
      n < 2
        ? [
            [n === 0 && k === 0 ? '?   →   x' : 'A   →   x', ice],
            [n === 0 && k === 0 ? '?   →   y' : 'D   →   y', sea],
            ['(0, 0%)', yellow],
          ]
        : [
            [fmt(x) + ' s', ice],
            [fmt(y) + '%', yellow],
            ['n = 20', sea],
          ],
    );
  }
}
function graphic(ctx, id, n, v, p) {
  if (id === 'labReport') documentPanel(ctx, n, v, p);
  else if (id === 'timeSheet') sheet(ctx, n, v, p);
  else plot(ctx, id, n, v, p);
}
export function applicationsModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, graphic, id, n, v, angle, p);
  // Leave clearance below the fixed preview for taller screens at all angles.
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.885;
    part[1] -= 0.46;
  }
  return frame;
}
export function applicationsView(id, n, v, t, lesson, p = 1) {
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'labReport') {
    const r = reportState(n, v, p);
    return show(
      [t('Style', 'විලාසය'), r.styled ? 'Heading 1' : '—'],
      [t('Columns', 'තීරු'), r.cols],
      [t('Page', 'පිටුව'), r.footer ? '1' : '—'],
    );
  }
  if (id === 'timeSheet') {
    const { rows, end, sum, cell, formula } = sheetState(n, v, p);
    return show(
      [
        n === 3 ? cell : lesson.steps[n].label,
        n === 3 ? formula : formula === '=' ? '—' : formulas[n],
      ],
      [n === 0 ? t('Range', 'පරාසය') : t('Total', 'එකතුව'), n === 0 ? 'B2:B5' : (sum ?? '—')],
      [
        cell + ' · ' + t('Result', 'ප්‍රතිඵලය'),
        n === 0
          ? (sum ?? '—')
          : n === 1
            ? (rows[end - 2][2] ?? '—')
            : rows[end - 2][3] === null
              ? '—'
              : rows[end - 2][3] + '%',
      ],
    );
  }
  if (id === 'timeCurve') {
    const { x, y } = pointState(n, v, p);
    return show(
      [t('Time', 'කාලය'), fmt(x) + ' s'],
      [t('Cumulative', 'සමුච්චිත'), fmt(y) + '%'],
      [t('Cycles', 'වාර'), total],
    );
  }
  return show(
    [t('Slide', 'කදාව'), (n === 0 ? 1 : n === 3 ? 3 : 2) + ' / 3'],
    [t('Source', 'මූලාශ්‍රය'), t('Time sheet', 'කාල වගුව')],
    [t('Median', 'මධ්‍යස්ථය'), n === 3 ? '≈ ' + fmt(20 + (v - 20) * ease(p)) + ' s' : '?'],
  );
}
