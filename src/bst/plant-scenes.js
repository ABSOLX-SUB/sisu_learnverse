// Workshop 4 · Plant propagation. Each diagram is a pure function of the demo position f (0 to 1).
// The figures are original worked examples. They differ from the practical questions on purpose.
import {
  ice, teal, gold, seg, ease, mix, n, repeat, path, text, chip,
  line, steel, coral, water, leaf, earth, rect, dot, show, turn, at, board, card, outline,
} from './scene-kit.js';

const bark = '#7a5234',
  wood = '#e6cfa3',
  root = '#f4e6c8',
  paper = '#f1e7d3',
  pale = '#c9b458';
const blade = (x, y, angle, size = 1, color = leaf) =>
  turn(angle, x, y, `<ellipse cx="${n(x + 14 * size)}" cy="${n(y)}" rx="${n(14 * size)}" ry="${n(6.5 * size)}" fill="${color}" ${outline}/>`);
// A seedling of height h growing up from (x, y).
const sprout = (x, y, h, color = leaf) =>
  h < 1
    ? ''
    : path(`M${n(x)} ${n(y)}v${n(-h)}`, color, 4) +
      (h > 8 ? blade(x, y - h, -35, Math.min(1, h / 45), color) + blade(x, y - h, -145, Math.min(1, h / 45), color) : '');
const stem = (x, y1, y2, w, color = bark) => path(`M${x} ${n(y1)}V${n(y2)}`, line, w + 6) + path(`M${x} ${n(y1)}V${n(y2)}`, color, w);
const note = (text3, tone = ice) => card(40, 430, 560, 44) + text(320, 457, text3, tone, 14);

/* ---------- Workshop overview ---------- */
const heights = [3, 5, 4, 6, 2];
function seedlings(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2);
  return (
    board +
    rect(60, 340, 520, 64, earth, 10, outline) +
    heights
      .map((cm, i) => {
        const x = 130 + i * 95,
          h = cm * 24 * (0.35 + 0.65 * ease(b));
        return (
          sprout(x, 340, h) +
          (b === 0 && c === 0 && Math.min(4, Math.floor(a * 5)) === i ? dot(x, 340 - h, 22, 'none', `stroke="${gold}" stroke-width="3"`) : '') +
          show(seg(c, 0.2 + i * 0.12, 0.35 + i * 0.12), chip(x, 340 - h - 30, cm + ' cm', cm === 6 ? teal : ice, 13))
        );
      })
      .join('') +
    show(c * 4, path('M60 340H580', gold, 3, 'none', 'stroke-dasharray="10 6"') + text(586, 334, t('baseline', 'පදනම් රේඛාව'), gold, 12, 'end', 800)) +
    show(c * 4, rect(72, 172, 16, 168, paper, 3, outline) + repeat(8, (k) => path(`M72 ${340 - k * 24}h${k % 2 ? 7 : 11}`, line, 2))) +
    text(320, 384, t('Growing medium', 'වගා මාධ්‍යය'), ice, 13) +
    note(
      c > 0.85
        ? t('Measured from one baseline, the tallest is 6 cm', 'එකම පදනමකින් මැන්න විට උසම පැළය 6 cm වේ')
        : c > 0
          ? t('Measure each one from the surface of the medium', 'එක් එක් පැළය මාධ්‍යයේ මතුපිට සිට මනින්න')
          : b > 0
            ? t('The shoot tips rise at different rates', 'රිකිලි අග වෙනස් වේගවලින් ඉහළ යයි')
            : t('Five seedlings above the medium', 'මාධ්‍යයට ඉහළින් පැළ පහක්'),
      c > 0.85 ? teal : ice,
    )
  );
}

