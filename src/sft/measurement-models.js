import { bench, labelledBench } from '../bst/bench.js';

const steel = '91a9ba',
  silver = 'c7d7df',
  ink = '193953',
  teal = '128e8d',
  gold = 'ffae37',
  white = 'f8fbfc';
const { sin, cos, PI } = Math;
const rod = (b, x, y, z, d, l, col) => b.box(x, y, z, d, l, d, col, 1, PI / 2);

export function paper(b, n, v, p) {
  const { box, tube } = b;
  const x = n === 2 ? [-1.45, 0, 1.45][Math.min(2, Math.floor(p * 3))] : 0;
  box(0, 0.12, 0, 5, 0.14, 2.8, teal);
  for (let i = 0; i < 25; i++) {
    box(0, 0.22 + 0.06 * i, 0, 4.6, 0.059, 2.42, i % 2 ? white : 'd4e0ec');
    box(0, 0.24 + 0.06 * i, 1.213, 4.6, 0.012, 0.01, '98aebe');
  }
  box(x, 1.39, 1.34, 0.64, 2.4, 0.11, gold);
  for (let i = 0; i <= 15; i++) {
    const w = i % 5 ? 0.16 : 0.34;
    box(x - 0.32 + w / 2, 0.19 + 0.15 * i, 1.402, w, 0.026, 0.02, ink);
  }
  tube(x, 2.7, 1.35, 0.08, 0.23, steel);
  const y = 0.19 + 0.15 * (n === 1 ? v * p : n === 2 ? 10 + x / 1.45 : 10);
  box(x - 0.66, y, 1.44, 1.28, 0.052, 0.052, 'e8662e');
  box(x - 1.23, y, 1.44, 0.24, 0.15, 0.14, ink);
  if (n === 3) box(0, 1.73 + 0.56 * p, 0, 4.6, 0.018, 2.42, white);
  if (n === 4) box(0, 1.74, 0, 4.04, 0.08, 0.3, gold);
}

export function calipers(b, n, v, p) {
  const { box, tube } = b;
  // Sliding jaw closes against the cylindrical sample.
  const right = -0.35 + 0.9 * (1 - p);
  box(0, 0.49, -0.64, 5.6, 0.24, 0.6, steel);
  box(0, 0.628, -0.64, 5.55, 0.046, 0.55, silver);
  for (let i = 0; i <= 50; i++)
    box(-2.5 + i * 0.1, 0.66, -0.53, 0.017, 0.02, i % 5 ? 0.13 : 0.31, ink);
  for (const x of [-2.37, right]) {
    box(x, 0.47, 0.13, 0.32, 0.3, 1.61, steel);
    box(x, 0.47, 1.08, 0.22, 0.28, 0.44, silver);
    box(x, 0.54, -1.1, 0.19, 0.2, 0.77, steel);
    box(x, 0.64, -0.63, 0.52, 0.21, 0.85, teal);
  }
  box(right + 0.63, 0.69, -0.33, 1.35, 0.18, 0.38, white);
  for (let i = 0; i <= 10; i++) box(right + 0.08 + i * 0.09, 0.79, -0.34, 0.02, 0.018, 0.23, ink);
  tube(right, 0.86, -0.77, 0.25, 0.21, ink);
  tube(right, 0.99, -0.77, 0.21, 0.075, gold);
  tube(-1.36, 0.65, 0.55, 1.7, 1.21, 'cc692e');
  tube(-1.36, 1.27, 0.55, 1.65, 0.045, 'f6b46a');
  tube(-1.36, 1.31, 0.55, 0.82, 0.04, '98452a');
  for (const x of [-2.38, 1.89]) box(x, 0.21, -0.63, 0.61, 0.34, 0.78, ink);
}

