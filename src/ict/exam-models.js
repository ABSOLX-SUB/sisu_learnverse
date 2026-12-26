import { produceBench } from '../ag/produce-bench.js';
import { ink, teal, sky, steel, gold, white, red } from '../ag/field.js';
import { mint, dark, shell, number, violet, screen } from './bench.js';
import { rows, jobs } from './exam.js';

const colors = [teal, violet, sky, gold];
const positions = [-2.1, -0.7, 0.7, 2.1];
function network(b, n, p, reveal) {
  positions.forEach((x, i) => {
    const h = 1.85 - 0.26 * i;
    b.box(x, 0.29 + h / 2, -0.55, 1.08, h, 1.06, steel);
    b.box(x, 0.29 + h / 2, 0.01, 1, h - 0.08, 0.09, ink);
    b.box(x, 0.31 + h, -0.55, 1.1, 0.07, 1.08, colors[i]);
    number(b, x, h - 0.09, 0.073, [50, 26, 12, 5][i], i === n ? gold : white, 0.88);
    for (let j = 0; j < 2; j++) {
      b.box(x, 0.47 + j * 0.15, 0.08, 0.84, 0.12, 0.05, dark);
      b.box(x - 0.33, 0.47 + j * 0.15, 0.11, 0.08, 0.06, 0.02, i === n ? mint : teal);
    }
    b.box(x, 0.31, 0.57, 0.05, 0.04, 1, i === n ? gold : steel);
  });
  // Each segment's physical length is proportional to its block size.
  let left = -2.8;
  for (let j = 0; j < 4; j++) {
    const w = 5.6 / 2 ** (j + 1);
    b.box(
      left + w / 2,
      0.34,
      1.14,
      w - 0.02,
      0.1,
      0.43,
      j < n || (j === n && reveal) ? colors[j] : ink,
    );
    left += w;
  }
  b.box(positions[n], 0.39, 1.05 - 0.85 * p, 0.22, 0.16, 0.2, gold);
}
function marks(b, n, p, reveal) {
  rows.forEach((r, i) => {
    const x = positions[i];
    b.box(x, 0.32, 0, 1.28, 0.12, 1.9, i === n ? teal : steel);
    r.forEach((m, j) => {
      const h = m * 0.018 * (i === n ? 0.2 + 0.8 * p : 1),
        xx = x + (j - 1) * 0.39;
      b.box(xx, 0.38 + h / 2, -0.24, 0.335, h, 0.64, i === n ? [sky, violet, teal][j] : shell);
      b.box(
        xx,
        0.39 + h,
        -0.24,
        0.34,
        0.055,
        0.65,
        i === n && reveal && (m < 35 || m > 100) ? red : white,
      );
    });
    b.box(x, 0.61, 0.74, 1.12, 0.5, 0.28, dark);
    number(
      b,
      x,
      0.61,
      0.9,
      Math.round(r.reduce((a, c) => a + c) / 3),
      i !== n ? white : reveal ? [mint, gold, red, gold][i] : gold,
      0.69,
    );
  });
}
function library(b, n, p) {
  for (const x of [-2.05, 2.05]) {
    b.box(x, 0.99, -0.61, 1.46, 1.42, 0.77, ink);
    for (let j = 0; j < 2; j++) {
      b.box(x, 0.37 + j * 0.67, -0.5, 1.5, 0.07, 1, shell);
      for (let k = 0; k < 6; k++) {
        const xx = x - 0.57 + k * 0.225,
          h = 0.4 + 0.075 * ((k + j) % 3);
        b.box(xx, 0.41 + j * 0.67 + h / 2, -0.42, 0.2, h, 0.57, colors[(k + j) % 4]);
        b.box(xx, 0.51 + j * 0.67, -0.127, 0.2, 0.04, 0.03, white);
      }
    }
  }
  screen(b, 0, 1.33, -0.91, violet);
  number(b, 0, 1.27, -0.77, n === 3 ? 1 : n === 2 ? 2 : 3, mint);
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.72 + (n === 2 && i === 2 ? -1.36 * p : 0);
    const z = 0.72 + (n === 2 && i === 2 ? 0.41 * p : 0);
    b.box(x, 0.4 + 0.17 * i * p, z, 1.36, 0.12, 0.92, white);
    b.box(x - 0.45, 0.47 + 0.17 * i * p, z, 0.31, 0.027, 0.71, i === 1 ? gold : teal);
    for (let j = 0; j < 3; j++)
      b.box(
        x + 0.19,
        0.47 + 0.17 * i * p,
        z - 0.22 + j * 0.22,
        0.72,
        0.025,
        0.067,
        j === n - 1 ? violet : ink,
      );
  }
}
function booking(b, n, p, reveal) {
  for (let i = 0; i < 3; i++) {
    const x = -2.22 + 1.13 * i;
    b.box(x, 0.84, -0.61, 0.89, 1.14, 0.65, ink);
    number(b, x, 0.86, -0.26, n === 3 && !reveal ? '' : i === 2 ? 0 : 1, i === 2 ? gold : mint);
    b.box(x, 0.31, 0.225, 0.063, 0.04, 1.05, steel);
    b.tube(x, 0.42, 0.68, 0.43, 0.19, i === 2 ? gold : teal);
  }
  b.box(-0.35, 0.33, 1.06, 3.95, 0.04, 0.08, steel);
  b.box(-2.22 + 3.8 * p, 0.42, 1.06, 0.25, 0.16, 0.19, gold);
  const cloth = n === 3 && reveal && p > 0.7 ? teal : violet;
  for (const dx of [-0.62, 0.62])
    for (const z of [-0.62, 0.44]) b.tube(1.72 + dx, 0.69, z, 0.113, 0.85, steel);
  b.box(1.72, 1.09, -0.08, 1.62, 0.26, 1.42, cloth);
  b.box(1.72, 1.62, -0.71, 1.62, 1.19, 0.25, cloth);
  for (let i = 0; i < 3; i++) b.box(1.72 + (i - 1) * 0.44, 1.72, -0.57, 0.39, 0.8, 0.11, cloth);
}
export function examModel(id, n, v, angle = 0, p = 1, reveal = true) {
  const i = jobs.findIndex((j) => j.id === id);
  return produceBench(
    angle,
    0.96,
    (b) => {
      [network, marks, library, booking][i](b, n, p, reveal);
      for (let k = 0; k < 3; k++)
        b.tube((k - 1) * 0.31, 0.32, 1.56, 0.19, 0.083, k === v ? gold : steel);
    },
    (t) => [
      [t('Question', 'ප්‍රශ්නය'), 'Q' + (i + 1)],
      [
        [t('Hosts', 'ධාරක'), t('Mean', 'මධ්‍යන්‍යය'), t('Loans', 'ණය'), t('Fields', 'ක්ෂේත්‍ර')][i],
        [[50, 26, 12, 5][n], Math.round(rows[n].reduce((a, c) => a + c) / 3), 3, 2][i],
      ],
      [
        [t('Block', 'කොටස'), t('Minimum', 'අවමය'), t('Copies', 'පිටපත්'), t('Seat', 'ආසනය')][i],
        [reveal ? 64 >> n : '?', Math.min(...rows[n]), 2, 1][i],
      ],
    ],
  );
}
export function examView(id, n, v, t, lesson, p = 1, reveal = true) {
  const step = lesson.steps[n];
  const code = {
    examBlocks: [50, 26, 12, 5].map((h) => h + ' + 2 → 2ⁿ'),
    examMarks: rows.map((r) => r.join(' · ') + ' | min ≥ 35, μ ≥ 50, max ≤ 100'),
    examLoans: [
      'Key · MemberID + CopyID + LoanDate | MemberID → Name',
      'MemberID → Name',
      'M1 · Ama | M2 · Ravi | M1 · Ama',
      'C2 → B1 ← C4',
    ],
    examSeat: [
      'POST · sid 2 · wid 10',
      'sid + hidden wid',
      t('V valid · S free · D duplicate', 'V වලංගුයි · S ඉඩ ඇත · D අනුපිටපතකි'),
      t('V valid · S free · D duplicate', 'V වලංගුයි · S ඉඩ ඇත · D අනුපිටපතකි'),
    ],
  }[id][n];
  return {
    title: step.label,
    content:
      '<div class="pyTrace"><code>' +
      code +
      '</code><output>→ ' +
      (reveal
        ? step.choices[step.answer].replaceAll('&', '&amp;')
        : t('Predict the result', 'ප්‍රතිඵලය අනුමාන කරන්න')) +
      '</output></div>',
  };
}