/* ---------- 11 · Air layering ---------- */
function airLayer(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    gap = 16 * ease(seg(a, 0.3, 0.8)),
    ball = ease(seg(b, 0, 0.4)),
    wrap = seg(b, 0.5, 0.9),
    grow = ease(seg(c, 0, 0.7));
  return (
    board +
    // branch: pale wood inside, bark outside with a ring removed
    stem(220, 480, 60, 14, wood) +
    path(`M220 480V${n(266 + gap)}`, bark, 26) +
    path(`M220 ${n(266 - gap)}V60`, bark, 26) +
    [-1, 1].map((s) => repeat(4, (k) => blade(220 + 12 * s, 80 + k * 34, s > 0 ? -30 : -150, 1.2))).join('') +
    // water still rises in the wood
    repeat(6, (k) => dot(220, 470 - ((f * 500 + k * 68) % 400), 3.5, water)) +
    // food made in the leaves travels down the bark and stops at the ring
    show(b + c, repeat(5, (k) => dot(220 + (k % 2 ? 9 : -9), 90 + ((f * 420 + k * 34) % (160 - gap)), 3, gold))) +
    (a > 0.1 && a < 0.8 ? path(`M${n(250 + 6 * Math.sin(a * 30))} ${n(258 + gap)}l34 -10l-4 12Z`, line, 2, steel) : '') +
    // moist medium and wrap
    show(ball, `<ellipse cx="220" cy="264" rx="${n(58 * ball)}" ry="${n(50 * ball)}" fill="#6d4630" opacity=".92"/>`) +
    repeat(5, (k) => {
      const side = k % 2 ? 1 : -1,
        reach = (16 + k * 7) * grow;
      return path(`M${220 + side * 8} ${n(266 - gap)}q${n(side * reach)} ${n(reach * 0.4)} ${n(side * reach * 1.2)} ${n(reach * 1.1 + 6 * grow)}`, root, 3);
    }) +
    show(wrap, `<ellipse cx="220" cy="264" rx="60" ry="52" fill="${ice}" fill-opacity=".12" stroke="${ice}" stroke-width="2.5"/>` + path('M204 213h32M204 315h32', coral, 5)) +
    show(seg(c, 0.75, 0.95), path('M160 338H280', coral, 3, 'none', 'stroke-dasharray="8 6"') + chip(338, 338, t('Cut here', 'මෙතැනින් කපන්න'), coral, 13)) +
    // labels
    show(seg(a, 0.8, 1) * (1 - ball), path('M246 266h60', ice, 2) + chip(392, 266, t('Ring of bark removed', 'පොතු වළල්ල ඉවත් කළා'), ice, 13)) +
    show(b + c, chip(460, 130, t('Food from the leaves', 'පත්‍රවලින් එන ආහාර'), gold, 13) + chip(460, 162, t('stops at the ring', 'වළල්ලෙන් නවතී'), gold, 13)) +
    chip(460, 400, t('Water from the parent', 'මව් ශාකයෙන් ජලය'), water, 13) +
    show(wrap * (1 - c), chip(392, 264, t('Moist medium, wrapped', 'ඔතන ලද තෙත් මාධ්‍යය'), ice, 13)) +
    show(seg(c, 0.4, 0.7), chip(400, 250, t('New roots', 'නව මුල්'), teal, 13)) +
    text(104, 470, `↓ ${t('parent plant', 'මව් ශාකය')}`, ice, 13)
  );
}

