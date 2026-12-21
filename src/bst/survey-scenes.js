// Workshop 2 · Land surveying. Each diagram is a pure function of the demo position f (0 to 1).
// The figures are original worked examples. They differ from the practical questions on purpose.
import {
  ice, teal, gold, seg, ease, mix, n, repeat, path, text, chip,
  line, steel, coral, leaf, earth, rect, dot, show, at, board, card, outline,
} from './scene-kit.js';

const white = '#fff4da',
  red = '#de533a';
// A levelling staff standing on the ground, striped every half metre.
const staff = (x, groundY, metres, scale) =>
  rect(x - 7, groundY - metres * scale, 14, metres * scale, white, 2, outline) +
  repeat(Math.ceil(metres), (k) => rect(x - 5.5, groundY - (k + 0.5) * scale, 11, scale / 2, red, 0));
// A level on its tripod. look runs from -1 (telescope faces left) to 1 (faces right).
const level = (x, groundY, sightY, look) =>
  path(`M${x} ${sightY + 16}L${x - 24} ${n(groundY)}M${x} ${sightY + 16}L${x + 24} ${n(groundY + 4)}M${x} ${sightY + 16}V${n(groundY)}`, line, 7) +
  path(`M${x} ${sightY + 16}L${x - 24} ${n(groundY)}M${x} ${sightY + 16}L${x + 24} ${n(groundY + 4)}M${x} ${sightY + 16}V${n(groundY)}`, '#d8b378', 3.5) +
  rect(x - 12, sightY + 6, 24, 12, '#1c7a72', 4, outline) +
  rect(x - 8 - 22 * Math.abs(look), sightY - 8, 16 + 44 * Math.abs(look), 16, gold, 6, outline) +
  dot(x + 30 * look, sightY, 5 + 2 * Math.abs(look), '#bfe6ff', outline);
const sight = (x1, x2, y) => path(`M${n(x1)} ${y}H${n(x2)}`, coral, 2.5, 'none', 'stroke-dasharray="9 6"');
// Soil below a ground line.
const ground = (points) =>
  `<path d="M${points.map(([x, y]) => `${x} ${y}`).join('L')}L640 488H0Z" fill="${earth}" opacity=".55"/>` +
  path('M' + points.map(([x, y]) => `${x} ${y}`).join('L'), leaf, 5);
const reading = (x, y, value, color = '#fff') => dot(x, y, 5, coral, outline) + chip(x, y - 22, value, color, 13);

/* ---------- Workshop overview ---------- */
function setup(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    // The telescope swings from the rear staff to the front staff.
    look = b > 0 || c > 0 ? mix(-1, 1, ease(seg(b, 0.2, 0.8))) : -1,
    reach = b > 0 || c > 0 ? 1 : 0,
    left = look < 0 ? mix(320, 130, -look * reach) : 320,
    right = look > 0 ? mix(320, 510, look * reach) : 320;
  return (
    board +
    ground([[0, 376], [130, 370], [320, 345], [510, 310], [640, 300]]) +
    staff(130, 370, 4, 40) +
    staff(510, 310, 4, 40) +
    show(seg(a, 0, 0.4) + b + c, chip(130, 188, t('Rear staff', 'පසුපස ස්ටාෆ්'), ice, 13)) +
    show(seg(a, 0.45, 0.85) + b + c, chip(510, 128, t('Front staff', 'ඉදිරි ස්ටාෆ්'), ice, 13)) +
    (a < 0.4 && b === 0 && c === 0 ? rect(116, 204, 28, 172, 'none', 8, `stroke="${gold}" stroke-width="3"`) : '') +
    (a >= 0.45 && a < 0.9 && b === 0 ? rect(496, 144, 28, 172, 'none', 8, `stroke="${gold}" stroke-width="3"`) : '') +
    show(reach, sight(left, right, 250)) +
    level(320, 345, 250, look) +
    text(320, 222, t('Level', 'ලෙවලය'), ice, 13) +
    show(b + c, path('M60 250H580', ice, 1.2, 'none', 'stroke-dasharray="3 7" opacity=".5"') + text(628, 268, t('horizontal', 'තිරස්'), ice, 11, 'end')) +
    show(seg(c, 0, 0.25), reading(130, 250, '3.0 m')) +
    show(seg(c, 0.25, 0.5), reading(510, 250, '1.5 m')) +
    card(40, 412, 560, 56) +
    text(
      320,
      446,
      c > 0.5
        ? t('Larger reading 3.0 m: the rear staff stands on lower ground', 'වැඩි පාඨාංකය 3.0 m: පසුපස ස්ටාෆ් එක පහත් බිමක ඇත')
        : b > 0
          ? t('The tripod stays put. Only the telescope turns.', 'ත්‍රිපාදය චලනය නොවේ. හැරෙන්නේ දුරේක්ෂය පමණි.')
          : t('One staff behind the level, one ahead', 'ලෙවලයට පසුපසින් එකක්, ඉදිරියෙන් එකක්'),
      c > 0.5 ? teal : ice,
      14,
    )
  );
}

