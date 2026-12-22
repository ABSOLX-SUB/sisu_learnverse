import { bench, labelledBench } from '../bst/bench.js';
import { fiveBenchCampus } from './five-bench.js';

const navy = '142d46',
  ink = '0d1c32',
  steel = '91a9ba',
  metal = 'c7d7df',
  white = 'f6fcff',
  mint = '50ebbb',
  teal = '108675',
  blue = '398afa',
  gold = 'ffb32f',
  coral = 'ff6b55',
  violet = '9567fa';
const smooth = (t) => t * t * (3 - 2 * t);
const clamp = (x) => Math.min(1, Math.max(0, x));

// The same timeline drives the 3D scene and the accessible readout.
const transitions = { bootDesk: [1, 2, 1, 'ls'], reportFiles: ['mkdir Reports', 0, 2, 1, 2] };
function phase(id, n, v, p) {
  return v === transitions[id][n] ? smooth(p) : 0;
}
function screen(b, x, y, z, w, h) {
  b.box(x, 0.14, z, w * 0.47, 0.15, 0.82, steel);
  b.box(x, 0.67, z, w * 0.12, 1.14, 0.29, navy);
  b.box(x, y, z, w, h, 0.24, navy);
  b.box(x, y, z + 0.13, w - 0.17, h - 0.18, 0.04, ink);
  b.box(x + w * 0.4, y - h / 2 + 0.043, z + 0.135, 0.12, 0.032, 0.035, mint);
  for (let i = -3; i <= 3; i++) b.box(x + i * 0.17, y + 0.48, z - 0.129, 0.07, 0.38, 0.04, ink);
}
function boot(b, n, v, p) {
  const k = phase('bootDesk', n, v, p),
    stage = n + k;
  screen(b, -0.68, 1.86, -0.65, 3.94, 2.5);
  // Tower with status lights and power button
  b.box(2.12, 1.38, -0.33, 1.24, 2.63, 1.76, steel);
  b.box(2.12, 1.38, 0.55, 1.2, 2.54, 0.12, navy);
  b.tube(2.12, 2.74, -0.02, 0.45, 0.097, stage > 0 ? mint : steel);
  for (let i = 0; i < 4; i++) {
    b.box(2.12, 2.33 - i * 0.208, 0.63, 0.92, 0.143, 0.068, ink);
    b.box(1.82, 2.33 - i * 0.208, 0.673, 0.14, 0.059, 0.026, stage > (i + 0.5) / 4 ? mint : steel);
  }
  for (let i = 0; i < 9; i++) b.box(2.12, 0.37 + i * 0.12, 0.64, 0.91, 0.042, 0.037, '47637b');
  b.box(-0.83, 0.165, 0.99, 3.35, 0.193, 0.99, navy);
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 11; i++) {
      const down = n === 3 && k > 0 && k < 0.9 && i === (k < 0.5 ? 8 : 1) && r === 1;
      b.box(
        -0.83 + 0.29 * (i - 5),
        down ? 0.254 : 0.311,
        0.69 + r * 0.29,
        0.24,
        0.1,
        0.228,
        down ? gold : i === 10 ? teal : white,
      );
    }
  b.box(0.969, 0.221, 1.04, 0.46, 0.284, 0.74, metal);
  b.box(0.969, 0.37, 0.89, 0.087, 0.043, 0.18, navy);
  // A compact desktop window with two folder icons, then a terminal.
  const tile = (x, y, w, h, c, z = -0.48) => b.box(x, y, z, w, h, 0.032, c);
  if (stage <= 1.86) {
    if (stage > 0) {
      for (let j = 0; j < 4; j++)
        tile(
          -0.84 + (j % 2) * 0.32,
          2.28 - Math.floor(j / 2) * 0.31,
          0.27,
          0.26,
          [mint, blue, gold, coral][j],
        );
      tile(-0.68, 1.31, 2.96, 0.12, navy);
      const length = Math.min(1, stage / 1.86) * 2.96;
      tile(-2.16 + length / 2, 1.31, length, 0.108, stage < 1 ? mint : blue, -0.444);
    }
    return;
  }
  tile(-0.68, 1.86, 3.68, 2.19, '256387');
  tile(-0.68, 0.904, 3.68, 0.216, navy, -0.44);
  for (let i = 0; i < 5; i++)
    tile(-1.27 + i * 0.274, 0.904, 0.168, 0.134, [gold, blue, mint, coral, violet][i], -0.401);
  const folder = (x, y) => {
    tile(x, y, 0.591, 0.391, gold, -0.328);
    tile(x - 0.15, y + 0.215, 0.29, 0.11, gold, -0.328);
    tile(x, y - 0.05, 0.591, 0.258, 'ffda75', -0.286);
  };
  if (stage < 2.55) {
    folder(-1.97, 2.48);
    tile(
      0.44 - 2.23 * (n === 2 ? k : 0),
      1.21 + 1.96 * (n === 2 ? k : 0),
      0.143,
      0.211,
      white,
      -0.22,
    );
  } else {
    const terminal = stage > 3.04;
    tile(-0.68, 1.965, 3.29, 1.48, terminal ? ink : white, -0.401);
    tile(-0.68, 2.625, 3.29, 0.19, teal, -0.355);
    for (let i = 0; i < 3; i++)
      tile(-2.14 + i * 0.146, 2.625, 0.085, 0.089, [coral, gold, mint][i], -0.31);
    if (!terminal) {
      folder(-1.39, 1.955);
      folder(0.05, 1.955);
    } else tile(-1.8 + Math.min(1, k * 1.8) * 0.62, 2.238, 0.148, 0.269, mint, -0.32);
  }
}
export function memoryState(n, v, p = 1) {
  const start = n === 2 ? 5 : 0;
  const photos =
    n === 0 ? 0 : n === 3 ? 3 : Math.round(start + (clamp(v / 5) * 5 - start) * smooth(p));
  const launching = n === 3 && v === 1;
  const editor = launching ? Math.round(smooth(p) * 2) : 0;
  return {
    photos,
    editor,
    free: 5 - photos - editor,
    cpu: launching ? 20 + Math.round(60 * Math.sin(p * Math.PI)) : 20,
  };
}
function meter(b, n, v, p) {
  const { photos, editor, cpu } = memoryState(n, v, p);
  screen(b, 0, 1.89, -0.7, 4.76, 2.58);
  // Blue OS, green Files, amber photos, purple Editor. Each cell is 1 GB.
  const colors = [blue, blue, mint, ...Array(photos).fill(gold), ...Array(editor).fill(violet)];
  const highlight = n === 0 && v === 2;
  for (let i = 0; i < 8; i++) {
    const x = (i - 3.5) * 0.529;
    const lift = i >= 3 && i < 3 + photos ? Math.sin(Math.PI * p) * 0.22 : 0;
    b.box(x, 2.254, -0.532, 0.439, 0.67, 0.054, colors[i] ?? '355575');
    b.box(x, 1.84, -0.526, 0.28, 0.05, 0.061, colors[i] ?? steel);
    // Removable tiles on the physical memory rail
    b.box(x, 0.17, 0.958, 0.485, 0.22, 1.03, navy);
    b.box(x, 0.289, 0.958, 0.409, 0.054, 0.94, steel);
    if (colors[i]) {
      b.box(x, 0.51 + lift, 0.958, 0.395, 0.41, 0.884, colors[i]);
      b.box(x, 0.73 + lift, 0.958, 0.218, 0.05, 0.442, navy);
    } else if (highlight)
      b.box(x, 0.315, 0.961, 0.355, 0.047, 0.824, p > (i - 3) / 5 ? mint : steel);
  }
  b.box(0, 1.431, -0.524, 4.14, 0.28, 0.044, '355575');
  const w = (4.14 * cpu) / 100;
  b.box(-2.07 + w / 2, 1.431, -0.48, w, 0.253, 0.054, coral);
  for (const side of [-1, 1]) {
    b.box(side * 2.52, 0.29, 0.924, 0.253, 0.48, 1.21, steel);
    b.tube(side * 2.52, 0.571, 0.924, 0.158, 0.101, teal);
  }
}
export function fileLayout(n, v, p = 1) {
  const progress = phase('reportFiles', n, v, p);
  return {
    progress,
    created: n > 0 || progress === 1,
    copied: n > 2 || (n === 2 && progress === 1),
    renamed: n > 3 || (n === 3 && progress === 1),
    moved: n === 4 && progress === 1,
  };
}
const folderX = (i) => (i - 1) * 1.96;
function folders(b, n, v, p) {
  const { progress: k, renamed } = fileLayout(n, v, p);
  function folder(i) {
    const x = folderX(i),
      scale = n === 0 && i === 1 ? k : 1;
    b.box(x, 0.136, 0, 1.794, 0.14, 1.74, navy);
    b.box(x, 0.215, 0, 1.685, 0.063, 1.634, steel);
    if (scale === 0) return;
    const y = 0.26 + scale * 0.59;
    b.box(x, y, -0.55, 1.64, 1.18 * scale, 0.122, 'db8b24');
    b.box(x - 0.447, y + 0.644 * scale, -0.55, 0.741, 0.25 * scale, 0.115, 'db8b24');
    b.box(x, 0.265 + 0.45 * scale, 0.41, 1.67, 0.91 * scale, 0.139, gold);
    b.box(x, 0.265 + 0.49 * scale, 0.502, 1.39, 0.51 * scale, 0.053, white);
    b.box(x, 0.265 + 0.16 * scale, 0.517, 0.76, 0.065 * scale, 0.048, [blue, violet, teal][i]);
    if (n === 1 || n === 4) b.tag(x, 2.69, 0, 'ABC'[i]);
  }
  for (let i = 0; i < 3; i++) folder(i);
  function sheet(x, y, z, c, chart = false) {
    b.box(x, y, z, 1.189, 1.525, 0.085, white);
    b.box(x, y + 0.619, z + 0.056, 1.19, 0.247, 0.04, c);
    if (chart) {
      for (let j = 0; j < 4; j++)
        b.box(
          x - 0.36 + j * 0.24,
          y + 0.07 + j * 0.058,
          z + 0.066,
          0.162,
          0.218 + j * 0.116,
          0.044,
          [teal, gold, blue, coral][j],
        );
    } else {
      for (let j = 0; j < 3; j++) b.box(x, y + 0.319 - 0.183 * j, z + 0.06, 0.97, 0.061, 0.046, c);
      for (let j = 0; j < 3; j++)
        b.box(x - 0.39 + 0.39 * j, y + 0.116, z + 0.062, 0.043, 0.539, 0.04, c);
    }
  }
  const arc = 0.99 * Math.sin(k * Math.PI);
  sheet(folderX(0), 1.19 + (n === 1 ? 0.738 * k : 0), -0.09, blue);
  if (n === 2 && k > 0) sheet(folderX(0) * (1 - k), 1.19 + arc, 0.025, violet);
  if (n >= 3) {
    sheet(0, 1.19 + (n === 3 ? arc * 0.59 : 0), -0.16, violet);
    if (renamed) b.box(0.389, 1.817, -0.077, 0.209, 0.117, 0.047, gold);
  }
  if (n === 4) sheet(folderX(2) * k, 1.26 + arc, 0.159, teal, true);
}
const models = { bootDesk: boot, taskMeter: meter, reportFiles: folders };
export function osCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['bootDesk', 2, 1, -1.56, -1.43, 1],
    ['taskMeter', 3, 1, 1.56, -1.43, 1],
    ['reportFiles', 4, 2, 0, 1.36, 1],
  ]);
}
export function osModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.45);
  models[id](b, n, v, p);
  const frame = labelledBench(b);
  const leaders = frame.lettering;
  // Project text onto the front faces only, for the same perspective at each angle.
  frame.lettering = (canvas) => {
    leaders?.(canvas);
    const ctx = canvas.getContext('2d');
    const text = (x, y, z, label, size, color = white, alignment = 'center') => {
      const [u, w] = b.projectPoint(x, y, z),
        [dx, dy] = b.projectPoint(x + 1, y, z);
      if (dx - u < 30) return;
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.transform((dx - u) / 98, (dy - w) / 98, 0, 0.866, u, w);
      ctx.fillStyle = '#' + color;
      ctx.textAlign = alignment;
      ctx.textBaseline = 'middle';
      ctx.font = 'bold ' + size + 'px monospace';
      ctx.fillText(label, 0, 0);
      ctx.restore();
    };
    if (id === 'bootDesk') {
      const k = phase(id, n, v, p),
        stage = n + k;
      if (stage > 0 && stage <= 1.86)
        text(-0.68, 1.659, -0.4, stage <= 1 ? 'POST' : 'SSD → RAM', 23);
      else if (stage > 1.86 && stage < 2.55) text(-1.97, 2.03, -0.28, 'SFT', 22);
      else if (stage >= 2.55 && stage <= 3.04) {
        text(-1.39, 1.521, -0.28, 'Data', 22, navy);
        text(0.05, 1.521, -0.28, 'Figures', 22, navy);
      } else if (stage > 3.04) {
        text(
          -2.14,
          2.24,
          -0.32,
          '$ ' + 'ls'.slice(0, Math.round(clamp(k * 2) * 2)),
          27,
          white,
          'left',
        );
        if (k > 0.64) text(-2.14, 1.692, -0.32, 'Data  Figures', 27, mint, 'left');
      }
    } else if (id === 'taskMeter') {
      const state = memoryState(n, v, p);
      text(0, 2.819, -0.48, 'RAM   ' + (8 - state.free) + ' / 8 GB', 25);
      text(0, 1.001, -0.48, 'CPU   ' + state.cpu + '%', 25);
    } else {
      for (const [i, label] of ['Data', 'Reports', 'Figures'].entries())
        if (i !== 1 || n > 0 || phase(id, n, v, p) > 0.92)
          text(folderX(i), 0.755, 0.54, label, 26, navy);
    }
  };
  return frame;
}
// While a question is open (asking), the value it asks for shows as “?”.
export function osView(id, n, v, t, lesson, p = 1, asking = false) {
  const show = (rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'bootDesk') {
    const s = n + phase(id, n, v, p);
    return show([
      ['PC', s === 0 ? t('Off', 'අක්‍රියයි') : s <= 1 ? 'POST' : s < 1.86 ? 'SSD → RAM' : 'Linux'],
      [t('Interface', 'අතුරු මුහුණත'), s < 1.86 ? '—' : s > 3.04 ? 'CLI' : 'GUI'],
      ['SFT', s >= 2.55 ? 'Data · Figures' : '—'],
    ]);
  }
  if (id === 'taskMeter') {
    const { photos, free, cpu } = memoryState(n, v, p);
    return show([
      ['CPU', cpu + '%'],
      [t('Photos', 'ඡායාරූප'), photos],
      [t('Free RAM', 'හිස් RAM'), asking && n === 0 ? '?' : free + ' GB'],
    ]);
  }
  const f = fileLayout(n, v, p);
  return show([
    ['Data', 'Flow.csv'],
    [
      'Reports',
      !f.created
        ? '—'
        : !f.copied
          ? t('Empty', 'හිස්')
          : !f.renamed
            ? 'Flow.csv'
            : n === 4 && !f.moved
              ? 'Flow-v01.csv<br>Plot.png'
              : 'Flow-v01.csv',
    ],
    ['Figures', f.moved ? 'Plot.png' : '—'],
  ]);
}