/* ---------- 12 · Tissue culture ---------- */
function culture(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    hop = (u, from, to, lift) => [mix(from[0], to[0], ease(u)), mix(from[1], to[1], ease(u)) - lift * Math.sin(Math.PI * ease(u))],
    [x, y] = b > 0 || c > 0 ? hop(seg(b, 0.1, 0.6), [250, 366], [470, 334], 150) : hop(seg(a, 0.35, 0.85), [116, 236], [250, 366], 90),
    lid = mix(120, 190, ease(seg(b, 0.7, 1))),
    callus = ease(seg(c, 0, 0.3)),
    shoot = 76 * ease(seg(c, 0.3, 0.85)),
    roots = ease(seg(c, 0.5, 1));
  return (
    board +
    path('M30 404H610', steel, 4) +
    // mother plant
    path('M60 400l10 -56h60l10 56Z', line, 3, '#b5653a', 'stroke-linejoin="round"') +
    stem(100, 344, 200, 6, leaf) +
    blade(100, 300, -20, 1.5) + blade(100, 270, -160, 1.5) + blade(100, 236, -25, 1.4) + blade(100, 210, -150, 1.3) +
    text(100, 176, t('Mother plant', 'මව් ශාකය'), ice, 13) +
    (a > 0.05 && a < 0.35 ? path(`M${n(150 - a * 60)} 214l34 -18l-6 14Z`, line, 2, steel) : '') +
    // cleaning solution
    rect(213, 330, 74, 67, '#bfe6ff', 3, 'opacity=".8"') +
    path('M210 300V400H290V300', line, 8, 'none', 'stroke-linejoin="round"') +
    path('M210 300V400H290V300', steel, 3.5, 'none', 'stroke-linejoin="round"') +
    text(250, 284, t('Clean the surface', 'මතුපිට පිරිසිදු කරන්න'), ice, 12) +
    // culture jar with nutrient medium
    rect(403, 344, 134, 53, '#e8c66a', 3) +
    path('M400 200V400H540V200', line, 8, 'none', 'stroke-linejoin="round"') +
    path('M400 200V400H540V200', steel, 3.5, 'none', 'stroke-linejoin="round"') +
    rect(392, lid, 156, 16, '#35606a', 6, outline) +
    text(470, 390, t('Nutrient medium', 'පෝෂක මාධ්‍යය'), line, 12, 'middle', 800) +
    // explant, then callus, shoot and roots
    repeat(3, (k) => path(`M${470 + (k - 1) * 9} 344q${(k - 1) * 14} ${n(22 * roots)} ${(k - 1) * 10} ${n(42 * roots)}`, root, 3)) +
    sprout(470, 336, shoot) +
    (c > 0 ? dot(470, 338, 7 + 6 * callus, '#a9c96a', outline) : rect(x - 7, y - 7, 14, 14, leaf, 3, outline)) +
    show(seg(a, 0.35, 0.5) * (1 - seg(b, 0.6, 0.8)), chip(x, y - 26, t('Explant', 'ශාක කොටස'), ice, 12)) +
    show(seg(c, 0.85, 1), chip(470, 226, t('Plantlet', 'කුඩා පැළය'), teal, 13)) +
    show(b * (1 - c), chip(470, 96, t('Keep everything sterile', 'සියල්ල ජීවාණුහරිතව තබන්න'), coral, 13)) +
    note(
      c > 0.85
        ? t('Shoot above the medium, roots inside it', 'රිකිල්ල මාධ්‍යයට ඉහළින්, මුල් එය තුළ')
        : c > 0
          ? t('Cells divide into a callus, then organs form', 'සෛල බෙදී කැලස් සෑදී, පසුව අවයව සෑදේ')
          : b > 0
            ? t('The medium supplies sugar, minerals and hormones', 'මාධ්‍යයෙන් සීනි, ඛනිජ හා හෝමෝන ලැබේ')
            : t('A small piece is enough to grow a whole plant', 'සම්පූර්ණ ශාකයක් වැවීමට කුඩා කොටසක් ප්‍රමාණවත්ය'),
      c > 0.85 ? teal : ice,
    )
  );
}

