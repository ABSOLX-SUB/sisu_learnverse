// Animated workshop diagrams, drawn as pure functions of the demo position f (0 to 1).
// Each diagram has three steps, one per third of the demo, with its own captions.
// The figures are original worked examples. They differ from the practical questions on purpose.
import { ice, teal, gold, panel, seg, ease, mix, n, repeat, path, text, chip, defs } from '../et/structure-art.js';

const line = '#08211f',
  steel = '#b9cdd9',
  slate = '#35606a',
  coral = '#ff7a6b',
  water = '#58b8e8',
  leaf = '#6fc45a',
  earth = '#8c5a3a';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
// Progress inside step k: 0 at its start, 1 at its end.
const at = (f, k) => Math.min(1, Math.max(0, f * 3 - k));
const board =
  '<rect width="640" height="488" fill="#0f2d33"/>' +
  repeat(15, (i) => repeat(11, (j) => dot(24 + i * 42, 26 + j * 44, 1.3, ice, 'opacity=".13"')));
const card = (x, y, w, h) => rect(x, y, w, h, panel, 14, `stroke="${ice}" stroke-opacity=".25"`);
const outline = `stroke="${line}" stroke-width="3"`;
const beaker = (x, y, w, h, fill, level = 0.7) =>
  rect(x + 3, y + h * (1 - level), w - 6, h * level - 3, fill, 3) +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, line, 8, 'none', 'stroke-linejoin="round"') +
  path(`M${x} ${y}V${y + h}H${x + w}V${y}`, steel, 3.5, 'none', 'stroke-linejoin="round"');

/* ---------- Workshop overview ---------- */
function station(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    beam = mix(105, 405, ease(a)),
    tip = mix(292, 372, ease(seg(b, 0, 0.35))),
    reading = 6.4 * ease(seg(b, 0.35, 1)),
    spin = f * 3 + c * c * 20,
    wind = 12 * ease(c);
  return (
    board +
    // sun and its beam
    show(1 - b * 3, `<path d="M70 40L${n(beam - 62)} 330H${n(beam + 62)}Z" fill="${gold}" opacity=".13"/>`) +
    dot(70, 46, 26, gold) +
    repeat(8, (k) => turn(k * 45 + f * 40, 70, 46, path('M70 10v-9', gold, 4))) +
    // three soil beds
    [0, 1, 2]
      .map((i) => {
        const x = 40 + i * 150;
        return (
          rect(x, 330, 130, 62, ['#6d4630', earth, '#a9825c'][i], 8, outline) +
          repeat(3, (k) => {
            const px = x + 26 + k * 39,
              h = 30 + i * 9 + k * 4;
            return (
              path(`M${px} 330v${-h}`, leaf, 4) +
              path(`M${px} ${330 - h * 0.6}q-14 -10 -18 2M${px} ${330 - h * 0.8}q14 -10 18 2`, leaf, 4)
            );
          }) +
          (Math.abs(beam - x - 65) < 62 && a < 1 ? rect(x - 5, 325, 140, 72, 'none', 11, `stroke="${gold}" stroke-width="3"`) : '') +
          chip(x + 65, 412, ['A', 'B', 'C'][i], ice, 13)
        );
      })
      .join('') +
    // soil meter and probe
    path(`M255 ${n(tip - 86)}C255 150 330 96 400 150`, line, 7) +
    path(`M255 ${n(tip - 86)}C255 150 330 96 400 150`, slate, 3.5) +
    rect(249, tip - 86, 12, 86, steel, 5, outline) +
    path(`M255 ${n(tip)}l-6 -12h12Z`, line, 2, steel) +
    rect(396, 110, 112, 150, '#1c7a72', 14, outline) +
    rect(408, 124, 88, 78, line, 8) +
    rect(418, 176, 68, 12, '#16393b', 4) +
    rect(418, 176, (68 * reading) / 14, 12, '#7af5a2', 4) +
    text(418, 172, '0', ice, 10, 'start') +
    text(452, 172, '7', ice, 10) +
    text(486, 172, '14', ice, 10, 'end') +
    text(452, 152, b > 0.35 || c > 0 ? `pH ${reading.toFixed(1)}` : 'pH —', '#7af5a2', 17, 'middle', 800) +
    text(452, 232, t('Soil meter', 'පාංශු මානය'), ice, 12) +
    // wind sensor
    path('M585 398V112', line, 9) +
    path('M585 398V112', steel, 4.5) +
    repeat(3, (k) => {
      const angle = spin + (k * Math.PI * 2) / 3,
        x = 585 + 46 * Math.cos(angle),
        depth = Math.sin(angle);
      return path(`M585 112H${n(x)}`, steel, 3.5) + dot(x, 112, 10 + 3 * depth, gold, outline);
    }) +
    dot(585, 112, 6, line) +
    text(585, 86, t('Wind sensor', 'සුළං සංවේදකය'), ice, 12) +
    show(c, repeat(3, (k) => path(`M${500 + k * 14} ${150 + k * 26}h70`, ice, 2.5, 'none', `stroke-dasharray="14 12" stroke-dashoffset="${n(-f * 900 - k * 9)}" opacity=".6"`))) +
    // the record keeps soil and weather apart
    card(40, 428, 560, 48) +
    path('M320 436v32', ice, 1.5, 'none', 'opacity=".3"') +
    text(60, 458, t('Soil', 'පස'), gold, 14, 'start', 800) +
    text(300, 458, b >= 1 || c > 0 ? 'pH 6.4' : '—', '#fff', 15, 'end') +
    text(340, 458, t('Weather', 'කාලගුණය'), gold, 14, 'start', 800) +
    text(580, 458, c > 0 ? `${wind.toFixed(0)} km/h` : '—', '#fff', 15, 'end')
  );
}

