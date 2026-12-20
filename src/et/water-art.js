// Water supply theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Cut lengths, valve routes and flow rates come from the same model as the workshop jobs.
import { cut, outlets, routeText, rate, volume } from './water-state.js';
import { ice, teal, gold, panel, seg, ease, mix, n, repeat, trail, path, text, chip, beads, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  coral = '#ff7a6b',
  water = '#3fa9f5',
  foam = '#bfe6ff',
  pvc = '#e8eef2',
  fitting = '#8fa9bb';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
const board =
  '<rect width="640" height="414" fill="#10293a"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".07"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".07"/>`);
const card = (x, y, w, h) => rect(x, y, w, h, panel, 14, `stroke="${ice}" stroke-opacity=".25"`);
const bracket = (x1, x2, y, color, label) =>
  path(`M${n(x1)} ${y}H${n(x2)}M${n(x1)} ${y - 8}v16M${n(x2)} ${y - 8}v16`, color, 2.5) + chip((x1 + x2) / 2, y - 18, label, color, 14);

/* ---------- What hides inside a fitting? ---------- */
// An elbow cut open: the socket is 20 mm deep and its mouth faces the run. 1 px per mm.
const elbow = (mouth, side) =>
  path(`M${mouth} 207H${mouth + side * 46}V300`, line, 60, 'none', 'stroke-linejoin="round"') +
  path(`M${mouth} 207H${mouth + side * 46}V300`, fitting, 52, 'none', 'stroke-linejoin="round"') +
  rect(side > 0 ? mouth : mouth - 20, 189, 20, 36, '#0c2235', 0) +
  path(`M${mouth + side * 20} 195v24`, line, 3);
function span(t, p, seated) {
  const length = seated ? cut(350, 20) : 350,
    left = 145,
    right = 495,
    // The short pipe drops in, then falls out. The right one slides into both sockets.
    slide = ease(seg(p, 0.3, 0.6)),
    fall = seated ? 0 : ease(seg(p, 0.7, 0.95)),
    rightShift = seated ? 60 * (1 - ease(seg(p, 0.55, 0.8))) : 0,
    x = seated ? mix(left + 40, left - 20, ease(seg(p, 0.3, 0.55))) : left,
    y = seated ? 190 : mix(78, 190, slide) + 60 * fall,
    home = seated && p >= 0.8;
  return (
    board +
    elbow(left, -1) +
    `<g transform="translate(${n(rightShift)} 0)">${elbow(right, 1)}</g>` +
    turn(
      fall * 8,
      x + length / 2,
      y + 17,
      rect(x, y, length, 34, pvc, 4, `stroke="${line}" stroke-width="3"`) +
        path(`M${n(x + 8)} ${n(y + 9)}H${n(x + length - 8)}`, '#fff', 3, 'none', 'opacity=".7"') +
        (seated ? path(`M${n(x + 20)} ${n(y)}v34M${n(x + length - 20)} ${n(y)}v34`, coral, 4) : '') +
        text(x + length / 2, y + 23, `${length} mm`, line, 15, 'middle', 800),
    ) +
    show(seg(p, 0.05, 0.2), bracket(left, right + rightShift, 150, gold, '350 mm')) +
    path(`M${left} 236v26M${right + rightShift} 236v26`, coral, 2.5, 'none', 'stroke-dasharray="5 4"') +
    text(320, 60, seated ? t('Gap + both insertion depths', 'හිඩැස + දෙපස ඇතුළු වන දිග') : t('A pipe as long as the gap', 'හිඩැසට සමාන දිග නළයක්'), '#fff', 16) +
    (seated
      ? show(seg(p, 0.1, 0.25), chip(left - 10, 276, '20', coral, 13) + chip(right + rightShift + 10, 276, '20', coral, 13)) +
        card(170, 316, 300, 70) +
        text(320, 346, '350 + 20 + 20 = 390 mm', '#fff', 17) +
        text(320, 372, home ? t('Both marks meet the socket mouths', 'සලකුණු දෙකම සොකට් කටවල්වලට ගැළපේ') + ' ✓' : t('Red marks show the insertion depth', 'රතු සලකුණු ඇතුළු වන ගැඹුර දක්වයි'), home ? teal : coral, 12)
      : card(170, 326, 300, 60) +
        text(320, 352, p < 0.7 ? t('It only touches the socket mouths', 'එය සොකට් කටවල් ස්පර්ශ කරයි පමණි') : t('Nothing holds the ends: too short', 'අග දෙක රැඳෙන්නේ නැත: කෙටි වැඩියි'), p < 0.7 ? gold : coral, 13) +
        text(320, 374, '0 mm ' + t('inside each socket', 'එක් එක් සොකට්ටුව තුළ'), ice, 12))
  );
}
function inspect(t, p) {
  // Close-up at 6 px per mm: the socket is 20 mm deep.
  const inside = mix(15, 20, ease(seg(p, 0.5, 0.8))),
    mouth = 250,
    end = mouth + inside * 6,
    mark = end - 120,
    home = inside > 19.9;
  return (
    board +
    // cut-open socket
    rect(mouth, 100, 240, 190, fitting, 14, `stroke="${line}" stroke-width="4"`) +
    rect(mouth - 2, 136, 126, 118, '#0c2235', 0) +
    rect(mouth + 120, 150, 122, 90, '#0c2235', 0) +
    path(`M${mouth + 120} 136v14M${mouth + 120} 240v14`, line, 4) +
    text(mouth + 180, 82, t('Socket (cut open)', 'සොකට්ටුව (කපා පෙන්වා ඇත)'), ice, 13) +
    // pipe
    rect(end - 420, 138, 420, 114, pvc, 4, `stroke="${line}" stroke-width="3.5"`) +
    path(`M${n(end - 400)} 160H${n(end - 12)}`, '#fff', 5, 'none', 'opacity=".7"') +
    path(`M${n(mark)} 138v114`, coral, 6) +
    text(mark - 12, 204, t('Depth mark', 'ගැඹුරු සලකුණ'), line, 14, 'end', 800) +
    path(`M${mouth} 96V300`, home ? teal : gold, 2.5, 'none', 'stroke-dasharray="7 6"') +
    text(mouth, 322, t('Socket mouth', 'සොකට් කට'), home ? teal : gold, 13) +
    (home ? '' : bracket(mark, mouth, 118, coral, `${(20 - inside).toFixed(0)} mm`)) +
    path(`M${mouth} 274H${n(end)}M${mouth} 266v16M${n(end)} 266v16`, '#fff', 2.5) +
    text((mouth + end) / 2, 296 + 8, `${inside.toFixed(0)} mm`, '#fff', 14) +
    (home ? '' : path(`M60 116h46m-12 -9l12 9 -12 9`, gold, 4, 'none', `opacity="${n(seg(p, 0.35, 0.5))}"`)) +
    card(150, 336, 340, 58) +
    text(320, 360, `${t('Inside the socket', 'සොකට්ටුව තුළ')}: ${inside.toFixed(0)} / 20 mm`, '#fff', 15) +
    text(320, 382, home ? t('Mark at the socket edge: fully seated', 'සලකුණ සොකට් දාරයේ: නිසි ලෙස සවි වී ඇත') + ' ✓' : t('A gap at the mark: push the pipe home', 'සලකුණ ළඟ හිඩැසක්: නළය තවත් ඇතුළට තල්ලු කරන්න'), home ? teal : coral, 12)
  );
}

/* ---------- One supply, two outlets ---------- */
function branch(i, t, p) {
  // Valve bits: A = 1 (before the tee), B = 2 (tap), C = 4 (shower).
  const closing = ease(seg(p, 0.22, 0.36)),
    mask = i === 0 || p < 0.3 ? 7 : i === 1 ? 5 : 6,
    { tap, shower } = outlets(mask),
    supply = (mask & 1) > 0,
    run = (list, flowing, wet = true) => path(trail(list), line, 26) + path(trail(list), fitting, 20) + path(trail(list), wet ? (flowing ? water : '#2b6f9e') : '#0c2235', 12) + (flowing ? beads(list, p * 6, 3, foam, 1) : ''),
    valve = (x, y, name, shut) =>
      rect(x - 22, y - 18, 44, 36, '#6f8aa2', 8, `stroke="${line}" stroke-width="3"`) +
      turn(90 * shut, x, y, rect(x - 30, y - 6, 60, 12, shut > 0.5 ? coral : teal, 6, `stroke="${line}" stroke-width="2.5"`)) +
      dot(x, y, 5, line) +
      chip(x, y - 40, `${name} · ${shut > 0.5 ? t('closed', 'වසා ඇත') : t('open', 'විවෘතයි')}`, shut > 0.5 ? coral : teal, 12),
    shut = (bit) => (i === 1 && bit === 2) || (i === 2 && bit === 1) ? closing : 0;
  return (
    board +
    run([[30, 180], [150, 180]], supply && (tap || shower)) +
    run([[150, 180], [280, 180]], tap || shower) +
    run([[280, 180], [280, 90], [400, 90]], tap) +
    run([[400, 90], [540, 90], [540, 118]], tap) +
    run([[280, 180], [280, 270], [400, 270]], shower) +
    run([[400, 270], [540, 270], [540, 292]], shower) +
    dot(280, 180, 18, fitting, `stroke="${line}" stroke-width="3"`) +
    text(280, 185, 'T', line, 14, 'middle', 800) +
    valve(150, 180, 'A', shut(1)) +
    valve(400, 90, 'B', shut(2)) +
    valve(400, 270, 'C', shut(4)) +
    // tap and basin
    (tap ? path('M540 122V160', water, 7) + repeat(3, (k) => dot(540 + (k - 1) * 9, 162 - ((p * 300 + k * 9) % 14), 2.5, foam)) : '') +
    path('M512 160q28 26 56 0', steel, 4, '#16303f') +
    text(600, 96, t('Tap', 'කරාමය'), tap ? foam : slate, 14) +
    // shower head and spray
    path('M518 294h44l8 12h-60Z', steel, 3, '#6f8aa2', 'stroke-linejoin="round"') +
    (shower ? repeat(5, (k) => path(`M${522 + k * 9} 308l${(k - 2) * 7} 74`, water, 2.5, 'none', `stroke-dasharray="9 8" stroke-dashoffset="${n(-p * 400 - k * 5)}"`)) : '') +
    text(606, 276, t('Shower', 'ජල මල'), shower ? foam : slate, 14) +
    text(56, 150, t('Supply', 'සැපයුම'), ice, 13) +
    card(30, 300, 340, 84) +
    text(200, 330, routeText(mask, t), tap || shower ? teal : coral, 19, 'middle', 800) +
    text(
      200,
      360,
      i === 0 ? 'A → B   ·   A → C' : mask === 7 ? t('All three valves are open', 'කපාට තුනම විවෘතයි') : i === 1 ? t('B is closed. The tee still feeds C.', 'B වසා ඇත. ටී සන්ධියෙන් C වෙත ජලය යයි.') : t('A is before the split: both paths stop', 'A ඇත්තේ බෙදීමට පෙරයි: මාර්ග දෙකම නවතී'),
      ice,
      12,
    )
  );
}

/* ---------- How fast does it fill? ---------- */
function collect(seconds, t, p, compare) {
  const fill = seg(p, 0.08, 0.72),
    elapsed = seconds * fill,
    litres = volume * fill,
    flow = rate(seconds),
    done = fill >= 1,
    wide = flow * 1.6,
    Y = (l) => 350 - l * 120;
  return (
    board +
    // tap
    path('M70 70h120v40', line, 26, 'none', 'stroke-linejoin="round"') +
    path('M70 70h120v40', '#8fa9bb', 20, 'none', 'stroke-linejoin="round"') +
    rect(150, 40, 56, 14, done ? coral : teal, 7, `stroke="${line}" stroke-width="2.5"`) +
    (done ? '' : path(`M190 120V${n(Y(litres))}`, water, wide) + path(`M190 120V${n(Y(litres))}`, foam, wide / 3, 'none', `stroke-dasharray="12 10" stroke-dashoffset="${n(-p * 500)}"`)) +
    // measuring jug
    rect(124, Y(litres), 132, 350 - Y(litres), water, 3) +
    (done ? '' : repeat(4, (k) => dot(160 + k * 20, Y(litres) + 6 + ((p * 200 + k * 13) % 10), 3, foam))) +
    path(`M120 ${Y(1.8)}V354H260V${Y(1.8)}`, line, 9, 'none', 'stroke-linejoin="round"') +
    path(`M120 ${Y(1.8)}V354H260V${Y(1.8)}`, steel, 4, 'none', 'stroke-linejoin="round"') +
    [0.5, 1, 1.5].map((l) => path(`M260 ${Y(l)}h${l === 1.5 ? 26 : 14}`, l === 1.5 ? gold : steel, l === 1.5 ? 3 : 2) + text(292, Y(l) + 5, l.toFixed(1) + ' L', l === 1.5 ? gold : ice, 12, 'start')).join('') +
    text(190, 388, `${litres.toFixed(2)} L`, '#fff', 17) +
    // stopwatch
    dot(440, 120, 62, '#16303f', `stroke="${steel}" stroke-width="5"`) +
    path('M440 52v-12M424 40h32', steel, 5) +
    repeat(12, (k) => turn(k * 30, 440, 120, path('M440 66v8', ice, 2))) +
    turn((elapsed / 30) * 360, 440, 120, path('M440 120V72', coral, 4)) +
    dot(440, 120, 6, coral) +
    text(440, 212, elapsed.toFixed(1) + ' s', done ? teal : '#fff', 24, 'middle', 800) +
    card(340, 236, 280, compare ? 150 : 110) +
    text(480, 264, t('Litres ÷ seconds × 60', 'ලීටර ÷ තත්පර × 60'), ice, 13) +
    show(done ? seg(p, 0.74, 0.8) : 0, text(480, 296, `${volume.toFixed(2)} ÷ ${seconds} × 60`, '#fff', 16) + text(480, 328, `= ${flow.toFixed(0)} L/min`, teal, 22, 'middle', 800)) +
    (compare
      ? show(
          seg(p, 0.84, 0.92),
          rect(360, 344, 240 * (rate(15) / 6), 9, slate, 4) + rect(360, 344, 240 * (flow / 6), 9, teal, 4) + text(480, 374, `(${rate(15)} − ${flow}) × 5 min = ${(rate(15) - flow) * 5} L ` + t('saved', 'ඉතිරි වේ'), gold, 13),
        )
      : '')
  );
}

const scenes = {
  pipeFit: [(i, t, p) => span(t, p, false), (i, t, p) => span(t, p, true), (i, t, p) => inspect(t, p)],
  branch: [branch, branch, branch],
  collection: [(i, t, p) => collect(15, t, p, false), (i, t, p) => collect(22.5, t, p, true)],
};
export const waterScene = (kind, i, t, p = 0.68) => defs + scenes[kind][i](i, t, Math.min(1, Math.max(0, p)));