/* ---------- 13 · Bud grafting ---------- */
function budding(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    open = ease(seg(a, 0.3, 0.5)) - 0.75 * ease(seg(b, 0.6, 0.9)),
    // The bud shield leaves the bud wood, then slides into the T cut.
    x = b > 0 || c > 0 ? mix(330, 200, ease(seg(b, 0.1, 0.6))) : mix(430, 330, ease(seg(a, 0.55, 0.95))),
    y = b > 0 || c > 0 ? mix(240, 272, ease(seg(b, 0.1, 0.6))) : mix(226, 240, ease(seg(a, 0.55, 0.95))),
    taken = a > 0.55 || b > 0 || c > 0,
    top = 1 - ease(seg(c, 0.45, 0.7)),
    shoot = 84 * ease(seg(c, 0.55, 1));
  return (
    board +
    // rootstock
    show(top, stem(200, 180, 70, 24) + blade(212, 110, -30, 1.3) + blade(188, 140, -150, 1.3)) +
    stem(200, 470, 180, 24) +
    show(seg(c, 0.4, 0.5), path('M170 180h60', coral, 3, 'none', 'stroke-dasharray="7 5"')) +
    show(open, rect(194 - 5 * open, 244, 12 + 10 * open, 58, wood, 3)) +
    show(seg(a, 0, 0.3) + b + c, path('M186 244h28M200 244v58', line, 3)) +
    // bud wood from the chosen plant
    turn(8, 430, 220, stem(430, 340, 100, 16, '#8a6a3c') + [150, 226, 300].map((yy, k) => (k === 1 && taken ? rect(424, yy - 22, 12, 44, wood, 4) : dot(438, yy, 7, leaf, outline))).join('')) +
    text(450, 80, t('Bud wood', 'අංකුර දණ්ඩ'), ice, 13) +
    // bud shield
    (taken ? `<ellipse cx="${n(x)}" cy="${n(y)}" rx="9" ry="24" fill="#8a6a3c" ${outline}/>` + dot(x + 4, y, 6, leaf, outline) : '') +
    // tape, leaving the bud uncovered
    show(seg(c, 0, 0.35), repeat(2, (k) => rect(184, 242 + k * 44, 32, 16, ice, 3, 'opacity=".85"') + path(`M184 ${250 + k * 44}h32`, steel, 1.5))) +
    (shoot > 1 ? turn(18, 206, 270, sprout(206, 270, shoot)) : '') +
    show(seg(a, 0.2, 0.4) * (1 - b), chip(110, 272, t('T cut', 'T කැපුම'), ice, 13)) +
    show(seg(a, 0.95, 1) * (1 - seg(b, 0.5, 0.7)), chip(x + 76, y, t('One bud + bark', 'එක් අංකුරයක් + පොත්ත'), gold, 12)) +
    show(seg(c, 0.8, 1), chip(300, 200, t('New shoot', 'නව රිකිල්ල'), teal, 13)) +
    text(104, 470, `↓ ${t('rootstock', 'ග්‍රාහකය')}`, ice, 13) +
    card(330, 372, 280, 92) +
    text(
      470,
      404,
      c > 0 ? t('The bud gives the new shoot', 'අංකුරයෙන් නව රිකිල්ල ලැබේ') : b > 0 ? t('Bark flaps hold the bud in place', 'පොතු පියන් අංකුරය රඳවා ගනී') : t('Only one bud is moved', 'ගෙන යන්නේ එක් අංකුරයක් පමණි'),
      '#fff',
      14,
    ) +
    text(470, 436, c > 0 ? t('The stock keeps its roots', 'ග්‍රාහකයේ මුල් එලෙසම පවතී') : t('Living layers must touch', 'සජීවී ස්තර ස්පර්ශ විය යුතුය'), ice, 13)
  );
}

