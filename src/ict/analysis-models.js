import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, white, sky, teal, gold, red } from '../ag/field.js';
import { number, screen, printer, mint, violet, dark, shell } from './bench.js';
import { analysisCourse } from './analysis.js';
const lessons = analysisCourse((x) => x);
const bits = (v, len) => Array.from({ length: len }, (_, i) => Boolean(v & (1 << (len - 1 - i))));
const sum = (a) => a.filter(Boolean).length;
export function testSize(size, fixed) {
  const expected = size >= 1 && size <= 20;
  const actual = size >= 1 && (fixed ? size <= 20 : size < 20);
  return { expected, actual, pass: expected === actual };
}
export function analysisState(id, n, v, p = 1) {
  const q = lessons[id].steps[n],
    d = q.dial,
    k = d || v === q.answer ? p : 0;
  let x = d ? d.start + Math.round(((v - d.start) * p) / d.step) * d.step : Math.round(k);
  if (q.switchOnly) {
    const mask = bits(v, q.bitLabels.length);
    let left = Math.round(sum(mask) * p);
    x = mask.reduce((word, on) => word * 2 + Number(on && left-- > 0), 0);
  }
  const s = { id, n, k, x };
  switch (id) {
    case 'seatGate': {
      const capacity = n === 0 ? x : 8,
        requests = [0, x, 6 + x, 8][n],
        booked = Math.min(capacity, requests);
      return { ...s, capacity, requests, booked, free: capacity - booked };
    }
    case 'reportDesk':
      return { ...s, total: [Math.round(k * 12), x, 20 + x, 26][n] };
    case 'formTrial':
      return {
        ...s,
        selected: bits([x, x ? 4 : 5, 8 >> x, 1][n], 3),
        radio: n > 1 || (n === 1 && x),
      };
    case 'releasePath':
      return {
        ...s,
        keys: bits(n === 1 ? x : n > 1 ? 6 : 0, 3),
        saved: n === 3 ? Math.min(x, 1) : 0,
      };
    case 'costPlan': {
      const net = [x, 20, 15, 15][n],
        years = [1, x, x, 4][n];
      return { ...s, net, years, saved: net * years, balance: net * years - 60 };
    }
    case 'bookingFlow':
      return { ...s, flow: bits([x * 4, x, x, 7][n], 3) };
    case 'fieldRules':
      return { ...s, refs: bits(n === 2 ? x : 6, 3), seats: n === 1 ? x : 0 };
    case 'edgeTests': {
      const size = n < 2 ? x : 20,
        fixed = n === 3 || (n === 2 && !!x);
      return { ...s, size, fixed, ...testSize(size, fixed), inputs: bits(n === 3 ? x : 0, 5) };
    }
    case 'rolloutDesk': {
      const ids = bits(n === 1 ? x : 0, 4),
        restored = n === 0 ? 0 : n === 1 ? Number(ids[1]) + Number(ids[3]) : 2;
      return { ...s, ids, count: 118 + restored, classes: n === 2 ? x : n === 3 ? 4 : 0 };
    }
    case 'packageFit': {
      const features = bits(n === 0 ? x : n === 1 || (n === 2 && !x) ? 30 : 31, 5);
      return { ...s, features, fit: sum(features) * 20 };
    }
  }
}
function panel(s, t) {
  const { id, n, x } = s;
  const yes = (v) => (v ? t('Yes', 'ඔව්') : t('No', 'නැත'));
  const names = (values, labels) => labels.map((label, i) => label + ' ' + (values[i] ? '✓' : '–'));
  switch (id) {
    case 'seatGate':
      return [
        [
          [t('Requests', 'ඉල්ලීම්'), s.requests],
          [t('Booked', 'වෙන් කළ'), s.booked],
          [t('Free', 'හිස්'), s.free],
        ],
        [
          t('Capacity', 'ධාරිතාව') + ' ' + s.capacity,
          s.free ? t('Open', 'විවෘතයි') : t('Full', 'පිරී ඇත'),
          t('Waiting', 'පොරොත්තු') + ' ' + (s.requests - s.booked),
        ],
      ];
    case 'reportDesk':
      return [
        [
          ['TPS', n ? 12 : s.total],
          ['MIS', n === 0 ? '–' : n === 1 ? x : 20],
          ['DSS', n < 2 ? '–' : s.total],
        ],
        [
          ['TPS', 'MIS', 'DSS', 'ESS'][n],
          ...[
            [t('Receipt', 'රිසිට්පත')],
            ['12 + 8'],
            [
              t('Demand', 'ඉල්ලුම') + ' 26',
              t('Shortfall', 'හිඟය') + ' ' + Math.max(0, 26 - s.total),
            ],
            [t('Year', 'වසර') + ' 1 → 5'],
          ][n],
        ],
      ];
    case 'formTrial':
      return [
        [
          ['A', yes(s.selected[0])],
          ['B', yes(s.selected[1])],
          ['C', yes(s.selected[2])],
        ],
        [
          s.radio ? t('Radio group', 'රේඩියෝ කාණ්ඩය') : t('Checkboxes', 'සලකුණු කොටු'),
          t('Selected', 'තේරූ ගණන') + ' ' + sum(s.selected),
          n === 3 ? 'v' + (2 + x) : '',
        ],
      ];
    case 'releasePath':
      return [
        [
          [t('Key', 'යතුර'), ['S', 'W', 'T'].filter((_, i) => s.keys[i]).join('+') || '–'],
          [t('Limit', 'සීමාව'), n < 2 ? '–' : n === 2 ? x : 1],
          [t('Saved', 'සුරැකි'), n === 3 ? s.saved : '–'],
        ],
        n === 3
          ? ['S1 + W2 × ' + x, t('Rejected', 'ප්‍රතික්ෂේප') + ' ' + (x - s.saved)]
          : [
              t('Needs', 'අවශ්‍යතා'),
              '→',
              t('Design', 'සැලසුම'),
              '→',
              t('Code', 'කේතය'),
              '→',
              t('Test', 'පරීක්ෂාව'),
            ],
      ];
    case 'costPlan':
      return [
        [
          [t('Net / year', 'වසරකට'), s.net],
          [t('Years', 'වසර'), s.years],
          [t('Saved', 'ඉතිරිය'), s.saved],
        ],
        [
          t('Rs × 1,000', 'රු. × 1,000'),
          s.saved + ' − 60 = ' + s.balance,
          n === 3 && x ? t('Training', 'පුහුණුව') : '',
        ],
      ];
    case 'bookingFlow':
      return [
        [
          ['A', yes(s.flow[0])],
          ['B', yes(s.flow[1])],
          ['C', yes(s.flow[2])],
        ],
        [
          t('A → Request', 'A → ඉල්ලීම'),
          t('B → Store', 'B → ගබඩාව'),
          t('C ← Reply', 'C ← පිළිතුර'),
          n === 3 ? x + ' s' : '',
        ],
      ];
    case 'fieldRules':
      return [
        [
          ['S', n === 0 && !x ? '1' : '001'],
          ['W', 'W2'],
          ['N', s.seats],
        ],
        [
          n === 2 ? names(s.refs, ['S', 'W', 'N']).join(' · ') : '0 ≤ N ≤ 8',
          s.seats < 0
            ? t('Invalid', 'අවලංගුයි')
            : n === 3
              ? t('Check → Save', 'පරීක්ෂාව → සුරැකීම')
              : t('Integer N', 'N පූර්ණ සංඛ්‍යාවකි'),
        ],
      ];
    case 'edgeTests':
      return [
        n === 3
          ? [
              [t('Cases', 'අවස්ථා'), 5],
              [t('Selected', 'තේරූ'), sum(s.inputs)],
              [
                t('Match', 'ගැළපේ'),
                s.inputs.filter((on, i) => on === testSize([0, 1, 10, 20, 21][i], true).expected)
                  .length + '/5',
              ],
            ]
          : [
              [t('Expected', 'අපේක්ෂිත'), yes(s.expected)],
              ['n', s.size],
              [t('Actual', 'සැබෑ'), yes(s.actual)],
            ],
        n === 3
          ? names(s.inputs, [0, 1, 10, 20, 21])
          : [
              '1 ≤ n ' + (s.fixed ? '≤' : '&lt;') + ' 20',
              s.pass ? t('Test passed', 'සමත්') : t('Test failed', 'අසමත්'),
            ],
      ];
    case 'rolloutDesk':
      return [
        [
          [t('Old', 'පැරණි'), 120],
          [t('New', 'නව'), s.count],
          [n === 0 ? t('Estimate', 'ඇස්තමේන්තුව') : t('Classes', 'පන්ති'), n === 0 ? x : s.classes],
        ],
        n === 1
          ? names([true, s.ids[1], true, s.ids[3]], [17, 18, 19, 20])
          : [
              t('Backup', 'උපස්ථය') + ' ✓',
              n === 3 && x ? t('Parallel', 'සමාන්තර') : t('Migration', 'මාරුව'),
            ],
      ];
    case 'packageFit':
      return [
        [
          [t('Passed', 'සමත්'), sum(s.features) + '/5'],
          ['E', yes(s.features[4])],
          n === 3
            ? [t('Cost', 'වියදම'), x + 'k']
            : [t('Fit', 'ගැළපීම'), (n === 1 ? x : s.fit) + '%'],
        ],
        n === 3
          ? ['30 + 3 × 5', t('Rs × 1,000', 'රු. × 1,000')]
          : names(s.features, ['A', 'B', 'C', 'D', 'E']),
      ];
  }
}
const palette = [teal, violet, gold, sky, red];
function desk(b, x, val, c = teal, z = -0.54) {
  screen(b, x, 1.28, z, c);
  number(b, x, 1.22, z + 0.135, val, mint, 0.99);
}
function seats(b, s) {
  for (let i = 0; i < 8; i++) {
    const x = -2.27 + (i % 4) * 1.02,
      z = i < 4 ? -0.63 : 0.61;
    b.box(x, 0.29, z, 0.87, 0.066, 0.92, steel);
    if (i >= s.capacity) continue;
    const c = i < s.booked ? gold : teal;
    for (const a of [-0.29, 0.29])
      for (const d of [-0.26, 0.26]) b.box(x + a, 0.505, z + d, 0.072, 0.43, 0.072, ink);
    b.box(x, 0.748, z, 0.78, 0.135, 0.71, c);
    b.box(x, 1.079, z - 0.322, 0.78, 0.59, 0.117, c);
    b.box(x, 1.204, z - 0.253, 0.298, 0.067, 0.035, white);
  }
  desk(b, 2, s.free, s.free ? teal : red);
  for (const x of [1.41, 2.59]) b.tube(x, 0.635, 0.62, 0.18, 0.75, ink);
  const a = s.free ? 1.24 : 0;
  b.box(
    1.41 + 0.58 * Math.cos(a),
    1 + 0.58 * Math.sin(a),
    0.62,
    1.16,
    0.104,
    0.121,
    s.free ? mint : red,
    -1,
    a,
  );
  if (s.n === 3) b.box(2, 0.63, 0.18 + s.k * 0.8, 0.66, 0.05, 0.5, white);
}
function reports(b, s) {
  printer(b, -1.89, s.n === 0 ? s.k : 1);
  desk(b, 0.015, s.total);
  b.box(1.94, 0.374, -0.17, 1.79, 0.22, 1.4, ink);
  for (let i = 0; i < 5; i++) {
    const h = (s.n === 3 ? 0.4 + 0.9 * s.k : 0.038 * s.total) * [0.46, 0.58, 0.52, 0.81, 1][i];
    b.box(1.25 + i * 0.344, 0.49 + h / 2, -0.18, 0.26, h + 0.03, 0.77, palette[i]);
  }
  for (let i = 0; i < 10; i++)
    b.box(-0.67 + i * 0.147, 0.32, 0.805, 0.117, 0.09, 0.41, i * 3 < s.total ? teal : steel);
}
function prototype(b, s) {
  b.box(0, 1.214, -0.254, 5.1, 1.864, 0.24, ink);
  b.box(0, 1.215, -0.108, 4.86, 1.623, 0.066, white);
  b.box(0, 1.856, -0.058, 4.86, 0.29, 0.05, s.n === 3 ? violet : teal);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.55,
      active = s.selected[i];
    b.box(x, 1.073, 0.01, 1.34, 1.026, 0.111, shell);
    if (s.radio) {
      // Turn short segments in the plane of the form to draw the radio ring.
      for (let j = 0; j < 16; j++) {
        const a = (j * Math.PI) / 8;
        b.box(
          x + 0.19 * Math.cos(a),
          1.219 + 0.19 * Math.sin(a),
          0.105,
          0.053,
          0.09,
          0.045,
          ink,
          -1,
          a,
        );
        if (active && j < 8) b.box(x, 1.219, 0.117, 0.232, 0.048, 0.047, teal, -1, a);
      }
    } else b.box(x, 1.225, 0.124, 0.361, 0.36, 0.102, active ? teal : steel);
    b.box(x, 0.795, 0.115, 0.79, 0.095, 0.048, ink);
    b.box(x, 0.738, 0.14, 0.56, 0.033, 0.043, steel);
    b.box(x, 0.34, 0.77, 1.16, 0.152, 0.64, active ? teal : ink);
    b.tube(x, 0.485, 0.77, 0.41, 0.145, active ? mint : steel);
  }
  if (s.n === 3) b.box(-2.17 + 4.34 * s.k, 1.855, -0.016, 0.17, 0.15, 0.044, gold);
}
function pipeline(b, s) {
  const stage = s.n + [s.k, sum(s.keys) / 3, 1 - s.x / 4, Math.min(1, s.x / 2)][s.n];
  for (let i = 0; i < 4; i++) {
    const x = (i - 1.5) * 1.37,
      h = 0.58 + i * 0.22;
    b.box(x, 0.26 + h / 2, -0.26, 1.167, h, 1.092, i < stage ? palette[i] : steel);
    number(b, x, h + 0.014, 0.304, i + 1, dark, 0.69);
    b.box(x, h + 0.305, -0.26, 1.2, 0.094, 1.13, ink);
    b.box(x, h + 0.387, -0.26, 0.84, 0.075, 0.71, white);
    for (let j = 0; j < 3; j++)
      b.box(x, h + 0.436, -0.46 + 0.2 * j, 0.55, 0.025, 0.048, i < stage ? teal : steel);
  }
  b.box(0, 0.343, 0.853, 5.53, 0.121, 0.344, ink);
  b.box(-2.56 + 1.28 * stage, 0.48, 0.85, 0.339, 0.192, 0.445, gold);
}
function costs(b, s) {
  desk(b, -1.976, s.saved);
  for (let i = 0; i < 6; i++) {
    const h = Math.max(0, Math.min(20, s.saved - i * 20));
    const x = -0.834 + i * 0.636;
    b.tube(x, 0.323, 0, 0.599, 0.115, ink);
    for (let j = 0; j < h; j += 5) {
      const height = 0.037 * Math.min(5, h - j);
      b.tube(x, 0.384 + j * 0.042 + height / 2, 0, 0.52, height, i < 3 ? gold : mint);
    }
  }
  b.box(0.775, 1.234, -0.41, 3.91, 0.056, 0.076, red);
  b.box(0.746, 0.344, 0.789, 0.084, 0.136, 0.696, red);
  for (let i = 0; i < 6; i++)
    b.box(-0.834 + i * 0.636, 0.345, 0.798, 0.524, 0.148, 0.366, i < s.years ? teal : steel);
  if (s.n === 3) b.box(-1.98, 0.521, 0.63, 1.36, 0.071 + 0.265 * s.k, 0.788, violet);
}

