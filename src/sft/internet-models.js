import { graphBench } from './graph-bench.js';
import { fiveBenchCampus } from './five-bench.js';
import { addressParts, records, source, flow, internetCourse } from './internet.js';

const navy = '132f49',
  slate = '345775',
  silver = 'c4d8e4',
  steel = '84a8bd',
  white = 'f7fdff',
  teal = '08786e',
  mint = '51ebc8',
  gold = 'ffbe3d',
  blue = '367ce4',
  sky = '61dafe',
  coral = 'f0654c',
  violet = '8762dd';
const lessons = internetCourse((a) => a);
const ease = (x) => x * x * (3 - 2 * x);
const stage = (id, n, v, p) => (lessons[id].steps[n].answer === v ? ease(p) : 0);
export function sample(v, p = 1) {
  const seconds = Math.round(records[source].seconds * p * 10) / 10;
  return { seconds, litres: Math.round(v * seconds * 10) / 10 };
}
export function draft(n, v, p = 1) {
  const k = stage('mailDraft', n, v, p);
  const done = (j) => n > j || (n === j && k > 0.45);
  return {
    to: done(0),
    cc: done(1),
    bcc: done(2),
    subject: done(3),
    message: done(4),
    pdf: done(5),
    k,
  };
}
function deck(b, accent) {
  b.box(0, 0.11, 0, 6, 0.29, 2.74, navy);
  b.box(0, 0.27, 0, 6.04, 0.08, 2.78, silver);
  b.box(0, 0.33, 0, 5.88, 0.06, 2.62, 'e5f0f1');
  b.box(0, 0.11, 1.38, 2.16, 0.064, 0.04, accent);
  for (const s of [-1, 1])
    for (const z of [-1.16, 1.16]) b.tube(s * 2.81, 0.365, z, 0.106, 0.056, steel);
}
function computer(b, x, z, on) {
  b.box(x, 0.42, z, 1.015, 0.12, 0.64, steel);
  b.box(x, 0.84, z, 0.181, 0.76, 0.189, slate);
  b.box(x, 1.37, z, 1.68, 1.12, 0.164, navy);
  b.box(x, 1.39, z + 0.09, 1.55, 0.94, 0.031, on ? 'e3f6fa' : slate);
  b.box(x, 1.76, z + 0.118, 1.54, 0.194, 0.03, blue);
  for (let i = 0; i < 3; i++)
    b.box(x - 0.68 + i * 0.115, 1.762, z + 0.14, 0.061, 0.066, 0.02, [coral, gold, mint][i]);
  if (on) {
    b.box(x - 0.49, 1.297, z + 0.125, 0.36, 0.55, 0.05, teal);
    for (let i = 0; i < 3; i++)
      b.box(x + 0.2, 1.46 - 0.17 * i, z + 0.125, 0.76 - 0.09 * i, 0.082, 0.05, i ? steel : navy);
  }
  b.box(x, 0.417, z + 0.89, 1.39, 0.105, 0.52, slate);
  for (let j = 0; j < 3; j++)
    for (let i = 0; i < 8; i++)
      b.box(
        x - 0.57 + i * 0.164,
        0.485,
        z + 0.731 + j * 0.15,
        0.129,
        0.043,
        0.11,
        i === 7 ? gold : white,
      );
}
function web(b, n, v, p) {
  const k = stage('webRoute', n, v, p),
    response = n === 3 && k > 0.5;
  deck(b, mint);
  computer(b, -1.92, -0.35, response || n < 2);
  // Access router, status lights and two radio antennas.
  b.box(0, 0.52, -0.09, 1.22, 0.31, 0.86, teal);
  b.box(0, 0.724, -0.09, 1.26, 0.107, 0.9, white);
  for (const x of [-0.499, 0.499]) {
    b.tube(x, 1.188, -0.406, 0.081, 0.868, slate);
    b.tube(x, 1.64, -0.406, 0.081, 0.091, gold);
  }
  for (let i = 0; i < 5; i++)
    b.box(-0.398 + i * 0.2, 0.551, 0.353, 0.091, 0.076, 0.036, k * 5 > i ? mint : navy);
  // Two logical services share one rack in this model.
  b.box(2, 0.454, -0.165, 1.34, 0.17, 1.32, navy);
  for (let j = 0; j < 4; j++) {
    const y = 0.74 + j * 0.414;
    b.box(2, y, -0.165, 1.245, 0.38, 1.22, j % 2 ? steel : slate);
    b.box(2, y, 0.461, 1.106, 0.273, 0.055, navy);
    for (let i = 0; i < 5; i++) b.box(1.61 + i * 0.103, y, 0.495, 0.053, 0.152, 0.027, steel);
    b.box(2.34, y, 0.5, 0.14, 0.096, 0.04, j < 2 ? sky : mint);
  }
  b.box(2, 2.217, -0.165, 1.33, 0.108, 1.276, white);
  for (let i = 0; i < 6; i++) b.box(1.64 + i * 0.128, 2.277, -0.165, 0.061, 0.027, 0.727, slate);
  for (const side of [-1, 1]) {
    b.box(side * 0.96, 0.407, -0.14, 0.963, 0.074, 0.116, navy);
    b.box(side * 0.96, 0.452, -0.14, 0.964, 0.023, 0.04, mint);
  }
  // A query returns an address, then the browser can request the file.
  const distance = n < 2 ? k * 0.42 : 1 - Math.abs(2 * k - 1);
  const x = -1.94 + distance * 3.967;
  b.box(
    x,
    0.632 + Math.sin(distance * Math.PI) * 0.572,
    1,
    0.373,
    0.284,
    0.152,
    response ? coral : n === 2 ? sky : gold,
  );
  b.box(x, 0.666 + Math.sin(distance * Math.PI) * 0.572, 1.086, 0.24, 0.047, 0.037, white);
}
function evidence(b, n, v, p) {
  const k = stage('sourceDesk', n, v, p);
  deck(b, sky);
  // Water column calibrated for a maximum of 20 litres.
  const litres = n === 2 ? sample(v, p).litres : n === 3 ? records[source].litres : 0;
  b.tube(1.81, 0.447, -0.105, 1.65, 0.179, navy);
  if (litres > 0) b.tube(1.81, 0.547 + litres * 0.039, -0.105, 1.282, litres * 0.078, '1dafe3');
  b.tube(1.81, 1.349, -0.105, 1.39, 1.637, '8ce4f4', 1, 0.18);
  b.tube(1.81, 2.184, -0.105, 1.429, 0.069, steel);
  for (let j = 0; j <= 5; j++)
    b.box(
      1.81,
      0.55 + j * 0.312,
      0.602,
      j === 3 ? 0.87 : 0.37,
      0.043,
      0.047,
      j === 3 ? gold : navy,
    );
  // Pipe, motor and impeller housing.
  b.tube(0.37, 0.883, -0.076, 0.246, 1.053, slate);
  b.box(0.958, 1.406, -0.076, 1.24, 0.222, 0.238, slate);
  b.tube(0.37, 1.396, -0.076, 0.337, 0.316, gold);
  b.tube(0.37, 0.735, -0.076, 0.71, 0.57, teal);
  b.tube(0.37, 1.045, -0.076, 0.753, 0.079, mint);
  b.box(0.382, 1.13, -0.076, 0.544, 0.106, 0.083, white, -1, 0, Math.PI * (n === 2 ? p * v : k));
  // Three physical record cards. Raise the original log when selected.
  for (let i = 0; i < 3; i++) {
    const h = i === source ? (n === 1 ? k : n > 1 ? 1 : 0) : 0;
    const x = -2.126 + i * 0.259,
      z = -0.675 + i * 0.407,
      y = 1.043 + h * 0.36;
    b.box(x, y, z, 1.259, 1.298, 0.099, [coral, violet, teal][i]);
    b.box(x, y + 0.025, z + 0.057, 1.084, 0.945, 0.025, white);
    b.box(x, y + 0.566, z + 0.06, 0.511, 0.158, 0.061, slate);
    for (let j = 0; j < 3; j++)
      b.box(
        x - 0.056,
        y + 0.31 - j * 0.181,
        z + 0.081,
        0.778 - j * 0.1,
        0.069,
        0.02,
        j === 0 ? blue : steel,
      );
  }
  b.box(-1.887, 0.585, 0.721, 1.976, 0.442, 0.16, navy);
  b.box(-1.887, 0.604, 0.817, 1.34, 0.097, 0.041, mint);
  b.box(-2.677 + 1.56 * (n === 2 ? p : k), 0.604, 0.856, 0.128, 0.174, 0.046, gold);
}
function mail(b, n, v, p) {
  const r = draft(n, v, p),
    k = r.k;
  deck(b, gold);
  computer(b, -1.915, -0.424, true);
  // Three separate trays for primary, visible copy and blind copy.
  for (let i = 0; i < 3; i++) {
    const x = -0.346 + i * 1.115,
      c = [blue, violet, teal][i],
      lit = [r.to, r.cc, r.bcc][i];
    b.box(x, 0.48, -0.253, 1.035, 0.237, 1.189, navy);
    b.box(x, 1.048, -0.651, 0.984, 1.037, 0.155, c);
    for (const s of [-1, 1]) b.box(x + s * 0.471, 0.757, -0.193, 0.089, 0.526, 1.023, c);
    b.box(x, 0.707, 0.34, 1.014, 0.405, 0.122, c);
    b.box(x, 0.735, 0.42, 0.54, 0.153, 0.05, lit ? mint : steel);
    if (lit) {
      for (let j = 0; j < (i === 2 ? 3 : 1); j++) {
        b.box(x, 1.27 - j * 0.092, -0.428 + j * 0.16, 0.766, 0.904, 0.079, white);
        b.box(x, 1.56 - j * 0.092, -0.376 + j * 0.16, 0.505, 0.092, 0.032, c);
      }
    }
  }
  // The envelope stays on the desk even after the attachment is added.
  const target = n < 3 ? -0.346 + n * 1.115 : 0.77;
  const x = -1.91 + (target + 1.91) * k;
  b.box(x, 1.21 + 0.73 * Math.sin(k * Math.PI), 0.965, 0.818, 0.561, 0.091, n === 5 ? coral : gold);
  for (const s of [-1, 1])
    b.box(
      x + s * 0.169,
      1.299 + 0.73 * Math.sin(k * Math.PI),
      1.026,
      0.431,
      0.041,
      0.029,
      navy,
      -1,
      s * 0.54,
    );
  if (r.pdf) b.box(x, 0.866, 1, 0.685, 0.078, 0.094, teal);
}
const models = { webRoute: web, sourceDesk: evidence, mailDraft: mail };
export function internetCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['webRoute', 3, 2, 0, -1.61, 0.79],
    ['sourceDesk', 2, flow, -1.58, 1.01, 1],
    ['mailDraft', 5, 2, 1.58, 1.01, 1],
  ]);
}