/* ---------- 1 · Is this plot suitable? pH and EC ---------- */
const plots = [
  ['A', 6.0, 1.0],
  ['B', 7.6, 0.8],
  ['C', 5.8, 2.8],
];
function suitability(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    X = (pH) => 330 + (pH - 4) * 50,
    Y = (ec) => 380 - ec * 60;
  return (
    board +
    text(320, 40, `${t('Crop needs', 'බෝගයට අවශ්‍ය')}: pH 5.5–6.5 · EC < 1.5 mS/cm`, '#fff', 16) +
    // soil solutions with the probe in each
    plots
      .map(([name, pH, ec], k) => {
        const y = 86 + k * 108,
          u = ease(seg(a, k * 0.25, k * 0.25 + 0.5)),
          v = ease(seg(b, k * 0.25, k * 0.25 + 0.5));
        return (
          beaker(46, y, 70, 76, ['#c9a36b', '#b98f5e', '#d1b282'][k]) +
          rect(77, y - 14, 8, 62, steel, 4, outline) +
          dot(40, y + 6, 13, gold, outline) +
          text(40, y + 11, name, line, 14, 'middle', 800) +
          text(134, y + 30, u > 0.6 ? `pH ${pH.toFixed(1)}` : 'pH —', u >= 1 ? '#fff' : ice, 15, 'start', 800) +
          text(134, y + 56, v > 0.6 ? `EC ${ec.toFixed(1)}` : 'EC —', v >= 1 ? '#fff' : ice, 15, 'start', 800)
        );
      })
      .join('') +
    // chart: pH across, EC up
    rect(330, 140, 250, 240, '#12383c', 6) +
    rect(X(5.5), 140, 50, 240, teal, 0, `opacity="${n(0.16 + 0.1 * (1 - c))}"`) +
    rect(330, Y(1.5), 250, 90, teal, 0, `opacity="${n(0.1 * Math.min(1, b * 3 + c))}"`) +
    show(c, rect(X(5.5), Y(1.5), 50, 90, teal, 0, 'opacity=".55"') + rect(X(5.5), Y(1.5), 50, 90, 'none', 0, `stroke="${teal}" stroke-width="3"`)) +
    show(b * 3 + c, path(`M330 ${Y(1.5)}h250`, teal, 2, 'none', 'stroke-dasharray="6 5"')) +
    path(`M330 140V380H580`, ice, 2.5) +
    repeat(6, (k) => path(`M${X(4 + k)} 380v6`, ice, 2) + text(X(4 + k), 402, String(4 + k), ice, 12)) +
    repeat(5, (k) => path(`M330 ${Y(k)}h-6`, ice, 2) + text(316, Y(k) + 4, String(k), ice, 12, 'end')) +
    text(600, 402, 'pH', gold, 14, 'middle', 800) +
    text(330, 126, 'EC (mS/cm)', gold, 13, 'start', 800) +
    plots
      .map(([name, pH, ec], k) => {
        const u = ease(seg(a, k * 0.25, k * 0.25 + 0.5)),
          v = ease(seg(b, k * 0.25, k * 0.25 + 0.5)),
          x = mix(330, X(pH), u),
          y = mix(380, Y(ec), v),
          good = k === 0;
        return (
          show(u * 4, dot(x, y, 12, c > 0 ? (good ? teal : coral) : gold, outline) + text(x, y + 5, name, line, 13, 'middle', 800)) +
          show(
            seg(c, 0.15 + k * 0.2, 0.35 + k * 0.2),
            chip(
              x + (k === 1 ? 32 : 0),
              y - 26,
              good ? '✓ ' + t('suitable', 'සුදුසුයි') : k === 1 ? t('pH too high', 'pH වැඩියි') : t('EC too high', 'EC වැඩියි'),
              good ? teal : coral,
              12,
            ),
          )
        );
      })
      .join('') +
    card(40, 428, 560, 44) +
    text(
      320,
      456,
      c > 0
        ? t('Only plot A is inside both limits', 'සීමා දෙකම තුළ ඇත්තේ A බිම පමණි')
        : b > 0
          ? t('EC rises with dissolved salts', 'දියවූ ලවණ සමඟ EC වැඩි වේ')
          : t('pH 7 is neutral. Lower is more acidic.', 'pH 7 උදාසීනයි. අඩු අගය වඩා ආම්ලිකයි.'),
      c > 0 ? teal : ice,
      14,
    )
  );
}

