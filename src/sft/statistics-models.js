import { chart, graphBench, fmt } from './graph-bench.js';
import { fiveBenchCampus } from './five-bench.js';

const navy = '173751',
  steel = '91a9ba',
  silver = 'c7d7df',
  enamel = '295475',
  teal = '009b93',
  gold = 'ffae20',
  mint = '4ef0cd',
  coral = 'ff815b',
  white = 'f8fcff';
const ease = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));
const seconds = (x) => fmt(x) + ' s';
const frequencies = [2, 6, 8, 4];
const total = frequencies.reduce((a, b) => a + b, 0);
const counts = [0];
for (const f of frequencies) counts.push(counts.at(-1) + f);
const percent = counts.map((c) => (100 * c) / total);
const weighted = frequencies.map((f, i) => f * (5 + 10 * i));
const estimate = weighted.reduce((a, b) => a + b, 0) / total;

// Interpolate only within the current class. Counts at boundaries are exact.
export function percentile(y) {
  const i = Math.max(
    1,
    percent.findIndex((a) => a >= y),
  );
  return 10 * (i - 1 + (y - percent[i - 1]) / (percent[i] - percent[i - 1]));
}
const [q1, q2, q3] = [25, 50, 75].map(percentile);
export function cycleState(n, v, p = 1) {
  const k = ease(p);
  const delay = n === 4 ? v * k : 0;
  const last = n === 3 ? 30 + (v - 30) * k : 30;
  const times = [4, 5, 5, 6, last].map((x) => x + delay);
  const sum = times.reduce((a, b) => a + b, 0);
  // The final reading stays above six throughout the dial range.
  return { times, sum, mean: sum / times.length, median: times[2], mode: times[1] };
}
export function binState(n, v, p = 1) {
  const boundary = n === 1 ? v : n < 3 ? 20 : 40;
  const pos = boundary * ease(p);
  const i = Math.min(3, Math.floor(pos / 10));
  const y = percent[i] + (percent[i + 1] - percent[i]) * (pos / 10 - i);
  return { boundary, x: pos, y, count: counts[boundary / 10], estimate };
}
export function gaugeState(n, v, p = 1) {
  const k = ease(p);
  const target = n < 3 ? v : q3;
  const x = n < 3 ? (n === 0 ? 10 : 20) * (1 - k) + target * k : q1 + (q3 - q1) * k;
  const i = Math.floor(x / 10);
  const y = percent[i] + (percent[i + 1] - percent[i]) * (x / 10 - i);
  return { x, y, q1, q2, q3, iqr: q3 - q1 };
}

