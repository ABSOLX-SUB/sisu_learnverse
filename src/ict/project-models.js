import { produceBench } from '../ag/produce-bench.js';
import { ink, steel, teal, sky, red, gold, white } from '../ag/field.js';
import { number, keyboard, screen, dark, mint, violet, shell } from './bench.js';

// Each submission targets one workshop. Replay from empty tables so both builds
// see the same ordered inputs, even after changing the validation rule.
export function replay(pairs, capacity, guard = true) {
  const rows = new Map();
  return pairs.map(([sid, wid]) => {
    const booked = rows.get(wid) ?? [];
    const result =
      guard && booked.includes(sid) ? 'DUPLICATE' : booked.length >= capacity ? 'FULL' : 'OK';
    if (result === 'OK') {
      booked.push(sid);
      rows.set(wid, booked);
    }
    return { sid, wid, result, left: capacity - booked.length, rows: booked.length };
  });
}
export const script = [
  ['S1', 'W1', 'OK', 0],
  ['S1', 'W1', 'DUPLICATE', 0],
  ['S2', 'W1', 'FULL', 0],
];
export function evidence(guard = true) {
  return replay(script, 1, guard).map((row, i) => {
    const [, , expected, seats] = script[i];
    return { ...row, expected, seats, pass: row.result === expected && row.left === seats };
  });
}
const berry = 'e7564d',
  navy = '213456',
  paper = 'fff9e8';
