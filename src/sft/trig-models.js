import { bench, labelledBench } from '../bst/bench.js';

const ink = '193954',
  navy = '294e68',
  steel = '91a9ba',
  white = 'f8fcfd',
  teal = '0e9387',
  gold = 'ffb42d',
  blue = '2776cf',
  red = 'df5846';
const { PI, cos, sin, tan, hypot, atan2 } = Math;
const rad = PI / 180;

export function triangleState(n, v, p = 1) {
  const target = n === 0 ? 35 : n === 3 ? 60 : v;
  const degrees = target * p,
    opposite = sin(degrees * rad),
    adjacent = degrees === 90 ? 0 : cos(degrees * rad);
  return { degrees, opposite, adjacent, tangent: adjacent === 0 ? null : opposite / adjacent };
}
export function surveyState(n, v, p = 1) {
  const distance = n === 0 ? 16 + (v - 16) * p : n === 4 ? 12 * Math.sqrt(3) : 12;
  const degrees = n === 0 ? 0 : n === 1 || n === 4 ? v * p : 45;
  const eye = 1.5,
    rise = distance * tan(degrees * rad),
    height = eye + rise;
  return { distance, degrees, eye, rise, height, aligned: Math.abs(height - 13.5) < 1e-6 };
}
export function sectorState(n, v, p = 1) {
  const degrees = n === 0 ? v * p : 90,
    radius = 7;
  // The guide rounds π to 22/7 for measurements. Draw the angles using Math.PI.
  const arc = (radius * (22 / 7) * degrees) / 180;
  return { degrees, radius, arc, area: (radius * arc) / 2, perimeter: arc + 2 * radius };
}

function edge(b, [x, y], [X, Y], z, w, color) {
  const length = hypot(X - x, Y - y);
  if (length > 1e-6)
    b.box((x + X) / 2, (y + Y) / 2, z, length, w, w, color, -1, atan2(Y - y, X - x));
}
function stud(b, x, y, z, d, color) {
  b.box(x, y, z, d, 0.09, d, color, 1, PI / 2, PI / 2);
}
function triangle(b, n, v, p) {
  const { opposite, adjacent } = triangleState(n, v, p);
  const x = -1.41,
    y = 0.48,
    r = 2.72,
    X = x + r * adjacent,
    Y = y + r * opposite;
  b.box(0, 1.83, -0.18, 3.65, 3.43, 0.18, ink);
  b.box(0, 1.83, -0.073, 3.49, 3.27, 0.04, navy);
  for (const side of [-1, 1]) {
    b.box(1.49 * side, 0.15, 0, 0.37, 0.2, 1.85, ink);
    b.box(1.49 * side, 0.25, 0.72, 0.37, 0.05, 0.29, steel);
  }
  for (let i = 0; i <= 10; i++) {
    b.box(x + (i * r) / 10, y + r / 2, -0.04, 0.012, r, 0.013, '50728b');
    b.box(x + r / 2, y + (i * r) / 10, -0.04, r, 0.012, 0.013, '50728b');
  }
  for (let i = 0; i <= 90; i += 2) {
    const a = i * rad;
    b.box(
      x + (r + 0.1) * cos(a),
      y + (r + 0.1) * sin(a),
      0,
      i % 10 ? 0.056 : 0.14,
      0.025,
      0.03,
      white,
      -1,
      a,
    );
  }
  for (const i of [30, 45, 60])
    stud(b, x + r * cos(i * rad), y + r * sin(i * rad), 0.022, 0.095, gold);
  if (n === 2) {
    edge(b, [x, y], [x, Y], 0.02, 0.04, white);
    edge(b, [x, Y], [X, Y], 0.02, 0.04, white);
  }
  edge(b, [x, y], [X, y], 0.09, 0.11, '44d6d2');
  edge(b, [X, y], [X, Y], 0.09, 0.11, 'ff775c');
  if (Math.min(X - x, Y - y) > 0.32) {
    edge(b, [X - 0.22, y], [X - 0.22, y + 0.22], 0.1, 0.032, white);
    edge(b, [X - 0.22, y + 0.22], [X, y + 0.22], 0.1, 0.032, white);
  }
  edge(b, [x, y], [X, Y], 0.18, 0.123, gold);
  for (const [a, h] of [
    [x, y],
    [X, Y],
  ]) {
    stud(b, a, h, 0.24, 0.235, ink);
    stud(b, a, h, 0.31, 0.13, steel);
  }
  if (n === 0 || (n === 1 && p === 1 && v === 30)) {
    b.tag((x + X) / 2, y - 0.14, 0.16, 'A');
    b.tag(X + 0.21, (y + Y) / 2, 0.16, 'O');
    b.tag((x + X) / 2 - 0.2, (y + Y) / 2 + 0.22, 0.18, 'H');
  }
}

