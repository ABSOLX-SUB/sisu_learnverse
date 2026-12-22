import { bench, labelledBench } from '../bst/bench.js';
import { fiveBenchCampus } from './five-bench.js';

const navy = '162c43',
  steel = '91a9ba',
  silver = 'c7d7df',
  pearl = 'f7fbfc',
  dark = '122333',
  teal = '10877d',
  jade = '116054',
  blue = '377fd8',
  mint = '54efc4',
  gold = 'ffb631',
  coral = 'ff715d';
const ease = (p) => p * p * (3 - 2 * p);
const glyphs = [
  'abcdef',
  'bc',
  'abdeg',
  'abcdg',
  'bcfg',
  'acdfg',
  'acdefg',
  'abc',
  'abcdefg',
  'abcdfg',
];
function digits(b, x, y, z, value, size, color) {
  if (value < 0) return;
  const chars = String(value);
  for (let j = 0; j < chars.length; j++) {
    const cx = x + (j - (chars.length - 1) / 2) * size * 0.77;
    for (const s of glyphs[Number(chars[j])]) {
      const horiz = 'agd'.includes(s);
      const dx = horiz ? 0 : 'fe'.includes(s) ? -0.27 : 0.27;
      const dy = horiz ? 0.5 - 'agd'.indexOf(s) * 0.5 : 'bf'.includes(s) ? 0.25 : -0.25;
      b.box(
        cx + dx * size,
        y + dy * size,
        z,
        (horiz ? 0.49 : 0.095) * size,
        (horiz ? 0.095 : 0.42) * size,
        0.036,
        color,
      );
    }
  }
}
function motherboard(b, n, v, p) {
  const lift = (i) => (i < n ? 0 : i === n && v === i ? 1 - ease(p) : 1);
  b.box(0, 0.15, 0, 5.8, 0.18, 3.04, navy);
  b.box(0, 0.27, 0, 5.66, 0.087, 2.91, jade);
  for (let i = -2; i <= 2; i++) {
    b.box(0, 0.326, i * 0.195, 4.75, 0.023, 0.035, i === 0 ? gold : '5bad89');
    b.box(-2.38 + i * 0.07, 0.33, 0.17, 0.028, 0.025, 1.7, '87c8a8');
  }
  for (const x of [-2.65, 2.65])
    for (const z of [-1.27, 1.27]) b.tube(x, 0.34, z, 0.16, 0.065, silver);
  // CPU carrier, corner key and gold contact grid
  b.box(-1.65, 0.39, -0.08, 1.42, 0.14, 1.45, steel);
  b.box(-1.65, 0.48, -0.08, 1.24, 0.08, 1.26, navy);
  for (let i = 0; i < 6; i++)
    for (let j = 0; j < 6; j++)
      b.box(-2.13 + i * 0.19, 0.526, -0.56 + j * 0.19, 0.094, 0.036, 0.094, gold);
  const cpu = 0.59 + lift(0) * 1.27;
  b.box(-1.65, cpu, -0.08, 1.15, 0.14, 1.14, teal);
  b.box(-1.65, cpu + 0.124, -0.08, 1, 0.126, 0.95, silver);
  b.box(-2.06, cpu + 0.194, 0.3, 0.13, 0.028, 0.13, gold);
  for (let i = -2; i <= 2; i++) {
    b.tube(-1.65 + i * 0.28, 0.48, 0.99, 0.194, 0.32, navy);
    b.tube(-1.65 + i * 0.28, 0.655, 0.99, 0.18, 0.045, silver);
  }
  // Memory slot with end latches, notched edge connector and chips
  for (const x of [-0.37, 0.15]) {
    b.box(x, 0.41, 0, 0.23, 0.17, 2.36, navy);
    for (const z of [-1.13, 1.13]) b.box(x, 0.56, z, 0.27, 0.29, 0.14, pearl);
  }
  const ram = 0.95 + lift(1) * 1.03;
  b.box(0.15, ram, 0, 0.105, 0.85, 2.045, '176948');
  for (let j = 0; j < 6; j++)
    for (const x of [0.074, 0.226])
      b.box(x, ram + 0.05, (j - 2.5) * 0.328, 0.057, 0.47, 0.267, dark);
  for (let j = 0; j < 20; j++)
    if (j !== 8) b.box(0.15, ram - 0.414, (j - 9.5) * 0.1, 0.124, 0.11, 0.063, gold);
  // Flash storage module and its connector
  b.box(1.56, 0.39, 0, 1.8, 0.13, 0.77, navy);
  b.box(0.72, 0.52, 0, 0.18, 0.21, 0.87, steel);
  const ssd = 0.545 + lift(2) * 1.12;
  b.box(1.59, ssd, 0, 1.65, 0.09, 0.66, blue);
  for (let j = 0; j < 3; j++) b.box(1.1 + j * 0.46, ssd + 0.091, 0, 0.39, 0.095, 0.49, dark);
  b.tube(2.313, ssd + 0.064, 0, 0.13, 0.066, silver);
  for (let j = 0; j < 5; j++) b.box(1.01 + 0.3 * j, 0.42, 0.98, 0.23, 0.18, 0.33, navy);
  for (let j = 0; j < 3; j++) b.box(1.14 + 0.5 * j, 0.54, -1.24, 0.39, 0.46, 0.4, silver);
  b.tag(-1.65, cpu + 0.55, -0.08, 'A');
  b.tag(0.15, ram + 0.84, 0, 'B');
  b.tag(1.59, ssd + 0.58, 0, 'C');
}
export function fileState(n, v, p = 1) {
  const entered = v < 0 ? -1 : Math.floor(v / (p < 0.48 && v >= 10 ? 10 : 1));
  if (n === 0) return [entered, -1];
  if (n === 1) return [42, v === 1 && p >= 0.72 ? 42 : -1];
  if (n === 2) return [v < 0 ? 42 : entered, 42];
  return [v === 2 && p >= 0.72 ? 42 : 57, 42];
}
function monitor(b, x, z, y, w, h) {
  b.box(x, 0.16, z, w * 0.5, 0.17, 0.7, steel);
  b.box(x, y / 2, z, w * 0.14, y, 0.27, navy);
  b.box(x, y, z, w, h, 0.23, navy);
  b.box(x, y, z + 0.127, w - 0.18, h - 0.19, 0.05, '203f58');
  b.box(x + w * 0.37, y - h * 0.5 + 0.052, z + 0.136, 0.11, 0.034, 0.04, mint);
}
function workstation(b, n, v, p) {
  const [screen, disk] = fileState(n, v, p);
  monitor(b, -0.86, -0.72, 1.78, 3.29, 2.06);
  b.box(-0.86, 2.52, -0.55, 2.78, 0.12, 0.04, teal);
  for (let i = 0; i < 3; i++)
    b.box(-2.13 + i * 0.15, 2.52, -0.51, 0.082, 0.066, 0.04, [coral, gold, mint][i]);
  digits(b, -0.86, 1.81, -0.53, screen, 0.9, pearl);
  b.box(-0.86, 1.05, -0.534, 2.66, 0.056, 0.04, disk === screen && disk >= 0 ? mint : gold);
  b.box(-0.87, 0.18, 1, 3.3, 0.18, 0.99, navy);
  for (let r = 0; r < 3; r++)
    for (let i = 0; i < 10; i++) {
      const on = n % 2 === 0 && v >= 0 && r === 0 && (i + 1) % 10 === screen % 10;
      b.box(
        -0.87 + 0.303 * (i - 4.5),
        on ? 0.272 : 0.32,
        0.704 + r * 0.263,
        0.254,
        0.104,
        0.201,
        on ? gold : r === 2 && i === 9 ? teal : pearl,
      );
    }
  b.box(1.98, 1.38, -0.48, 1.36, 2.63, 1.47, steel);
  b.box(1.98, 1.39, 0.27, 1.25, 2.53, 0.105, navy);
  for (let i = 0; i < 5; i++) b.box(1.98, 2.48 - i * 0.078, 0.338, 1, 0.03, 0.045, steel);
  b.tube(1.98, 2.75, -0.47, 0.44, 0.08, mint);
  b.box(1.98, 1.65, 0.355, 1, 0.69, 0.09, teal);
  b.box(1.98, 0.68, 0.355, 1, 0.675, 0.09, dark);
  digits(b, 1.98, 1.65, 0.426, screen, 0.424, pearl);
  digits(b, 1.98, 0.68, 0.426, disk, 0.424, gold);
  if (disk === -1) b.box(1.98, 0.68, 0.43, 0.42, 0.066, 0.05, steel);
  if (n % 2 === 1 && v === (n === 1 ? 1 : 2) && p < 0.72) {
    const f = Math.min(1, p / 0.72);
    b.box(1.98, 0.68 + 0.97 * (n === 1 ? 1 - f : f), 0.52, 0.14, 0.12, 0.1, mint);
  }
}
function devices(b, n, v, p) {
  // Trackball
  b.box(-2.23, 0.25, 0.87, 1.1, 0.37, 1.24, navy);
  b.tube(-2.23, 0.5, 0.88, 0.8, 0.16, steel);
  for (let i = 0; i < 4; i++)
    b.tube(-2.23, 0.625 + i * 0.088, 0.88, 0.68 - i * i * 0.044, 0.097, coral);
  for (const x of [-2.56, -1.9]) b.box(x, 0.46, 0.39, 0.38, 0.125, 0.228, v === 0 ? gold : pearl);
  // Route-selection touchscreen
  monitor(b, -0.965, -0.854, 1.73, 2.83, 2);
  for (let i = 0; i < 3; i++) {
    const c = i === 1 && (n > 0 || (v === 1 && p >= 0.5)) ? mint : '5084ac';
    b.box(-0.965, 2.23 - i * 0.51, -0.678, 2.25, 0.364, 0.042, c);
    b.box(-1.8, 2.23 - i * 0.51, -0.642, 0.166, 0.154, 0.05, gold);
    b.box(-0.95, 2.23 - i * 0.51, -0.64, 1.13, 0.07, 0.05, pearl);
  }
  if (v === 1 || v === 0) {
    const x = v === 1 ? -0.32 : -1.54 + 1.27 * ease(p);
    if (v === 1) {
      const r = 0.08 + 0.23 * Math.abs(p - 0.5) * 2;
      for (let i = 0; i < 12; i++) {
        const a = (i * Math.PI) / 6;
        b.box(
          x + r * Math.cos(a),
          1.7 + r * Math.sin(a),
          -0.56,
          0.046,
          r * 0.58,
          0.035,
          pearl,
          -1,
          a,
        );
      }
    } else {
      const a = ease(p) * Math.PI * 2;
      b.tube(-2.23 + 0.11 * Math.cos(a), 0.95, 0.88 + 0.11 * Math.sin(a), 0.093, 0.046, pearl);
    }
    b.box(x, 1.7, -0.52, 0.16, 0.19, 0.14, gold);
    b.box(x + 0.075, 1.58, -0.52, 0.089, 0.19, 0.134, gold, -1, 0.57);
  }
  // Thermal ticket printer
  b.box(0.53, 0.51, 0.855, 1.69, 0.9, 1.15, navy);
  b.box(0.53, 1, 0.855, 1.75, 0.15, 1.23, silver);
  b.box(0.53, 1.101, 0.81, 1.29, 0.065, 0.23, dark);
  b.box(0.53, 0.75, 1.458, 0.95, 0.09, 0.037, v === 2 ? mint : steel);
  const h = 0.15 + (v === 2 ? 1.09 * ease(p) : 0);
  b.box(0.53, 1.1 + h / 2, 0.81, 1.055, h, 0.05, pearl);
  for (let i = 0; i < 8; i++)
    if (h > 0.27 + 0.071 * i)
      b.box(0.2 + i * 0.09, 1.12 + h * 0.6, 0.849, i % 2 ? 0.045 : 0.072, h * 0.39, 0.03, navy);
  // Speaker with travelling sound pulses
  b.box(2.15, 1.08, -0.778, 1.11, 2, 1.13, navy);
  b.box(2.15, 1.08, -0.2, 0.98, 1.91, 0.068, '315174');
  for (const [y, d] of [
    [0.78, 0.84],
    [1.61, 0.45],
  ]) {
    // Concentric, front-facing cones built from circular cross sections.
    for (let j = -5; j <= 5; j++) {
      const dy = j / 5.5;
      b.box(2.15, y + (dy * d) / 2, -0.128, d * Math.sqrt(1 - dy * dy), d / 10, 0.085, dark);
    }
    for (let i = 0; i < 16; i++) {
      const a = (i * Math.PI) / 8;
      b.box(
        2.15 + 0.424 * d * Math.cos(a),
        y + 0.424 * d * Math.sin(a),
        -0.074,
        d * 0.073,
        d * 0.18,
        0.056,
        steel,
        -1,
        a,
      );
    }
    b.box(2.15, y, -0.04, d * 0.25, d * 0.25, 0.094, navy, -1, Math.PI / 4);
  }
  if (v === 3)
    for (let i = 0; i < 3; i++) {
      const k = (p + i / 3) % 1;
      b.box(2.15, 0.86, 0.25 + k, 0.6 + k * 0.38, 0.06, 0.075, mint);
    }
  b.tag(-2.23, 1.37, 0.87, 'A');
  b.tag(-0.965, 3.12, -0.854, 'B');
  b.tag(0.53, 1.56 + h, 0.81, 'C');
  b.tag(2.15, 2.5, -0.778, 'D');
}
const models = { socketBoard: motherboard, saveTrace: workstation, deviceDesk: devices };
export function hardwareCampus(angle) {
  return fiveBenchCampus(angle, models, [
    ['socketBoard', 2, 2, -1.56, -1.43, 1],
    ['saveTrace', 2, 57, 1.56, -1.43, 1],
    ['deviceDesk', 3, 2, 0, 1.36, 1],
  ]);
}
export function hardwareModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + (id === 'socketBoard' ? 0.18 : 0.52));
  models[id](b, n, v, p);
  return labelledBench(b);
}
export function hardwareView(id, n, v, t, lesson, p = 1) {
  const show = (rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([key, val]) => '<span>' + key + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'socketBoard')
    return show(
      ['CPU', 'RAM', 'SSD'].map((s, i) => [
        'ABC'[i],
        s + (i < n || (i === n && v === i && p === 1) ? ' ✓' : ''),
      ]),
    );
  if (id === 'saveTrace') {
    const [screen, disk] = fileState(n, v, p);
    const val = (x) => (x < 0 ? '—' : x);
    return show([
      [t('Screen', 'තිරය'), val(screen)],
      ['RAM', val(screen)],
      ['SSD', val(disk)],
    ]);
  }
  const input = t('Input', 'ආදානය'),
    output = t('Output', 'ප්‍රතිදානය');
  return show([
    ['A', input],
    ['B', t('Both', 'දෙකම')],
    ['C · D', output],
  ]);
}