/* ---------- 5 · Gradient between two points ---------- */
function gradient(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    look = mix(-1, 1, ease(seg(a, 0.4, 0.6))),
    left = mix(320, 110, ease(seg(a, 0, 0.3))),
    right = mix(320, 530, ease(seg(a, 0.6, 0.9)));
  return (
    board +
    ground([[0, 322], [110, 305], [320, 275], [530, 245], [640, 230]]) +
    staff(110, 305, 3, 50) +
    staff(530, 245, 3, 50) +
    sight(left, right, 200) +
    level(320, 275, 200, look) +
    text(110, 330, 'A', gold, 16, 'middle', 800) +
    text(506, 274, 'B', gold, 16, 'middle', 800) +
    show(seg(a, 0.3, 0.4) + b + c, reading(110, 200, '2.1 m')) +
    show(seg(a, 0.9, 1) + b + c, reading(530, 200, '0.9 m')) +
    // rise and horizontal distance
    show(seg(b, 0.45, 0.7) + c, path('M110 305H530', gold, 3, 'none', 'stroke-dasharray="10 6"') + path('M110 297v16M530 297v16', gold, 3) + chip(320, 322, `20 m · ${t('horizontal', 'තිරස්')}`, gold, 13)) +
    show(seg(b, 0, 0.3) + c, path('M530 305V245', teal, 4) + path('M522 305h16M522 245h16', teal, 3) + chip(578, 276, '1.2 m', teal, 13)) +
    show(c, `<path d="M110 305H530V245Z" fill="${teal}" opacity=".18"/>`) +
    card(40, 372, 560, 100) +
    text(320, 404, b > 0 || c > 0 ? `${t('Rise', 'උසේ වෙනස')} = 2.1 − 0.9 = 1.2 m` : t('Both readings come from the same line of sight', 'පාඨාංක දෙකම එකම දෘෂ්ටි රේඛාවෙන් ලැබේ'), '#fff', 15) +
    show(seg(c, 0.15, 0.4), text(320, 432, '1.2 ÷ 20 × 100', '#fff', 15)) +
    show(seg(c, 0.5, 0.7), text(320, 460, `= 6 %  ·  ${t('6 m up for every 100 m along', 'තිරස් මීටර් 100 කට මීටර් 6 ක් ඉහළට')}`, teal, 15, 'middle', 800)) +
    text(628, 26, t('Heights are drawn taller than scale', 'උස පරිමාණයට වඩා විශාල කර ඇත'), ice, 10, 'end')
  );
}