function survey(b, n, v, p) {
  const { distance, degrees, eye, height, aligned } = surveyState(n, v, p);
  const k = 0.207,
    ground = 0.21,
    treeX = 1.95,
    top = ground + 13.5 * k;
  const x = treeX - distance * k,
    y = ground + eye * k;
  b.box(0, 0.12, 0, 5.93, 0.17, 2.91, '8fb86b');
  b.box(0, ground, 0.75, 5.88, 0.02, 0.87, 'd7c08f');
  for (const [a, z] of [
    [-2.45, -1.05],
    [-1.95, -0.82],
    [0.25, -1.21],
    [1.04, -1.05],
    [2.56, 0.8],
  ]) {
    b.tube(a, 0.36, z, 0.4, 0.31, '508751', 0.7);
    b.tube(a + 0.13, 0.32, z + 0.21, 0.31, 0.22, '679d52', 0.66);
  }
  b.tube(treeX, ground + 0.64, 0, 0.29, 1.28, 'a86030', 0.64);
  for (let j = 0; j < 3; j++) {
    const high = top - (2 - j) * 0.49;
    b.tube(treeX, high - 0.55, 0, 1.52 - j * 0.29, 1.1, ['1e714e', '29905c', '59ae60'][j], 0.016);
  }
  // The instrument, line of sight and treetop share one vertical plane.
  const z = 0;
  for (const sign of [-1, 1]) edge(b, [x, y], [x + sign * 0.19, ground], z, 0.058, ink);
  b.box(x, y - 0.035, z, 0.28, 0.15, 0.24, gold);
  b.box(x, y, z, 0.47, 0.092, 0.16, ink, -1, degrees * rad);
  stud(b, x, y, z + 0.122, 0.106, white);
  for (let i = 0; i < 16; i++) {
    const step = (treeX - x) / 16;
    b.box(x + step * (i + 0.31), y, z, step * 0.63, 0.026, 0.034, white);
  }
  b.box((x + treeX) / 2, ground + 0.034, 1.02, treeX - x, 0.03, 0.066, ink);
  for (const a of [treeX, x]) b.box(a, ground + 0.05, 1.02, 0.055, 0.054, 0.23, ink);
  const tip = ground + height * k;
  edge(b, [x, y], [treeX, tip], z + 0.03, 0.049, gold);
  stud(b, treeX, top, z + 0.07, 0.163, aligned ? teal : red);
  stud(b, treeX, tip, z + 0.14, 0.082, white);
  if (n === 2 || n === 3) {
    const base = n === 2 ? y : ground,
      h = base + v * k;
    edge(b, [treeX + 0.84, base], [treeX + 0.84, h], z, 0.057, blue);
    for (const Y of [base, h]) b.box(treeX + 0.43, Y, z, 0.86, 0.049, 0.058, blue);
  }
}

// Start at twelve o'clock. A tangent segment replaces exactly the length released from the disc.
const cx = -0.42,
  cy = 1.76,
  R = 1.38;
const rim = (a, r = R) => [cx + r * sin(a), cy + r * cos(a)];
export function thread(p) {
  const angle = ((1 - p) * PI) / 2,
    [x, y] = rim(angle),
    length = (p * PI * R) / 2;
  return { angle, start: [x, y], end: [x + length * cos(angle), y - length * sin(angle)] };
}
function sector(b, n, v, p) {
  const { degrees } = sectorState(n, v, p),
    a = degrees * rad;
  b.box(cx, 0.2, 0, 2.15, 0.31, 1.45, ink);
  b.box(cx, 0.47, -0.34, 0.92, 0.56, 0.39, steel);
  b.box(cx, cy, -0.14, 3.21, 0.31, 3.21, ink, 1, PI / 2, PI / 2);
  b.box(cx, cy, 0.026, 2 * R, 0.052, 2 * R, navy, 1, PI / 2, PI / 2);
  for (let j = 0; j < 360; j += 5) {
    const t = j * rad,
      [x, y] = rim(t, R + 0.105);
    b.box(x, y, 0.044, 0.025, j % 30 ? 0.07 : 0.17, 0.035, white, -1, -t);
  }
  for (let i = 0; i < a; i += 0.032)
    edge(b, [cx, cy], rim(Math.min(i + 0.016, a)), 0.082, 0.05, teal);
  const wrapped = n === 2 ? thread(p).angle : a;
  for (let j = 0; j < wrapped; j += 0.05)
    edge(b, rim(j), rim(Math.min(j + 0.051, wrapped)), 0.16, 0.07, gold);
  for (const t of [0, a]) edge(b, [cx, cy], rim(t), 0.128, 0.075, white);
  stud(b, cx, cy, 0.21, 0.26, steel);
  stud(b, cx, cy, 0.29, 0.13, ink);
  if (n === 2) {
    const { start, end } = thread(p);
    edge(b, start, end, 0.16, 0.07, gold);
    stud(b, ...end, 0.21, 0.117, red);
    // The virtual ruler is calibrated against the guide's rounded arc length.
    const cm = (R * PI) / 22;
    b.box(cx + 8 * cm, cy + R + 0.16, 0.04, 16.2 * cm, 0.24, 0.1, 'efa45b');
    for (let i = 0; i <= 16; i++)
      b.box(cx + i * cm, cy + R + 0.13, 0.12, 0.024, i % 2 ? 0.09 : 0.18, 0.033, ink);
    b.box(cx + v * cm, cy + R + 0.16, 0.2, 0.058, 0.32, 0.06, blue);
  }
  if (n === 4) {
    const d = p * (2 + PI / 2);
    const point =
      d < 1
        ? rim(0, R * d)
        : d < 1 + PI / 2
          ? rim(d - 1)
          : rim(PI / 2, Math.max(0, R * (2 + PI / 2 - d)));
    stud(b, ...point, 0.38, 0.178, red);
  }
}