const xs = [183, 420, 657];
function graphic(ctx, id, n, v, p) {
  function rect(x, y, w, h, c, r = 9) {
    ctx.fillStyle = '#' + c;
    ctx.beginPath();
    ctx.roundRect(x, y, w, h, r);
    ctx.fill();
  }
  function text(s, x, y, c = white, size = 29, width = 214) {
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#' + c;
    ctx.font = 'bold ' + size + 'px system-ui, sans-serif';
    ctx.fillText(s, x, y, width);
  }
  const k = stage(id, n, v, p);
  rect(47, 58, 746, 215, navy, 22);
  function cards(items, hot) {
    items.forEach(([a, b], i) => {
      const x = xs[i],
        selected = i === hot && k > 0.35;
      rect(x - 112, 74, 224, 125, selected ? mint : white, 12);
      text(a, x, 109, teal, 30);
      text(b, x, 163, navy, 30);
    });
    rect(80, 263, 680 * k, 5, mint, 2);
  }
  if (id === 'webRoute') {
    if (n === 2) {
      const returning = k > 0.5;
      text('example.org', 197, 117, white, 32, 267);
      text('DNS', 644, 117, mint, 35);
      rect(155, 167, 524, 6, steel);
      rect(144 + 523 * (1 - Math.abs(2 * k - 1)), 157, 26, 26, gold, 13);
      text(returning ? '192.0.2.24' : '?', 420, 222, gold, 34, 400);
    } else
      cards(
        addressParts.map((x, i) => [
          x,
          k > 0 && (i === n || n === 3) ? ['HTTPS', 'Host', 'PDF'][i] : '·',
        ]),
        n === 3 ? 2 : n,
      );
  } else if (id === 'sourceDesk') {
    if (n === 0) {
      rect(76, 85, 688, 70, white);
      const query = lessons.sourceDesk.steps[0];
      const term = query.choices[query.answer];
      text(term.slice(0, Math.round(k * term.length)) + '│', 420, 119, navy, 34, 620);
      text('P1     ·     2025     ·     4 L/s ?', 420, 214, gold, 35, 630);
    } else if (n === 1)
      cards(
        records.map((r) => [
          r.year,
          r.litres === null ? '4 L/s ?' : r.litres + ' L / ' + r.seconds + ' s',
        ]),
        source,
      );
    else {
      const rate = n === 2 ? v : flow;
      const { litres, seconds } = sample(rate, n === 2 ? p : 1);
      text(rate + ' L/s   ×   ' + seconds + ' s   =   ' + litres + ' L', 420, 108, white, 35, 654);
      rect(101, 166, 638, 30, slate);
      rect(101, 166, (638 * litres) / 20, 30, litres > 12 ? coral : mint);
      rect(481, 146, 6, 69, gold);
      text('0', 106, 232, silver);
      text('12 L', 484, 235, gold);
      text('20 L', 708, 232, silver);
    }
  } else {
    const r = draft(n, v, p);
    if (n <= 2)
      cards(
        [
          ['To', r.to ? 'teacher' : '—'],
          ['Cc', r.cc ? 'lab' : '—'],
          ['Bcc', r.bcc ? '3 × ✉' : '—'],
        ],
        n,
      );
    else {
      text(r.subject ? '13A   ·   P1 flow   ·   2025' : '…', 420, 103, white, 34, 660);
      text(r.message ? 'P1    ·    3 L/s    ·    C (2025)' : '…', 420, 158, mint, 31, 660);
      rect(243, 197, 354, 54, r.pdf ? gold : slate);
      text(r.pdf ? 'P1-2025.pdf' : '+ PDF', 420, 224, r.pdf ? navy : white, 30);
    }
  }
}
export function internetModel(id, n, v, angle = 0, p = 1) {
  const frame = graphBench(models, graphic, id, n, v, angle, p);
  for (const part of frame.parts) {
    for (let i = 0; i < 6; i++) part[i] *= 0.88;
    part[1] -= 0.59;
  }
  if (lessons[id].steps[n].marked) frame.pins = xs.map((x, i) => [x, 231, 'ABC'[i]]);
  return frame;
}
// While a question is open (asking), the value it asks for shows as “?”.
export function internetView(id, n, v, t, lesson, p = 1, asking = false) {
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows
      .map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>')
      .join(''),
  });
  const k = stage(id, n, v, p);
  if (id === 'webRoute')
    return show(
      [t('Host', 'සත්කාරකය'), asking && n < 2 ? '?' : 'example.org'],
      ['IP', n > 2 || (n === 2 && k > 0.5) ? '192.0.2.24' : '—'],
      [t('File', 'ගොනුව'), n === 3 && k > 0.93 ? 'flow.pdf' : '—'],
    );
  if (id === 'sourceDesk') {
    if (n < 2)
      return show(
        [t('Pump', 'පොම්පය'), 'P1'],
        [t('Year', 'වසර'), 2025],
        [t('Record', 'වාර්තාව'), n === 1 && k > 0.35 ? 'C' : '—'],
      );
    const rate = n === 2 ? v : flow;
    const { litres, seconds } = sample(rate, n === 2 ? p : 1);
    return show(
      [t('Rate', 'ශීඝ්‍රතාව'), rate + ' L/s'],
      [t('Time', 'කාලය'), seconds + ' s'],
      [t('Volume', 'පරිමාව'), litres + ' L'],
    );
  }
  const r = draft(n, v, p);
  return show(
    ['To', r.to ? t('Teacher', 'ගුරුවරයා') : '—'],
    ['Cc', r.cc ? t('Assistant', 'සහායක') : '—'],
    ['Bcc', r.bcc ? '3' : '—'],
  );
}
