// Analogue electronics theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Readings come from the same model as the workshop jobs.
import { probes as directions, drops, bridgePeak, ripple, regulated, threshold, gain, clip, ledCurrent } from './analogue.js';
import { readings } from './analogue-state.js';
import { ice, teal, gold, red, blue, panel, seg, ease, mix, n, repeat, trail, pts, path, text, chip, arrow, beads, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  coral = '#ff7a6b',
  tau = 2 * Math.PI;
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
const bench =
  '<rect width="640" height="414" fill="#11283b"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".06"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".06"/>`);
const wire = (list, color = '#9cc6d6') => path(trail(list), line, 8) + path(trail(list), color, 4);
const screen = (x, y, w, h) => rect(x, y, w, h, 'url(#st-screen)', 10, `stroke="${line}" stroke-width="2.5"`);
const probe = (x, y, color, lean = 16) => path(`M${x} ${y}l${lean} -44`, line, 12) + path(`M${x} ${y}l${lean} -44`, color, 8) + path(`M${x} ${y}l${n(lean * 0.25)} -11`, steel, 4);
const resistor = (x, y, w, h, label, size = 12) =>
  rect(x, y, w, h, '#e9c98a', 6, `stroke="${line}" stroke-width="2.5"`) + text(x + w / 2, y + h / 2 + size * 0.36, label, line, size, 'middle', 800);
// A trace up to the beam, with the rest left faint.
function trace(fn, X, Y, from, to, beam, color, w = 3.4) {
  const points = (end) => Array.from({ length: Math.max(2, Math.round(((end - from) / (to - from)) * 180) + 1) }, (_, j) => {
    const x = Math.min(end, from + (j * (to - from)) / 180);
    return [X(x), Y(fn(x))];
  });
  return (
    path(trail(points(to)), color, 2.2, 'none', 'opacity=".28"') +
    (beam > from + 0.01 ? path(trail(points(beam)), color, w) : '') +
    dot(X(beam), Y(fn(beam)), 6, color, `stroke="#fff" stroke-width="2"`)
  );
}

/* ---------- Read the probes ---------- */
function diode(t, p, known) {
  // First half: black on the left end, red on the right. Second half: swapped.
  const swapped = p >= 0.5,
    u = swapped ? seg(p, 0.55, 0.7) : seg(p, 0.08, 0.25),
    low = !swapped,
    needle = mix(-52, low ? 34 : -44, ease(u)),
    [a, b] = known ? ['A', 'K'] : ['X', 'Y'],
    ends = [
      [118, 262],
      [442, 262],
    ],
    black = ends[swapped ? 1 : 0],
    hot = ends[swapped ? 0 : 1],
    banded = known || p > 0.9;
  return (
    bench +
    // analogue ohmmeter
    rect(196, 26, 168, 132, '#16303f', 14, `stroke="${ice}" stroke-opacity=".35" stroke-width="2"`) +
    rect(208, 38, 144, 84, '#f3f7f9', 8, `stroke="${line}" stroke-width="2"`) +
    path('M224 110A64 64 0 0 1 336 110', line, 2) +
    text(226, 100, '∞', line, 14) +
    text(334, 100, '0', line, 13) +
    turn(needle, 280, 128, path('M280 128V58', coral, 3)) +
    dot(280, 128, 7, line) +
    text(280, 148, 'Ω', ice, 13) +
    path(`M236 158C236 200 ${black[0] + 40} 170 ${black[0] + 16} 218`, '#1b1b1b', 4) +
    path(`M324 158C324 200 ${hot[0] - 20} 170 ${hot[0] + 16} 218`, coral, 4) +
    // the diode
    path('M118 262H442', line, 12) +
    path('M118 262H442', steel, 7) +
    rect(214, 232, 132, 60, '#1b2733', 10, `stroke="${line}" stroke-width="2.5"`) +
    (banded ? rect(318, 232, 14, 60, steel, 0) : text(280, 270, '?', ice, 22)) +
    text(118, 304, a, ice, 20) +
    text(442, 304, b, ice, 20) +
    (low && u > 0.6 ? beads(ends, p * 6, 4, gold, 1) : '') +
    probe(black[0], black[1], '#1b1b1b') +
    probe(hot[0], hot[1], coral) +
    // results
    rect(476, 60, 144, 190, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    [0, 1]
      .map((k) => {
        const done = k === 0 ? p > 0.25 : p > 0.7,
          y = 104 + k * 76;
        return (
          text(548, y, k ? `${t('black', 'කළු')} ${b}` : `${t('black', 'කළු')} ${a}`, k === +swapped ? '#fff' : done ? ice : slate, 14) +
          (done ? text(548, y + 26, k ? t('High', 'ඉහළ') : t('Low', 'පහළ') + ' ✓', k ? coral : teal, 17, 'middle', 750) : '')
        );
      })
      .join('') +
    show(
      seg(p, 0.86, 0.93),
      chip(280, 362, known ? t('On this range the black probe is positive', 'මෙම පරාසයේ කළු තුඩ ධනයි') : t('X is the anode. The band goes on Y.', 'X ඇනෝඩයයි. තීරුව Y පැත්තේයි.'), teal, 14),
    )
  );
}
function transistor(t, p) {
  // Digital tester: the red probe is positive. "21" means red on lead 2, black on lead 1.
  const step = Math.min(5, Math.floor(6 * seg(p, 0.04, 0.9))),
    all = p >= 0.9,
    X = (lead) => 130 + (lead - 1) * 80,
    [plus, minus] = directions[step].split('').map(Number),
    volts = drops[step];
  return (
    bench +
    [1, 2, 3].map((k) => path(`M${X(k)} 190V300`, line, 11) + path(`M${X(k)} 190V300`, steel, 6) + text(X(k), 336, k, all && k === 2 ? gold : ice, 20)).join('') +
    path('M106 96A104 104 0 0 1 314 96V190H106Z', '#1b2733', 3, '#1b2733') +
    path('M106 96A104 104 0 0 1 314 96V190H106Z', line, 2.5) +
    rect(106, 96, 208, 94, '#243442', 0, `stroke="${line}" stroke-width="2.5"`) +
    text(210, 150, all ? 'NPN' : '?', all ? gold : ice, 24) +
    (all ? '' : probe(X(plus), 300, coral, plus > minus ? 16 : -16) + probe(X(minus), 300, '#1b1b1b', plus > minus ? -16 : 16)) +
    (!all && volts ? beads([[X(plus), 296], [X(plus), 200], [X(minus), 200], [X(minus), 296]], p * 8, 4, gold, 1) : '') +
    rect(396, 40, 216, 334, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    screen(412, 56, 184, 72) +
    text(504, 100, all ? t('Base', 'පාදම') + ' = 2' : directions[step] + '   ' + (volts ? volts.toFixed(2) + ' V' : 'OL'), all || volts ? teal : coral, 24, 'middle', 750) +
    directions
      .map((name, k) => {
        const tested = all || k <= step;
        return (
          text(432, 166 + k * 33, name, tested ? ice : slate, 16, 'start') +
          (tested ? text(588, 166 + k * 33, drops[k] ? drops[k].toFixed(2) + ' V  ✓' : 'OL', drops[k] ? teal : coral, 15, 'end') : '') +
          (k === step && !all ? rect(420, 147 + k * 33, 176, 27, 'none', 8, `stroke="${ice}" stroke-opacity=".5"`) : '')
        );
      })
      .join('') +
    show(seg(p, 0.9, 0.95), chip(210, 378, t('Red on lead 2 conducts to 1 and to 3: NPN', '2 → 1 සහ 2 → 3 සන්නයනය වේ: NPN'), teal, 13))
  );
}

/* ---------- From a wave to steady DC ---------- */
function bridge(t, p) {
  const x = 2 * p,
    positive = Math.sin(tau * x) >= 0,
    input = (at) => 6 * Math.SQRT2 * Math.sin(tau * at),
    output = readings(44, 1, 0).wave,
    L = [70, 170],
    T = [160, 80],
    R = [250, 170],
    B = [160, 260],
    part = (from, to, on) => {
      const mid = [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2],
        angle = (Math.atan2(to[1] - from[1], to[0] - from[0]) * 180) / Math.PI;
      return wire([from, to], on ? teal : '#587c90') + turn(angle, mid[0], mid[1], `<polygon points="${pts([[mid[0] - 11, mid[1] - 11], [mid[0] + 9, mid[1]], [mid[0] - 11, mid[1] + 11]])}" fill="${on ? teal : slate}" stroke="${line}" stroke-width="2" stroke-linejoin="round"/>` + path(`M${n(mid[0] + 10)} ${n(mid[1] - 12)}v24`, on ? teal : slate, 4));
    },
    loop = positive
      ? [[130, 340], [70, 340], L, T, [310, 80], [310, 260], B, R, [250, 340], [190, 340]]
      : [[190, 340], [250, 340], R, T, [310, 80], [310, 260], B, L, [70, 340], [130, 340]];
  return (
    bench +
    wire([L, [70, 340], [130, 340]]) +
    wire([[190, 340], [250, 340], R]) +
    wire([T, [310, 80], [310, 130]]) +
    wire([[310, 210], [310, 260], B]) +
    part(L, T, positive) +
    part(B, R, positive) +
    part(R, T, !positive) +
    part(B, L, !positive) +
    beads(loop, p * 3, 8, gold, 1) +
    dot(160, 340, 30, '#16303f', `stroke="${ice}" stroke-width="3"`) +
    path('M146 340q7 -14 14 0t14 0', gold, 3) +
    text(160, 392, '6 V AC', ice, 13) +
    resistor(292, 130, 36, 80, '') +
    text(338, 100, '+', gold, 20) +
    text(338, 252, '−', ice, 20) +
    arrow(348, 146, 44, gold, 3, 6) +
    text(316, 290, t('Load', 'භාරය'), ice, 12) +
    screen(388, 36, 228, 150) +
    path('M396 111h212', ice, 1, 'none', 'opacity=".3"') +
    trace(input, (at) => 396 + at * 106, (v) => 111 - v * 6.4, 0, 2, x, coral) +
    text(404, 56, t('In', 'ආදානය'), coral, 13, 'start') +
    screen(388, 204, 228, 150) +
    path('M396 334h212', ice, 1, 'none', 'opacity=".3"') +
    trace(output, (at) => 396 + at * 106, (v) => 334 - v * 14, 0, 2, x, teal) +
    text(404, 224, t('Out', 'ප්‍රතිදානය'), teal, 13, 'start') +
    text(608, 224, `${bridgePeak.toFixed(1)} V · 100 Hz`, teal, 13, 'end') +
    chip(502, 384, t('Two diodes conduct at a time', 'වරකට ඩයෝඩ දෙකක් ක්‍රියා කරයි'), '#fff', 12)
  );
}
function smoothing(t, p) {
  const cap = Math.round(mix(100, 1000, ease(seg(p, 0.1, 0.6))) / 10) * 10,
    { wave, delta } = readings(44, 3, cap),
    bare = readings(44, 1, 0).wave,
    x = 3 * p,
    X = (at) => 60 + at * 176,
    Y = (v) => 300 - v * 30,
    charging = wave(x) - bare(x) < 0.02,
    level = (wave(x) - (bridgePeak - delta)) / delta;
  return (
    bench +
    screen(44, 48, 552, 262) +
    [0, 2, 4, 6, 8].map((v) => path(`M60 ${Y(v)}h528`, ice, 1, 'none', 'opacity=".16"') + text(54, Y(v) + 4, v, ice, 11, 'end')).join('') +
    text(64, 70, 'V', ice, 12, 'start') +
    path(trail(Array.from({ length: 181 }, (_, j) => [X(j / 60), Y(bare(j / 60))])), ice, 2, 'none', 'opacity=".3" stroke-dasharray="5 5"') +
    trace(wave, X, Y, 0, 3, x, teal, 4) +
    path(`M60 ${n(Y(bridgePeak))}h528M60 ${n(Y(bridgePeak - delta))}h528`, gold, 1.4, 'none', 'stroke-dasharray="6 5"') +
    path(`M574 ${n(Y(bridgePeak))}V${n(Y(bridgePeak - delta))}`, gold, 3) +
    chip(516, Y(bridgePeak) - 20, `${delta.toFixed(2)} Vpp`, gold, 14) +
    // reservoir capacitor: fills near each peak, drains into the load between peaks
    rect(74, 328, 40, 62, '#16303f', 6, `stroke="${ice}" stroke-width="2.5"`) +
    rect(77, 387 - 56 * Math.max(0.04, Math.min(1, level)), 34, 56 * Math.max(0.04, Math.min(1, level)), teal, 4) +
    text(126, 352, `C = ${cap} µF`, ice, 15, 'start') +
    text(126, 376, charging ? t('Charging', 'ආරෝපණය වෙයි') : t('Supplying the load', 'භාරයට සපයයි'), charging ? gold : teal, 13, 'start') +
    chip(470, 360, '50 mA · 100 Hz', ice, 13)
  );
}
function regulator(t, p) {
  // 7809 model: the output is the input less 2 V of headroom, up to 9 V.
  const vin = mix(9, 13, seg(p, 0.08, 0.9)),
    out = regulated(vin),
    held = out >= 9,
    X = (v) => 372 + (v - 8) * 38,
    Y = (v) => 318 - (v - 5) * 44,
    post = (x, volts, color, label) =>
      rect(x, 330 - volts * 20, 44, volts * 20, color, 6, `stroke="${line}" stroke-width="2.5"`) + text(x + 22, 322 - volts * 20, volts.toFixed(1) + ' V', color, 15) + text(x + 22, 354, label, ice, 13);
  return (
    bench +
    post(50, vin, coral, t('In', 'ආදානය')) +
    post(234, out, teal, t('Out', 'ප්‍රතිදානය')) +
    rect(118, 150, 92, 70, '#1b2733', 10, `stroke="${ice}" stroke-opacity=".5" stroke-width="2"`) +
    text(164, 192, '7809', ice, 18) +
    path('M96 186h20m-7 -6l7 6 -7 6M212 186h20m-7 -6l7 6 -7 6', ice, 2.5) +
    repeat(3, (k) => path(`M${142 + k * 22} 140q7 -8 0 -16t0 -16`, coral, 2.6, 'none', `opacity="${n(Math.min(1, (vin - out) / 4) * (0.5 + 0.4 * Math.sin(p * 40 + k)))}"`)) +
    text(164, 250, `${(vin - out).toFixed(1)} V`, coral, 15) +
    text(164, 270, t('dropped as heat', 'තාපය ලෙස හානි'), coral, 11) +
    rect(346, 50, 272, 320, panel, 14, `fill-opacity=".7" stroke="${ice}" stroke-opacity=".22"`) +
    [6, 7, 8, 9].map((v) => path(`M${X(8)} ${Y(v)}H${X(14)}`, ice, 1, 'none', 'opacity=".2"') + text(X(8) - 5, Y(v) + 4, v, ice, 11, 'end')).join('') +
    [8, 10, 11, 12, 14].map((v) => path(`M${X(v)} ${Y(5)}v5`, ice, 1.2) + text(X(v), Y(5) + 20, v, v === 11 ? gold : ice, 11)).join('') +
    text(X(14), Y(5) + 40, t('In', 'ආදානය') + ' (V)', ice, 12, 'end') +
    text(X(8) + 4, 72, t('Out', 'ප්‍රතිදානය') + ' (V)', ice, 12, 'start') +
    path(`M${X(8)} ${Y(6)}L${X(11)} ${Y(9)}H${X(14)}`, ice, 2, 'none', 'opacity=".4" stroke-dasharray="5 5"') +
    path(`M${X(9)} ${Y(7)}L${n(X(Math.min(vin, 11)))} ${n(Y(regulated(Math.min(vin, 11))))}` + (vin > 11 ? `H${n(X(vin))}` : ''), teal, 4) +
    path(`M${X(11)} ${Y(5)}V${Y(9)}`, gold, 1.6, 'none', 'stroke-dasharray="4 5"') +
    dot(X(vin), Y(out), 7, held ? teal : coral, `stroke="${line}" stroke-width="2"`) +
    chip(482, 392, held ? t('Holds 9 V', '9 V රඳවයි') : t('Not enough headroom', 'ප්‍රමාණවත් ඉඩක් නැත'), held ? teal : coral, 14)
  );
}

/* ---------- How a night light switches ---------- */
function npn(t, p, high) {
  const k = high ? ease(seg(p, 0.15, 0.35)) : 0,
    on = k > 0.6,
    base = [[150, 282], [362, 282]],
    load = [[380, 60], [380, 256], [362, 272], [362, 292], [380, 308], [380, 352]],
    readout = (y, label, value, color) => text(534, y, label, ice, 12) + text(534, y + 24, value, color, 19, 'middle', 750);
  return (
    bench +
    wire([[240, 60], [440, 60]], coral) +
    text(250, 46, '+5 V', coral, 14, 'start') +
    wire([[380, 60], [380, 256]]) +
    wire([[380, 308], [380, 352]]) +
    path('M362 352h36M368 361h24M374 370h12', ice, 3) +
    wire(base) +
    // LED and its resistor
    dot(380, 108, 34, gold, `opacity="${n(0.45 * k)}"`) +
    `<polygon points="${pts([[366, 96], [394, 96], [380, 118]])}" fill="${on ? gold : slate}" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>` +
    path('M366 120h28', on ? gold : steel, 4) +
    resistor(362, 160, 36, 64, '') +
    text(410, 196, '330 Ω', ice, 12, 'start') +
    // transistor
    dot(372, 282, 34, '#16303f', `stroke="${on ? teal : steel}" stroke-width="3"`) +
    path('M362 262v40', ice, 5) +
    path('M362 272L380 256M362 292L380 308', ice, 3.5) +
    path('M380 308l-11 -2 6 -8Z', ice, 2, ice) +
    dot(150, 282, 9, high && k > 0.1 ? gold : steel, `stroke="${line}" stroke-width="2.5"`) +
    chip(108, 282, (5 * k).toFixed(1) + ' V', high ? gold : ice, 15) +
    text(108, 320, t('Input', 'ආදානය'), ice, 12) +
    (on ? beads(base, p * 2, 2, gold, 1) + beads(load, p * 4, 6, teal, 1) : path('M318 270l16 24m0 -24l-16 24', coral, 3)) +
    resistor(220, 268, 76, 28, '4.7 kΩ') +
    text(332, 250, t('Base', 'පාදම'), ice, 11, 'end') +
    rect(462, 70, 148, 260, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    readout(104, 'LED', on ? t('On', 'දැල්වේ') : t('Off', 'නිවී ඇත'), on ? gold : slate) +
    readout(168, '330 Ω', (2.8 * k).toFixed(1) + ' V', '#fff') +
    readout(232, t('Current', 'ධාරාව'), (1000 * ledCurrent * k).toFixed(1) + ' mA', teal) +
    readout(296, t('Collector', 'සංග්‍රාහකය'), mix(5, 0.2, k).toFixed(1) + ' V', coral) +
    text(250, 392, high ? t('A small base current switches a larger collector current', 'කුඩා පාදම ධාරාවකින් විශාල සංග්‍රාහක ධාරාවක් පාලනය වේ') : t('No base drive: the LED branch stays off', 'පාදම ධාරාවක් නැත: LED ශාඛාව ක්‍රියා නොකරයි'), ice, 12)
  );
}
function dusk(t, p, shade) {
  // View "Shade" covers the sun; view "Bright" starts covered and clears.
  const cover = shade ? ease(seg(p, 0.15, 0.5)) : 1 - ease(seg(p, 0.15, 0.5)),
    sensor = mix(4.9, 6.1, cover),
    on = sensor > threshold,
    Y = (v) => 330 - (v - 4) * 80;
  return (
    bench +
    rect(24, 24, 180, 150, on ? '#22364f' : '#7fc4f2', 14, `stroke="${line}" stroke-width="2.5"`) +
    dot(84, 78, 26, '#ffe28a', `opacity="${n(1 - 0.75 * cover)}"`) +
    `<g transform="translate(${n(140 - 40 * cover)} 80)" opacity="${n(cover)}" fill="#e8f1f6" stroke="${line}" stroke-width="2"><ellipse rx="52" ry="20"/><ellipse cx="-18" cy="-14" rx="26" ry="19"/><ellipse cx="18" cy="-18" rx="30" ry="22"/></g>` +
    repeat(3, (k) => path(`M${70 + k * 24} 122l-8 44`, gold, 3, 'none', `opacity="${n(0.9 * (1 - cover))}" stroke-dasharray="6 6"`)) +
    // sensor divider
    rect(64, 196, 72, 40, '#e9c98a', 8, `stroke="${line}" stroke-width="2.5"`) +
    path('M76 216q8 -14 16 0t16 0 16 0', line, 2.5) +
    text(100, 260, 'LDR', ice, 13) +
    wire([[136, 216], [228, 216], [228, Y(sensor)]]) +
    // voltage scale with the fixed reference
    rect(228, 80, 28, 260, '#16303f', 8, `stroke="${ice}" stroke-opacity=".4" stroke-width="2"`) +
    rect(231, Y(sensor), 22, 337 - Y(sensor), on ? gold : teal, 5) +
    [4, 5, 6, 7].map((v) => path(`M256 ${Y(v)}h7`, ice, 1.5) + text(268, Y(v) + 4, v + ' V', ice, 11, 'start')).join('') +
    path(`M222 ${Y(threshold)}h46`, coral, 3) +
    text(216, Y(threshold) + 4, threshold.toFixed(1), coral, 13, 'end') +
    chip(242, 62, sensor.toFixed(1) + ' V', on ? gold : teal, 15) +
    // comparator
    wire([[256, Y(sensor)], [330, Y(sensor)], [330, 196], [360, 196]]) +
    wire([[300, 236], [360, 236]], coral) +
    `<polygon points="${pts([[360, 166], [360, 266], [450, 216]])}" fill="#16303f" stroke="${ice}" stroke-width="3" stroke-linejoin="round"/>` +
    text(374, 202, '+', ice, 16) +
    text(374, 242, '−', coral, 16) +
    wire([[450, 216], [540, 216]], on ? gold : '#587c90') +
    // street light
    path('M560 370V130q0 -34 -40 -34', line, 12) +
    path('M560 370V130q0 -34 -40 -34', '#6f8aa2', 7) +
    `<polygon points="${pts([[520, 104], [468, 330], [572, 330]])}" fill="#fff6cf" opacity="${on ? 0.32 : 0}"/>` +
    dot(520, 104, 15, on ? gold : slate, `stroke="${on ? '#fff3c4' : steel}" stroke-width="3"`) +
    path('M452 370H620', ice, 2, 'none', 'opacity=".4"') +
    chip(380, 384, `${sensor.toFixed(1)} V ${on ? '>' : '<'} ${threshold.toFixed(1)} V  →  ${on ? t('on', 'දැල්වේ') : t('off', 'නිවේ')}`, on ? gold : ice, 15)
  );
}

/* ---------- Amplify a signal without distortion ---------- */
function commonEmitter(t, p, drive) {
  // Each channel is centred on its own resting level.
  const input = drive ? mix(20, 80, ease(seg(p, 0.1, 0.6))) : 20,
    peak = (input * 0.001 * 40) / 2,
    out = (x) => clip(-peak * Math.sin(tau * x)),
    x = 3 * p,
    X = (at) => 60 + at * 124,
    inScale = drive ? 1.15 : 3.4,
    outScale = drive ? 46 : 105,
    clipping = peak > 1,
    readout = (y, label, value, color) => text(534, y, label, ice, 12) + text(534, y + 24, value, color, 19, 'middle', 750);
  return (
    bench +
    screen(44, 30, 400, 160) +
    path('M52 110h384', ice, 1, 'none', 'opacity=".3"') +
    trace((at) => (input / 2) * Math.sin(tau * at), X, (v) => 110 - v * inScale, 0, 3, x, gold) +
    text(56, 52, t('In', 'ආදානය'), gold, 13, 'start') +
    screen(44, 214, 400, 160) +
    path('M52 294h384', ice, 1, 'none', 'opacity=".3"') +
    (drive ? path(`M52 ${294 - outScale}h384M52 ${294 + outScale}h384`, coral, 1.8, 'none', 'stroke-dasharray="7 6"') + text(432, 294 - outScale - 6, '±1 V', coral, 12, 'end') : '') +
    trace(out, X, (v) => 294 - v * outScale, 0, 3, x, teal) +
    text(56, 236, t('Out', 'ප්‍රතිදානය'), teal, 13, 'start') +
    path(`M${n(X(x))} 38V366`, '#fff', 1.2, 'none', 'opacity=".45" stroke-dasharray="4 6"') +
    rect(462, 50, 148, 300, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    readout(84, t('In', 'ආදානය'), Math.round(input) + ' mVpp', gold) +
    readout(152, t('Out', 'ප්‍රතිදානය'), (2 * clip(peak)).toFixed(2) + ' Vpp', teal) +
    readout(220, t('Gain', 'ලාභය'), clipping ? '?' : '−40', '#fff') +
    chip(536, 306, clipping ? t('Clipped', 'කැපී ඇත') : t('Inverted', 'ප්‍රතිලෝමයි'), clipping ? coral : teal, 14)
  );
}
function inverting(t, p, ratio) {
  // The amplifier as a lever: the pivot is the inverting input, the arms are Rin and Rf.
  const rf = ratio ? mix(100, 47, ease(seg(p, 0.1, 0.5))) : 100,
    g = gain(rf),
    swing = Math.sin(tau * 3 * p),
    tilt = 0.105 * swing,
    px = 150,
    py = 300,
    left = [px - 40 * Math.cos(tilt), py + 40 * Math.sin(tilt)],
    right = [px + rf * 4 * Math.cos(tilt), py - rf * 4 * Math.sin(tilt)];
  return (
    bench +
    // schematic
    wire([[60, 100], [110, 100]]) +
    wire([[186, 100], [270, 100]]) +
    wire([[230, 100], [230, 46], [272, 46]]) +
    wire([[348, 46], [404, 46], [404, 100]]) +
    wire([[366, 100], [450, 100]]) +
    wire([[270, 128], [246, 128], [246, 150]]) +
    path('M234 150h24M239 157h14', ice, 2.5) +
    `<polygon points="${pts([[270, 62], [270, 144], [366, 100]])}" fill="#16303f" stroke="${ice}" stroke-width="3" stroke-linejoin="round"/>` +
    text(284, 106, '−', ice, 16) +
    text(284, 134, '+', ice, 14) +
    resistor(110, 86, 76, 28, 'Rin 10 kΩ', 11) +
    resistor(272, 32, 76, 28, `Rf ${Math.round(rf)} kΩ`, 11) +
    dot(230, 100, 5, gold) +
    dot(60, 100, 7, gold, `stroke="${line}" stroke-width="2"`) +
    dot(450, 100, 7, teal, `stroke="${line}" stroke-width="2"`) +
    text(60, 130, t('In', 'ආදානය'), gold, 13) +
    text(450, 130, t('Out', 'ප්‍රතිදානය'), teal, 13) +
    chip(548, 60, `${t('Gain', 'ලාභය')} = −Rf ÷ Rin`, ice, 12) +
    chip(548, 100, `−${Math.round(rf)} ÷ 10 = ${g.toFixed(1)}`, '#fff', 15) +
    // lever
    path('M20 300H620', ice, 1, 'none', 'opacity=".25" stroke-dasharray="4 6"') +
    path(trail([left, right]), line, 11) +
    path(trail([left, [px, py]]), gold, 6) +
    path(trail([[px, py], right]), teal, 6) +
    `<polygon points="${pts([[px, py + 4], [px - 16, py + 34], [px + 16, py + 34]])}" fill="${steel}" stroke="${line}" stroke-width="2.5" stroke-linejoin="round"/>` +
    dot(left[0], left[1], 8, gold, `stroke="${line}" stroke-width="2"`) +
    dot(right[0], right[1], 8, teal, `stroke="${line}" stroke-width="2"`) +
    text(px, py + 54, t('Pivot: inverting input', 'හැරුම: ප්‍රතිලෝම ආදානය'), ice, 12) +
    text(px - 20, py - 18, 'Rin', gold, 13) +
    text(px + rf * 2, py - 22, 'Rf', teal, 13) +
    chip(70, 222, '20 mVpp', gold, 14) +
    chip(Math.min(560, px + rf * 4), 222, Math.round(20 * Math.abs(g)) + ' mVpp', teal, 14) +
    text(320, 392, t('One end rises as the other falls: the output is inverted', 'එක් කෙළවරක් ඉහළ යන විට අනෙක පහළ යයි: ප්‍රතිදානය ප්‍රතිලෝමයි'), ice, 12)
  );
}

const scenes = {
  semiconductors: [(t, p) => diode(t, p, true), (t, p) => diode(t, p, false), transistor],
  powerSupply: [bridge, smoothing, regulator],
  lightSwitch: [(t, p) => npn(t, p, false), (t, p) => npn(t, p, true), (t, p) => dusk(t, p, false), (t, p) => dusk(t, p, true)],
  amplifiers: [(t, p) => commonEmitter(t, p, false), (t, p) => commonEmitter(t, p, true), (t, p) => inverting(t, p, false), (t, p) => inverting(t, p, true)],
};
export const analogue = (kind, i, t, p = 0.68) => defs + scenes[kind][i](t, Math.min(1, Math.max(0, p)));
