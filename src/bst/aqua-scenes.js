// Workshop 5 · Aquaculture. Each diagram is a pure function of the demo position f (0 to 1).
// The figures are original worked examples. They differ from the practical questions on purpose.
import {
  ice, teal, gold, seg, ease, mix, n, repeat, path, text, chip,
  line, steel, slate, coral, water, leaf, earth, rect, dot, show, turn, at, board, card, outline, beaker,
} from './scene-kit.js';

const orange = '#ff9d4a';
// A fish facing right (dir 1) or left (dir -1), with a tail that beats as wag changes.
const fish = (x, y, dir = 1, color = orange, size = 1, wag = 0) =>
  `<g transform="translate(${n(x)} ${n(y)}) scale(${n(dir * size)} ${n(size)})">` +
  `<path d="M-20 0l-16 ${n(-11 + 5 * Math.sin(wag))}v${n(22 - 10 * Math.sin(wag))}Z" fill="${color}" ${outline}/>` +
  `<ellipse cx="0" cy="0" rx="24" ry="12" fill="${color}" ${outline}/>` +
  dot(12, -3, 3, line) +
  '</g>';
const weed = (x, base, h, sway = 0) =>
  repeat(3, (k) => path(`M${x + (k - 1) * 9} ${base}q${n((k - 1) * 10 + sway)} ${n(-h / 2)} ${n((k - 1) * 4)} ${n(-h + k * 10)}`, leaf, 6));
const tankBox = (x, y, w, h, level) =>
  rect(x + 4, level, w - 8, y + h - level - 4, water, 3, 'opacity=".55"') +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, line, 9, 'none', 'stroke-linejoin="round"') +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, steel, 4, 'none', 'stroke-linejoin="round"');
const note = (words, tone = ice) => card(40, 430, 560, 44) + text(320, 457, words, tone, 14);
// A point part of the way along a list of points.
const walk = (points, u) => {
  const spot = Math.min(points.length - 1.0001, Math.max(0, u) * (points.length - 1)),
    i = Math.floor(spot);
  return [mix(points[i][0], points[i + 1][0], spot - i), mix(points[i][1], points[i + 1][1], spot - i)];
};
const track = (points, u) => {
  const spot = Math.max(0, u) * (points.length - 1),
    done = points.slice(0, Math.floor(spot) + 1).concat([walk(points, u)]);
  return 'M' + done.map(([x, y]) => `${n(x)} ${n(y)}`).join('L');
};

/* ---------- Workshop overview ---------- */
function tank(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    swim = ease(b),
    ax = mix(120, 300, swim),
    bx = mix(520, 190, swim);
  return (
    board +
    tankBox(50, 100, 540, 310, 130) +
    rect(54, 392, 532, 14, '#c9a36b', 2) +
    [150, 320, 490].map((x, k) => weed(x, 392, 120 + k * 20, 6 * Math.sin(f * 20 + k))).join('') +
    show(c, path(`M120 228H${n(ax)}`, gold, 3, 'none', 'stroke-dasharray="8 6"') + path(`M520 318H${n(bx)}`, gold, 3, 'none', 'stroke-dasharray="8 6"') + dot(120, 228, 5, gold) + dot(520, 318, 5, gold)) +
    fish(ax, 228, 1, orange, 1, f * 60) +
    fish(bx, 318, -1, '#ffd166', 1.15, f * 60 + 2) +
    (b === 0 && c === 0 ? dot(a < 0.5 ? ax : bx, a < 0.5 ? 228 : 318, 40, 'none', `stroke="${gold}" stroke-width="3"`) : '') +
    show(seg(b, 0.1, 0.3) * (1 - c), chip(ax + 20, 196, t('head', 'හිස'), ice, 12) + chip(ax - 40, 262, t('tail', 'වලිගය'), ice, 12)) +
    show(seg(c, 0.2, 0.45), chip(210, 204, 'A · 30 cm', gold, 13)) +
    show(seg(c, 0.45, 0.7), chip(355, 294, 'B · 55 cm', gold, 13)) +
    note(
      c > 0.7
        ? t('In the same time, fish B travelled farther', 'එකම කාලයේදී B මාළුවා වැඩි දුරක් ගියේය')
        : c > 0
          ? t('The plants do not move, so measure from them', 'පැළ චලනය නොවන බැවින් ඒවායින් මනින්න')
          : b > 0
            ? t('Watch where the head points and how the tail beats', 'හිස යොමු වන දිශාව හා වලිගය ගැසෙන අයුරු බලන්න')
            : t('Two fish among three fixed plants', 'ස්ථාවර පැළ තුනක් අතර මාළු දෙදෙනෙක්'),
      c > 0.7 ? teal : ice,
    )
  );
}