function micrometer(b, p) {
  const { box, tube } = b;
  // Cast U frame, anvil, wire, spindle, graduated sleeve and ratchet.
  for (let i = 0; i < 24; i++) {
    const a = ((i + 0.5) * PI) / 24;
    box(-1.25 + 1.27 * cos(a), 1.55 - 1.27 * sin(a), 0, 0.19, 0.38, 0.44, teal, -1, PI / 2 - a);
  }
  box(-1.26, 0.22, 0, 1.74, 0.34, 0.59, ink);
  rod(b, -2.46, 1.55, 0, 0.56, 0.63, teal);
  rod(b, -2.03, 1.55, 0, 0.26, 0.31, steel);
  tube(-1.66, 1.55, 0, 0.43, 2.52, 'cc692e');
  const gap = 0.52 * (1 - p);
  rod(b, -0.65 + gap, 1.55, 0, 0.25, 1.6, silver);
  rod(b, 0.42, 1.55, 0, 0.56, 1.16, steel);
  for (let i = 0; i < 9; i++)
    box(0.04 + i * 0.1, 1.64, 0.266, 0.018, i % 2 ? 0.12 : 0.24, 0.028, ink);
  rod(b, 1.52 + gap, 1.55, 0, 0.84, 1.22, ink);
  rod(b, 1.09 + gap, 1.55, 0, 0.86, 0.4, silver);
  for (let i = 0; i < 32; i++) {
    const a = (2 * PI * i) / 32 + PI * p;
    box(1.74 + gap, 1.55 + 0.42 * cos(a), 0.42 * sin(a), 0.72, 0.035, 0.035, steel);
  }
  rod(b, 2.25 + gap, 1.55, 0, 0.34, 0.32, steel);
  rod(b, 2.55 + gap, 1.55, 0, 0.44, 0.36, gold);
}

export function pendulum(b, n, v, p) {
  const { box, tube } = b;
  box(-0.65, 0.14, 0, 3.55, 0.19, 1.8, ink);
  tube(-1.92, 1.74, -0.43, 0.15, 3.2, steel);
  tube(-1.92, 0.34, -0.43, 0.4, 0.27, teal);
  box(-1.24, 3.27, -0.43, 1.7, 0.18, 0.25, teal);
  box(-0.65, 3.27, -0.19, 0.21, 0.18, 0.7, teal);
  tube(-0.65, 3.15, 0, 0.21, 0.17, gold);
  const a = 0.39 * sin(2 * PI * p),
    L = 2.37;
  box(-0.65 + (L / 2) * sin(a), 3.1 - (L / 2) * cos(a), 0, 0.035, L, 0.035, ink, -1, a);
  const x = -0.65 + L * sin(a),
    y = 3.1 - L * cos(a);
  for (let i = -5; i <= 5; i++)
    tube(x, y + i * 0.06, 0, 2 * Math.sqrt(0.34 ** 2 - (i * 0.06) ** 2), 0.062, gold);
  for (let i = -6; i <= 6; i++)
    box(-0.65 + i * 0.2, 0.245, 0, 0.032, 0.024, i === 0 ? 0.92 : 0.42, i === 0 ? gold : white);
  box(1.92, 0.29, 0, 1.57, 0.51, 1.23, teal);
  box(1.92, 0.31, 0.624, 1.23, 0.32, 0.03, ink);
  tube(1.6, 0.62, 0, 0.4, 0.16, gold);
  tube(2.2, 0.62, 0, 0.4, 0.16, white);
  for (let i = 0; i < 3; i++) box(1.57 + i * 0.34, 0.31, 0.648, 0.23, 0.15, 0.018, '78e9c7');
}