/* ---------- 2 · Check the pH meter with a buffer ---------- */
function meter(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    lift = ease(seg(c, 0, 0.2)) - ease(seg(c, 0.55, 0.75)),
    x = c > 0 ? mix(140, 310, ease(seg(c, 0.2, 0.55))) : 140,
    tip = c > 0 ? mix(372, 236, lift) : mix(236, 372, ease(seg(a, 0, 0.5))),
    settle = seg(c, 0.75, 1),
    value =
      c > 0
        ? c < 0.1
          ? 7
          : c < 0.75
            ? null
            : 5.8 + 0.5 * (1 - settle) * Math.cos(settle * 14)
        : b > 0
          ? mix(7.3, 7, ease(seg(b, 0.2, 0.8)))
          : a < 0.5
            ? null
            : mix(6.3, 7.3, ease(seg(a, 0.5, 0.95))),
    rinsing = c > 0.2 && c < 0.5,
    done = c >= 1;
  return (
    board +
    path('M30 404H410', steel, 4) +
    // buffer of known pH
    beaker(92, 296, 96, 104, '#7fd0c4') +
    chip(140, 428, `${t('Buffer', 'ස්වාරක්ෂකය')} · pH 7.0`, teal, 13) +
    // soil sample in water
    beaker(262, 296, 96, 104, '#a67c52') +
    repeat(6, (k) => dot(276 + k * 14, 388 - (k % 2) * 5, 3, '#5d3f27')) +
    chip(310, 428, t('Soil sample', 'පස් නියැදිය'), gold, 13) +
    // rinse between liquids
    (rinsing
      ? repeat(4, (k) => dot(x - 12 + k * 8, tip - 60 + ((c * 900 + k * 17) % 70), 3, water)) + chip(x + 62, tip - 60, t('Rinse', 'සෝදන්න'), water, 13)
      : '') +
    // electrode and cable
    path(`M${n(x)} ${n(tip - 120)}C${n(x)} 90 420 80 452 180`, line, 7) +
    path(`M${n(x)} ${n(tip - 120)}C${n(x)} 90 420 80 452 180`, slate, 3.5) +
    rect(x - 7, tip - 120, 14, 108, '#dfeaf0', 6, outline) +
    dot(x, tip - 10, 10, '#bfe6ff', outline) +
    // meter
    rect(440, 150, 172, 196, '#1c7a72', 16, outline) +
    rect(456, 166, 140, 66, line, 8) +
    text(526, 213, value === null ? '–.––' : value.toFixed(2), value === null ? slate : '#7af5a2', 34, 'middle', 800) +
    text(584, 184, 'pH', '#7af5a2', 11, 'end') +
    dot(526, 286, 30, '#134f4a', outline) +
    turn(-70 * ease(seg(b, 0.2, 0.8)), 526, 286, path('M526 286v-24', gold, 5)) +
    text(526, 336, t('CAL', 'ක්‍රමාංකනය'), ice, 11) +
    // what the reading means
    card(40, 40, 360, 56) +
    text(
      220,
      74,
      done
        ? `pH 5.8 · ${t('acidic soil', 'ආම්ලික පසකි')}`
        : c > 0
          ? t('Rinse, then measure the sample', 'සෝදා නියැදිය මනින්න')
          : b >= 0.8
            ? `7.00 = 7.0 ✓ ${t('calibrated', 'ක්‍රමාංකිතයි')}`
            : b > 0.2
              ? t('Adjust until it matches the label', 'ලේබලයට ගැළපෙන තෙක් සකසන්න')
              : a >= 0.95 || b > 0
                ? `${t('Meter', 'මානය')} 7.30 ≠ ${t('label', 'ලේබලය')} 7.0`
              : t('The buffer label says pH 7.0', 'ස්වාරක්ෂක ලේබලයේ pH 7.0'),
      done || b >= 0.8 ? (c > 0 && !done ? ice : teal) : b > 0.2 ? gold : a >= 0.95 || b > 0 ? coral : ice,
      15,
    )
  );
}