function base(b) {
  b.box(0, 0.04, 0, 6.06, 0.32, 2.51, navy);
  b.box(0, 0.2, 0, 6.12, 0.08, 2.56, silver);
  b.box(0, 0.29, 0, 5.98, 0.12, 2.43, enamel);
  for (const side of [-1, 1]) {
    b.box(0, 0.04, side * 1.26, 1.38, 0.056, 0.025, mint);
    for (const x of [-2.8, 2.8]) {
      b.tube(x, 0.368, side * 1.03, 0.126, 0.048, steel);
      b.box(x, 0.396, side * 1.03, 0.075, 0.008, 0.017, navy);
    }
  }
}
function cycleTimes(b, n, v, p) {
  base(b);
  const { times, mean } = cycleState(n, v, p);
  const rise = n < 3 ? ease(p) : 1;
  const scale = 0.052;
  for (const [i, time] of times.entries()) {
    const x = (i - 2) * 1.11;
    const c = i === 4 ? coral : teal;
    const h = 0.015 + time * scale * rise;
    b.tube(x, 0.41, 0, 0.97, 0.13, navy);
    b.tube(x, 0.5, 0, 0.86, 0.08, silver);
    b.tube(x, 0.54 + h / 2, 0, 0.69, h, c);
    b.tube(x, 0.55 + h, 0, 0.78, 0.07, navy);
    b.tube(x, 0.6 + h, 0, 0.694, 0.055, i === 4 ? 'ffb288' : mint);
    b.tube(x, 0.637 + h, 0, 0.44, 0.025, c);
    for (let k = 1; k * 5 < time * rise; k++) b.tube(x, 0.54 + k * 5 * scale, 0, 0.7, 0.023, white);
    const lit = n === 1 ? i === 2 : n === 2 ? i === 1 || i === 2 : true;
    b.box(x, 0.385, 0.83, 0.77, 0.06, 0.28, navy);
    b.box(x, 0.42, 0.83, 0.63, 0.021, 0.166, lit ? gold : steel);
  }
  const y = 0.55 + mean * scale * rise;
  for (const x of [-2.77, 2.77]) {
    b.tube(x, 0.93, 0.56, 0.077, 1.15, steel);
    b.tube(x, y, 0.56, 0.167, 0.163, gold);
  }
  b.box(0, y, 0.56, 5.52, 0.044, 0.046, gold);
}
function timeBins(b, n, v, p) {
  base(b);
  const { x: pos } = binState(n, v, p);
  for (const [i, f] of frequencies.entries()) {
    const x = 1.37 * (i - 1.5);
    b.box(x, 0.43, 0, 1.2, 0.16, 1.55, navy);
    b.box(x, 0.532, 0, 1.09, 0.056, 1.39, steel);
    for (const s of [-1, 1]) b.tube(x + 0.48 * s, 1.19, -0.45, 0.085, 1.39, silver);
    for (let j = 0; j < f; j++) {
      const lit = (pos / 10 - i) * f >= j + 1 - 1e-8;
      const y = 0.65 + j * 0.184;
      b.tube(x, y, 0, 1.005, 0.158, lit ? teal : '526f89');
      b.tube(x, y + 0.054, 0, 1.012, 0.04, lit ? mint : silver);
      if (j === f - 1) b.tube(x, y + 0.087, 0, 0.63, 0.033, lit ? mint : steel);
    }
    b.box(x, 0.39, 0.966, 1.13, 0.07, 0.236, navy);
    for (let j = 0; j < f; j++)
      b.box(
        x + (j - (f - 1) / 2) * 0.128,
        0.431,
        0.966,
        0.082,
        0.02,
        0.132,
        pos >= 10 * (i + 1) ? mint : steel,
      );
  }
  const scan = 5.48 * (pos / 40 - 0.5);
  b.box(scan, 1.38, -0.58, 0.065, 2.04, 0.1, gold);
  b.box(scan, 2.39, 0, 0.11, 0.1, 1.3, gold);
  b.tube(scan, 2.39, 0.63, 0.19, 0.17, white);
}
function quartileGauge(b, n, v, p) {
  base(b);
  const { x } = gaugeState(n, v, p);
  const at = (t) => (t - 20) * 0.13;
  b.box(0, 0.453, 0, 5.66, 0.19, 1.83, navy);
  b.box(0, 0.56, 0, 5.48, 0.055, 1.67, silver);
  for (let i = 0; i <= 40; i++) {
    const d = i % 10 === 0 ? 0.52 : i % 5 === 0 ? 0.36 : 0.21;
    b.box(at(i), 0.596, 0.802 - d / 2, 0.034, 0.019, d, navy);
  }
  b.box(0, 0.62, -0.3, 5.45, 0.1, 0.69, navy);
  for (let i = 0; i < 4; i++)
    b.box(at(5 + i * 10), 0.682, -0.3, 1.278, 0.049, 0.54, i % 2 ? enamel : '447796');
  // A physical scale with two jaws. The second jaw sweeps out the interquartile interval.
  if (n >= 3) {
    b.box(at((x + q1) / 2), 0.735, -0.3, Math.max(0.01, (x - q1) * 0.13), 0.058, 0.55, mint);
    b.box(at(q2), 0.766, -0.3, 0.061, 0.032, 0.63, white);
  }
  for (const [u, c] of n < 3
    ? [[x, gold]]
    : [
        [q1, teal],
        [x, gold],
      ]) {
    b.box(at(u), 0.887, -0.38, 0.174, 0.24, 1.013, c);
    b.box(at(u), 0.781, 0.286, 0.048, 0.099, 0.51, c);
    b.tube(at(u), 1.094, -0.4, 0.397, 0.19, navy);
    b.tube(at(u), 1.23, -0.4, 0.34, 0.096, c);
    b.tube(at(u), 1.283, -0.4, 0.16, 0.035, silver);
  }
  // Compare widths independently of the unknown quartile positions of machine B.
  if (n === 4)
    for (const [i, length] of [q3 - q1, 8].entries()) {
      b.box(
        -2.45 + length * 0.065,
        0.39,
        1.07 - i * 0.13,
        length * 0.13,
        0.04,
        0.095,
        i ? gold : mint,
      );
    }
}
const models = { cycleTimes, timeBins, quartileGauge };
export function statisticsCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['cycleTimes', 0, 0, -1.56, -1.43, 1],
    ['timeBins', 1, 30, 1.56, -1.43, 1],
    ['quartileGauge', 3, 0, 0, 1.36, 1],
  ]);
}

const sea = '#' + mint,
  sun = '#ffca55',
  paper = '#' + white,
  blue = '#9bc7ff';