/* ---------- 14 · Cleft grafting ---------- */
function cleft(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    split = ease(seg(a, 0.15, 0.45)),
    wedge = ease(seg(a, 0.55, 0.95)),
    x = mix(430, 190, ease(seg(b, 0, 0.4))),
    drop = 62 * ease(seg(b, 0.4, 0.8)),
    base = 200 + drop,
    buds = ease(seg(c, 0.5, 1));
  return (
    board +
    // stock, cut flat and split
    stem(200, 470, 262, 38) +
    path('M181 470V262M219 470V262', leaf, 2.5) +
    show(split, `<path d="M${n(200 - 7 * split)} 260L200 ${n(260 + 78 * split)}L${n(200 + 7 * split)} 260Z" fill="${line}"/>`) +
    // scion with two buds and a wedge-shaped base
    `<g transform="translate(${n(x - 190)} ${n(drop)})">${
      stem(190, base - drop - 6, 60, 14) +
      path(`M181 ${200}V60M199 ${200}V60`, leaf, 2) +
      `<path d="M180 ${196}h20l${n(-10 * wedge)} ${n(4 + 58 * wedge)}h${n(-20 + 20 * wedge)}Z" fill="${wood}" ${outline}/>` +
      [100, 150].map((yy, k) => dot(k ? 181 : 199, yy, 6, leaf, outline) + (buds > 0 ? blade(k ? 181 : 199, yy, k ? -150 : -30, buds) : '')).join('')
    }</g>` +
    // binding and seal
    show(seg(c, 0, 0.35), repeat(3, (k) => rect(176, 266 + k * 22, 48, 14, ice, 3, 'opacity=".85"')) + `<path d="M176 262q24 -22 48 0Z" fill="${gold}" ${outline}/>`) +
    show(seg(b, 0.8, 1) * (1 - seg(c, 0, 0.2)), dot(181, 268, 15, 'none', `stroke="${teal}" stroke-width="3.5"`) + chip(84, 250, t('Cambium meets', 'කැම්බියම් ගැළපේ'), teal, 12)) +
    show(seg(a, 0.45, 0.6) * (1 - b), chip(290, 300, t('Cleft', 'පැළුම'), ice, 13)) +
    show(wedge * (1 - b), chip(x + 86, 230, t('Wedge', 'කූඤ්ඤය'), gold, 13)) +
    text(x + (b > 0.4 ? 78 : 0), 44, t('Scion', 'අනුජය'), ice, 14) +
    text(104, 470, `↓ ${t('rootstock', 'ග්‍රාහකය')}`, ice, 13) +
    // why the green layer matters
    card(330, 330, 280, 134) +
    path('M352 362h22', leaf, 5) +
    text(384, 367, t('Cambium: the growing layer', 'කැම්බියම්: වැඩෙන ස්තරය'), '#fff', 13, 'start') +
    text(
      470,
      404,
      c > 0 ? t('Sealed, so the cut cannot dry out', 'කැපුම වියළීම වැළැක්වීමට මුද්‍රා කළා') : b > 0 ? t('Match it on at least one side', 'අවම වශයෙන් එක් පැත්තක ගළපන්න') : t('It lies just under the bark', 'එය පොත්තට යටින් පිහිටයි'),
      ice,
      13,
    ) +
    text(470, 436, c >= 0.5 ? t('The scion buds start to grow', 'අනුජයේ අංකුර වැඩීම අරඹයි') : '', teal, 13)
  );
}

/* ---------- 15 · Paper nursery pot ---------- */
function paperPot(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    rolled = ease(seg(b, 0.1, 0.9)),
    // 30 cm strip at 15 px per cm. The last 3 cm overlap the start.
    turnAngle = rolled * 2 * Math.PI * (30 / 27),
    arc = (from, to, r) =>
      to <= from
        ? ''
        : 'M' +
          Array.from({ length: 41 }, (_, k) => {
            const angle = mix(from, to, k / 40) - Math.PI / 2;
            return `${n(200 + r * Math.cos(angle))} ${n(292 + r * Math.sin(angle))}`;
          }).join('L'),
    left = 80 + 450 * rolled,
    sown = ease(seg(c, 0.3, 0.6));
  return (
    board +
    // the strip, shrinking as it is rolled
    rect(left, 60, 530 - left, 28, paper, 3, outline) +
    (left < 485 ? rect(485, 60, 45, 28, coral, 3, 'opacity=".75"') : rect(left, 60, 530 - left, 28, coral, 3, 'opacity=".75"')) +
    repeat(31, (k) => path(`M${80 + k * 15} 94v${k % 10 ? 6 : 12}`, ice, 1.5)) +
    [0, 10, 20, 30].map((cm) => text(80 + cm * 15, 122, String(cm), ice, 11)).join('') +
    show(seg(a, 0.1, 0.4) + b + c, path('M80 44H530M80 36v16M530 36v16', gold, 2.5) + chip(290, 30, '30 cm', gold, 13)) +
    show(seg(a, 0.5, 0.8) + b + c, path('M485 132h45M485 126v12M530 126v12', coral, 2.5) + chip(508, 152, '3 cm', coral, 13)) +
    // top view of the tube
    path(arc(0, Math.min(turnAngle, 2 * Math.PI), 80), line, 14) +
    path(arc(0, Math.min(turnAngle, 2 * Math.PI), 80), paper, 9) +
    path(arc(2 * Math.PI, turnAngle, 91), coral, 9) +
    show(b, text(200, 410, t('Seen from above', 'ඉහළින් බැලූ විට'), ice, 12)) +
    show(seg(b, 0.9, 1) + c, text(200, 288, '27 cm', '#fff', 20, 'middle', 800) + text(200, 310, t('once around', 'එක් වටයක්'), ice, 12)) +
    // the finished pot
    show(
      c * 3,
      rect(404, 250, 112, 130, paper, 6, outline) +
        rect(410, 268, 100, 106, earth, 3) +
        path('M404 262h112', coral, 3, 'none', 'stroke-dasharray="6 5"') +
        dot(460, mix(210, 290, sown), 5, '#d9b06a', outline) +
        sprout(460, 268, 46 * ease(seg(c, 0.65, 1))) +
        text(460, 404, t('Fill and sow', 'පුරවා බීජ සිටුවන්න'), ice, 12),
    ) +
    note(
      c > 0
        ? `${t('Circumference', 'පරිධිය')} = 30 − 3 = 27 cm`
        : b > 0
          ? t('The red end lies on top of the start', 'රතු කෙළවර ආරම්භක කොටස මත පිහිටයි')
          : t('The red part is the overlap for the seam', 'රතු කොටස සන්ධිය සඳහා වූ අතිච්ඡාදනයයි'),
      c > 0 ? teal : ice,
    )
  );
}