export const trigExhibits = [
  (b) => triangle(b, 2, 45, 1),
  (b) => survey(b, 1, 45, 1),
  (b) => sector(b, 0, 90, 1),
];
export function trigModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + (id === 'treeSurvey' ? 0.58 : 0.49));
  ({ angleBoard: triangle, treeSurvey: survey, sectorWheel: sector })[id](b, n, v, p);
  const offset = 0.65;
  for (const part of b.parts) part[1] -= offset;
  for (const pin of b.pins) pin[1] += offset * 84.87;
  return labelledBench(b);
}

const exact = {
  0: ['0', '1', '0'],
  30: ['½', '√3/2', '1/√3'],
  45: ['√2/2', '√2/2', '1'],
  60: ['√3/2', '½', '√3'],
  90: ['1', '0', null],
};
export function trigView(id, n, v, t, lesson, p = 1) {
  const show = (...rows) => ({
    title: lesson.steps[n].label,
    content: rows.map(([name, value]) => '<span>' + name + '<b>' + value + '</b></span>').join(''),
  });
  if (id === 'angleBoard') {
    const { degrees, opposite, adjacent, tangent } = triangleState(n, v, p);
    const [s, c, u] = exact[degrees] ?? [opposite, adjacent, tangent].map((x) => x.toFixed(3));
    if (n === 0) return show(['O', s], ['A', c], ['H', '1']);
    return show(
      ['θ', Number(degrees.toFixed(1)) + '°'],
      ['sin θ', s],
      ['cos θ', c],
      ['tan θ', u ?? t('Undefined', 'අර්ථ නොදැක්වේ')],
    );
  }
  if (id === 'treeSurvey') {
    const { distance, eye, degrees, aligned } = surveyState(n, v, p);
    return show(
      [t('Distance', 'දුර'), Number(distance.toFixed(2)) + ' m'],
      [t('Eye height', 'ඇස් උස'), eye + ' m'],
      [
        (n === 1 || n === 4) && aligned ? t('On target', 'ඉලක්කය හරි') : t('Elevation', 'ආරෝහණය'),
        Number(degrees.toFixed(1)) + '°',
      ],
    );
  }
  const { degrees, radius, arc } = sectorState(n, v, p);
  if (n === 2) {
    const length = arc * p;
    const marker = 40 + 17.5 * v;
    return {
      title: lesson.steps[n].label,
      content: `<svg class="sfScale" viewBox="0 0 360 75" role="img" aria-label="${t('Ruler in centimetres', 'සෙන්ටිමීටර කෝදුව')}" fill="#193954" font-size="12">
      <rect x="32" y="25" width="296" height="40" rx="4" fill="#ffe7bd"/>
      ${Array.from({ length: 33 }, (_, i) => `<path d="M${40 + 8.75 * i} 25v${i % 2 ? 7 : 14}" stroke="#193954"/>${i % 4 ? '' : '<text text-anchor="middle" x="' + (40 + i * 8.75) + '" y="55">' + i / 2 + '</text>'}`).join('')}
      <path d="M40 17h${17.5 * length}" stroke="#e68d0e" stroke-width="5" stroke-linecap="round"/>
      <path d="M${marker} 9v33" stroke="#2776cf" stroke-width="3"/><text x="332" y="53">cm</text></svg>`,
    };
  }
  return show(
    [t('Radius', 'අරය'), radius + ' cm'],
    ['θ', Number(degrees.toFixed(1)) + '°'],
    n >= 3 ? [t('Arc', 'චාපය'), '≈ ' + arc + ' cm'] : ['π', '≈ 22/7'],
  );
}
