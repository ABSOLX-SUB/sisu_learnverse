// Workshop 6 · Poultry. Each diagram is a pure function of the demo position f (0 to 1).
// The figures are original worked examples. They differ from the practical questions on purpose.
import {
  ice, teal, gold, seg, ease, mix, n, repeat, path, text, chip,
  line, steel, coral, water, rect, dot, show, at, board, card, outline,
} from './scene-kit.js';

const chickYellow = '#ffd866',
  litter = '#b8935a';
const rnd = (k, s = 1) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const note = (words, tone = ice) => card(40, 430, 560, 44) + text(320, 457, words, tone, 14);
// A chick seen from above, facing the centre of the pen at (cx, cy).
const chick = (x, y, cx, cy) => {
  const d = Math.hypot(cx - x, cy - y) || 1;
  return dot(x, y, 9, chickYellow, outline) + dot(x + ((cx - x) / d) * 9, y + ((cy - y) / d) * 9, 3, '#f08a3c');
};
// The round pen: litter floor, guard ring and a heater hanging over the middle.
const pen = (cx, cy, r, glow) =>
  dot(cx, cy, r, litter, `stroke="${line}" stroke-width="10"`) +
  dot(cx, cy, r, 'none', `stroke="${steel}" stroke-width="4"`) +
  dot(cx, cy, r * 0.55, coral, `opacity="${n(0.12 + 0.2 * glow)}"`) +
  dot(cx, cy, r * 0.3, coral, `opacity="${n(0.15 + 0.25 * glow)}"`);
const heater = (cx, cy) => dot(cx, cy, 15, '#e2553f', outline) + dot(cx, cy, 6, gold);
// Thermometer scale from 25 to 40 °C with the comfort band marked.
const gauge = (x, y, value, t) => {
  const at2 = (v) => y + 200 - ((v - 25) / 15) * 200;
  return (
    rect(x, y, 18, 200, '#16393b', 9, outline) +
    rect(x, at2(35), 18, at2(32) - at2(35), teal, 0, 'opacity=".55"') +
    rect(x + 4, at2(value), 10, y + 200 - at2(value), coral, 5) +
    [25, 30, 35, 40].map((v) => path(`M${x + 22} ${n(at2(v))}h8`, ice, 2) + text(x + 36, at2(v) + 4, String(v), ice, 11, 'start')).join('') +
    text(x - 8, at2(33.5) + 4, t('comfort', 'සුවපහසු'), teal, 11, 'end')
  );
};