function balance({ box, tube }, loaded, p) {
  box(0, 0.32, 0, 3.86, 0.53, 2.36, teal);
  box(0, 0.35, 1.2, 1.98, 0.35, 0.05, ink);
  for (const i of [-1, 1]) box(i * 1.42, 0.35, 1.21, 0.42, 0.25, 0.06, i < 0 ? white : gold);
  tube(0, 0.75, 0, 1.25, 0.32, ink);
  tube(0, 0.95, 0, 2.79, 0.15, steel);
  tube(0, 1.12, 0, 2.43, 0.21, silver, 1.11);
  if (loaded) tube(0, 1.55 + 1.3 * (1 - p), 0, 1.2, 0.65, 'cc692e', 0.68);
}
// At 0.04 model units per mL the water rises 0.60 units. The stone is
// one unit tall, so it travels 0.40 units between first contact and immersion.
const stoneHeight = (p) => 3.18 - 2.36 * p;
export const immersion = (p) => Math.min(1, Math.max(0, (2.38 - stoneHeight(p)) / 0.4));
function cylinders({ tube, box }, p) {
  for (const x of [-1.36, 1.36]) {
    const ml = x < 0 ? 42 : 42 + 15 * immersion(p);
    tube(x, 0.13, 0, 1.85, 0.16, ink);
    tube(x, 1.65, 0, 1.4, 2.92, '98dbe8', 1, 0.22);
    tube(x, 3.11, 0, 1.48, 0.06, silver, 1, 0.52);
    tube(x, 0.2 + 0.02 * ml, 0, 1.34, 0.04 * ml, '19afd5', 1, 0.58);
    for (let i = 0; i <= 14; i++)
      box(x, 0.2 + i * 0.2, 0.71, i % 2 ? 0.17 : 0.32, 0.022, 0.03, ink);
  }
  const y = stoneHeight(p);
  tube(1.36, y, 0, 1.34 * Math.sqrt(0.6), 1, '96573b');
  tube(1.36, (y + 3.78) / 2, 0, 0.026, 3.78 - y, ink);
}
export const measurementExhibits = [
  (m) => paper(m, 1, 10, 1),
  (m) => calipers(m, 1, 6, 1),
  (m) => pendulum(m, 0, 0, 0.25),
];
export function measurementModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.36);
  if (id === 'paper') paper(b, n, v, p);
  else if (id === 'calipers') {
    if (n < 3) calipers(b, n, v, p);
    else micrometer(b, p);
  } else if (n < 3) pendulum(b, n, v, p);
  else if (n === 3) balance(b, v === 1, p);
  else cylinders(b, p);
  return labelledBench(b);
}

function scale(title, art) {
  return (
    '<svg class="sfScale" role="img" aria-label="' +
    title +
    '" viewBox="0 0 360 86" fill="#183a51" text-anchor="middle" font-size="12">' +
    art +
    '</svg>'
  );
}
const ticks = (count, draw) => Array.from({ length: count }, (_, i) => draw(i)).join('');
const line = (x, y, h, c = '#19445b') =>
  '<path stroke="' + c + '" stroke-width="1.6" d="M' + x + ' ' + y + 'v' + h + '"/>';
