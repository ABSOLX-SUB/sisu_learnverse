// Electrical installation theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// They stay conceptual: paths and devices, with no terminals or wiring directions.
import { ice, teal, gold, red, panel, seg, ease, mix, n, repeat, trail, path, text, chip, beads, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#8fb3c6',
  shade = '#0f2436';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const sheet =
  '<rect width="640" height="414" fill="#0e2233"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".06"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".06"/>`);
const wire = (list, color = steel, extra = '') => path(trail(list), line, 8) + path(trail(list), color, 4, 'none', extra);
const source = (x, y) =>
  dot(x, y, 21, '#16303f', `stroke="${ice}" stroke-width="3"`) + path(`M${x - 12} ${y}q6 -12 12 0t12 0`, gold, 3);
const tap = (x, y, p) => {
  const u = seg(p, 0.08, 0.3);
  return u > 0 && u < 1 ? dot(x, y, 10 + 30 * u, 'none', `stroke="${gold}" stroke-width="3" opacity="${n(1 - u)}"`) : '';
};
function bulb(x, y, lit, r = 15) {
  return (
    dot(x, y, r * 2.8, gold, `opacity="${n(0.3 * lit)}"`) +
    dot(x, y, r, lit > 0.5 ? gold : '#2a465e', `stroke="${lit > 0.5 ? '#fff3c4' : steel}" stroke-width="3"`) +
    rect(x - 6, y - r - 7, 12, 8, '#9fb4c2', 2, `stroke="${line}"`)
  );
}

/* ---------- Two independent lights ---------- */
function rooms(i, t, p) {
  const k = ease(seg(p, 0.15, 0.3)),
    state = [
      [k, 0],
      [1, k],
      [1 - k, 1],
    ][i],
    names = [t('Study', 'පාඩම් කාමරය'), t('Bedroom', 'නිදන කාමරය')];
  const room = (j) => {
    const x = j ? 368 : 112,
      cx = x + 120,
      closed = state[j],
      lit = closed > 0.9 ? 1 : 0,
      loop = [
        [52, 188],
        [52, 62],
        [cx, 62],
        [cx, 128],
        [cx, 356],
        [52, 356],
        [52, 232],
      ];
    return (
      rect(x, 100, 240, 230, '#1d3a52', 0, `stroke="${line}" stroke-width="3"`) +
      rect(x, 100, 240, 230, '#ffe7a3', 0, `opacity="${n(0.8 * lit)}"`) +
      `<polygon points="${cx} 140 ${cx - 104} 330 ${cx + 104} 330" fill="#fff6cf" opacity="${n(0.45 * lit)}"/>` +
      // window
      rect(x + 178, 150, 44, 56, lit ? '#294a66' : '#16304a', 4, `stroke="${shade}" stroke-width="4"`) +
      path(`M${x + 200} 150v56M${x + 178} 178h44`, shade, 3) +
      (j
        ? rect(x + 30, 286, 136, 24, shade, 6) + rect(x + 22, 258, 14, 60, shade, 4) + rect(x + 40, 274, 40, 14, '#e8f1f6', 6) + path(`M${x + 30} 310v20M${x + 166} 310v20`, shade, 6)
        : rect(x + 36, 262, 104, 9, shade, 3) +
          path(`M${x + 44} 271v59M${x + 132} 271v59`, shade, 6) +
          rect(x + 62, 250, 34, 12, '#e8f1f6', 2, 'transform="rotate(-4 ' + (x + 79) + ' 256)"') +
          path(`M${x + 160} 330v-36h26M${x + 160} 294v-34`, shade, 6)) +
      path(`M${cx} 143V356`, steel, 2, 'none', 'stroke-dasharray="3 6" opacity=".45"') +
      wire([
        [cx, 62],
        [cx, 72],
      ]) +
      wire([
        [cx, 96],
        [cx, 113],
      ]) +
      (lit ? beads(loop, p * 1.4 + j * 0.07, 7, teal, 1) : '') +
      path(`M${cx} 96L${n(cx + 16 * (1 - closed))} ${n(72 + 5 * (1 - closed))}`, gold, 5) +
      dot(cx, 72, 4.5, ice) +
      dot(cx, 96, 4.5, ice) +
      text(cx - 24, 91, 'AB'[j], lit ? gold : ice, 18) +
      bulb(cx, 128, lit) +
      text(cx, 394, names[j], ice, 15) +
      ((i === 1) === !!j ? tap(cx, 84, p) : '')
    );
  };
  return (
    sheet +
    rect(100, 44, 520, 56, '#16303f', 0) +
    rect(100, 330, 520, 42, '#16303f', 0) +
    path('M100 330H620', line, 4) +
    wire([
      [52, 188],
      [52, 62],
      [488, 62],
    ]) +
    wire([
      [52, 232],
      [52, 356],
      [488, 356],
    ]) +
    room(0) +
    room(1) +
    source(52, 210) +
    chip(320, 22, `AB = ${state.map((s) => (s > 0.5 ? 1 : 0)).join('')}`, gold, 17)
  );
}

/* ---------- One lamp, two routes ---------- */
const PA = [128, 262],
  PB = [500, 140],
  A = [
    [176, 240],
    [176, 284],
  ],
  B = [
    [452, 118],
    [452, 162],
  ];
function stairs(i, t, p) {
  const k = ease(seg(p, 0.15, 0.3)),
    a = [0, k, 1][i],
    b = [0, 0, k][i],
    settled = (a < 0.1 || a > 0.9) && (b < 0.1 || b > 0.9),
    route = Math.round(a),
    on = settled && route === Math.round(b),
    tipA = [mix(A[0][0], A[1][0], a), mix(A[0][1], A[1][1], a)],
    tipB = [mix(B[0][0], B[1][0], b), mix(B[0][1], B[1][1], b)],
    loop = [[74, 262], PA, A[route], B[route], PB, [566, 140], [612, 140], [612, 398], [52, 398], [52, 284]],
    steps = 'M170 384' + repeat(8, () => 'v-18h35') + 'V384Z';
  return (
    sheet +
    `<polygon points="566 158 470 240 604 240" fill="#fff6cf" opacity="${on ? 0.3 : 0}"/>` +
    path(steps, line, 3, on ? '#3d6480' : '#1d3a52') +
    rect(450, 240, 154, 12, on ? '#4b7592' : '#27475e', 2, `stroke="${line}" stroke-width="2"`) +
    path('M592 252V384', '#27475e', 8) +
    path('M20 384H620', line, 4) +
    wire([
      [612, 140],
      [612, 398],
      [52, 398],
      [52, 284],
    ]) +
    wire([[74, 262], PA]) +
    wire([PB, [550, 140]]) +
    wire([
      [582, 140],
      [612, 140],
    ]) +
    [0, 1].map((r) => wire([A[r], B[r]], on && r === route ? teal : steel)).join('') +
    text(300, 172, '0', on && route === 0 ? teal : ice, 18) +
    text(330, 244, '1', on && route === 1 ? teal : ice, 18) +
    (on ? beads(loop, p * 1.3, 9, teal, 1) : '') +
    path(trail([PA, tipA]), gold, 6) +
    path(trail([PB, tipB]), gold, 6) +
    [PA, PB, ...A, ...B].map(([x, y]) => dot(x, y, 5.5, ice, `stroke="${line}" stroke-width="1.5"`)).join('') +
    text(120, 234, 'A', ice, 19) +
    text(118, 310, t('Downstairs', 'පහළ'), ice, 13) +
    text(510, 112, 'B', ice, 19) +
    text(498, 90, t('Landing', 'ඉහළ'), ice, 13) +
    bulb(566, 140, on ? 1 : 0, 16) +
    source(52, 262) +
    (i === 1 ? tap(152, 262, p) : i === 2 ? tap(476, 140, p) : '') +
    chip(110, 34, `AB = ${Math.round(a)}${Math.round(b)}`, gold, 17) +
    chip(110, 72, on ? t('Lamp on', 'පහන දැල්වේ') : t('Lamp off', 'පහන නිවේ'), on ? teal : red, 14)
  );
}

/* ---------- Read the model panel ---------- */
const SLOT = [
  [58, 104],
  [176, 104],
  [298, 84],
  [394, 84],
  [490, 84],
];
function board(t, active, up) {
  const names = [t('Isolator', 'වෙන්කරණය'), 'RCD', 'MCB 01', 'MCB 02', 'MCB 03'],
    tint = ['#c44f41', '#346da4', '#13786c', '#13786c', '#13786c'];
  return (
    sheet +
    rect(40, 26, 560, 178, '#dfeaf0', 16, `stroke="${line}" stroke-width="3"`) +
    rect(52, 100, 536, 10, '#9fb4c2', 3) +
    SLOT.map(([x, w], j) => {
      const lever = 62 + 30 * (1 - up[j]);
      return (
        `<g opacity="${active(j) ? 1 : 0.5}">` +
        rect(x, 42, w, 146, '#f6fbfe', 10, `stroke="${line}" stroke-width="2.5"`) +
        rect(x + 12, 54, w - 24, 76, tint[j], 8) +
        rect(x + w / 2 - 15, 60, 30, 64, '#0c1c2a', 6) +
        rect(x + w / 2 - 12, lever, 24, 30, up[j] > 0.5 ? '#f6fbfe' : '#ffb39e', 5, `stroke="${line}" stroke-width="2"`) +
        text(x + w / 2, 168, names[j], '#163249', j ? 15 : 13, 'middle', 750) +
        '</g>'
      );
    }).join('')
  );
}
function breakers(t, p) {
  const trip = ease(seg(p, 0.55, 0.62)),
    load = [0.45, mix(0.4, 1.08, seg(p, 0.1, 0.55)) * (1 - trip), 0.3],
    names = [t('Rooms', 'කාමර'), t('Stairs', 'පඩිපෙළ'), t('Outlet', 'කෙවෙනිය')];
  return (
    board(t, (j) => j >= 2, [1, 1, 1, 1 - trip, 1]) +
    load
      .map((level, j) => {
        const cx = SLOT[j + 2][0] + 42,
          h = Math.min(104, level * 88);
        return (
          wire([
            [cx, 204],
            [cx, 236],
          ]) +
          rect(cx - 14, 236, 28, 108, '#1d3a52', 6, `stroke="${line}" stroke-width="2"`) +
          rect(cx - 14, 344 - h, 28, h, level > 0.9 ? red : teal, 6) +
          text(cx, 368, names[j], ice, 13)
        );
      })
      .join('') +
    path('M300 256H582', gold, 2, 'none', 'stroke-dasharray="6 5"') +
    text(292, 261, t('Limit', 'සීමාව'), gold, 13, 'end') +
    chip(160, 290, 'MCB 02', ice, 16) +
    chip(160, 330, trip > 0.5 ? t('Overcurrent → off', 'අධිධාරාව → විසන්ධි') : t('Current rising', 'ධාරාව වැඩි වෙයි'), trip > 0.5 ? red : gold, 13)
  );
}
function residual(t, p) {
  const leak = seg(p, 0.3, 0.6),
    trip = ease(seg(p, 0.525, 0.6)),
    live = 1 - trip,
    out = 0.8 * live,
    back = (0.8 - 0.2 * leak) * live,
    gauge = (y, label, value, color) =>
      text(506, y - 6, label, ice, 12, 'start') + rect(506, y, 96, 10, '#1d3a52', 5) + rect(506, y, 96 * value, 10, color, 5);
  return (
    board(t, (j) => j === 1, [1, 1 - trip, 1, 1, 1]) +
    wire([
      [72, 262],
      [420, 262],
    ]) +
    wire([
      [420, 306],
      [72, 306],
    ]) +
    text(58, 267, 'L', ice, 14) +
    text(58, 311, 'N', ice, 14) +
    (live > 0.5
      ? beads(
          [
            [72, 262],
            [420, 262],
          ],
          p * 2,
          5,
          teal,
          1,
        ) +
        beads(
          [
            [420, 306],
            [72, 306],
          ],
          p * 2,
          leak > 0.05 ? 4 : 5,
          teal,
          1,
        )
      : '') +
    // sensing ring around both conductors
    `<ellipse cx="190" cy="284" rx="24" ry="46" fill="none" stroke="${gold}" stroke-width="7"/>` +
    text(190, 352, 'RCD', gold, 14) +
    rect(420, 244, 64, 80, '#27475e', 10, `stroke="${ice}" stroke-opacity=".5" stroke-width="2"`) +
    text(452, 289, t('Load', 'භාරය'), ice, 13) +
    (leak > 0
      ? path('M452 324V366', red, 3, 'none', 'stroke-dasharray="5 5"') +
        (live > 0.5
          ? beads(
              [
                [452, 324],
                [452, 366],
              ],
              p * 3,
              2,
              red,
              1,
            )
          : '')
      : '') +
    path('M436 368h32M442 376h20M448 384h8', ice, 2.5) +
    text(482, 380, 'PE', ice, 13) +
    gauge(252, t('Out', 'පිටතට'), out, teal) +
    gauge(292, t('Back', 'ආපසු'), back, teal) +
    gauge(332, t('Difference', 'වෙනස'), (out - back) * 3, red) +
    path('M549 328v18', gold, 2.5) +
    chip(
      280,
      376,
      trip > 0.5 ? t('Imbalance → off', 'අසමතුලිතතාව → විසන්ධි') : leak > 0 ? t('Leak to earth', 'භූගත කාන්දුව') : t('Out = back', 'පිටතට = ආපසු'),
      trip > 0.5 ? red : leak > 0 ? gold : teal,
      13,
    )
  );
}

/* ---------- Power and running time ---------- */
function energy(i, t, p) {
  const hours = 50 * seg(p, 0.06, 0.86),
    turn = (hours / 50) * 720,
    used = [0.02 * hours, i ? 0.008 * hours : 0],
    row = (j) => {
      const y = j ? 286 : 156,
        runs = j ? i === 1 : true,
        glow = runs && hours > 0 && hours < 50 ? 1 : runs ? 0.6 : 0;
      return (
        `<g opacity="${runs ? 1 : 0.32}">` +
        dot(84, y, 44, gold, `opacity="${n(0.26 * glow)}"`) +
        (j
          ? rect(66, y - 14, 36, 22, glow ? '#fff3c4' : '#2a465e', 9, `stroke="${steel}" stroke-width="3"`) + rect(72, y + 8, 24, 16, '#9fb4c2', 3, `stroke="${line}"`)
          : dot(84, y - 4, 19, glow ? gold : '#2a465e', `stroke="${steel}" stroke-width="3"`) +
            rect(76, y + 14, 16, 12, '#9fb4c2', 3, `stroke="${line}"`) +
            (glow ? repeat(3, (k) => path(`M${70 + k * 14} ${y - 34}q5 -6 0 -12t0 -12`, red, 2.4, 'none', `opacity="${n(0.4 + 0.4 * Math.sin(p * 40 + k))}"`)) : '')) +
        text(84, y + 50, j ? '8 W LED' : '20 W', ice, 15) +
        text(160, y - 22, `${j ? '0.008' : '0.020'} kW × ${Math.round(runs ? hours : 0)} h`, ice, 16, 'start') +
        text(540, y - 22, `${used[j].toFixed(2)} kWh`, gold, 18, 'end', 750) +
        rect(160, y - 8, 380, 26, '#1d3a52', 8, `stroke="${line}" stroke-width="2"`) +
        rect(160, y - 8, 380 * used[j], 26, j ? teal : gold, 8) +
        '</g>'
      );
    };
  return (
    sheet +
    text(250, 62, 'kW × h = kWh', teal, 28) +
    dot(566, 54, 30, '#16303f', `stroke="${ice}" stroke-width="3"`) +
    repeat(12, (k) => path(`M566 28v5`, ice, 1.6, 'none', `transform="rotate(${k * 30} 566 54)" opacity=".6"`)) +
    path('M566 54V32', gold, 3.5, 'none', `transform="rotate(${n(turn)} 566 54)"`) +
    dot(566, 54, 3.5, gold) +
    chip(486, 54, `${Math.round(hours)} h`, '#fff', 17) +
    row(0) +
    row(1) +
    (i
      ? rect(160 + 380 * used[1], 278, 380 * (used[0] - used[1]), 26, 'none', 8, `stroke="${ice}" stroke-width="2" stroke-dasharray="6 5"`) +
        chip(350, 356, `${t('Saved', 'ඉතිරිය')}  ${used[0].toFixed(2)} − ${used[1].toFixed(2)} = ${(used[0] - used[1]).toFixed(2)} kWh`, teal, 15)
      : chip(350, 356, `0.020 × ${Math.round(hours)} = ${used[0].toFixed(2)} kWh`, gold, 15))
  );
}

export function installationDrawing(kind, i, t, p = 0.68) {
  const u = Math.min(1, Math.max(0, p));
  return (
    defs +
    (kind === 'rooms' ? rooms(i, t, u) : kind === 'stairs' ? stairs(i, t, u) : kind === 'panel' ? (i ? residual(t, u) : breakers(t, u)) : energy(i, t, u))
  );
}