/* ---------- Workshop overview ---------- */
const flock = Array.from({ length: 12 }, (_, k) => [(k / 12) * 2 * Math.PI + rnd(k) * 0.4, 44 + rnd(k, 2) * 72]);
function brooder(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    cx = 210,
    cy = 226,
    spread = b > 0 || c > 0 ? mix(0.45, 1, ease(b)) : 0.45;
  return (
    board +
    pen(cx, cy, 150, 0.6) +
    show(c, [40, 80, 120].map((r, k) => dot(cx, cy, r, 'none', `stroke="${ice}" stroke-width="1.5" stroke-dasharray="5 7"`) + text(cx + r - 4, cy + 16, `${(k + 1) * 20}`, ice, 11, 'end')).join('') + text(cx + 146, cy + 16, 'cm', ice, 11, 'end')) +
    flock.map(([angle, r]) => chick(cx + Math.cos(angle) * r * spread, cy + Math.sin(angle) * r * spread, cx, cy)).join('') +
    heater(cx, cy) +
    (b === 0 && c === 0 ? dot(cx, cy, 26 + 4 * Math.sin(a * 12), 'none', `stroke="${gold}" stroke-width="3"`) : '') +
    show(1 - b * 3, chip(cx, cy - 84, t('Heater', 'තාපකය'), gold, 13)) +
    // sensor at chick height
    show(seg(c, 0.4, 0.6), path(`M${cx + 60} ${cy - 150}V${cy - 62}`, steel, 3) + dot(cx + 60, cy - 60, 6, water, outline)) +
    card(390, 80, 220, 250) +
    text(500, 112, t('What you can see', 'දැකිය හැකි දේ'), gold, 13, 'middle', 800) +
    text(500, 142, b > 0 || c > 0 ? t('Spacing: wider', 'පරතරය: වැඩි වී ඇත') : t('Spacing: close', 'පරතරය: ළඟින්'), '#fff', 14) +
    show(c, text(500, 170, t('Distance: 20 to 60 cm', 'දුර: 20 සිට 60 cm'), '#fff', 14)) +
    path('M406 196h188', ice, 1.5, 'none', 'opacity=".3"') +
    text(500, 228, t('What needs a sensor', 'සංවේදකයක් අවශ්‍ය දේ'), gold, 13, 'middle', 800) +
    text(500, 270, c > 0.6 ? '32 °C' : '? °C', c > 0.6 ? teal : ice, 30, 'middle', 800) +
    text(500, 300, t('at chick height', 'පැටවුන්ගේ උස මට්ටමේ'), ice, 12) +
    note(
      c > 0.6
        ? t('Spacing is a clue. The sensor gives the temperature.', 'පරතරය ඉඟියකි. උෂ්ණත්වය දෙන්නේ සංවේදකයයි.')
        : c > 0
          ? t('Measure how far each chick is from the heater', 'එක් එක් පැටවා තාපකයෙන් කොපමණ දුරදැයි මනින්න')
          : b > 0
            ? t('The chicks move out from the centre', 'පැටවුන් මැදින් පිටතට ගමන් කරයි')
            : t('The heater hangs over the middle of the pen', 'තාපකය කොටුවේ මැදට ඉහළින් එල්ලා ඇත'),
      c > 0.6 ? teal : ice,
    )
  );
}