/* ---------- 6 · Area from a chain survey ---------- */
function chain(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    // Plan view at 17.5 px per metre. Base AB is 24 m. The offset to C is 10 m, 9 m along the chain.
    A = [110, 350],
    B = [530, 350],
    D = [267.5, 350],
    C = [267.5, 175],
    laid = mix(A[0], B[0], ease(seg(a, 0.1, 0.9))),
    offset = mix(D[1], C[1], ease(seg(b, 0.25, 0.85)));
  return (
    board +
    `<path d="M${A}L${B}L${C}Z" fill="${leaf}" opacity="${n(0.2 + 0.25 * c)}"/>` +
    path(`M${A}L${B}L${C}Z`, leaf, 3) +
    // the matching rectangle
    show(seg(c, 0.1, 0.4), path(`M${A[0]} ${C[1]}H${B[0]}V${B[1]}M${A[0]} ${C[1]}V${A[1]}`, ice, 2.5, 'none', 'stroke-dasharray="8 6"')) +
    // chain along the base
    path(`M${A[0]} 350H${n(laid)}`, line, 9) +
    path(`M${A[0]} 350H${n(laid)}`, steel, 5, 'none', 'stroke-dasharray="12 5"') +
    show(seg(a, 0.9, 1) + b + c, path('M110 384H530M110 376v16M530 376v16', gold, 2.5) + chip(320, 400, '24 m', gold, 14)) +
    // offset at a right angle
    (b > 0 || c > 0
      ? path(`M267.5 350V${n(offset)}`, coral, 4) +
        path('M267.5 334h16v16', coral, 2.5) +
        show(seg(b, 0.85, 1) + c, chip(312, 262, '10 m', coral, 14))
      : '') +
    [
      [A, 'A', -18, 10],
      [B, 'B', 18, 10],
      [C, 'C', 0, -22],
    ]
      .map(([[x, y], name, dx, dy]) => dot(x, y, 8, red, outline) + text(x + dx, y + dy + 5, name, '#fff', 16, 'middle', 800))
      .join('') +
    text(320, 40, t('Plan view of the plot', 'බිමේ සැලැස්ම (ඉහළින් බැලූ විට)'), ice, 14) +
    path('M590 96V52m-9 14l9 -14 9 14', ice, 3) +
    text(590, 116, 'N', ice, 13, 'middle', 800) +
    card(40, 424, 560, 50) +
    text(
      320,
      455,
      c > 0.4
        ? `24 × 10 ÷ 2 = 120 m²`
        : c > 0
          ? t('Rectangle: 24 × 10 = 240 m²', 'සෘජුකෝණාස්‍රය: 24 × 10 = 240 m²')
          : b > 0
            ? t('The offset meets the chain at 90°', 'ලම්බ දුර දම්වැල හා 90° ක් සාදයි')
            : t('Baseline A to B', 'පාද රේඛාව A සිට B දක්වා'),
      c > 0.4 ? teal : ice,
      c > 0.4 ? 19 : 14,
      'middle',
      c > 0.4 ? 800 : 500,
    )
  );
}