/* ---------- 16 · Polythene nursery bag ---------- */
function bags(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    fill = ease(seg(a, 0, 0.6)),
    flood = ease(seg(b, 0.2, 1)),
    grow = ease(seg(c, 0.1, 1));
  return (
    board +
    path('M40 414H600', steel, 4) +
    [0, 1]
      .map((k) => {
        const x = 90 + k * 300,
          holes = k === 1;
        return (
          rect(x + 4, 400 - 190 * fill, 152, 190 * fill, earth, 3) +
          // water that cannot leave fills the pores from the bottom
          (holes
            ? rect(x + 4, 210, 152, 190, water, 3, `opacity="${n(0.16 * flood)}"`)
            : rect(x + 4, 400 - 120 * flood, 152, 120 * flood, water, 3, 'opacity=".62"')) +
          path(`M${x} 190V404H${x + 160}V190`, line, 9, 'none', 'stroke-linejoin="round"') +
          path(`M${x} 190V404H${x + 160}V190`, '#3b4650', 4, 'none', 'stroke-linejoin="round"') +
          (holes ? repeat(3, (j) => rect(x + 32 + j * 44, 399, 10, 10, '#0f2d33', 2) + (b > 0.2 && c < 0.6 ? dot(x + 37 + j * 44, 416 + ((f * 500 + j * 11) % 30), 3, water) : '')) : '') +
          show(seg(a, 0.6, 0.9) + b + c, dot(x + 80, 240, 5, '#d9b06a', outline)) +
          (b > 0 && b < 0.9 ? repeat(4, (j) => dot(x + 50 + j * 20, 110 + ((f * 700 + j * 23) % 90), 3.5, water)) : '') +
          (grow > 0 ? turn(holes ? 0 : 24 * grow, x + 80, 210, sprout(x + 80, 214, (holes ? 80 : 40) * grow, holes ? leaf : pale)) : '') +
          chip(x + 80, 440, holes ? t('Drain holes', 'ජලවහන සිදුරු') : t('Sealed base', 'මුද්‍රා කළ පතුල'), holes ? teal : coral, 13) +
          show(seg(b, 0.7, 1) + c, chip(x + 80, 350, holes ? t('moist, with air', 'තෙත්, වාතය සහිත') : t('waterlogged', 'ජලයෙන් පිරී ඇත'), holes ? teal : coral, 12))
        );
      })
      .join('') +
    show(seg(a, 0.6, 0.9) * (1 - b), path('M280 214v26m-6 -26h12m-12 26h12', gold, 2.5) + chip(320, 228, t('same depth', 'එකම ගැඹුර'), gold, 12)) +
    text(
      320,
      50,
      c > 0 ? t('Roots need air as well as water', 'මුල්වලට ජලය මෙන්ම වාතයද අවශ්‍යය') : b > 0 ? t('The same amount of water in both', 'දෙකටම එකම ජල ප්‍රමාණය') : t('Two bags, the same medium and seed', 'මලු දෙකක්, එකම මාධ්‍යය හා බීජය'),
      '#fff',
      16,
    )
  );
}