/* ---------- 21 · Simple egg incubator ---------- */
const target = 37.5;
const chamber = (u) => {
  if (u < 1 / 3) return 35;
  const b = u * 3 - 1;
  if (b <= 1) return 35 + 3.1 * b;
  const c = b - 1;
  return c < 0.35 ? mix(38.1, 37.2, c / 0.35) : c < 0.65 ? mix(37.2, 37.8, (c - 0.35) / 0.3) : mix(37.8, 37.5, (c - 0.65) / 0.35);
};
function incubate(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    now = chamber(f),
    on = b > 0 && now < target - 0.001,
    error = now - target,
    gx = (u) => 384 + u * 206,
    gy = (v) => 300 - ((v - 34.5) / 4) * 190,
    trace = 'M' + Array.from({ length: 61 }, (_, k) => `${n(gx((k / 60) * f))} ${n(gy(chamber((k / 60) * f)))}`).join('L');
  return (
    board +
    // chamber
    rect(40, 70, 300, 250, '#17383d', 14, outline) +
    rect(52, 82, 276, 226, on ? '#4a2f24' : '#1d4348', 8, `opacity="${on ? 0.75 : 1}"`) +
    path('M70 276H310', steel, 4) +
    repeat(5, (k) => `<ellipse cx="${98 + k * 46}" cy="258" rx="15" ry="19" fill="#f6ead4" ${outline}/>`) +
    // heater bulb
    path('M110 82v22', steel, 4) +
    (on ? dot(110, 122, 34, gold, 'opacity=".28"') : '') +
    dot(110, 122, 16, on ? gold : '#56646b', outline) +
    // sensor
    path('M270 82v70', steel, 3) +
    dot(270, 154, 7, water, outline) +
    // controller
    rect(120, 340, 140, 62, '#0c2030', 10, outline) +
    text(190, 366, t('Controller', 'පාලකය'), gold, 12, 'middle', 800) +
    text(190, 390, `${t('target', 'ඉලක්කය')} 37.5 °C`, '#fff', 13) +
    path('M270 154h52v216h-62', water, 2.5, 'none', 'stroke-dasharray="6 5"') +
    path('M120 370H62V122h32', on ? gold : steel, 2.5, 'none', 'stroke-dasharray="6 5"') +
    show(seg(a, 0.1, 0.3) * (1 - b * 3), chip(160, 122, t('Heater', 'තාපකය'), gold, 12)) +
    show(seg(a, 0.35, 0.55) * (1 - b * 3), chip(214, 186, t('Sensor', 'සංවේදකය'), water, 12)) +
    show(seg(a, 0.6, 0.8) * (1 - b * 3), chip(190, 226, t('Eggs', 'බිත්තර'), ice, 12)) +
    show(b * 3 + c, chip(190, 110, on ? t('Heater ON', 'තාපකය ක්‍රියාත්මකයි') : t('Heater OFF', 'තාපකය නිවා ඇත'), on ? gold : ice, 13)) +
    // graph
    card(360, 70, 250, 250) +
    path(`M384 ${n(gy(target))}H590`, teal, 2, 'none', 'stroke-dasharray="7 5"') +
    text(392, gy(target) - 8, '37.5', teal, 11, 'start', 800) +
    path('M384 96V300H590', ice, 2) +
    [35, 36, 37, 38].map((v) => text(378, gy(v) + 4, String(v), ice, 10, 'end')).join('') +
    text(590, 314, t('time', 'කාලය'), ice, 10, 'end') +
    path(trace, coral, 3.5) +
    dot(gx(f), gy(now), 6, coral, outline) +
    // readings
    card(360, 336, 250, 76) +
    text(376, 364, t('Reading', 'පාඨාංකය'), gold, 12, 'start', 800) +
    text(594, 364, `${now.toFixed(1)} °C`, '#fff', 16, 'end', 800) +
    text(376, 394, t('Error', 'දෝෂය'), gold, 12, 'start', 800) +
    text(594, 394, `${error > 0.04 ? '+' : error < -0.04 ? '−' : ''}${Math.abs(error).toFixed(1)} °C`, Math.abs(error) < 0.35 ? teal : coral, 16, 'end', 800) +
    note(
      c > 0.65
        ? t('The chamber settles close to 37.5 °C', 'කුටීරය 37.5 °C ආසන්නයේ ස්ථාවර වේ')
        : b > 0 && !on
          ? t('Above target: heater off, so the error shrinks', 'ඉලක්කයට ඉහළින්: තාපකය නිවේ, එවිට දෝෂය අඩු වේ')
          : c > 0
            ? t('Slightly below again, so the heater comes back on', 'නැවත මදක් පහළ ගිය බැවින් තාපකය යළි ක්‍රියාත්මක වේ')
            : b > 0
              ? t('Below target: the heater stays on', 'ඉලක්කයට පහළින්: තාපකය ක්‍රියාත්මකව පවතී')
              : t('The sensor reports, the controller compares, the heater acts', 'සංවේදකය දක්වයි, පාලකය සසඳයි, තාපකය ක්‍රියා කරයි'),
      c > 0.65 ? teal : ice,
    )
  );
}