/* ---------- 3 · Soil colour on a Munsell page ---------- */
const values = [8, 7, 6, 5, 4, 3, 2],
  chromas = [1, 2, 3, 4, 6, 8];
// Illustrative screen colours for one hue page, not calibrated Munsell chips.
const tone = (value, chroma) => `hsl(32,${n(Math.min(88, chroma * 11))}%,${n(value * 10 + 2)}%)`;
function munsell(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    rowY = (value) => 104 + (8 - value) * 46,
    // The dry soil is compared up the chroma 4 column, then moistened and matched again.
    scan = mix(3, 6, ease(seg(b, 0.3, 0.85))),
    wet = ease(seg(c, 0.1, 0.4)),
    shade = mix(6, 4, wet),
    place = c > 0 ? mix(6, 4, ease(seg(c, 0.45, 0.8))) : scan,
    arrive = ease(seg(b, 0, 0.3)),
    sx = b > 0 || c > 0 ? mix(520, 296, arrive) : 520,
    sy = b > 0 || c > 0 ? mix(170, rowY(place) + 17, arrive) : 170,
    dry = b >= 0.85 || c > 0,
    moist = c >= 0.8,
    ring = (value) => rect(248, rowY(value) - 4, 42, 42, 'none', 6, `stroke="${gold}" stroke-width="4"`);
  return (
    board +
    // the hue page
    rect(60, 36, 330, 420, '#f1e7d3', 14, outline) +
    rect(84, 20, 96, 34, gold, 8, outline) +
    text(132, 43, '10YR', line, 16, 'middle', 800) +
    values
      .map(
        (value) =>
          text(98, rowY(value) + 23, value + '/', line, 13, 'middle', 800) +
          chromas.map((chroma, k) => rect(120 + k * 44, rowY(value), 34, 34, tone(value, chroma), 4, `stroke="${line}" stroke-opacity=".35"`)).join(''),
      )
      .join('') +
    chromas.map((chroma, k) => text(137 + k * 44, 440, '/' + chroma, line, 13, 'middle', 800)).join('') +
    // how to read the page
    show(seg(a, 0, 0.25) + b + c, path('M190 14h66', gold, 2.5) + text(262, 19, t('Hue: one page', 'පැහැය: එක් පිටුවක්'), gold, 13, 'start', 800)) +
    show(seg(a, 0.3, 0.55) + b + c, path('M42 420V110m-7 12l7 -12 7 12', ice, 3) + turn(-90, 30, 270, text(30, 274, t('Value: lighter', 'දීප්තිය: වැඩි වේ'), ice, 13))) +
    show(seg(a, 0.6, 0.85) + b + c, path('M120 470H380m-12 -7l12 7 -12 7', ice, 3) + text(250, 484, t('Chroma: stronger', 'තීව්‍රතාව: වැඩි වේ'), ice, 12)) +
    (moist ? ring(4) : dry && c < 0.45 ? ring(6) : '') +
    // the soil sample
    dot(sx, sy, 19, tone(shade, 4), outline) +
    repeat(5, (k) => dot(sx - 9 + k * 5, sy - 5 + ((k * 7) % 11), 1.8, line, 'opacity=".35"')) +
    (c > 0 && c < 0.4 ? repeat(3, (k) => dot(sx - 8 + k * 8, sy - 70 + ((c * 600 + k * 23) % 50), 3.5, water)) : '') +
    // the record
    card(410, 220, 214, 236) +
    text(517, 250, '10YR 6/4', '#fff', 20, 'middle', 800) +
    path('M462 258h42M512 258h10M532 258h10', gold, 2.5) +
    text(483, 276, t('hue', 'පැහැය'), gold, 11) +
    text(517, 292, t('value', 'දීප්තිය'), gold, 11) +
    text(551, 276, t('chroma', 'තීව්‍රතාව'), gold, 11) +
    path('M426 306h182', ice, 1.5, 'none', 'opacity=".3"') +
    text(430, 340, t('Dry', 'වියළි'), ice, 14, 'start', 800) +
    text(604, 340, dry ? '10YR 6/4' : '—', dry ? '#fff' : slate, 15, 'end') +
    rect(430, 352, 174, 14, dry ? tone(6, 4) : '#16393b', 4) +
    text(430, 400, t('Moist', 'තෙත්'), ice, 14, 'start', 800) +
    text(604, 400, moist ? '10YR 4/4' : '—', moist ? '#fff' : slate, 15, 'end') +
    rect(430, 412, 174, 14, moist ? tone(4, 4) : '#16393b', 4) +
    show(c > 0 ? 0 : 1 - b * 4, text(520, 132, t('Soil sample', 'පස් නියැදිය'), ice, 13))
  );
}