// While a question is open (asking), the value it asks for shows as “?”.
function graph(ctx, id, n, v, p, t, asking = false) {
  if (id === 'cycleTimes') {
    const { times, sum, mean } = cycleState(n, v, p);
    const { line, tx, ty, label, info } = chart(ctx, 0, 6, 0, 40, 1, 10, 'i', 's');
    const rise = n < 3 ? ease(p) : 1;
    times.forEach((a, i) => {
      const y = ty(a * rise);
      ctx.fillStyle = i === 4 ? '#' + coral : sea;
      ctx.fillRect(tx(i + 1) - 18, y, 36, ty(0) - y);
    });
    const hideMean = asking && n === 0;
    if (!hideMean) line(0, mean * rise, 6, mean * rise, sun, 4, true);
    times.forEach((a, i) => {
      const y = ty(a * rise);
      const near = !hideMean && Math.abs(y - ty(mean * rise) - 16) < 13;
      label(fmt(a), tx(i + 1), y - (near ? 42 : 16), paper, 22);
    });
    info([
      ['Σ = ' + seconds(sum), paper],
      ['n = 5', sea],
      ['x̄ = ' + (hideMean ? '?' : seconds(mean)), sun],
    ]);
    return;
  }
  const { line, dot, info, tx, ty } = chart(ctx, 0, 40, 0, 100, 10, 25, 's', '%');
  const bins = id === 'timeBins';
  const { x, y } = bins ? binState(n, v, p) : gaugeState(n, v, p);
  if (!bins && n >= 3) {
    ctx.fillStyle = '#4ef0cd30';
    ctx.fillRect(tx(q1), ty(100), tx(x) - tx(q1), ty(0) - ty(100));
    line(q1, 0, q1, 25, sea, 3, true);
    line(0, 25, q1, 25, sea, 3, true);
    line(q2, 0, q2, 50, paper, 2, true);
  }
  for (let i = 0; i < 4; i++) {
    const a = 10 * i,
      b = a + 10;
    line(a, percent[i], b, percent[i + 1], bins ? '#58788f' : sea, 5);
    if (bins && x > a) line(a, percent[i], Math.min(x, b), x >= b ? percent[i + 1] : y, sea, 5);
  }
  percent.forEach((u, i) => dot(i * 10, u, paper, 6));
  line(0, y, x, y, sun, 3, true);
  line(x, 0, x, y, sun, 3, true);
  dot(x, y, sun, 9);
  if (bins) {
    const { boundary, count } = binState(n, v, p);
    info([
      [n === 4 ? 'Σfm ≈ ' + fmt(estimate * total) + ' s' : 'f   2 · 6 · 8 · 4', paper],
      ['t < ' + seconds(boundary), sea],
      [asking && n === 0 ? '? / 20' : count + ' / 20 = ' + 5 * count + '%', sun],
    ]);
  } else if (n < 3) {
    const target = 25 * (n + 1);
    line(0, target, percentile(target), target, blue, 3, true);
    dot(percentile(target), target, blue, 5);
    info([
      ['Q' + '₁₂₃'[n] + '  ·  ' + target + '%', blue],
      [seconds(x), sun],
      [fmt(y) + '%', sea],
    ]);
  } else
    info([
      ['Q₁ ≈ 15 s', sea],
      ['Q₂ ≈ 22.5 s', paper],
      ['Q₃ ≈ 28.75 s', sun],
    ]);
}
export function statisticsModel(...args) {
  return graphBench(models, graph, ...args);
}
export function statisticsView(id, n, v, t, lesson, p = 1, asking = false) {
  // A value stays hidden until its own question has been answered.
  const until = (step, text) => (n < step || (asking && n === step) ? '?' : text);
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'cycleTimes') {
    const { mean, median, mode } = cycleState(n, v, p);
    return show(
      [t('Mean', 'මධ්‍යන්‍යය'), until(0, seconds(mean))],
      [t('Median', 'මධ්‍යස්ථය'), until(1, seconds(median))],
      [t('Mode', 'මාතය'), until(2, seconds(mode))],
    );
  }
  if (id === 'timeBins') {
    const { boundary, count } = binState(n, v, p);
    return show(
      [t('Below', 'අඩු'), seconds(boundary)],
      [t('Cycles', 'වාර'), (asking && n === 0 ? '?' : count) + ' / ' + total],
      [t('Cumulative', 'සමුච්චිත'), asking && n === 0 ? '?' : (100 * count) / total + '%'],
    );
  }
  const { x, y, iqr } = gaugeState(n, v, p);
  return n < 3
    ? show(
        [t('Time', 'කාලය'), seconds(x)],
        [t('Curve', 'වක්‍රය'), fmt(y) + '%'],
        [t('Target', 'ඉලක්කය'), 25 * (n + 1) + '%'],
      )
    : show(['Q₁', seconds(q1)], ['Q₃', seconds(q3)], ['IQR', asking && n === 3 ? '?' : seconds(iqr)]);
}