/* ---------- 17 · Introduce fish to an aquarium ---------- */
function settle(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    // The bag moves from the bench into the tank and floats there.
    into = ease(seg(b, 0, 0.3)),
    x = mix(500, 230, into),
    y = mix(296, 236, into) - 90 * Math.sin(Math.PI * into),
    bag = Math.round(22 + 6 * ease(seg(b, 0.3, 1))),
    gap = 28 - bag,
    open = ease(seg(c, 0, 0.3)),
    out = ease(seg(c, 0.5, 1)),
    minutes = Math.round(15 * seg(b, 0.3, 1));
  return (
    board +
    tankBox(50, 150, 360, 254, 182) +
    weed(110, 398, 90, 5 * Math.sin(f * 20)) +
    path('M430 404H610', steel, 4) +
    // transport bag of water with the fish
    show(
      1 - seg(c, 0.8, 1),
      turn(
        -35 * open,
        x,
        y + 50,
        `<path d="M${n(x - 44)} ${n(y - 40)}q-10 100 44 104q54 -4 44 -104Z" fill="${water}" fill-opacity=".45" stroke="${ice}" stroke-width="3"/>` +
          (open < 0.2 ? path(`M${n(x - 16)} ${n(y - 44)}h32`, coral, 6) : ''),
      ),
    ) +
    fish(mix(x, 300, out), mix(y + 24, 320, out), out > 0 ? 1 : -1, orange, 0.8, f * 60) +
    (c > 0 && c < 0.5 ? repeat(4, (k) => dot(x - 30 + ((c * 300 + k * 17) % 40), y - 36 + k * 5, 3, water)) : '') +
    // readings
    card(430, 60, 180, 150) +
    text(446, 92, t('Bag', 'මල්ල'), gold, 13, 'start', 800) +
    text(594, 92, a > 0.2 || b > 0 || c > 0 ? `${bag.toFixed(0)} °C` : '—', '#fff', 16, 'end', 800) +
    text(446, 126, t('Tank', 'ටැංකිය'), gold, 13, 'start', 800) +
    text(594, 126, a > 0.5 || b > 0 || c > 0 ? '28 °C' : '—', '#fff', 16, 'end', 800) +
    path('M446 140h148', ice, 1.5, 'none', 'opacity=".3"') +
    text(446, 174, t('Gap', 'වෙනස'), gold, 13, 'start', 800) +
    text(594, 174, a > 0.8 || b > 0 || c > 0 ? `${gap.toFixed(0)} °C` : '—', gap < 0.5 ? teal : coral, 20, 'end', 800) +
    show(seg(a, 0.8, 1) * (1 - seg(b, 0, 0.2)), text(520, 236, '28 − 22 = 6 °C', '#fff', 15)) +
    show(seg(b, 0.3, 0.4) * (1 - c), chip(520, 240, `${minutes} ${t('min', 'මිනිත්තු')}`, ice, 14)) +
    note(
      c > 0.5
        ? t('The fish swims out by itself into matched water', 'මාළුවා සමාන තත්ත්වයේ ජලයට තනිවම පිහිනා යයි')
        : c > 0
          ? t('Add tank water to the bag a little at a time', 'ටැංකි ජලය ටිකෙන් ටික මල්ලට එක් කරන්න')
          : b > 0
            ? t('Heat passes through the bag. The gap closes slowly.', 'තාපය මල්ල හරහා ගමන් කරයි. වෙනස සෙමින් අඩු වේ.')
            : t('A sudden change of 6 °C would stress the fish', '6 °C ක හදිසි වෙනසක් මාළුවාට පීඩාකාරීය'),
      c > 0.5 ? teal : ice,
    )
  );
}

