// Manufacturing theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// The figures match the workshop jobs and the worked examples in the lessons.
import { ice, teal, gold, red, blue, panel, seg, ease, mix, n, repeat, trail, pts, path, text, chip, arrow, sideArrow, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
// A cutting mat on the bench.
const mat =
  '<rect width="640" height="414" fill="#0f3038"/>' +
  repeat(21, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width="${k % 5 ? 0.6 : 1.2}" opacity=".08"/>`) +
  repeat(14, (k) => `<path d="M0 ${k * 32 - 1}H640" stroke="${ice}" stroke-width="${k % 5 ? 0.6 : 1.2}" opacity=".08"/>`);
const dim = (x1, x2, y, label, color = ice, size = 13) =>
  path(`M${n(x1)} ${y - 5}v10M${n(x2)} ${y - 5}v10M${n(x1)} ${y}H${n(x2)}`, color, 1.6) + text((x1 + x2) / 2, y - 7, label, color, size);
// A stroke that draws itself from 0 to u.
const sketch = (d, u, color, w = 3) =>
  u > 0 ? `<path d="${d}" pathLength="1" stroke-dasharray="${n(Math.min(1, u) * 1000) / 1000} 1" fill="none" stroke="${color}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>` : '';

/* ---------- From a blank to a tool ---------- */
function mark(t, p) {
  const a = seg(p, 0.06, 0.26),
    b = seg(p, 0.34, 0.54),
    c = seg(p, 0.6, 0.9),
    tool = p < 0.3 ? [70, 150 + 150 * a] : [570, 150 + 150 * b];
  return (
    mat +
    text(320, 80, '102 mm', ice, 20) +
    rect(65, 96, 510, 30, '#e9c98a', 3, `stroke="${line}" stroke-width="2"`) +
    repeat(103, (k) => path(`M${65 + k * 5} 126v${k % 10 ? (k % 5 ? -6 : -10) : -15}`, line, k % 10 ? 0.8 : 1.4)) +
    repeat(11, (k) => text(65 + k * 50 + (k ? (k === 10 ? -10 : 0) : 8), 109, k * 10, line, 10)) +
    rect(65, 150, 510, 150, 'url(#st-steel)', 2, `stroke="${line}" stroke-width="2.5"`) +
    path('M65 150V300H575', gold, 5) +
    dot(65, 300, 7, gold, `stroke="${line}" stroke-width="2"`) +
    chip(150, 326, t('Datum edges', 'යොමු දාර'), gold, 13) +
    (a > 0 ? path(`M70 150V${n(150 + 150 * a)}`, line, 2) : '') +
    (b > 0 ? path(`M570 150V${n(150 + 150 * b)}`, line, 2) : '') +
    sketch('M70 225a40 40 0 0 1 40 -40H540a30 30 0 0 1 30 30v20a30 30 0 0 1 -30 30H110a40 40 0 0 1 -40 -40Z', c, line, 2.6) +
    sketch('M96 225a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M537 225a8 8 0 1 0 16 0a8 8 0 1 0 -16 0', seg(c, 0.5, 1), line, 2.6) +
    show(seg(p, 0.26, 0.3), text(67, 143, '1', teal, 12)) +
    show(seg(p, 0.54, 0.58), text(573, 143, '1', teal, 12) + dim(70, 570, 146, '100 mm', teal, 11)) +
    (p < 0.58 ? `<path transform="translate(${n(tool[0])} ${n(tool[1])})" d="M0 0L12 -52L25 -45Z" fill="${ice}" stroke="${line}" stroke-width="2" stroke-linejoin="round"/>` : '') +
    show(seg(p, 0.55, 0.62), chip(420, 326, '1 + 100 + 1 = 102 mm', teal, 15))
  );
}
function fit(t, p) {
  const reach = mix(120, 370, ease(seg(p, 0.1, 0.5))),
    lift = 13 * ease(seg(p, 0.6, 0.85)),
    x = 140 + reach;
  return (
    mat +
    rect(118, 232, 64, 190, '#2c7a6f', 6, `stroke="${line}" stroke-width="2.5"`) +
    rect(128, 240, 10, 170, '#fff', 4, 'opacity=".22"') +
    turn(
      -lift * 0.9,
      114,
      232,
      rect(110, 206, 80, 26, gold, 5, `stroke="${line}" stroke-width="2.5"`) + repeat(7, (k) => path(`M${118 + k * 11} 222v9`, line, 2)),
    ) +
    turn(
      -lift,
      140,
      204,
      path('M128 198H540', line, 18) +
        path('M128 198H540', steel, 12) +
        path('M380 198H540', teal, 16) +
        path('M190 204v26h-12', line, 9) +
        path('M190 204v26h-12', steel, 5) +
        dim(140, x, 168, `d = ${Math.round(reach / 4)} mm`, gold, 15) +
        arrow(x, 262, -44, gold, 5, 9) +
        text(x, 284, 'F', gold, 17),
    ) +
    dot(140, 204, 7, '#fff', `stroke="${line}" stroke-width="2"`) +
    chip(86, 172, t('Pivot', 'හැරුම් ලක්ෂ්‍යය'), '#fff', 13) +
    (lift > 11 ? path('M196 196l12 -12M202 214h16M96 196l-10 -10', gold, 3) : '') +
    text(440, 338, t('Turning effect', 'ඝූර්ණය') + ' = F × d', ice, 15) +
    rect(300, 350, 280, 16, slate, 8, `stroke="${line}" stroke-width="2"`) +
    rect(300, 350, (280 * reach) / 370, 16, gold, 8)
  );
}
function tip(t, p) {
  const seat = seg(p, 0.1, 0.35),
    angle = 90 * ease(seg(p, 0.45, 0.9)),
    head = (x, y, r, blade, bad) =>
      dot(x, y, r, 'url(#st-steel)', `stroke="${line}" stroke-width="3"`) +
      rect(x - r * 0.85, y - r * 0.14, r * 1.7, r * 0.28, '#0c1c2a', 3) +
      blade +
      (bad ? '' : path(`M${n(x - r * 0.7)} ${n(y - r * 0.12)}h${n(r * 1.4)}M${n(x - r * 0.7)} ${n(y + r * 0.12)}h${n(r * 1.4)}`, teal, 3));
  return (
    mat +
    turn(
      angle,
      210,
      212,
      dot(210, 212, 118, 'url(#st-steel)', `stroke="${line}" stroke-width="4"`) +
        rect(110, 196, 200, 32, '#0c1c2a', 4) +
        show(seat, rect(118 - 14 * (1 - seat), 199 - 4 * (1 - seat), 184 + 28 * (1 - seat), 26 + 8 * (1 - seat), gold, 3, `stroke="${line}" stroke-width="2"`)) +
        show(seg(seat, 0.9, 1), path('M122 198H298M122 226H298', teal, 4)),
    ) +
    (angle > 2 && angle < 89 ? path('M210 76A136 136 0 0 1 346 212m-9 -13l9 13 11 -11', gold, 4) : '') +
    chip(210, 374, t('Matching faces', 'ගැළපෙන පෘෂ්ඨ'), teal, 14) +
    rect(392, 36, 216, 342, panel, 16, `fill-opacity=".6" stroke="${ice}" stroke-opacity=".22"`) +
    head(500, 108, 52, rect(458, 102, 84, 12, gold, 2, `stroke="${line}" stroke-width="1.5"`), false) +
    chip(500, 180, '✓ ' + t('Full face', 'මුළු මුහුණ'), teal, 13) +
    head(500, 264, 52, turn(13, 500, 264, rect(472, 259, 56, 10, gold, 2, `stroke="${line}" stroke-width="1.5"`)) + dot(473, 258, 5, red) + dot(527, 270, 5, red), true) +
    chip(500, 338, '✗ ' + t('Corners only', 'කොන් පමණි'), red, 13)
  );
}

/* ---------- Allow room for parts ---------- */
function rack(t, p) {
  // A 300 × 400 mm frame racked until its diagonals read 495 and 505 mm, then squared.
  const skew = 6.25 * (1 - ease(seg(p, 0.25, 0.7))),
    k = skew * 5,
    BL = [160, 330],
    BR = [480, 330],
    TL = [160 + k, 90],
    TR = [480 + k, 90],
    long = Math.hypot(400 + skew, 300),
    short = Math.hypot(400 - skew, 300),
    square = skew < 0.05,
    at = (a, b, u) => [mix(a[0], b[0], u), mix(a[1], b[1], u)];
  return (
    mat +
    [0.2, 0.5, 0.8].map((u) => path(trail([at(BL, TL, u), at(BR, TR, u)]), line, 9) + path(trail([at(BL, TL, u), at(BR, TR, u)]), steel, 5)).join('') +
    [
      [BL, TL],
      [BR, TR],
    ]
      .map((side) => path(trail(side), line, 16) + path(trail(side), '#6f8aa2', 11))
      .join('') +
    path(trail([BL, TR]), gold, 3, 'none', 'stroke-dasharray="9 6"') +
    path(trail([BR, TL]), teal, 3, 'none', 'stroke-dasharray="9 6"') +
    [BL, BR, TL, TR].map(([x, y]) => dot(x, y, 6, '#fff', `stroke="${line}" stroke-width="2"`)).join('') +
    chip(...at(BL, TR, 0.27), Math.round(long) + ' mm', gold, 15) +
    chip(...at(BR, TL, 0.27), Math.round(short) + ' mm', teal, 15) +
    (square ? path('M160 308h22v22', '#fff', 2.5) : sideArrow(TR[0] + 62, 90, -44, '#fff', 4, 7)) +
    text(320, 356, '400 mm', ice, 13) +
    text(128, 214, '300', ice, 13) +
    chip(320, 388, square ? t('Equal diagonals: square', 'විකර්ණ සමානයි: සෘජුකෝණී') : t('Unequal diagonals: skewed', 'විකර්ණ අසමානයි: ඇලයි'), square ? teal : red, 14)
  );
}
function pulley(t, p) {
  const apart = 34 * (1 - ease(seg(p, 0.15, 0.6))),
    done = seg(p, 0.62, 0.75),
    spin = seg(p, 0.72, 1) * 2,
    plate = (x) => rect(x, 106, 20, 218, 'url(#st-steel)', 3, `stroke="${line}" stroke-width="2.5"`),
    washer = (x) => rect(x, 183, 12, 64, gold, 2, `stroke="${line}" stroke-width="2"`);
  return (
    mat +
    rect(140, 207, 360, 16, '#dbe7ee', 8, `stroke="${line}" stroke-width="2"`) +
    plate(220 - 2 * apart) +
    plate(390 + 2 * apart) +
    washer(248 - apart) +
    washer(370 + apart) +
    rect(260, 118, 110, 194, '#3d6480', 8, `stroke="${line}" stroke-width="2.5"`) +
    rect(290, 118, 50, 14, '#0f3038', 0) +
    rect(290, 298, 50, 14, '#0f3038', 0) +
    repeat(5, (j) => {
      const y = 134 + ((j * 33 + spin * 164) % 164);
      return path(`M266 ${n(y)}h98`, ice, 2, 'none', 'opacity=".28"');
    }) +
    show(
      done,
      rect(240, 183, 8, 64, teal, 0, 'opacity=".8"') +
        rect(382, 183, 8, 64, teal, 0, 'opacity=".8"') +
        dim(240, 390, 92, '13 mm') +
        dim(260, 370, 352, '12 mm', ice) +
        text(246, 344, '0.4', gold, 12, 'end') +
        text(384, 344, '0.4', gold, 12, 'start') +
        chip(320, 384, '13 − 12 − 2 × 0.4 = 0.2 mm', teal, 15),
    ) +
    text(586, 404, t('Not to scale', 'පරිමාණයට නොවේ'), ice, 11, 'end')
  );
}
function dustpan(t, p) {
  const fold = (ease(seg(p, 0.45, 0.85)) * Math.PI) / 2,
    wall = (x, s) => [
      [x, 160],
      [x + s * 56 * Math.cos(fold), 160 - 56 * Math.sin(fold)],
    ],
    tone = `opacity="${n(1 - 0.45 * Math.sin(fold))}"`;
  return (
    mat +
    // section through the tray as the walls fold up
    [wall(180, -1), wall(460, 1)].map((w) => path(trail(w), line, 12) + path(trail(w), teal, 7)).join('') +
    path('M180 160H460', line, 12) +
    path('M180 160H460', steel, 7) +
    show(seg(p, 0.08, 0.2), dim(180, 460, 196, '200', ice)) +
    show(seg(p, 0.2, 0.32), dim(124, 180, 196, '40', teal) + dim(460, 516, 196, '40', teal)) +
    show(seg(p, 0.32, 0.42), chip(320, 60, '40 + 200 + 40 = 280 mm', teal, 15)) +
    // flat development
    rect(124, 242, 56, 120, teal, 0, `stroke="${line}" stroke-width="2" ${tone}`) +
    rect(460, 242, 56, 120, teal, 0, `stroke="${line}" stroke-width="2" ${tone}`) +
    rect(180, 218, 280, 24, teal, 0, `stroke="${line}" stroke-width="2" ${tone}`) +
    rect(180, 242, 280, 120, 'url(#st-steel)', 0, `stroke="${line}" stroke-width="2"`) +
    rect(156, 218, 24, 24, gold, 0, `stroke="${line}" stroke-width="2"`) +
    rect(460, 218, 24, 24, gold, 0, `stroke="${line}" stroke-width="2"`) +
    path('M180 242V362M460 242V362M180 242H460', line, 2, 'none', 'stroke-dasharray="7 5"') +
    text(320, 308, t('Base', 'පතුල'), line, 15) +
    text(74, 306, t('Flat pattern', 'විකසනය'), ice, 12) +
    chip(560, 230, t('Joining tab', 'සම්බන්ධක පටිය'), gold, 12) +
    path('M486 230h14', gold, 2)
  );
}

/* ---------- Inspect before measuring ---------- */
function audit(t, p) {
  const beam = mix(40, 600, seg(p, 0.05, 0.8)),
    hazards = [
      [150, 334, t('Cable', 'කේබලය')],
      [262, 216, t('Loose part', 'ලිහිල් කොටස')],
      [450, 150, t('Missing guard', 'ආවරණය නැත')],
      [530, 322, t('Spill', 'දියරය')],
    ];
  return (
    mat +
    rect(0, 0, 640, 320, '#1b4048', 0) +
    rect(0, 320, 640, 94, '#12333a', 0) +
    path('M0 320H640', line, 3) +
    // bench and an idle grinder with one guard missing
    rect(200, 236, 300, 14, '#b9854f', 3, `stroke="${line}" stroke-width="2.5"`) +
    path('M218 250V320M482 250V320', '#7a5632', 12) +
    rect(366, 206, 68, 30, slate, 4, `stroke="${line}" stroke-width="2.5"`) +
    rect(372, 168, 56, 40, '#4b7592', 10, `stroke="${line}" stroke-width="2.5"`) +
    dot(350, 188, 25, '#9fb4c2', `stroke="${line}" stroke-width="2.5"`) +
    path('M324 190a26 26 0 0 1 52 0', gold, 9) +
    dot(450, 188, 25, '#9fb4c2', `stroke="${line}" stroke-width="2.5"`) +
    dot(450, 188, 6, line) +
    dot(350, 188, 6, line) +
    chip(400, 132, 'OFF', '#fff', 12) +
    `<polygon points="${pts([
      [252, 224],
      [262, 218],
      [272, 224],
      [272, 234],
      [262, 240],
      [252, 234],
    ])}" fill="${steel}" stroke="${line}" stroke-width="2" transform="rotate(18 262 229)"/>` +
    path('M434 222C520 250 300 292 190 330S70 362 30 350', line, 7) +
    path('M434 222C520 250 300 292 190 330S70 362 30 350', '#e0523f', 3.5) +
    rect(520, 232, 38, 48, '#e8f1f6', 5, `stroke="${line}" stroke-width="2.5"`) +
    path('M532 250v10M546 250v10', line, 3) +
    `<ellipse cx="530" cy="340" rx="46" ry="11" fill="${blue}" opacity=".75"/>` +
    rect(beam - 3, 70, 6, 320, teal, 3, 'opacity=".4"') +
    dot(beam, 70, 12, 'none', `stroke="${teal}" stroke-width="3"`) +
    hazards
      .map(([x, y, name], k) => {
        const found = seg(beam, x - 4, x + 26);
        return (
          chip(92 + k * 152, 34, `${k + 1} ${name}`, found > 0 ? red : ice, 12) +
          show(
            found,
            dot(x, y, 16 + 22 * (1 - found), 'none', `stroke="${red}" stroke-width="3" opacity="${n(1 - found * 0.6)}"`) +
              path(`M${x} ${y}v-30`, red, 3) +
              dot(x, y - 40, 13, red, `stroke="#fff" stroke-width="2"`) +
              text(x, y - 35, k + 1, '#fff', 14, 'middle', 800),
          )
        );
      })
      .join('') +
    show(seg(p, 0.86, 0.92), chip(320, 394, t('Four entries. Report to the teacher.', 'සටහන් හතරයි. ගුරුවරයාට වාර්තා කරන්න.'), teal, 14))
  );
}
function blockViews(t, p) {
  // 60 × 40 × 30 mm block; a 20 mm wide step is cut 10 mm deep on the right.
  const s = 3,
    X = (mm) => 36 + mm * s,
    Y = (mm) => 300 - mm * s,
    back = ([x, y]) => [x + 62, y - 44],
    front = [
      [X(0), Y(0)],
      [X(60), Y(0)],
      [X(60), Y(20)],
      [X(40), Y(20)],
      [X(40), Y(30)],
      [X(0), Y(30)],
    ],
    face = (list, fill) => `<polygon points="${pts(list)}" fill="${fill}" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>`,
    a = seg(p, 0.1, 0.35),
    b = seg(p, 0.4, 0.55),
    c = seg(p, 0.55, 0.8),
    FX = (mm) => 386 + mm * s,
    FY = (mm) => 336 - mm * s,
    PY = (mm) => 206 - mm * s;
  return (
    mat +
    face([front[5], front[4], back(front[4]), back(front[5])], '#f3cf74') +
    face([front[3], front[2], back(front[2]), back(front[3])], '#f3cf74') +
    face([front[4], front[3], back(front[3]), back(front[4])], '#7fa2b8') +
    face([front[1], front[2], back(front[2]), back(front[1])], '#7fa2b8') +
    face(front, '#63d8c0') +
    text(X(20), Y(12), t('Front', 'ඉදිරිය'), line, 14) +
    arrow(X(30) + 30, Y(30) - 104, 40, gold, 3, 6) +
    text(X(30) + 30, Y(30) - 110, t('Plan', 'සැලැස්ම'), gold, 13) +
    // orthographic views, lined up one above the other
    sketch(`M${FX(0)} ${FY(0)}H${FX(60)}V${FY(20)}H${FX(40)}V${FY(30)}H${FX(0)}Z`, a, teal, 3.5) +
    [0, 40, 60].map((mm) => (b > 0 ? path(`M${FX(mm)} ${FY(mm === 60 ? 20 : 30)}V${n(mix(FY(30), PY(0), b))}`, ice, 1.2, 'none', 'stroke-dasharray="4 5" opacity=".6"') : '')).join('') +
    sketch(`M${FX(0)} ${PY(0)}H${FX(60)}V${PY(40)}H${FX(0)}Z`, c, gold, 3.5) +
    sketch(`M${FX(40)} ${PY(0)}V${PY(40)}`, seg(c, 0.6, 1), gold, 3.5) +
    show(
      seg(a, 0.9, 1),
      chip(FX(30), FY(0) + 22, t('Front view', 'ඉදිරි පෙනුම'), teal, 13) +
        path(`M${FX(60) + 12} ${FY(20)}V${FY(30)}m-4 0h8m-8 ${10 * s}h8`, '#fff', 1.6) +
        text(FX(60) + 20, FY(25) + 4, '10', '#fff', 12, 'start') +
        text(FX(50), FY(20) + 16, '20', '#fff', 12),
    ) +
    show(seg(c, 0.9, 1), chip(FX(30), PY(40) - 18, t('Plan', 'සැලැස්ම'), gold, 13) + text(FX(60) + 20, PY(20) + 4, '40', '#fff', 12, 'start')) +
    show(seg(p, 0.85, 0.92), chip(176, 366, '60 × 30 − 20 × 10 = 1600 mm²', teal, 14))
  );
}
function vernier(t, p) {
  // Magnified: 40 px per millimetre, vernier divisions 0.98 mm apart (0.02 mm resolution).
  const r = mix(9.4, 10.1, ease(seg(p, 0.05, 0.4))),
    X = (mm) => 60 + (mm - 9) * 40,
    zero = X(r),
    main = seg(p, 0.44, 0.5),
    scan = 5 * ease(seg(p, 0.52, 0.74)),
    hit = seg(p, 0.74, 0.8),
    jaw = 120 + r * 9;
  return (
    mat +
    // the caliper closing on the part
    rect(60, 44, 520, 20, 'url(#st-steel)', 3, `stroke="${line}" stroke-width="2"`) +
    path('M110 64V112h10V64', line, 2.5, steel) +
    path(`M${n(jaw)} 64V112h-10V64`, line, 2.5, '#6f8aa2') +
    rect(jaw - 10, 38, 96, 32, '#6f8aa2', 4, `stroke="${line}" stroke-width="2"`) +
    rect(120, 76, 10.1 * 9 - 10, 30, gold, 4, `stroke="${line}" stroke-width="2"`) +
    // main scale
    rect(40, 150, 560, 60, 'url(#st-steel)', 4, `stroke="${line}" stroke-width="2.5"`) +
    repeat(14, (k) => path(`M${X(9 + k)} 210v${(9 + k) % 5 ? -18 : -28}`, line, 2) + text(X(9 + k), 174, 9 + k, line, 14)) +
    repeat(13, (k) => path(`M${X(9.5 + k)} 210v-10`, line, 1.2)) +
    // sliding vernier scale
    rect(zero - 24, 210, 448, 54, '#e9c98a', 4, `stroke="${line}" stroke-width="2.5"`) +
    repeat(11, (k) => path(`M${n(zero + k * 39.2)} 210v${k % 5 ? 16 : 26}`, line, 2) + text(zero + k * 39.2, 254, k, line, 12)) +
    show(main, path(`M${X(10)} 210v-28`, gold, 5) + chip(X(10), 132, '10 mm', gold, 14)) +
    (scan > 0 && hit < 1 ? `<path transform="translate(${n(zero + scan * 39.2)} 268)" d="M0 0l-8 14h16Z" fill="${teal}"/>` : '') +
    show(hit, path(`M${n(zero + 196)} 176V244`, teal, 5) + chip(zero + 196, 290, '5 × 0.02 = 0.10', teal, 14)) +
    show(seg(p, 0.82, 0.9), chip(320, 344, '10 + 0.10 = 10.10 mm', '#fff', 17)) +
    text(320, 394, t('Magnified scale', 'විශාලිත පරිමාණය'), ice, 12)
  );
}
function micrometer(t, p) {
  const r = 2.73 * ease(seg(p, 0.05, 0.6)),
    edge = 170 + 60 * r,
    value = (r % 0.5) / 0.01,
    face = 86 + r * 14,
    first = Math.floor(value) - 4;
  return (
    mat +
    path('M74 215v96h150v-70', line, 24) +
    path('M74 215v96h150v-70', slate, 18) +
    rect(62, 203, 24, 24, steel, 3, `stroke="${line}" stroke-width="2"`) +
    rect(86, 196, r * 14, 38, gold, 2, `stroke="${line}" stroke-width="2"`) +
    rect(face, 207, 170 - face, 16, steel, 2, `stroke="${line}" stroke-width="2"`) +
    // sleeve: whole millimetres above the datum line, halves below
    rect(170, 190, 340, 50, '#dbe7ee', 4, `stroke="${line}" stroke-width="2.5"`) +
    path('M170 215H510', line, 2) +
    repeat(6, (k) => path(`M${170 + k * 60} 215v-16`, line, 2) + text(170 + k * 60 + 9, 204, k, line, 12)) +
    repeat(5, (k) => path(`M${200 + k * 60} 215v12`, line, 1.6)) +
    // thimble: one turn is 0.5 mm, split into 50 divisions
    `<polygon points="${pts([
      [edge, 172],
      [edge + 20, 160],
      [570, 160],
      [570, 270],
      [edge + 20, 270],
      [edge, 258],
    ])}" fill="#6f8aa2" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>` +
    repeat(10, (j) => {
      const k = first + j,
        y = 215 - (k - value) * 9,
        five = ((k % 5) + 5) % 5 === 0;
      return Math.abs(y - 215) > 40 ? '' : path(`M${n(edge + 3)} ${n(y)}h${five ? 22 : 13}`, line, 1.8) + (five ? text(edge + 40, y + 4, ((k % 50) + 50) % 50, line, 12) : '');
    }) +
    repeat(9, (k) => path(`M${n(edge + 70 + k * 22)} 164v102`, line, 1.2, 'none', 'opacity=".35"')) +
    show(seg(p, 0.62, 0.7), chip(edge - 44, 150, t('Sleeve', 'කඳ') + ' 2.5', gold, 14)) +
    show(seg(p, 0.7, 0.78), path(`M${n(edge + 3)} 215h24`, teal, 4) + chip(edge + 92, 306, t('Thimble', 'වට පරිමාණය') + ' 23 × 0.01', teal, 14)) +
    show(seg(p, 0.8, 0.88), chip(320, 366, '2.5 + 0.23 = 2.73 mm', '#fff', 17))
  );
}

/* ---------- Speed and production costs ---------- */
function gear(cx, cy, r, teeth, angle, fill) {
  const w = (2 * Math.PI) / teeth,
    at = (a, radius) => [cx + radius * Math.cos(a), cy + radius * Math.sin(a)],
    outline = Array.from({ length: teeth }, (_, k) => [at(k * w - 0.3 * w, r - 7), at(k * w - 0.17 * w, r + 7), at(k * w + 0.17 * w, r + 7), at(k * w + 0.3 * w, r - 7)]).flat();
  return turn(
    angle,
    cx,
    cy,
    `<polygon points="${pts(outline)}" fill="${fill}" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>` +
      dot(cx, cy, r * 0.62, 'none', `stroke="${line}" stroke-width="2" opacity=".35"`) +
      dot(cx, cy, Math.min(16, r * 0.3), '#dbe7ee', `stroke="${line}" stroke-width="2.5"`) +
      dot(cx + r * 0.7, cy, 7, gold, `stroke="${line}" stroke-width="2"`),
  );
}
function gears(t, p) {
  const turns = 6 * seg(p, 0.04, 0.96),
    reading = (y, label, value) => text(560, y, label, ice, 12) + text(560, y + 26, value, '#fff', 20, 'middle', 750);
  return (
    mat +
    gear(320, 230, 150, 36, -turns * 120 + 5, '#4b7592') +
    gear(120, 230, 50, 12, turns * 360, teal) +
    dot(170, 230, 9, 'none', `stroke="${gold}" stroke-width="3"`) +
    text(120, 318, '12', teal, 17) +
    text(320, 404, '36', ice, 17) +
    rect(492, 46, 136, 300, panel, 14, `fill-opacity=".7" stroke="${ice}" stroke-opacity=".22"`) +
    reading(78, t('Driver', 'ධාවකය'), turns.toFixed(1)) +
    reading(150, t('Driven', 'අනෙක් රෝදය'), (turns / 3).toFixed(1)) +
    reading(222, t('Teeth passed', 'ගිය දැති'), Math.round(turns * 12)) +
    show(seg(p, 0.92, 0.97), chip(560, 312, '6 × 12 ÷ 36 = 2', teal, 14))
  );
}
function trays(t, p) {
  // Lesson example: Rs 1000 setup, Rs 200 contribution from each sale.
  const sales = 10 * seg(p, 0.05, 0.9),
    sold = Math.floor(sales + 1e-9),
    X = (count) => 90 + count * 44,
    Y = (rs) => 340 - rs * 0.11,
    balance = sold * 200 - 1000;
  return (
    mat +
    repeat(sold, (k) => `<path transform="translate(${96 + k * 34} 54)" d="M0 0h26l-4 12h-18Z" fill="${k < 5 ? gold : teal}" stroke="${line}" stroke-width="2" stroke-linejoin="round"/>`) +
    chip(540, 60, `${balance < 0 ? '−' : '+'} Rs ${Math.abs(balance)}`, balance < 0 ? red : teal, 16) +
    text(604, 30, `${sold} × 200 = Rs ${sold * 200}`, ice, 14, 'end') +
    [0, 1000, 2000].map((rs) => path(`M${X(0)} ${Y(rs)}H${X(10)}`, ice, 1, 'none', 'opacity=".2"') + text(X(0) - 8, Y(rs) + 4, rs, ice, 12, 'end')).join('') +
    text(X(0) - 8, Y(2000) - 16, 'Rs', ice, 12, 'end') +
    repeat(11, (k) => path(`M${X(k)} ${Y(0)}v5`, ice, 1.2) + text(X(k), Y(0) + 20, k, ice, 12)) +
    text(X(10), Y(0) + 40, t('Sales', 'විකුණුම්'), ice, 12, 'end') +
    // shortfall before break-even, surplus after it
    `<polygon points="${pts([
      [X(0), Y(1000)],
      [X(0), Y(0)],
      [X(Math.min(sales, 5)), Y(Math.min(sales, 5) * 200)],
      [X(Math.min(sales, 5)), Y(1000)],
    ])}" fill="${red}" opacity=".22"/>` +
    (sales > 5
      ? `<polygon points="${pts([
          [X(5), Y(1000)],
          [X(sales), Y(sales * 200)],
          [X(sales), Y(1000)],
        ])}" fill="${teal}" opacity=".3"/>`
      : '') +
    path(`M${X(0)} ${Y(1000)}H${X(10)}`, red, 2.4, 'none', 'stroke-dasharray="8 6"') +
    text(X(10), Y(1000) + 18, t('Setup', 'ආරම්භක වැය') + ' Rs 1000', red, 13, 'end') +
    path(`M${X(0)} ${Y(0)}L${n(X(sales))} ${n(Y(sales * 200))}`, gold, 4) +
    repeat(sold + 1, (k) => dot(X(k), Y(k * 200), 5, k < 5 ? gold : teal, `stroke="${line}" stroke-width="2"`)) +
    (sales >= 5 ? path(`M${X(5)} ${Y(0)}V${Y(1000)}`, '#fff', 2, 'none', 'stroke-dasharray="5 5"') + chip(X(5), Y(1000) - 22, t('Break-even', 'සමච්ඡේදනය') + ' · 5', '#fff', 13) : '')
  );
}

const scenes = {
  fabrication: [mark, fit, tip],
  assembly: [rack, pulley, dustpan],
  inspection: [audit, blockViews, vernier, micrometer],
  production: [gears, trays],
};
export const workshop = (kind, i, t, p = 0.68) => defs + scenes[kind][i](t, Math.min(1, Math.max(0, p)));