function storage(b, x, count, c) {
  for (let j = 0; j < 3; j++) {
    b.tube(x, 0.489 + j * 0.392, -0.382, 1.31, 0.386, ink);
    b.tube(x, 0.537 + j * 0.392, -0.382, 1.34, 0.29, c);
    b.box(x, 0.541 + j * 0.392, 0.291, 0.339, 0.053, 0.044, mint);
  }
  b.tube(x, 1.51, -0.382, 1.37, 0.121, shell);
  if (count != null) {
    b.box(x, 0.645, 0.786, 1.48, 0.694, 0.174, dark);
    number(b, x, 0.65, 0.89, count, white, 0.925);
  }
}
function dataFlow(b, s) {
  // Sender, registration and data store. The lower track returns a confirmation.
  desk(b, -2.052, 1, violet);
  storage(b, 2.043, null, teal);
  b.box(0, 0.853, -0.414, 1.029, 1.16, 0.82, ink);
  for (let j = 0; j < 4; j++)
    b.box(0, 0.53 + j * 0.218, 0.018, 0.731, 0.121, 0.093, j <= s.n ? mint : steel);
  const t = s.n === 3 ? 1 - (s.x - 1) / 5 : s.k;
  for (const [i, [start, end, z]] of [
    [-2.05, 0, 0.478],
    [0, 2.05, 0.478],
    [0, -2.05, 1.047],
  ].entries()) {
    const sign = Math.sign(end - start),
      c = s.flow[i] ? palette[i] : steel;
    b.box((start + end) / 2, 0.338, z, 2.033, 0.064, 0.109, c);
    for (const d of [-1, 1])
      b.box(
        end - sign * 0.184,
        0.35,
        z + d * 0.089,
        0.343,
        0.086,
        0.096,
        c,
        -1,
        0,
        d * sign * 0.61,
      );
    if (s.flow[i]) {
      const progress = s.n === 1 ? Math.max(0, Math.min(1, 2 * t - i)) : t;
      b.box(start + (end - start) * progress, 0.511, z, 0.286, 0.194, 0.237, c);
    }
  }
}
function dictionary(b, s) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.878;
    const c = i === 2 && s.seats < 0 ? red : s.n === 2 && !s.refs[i] ? steel : palette[i];
    b.box(x, 1.091, -0.3, 1.569, 1.607, 0.263, dark);
    b.box(x, 1.687, -0.133, 1.496, 0.308, 0.086, c);
    number(
      b,
      x,
      1.088,
      -0.112,
      [s.n === 0 && !s.x ? '1' : '001', 2, Math.abs(s.seats)][i],
      white,
      0.905,
    );
    if (i === 2 && s.seats < 0) b.box(x - 0.34, 1.088, -0.087, 0.186, 0.041, 0.053, red);
    for (let j = 0; j < 3; j++)
      b.box(x, 0.385 + 0.084 * j, 0.625 - 0.087 * j, 1.284, 0.082, 0.765, j === 2 ? c : white);
  }
  if (s.n === 3) b.box(-1.938 + 3.876 * s.k, 0.744, 0.78, 0.822, 0.099, 0.491, teal);
}
function tests(b, s) {
  const col = s.pass ? mint : red;
  desk(b, -1.93, Number(s.expected), teal);
  desk(b, 0, s.size, col);
  desk(b, 1.93, Number(s.actual), violet);
  if (s.n === 3) {
    for (const [i, on] of s.inputs.entries()) {
      const x = (i - 2) * 1.073;
      b.box(x, 0.447, 0.73, 0.92, 0.374, 0.706, on ? teal : ink);
      number(b, x, 0.445, 1.099, [0, 1, 10, 20, 21][i], on ? mint : white, 0.555);
      b.tube(x, 0.671, 0.738, 0.245, 0.087, on ? mint : steel);
    }
  } else {
    for (let i = 0; i < 22; i++)
      b.box((i - 10.5) * 0.246, 0.37, 0.72, 0.202, 0.154, 0.597, i > 0 && i <= 20 ? teal : steel);
    b.box((s.size - 10.5) * 0.246, 0.575, 0.72, 0.221, 0.258, 0.679, col);
  }
}
function migration(b, s) {
  storage(b, -2, 120, violet);
  storage(b, 2, s.count, teal);
  b.box(0, 0.374, -0.51, 2.685, 0.137, 0.307, ink);
  b.box(-1.021 + 2.042 * s.k, 0.548, -0.509, 0.431, 0.205, 0.327, gold);
  for (let i = 0; i < 4; i++) {
    const on = s.n === 1 ? s.ids[i] || i % 2 === 0 : s.n === 0 ? i < s.x : i < s.classes;
    b.box((i - 1.5) * 0.419, 0.482, 0.675, 0.361, 0.39, 0.646, on ? teal : steel);
    b.tube((i - 1.5) * 0.419, 0.746, 0.657, 0.218, 0.132, on ? mint : ink);
  }
  if (s.n === 3) b.box(0, 0.777, -0.91, 2.256, 0.091, 0.138, s.x ? teal : steel);
}
function packages(b, s) {
  for (const [i, on] of s.features.entries()) {
    const x = (i - 2) * 1.076;
    b.box(x, 0.352, 0, 0.983, 0.178, 1.677, ink);
    const h = on ? (s.n === 1 ? 0.551 + s.x / 100 : s.n === 3 ? s.x / 38 : 1.364) : 0.231;
    b.box(x, 0.433 + h / 2, -0.166, 0.847, h, 1.019, on ? palette[i] : steel);
    b.box(x, 0.476 + h, -0.166, 0.928, 0.124, 1.096, on ? white : red);
    if (on) b.box(x, 0.55 + h, -0.168, 0.201, 0.047, 1.095, palette[i]);
    b.box(x, 0.449, 0.637, 0.494, 0.045, 0.181, on ? mint : red);
  }
}
const models = {
  seatGate: seats,
  reportDesk: reports,
  formTrial: prototype,
  releasePath: pipeline,
  costPlan: costs,
  bookingFlow: dataFlow,
  fieldRules: dictionary,
  edgeTests: tests,
  rolloutDesk: migration,
  packageFit: packages,
};
export function analysisModel(id, n, v, angle = 0, p = 1) {
  const s = analysisState(id, n, v, p);
  return produceBench(
    angle,
    0.758,
    (b) => models[id](b, s),
    (t) => panel(s, t)[0],
  );
}
export function analysisView(id, n, v, t, course, p = 1) {
  const s = analysisState(id, n, v, p);
  return {
    title: course.steps[n].label,
    content:
      '<div class="ictTable netStrip">' +
      panel(s, t)[1]
        .filter(Boolean)
        .map((a) => '<span><b>' + a + '</b></span>')
        .join('') +
      '</div>',
  };
}