/* ---------- 4 · Particle density ---------- */
function density(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    mass = 39 * ease(seg(a, 0.1, 0.9)),
    carry = ease(seg(b, 0, 0.3)) - ease(seg(c, 0, 0.3)),
    pour = ease(seg(b, 0.3, 0.85)),
    level = 50 + 15 * pour,
    Y = (volume) => 400 - volume * 2.9,
    dx = mix(130, 300, carry),
    dy = mix(318, 84, carry),
    heap = (b > 0 || c > 0 ? 1 - pour : mass / 39) * 22;
  return (
    board +
    // balance
    rect(40, 342, 180, 62, '#1c7a72', 12, outline) +
    rect(52, 330, 156, 14, steel, 5, outline) +
    rect(84, 356, 92, 34, line, 6) +
    text(130, 380, `${(carry > 0.05 || c > 0 ? 0 : mass).toFixed(1)} g`, '#7af5a2', 17, 'middle', 800) +
    text(130, 428, t('Balance', 'තරාදිය'), ice, 13) +
    show(a >= 0.9 || b > 0 || c > 0 ? 1 : 0, chip(130, 300 - 40 * carry, 'm = 39 g', gold, 14)) +
    // dry soil falling onto the dish
    (a > 0 && a < 0.9 && b === 0 ? repeat(5, (k) => dot(112 + k * 9, 230 + ((a * 500 + k * 31) % 84), 3, earth)) : '') +
    // dish of soil, carried to the cylinder and tipped
    turn(
      55 * pour * (1 - seg(b, 0.9, 1)),
      dx + 40,
      dy,
      (heap > 0.5 ? `<path d="M${n(dx - 30)} ${n(dy)}q30 ${n(-heap * 2)} 60 0Z" fill="${earth}" ${outline}/>` : '') +
        path(`M${n(dx - 40)} ${n(dy)}h80l-10 12h-60Z`, line, 3, steel, 'stroke-linejoin="round"'),
    ) +
    (pour > 0 && pour < 1 ? repeat(6, (k) => dot(352 + ((k * 7) % 12), 110 + ((b * 700 + k * 47) % (Y(level) - 110)), 3, earth)) : '') +
    // measuring cylinder
    rect(322, Y(level), 76, 400 - Y(level), water, 2, 'opacity=".85"') +
    rect(322, 400 - 44 * pour, 76, 44 * pour, earth, 2) +
    (pour > 0 && pour < 1 ? repeat(4, (k) => dot(336 + k * 16, Y(level) + 8 + ((300 - b * 420 + k * 40) % 90 + 90) % 90, 3, '#e6f6ff', 'opacity=".8"')) : '') +
    path(`M318 96V404H402V96`, line, 9, 'none', 'stroke-linejoin="round"') +
    path(`M318 96V404H402V96`, steel, 4, 'none', 'stroke-linejoin="round"') +
    repeat(11, (k) => path(`M402 ${n(Y(k * 10))}h${k % 5 ? 8 : 16}`, steel, 2) + (k % 5 ? '' : text(424, Y(k * 10) + 4, String(k * 10), ice, 11, 'start'))) +
    text(360, 428, 'cm³', ice, 13) +
    path(`M300 ${n(Y(50))}h18`, gold, 3) +
    text(294, Y(50) + 5, '50', gold, 14, 'end', 800) +
    show(pour, path(`M300 ${n(Y(level))}h18`, teal, 3) + text(294, Y(level) + 5, level.toFixed(0), teal, 14, 'end', 800)) +
    show(c * 3, path(`M270 ${n(Y(50))}V${n(Y(65))}m-6 0h12m-12 ${n(Y(50) - Y(65))}h12`, '#fff', 2.5) + turn(-90, 256, Y(57.5), text(256, Y(57.5) + 4, '15 cm³', '#fff', 13))) +
    // the sum
    card(450, 150, 170, 220) +
    text(535, 184, t('Particle density', 'සත්‍ය ඝනත්වය'), gold, 13, 'middle', 800) +
    text(535, 212, t('mass ÷ volume', 'ස්කන්ධය ÷ පරිමාව'), ice, 12) +
    text(535, 256, `${a >= 0.9 || b > 0 || c > 0 ? '39 g' : '? g'} ÷ ${c > 0.3 ? '15 cm³' : '? cm³'}`, '#fff', 15) +
    show(seg(c, 0.5, 0.7), text(535, 300, '= 2.6 g/cm³', teal, 20, 'middle', 800) + text(535, 340, t('Pore space is left out', 'සිදුරු ඉඩ ඇතුළත් නැත'), ice, 11)) +
    card(40, 444, 380, 36) +
    text(
      230,
      467,
      c > 0 ? '65 − 50 = 15 cm³ ' + t('of solids', 'ඝන අංශු') : b > 0 ? t('Water rises as the solids sink', 'ඝන අංශු ගිලෙන විට ජල මට්ටම ඉහළ යයි') : t('Start: 50 cm³ of water', 'ආරම්භය: ජලය 50 cm³'),
      ice,
      14,
    )
  );
}

