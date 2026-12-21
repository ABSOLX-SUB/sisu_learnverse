// Land surveying theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Heights, widths and levels come from the same model as the workshop jobs.
import { treeHeight, opposite, mmOnPlan, observations, book } from './survey-state.js';
import { ice, teal, gold, panel, seg, ease, mix, n, repeat, trail, pts, path, text, chip, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  coral = '#ff7a6b',
  leaf = '#3fae6a',
  tau = 2 * Math.PI;
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
const polar = (x, y, r, degrees) => [x + r * Math.cos((degrees * Math.PI) / 180), y + r * Math.sin((degrees * Math.PI) / 180)];
// A stroke that is drawn on as u goes from 0 to 1.
const draw = (d, color, w, u, extra = '') => (u > 0 ? path(d, color, w, 'none', `pathLength="1" stroke-dasharray="1" stroke-dashoffset="${n(1 - Math.min(1, u))}" ${extra}`) : '');
const plan =
  '<rect width="640" height="414" fill="#10293a"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".07"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".07"/>`);
const outdoors = (ground) =>
  '<rect width="640" height="414" fill="#17405a"/>' +
  `<rect width="640" height="${ground}" fill="#1f5878" opacity=".55"/>` +
  dot(560, 70, 30, '#ffe28a', 'opacity=".85"') +
  rect(0, ground, 640, 414 - ground, '#27583c', 0) +
  path(`M0 ${ground}H640`, '#3f8f5c', 4);
const station = (x, y, name, color = '#fff', dx = 0, dy = -16) => dot(x, y, 7, color, `stroke="${line}" stroke-width="2.5"`) + text(x + dx, y + dy, name, color, 17);
const tree = (x, y, size = 1) =>
  rect(x - 4 * size, y - 30 * size, 8 * size, 30 * size, '#8a5a35', 2, `stroke="${line}" stroke-width="2"`) + dot(x, y - 44 * size, 24 * size, leaf, `stroke="${line}" stroke-width="2.5"`);
const treeTop = (x, y, r = 16) => dot(x, y, r, leaf, `stroke="${line}" stroke-width="2.5"`) + dot(x, y, 3, '#8a5a35');
const card = (x, y, w, h) => rect(x, y, w, h, panel, 14, `stroke="${ice}" stroke-opacity=".25"`);

/* ---------- From sketch to plan ---------- */
function sketch(t, p) {
  // Facing B from A: the house is on the left, the tree on the right.
  const base = seg(p, 0.05, 0.3),
    house = seg(p, 0.32, 0.55),
    green = seg(p, 0.57, 0.76),
    tie = seg(p, 0.78, 0.9),
    ink = '#27475e';
  return (
    plan +
    rect(50, 34, 540, 346, '#f4ecd6', 10, `stroke="${line}" stroke-width="3"`) +
    repeat(10, (k) => path(`M62 ${66 + k * 30}H578`, '#b9a77c', 1, 'none', 'opacity=".45"')) +
    draw('M110 240C200 236 420 246 530 238', ink, 4, base) +
    show(base * 4, station(110, 240, 'A', ink, -4, 30)) +
    show((base - 0.8) * 5, station(530, 238, 'B', ink, 4, 30)) +
    show(base, dot(mix(110, 530, base), mix(240, 238, base), 6, coral)) +
    draw('M214 150l52 -6 4 44 -52 5ZM208 152l32 -30 30 22', ink, 3.5, house, 'stroke-linejoin="round"') +
    show((house - 0.7) * 4, text(240, 110, t('House', 'නිවස'), ink, 15) + text(150, 172, t('left', 'වම'), coral, 14)) +
    draw('M400 318c-22 -4 -24 -32 -2 -38 6 -22 38 -20 42 2 22 6 18 36 -4 38ZM418 320v26', '#2c7a48', 3.5, green, 'stroke-linejoin="round"') +
    show((green - 0.7) * 4, text(470, 300, 'T', ink, 18) + text(486, 346, t('right', 'දකුණ'), coral, 14)) +
    draw('M110 240L414 316', coral, 2.5, tie, 'stroke-dasharray=".03 .03"') +
    (tie > 0 ? path('M110 240L414 316', coral, 2, 'none', `stroke-dasharray="7 7" opacity="${n(tie)}"`) : '') +
    show((tie - 0.5) * 3, text(250, 300, t('check line', 'පරීක්ෂා රේඛාව'), coral, 13)) +
    show(seg(p, 0.9, 0.96), text(320, 66, t('Sketch · not to scale', 'දළ සටහන · පරිමාණයට නොවේ'), ink, 16) + path('M556 110v-44m-8 12l8 -12 8 12', ink, 3) + text(556, 128, 'N', ink, 14)) +
    path('M300 228l22 10 -22 10', coral, 3, 'none', `opacity="${n(base)}"`)
  );
}
function offset(t, p, settle) {
  // 30 px per metre. T is 12 m along AB and 3 m to the right.
  const foot = settle ? 12 + 3 * Math.cos(tau * 1.5 * seg(p, 0, 0.7)) * (1 - ease(seg(p, 0.4, 0.7))) : mix(7, 12, ease(seg(p, 0.12, 0.8))),
    tape = Math.hypot(12 - foot, 3),
    square = Math.abs(foot - 12) < 0.06,
    X = (m) => 50 + m * 30,
    fx = X(foot),
    color = square ? teal : coral,
    done = settle ? seg(p, 0.74, 0.82) : 0;
  return (
    plan +
    path(`M${X(0)} 250H${X(18)}`, line, 9) +
    path(`M${X(0)} 250H${X(18)}`, steel, 4) +
    repeat(19, (k) => path(`M${X(k)} 244v12`, steel, k % 6 ? 1.5 : 3)) +
    [0, 6, 12, 18].map((m) => text(X(m), 232, m, ice, 11)).join('') +
    station(X(0), 250, 'A', '#fff', -18, 6) +
    station(X(18), 250, 'B', '#fff', 20, 6) +
    rect(190, 100, 76, 56, '#6f8aa2', 4, `stroke="${line}" stroke-width="3"`) +
    text(228, 134, t('House', 'නිවස'), '#fff', 13) +
    path(`M${n(fx)} 250L${X(12)} 340`, line, 8) +
    path(`M${n(fx)} 250L${X(12)} 340`, color, 4) +
    treeTop(X(12), 340) +
    text(X(12) + 28, 346, 'T', '#fff', 18) +
    (square ? path(`M${n(fx)} 264h14v-14`, teal, 2.5) : '') +
    dot(fx, 250, 8, gold, `stroke="${line}" stroke-width="2.5"`) +
    chip(fx, 276 - 62, foot.toFixed(1) + ' m', gold, 13) +
    chip((fx + X(12)) / 2 - 44, 300, tape.toFixed(2) + ' m', color, 15) +
    card(430, 40, 190, 150) +
    text(525, 68, t('Tape to T', 'T වෙත ටේප් දුර'), ice, 13) +
    text(525, 110, tape.toFixed(2) + ' m', color, 30, 'middle', 800) +
    path(trail(Array.from({ length: 31 }, (_, k) => [450 + k * 5, 176 - 9 * (Math.hypot(12 - (6 + k * 0.4), 3) - 3)])), ice, 2, 'none', 'opacity=".5"') +
    dot(450 + ((foot - 6) / 0.4) * 5, 176 - 9 * (tape - 3), 5, color) +
    text(525, 150, square ? t('Shortest: perpendicular', 'කෙටිම දුර: ලම්බයයි') : t('Longer: oblique', 'දිගයි: ඇලයි'), color, 12) +
    show(done, chip(190, 380, `1 ∶ 200   12 m → ${mmOnPlan(12, 200)} mm`, gold, 13) + chip(450, 380, `3 m → ${mmOnPlan(3, 200)} mm`, teal, 13))
  );
}
function triangles(t, p) {
  // 13 px per metre. AB = 25 m, AC = 20 m, BC = 15 m.
  const A = [140, 262],
    B = [465, 262],
    C = [348, 106],
    D = [348, 340],
    arc = (c, r, from, to, u) => trail(Array.from({ length: 21 }, (_, k) => polar(c[0], c[1], r, mix(from, mix(from, to, u), k / 20)))),
    a = seg(p, 0.2, 0.4),
    b = seg(p, 0.4, 0.6),
    abc = seg(p, 0.6, 0.7),
    abd = seg(p, 0.72, 0.82),
    check = seg(p, 0.85, 0.93);
  return (
    plan +
    draw(`M${A}H${B[0]}`, steel, 5, seg(p, 0.04, 0.2)) +
    station(A[0], A[1], 'A', '#fff', -18, 6) +
    show(seg(p, 0.15, 0.2), station(B[0], B[1], 'B', '#fff', 20, 6) + text(250, 286, '25 m', ice, 14)) +
    (a > 0 ? path(arc(A, 260, -14, -58, a), gold, 2.5, 'none', 'stroke-dasharray="7 6"') + path(trail([A, polar(A[0], A[1], 260, mix(-14, -58, a))]), gold, 1.5, 'none', 'opacity=".5"') : '') +
    (b > 0 ? path(arc(B, 195, -104, -150, b), teal, 2.5, 'none', 'stroke-dasharray="7 6"') + path(trail([B, polar(B[0], B[1], 195, mix(-104, -150, b))]), teal, 1.5, 'none', 'opacity=".5"') : '') +
    show(a - 0.3, text(222, 168, '20 m', gold, 14)) +
    show(b - 0.3, text(436, 176, '15 m', teal, 14)) +
    show(abc, `<polygon points="${pts([A, B, C])}" fill="${teal}" fill-opacity=".14" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` + station(C[0], C[1], 'C', '#fff', 18, 0)) +
    show(abd, `<polygon points="${pts([A, B, D])}" fill="${gold}" fill-opacity=".12" stroke="#fff" stroke-width="3" stroke-linejoin="round"/>` + station(D[0], D[1], 'D', '#fff', 18, 10)) +
    show(check, path(`M${C}L${D}`, coral, 3, 'none', 'stroke-dasharray="8 6"') + chip(404, 226, 'CD = 18 m', coral, 14)) +
    card(30, 316, 250, 76) +
    text(155, 344, `1 ∶ 500   25 m → ${mmOnPlan(25, 500)} mm`, '#fff', 14) +
    text(155, 372, check > 0 ? t('The extra line checks the plot', 'අමතර රේඛාවෙන් සැලැස්ම පරීක්ෂා වේ') : t('Three sides fix a triangle', 'පාද තුනකින් ත්‍රිකෝණයක් නියත වේ'), check > 0 ? coral : ice, 12)
  );
}

/* ---------- Measure beyond your reach ---------- */
function treetop(t, p, closer) {
  // 30 px per metre; the eye is 1.50 m above level ground.
  const ground = 350,
    distance = closer ? mix(10, 7, ease(seg(p, 0.12, 0.7))) : 10,
    angle = closer ? (Math.atan(7 / distance) * 180) / Math.PI : 35 * ease(seg(p, 0.1, 0.65)),
    x = 470 - distance * 30,
    eye = ground - 45,
    rise = opposite(distance, angle),
    hit = eye - rise * 30,
    top = ground - treeHeight(10, 35) * 30;
  return (
    outdoors(ground) +
    rect(462, top + 70, 16, ground - top - 70, '#8a5a35', 3, `stroke="${line}" stroke-width="2.5"`) +
    `<polygon points="${pts([[470, top], [410, top + 130], [530, top + 130]])}" fill="${leaf}" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>` +
    `<polygon points="${pts([[470, top + 60], [398, top + 200], [542, top + 200]])}" fill="#35995c" stroke="${line}" stroke-width="3" stroke-linejoin="round"/>` +
    // observer
    path(`M${n(x)} ${ground}v-32`, line, 9) +
    path(`M${n(x)} ${ground}v-32`, '#f2a55c', 5) +
    dot(x, eye, 9, '#f6d2a8', `stroke="${line}" stroke-width="2.5"`) +
    path(`M${n(x)} ${eye}H470`, ice, 1.6, 'none', 'stroke-dasharray="6 6"') +
    path(`M470 ${eye}V${n(hit)}`, teal, 3) +
    path(`M${n(x)} ${eye}L470 ${n(hit)}`, coral, 3) +
    path(trail(Array.from({ length: 13 }, (_, k) => polar(x, eye, 54, (-angle * k) / 12))), gold, 3) +
    text(x + 78, eye - 8, Math.round(angle) + '°', gold, 15) +
    path(`M${n(x)} ${ground + 18}H470M${n(x)} ${ground + 11}v14M470 ${ground + 11}v14`, '#fff', 2) +
    text((x + 470) / 2, ground + 40, `d = ${distance.toFixed(1)} m`, '#fff', 14) +
    path(`M${n(x) - 22} ${ground}V${eye}`, ice, 2) +
    text(x - 30, ground - 18, '1.50', ice, 12, 'end') +
    text(492, (eye + hit) / 2, rise.toFixed(2), teal, 13, 'start') +
    card(30, 30, 300, 110) +
    text(180, 58, 'H = d × tan θ + 1.50', ice, 14) +
    text(180, 90, `${distance.toFixed(1)} × tan ${Math.round(angle)}° + 1.50`, '#fff', 16) +
    text(180, 122, `= ${(1.5 + rise).toFixed(2)} m`, Math.abs(1.5 + rise - 8.5) < 0.06 ? teal : gold, 20, 'middle', 800) +
    (closer ? chip(180, 164, t('Same tree, same height', 'එකම ගස, එකම උස'), teal, 13) : '')
  );
}
function river(t, p) {
  // Plan view. AC = 12 m along the bank; the angle at C gives the width AB.
  const angle = 40 * ease(seg(p, 0.12, 0.7)),
    width = opposite(12, 40),
    scale = 14,
    A = [190, 262],
    B = [190, 262 - width * scale],
    C = [190 + 12 * scale, 262],
    reach = angle < 1 ? 168 : Math.min(260, (width * scale) / Math.sin((angle * Math.PI) / 180)),
    end = polar(C[0], C[1], reach, 180 + angle),
    found = angle > 39.9;
  return (
    plan +
    rect(0, 0, 640, B[1], '#27583c', 0) +
    rect(0, A[1], 640, 414 - A[1], '#27583c', 0) +
    rect(0, B[1], 640, A[1] - B[1], '#2a7fb8', 0) +
    repeat(7, (k) => path(`M${((k * 110 + p * 260) % 760) - 60} ${B[1] + 24 + (k % 3) * 36}q14 -8 28 0t28 0`, '#bfe6ff', 2, 'none', 'opacity=".5"')) +
    text(560, (A[1] + B[1]) / 2 + 5, t('River', 'ගඟ'), '#dff3ff', 15) +
    path(`M${A}L${B}`, '#fff', 2.5, 'none', 'stroke-dasharray="7 6"') +
    path(`M${A}L${C}`, line, 8) +
    path(`M${A}L${C}`, gold, 4) +
    path(`M${A[0] + 14} ${A[1]}v-14h-14`, '#fff', 2.5) +
    path(`M${C}L${n(end[0])} ${n(end[1])}`, coral, 3) +
    path(trail(Array.from({ length: 13 }, (_, k) => polar(C[0], C[1], 46, 180 + (angle * k) / 12))), gold, 3) +
    text(C[0] - 66, C[1] - 12, Math.round(angle) + '°', gold, 15) +
    station(A[0], A[1], 'A', '#fff', -18, 22) +
    station(B[0], B[1], 'B', found ? teal : '#fff', -18, -6) +
    station(C[0], C[1], 'C', '#fff', 16, 22) +
    text((A[0] + C[0]) / 2, A[1] + 28, 'AC = 12 m', gold, 14) +
    show(seg(p, 0.72, 0.8), text(A[0] - 14, (A[1] + B[1]) / 2 + 5, width.toFixed(2) + ' m', '#fff', 15, 'end')) +
    card(396, 276, 224, 110) +
    text(508, 304, 'AB = AC × tan θ', ice, 14) +
    text(508, 334, `12 × tan ${Math.round(angle)}°`, '#fff', 16) +
    text(508, 366, `= ${opposite(12, angle).toFixed(2)} m`, found ? teal : gold, 20, 'middle', 800)
  );
}

/* ---------- Read a level book ---------- */
const staff = (x, foot, height) =>
  rect(x - 7, foot - height, 14, height, '#f4ecd6', 2, `stroke="${line}" stroke-width="2.5"`) +
  repeat(Math.floor(height / 10), (k) => (k % 2 ? rect(x - 7, foot - (k + 1) * 10, 7, 10, '#c0392b', 0) : rect(x, foot - (k + 1) * 10, 7, 10, line, 0)));
const level = (x, foot, sight) =>
  path(`M${x} ${sight + 10}L${x - 26} ${foot}M${x} ${sight + 10}L${x + 26} ${foot}M${x} ${sight + 10}V${foot - 8}`, line, 7) +
  path(`M${x} ${sight + 10}L${x - 26} ${foot}M${x} ${sight + 10}L${x + 26} ${foot}M${x} ${sight + 10}V${foot - 8}`, '#d9a441', 3.5) +
  rect(x - 28, sight - 9, 56, 18, '#e9eef2', 6, `stroke="${line}" stroke-width="2.5"`) +
  dot(x + 22, sight, 5, '#2a7fb8', `stroke="${line}" stroke-width="2"`);
const reading = (x, y, value, color, side = 1) => path(`M${x - 12} ${y}h24`, color, 3.5) + chip(x + side * 52, y, value, color, 13);
function benchmark(t, p) {
  // 80 px per metre. HI = benchmark level + backsight.
  const ground = 330,
    sight = ground - 100,
    reach = seg(p, 0.12, 0.45),
    read = seg(p, 0.45, 0.55),
    sum = seg(p, 0.65, 0.75);
  return (
    outdoors(ground) +
    rect(110, ground - 10, 60, 20, '#9fb3c1', 3, `stroke="${line}" stroke-width="2.5"`) +
    text(140, ground + 34, t('Benchmark', 'මූලික ලක්ෂ්‍යය'), '#fff', 13) +
    text(140, ground + 54, 'RL 100.000 m', gold, 13) +
    staff(140, ground - 10, 240) +
    level(400, ground, sight) +
    path(`M374 ${sight}H${n(mix(374, 140, reach))}`, coral, 2.5, 'none', 'stroke-dasharray="9 6"') +
    path(`M20 ${sight}H620`, coral, 1.2, 'none', `opacity="${n(0.5 * sum)}"`) +
    show(read, reading(140, sight, '1.250', coral, -1) + path(`M196 ${ground - 10}V${sight}M188 ${ground - 10}h16M188 ${sight}h16`, '#fff', 2) + text(210, (ground + sight) / 2, t('Backsight', 'පසු දර්ශනය'), '#fff', 13, 'start')) +
    show(sum, chip(520, sight - 20, 'HI 101.250 m', coral, 14)) +
    card(330, 36, 290, 96) +
    text(475, 64, 'HI = RL + ' + t('backsight', 'පසු දර්ශනය'), ice, 13) +
    text(475, 96, '100.000 + 1.250', '#fff', 17) +
    show(sum, text(475, 122, '= 101.250 m', coral, 17, 'middle', 800))
  );
}
function crosshair(t, p) {
  // Telescope view: 12 px per 10 mm division. The crosshair sits at 1.68 m.
  const cx = 210,
    cy = 206,
    count = Math.min(8, Math.floor(9 * seg(p, 0.1, 0.8))),
    Y = (m) => cy + (1.68 - m) * 1200,
    marks = Array.from({ length: 30 }, (_, k) => 1.53 + k * 0.01);
  return (
    plan +
    `<clipPath id="sv-scope"><circle cx="${cx}" cy="${cy}" r="156"/></clipPath>` +
    dot(cx, cy, 168, '#0b1b28', `stroke="${steel}" stroke-width="6"`) +
    `<g clip-path="url(#sv-scope)">` +
    rect(cx - 156, cy - 156, 312, 312, '#9cc4d8', 0) +
    rect(cx - 156, cy + 60, 312, 100, '#5d9a6b', 0) +
    rect(cx - 46, cy - 170, 92, 340, '#f4ecd6', 0, `stroke="${line}" stroke-width="3"`) +
    marks
      .map((m, k) => {
        const tenth = Math.round(m * 100) % 10 === 0;
        return (
          (k % 2 ? rect(cx - 46, Y(m) - 12, 46, 12, line, 0) : rect(cx, Y(m) - 12, 46, 12, '#c0392b', 0)) +
          (tenth ? path(`M${cx - 46} ${n(Y(m))}h92`, line, 2.5) + text(cx + 76, Y(m) + 6, m.toFixed(1), line, 17) : '')
        );
      })
      .join('') +
    path(`M${cx - 30} ${n(Y(1.6 + count * 0.01))}h60`, gold, 6) +
    '</g>' +
    path(`M${cx - 156} ${cy}h312M${cx} ${cy - 156}v312`, line, 1.6) +
    path(`M${cx - 20} ${cy - 40}h40M${cx - 20} ${cy + 40}h40`, line, 1.6) +
    card(410, 70, 210, 270) +
    text(515, 104, t('Labelled value below', 'පහළ නම් කළ අගය'), ice, 12) +
    text(515, 134, '1.60 m', '#fff', 20, 'middle', 750) +
    text(515, 176, t('10 mm divisions', '10 mm බෙදුම්'), ice, 12) +
    repeat(8, (k) => rect(432 + k * 21, 190, 16, 16, k < count ? gold : slate, 4)) +
    text(515, 240, `1.60 + ${count} × 0.01`, '#fff', 16) +
    text(515, 286, `= ${(1.6 + count * 0.01).toFixed(2)} m`, count === 8 ? teal : gold, 26, 'middle', 800) +
    show(count === 8 ? 1 : 0, text(515, 320, t('On the crosshair', 'හරස් රේඛාව මත') + ' ✓', teal, 13))
  );
}
function profile(t, p) {
  // 100 px per metre vertically. RL = HI − staff reading.
  const hi = 96,
    bm = hi + 125,
    point = hi + 168,
    s1 = seg(p, 0.08, 0.25),
    s2 = seg(p, 0.28, 0.42),
    s3 = seg(p, 0.46, 0.6),
    s4 = seg(p, 0.66, 0.8),
    land = [[0, bm - 6], [80, bm], [140, bm], [300, bm + 20], [500, point], [560, point + 4], [640, point + 14]];
  return (
    '<rect width="640" height="414" fill="#17405a"/>' +
    `<polygon points="${pts([...land, [640, 414], [0, 414]])}" fill="#27583c"/>` +
    path(trail(land), '#3f8f5c', 4) +
    staff(110, bm, 190) +
    staff(500, point, 200) +
    level(300, bm + 20, hi) +
    draw(`M20 ${hi}H620`, coral, 2.5, s1, 'stroke-dasharray=".02 .012"') +
    show(s1, chip(560, hi - 20, 'HI 101.250', coral, 13)) +
    show(s2, reading(110, hi, '1.250', '#fff', -1)) +
    show(s3, reading(500, hi, '1.680', '#fff', -1)) +
    show(s2, text(110, bm + 30, 'BM', '#fff', 14) + text(110, bm + 50, '100.000', gold, 14)) +
    show(s3, text(500, point + 30, 'P', '#fff', 14) + text(500, point + 50, '99.570', gold, 14)) +
    show(s4, path(`M110 ${bm}L500 ${point}`, gold, 4, 'none', 'stroke-dasharray="10 7"') + path(`M540 ${bm}V${point}M532 ${bm}h16M532 ${point}h16`, '#fff', 2) + text(556, (bm + point) / 2 + 5, '0.430 m', '#fff', 13, 'start')) +
    card(150, 330, 340, 64) +
    text(320, 356, s3 > 0 ? '101.250 − 1.680 = 99.570 m' : 'RL = HI − ' + t('staff reading', 'යෂ්ටි පාඨාංකය'), '#fff', 15) +
    text(320, 380, s4 > 0 ? t('The line falls from the benchmark to P', 'මූලික ලක්ෂ්‍යයේ සිට P දක්වා බැස්මකි') : t('A larger reading means lower ground', 'පාඨාංකය වැඩි නම් බිම පහළයි'), s4 > 0 ? gold : ice, 12)
  );
}
function changePoint(t, p) {
  // 100 px per metre: RL 50.000 sits at y = 196. Readings are in millimetres in the model.
  const Y = (mm) => 196 - (mm - 50000) / 10,
    m = (mm) => (mm / 1000).toFixed(3),
    o = observations,
    step = Math.min(6, Math.floor(7 * seg(p, 0.03, 0.97))),
    spots = { bm: [70, o.benchmark], p: [230, book.p], cp: [340, book.cp], end: [550, book.end] },
    land = [[0, Y(50020)], [70, Y(o.benchmark)], [150, Y(49900)], [230, Y(book.p)], [340, Y(book.cp)], [440, Y(49300)], [550, Y(book.end)], [640, Y(49150)]],
    sight = (from, to, hi, value, label, color) => path(`M${from} ${n(Y(hi))}H${to}`, color, 2.5, 'none', 'stroke-dasharray="8 6"') + chip(to + (to < from ? -6 : 6), Y(hi) - 18, `${label} ${m(value)}`, color, 12),
    notes = [
      `BS ${m(o.back)}   →   HI = ${m(o.benchmark)} + ${m(o.back)} = ${m(book.hi)}`,
      `IS ${m(o.intermediate)}   →   RL P = ${m(book.hi)} − ${m(o.intermediate)} = ${m(book.p)}`,
      `FS ${m(o.fore)}   →   RL CP = ${m(book.hi)} − ${m(o.fore)} = ${m(book.cp)}`,
      t('Move the level. The staff stays on CP.', 'උපකරණය ගෙන යන්න. යෂ්ටිය CP මතම තබන්න.'),
      `BS ${m(o.newBack)}   →   HI = ${m(book.cp)} + ${m(o.newBack)} = ${m(book.second)}`,
      `FS ${m(o.last)}   →   RL = ${m(book.second)} − ${m(o.last)} = ${m(book.end)}`,
      `ΣBS − ΣFS = ${m(o.back + o.newBack)} − ${m(o.fore + o.last)} = ${(book.change / 1000).toFixed(3)}`,
    ],
    first = step < 3,
    x = step === 3 ? mix(150, 440, ease(seg(p, 0.03 + (0.94 * 3) / 7, 0.03 + (0.94 * 4) / 7))) : first ? 150 : 440,
    hi = first ? book.hi : book.second,
    k = Math.max(1, land.findIndex(([lx]) => lx >= x)),
    foot = mix(land[k - 1][1], land[k][1], (x - land[k - 1][0]) / (land[k][0] - land[k - 1][0]));
  return (
    '<rect width="640" height="414" fill="#17405a"/>' +
    `<polygon points="${pts([...land, [640, 414], [0, 414]])}" fill="#27583c"/>` +
    path(trail(land), '#3f8f5c', 4) +
    Object.entries(spots)
      .map(([key, [sx, rl]]) => {
        const known = key === 'bm' || (key === 'p' && step >= 1) || (key === 'cp' && step >= 2) || (key === 'end' && step >= 5);
        return (
          (key === 'bm' || (key === 'cp' && step >= 2 && step <= 4) || (key === 'p' && step === 1) || (key === 'end' && step >= 5) ? staff(sx, Y(rl), key === 'end' ? 130 : key === 'bm' ? 150 : 200) : '') +
          dot(sx, Y(rl), 5, key === 'cp' ? gold : '#fff', `stroke="${line}" stroke-width="2"`) +
          text(sx, Y(rl) + 26, { bm: 'BM', p: 'P', cp: 'CP', end: 'E' }[key], key === 'cp' ? gold : '#fff', 13) +
          (known ? text(sx, Y(rl) + 44, m(rl), gold, 12) : '')
        );
      })
      .join('') +
    level(x, foot, step === 3 ? Y(mix(book.hi, book.second, seg(p, 0.03 + (0.94 * 3) / 7, 0.03 + (0.94 * 4) / 7))) : Y(hi)) +
    (step === 0 ? sight(150, 70, book.hi, o.back, 'BS', coral) : '') +
    (step === 1 ? sight(150, 230, book.hi, o.intermediate, 'IS', '#fff') : '') +
    (step === 2 ? sight(150, 340, book.hi, o.fore, 'FS', teal) : '') +
    (step === 4 ? sight(440, 340, book.second, o.newBack, 'BS', coral) : '') +
    (step === 5 ? sight(440, 550, book.second, o.last, 'FS', teal) : '') +
    (step !== 3 && step !== 6 ? path(`M20 ${n(Y(hi))}H620`, coral, 1, 'none', 'opacity=".4"') + text(626, Y(hi) - 6, `HI ${step === 0 ? '?' : m(hi)}`, coral, 12, 'end') : '') +
    card(60, 340, 520, 58) +
    text(320, 364, notes[step], '#fff', 14) +
    text(
      320,
      386,
      step === 6
        ? `${m(book.end)} − ${m(o.benchmark)} = ${(book.change / 1000).toFixed(3)}  ✓`
        : step === 3 || step === 4
          ? t('CP joins the two setups', 'CP මගින් සැකසුම් දෙක සම්බන්ධ වේ')
          : `${t('Setup', 'සැකසුම')} ${first ? 1 : 2}`,
      step === 6 ? teal : gold,
      12,
    )
  );
}

/* ---------- One station, many rays ---------- */
function radiation(i, t, p) {
  // 8 px per metre. OA is the zero direction; angles are clockwise from it.
  const O = [230, 214],
    dir = (clockwise) => clockwise - 90,
    scope = i === 0 ? mix(-70, 0, ease(seg(p, 0.08, 0.4))) : i === 1 ? 60 * ease(seg(p, 0.1, 0.55)) : mix(60, 360, ease(seg(p, 0.08, 0.75))),
    ring = i === 0 ? mix(38, 0, ease(seg(p, 0.5, 0.8))) : 0,
    A = polar(O[0], O[1], 150, dir(0)),
    B = polar(O[0], O[1], 128, dir(60)),
    place = i === 1 ? seg(p, 0.6, 0.85) : i === 2 ? 1 : 0,
    closed = i === 2 && scope > 359.5,
    zeroed = i > 0 || ring < 0.5,
    shown = i === 0 ? (zeroed ? '0°00′' : `${Math.round(360 - ring) % 360}°`) : closed ? '0°02′' : `${Math.round(scope) % 360}°00′`,
    ghost = (clockwise, r, name) => path(trail([O, polar(O[0], O[1], r, dir(clockwise))]), ice, 1.6, 'none', 'stroke-dasharray="6 7" opacity=".6"') + station(...polar(O[0], O[1], r, dir(clockwise)), name, ice, 16, 6);
  return (
    plan +
    path(trail([O, A]), gold, 2.5, 'none', 'stroke-dasharray="9 6"') +
    station(A[0], A[1], 'A', gold, 18, 4) +
    (i > 0 ? ghost(150, 136, 'C') + ghost(250, 120, 'D') : '') +
    (place > 0 ? path(trail([O, polar(O[0], O[1], 128 * place, dir(60))]), teal, 3.5) : '') +
    (place >= 1 ? station(B[0], B[1], 'B', teal, 18, 4) : place > 0 ? dot(...polar(O[0], O[1], 128 * place, dir(60)), 6, teal) : '') +
    // horizontal circle
    turn(
      ring,
      O[0],
      O[1],
      dot(O[0], O[1], 72, '#16303f', `stroke="${steel}" stroke-width="3"`) +
        repeat(36, (k) => {
          const [x1, y1] = polar(O[0], O[1], 72, dir(k * 10)),
            [x2, y2] = polar(O[0], O[1], k % 9 ? 64 : 56, dir(k * 10));
          return path(`M${n(x1)} ${n(y1)}L${n(x2)} ${n(y2)}`, k ? steel : gold, k ? 1.5 : 4);
        }) +
        [0, 90, 180, 270].map((a) => text(...polar(O[0], O[1], 44, dir(a)).map((v, k) => v + (k ? 4 : 0)), a, a ? ice : gold, 11)).join(''),
    ) +
    (i > 0 && scope > 1 ? path(trail(Array.from({ length: 37 }, (_, k) => polar(O[0], O[1], 92, dir((Math.min(scope, 359.9) * k) / 36)))), coral, 3) : '') +
    turn(scope, O[0], O[1], path(`M${O[0]} ${O[1] + 14}V${O[1] - 112}`, line, 9) + path(`M${O[0]} ${O[1] + 14}V${O[1] - 112}`, coral, 4) + path(`M${O[0] - 8} ${O[1] - 100}l8 -14 8 14`, coral, 4)) +
    dot(O[0], O[1], 9, '#fff', `stroke="${line}" stroke-width="3"`) +
    text(O[0] - 20, O[1] + 34, 'O', '#fff', 17) +
    card(430, 50, 190, 300) +
    text(525, 84, t('Circle reading', 'වෘත්ත පාඨාංකය'), ice, 13) +
    text(525, 132, shown, closed ? coral : zeroed ? teal : gold, 32, 'middle', 800) +
    path('M450 160h150', ice, 1, 'none', 'opacity=".3"') +
    (i === 0
      ? text(525, 196, t('1  Stay at O', '1  O හි රැඳෙන්න'), '#fff', 13) +
        text(525, 228, t('2  Sight A', '2  A ඉලක්ක කරන්න'), p > 0.4 ? '#fff' : slate, 13) +
        text(525, 260, t('3  Set zero', '3  ශුන්‍යය සකසන්න'), zeroed ? teal : slate, 13)
      : i === 1
        ? text(525, 196, t('Angle gives the direction', 'කෝණයෙන් දිශාව'), ice, 12) +
          show(place, text(525, 240, 'OB = 16 m', teal, 16) + text(525, 270, `1 ∶ 200 → ${mmOnPlan(16, 200)} mm`, '#fff', 14)) +
          show(seg(p, 0.88, 0.95), text(525, 316, t('Repeat for C and D', 'C හා D සඳහාද කරන්න'), ice, 12))
        : text(525, 196, t('Start', 'ආරම්භය') + '  0°00′', '#fff', 14) +
          show(closed ? 1 : 0, text(525, 228, t('Close', 'අවසානය') + '  0°02′', coral, 14) + text(525, 276, t('Difference', 'වෙනස') + ' 2′', coral, 18, 'middle', 800) + text(525, 316, t('Record it', 'සටහන් කරන්න'), ice, 12))) +
    chip(230, 392, i === 0 ? t('OA is the zero direction', 'OA ශුන්‍ය දිශාවයි') : t('Turn clockwise from OA', 'OA සිට දක්ෂිණාවර්තව හරවන්න'), gold, 13)
  );
}

const scenes = {
  fieldSketch: [sketch, (t, p) => offset(t, p, false), (t, p) => offset(t, p, true), triangles],
  triangle: [(t, p) => treetop(t, p, false), (t, p) => treetop(t, p, true), river],
  level: [benchmark, crosshair, profile, changePoint],
  rays: [(t, p) => radiation(0, t, p), (t, p) => radiation(1, t, p), (t, p) => radiation(2, t, p)],
};
export const survey = (kind, i, t, p = 0.68) => defs + scenes[kind][i](t, Math.min(1, Math.max(0, p)));