/* ---------- 18 · Formulated feed for fry ---------- */
const mixParts = [
  ['Fish meal~මාළු කුඩු', 50, '#c98a52'],
  ['Rice bran~සහල් නිවුඩු', 25, '#e3c98f'],
  ['Binder~බන්ධකය', 15, teal],
  ['Vitamins~විටමින්', 10, '#b9a2ff'],
];
function feed(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2);
  let start = 0;
  return (
    board +
    text(320, 44, t('Recipe by mass', 'ස්කන්ධය අනුව වට්ටෝරුව'), '#fff', 16) +
    rect(60, 64, 520, 40, '#16393b', 6) +
    mixParts
      .map(([name, percent, color], k) => {
        const x = 60 + start * 5.2,
          grown = ease(seg(a, k * 0.2, k * 0.2 + 0.3));
        start += percent;
        return rect(x, 64, percent * 5.2 * grown, 40, color, 3) + show(grown, text(x + percent * 2.6, 90, percent + ' %', line, 14, 'middle', 800));
      })
      .join('') +
    rect(60, 64, 520, 40, 'none', 6, outline) +
    show(seg(a, 0.9, 1) + b + c, text(590, 126, '= 100 %', gold, 13, 'end', 800)) +
    card(50, 134, 296, 196) +
    mixParts
      .map(([name, percent, color], k) => {
        const row = 168 + k * 40,
          grown = ease(seg(a, k * 0.2, k * 0.2 + 0.3)),
          read = seg(b, k * 0.2, k * 0.2 + 0.25);
        return (
          dot(76, row - 5, 8, color, outline) +
          text(94, row, t(...name.split('~')), '#fff', 14, 'start') +
          text(240, row, grown > 0.5 ? percent + ' %' : '—', ice, 14, 'end') +
          text(330, row, read > 0.5 ? (80 * percent) / 100 + ' g' : '—', k === 2 && read > 0.5 ? teal : '#fff', 15, 'end', 800)
        );
      })
      .join('') +
    show(b + c, chip(300, 134, `${t('Batch', 'කාණ්ඩය')} 80 g`, gold, 13)) +
    show(seg(b, 0.7, 0.9) + c, text(198, 360, '80 × 0.15 = 12 g ' + t('of binder', 'බන්ධකය'), teal, 15, 'middle', 800)) +
    // pellets tested in water
    show(
      c,
      beaker(380, 230, 96, 150, water, 0.8) +
        beaker(498, 230, 96, 150, water, 0.8) +
        repeat(4, (k) => rect(396 + k * 17, mix(250, 350 + (k % 2) * 8, ease(seg(c, 0.1, 0.6))), 13, 9, '#c98a52', 4, outline)) +
        repeat(14, (k) => dot(510 + ((k * 37) % 72), mix(254, 280 + ((k * 53) % 90), ease(seg(c, 0.1, 0.7))), mix(4, 2, seg(c, 0.2, 0.7)), '#c98a52', `opacity="${n(mix(1, 0.6, c))}"`)) +
        chip(428, 208, t('With binder', 'බන්ධකය සහිතව'), teal, 12) +
        chip(546, 208, t('Without', 'රහිතව'), coral, 12) +
        show(seg(c, 0.6, 0.8), text(428, 404, t('keeps its shape', 'හැඩය රැඳේ'), teal, 12) + text(546, 404, t('breaks apart', 'කැඩී යයි'), coral, 12)),
    ) +
    note(
      c > 0
        ? t('Loose feed clouds the water and is wasted', 'කැඩුණු ආහාර ජලය බොර කර අපතේ යයි')
        : b > 0
          ? t('Mass of each part = batch × its percentage', 'එක් එක් කොටසේ ස්කන්ධය = කාණ්ඩය × ප්‍රතිශතය')
          : t('Every part is a share of the whole mass', 'සෑම කොටසක්ම මුළු ස්කන්ධයේ පංගුවකි'),
    )
  );
}