const text = (x, y, s) => '<text x="' + x + '" y="' + y + '">' + s + '</text>';
function vernier(v, t) {
  // 28 pixels per mm. Zero at 12.6 mm, with 0.9 mm between lower marks.
  const lower = (i) => 28 + 28 * (0.6 + 0.9 * i);
  return scale(
    t(
      'Main scale in mm, vernier zero after 12, line 6 aligns with 18',
      'ප්‍රධාන පරිමාණය mm වලින්, ශූන්‍යය 12 පසු කරයි, 6 හා 18 සමපාතයි',
    ),
    '<path d="M18 38H335" stroke="#829aac"/>' +
      ticks(11, (i) => text(28 + i * 28, 15, i + 12) + line(28 + i * 28, 21, 17)) +
      ticks(11, (i) => line(lower(i), 38, 16) + text(lower(i), 68, i)) +
      '<path d="M' +
      lower(v) +
      ' 74l-6 10h12z" fill="#e47517"/>' +
      text(337, 16, 'mm'),
  );
}
function micrometerScale(t) {
  return scale(
    t('Sleeve 3.5 mm, thimble 23', 'ප්‍රධාන අගය 3.5 mm, වෘත්තාකාර අගය 23'),
    '<rect x="198" width="108" height="86" rx="4" fill="#d1e6eb"/><path d="M12 43H224" stroke="#c35312" stroke-width="2"/>' +
      ticks(
        4,
        (i) => text(30 + i * 46, 17, i) + line(30 + i * 46, 23, 20) + line(53 + i * 46, 43, 15),
      ) +
      ticks(
        5,
        (i) =>
          '<path stroke="#19445b" d="M198 ' +
          (11 + i * 16) +
          'h26"/>' +
          text(242, 15 + i * 16, 25 - i),
      ) +
      text(332, 47, 'mm'),
  );
}
// While a question is open (asking), the value it asks for shows as “?”.
export function measurementView(id, n, v, t, course, p = 1, asking = false) {
  const title = course.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([k, r]) => '<span>' + k + '<b>' + r + '</b></span>').join(''),
  });
  if (id === 'paper') {
    if (n === 1)
      return {
        title,
        content: scale(
          t('Stack ends at tick 10', 'මිටිය 10 රේඛාව දක්වා ඇත'),
          '<rect x="22" y="6" width="210" height="25" fill="#148d88" rx="3"/>' +
            text(254, 23, 'B') +
            '<path stroke="#19445b" d="M22 36H337"/>' +
            ticks(
              16,
              (i) =>
                line(22 + i * 21, 36, i % 5 ? 10 : 17) + (i % 5 ? '' : text(22 + i * 21, 68, i)),
            ) +
            '<path stroke="#ec8114" stroke-width="3" d="M' +
            (22 + 21 * v) +
            ' 1v52"/>' +
            text(178, 78, 'mm'),
        ),
      };
    if (n === 2) return show(['A', '9 mm'], ['B', '10 mm'], ['C', '11 mm']);
    if (n === 3)
      return show(
        [t('Sheets', 'පත්'), '100'],
        [t('Your stack', 'ඔබේ මිටිය'), (100 * v).toFixed(0) + ' mm'],
      );
    if (n === 4)
      return show([t('Reference', 'සම්මතය'), '20.0 cm'], [t('Reading', 'පාඨාංකය'), '20.2 cm']);
    return show([t('Sheets', 'පත්'), '100'], [t('Division', 'බෙදීම'), '1 mm']);
  }
  if (id === 'calipers') {
    if (n === 2)
      return show([t('Reading', 'පාඨාංකය'), '12.6 mm'], [t('Zero error', 'ශූන්‍ය දෝෂය'), '+0.2 mm']);
    if (n === 3) return show([t('Pitch', 'ආමානය'), '0.5 mm'], [t('Divisions', 'කොටස්'), '50']);
    return { title, content: n === 4 ? micrometerScale(t) : vernier(n === 1 ? v : 0, t) };
  }
  if (n === 3)
    return show(
      [t('Tray', 'තැටිය'), '35 g'],
      [t('Display', 'දර්ශකය'), v === 1 ? (p < 0.95 ? '0 g' : '40 g') : '35 g'],
    );
  if (n === 4)
    return show(
      [t('Before', 'පෙර'), '42 mL'],
      [t('With stone', 'ගල සමඟ'), Math.round(42 + 15 * immersion(p)) + ' mL'],
    );
  if (n === 1) return show(['1', '29.8 s'], ['2', '30.0 s'], ['3', '30.2 s']);
  if (n === 2)
    return show(
      [t('Cycles', 'දෝලන'), '20'],
      [t('Your total', 'ඔබේ මුළු කාලය'), (20 * v).toFixed(1) + ' s'],
    );
  return show(
    [t('Start', 'ආරම්භය'), '→'],
    [t('Half', 'අර්ධය'), '←'],
    [t('Full cycle', 'සම්පූර්ණ දෝලනය'), asking ? '?' : '→'],
  );
}