/* ---------- 22 · Floor brooder for chicks ---------- */
// Each chick has three places: huddled under the heater, pressed to the guard, and evenly spread.
const brood = Array.from({ length: 16 }, (_, k) => {
  const angle = (k / 16) * 2 * Math.PI + rnd(k, 3) * 0.3;
  return { angle, near: 22 + rnd(k, 4) * 26, far: 118 + rnd(k, 5) * 14, even: k % 2 ? 58 + rnd(k, 6) * 16 : 96 + rnd(k, 7) * 16 };
});
function floor(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    cx = 200,
    cy = 226,
    reading = c > 0 ? mix(38, 33, ease(c)) : b > 0 ? mix(27, 38, ease(b)) : 27,
    state = c > 0.7 ? 2 : c > 0 ? 3 : b > 0.7 ? 1 : b > 0 ? 3 : 0;
  return (
    board +
    pen(cx, cy, 150, (reading - 25) / 15) +
    // feeder and drinker inside the guard
    rect(cx - 122, cy - 12, 20, 44, '#d94f4f', 6, outline) +
    dot(cx + 108, cy + 30, 13, water, outline) +
    brood
      .map(({ angle, near, far, even }) => {
        const r = c > 0 ? mix(far, even, ease(c)) : b > 0 ? mix(near, far, ease(b)) : mix(even, near, 0.4 + 0.6 * ease(a));
        return chick(cx + Math.cos(angle) * r, cy + Math.sin(angle) * r, cx, cy);
      })
      .join('') +
    heater(cx, cy) +
    show(1 - a * 3, chip(cx, cy - 172, t('Guard ring', 'ආරක්ෂක වළල්ල'), ice, 12) + chip(cx - 112, cy + 56, t('Feed', 'ආහාර'), ice, 11) + chip(cx + 108, cy + 62, t('Water', 'ජලය'), ice, 11)) +
    card(390, 70, 220, 340) +
    gauge(470, 100, reading, t) +
    text(500, 340, `${reading.toFixed(0)} °C`, state === 2 ? teal : '#fff', 26, 'middle', 800) +
    text(
      500,
      372,
      state === 0 ? t('Too cool', 'සිසිල් වැඩියි') : state === 1 ? t('Too hot', 'උණුසුම වැඩියි') : state === 2 ? t('Comfortable', 'සුවපහසුයි') : t('changing…', 'වෙනස් වෙමින්…'),
      state === 2 ? teal : state === 3 ? ice : coral,
      15,
      'middle',
      800,
    ) +
    text(500, 396, state === 0 ? t('raise the heat', 'තාපය වැඩි කරන්න') : state === 1 ? t('lower the heat', 'තාපය අඩු කරන්න') : state === 2 ? t('leave it as it is', 'එලෙසම තබන්න') : '', ice, 12) +
    note(
      state === 2
        ? t('Evenly spread, eating and drinking: comfortable', 'ඒකාකාරව විසිරී, කමින් බොමින් සිටී: සුවපහසුයි')
        : c > 0
          ? t('The heat is lowered and the chicks move back in', 'තාපය අඩු කළ විට පැටවුන් නැවත ඇතුළට එයි')
          : b > 0
            ? t('Too hot: they press against the guard, away from the heater', 'උණුසුම වැඩියි: තාපකයෙන් ඈත්ව වළල්ලට තෙරපේ')
            : t('Too cool around them: they huddle under the heater', 'අවට සිසිල් වැඩියි: තාපකය යට ගුලි වේ'),
      state === 2 ? teal : ice,
    )
  );
}

// Job id, then its diagram. Entry 0 is the workshop overview, which keeps the zone's own captions.
export const poultry = {
  0: { draw: brooder },
  21: {
    draw: incubate,
    steps: [
      'A heater warms the chamber. A sensor reads the temperature for the controller.~තාපකය කුටීරය උණුසුම් කරයි. සංවේදකය උෂ්ණත්වය පාලකයට දක්වයි.',
      'Below the target the controller keeps the heater on, so the reading climbs.~ඉලක්කයට පහළින් ඇති විට පාලකය තාපකය ක්‍රියාත්මකව තබයි. පාඨාංකය ඉහළ යයි.',
      'Above the target it switches the heater off. The response opposes the error.~ඉලක්කයට ඉහළින් ඇති විට තාපකය නිවයි. ප්‍රතිචාරය දෝෂයට විරුද්ධව ක්‍රියා කරයි.',
    ],
  },
  22: {
    draw: floor,
    steps: [
      'When the area around them is too cool, chicks huddle under the heater.~අවට සිසිල් වැඩි වූ විට පැටවුන් තාපකය යට ගුලි වේ.',
      'When it is too hot, they move away and press against the guard ring.~උණුසුම වැඩි වූ විට ඔවුන් ඈත් වී ආරක්ෂක වළල්ලට තෙරපේ.',
      'An even spread shows comfort. Confirm it with a thermometer at chick height.~ඒකාකාර විසිරීම සුවපහසුව පෙන්වයි. පැටවුන්ගේ උස මට්ටමේ උෂ්ණත්වමානයකින් තහවුරු කරන්න.',
    ],
  },
};