/* ---------- 19 · Live feed for larvae ---------- */
const zigzag = [[470, 150], [520, 190], [450, 215], [500, 255], [430, 262], [470, 300], [410, 318], [450, 350]];
function live(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    fall = b > 0 || c > 0 ? 1 : ease(seg(a, 0.3, 1)) * 0.25,
    drift = b > 0 || c > 0 ? 0.25 + 0.75 * ease(b) : fall,
    pelletY = mix(150, 386, drift),
    moved = b > 0 || c > 0 ? ease(b) * 0.7 + 0.3 * c : 0,
    [px, py] = walk(zigzag, moved),
    chase = ease(seg(c, 0.2, 0.9)),
    lx = mix(120, px - 34, chase),
    ly = mix(300, py, chase);
  return (
    board +
    tankBox(60, 110, 520, 300, 140) +
    path('M320 142V402', ice, 1.5, 'none', 'stroke-dasharray="4 8" opacity=".4"') +
    text(190, 96, t('Pellet', 'ආහාර කැටය'), gold, 14, 'middle', 800) +
    text(450, 96, t('Live prey', 'සජීවී ගොදුර'), gold, 14, 'middle', 800) +
    // pellet: one straight path down
    show(b + c, path(`M190 150V${n(pelletY)}`, gold, 2.5, 'none', 'stroke-dasharray="6 6"')) +
    rect(182, pelletY - 6, 16, 12, '#c98a52', 5, outline) +
    // live prey: a path that keeps changing direction
    show(b + c, path(track(zigzag, moved), gold, 2.5, 'none', 'stroke-dasharray="6 6"')) +
    `<g transform="translate(${n(px)} ${n(py)})">${dot(0, 0, 7, '#ff8fa3', outline)}${path(`M-6 -4l-10 ${n(-6 + 4 * Math.sin(f * 90))}M-6 4l-10 ${n(6 - 4 * Math.sin(f * 90))}`, '#ff8fa3', 2.5)}</g>` +
    show(seg(b, 0.6, 0.9) * (1 - c), chip(190, 250, t('sinks only', 'ගිලෙනවා පමණි'), ice, 12) + chip(380, 196, t('turns by itself', 'තනිවම හැරේ'), ice, 12)) +
    // larva
    show(c * 4, fish(lx, ly, 1, '#cfe9f5', 0.7, f * 80)) +
    show(seg(c, 0.9, 1), chip(px, py - 34, t('strike', 'පැනීම'), teal, 13)) +
    show(c * (1 - seg(c, 0.3, 0.5)), chip(112, 338, t('Larva', 'කීටයා'), ice, 12)) +
    note(
      c > 0
        ? t('Movement draws the larva. The still pellet is ignored.', 'චලනය කීටයා ආකර්ෂණය කරයි. නිශ්චල කැටය නොසලකයි.')
        : b > 0
          ? t('Compare the two paths in still water', 'නිශ්චල ජලයේ ගමන් මාර්ග දෙක සසඳන්න')
          : t('Both enter still water at the same moment', 'දෙකම එකවර නිශ්චල ජලයට ඇතුළු වේ'),
      c > 0 ? teal : ice,
    )
  );
}

/* ---------- 20 · Aquatic plants for export ---------- */
// 40 plants: 24 of species X and 16 of species Y, in a shuffled starting order.
const order = Array.from({ length: 40 }, (_, k) => (k * 17 + 5) % 40);
function packing(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    sorted = ease(seg(a, 0.2, 0.9)),
    place = (k) => [92 + (k % 8) * 44, 96 + Math.floor(k / 8) * 62];
  return (
    board +
    repeat(5, (row) =>
      show(
        seg(b, row * 0.18, row * 0.18 + 0.2) + c,
        rect(66, 68 + row * 62, 366, 54, ice, 12, `fill-opacity=".1" stroke="${ice}" stroke-width="2.5"`) +
          rect(440, 80 + row * 62, 30, 30, row < 3 ? leaf : '#ff8fa3', 6, outline) +
          text(455, 101 + row * 62, row < 3 ? 'X' : 'Y', line, 15, 'middle', 800) +
          text(486, 101 + row * 62, `× 8`, ice, 13, 'start'),
      ),
    ) +
    order
      .map((home, k) => {
        const [x0, y0] = place(k),
          [x1, y1] = place(home),
          x = mix(x0, x1, sorted),
          y = mix(y0, y1, sorted),
          kind = home < 24 ? leaf : '#ff8fa3';
        return path(`M${n(x)} ${n(y + 16)}v-22M${n(x)} ${n(y + 4)}q-12 -8 -12 -18M${n(x)} ${n(y + 4)}q12 -8 12 -18`, kind, 4);
      })
      .join('') +
    show(seg(a, 0.9, 1) * (1 - b * 3), chip(540, 158, `X · 24`, leaf, 14) + chip(540, 314, `Y · 16`, '#ff8fa3', 14)) +
    show(b * 3 + c, text(556, 60, t('Packs', 'ඇසුරුම්'), gold, 13, 'middle', 800)) +
    show(seg(c, 0.1, 0.3), text(556, 190, '3', leaf, 26, 'middle', 800) + text(556, 344, '2', '#ff8fa3', 26, 'middle', 800)) +
    card(40, 384, 560, 90) +
    text(
      320,
      414,
      c > 0.3 ? '40 ÷ 8 = 5 ' + t('packs', 'ඇසුරුම්') : b > 0 ? t('Eight plants in each pack', 'එක් ඇසුරුමකට පැළ අටක්') : a > 0.9 ? '24 + 16 = 40 ' + t('plants', 'පැළ') : t('Two species, mixed together', 'වර්ග දෙකක් මිශ්‍රව ඇත'),
      c > 0.3 ? teal : '#fff',
      c > 0.3 ? 19 : 15,
      'middle',
      800,
    ) +
    text(
      320,
      448,
      c > 0.6 ? t('Remainder 0. Every pack carries its species label.', 'ඉතිරිය 0. සෑම ඇසුරුමකම වර්ග ලේබලය ඇත.') : b > 0 ? t('The label stays with its species', 'ලේබලය එහි වර්ගය සමඟම පවතී') : t('Sort before you count', 'ගණන් කිරීමට පෙර වෙන් කරන්න'),
      ice,
      13,
    )
  );
}

