// Electrical machines theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Readings come from the same model as the workshop jobs.
import { pairs, resistance, speed, loads } from './machines.js';
import { ice, teal, gold, red, blue, panel, seg, ease, mix, n, repeat, trail, pts, path, text, chip, arrow, sideArrow, beads, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  copper = '#f2a55c',
  coral = '#ff7a6b',
  tau = 2 * Math.PI;
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
const floor =
  '<rect width="640" height="414" fill="#102a3c"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".06"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".06"/>`);
const wire = (list, color = '#9cc6d6') => path(trail(list), line, 8) + path(trail(list), color, 4);
// Speed that builds up towards 93% of a field turning 1080° per unit of p.
const runUp = (p) => 1004 * (p + Math.exp(-5 * p) / 5 - 0.2);

/* ---------- motor seen from the shaft end ---------- */
// Each pole is [angle in degrees, colour, current from −1 to 1].
function machine(cx, cy, poles, rotor, field) {
  return (
    dot(cx, cy, 142, '#0c2235', `stroke="${steel}" stroke-width="5"`) +
    dot(cx, cy, 129, '#2d4b63') +
    poles
      .map(([a, color, amps]) =>
        turn(
          a + 90,
          cx,
          cy,
          rect(cx - 30, cy - 126, 60, 42, '#8d512e', 7, `stroke="${line}" stroke-width="2"`) +
            repeat(7, (k) => rect(cx - 25 + k * 7.4, cy - 124, 4.4, 38, k % 2 ? copper : '#ffc98e', 2)) +
            rect(cx - 34, cy - 84, 68, 13, color, 5, `stroke="${line}" stroke-width="2" opacity="${n(0.3 + 0.7 * Math.abs(amps))}"`),
        ),
      )
      .join('') +
    turn(
      rotor,
      cx,
      cy,
      dot(cx, cy, 68, '#bdd7de', `stroke="${line}" stroke-width="3"`) +
        dot(cx, cy, 60, '#476d86') +
        repeat(12, (k) => turn(k * 30, cx, cy, rect(cx - 4, cy - 58, 8, 22, '#18374d', 3))) +
        dot(cx, cy, 26, '#16303f', `stroke="${steel}" stroke-width="4"`) +
        path(`M${cx} ${cy}V${cy - 44}`, gold, 8) +
        dot(cx, cy, 9, gold),
    ) +
    (field
      ? path(`M${n(cx - 52 * field[0])} ${n(cy - 52 * field[1])}L${n(cx + 100 * field[0])} ${n(cy + 100 * field[1])}`, line, 11) +
        path(`M${n(cx - 52 * field[0])} ${n(cy - 52 * field[1])}L${n(cx + 100 * field[0])} ${n(cy + 100 * field[1])}`, teal, 6) +
        `<polygon points="${pts([
          [cx + 118 * field[0], cy + 118 * field[1]],
          [cx + 92 * field[0] - 13 * field[1], cy + 92 * field[1] + 13 * field[0]],
          [cx + 92 * field[0] + 13 * field[1], cy + 92 * field[1] - 13 * field[0]],
        ])}" fill="${teal}" stroke="${line}" stroke-width="2" stroke-linejoin="round"/>`
      : '')
  );
}
// Current traces with a marker at the present moment.
function traces(rows, angle, top, gap) {
  const phase = ((angle / tau) % 1) * 190;
  return rows
    .map(([label, color, fn], k) => {
      const y = top + k * gap;
      return (
        text(40, y + 6, label, color, 16) +
        path(`M62 ${y}h196`, ice, 1, 'none', 'opacity=".3"') +
        path(trail(Array.from({ length: 77 }, (_, j) => [62 + j * 2.5, y - 26 * fn((j * 2.5 * tau) / 190)])), color, 3.2) +
        dot(62 + phase, y - 26 * fn(angle), 6.5, color, `stroke="#fff" stroke-width="2"`)
      );
    })
    .join('');
}
const legend = (t) =>
  path('M44 372h30m-8 -6l8 6 -8 6', teal, 4) +
  text(84, 377, t('Field', 'ක්ෂේත්‍රය'), teal, 14, 'start') +
  path('M164 372h26', gold, 6) +
  text(200, 377, t('Shaft', 'අක්ෂය'), gold, 14, 'start');

/* ---------- How a motor starts ---------- */
function coilPairs(t, p) {
  const step = Math.min(5, Math.floor(6 * seg(p, 0.04, 0.94))),
    all = p >= 0.94,
    pad = { A: [110, 120], B: [290, 120], C: [110, 290], D: [290, 290] },
    [from, to] = pairs[step].split('').map((k) => pad[k]),
    ohms = resistance[step],
    coil = (y, color) => path(`M110 ${y}h40` + 'q10 -44 20 0'.repeat(5) + 'h40', line, 8) + path(`M110 ${y}h40` + 'q10 -44 20 0'.repeat(5) + 'h40', color, 4),
    probe = ([x, y], color) => path(`M${x} ${y}l16 -34`, line, 11) + path(`M${x} ${y}l16 -34`, color, 7) + path(`M${x} ${y}l5 -10`, steel, 4);
  return (
    floor +
    rect(60, 66, 280, 280, '#16303f', 20, `stroke="${ice}" stroke-opacity=".3" stroke-width="2"`) +
    text(200, 372, t('Motor terminals', 'මෝටර් අග්‍ර'), ice, 13) +
    coil(120, gold) +
    coil(290, teal) +
    show(step > 0 || all ? 1 : 0, text(200, 158, resistance[0] + ' Ω', gold, 17)) +
    show(all ? 1 : 0, text(200, 328, resistance[5] + ' Ω', teal, 17)) +
    (all ? '' : path(trail([from, to]), ohms ? '#fff' : red, 3, 'none', 'stroke-dasharray="7 6"')) +
    Object.entries(pad)
      .map(([name, [x, y]]) => dot(x, y, 11, '#fff', `stroke="${line}" stroke-width="2.5"`) + text(x + (x < 200 ? -26 : 26), y + 6, name, ice, 18))
      .join('') +
    (all ? '' : probe(from, coral) + probe(to, '#1b1b1b')) +
    // tester
    rect(396, 40, 216, 334, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    rect(412, 56, 184, 72, 'url(#st-screen)', 8, `stroke="${line}" stroke-width="2"`) +
    text(504, 100, all ? '2 / 6' : pairs[step] + '  ' + (ohms ? ohms + ' Ω' : 'OL'), all || ohms ? teal : red, 24, 'middle', 750) +
    pairs
      .map((name, k) => {
        const tested = all || k <= step,
          good = resistance[k];
        return (
          text(432, 166 + k * 33, name, tested ? ice : slate, 16, 'start') +
          (tested ? text(588, 166 + k * 33, good ? good + ' Ω  ✓' : t('open', 'විවෘත'), good ? teal : red, 15, 'end') : '') +
          (k === step && !all ? rect(420, 147 + k * 33, 176, 27, 'none', 8, `stroke="${ice}" stroke-opacity=".5"`) : '')
        );
      })
      .join('')
  );
}
function starting(t, p, reverses) {
  // The capacitor makes the auxiliary current lead. Reversing one winding flips the field's turn.
  const angle = tau * 3 * p,
    flipped = reverses && p >= 0.5,
    sign = flipped ? -1 : 1,
    aux = Math.cos(angle),
    main = sign * Math.sin(angle),
    u = p - 0.5,
    rotor = !reverses || p < 0.5 ? runUp(p) : runUp(0.5) - 1004 * u + (1925.6 * (1 - Math.exp(-5 * u))) / 5,
    cx = 446,
    cy = 208;
  return (
    floor +
    machine(
      cx,
      cy,
      [
        [0, teal, aux],
        [180, teal, aux],
        [90, gold, main],
        [270, gold, main],
      ],
      rotor,
      [aux, main],
    ) +
    text(150, 54, t('Coil currents', 'දඟර ධාරා'), ice, 16) +
    traces(
      [
        [t('Aux', 'සහා'), teal, Math.cos],
        [t('Main', 'ප්‍රධා'), gold, (a) => sign * Math.sin(a)],
      ],
      angle,
      124,
      104,
    ) +
    // capacitor in the auxiliary branch
    path('M96 290h46M158 290h46M142 272v36M158 272v36', teal, 4) +
    text(150, 334, t('Capacitor', 'ධාරිත්‍රකය'), teal, 13) +
    legend(t) +
    (reverses ? chip(446, 388, flipped ? '+ −  ↺' : '+ +  ↻', flipped ? coral : '#fff', 16) : chip(446, 388, t('Aux leads by 90°', 'සහායක ධාරාව 90° ඉදිරියෙන්'), teal, 13))
  );
}

/* ---------- Three phases and a rotating field ---------- */
function threePhase(i, t, p) {
  const angle = tau * 3 * p,
    order = i ? [0, 2, 1] : [0, 1, 2],
    tint = [coral, gold, '#5fe08a'],
    amps = order.map((slot) => Math.cos(angle - (slot * tau) / 3)),
    axis = [0, 1, 2].map((k) => -Math.PI / 2 + (k * tau) / 3),
    sum = axis.reduce(([x, y], a, k) => [x + amps[k] * Math.cos(a), y + amps[k] * Math.sin(a)], [0, 0]),
    peak = amps.indexOf(Math.max(...amps)),
    cx = 446,
    cy = 208;
  return (
    floor +
    machine(
      cx,
      cy,
      axis.flatMap((a, k) => [
        [(a * 180) / Math.PI, tint[k], amps[k]],
        [(a * 180) / Math.PI + 180, tint[k], amps[k]],
      ]),
      (i ? -1 : 1) * runUp(p),
      [sum[0] / 1.5, sum[1] / 1.5],
    ) +
    axis.map((a, k) => text(cx + 160 * Math.cos(a) * 0.98, cy + 158 * Math.sin(a) + 6, 'ABC'[k], tint[k], 17)).join('') +
    (i ? ['A', 'C', 'B'] : ['A', 'B', 'C']).map((name, k) => chip(84 + k * 66, 44, name, 'ABC'.indexOf(name) === peak ? tint['ABC'.indexOf(name)] : slate, 17)).join('') +
    text(117, 49, '→', ice, 15) +
    text(183, 49, '→', ice, 15) +
    traces(
      [0, 1, 2].map((k) => ['ABC'[k], tint[k], (a) => Math.cos(a - (order[k] * tau) / 3)]),
      angle,
      116,
      78,
    ) +
    // supply lines: view two swaps B and C
    [0, 1, 2]
      .map((k) => path(`M44 ${316 + k * 16}h60L${150} ${316 + order[k] * 16}h60`, tint[k], 3.5))
      .join('') +
    legend(t) +
    chip(446, 388, i ? t('Two phases swapped', 'කලා දෙකක් මාරුයි') + '  ↺' : t('Field', 'ක්ෂේත්‍රය') + '  ↻', i ? coral : teal, 14)
  );
}

/* ---------- From motion to electricity ---------- */
const bar = (x, y, w, label, value, color) =>
  text(x, y - 6, label, ice, 12, 'start') + rect(x, y, w, 12, slate, 6) + rect(x, y, w * Math.min(1, value), 12, color, 6);
function brake(t, p) {
  const amps = mix(0.12, 0.2, ease(seg(p, 0.1, 0.9))),
    rpm = speed(amps),
    load = (amps - 0.12) / 0.08,
    X = (a) => 392 + ((a - 0.1) / 0.12) * 200,
    Y = (r) => 300 - ((r - 1800) / 400) * 200;
  return (
    floor +
    rect(46, 92, 150, 92, '#3f8fe0', 16, `stroke="${line}" stroke-width="3"`) +
    repeat(5, (k) => path(`M${70 + k * 26} 100v76`, line, 2, 'none', 'opacity=".3"')) +
    rect(196, 131, 60, 14, steel, 3, `stroke="${line}" stroke-width="2"`) +
    turn(1500 * p - 260 * p * p, 290, 138, dot(290, 138, 44, '#6f8aa2', `stroke="${line}" stroke-width="3"`) + path('M290 138V98', gold, 6) + dot(290, 138, 8, gold)) +
    rect(262, 80 - 8 * (1 - load), 56, 16, coral, 4, `stroke="${line}" stroke-width="2.5"`) +
    arrow(290, 36 - 8 * (1 - load), 30 + 8 * load, coral, 3 + 3 * load, 7) +
    text(240, 60, t('Brake', 'තිරිංගය'), coral, 13, 'end') +
    bar(46, 232, 270, t('Current', 'ධාරාව') + `  ${amps.toFixed(2)} A`, amps / 0.22, gold) +
    bar(46, 282, 270, t('Speed', 'වේගය') + `  ${rpm} rpm`, rpm / 2200, teal) +
    bar(46, 332, 270, t('Back EMF', 'ප්‍රති වි.ගා.බලය'), rpm / 2200, blue) +
    text(46, 376, t('Fixed voltage', 'නියත වෝල්ටීයතාව'), ice, 12, 'start') +
    // speed against armature current
    rect(356, 60, 262, 300, panel, 14, `fill-opacity=".7" stroke="${ice}" stroke-opacity=".22"`) +
    [1900, 2000, 2100].map((r) => path(`M${X(0.1)} ${Y(r)}H${X(0.22)}`, ice, 1, 'none', 'opacity=".2"') + text(X(0.1) - 4, Y(r) + 4, r, ice, 11, 'end')).join('') +
    [0.12, 0.16, 0.2].map((a) => path(`M${X(a)} 300v5`, ice, 1.2) + text(X(a), 320, a.toFixed(2), ice, 11)).join('') +
    text(X(0.22), 342, 'A', ice, 12, 'end') +
    text(X(0.1) + 6, 82, 'rpm', ice, 12, 'start') +
    path(`M${X(0.12)} ${Y(2100)}L${X(0.2)} ${Y(1900)}`, ice, 2, 'none', 'opacity=".4" stroke-dasharray="5 5"') +
    path(`M${X(0.12)} ${Y(2100)}L${n(X(amps))} ${n(Y(rpm))}`, gold, 4) +
    path(`M${n(X(amps))} 300V${n(Y(rpm))}H${X(0.1)}`, ice, 1.2, 'none', 'stroke-dasharray="3 5" opacity=".6"') +
    dot(X(amps), Y(rpm), 7, gold, `stroke="${line}" stroke-width="2"`)
  );
}
function torque(t, p) {
  // Four trials from rest: F is field flux, A is armature current.
  const trials = [
      [1, 1],
      [1, -1],
      [-1, -1],
      [-1, 1],
    ],
    at = 4 * seg(p, 0.02, 0.98),
    k = Math.min(3, Math.floor(at)),
    u = at - k,
    [F, A] = trials[k],
    T = F * A,
    mark = (s) => (s > 0 ? '+' : '−'),
    pole = (x, north) => rect(x, 126, 72, 168, north ? '#e0523f' : '#3f8fe0', 8, `stroke="${line}" stroke-width="3"`) + text(x + 36, 218, north ? 'N' : 'S', '#fff', 22, 'middle', 800),
    lead = (y, out) =>
      dot(240, y, 13, copper, `stroke="${line}" stroke-width="2.5"`) + (out ? dot(240, y, 4, line) : path(`M234 ${y - 6}l12 12m0 -12l-12 12`, line, 2.6));
  return (
    floor +
    pole(56, F > 0) +
    pole(352, F < 0) +
    [166, 210, 254].map((y) => sideArrow(F > 0 ? 138 : 342, y, F * 200, ice, 1.6, 5)).join('') +
    dot(240, 210, 64, '#476d86', `stroke="${line}" stroke-width="3"`) +
    turn(T * 250 * u * u, 240, 210, path('M240 210V160', gold, 6) + dot(240, 210, 9, gold)) +
    lead(158, A > 0) +
    lead(262, A < 0) +
    sideArrow(240 - T * 4, 132, T * 46, gold, 4, 7) +
    sideArrow(240 + T * 4, 290, -T * 46, gold, 4, 7) +
    chip(240, 348, t('Torque', 'ව්‍යාවර්තය') + (T > 0 ? '  +  ↻' : '  −  ↺'), T > 0 ? teal : coral, 15) +
    text(240, 390, t('F = flux · A = armature current', 'F = ස්‍රාවය · A = ආමේචර ධාරාව'), ice, 12) +
    rect(456, 70, 156, 250, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    ['F', 'A', 'T'].map((name, j) => text(486 + j * 48, 104, name, ice, 16)).join('') +
    path('M470 116h128', ice, 1, 'none', 'opacity=".3"') +
    trials
      .map(([f, a], row) => {
        const y = 150 + row * 44;
        return (
          (row === k ? rect(466, y - 22, 136, 34, 'none', 8, `stroke="${gold}" stroke-width="2"`) : '') +
          text(486, y, mark(f), row <= k ? '#fff' : slate, 20) +
          text(534, y, mark(a), row <= k ? '#fff' : slate, 20) +
          (row <= k ? text(582, y, mark(f * a), f * a > 0 ? teal : coral, 20, 'middle', 800) : '')
        );
      })
      .join('')
  );
}
function generator(t, p) {
  // Same drive speed, two loads: 100 Ω then 50 Ω.
  const k = ease(seg(p, 0.45, 0.55)),
    volts = mix(loads[0].volts, loads[1].volts, k),
    milliamps = mix((1000 * loads[0].volts) / loads[0].ohms, (1000 * loads[1].volts) / loads[1].ohms, k),
    watts = (volts * milliamps) / 1000,
    travel = p < 0.5 ? p * 1.2 : 0.6 + (p - 0.5) * 2.2,
    loop = [
      [290, 150],
      [290, 92],
      [520, 92],
      [520, 300],
      [290, 300],
      [290, 234],
    ],
    stripe = (160 + ((p * 900) % 23)) | 0;
  return (
    floor +
    wire(loop) +
    beads(loop, travel, 7, gold, 1) +
    rect(40, 150, 120, 84, '#3f8fe0', 16, `stroke="${line}" stroke-width="3"`) +
    text(100, 198, t('Motor', 'මෝටරය'), '#fff', 15) +
    rect(160, 185, 70, 14, steel, 3, `stroke="${line}" stroke-width="2"`) +
    repeat(3, (j) => path(`M${stripe + j * 23} 187v10`, line, 2.5, 'none', 'opacity=".55"')) +
    rect(230, 150, 120, 84, '#2c9c86', 16, `stroke="${line}" stroke-width="3"`) +
    text(290, 198, t('Generator', 'ජනකය'), '#fff', 15) +
    chip(195, 128, t('Constant speed', 'නියත වේගය'), '#fff', 12) +
    path('M176 216a22 22 0 0 0 38 0m-9 -1l9 1 0 -10', coral, 2.5 + 3 * k) +
    text(195, 264, t('Opposes the drive', 'ධාවනයට විරුද්ධයි'), coral, 12) +
    dot(520, 196, 30 + 26 * watts * 3, gold, `opacity="${n(0.12 + 0.5 * watts)}"`) +
    rect(484, 158, 72, 76, '#e9c98a', 10, `stroke="${line}" stroke-width="3"`) +
    text(520, 202, (k < 0.5 ? loads[0].ohms : loads[1].ohms) + ' Ω', line, 16, 'middle', 800) +
    chip(404, 66, volts.toFixed(1) + ' V', teal, 16) +
    chip(404, 326, Math.round(milliamps) + ' mA', gold, 16) +
    chip(574, 128, watts.toFixed(2) + ' W', '#fff', 14) +
    text(320, 384, t('Smaller load resistance: more current, lower voltage', 'භාර ප්‍රතිරෝධය අඩු වූ විට ධාරාව වැඩියි, වෝල්ටීයතාව අඩුයි'), ice, 12)
  );
}

/* ---------- Where does the power go? ---------- */
const ring = (x, y, lit) => `<ellipse cx="${x}" cy="${n(y)}" rx="34" ry="6.5" fill="none" stroke="${line}" stroke-width="7"/><ellipse cx="${x}" cy="${n(y)}" rx="34" ry="6.5" fill="none" stroke="${lit ? gold : copper}" stroke-width="4"/>`;
function turns(t, p) {
  const first = Math.round(12 * seg(p, 0.1, 0.5)),
    second = Math.round(3 * seg(p, 0.55, 0.7)),
    swing = Math.sin(tau * 4 * p),
    core = [
      [220, 110],
      [420, 110],
      [420, 310],
      [220, 310],
      [220, 110],
    ],
    scope = (x, volts, color) =>
      rect(x, 150, 140, 120, 'url(#st-screen)', 10, `stroke="${line}" stroke-width="2"`) +
      path(`M${x + 8} 210h124`, ice, 1, 'none', 'opacity=".3"') +
      path(trail(Array.from({ length: 63 }, (_, j) => [x + 8 + j * 2, 210 - volts * 4 * Math.sin((j / 62) * tau * 2 + tau * 4 * p)])), color, 3) +
      chip(x + 70, 292, volts + ' V', color, 15);
  return (
    floor +
    path(trail(core) + 'Z', line, 46) +
    path(trail(core) + 'Z', '#6f8aa2', 40) +
    path(trail(core) + 'Z', teal, 4, 'none', `opacity="${n(0.25 + 0.6 * Math.abs(swing))}" stroke-dasharray="10 9" stroke-dashoffset="${n(-swing * 30)}"`) +
    repeat(12, (k) => ring(220, 137 + k * 13.3, k < first)) +
    repeat(3, (k) => ring(420, 190 + k * 20, k < second)) +
    chip(220, 76, first + (first === 12 ? ' ' + t('turns', 'පොට') : ''), gold, 15) +
    chip(420, 76, second + (second === 3 ? ' ' + t('turns', 'පොට') : ''), gold, 15) +
    text(320, 216, t('Flux', 'ස්‍රාවය'), teal, 14) +
    scope(24, 12, coral) +
    scope(476, 3, teal) +
    show(seg(p, 0.76, 0.84), chip(320, 370, '12 ÷ 3 = 4  →  12 V ÷ 4 = 3 V', '#fff', 15))
  );
}
function losses(t, p) {
  // Workshop figures: 10 W enters the pair, 8.1 W reaches the lamp.
  const front = mix(40, 600, seg(p, 0.05, 0.7)),
    unit = (x, left, right) =>
      rect(x - 44, 96, 88, 88, '#6f8aa2', 8, `stroke="${line}" stroke-width="3"`) +
      rect(x - 20, 120, 40, 40, '#102a3c', 4, `stroke="${line}" stroke-width="2"`) +
      repeat(left, (k) => path(`M${x - 52} ${108 + ((k + 0.5) * 64) / left}h24`, copper, 64 / left > 8 ? 4 : 2.6)) +
      repeat(right, (k) => path(`M${x + 28} ${108 + ((k + 0.5) * 64) / right}h24`, copper, 64 / right > 8 ? 4 : 2.6)) +
      (front > x ? repeat(3, (k) => path(`M${x - 22 + k * 22} 84q7 -8 0 -16t0 -16`, coral, 2.6, 'none', `opacity="${n(0.45 + 0.4 * Math.sin(p * 40 + k))}"`)) : ''),
    // top edge of the power band up to the moving front: it steps down where heat leaves
    edge = [
      [200, 250],
      [400, 255.7],
      [600, 261.4],
    ].flatMap(([x, y], k) => (front <= (k ? [200, 400][k - 1] : 40) ? [] : [[Math.min(front, x), y], ...(front > x && k < 2 ? [[x, y + 5.7]] : [])]));
  return (
    floor +
    wire([
      [40, 140],
      [600, 140],
    ]) +
    dot(40, 140, 20, '#16303f', `stroke="${ice}" stroke-width="3"`) +
    path('M28 140q6 -12 12 0t12 0', gold, 3) +
    unit(200, 12, 3) +
    unit(400, 3, 12) +
    dot(596, 140, 44, gold, `opacity="${front > 590 ? 0.3 : 0}"`) +
    dot(596, 140, 20, front > 590 ? gold : slate, `stroke="${steel}" stroke-width="3"`) +
    text(120, 126, '12 V', ice, 13) +
    text(300, 126, '3 V', ice, 13) +
    text(500, 126, '12 V', ice, 13) +
    text(200, 208, '12 : 3', ice, 13) +
    text(400, 208, '3 : 12', ice, 13) +
    // power flow: the band narrows where heat leaves
    `<polygon points="${pts([[40, 250], ...edge, [front, 310], [40, 310]])}" fill="${gold}" opacity=".9"/>` +
    [200, 400].map((x, k) => (front > x + 16 ? path(`M${x - 4} ${252 + k * 6}q12 -4 14 -26`, coral, 6) + path(`M${x + 3} ${230 + k * 6}l7 -8 7 9`, coral, 3) : '')).join('') +
    repeat(6, (k) => {
      const x = 60 + ((k * 96 + p * 420) % 540);
      return x < front - 12 ? path(`M${n(x)} 274l10 8 -10 8`, line, 3, 'none', 'opacity=".5"') : '';
    }) +
    text(48, 240, '10 W', gold, 16, 'start') +
    show(seg(front, 590, 600), text(600, 244, '8.1 W', gold, 16, 'end')) +
    show(seg(front, 400, 440), text(310, 232, t('Heat', 'තාපය'), coral, 13)) +
    show(seg(p, 0.72, 0.8), chip(200, 350, t('Losses', 'හානි') + '  10 − 8.1 = 1.9 W', coral, 14)) +
    show(seg(p, 0.82, 0.9), chip(450, 350, '8.1 ÷ 10 × 100 = 81%', teal, 15))
  );
}

const scenes = {
  windings: [(t, p) => coilPairs(t, p), (t, p) => starting(t, p, false), (t, p) => starting(t, p, true)],
  rotatingField: [(t, p) => threePhase(0, t, p), (t, p) => threePhase(1, t, p)],
  conversion: [brake, torque, generator],
  transformers: [turns, losses],
};
export const machines = (kind, i, t, p = 0.68) => defs + scenes[kind][i](t, Math.min(1, Math.max(0, p)));