// Zone, then job id. Entry 0 is the workshop overview, which keeps the zone's own captions.
const scenes = {
  1: {
    0: { draw: station },
    1: {
      draw: suitability,
      steps: [
        'Measure the pH of each soil solution. pH shows how acidic it is.~එක් එක් පාංශු ද්‍රාවණයේ pH මනින්න. pH ආම්ලිකතාව දක්වයි.',
        'Measure EC as well. More dissolved salts give a higher EC.~EC ද මනින්න. දියවූ ලවණ වැඩි වන විට EC වැඩි වේ.',
        'Compare both readings with the crop’s limits. A plot must pass both.~අගයන් දෙකම බෝගයේ සීමා සමඟ සසඳන්න. බිම සීමා දෙකම සපුරාලිය යුතුය.',
      ],
    },
    2: {
      draw: meter,
      steps: [
        'Dip the rinsed electrode in a buffer of known pH. This meter reads 0.3 too high.~සේදූ ඉලෙක්ට්‍රෝඩය දන්නා pH ඇති ස්වාරක්ෂකයේ ගිල්වන්න. මෙම මානය 0.3 ක් වැඩියෙන් පෙන්වයි.',
        'Calibrate: adjust the meter until it shows the value on the buffer label.~ක්‍රමාංකනය: මානය ස්වාරක්ෂක ලේබලයේ අගය පෙන්වන තෙක් සකසන්න.',
        'Rinse again, then measure the soil sample. Wait for a steady reading.~නැවත සෝදා පස් නියැදිය මනින්න. පාඨාංකය ස්ථාවර වන තෙක් රැඳෙන්න.',
      ],
    },
    3: {
      draw: munsell,
      steps: [
        'A Munsell page shows one hue. Value runs up the side and chroma runs across.~මන්සල් පිටුවක ඇත්තේ එක් පැහැයකි. දීප්තිය සිරස්වද තීව්‍රතාව තිරස්වද වෙනස් වේ.',
        'Hold the dry soil beside the chips in the same light until one matches.~එකම ආලෝකයේ වියළි පස වර්ණ කොටු අසල තබා ගැළපෙන කොටුව සොයන්න.',
        'Moisten the soil and match again. Record hue, value/chroma and the moisture state.~පස තෙත් කර නැවත ගළපන්න. පැහැය, දීප්තිය/තීව්‍රතාව හා තෙත් බව සටහන් කරන්න.',
      ],
    },
    4: {
      draw: density,
      steps: [
        'Weigh the oven-dry soil. This is the mass of the solids.~උදුනේ වියළූ පස කිරන්න. මෙය ඝන අංශුවල ස්කන්ධයයි.',
        'Add it to a known volume of water and let the air bubbles escape.~දන්නා ජල පරිමාවකට පස එක් කර වායු බුබුළු ඉවත් වීමට ඉඩ දෙන්න.',
        'The rise in level is the volume of the solids alone. Divide mass by that volume.~මට්ටමේ වැඩිවීම ඝන අංශුවල පරිමාව පමණි. ස්කන්ධය එම පරිමාවෙන් බෙදන්න.',
      ],
    },
  },
};
// Returns the diagram for a workshop (job 0) or one of its practicals, or null where none is drawn yet.
export function workshopScene(zone, job, t, f = 0) {
  const entry = scenes[zone]?.[job || 0] || scenes[zone]?.[0];
  if (!entry) return null;
  return { art: defs + entry.draw(t, Math.min(1, Math.max(0, f))), steps: entry.steps };
}
export const drawn = Object.entries(scenes).flatMap(([zone, list]) => Object.keys(list).map((job) => [+zone, +job]));