/* ---------- 33 · Sponge nursery and seedling tray ---------- */
function nurseries(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    grow = ease(a),
    filled = Math.floor(ease(b) * 30 + 0.001);
  return (
    board +
    // sponge cubes over nutrient water
    text(170, 70, t('Sponge nursery', 'ස්පොන්ජ් තවාන'), gold, 15, 'middle', 800) +
    text(170, 92, t('for hydroponics', 'ජල රෝපණය සඳහා'), ice, 12) +
    rect(44, 300, 252, 80, water, 3, 'opacity=".75"') +
    path('M40 280V384H300V280', line, 8, 'none', 'stroke-linejoin="round"') +
    path('M40 280V384H300V280', steel, 3.5, 'none', 'stroke-linejoin="round"') +
    repeat(4, (k) => {
      const x = 80 + k * 60;
      return (
        repeat(3, (j) => path(`M${x + (j - 1) * 6} 304q${(j - 1) * 10} ${n(26 * grow)} ${(j - 1) * 7} ${n(56 * grow)}`, '#f4e6c8', 2.5)) +
        rect(x - 20, 266, 40, 40, '#e9d27a', 6, outline) +
        sprout(x, 268, 30 + 46 * grow)
      );
    }) +
    show(a * (1 - c * 0.5), chip(170, 410, t('Roots reach the nutrient water', 'මුල් පෝෂක ජලය වෙත ළඟා වේ'), water, 12)) +
    // seedling tray seen from above: 5 rows of 6 cells
    text(464, 70, t('Seedling tray', 'බීජ පැළ තැටිය'), gold, 15, 'middle', 800) +
    text(464, 92, t('for pots', 'බඳුන් සඳහා'), ice, 12) +
    rect(344, 144, 240, 202, '#23343a', 10, outline) +
    repeat(30, (k) => {
      const col = k % 6,
        row = Math.floor(k / 6),
        x = 352 + col * 38,
        y = 152 + row * 38;
      return rect(x, y, 32, 32, k < filled ? earth : '#132529', 6, `stroke="${ice}" stroke-opacity=".25"`) + (k < filled ? dot(x + 16, y + 16, 6, leaf, outline) : '');
    }) +
    show(seg(c, 0, 0.3), repeat(5, (row) => text(332, 174 + row * 38, String(row + 1), gold, 14, 'end', 800)) + text(336, 136, `5 ${t('rows', 'පේළි')}`, gold, 12, 'end')) +
    show(seg(c, 0.3, 0.6), repeat(6, (col) => text(368 + col * 38, 136, String(col + 1), teal, 14, 'middle', 800)) + text(584, 120, `6 ${t('in a row', 'පේළියකට')}`, teal, 12, 'end')) +
    show(b * (1 - c), chip(464, 372, t('One seedling in each cell', 'එක් කුටීරයකට එක් පැළයක්'), ice, 12)) +
    note(c > 0.6 ? `5 × 6 = 30 ${t('seedling positions', 'පැළ ස්ථාන')}` : c > 0 ? t('Count rows, then cells in one row', 'පේළි ද, එක් පේළියක කුටීර ද ගණන් කරන්න') : b > 0 ? t('Each cell holds its own medium', 'එක් එක් කුටීරයේ වෙනම මාධ්‍යයක් ඇත') : t('No soil: the sponge only holds the plant', 'පස් නැත: ස්පොන්ජය පැළය රඳවයි පමණි'), c > 0.6 ? teal : ice)
  );
}