/* ---------- 7 · Levels of several points ---------- */
const spots = [
  ['BM', 110, 245, '1.5', '100.0'],
  ['P', 420, 285, '2.3', '99.2'],
  ['Q', 560, 210, '0.8', '100.7'],
];
function levels(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    // One staff is carried from the benchmark to P and then to Q.
    hop = (u) => ease(seg(u, 0, 0.4)),
    x = c > 0 ? mix(420, 560, hop(c)) : b > 0 ? mix(110, 420, hop(b)) : 110,
    y = (c > 0 ? mix(285, 210, hop(c)) : b > 0 ? mix(245, 285, hop(b)) : 245) - 40 * Math.sin(Math.PI * (c > 0 ? hop(c) : hop(b))),
    look = b > 0 || c > 0 ? mix(-1, 1, ease(seg(b, 0, 0.4))) : -1,
    seen = [seg(a, 0.3, 0.5), seg(b, 0.45, 0.65), seg(c, 0.45, 0.65)],
    found = [1, seg(b, 0.75, 0.95), seg(c, 0.75, 0.95)],
    known = a >= 0.8 || b > 0 || c > 0;
  return (
    board +
    ground([[0, 252], [110, 245], [260, 258], [420, 285], [500, 250], [560, 210], [640, 200]]) +
    sight(60, 610, 170) +
    show(known ? 1 : 0, chip(236, 148, `${t('Line of sight', 'දෘෂ්ටි රේඛාව')} 101.5 m`, coral, 13)) +
    level(260, 258, 170, look) +
    staff(x, y, 3, 50) +
    spots
      .map(([name, sx, sy, staffReading, value], k) => {
        const here = k === 0 ? b === 0 && c === 0 : k === 1 ? b > 0.4 && c === 0 : c > 0.4;
        return (
          dot(sx, sy, 6, gold, outline) +
          text(sx + (k === 0 ? -26 : 24), sy + 22, name, gold, 14, 'middle', 800) +
          (here ? show(seen[k], reading(sx, 170, staffReading + ' m')) : '') +
          show(found[k] + (k === 1 ? c : 0), chip(sx, sy + 46, value + ' m', k === 0 ? gold : teal, 13))
        );
      })
      .join('') +
    // booking table
    card(40, 348, 560, 126) +
    text(120, 374, t('Point', 'ලක්ෂ්‍යය'), gold, 12, 'middle', 800) +
    text(250, 374, t('Staff reading', 'ස්ටාෆ් පාඨාංකය'), gold, 12, 'middle', 800) +
    text(450, 374, t('Level', 'මට්ටම'), gold, 12, 'middle', 800) +
    path('M56 382H584', ice, 1.2, 'none', 'opacity=".3"') +
    spots
      .map(([name, , , staffReading, value], k) => {
        const yy = 404 + k * 26,
          sum = k === 0 ? `${value} m (${t('known', 'දන්නා අගය')})` : `101.5 − ${staffReading} = ${value} m`;
        return (
          text(120, yy, name, '#fff', 14, 'middle', 800) +
          show(seen[k] + (k < 2 ? (k === 0 ? b + c : c) : 0), text(250, yy, staffReading + ' m', '#fff', 14)) +
          show(found[k] + (k === 1 ? c : 0), text(450, yy, sum, k === 0 ? ice : teal, 14))
        );
      })
      .join('') +
    show(seg(a, 0.6, 0.8) + b + c, text(320, 40, '100.0 + 1.5 = 101.5 m', '#fff', 16) + text(320, 62, t('known level + staff reading', 'දන්නා මට්ටම + ස්ටාෆ් පාඨාංකය'), ice, 12)) +
    text(110, 84, a < 0.6 && b === 0 && c === 0 ? t('BM: a point of known level', 'BM: මට්ටම දන්නා ලක්ෂ්‍යයකි') : '', ice, 12)
  );
}

// Job id, then its diagram. Entry 0 is the workshop overview, which keeps the zone's own captions.
export const survey = {
  0: { draw: setup },
  5: {
    draw: gradient,
    steps: [
      'Read both staffs along the same horizontal line of sight.~එකම තිරස් දෘෂ්ටි රේඛාවෙන් ස්ටාෆ් දෙකම කියවන්න.',
      'The difference between the readings is the rise. Measure the distance horizontally.~පාඨාංක දෙකේ වෙනස උසේ වෙනසයි. දුර තිරස්ව මනින්න.',
      'Gradient = rise ÷ horizontal distance × 100.~බෑවුම = උසේ වෙනස ÷ තිරස් දුර × 100.',
    ],
  },
  6: {
    draw: chain,
    steps: [
      'Stretch the chain along one side of the plot. This is the baseline.~බිමේ එක් පැත්තක් දිගේ දම්වැල අදින්න. මෙය පාද රේඛාවයි.',
      'Measure the offset to the far corner at a right angle to the chain.~දම්වැලට ලම්බව ඈත කෙළවරට ඇති දුර මනින්න.',
      'The triangle is half of the rectangle with the same base and height.~ත්‍රිකෝණය එම පාදය හා උස ඇති සෘජුකෝණාස්‍රයෙන් අඩකි.',
    ],
  },
  7: {
    draw: levels,
    steps: [
      'Hold the staff on a point of known level. Add its reading to find the line of sight.~මට්ටම දන්නා ලක්ෂ්‍යයක ස්ටාෆ් එක තබන්න. එහි පාඨාංකය එකතු කර දෘෂ්ටි රේඛාවේ උස සොයන්න.',
      'Move the staff to a new point. Subtract its reading from the line of sight.~ස්ටාෆ් එක නව ලක්ෂ්‍යයකට ගෙන යන්න. එහි පාඨාංකය දෘෂ්ටි රේඛාවේ උසින් අඩු කරන්න.',
      'Repeat at each point. A smaller reading means higher ground.~එක් එක් ලක්ෂ්‍යයේ මෙය නැවත කරන්න. අඩු පාඨාංකය උස් බිමක් දක්වයි.',
    ],
  },
};