function chair(b, x, z, filled) {
  const c = filled ? berry : teal;
  for (const dx of [-0.22, 0.22])
    for (const dz of [-0.2, 0.2]) b.box(x + dx, 0.476, z + dz, 0.061, 0.421, 0.061, ink);
  b.box(x, 0.705, z, 0.607, 0.126, 0.586, c);
  b.box(x, 1.012, z - 0.255, 0.607, 0.566, 0.105, c);
  if (filled) {
    b.box(x, 0.917, z, 0.414, 0.315, 0.336, navy);
    b.box(x, 1.249, z, 0.384, 0.377, 0.342, 'd79769');
    b.box(x, 1.443, z - 0.028, 0.414, 0.124, 0.414, dark);
    for (const dx of [-0.113, 0.113]) {
      b.box(x + dx, 0.79, z + 0.202, 0.163, 0.167, 0.178, ink);
      b.box(x + dx * 0.7, 1.269, z + 0.175, 0.035, 0.056, 0.019, dark);
    }
  }
}
function register(b, s) {
  const { k, rows, left, result } = s;
  const lamp =
    result === 'OK' ? mint : result === 'DUPLICATE' ? gold : result === 'FULL' ? berry : sky;
  screen(b, -1.949, 1.583, -0.594, teal);
  keyboard(b, -1.944, 0.314, k);
  for (let i = 0; i < 2; i++) {
    b.box(-2.144, 1.725 - i * 0.241, -0.468, 0.773, 0.153, 0.028, shell);
    b.box(-2.392, 1.725 - i * 0.241, -0.446, 0.145, 0.096, 0.022, i ? violet : teal);
  }
  b.box(-1.375, 1.581, -0.467, 0.173, 0.38, 0.048, lamp);
  b.box(-1.937, 1.276, -0.463, 1.155, 0.062, 0.028, lamp);
  // Storage stack with a status lamp and one ring per table layer.
  b.tube(-0.317, 0.385, -0.577, 1.139, 0.201, ink);
  for (let i = 0; i < 3; i++) {
    const y = 0.657 + i * 0.324;
    b.tube(-0.317, y, -0.577, 0.944, 0.294, i === 2 ? violet : '35639a');
    b.tube(-0.317, y + 0.146, -0.577, 0.954, 0.061, shell);
    b.box(-0.317, y, -0.108, 0.226, 0.055, 0.037, i < rows ? mint : steel);
  }
  b.tube(-0.317, 1.512, -0.577, 0.757, 0.084, violet);
  b.tube(-0.317, 1.601, -0.577, 0.264, 0.114, lamp);
  // Free seats and the two places in the workshop.
  b.box(1.712, 1.474, -0.866, 2.036, 1.776, 0.155, ink);
  b.box(1.712, 1.474, -0.77, 1.891, 1.623, 0.05, dark);
  b.box(1.712, 2.355, -0.866, 2.102, 0.086, 0.202, teal);
  number(b, 1.712, 1.818, -0.716, left, white, 1.365);
  for (let i = 0; i < 2; i++) {
    b.box(1.31 + i * 0.804, 1.212, -0.716, 0.659, 0.117, 0.041, i < rows ? berry : mint);
    chair(b, 1.31 + i * 0.804, 0.384, i < rows);
  }
  b.box(-1.131, 0.345, 0.982, 3.249, 0.135, 0.522, ink);
  for (let j = 0; j < 10; j++) b.box(-2.533 + j * 0.307, 0.425, 0.982, 0.219, 0.04, 0.445, steel);
  const x = -2.386 + 2.51 * k;
  b.box(x, 0.482, 0.982, 0.684, 0.069, 0.43, paper);
  b.box(x - 0.202, 0.529, 0.982, 0.168, 0.029, 0.274, teal);
  for (let j = 0; j < 2; j++) b.box(x + 0.087, 0.532, 0.927 + j * 0.116, 0.266, 0.024, 0.041, navy);
}
function theatre(b, s) {
  const { k, count, tests = evidence() } = s;
  b.box(0, 0.357, -0.557, 5.885, 0.184, 1.529, navy);
  b.box(0, 0.386, 0.197, 5.831, 0.069, 0.048, sky);
  // Projector screen with three test rows. Each row records an expected
  // outcome on the left and an observed outcome on the right.
  b.box(0.857, 1.495, -0.85, 3.48, 1.971, 0.163, ink);
  b.box(0.857, 1.5, -0.747, 3.287, 1.786, 0.067, paper);
  b.box(0.857, 2.463, -0.833, 3.601, 0.118, 0.24, teal);
  for (let i = 0; i < 3; i++) {
    const y = 2.056 - i * 0.53;
    number(b, -0.451, y, -0.681, i + 1, navy, 0.65);
    for (let j = 0; j < 2; j++) {
      const color = { OK: teal, DUPLICATE: 'dc8327', FULL: violet }[
        j ? tests[i].result : tests[i].expected
      ];
      b.box(0.269 + j * 1.035, y, -0.684, 0.931, 0.322, 0.037, 'd6e2e5');
      if (!j || i < count) b.box(0.269 + j * 1.035, y, -0.651, 0.817, 0.223, 0.048, color);
    }
    b.box(2.123, y, -0.667, 0.304, 0.324, 0.063, i < count ? (tests[i].pass ? teal : red) : steel);
    if (i < count && !tests[i].pass) b.box(2.123, y, -0.622, 0.182, 0.057, 0.036, white);
    else if (i < count)
      for (let j = 0; j < 3; j++)
        b.box(
          2.05 + j * 0.072,
          y + [-0.017, -0.066, 0.03][j],
          -0.622,
          0.065,
          j === 2 ? 0.146 : 0.072,
          0.036,
          white,
        );
  }
  // Student presenter, lectern, mic and an animated pointer.
  b.box(-1.846, 1.308, -0.716, 0.793, 0.735, 0.508, violet);
  b.box(-1.846, 1.952, -0.727, 0.661, 0.624, 0.534, 'bd7751');
  b.box(-1.846, 2.269, -0.738, 0.75, 0.199, 0.615, '36222a');
  b.box(-2.14, 2.1, -0.74, 0.173, 0.251, 0.577, '36222a');
  for (const side of [-1, 1]) {
    b.box(-1.846 + side * 0.14, 1.981, -0.444, 0.066, 0.09, 0.047, ink);
    b.box(-1.846 + side * 0.421, 1.33, -0.59, 0.18, 0.511, 0.236, violet);
  }
  b.box(-1.815, 1.821, -0.444, 0.136, 0.047, 0.032, '672f35');
  b.box(-1.841, 0.908, -0.159, 0.917, 0.912, 0.579, '995333');
  b.box(-1.841, 1.374, -0.159, 1.135, 0.103, 0.683, 'd88b54');
  b.box(-1.841, 0.966, 0.146, 0.724, 0.484, 0.049, ink);
  for (let j = 0; j < 3; j++)
    b.box(-2.018 + j * 0.174, 0.958, 0.18, 0.12, 0.185 + j * 0.057, 0.03, [mint, sky, gold][j]);
  b.tube(-2.226, 1.594, -0.061, 0.046, 0.368, ink);
  b.tube(-2.226, 1.797, -0.061, 0.114, 0.123, ink);
  const row = Math.max(0, count - 1);
  b.box(-0.178 + 2.232 * k, 2.24 - 0.53 * row, -0.577, 0.095, 0.084, 0.041, red);
  for (let j = 0; j < 5; j++) {
    const x = (j - 2) * 1.08;
    b.box(x, 0.511, 1.02, 0.679, 0.412, 0.375, j % 2 ? teal : '327e97');
    b.box(x, 0.874, 1.02, 0.431, 0.378, 0.396, j % 2 ? '543127' : dark);
    b.box(x, 0.636, 1.221, 0.67, 0.336, 0.088, navy);
  }
}
export function projectFrame(s, angle = 0) {
  const build = s.id === 'buildRegister';
  return produceBench(
    angle,
    1.012,
    (b) => (build ? register(b, s) : theatre(b, s)),
    (t) =>
      build
        ? [
            [t('Request', 'ඉල්ලීම'), s.pair],
            [t('Rows', 'වාර්තා'), s.rows],
            [t('Free seats', 'හිස් ආසන'), s.left],
          ]
        : [
            [t('Request', 'ඉල්ලීම'), s.pair],
            [t('Response', 'ප්‍රතිචාරය'), s.result],
            [t('Free seats', 'හිස් ආසන'), s.left],
          ],
  );
}
export function projectModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const k = Math.min(1, Math.max(0, p));
  if (id === 'buildRegister') {
    const rows = n < 2 ? 0 : n === 2 ? Math.round((2 - v) * k) : 1;
    return projectFrame(
      {
        id,
        k,
        rows,
        left: 2 - rows,
        pair: 'S1 · W1',
        result: n === 3 ? 'DUPLICATE' : rows ? 'OK' : '',
      },
      angle,
    );
  }
  const count = n === 0 ? 0 : n === 1 ? Math.round((1 - v) * k) : n === 2 ? (k < 0.5 ? 2 : 3) : 3;
  const last = script[count - 1];
  return projectFrame(
    {
      id,
      k,
      count,
      pair: last ? last[0] + ' · W1' : '–',
      result: last ? last[2] : '–',
      left: count ? 0 : 1,
    },
    angle,
  );
}
export function projectView(id, n, v, t, lesson, p = 1, reveal = true) {
  const [code, result] = (
    id === 'buildRegister'
      ? [
          ['S1 W1 + S1 W1', t('One registration', 'එක් ලියාපදිංචියක්')],
          ['Registration(sid, wid)', 'UNIQUE (sid, wid)'],
          ['S1 W1 · 2 − 1', 'OK · 1'],
          ['(S1, W1) in booked', 'DUPLICATE · 1'],
        ]
      : [
          [
            t('One student · two clicks', 'එක් සිසුවෙක් · ක්ලික් දෙකක්'),
            t('One record', 'එක් වාර්තාවක්'),
          ],
          ['S1 W1 · 1 − 1', 'OK · 0'],
          ['S1 W1 → S2 W1', 'DUPLICATE → FULL'],
          [
            t('Expected vs actual', 'අපේක්ෂිත හා සැබෑ'),
            t('3 tests passed', 'පරීක්ෂණ 3 ක් සාර්ථකයි'),
          ],
        ]
  )[n];
  return {
    title: lesson.steps[n].label,
    content:
      '<div class="pyTrace"><code>' +
      code +
      '</code><output>→ ' +
      (reveal ? result : t('Predict the result', 'ප්‍රතිඵලය අනුමාන කරන්න')) +
      '</output></div>',
  };
}