// Job id, then its diagram. Entry 0 is the workshop overview, which keeps the zone's own captions.
export const aqua = {
  0: { draw: tank },
  17: {
    draw: settle,
    steps: [
      'Measure the water in the bag and in the tank. Find the difference.~මල්ලේ හා ටැංකියේ ජලයේ උෂ්ණත්වය මැන වෙනස සොයන්න.',
      'Float the closed bag in the tank so its temperature changes slowly.~වැසූ මල්ල ටැංකියේ පා කරන්න. එවිට උෂ්ණත්වය සෙමින් වෙනස් වේ.',
      'When the readings match, mix in tank water a little at a time, then release the fish.~පාඨාංක සමාන වූ පසු ටැංකි ජලය ටිකෙන් ටික මිශ්‍ර කර මාළුවා මුදා හරින්න.',
    ],
  },
  18: {
    draw: feed,
    steps: [
      'List each ingredient as a percentage of the mass. The parts add up to 100.~එක් එක් අමුද්‍රව්‍යය ස්කන්ධයේ ප්‍රතිශතයක් ලෙස ලියන්න. එකතුව 100 විය යුතුය.',
      'For a batch, multiply its mass by each percentage.~කාණ්ඩයක් සඳහා එහි ස්කන්ධය එක් එක් ප්‍රතිශතයෙන් ගුණ කරන්න.',
      'The binder holds the pellet together in water.~බන්ධකය ජලයේදී කැටය නොකැඩී තබා ගනී.',
    ],
  },
  19: {
    draw: live,
    steps: [
      'Put a pellet and live prey in still water at the same time.~නිශ්චල ජලයට කැටයක් හා සජීවී ගොදුරක් එකවර දමන්න.',
      'The pellet only sinks. Live prey changes direction by itself.~කැටය ගිලෙනවා පමණි. සජීවී ගොදුර තනිවම දිශාව වෙනස් කරයි.',
      'Many larvae strike at moving prey, so live feed is taken readily.~බොහෝ කීටයන් චලනය වන ගොදුරට පනින බැවින් සජීවී ආහාර පහසුවෙන් ගනී.',
    ],
  },
  20: {
    draw: packing,
    steps: [
      'Sort the plants by species and count each group.~ශාක වර්ගය අනුව වෙන් කර එක් එක් කාණ්ඩය ගණන් කරන්න.',
      'Fill equal packs, keeping each species together with its label.~සමාන ඇසුරුම් පුරවන්න. එක් එක් වර්ගය එහි ලේබලය සමඟ එකට තබන්න.',
      'Divide the total by the pack size and check for a remainder.~මුළු ගණන ඇසුරුමක ප්‍රමාණයෙන් බෙදා ඉතිරියක් තිබේදැයි බලන්න.',
    ],
  },
};