// Job id, then its diagram. Entry 0 is the workshop overview, which keeps the zone's own captions.
export const plants = {
  0: { draw: seedlings },
  11: {
    draw: airLayer,
    steps: [
      'Remove a ring of bark from a healthy branch that is still on the parent plant.~මව් ශාකයේම ඇති නිරෝගී අත්තකින් පොතු වළල්ලක් ඉවත් කරන්න.',
      'Pack moist medium around the ring and wrap it. Water still reaches the branch through the wood.~වළල්ල වටා තෙත් මාධ්‍යය තබා ඔතන්න. අත්තට දැව හරහා තවමත් ජලය ලැබේ.',
      'Roots grow just above the ring. Cut below them and plant the new plant.~වළල්ලට මදක් ඉහළින් මුල් වැඩේ. ඊට පහළින් කපා නව ශාකය සිටුවන්න.',
    ],
  },
  12: {
    draw: culture,
    steps: [
      'Cut a small healthy piece of the plant, the explant, and clean its surface.~ශාකයෙන් නිරෝගී කුඩා කොටසක් (explant) කපා එහි මතුපිට පිරිසිදු කරන්න.',
      'Place it on sterile nutrient medium and close the jar.~එය ජීවාණුහරිත පෝෂක මාධ්‍යය මත තබා බඳුන වසන්න.',
      'The cells multiply. A shoot and roots then form a plantlet.~සෛල ගුණනය වේ. පසුව රිකිල්ලක් හා මුල් සහිත කුඩා පැළයක් සෑදේ.',
    ],
  },
  13: {
    draw: budding,
    steps: [
      'Make a T-shaped cut in the bark of the rootstock. Slice one bud from the chosen plant.~ග්‍රාහකයේ පොත්තේ T හැඩ කැපුමක් යොදන්න. තෝරාගත් ශාකයෙන් එක් අංකුරයක් කපා ගන්න.',
      'Slide the bud under the bark flaps so the living layers touch.~සජීවී ස්තර ස්පර්ශ වන සේ අංකුරය පොතු පියන් යටට ඇතුළු කරන්න.',
      'Tie it, leaving the bud uncovered. Later cut the stock above the bud.~අංකුරය නොවැසෙන සේ බඳින්න. පසුව අංකුරයට ඉහළින් ග්‍රාහකය කපන්න.',
    ],
  },
  14: {
    draw: cleft,
    steps: [
      'Cut the stock flat and split it. Trim the base of the scion into a wedge.~ග්‍රාහකය තිරස්ව කපා මැදින් පලන්න. අනුජයේ පාමුල කූඤ්ඤයක් සේ කපන්න.',
      'Push the wedge into the split. Line up the cambium on at least one side.~කූඤ්ඤය පැළුමට ඇතුළු කරන්න. අවම වශයෙන් එක් පැත්තක කැම්බියම් ස්තර ගළපන්න.',
      'Bind and seal the joint. The scion grows once the tissues join.~සන්ධිය බැඳ මුද්‍රා කරන්න. පටක එක් වූ පසු අනුජය වැඩේ.',
    ],
  },
  15: {
    draw: paperPot,
    steps: [
      'Measure the paper strip and mark the overlap at one end.~කඩදාසි තීරුව මැන එක් කෙළවරක අතිච්ඡාදනය සලකුණු කරන්න.',
      'Roll the strip into a tube. The overlap lies on top of the start.~තීරුව නළයක් සේ ඔතන්න. අතිච්ඡාදනය ආරම්භක කොටස මත පිහිටයි.',
      'The overlap is counted once. Circumference = length − overlap.~අතිච්ඡාදනය ගණන් ගන්නේ එක් වරක් පමණි. පරිධිය = දිග − අතිච්ඡාදනය.',
    ],
  },
  16: {
    draw: bags,
    steps: [
      'Fill each bag with medium and sow the seed at the same depth.~එක් එක් මල්ලට මාධ්‍යය පුරවා බීජය එකම ගැඹුරින් සිටුවන්න.',
      'Water both. With no outlet, water fills the pore spaces at the bottom.~දෙකටම වතුර දමන්න. පිටවීමක් නැති විට ජලය පතුලේ සිදුරු ඉඩ පුරවයි.',
      'Roots need air as well as water, so extra water must be able to leave.~මුල්වලට ජලය මෙන්ම වාතයද අවශ්‍ය බැවින් වැඩිපුර ජලය ඉවත් විය යුතුය.',
    ],
  },
  33: {
    draw: nurseries,
    steps: [
      'A sponge holds each seedling while its roots reach the nutrient water.~ස්පොන්ජය පැළය රඳවන අතර මුල් පෝෂක ජලය වෙත ළඟා වේ.',
      'A tray gives every seedling its own cell of medium.~තැටියේ එක් එක් පැළයට මාධ්‍යය සහිත වෙනම කුටීරයක් ලැබේ.',
      'Count the rows and the cells in one row, then multiply.~පේළි ගණන හා එක් පේළියක කුටීර ගණන ගණන් කර ගුණ කරන්න.',
    ],
  },
};
