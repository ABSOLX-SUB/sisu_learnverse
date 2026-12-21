// Workshop 3 · Water quality. Each diagram is a pure function of the demo position f (0 to 1).
// The figures are original worked examples. They differ from the practical questions on purpose.
import {
  ice, teal, gold, seg, ease, mix, n, repeat, path, text, chip,
  line, steel, slate, coral, water, rect, dot, show, at, board, card, outline, beaker,
} from './scene-kit.js';

const silt = '#9a6a3c';
// A repeatable scatter value from 0 to 1, so particles keep their place between frames.
const rnd = (k, s = 0) => {
  const v = Math.sin(k * 127.1 + s * 311.7) * 43758.5453;
  return v - Math.floor(v);
};
const glass = (x, top, w, bottom) =>
  path(`M${x} ${top}V${bottom}H${x + w}V${top}`, line, 8, 'none', 'stroke-linejoin="round"') +
  path(`M${x} ${top}V${bottom}H${x + w}V${top}`, steel, 3.5, 'none', 'stroke-linejoin="round"');
const electrode = (x, tip) => rect(x - 6, tip - 110, 12, 100, '#dfeaf0', 6, outline) + dot(x, tip - 8, 9, '#bfe6ff', outline);

/* ---------- Workshop overview ---------- */
function cylinders(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    tip = mix(150, 330, ease(seg(c, 0, 0.35))),
    salts = ease(seg(c, 0.35, 0.8));
  return (
    board +
    path('M40 384H600', steel, 4) +
    [0, 1, 2]
      .map((i) => {
        const x = 100 + i * 180,
          top = 380 - [150, 200, 250][i],
          level = top + 22;
        return (
          rect(x + 3, level, 74, 377 - level, water, 2, 'opacity=".8"') +
          rect(x + 3, level, 74, 377 - level, silt, 2, `opacity="${n(mix(0.55, 0.06, b))}"`) +
          repeat(14, (k) => {
            const start = level + 8 + rnd(k, i) * (360 - level),
              rest = 374 - rnd(k, i + 5) * 12;
            return dot(x + 12 + rnd(k, i + 9) * 56, mix(start, rest, ease(seg(b, rnd(k, i + 3) * 0.3, 0.7 + rnd(k, i + 3) * 0.3))), 3.2, '#5d3f27');
          }) +
          glass(x, top, 80, 380) +
          repeat(5, (k) => path(`M${x + 80} ${n(380 - ((k + 1) * (380 - top)) / 6)}h${k % 2 ? 7 : 12}`, steel, 2)) +
          (b === 0 && c === 0 && Math.min(2, Math.floor(a * 3)) === i ? rect(x - 10, top - 10, 100, 400 - top, 'none', 12, `stroke="${gold}" stroke-width="3"`) : '') +
          chip(x + 40, 408, ['A', 'B', 'C'][i], ice, 13)
        );
      })
      .join('') +
    // conductivity probe in the cleared middle sample
    show(c * 4, path(`M320 ${n(tip - 110)}C320 50 200 40 180 96`, slate, 3.5) + electrode(320, tip) + rect(50, 60, 130, 78, '#1c7a72', 12, outline) + rect(62, 72, 106, 40, line, 6)) +
    show(c * 4, text(115, 99, c > 0.35 ? `${(1.8 * salts).toFixed(1)} mS/cm` : '—', '#7af5a2', 15, 'middle', 800) + text(115, 130, 'EC', ice, 11)) +
    show(salts, repeat(8, (k) => text(292 + rnd(k, 20) * 56, 230 + rnd(k, 21) * 120, k % 2 ? '+' : '−', gold, 13, 'middle', 800))) +
    card(40, 428, 560, 46) +
    text(
      320,
      456,
      c > 0.35
        ? t('Clear water, yet dissolved salts still carry current', 'ජලය පැහැදිලියි, නමුත් දියවූ ලවණ තවමත් ධාරාව ගෙන යයි')
        : b > 0
          ? t('Suspended particles sink. The water above clears.', 'අවලම්බිත අංශු පතුලට බසී. ඉහළ ජලය පැහැදිලි වේ.')
          : t('Three sample cylinders of the same muddy water', 'එකම බොර ජලය ඇති නියැදි සිලින්ඩර තුනක්'),
      c > 0.35 ? teal : ice,
      14,
    )
  );
}

/* ---------- 8 · Compare pH, temperature and salinity ---------- */
const samples = [
  ['X', 28, '7.2', 6],
  ['Y', 28, '8.0', 15],
  ['Z', 34, '7.6', 20],
];
function compare(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2);
  return (
    board +
    path('M40 254H600', steel, 4) +
    samples
      .map(([name, temp, pH, ppt], k) => {
        const x = 70 + k * 180,
          warm = ease(seg(a, k * 0.25, k * 0.25 + 0.5)),
          read = seg(b, k * 0.25, k * 0.25 + 0.4),
          fair = k < 2,
          fade = c > 0 && !fair ? 0.35 : 1;
        return `<g opacity="${fade}">${
          beaker(x, 150, 110, 100, water, 0.75) +
          // thermometer: 20 to 40 degrees over 90 px
          rect(x + 82, 96, 10, 140, '#f3f6f8', 5, outline) +
          rect(x + 84.5, 232 - ((temp - 20) / 20) * 90 * warm - 20, 5, ((temp - 20) / 20) * 90 * warm + 20, coral, 2) +
          dot(x + 87, 236, 8, coral, outline) +
          dot(x - 4, 150, 14, gold, outline) +
          text(x - 4, 155, name, line, 14, 'middle', 800) +
          card(x - 14, 272, 138, 104) +
          text(x, 298, '°C', gold, 12, 'start', 800) +
          text(x + 110, 298, warm >= 1 ? String(temp) : '—', '#fff', 15, 'end', 800) +
          text(x, 328, 'pH', gold, 12, 'start', 800) +
          text(x + 110, 328, read > 0.5 ? pH : '—', '#fff', 15, 'end', 800) +
          text(x, 358, 'ppt', gold, 12, 'start', 800) +
          text(x + 110, 358, read >= 1 ? String(ppt) : '—', '#fff', 15, 'end', 800)
        }</g>`;
      })
      .join('') +
    show(seg(c, 0.1, 0.3), rect(48, 262, 334, 124, 'none', 16, `stroke="${teal}" stroke-width="3"`) + chip(215, 262, `28 °C = 28 °C · ${t('fair comparison', 'සාධාරණ සැසඳීමකි')}`, teal, 12)) +
    show(seg(c, 0.3, 0.5), chip(485, 262, `34 °C · ${t('set aside', 'වෙන් කරන්න')}`, coral, 12)) +
    text(320, 44, t('ppt = parts of salt in a thousand parts of water', 'ppt = ජල කොටස් දහසක ඇති ලවණ කොටස් ගණන'), ice, 13) +
    show(b, text(320, 70, `15 ppt ≈ 15 g ${t('of salt in 1 kg of the sample', 'ලවණ, නියැදි කිලෝග්‍රෑමයක')}`, gold, 13)) +
    card(40, 404, 560, 66) +
    text(
      320,
      c > 0.5 ? 432 : 442,
      c > 0.5
        ? t('At 28 °C, sample Y is saltier than X', '28 °C දී Y නියැදිය X ට වඩා ලවණ සහිතයි')
        : b > 0
          ? t('Three separate readings for each sample', 'එක් එක් නියැදියට වෙන් වූ පාඨාංක තුනක්')
          : t('Temperature affects the other readings', 'උෂ්ණත්වය අනෙක් පාඨාංකවලට බලපායි'),
      c > 0.5 ? teal : ice,
      14,
    ) +
    show(seg(c, 0.55, 0.75), text(320, 458, '15 ppt > 6 ppt', '#fff', 16, 'middle', 800))
  );
}

/* ---------- 9 · Water pH on the scale ---------- */
// Illustrative indicator colours along the scale.
const shade = (pH) => `hsl(${n(pH * 20)},70%,${n(46 + 6 * Math.cos(pH))}%)`;
function scale(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    X = (pH) => 60 + pH * 37,
    first = 6.2,
    second = 8.4,
    // The electrode dips in sample A, lifts, then dips in sample B.
    x = c > 0 ? mix(170, 330, ease(seg(c, 0.15, 0.45))) : 170,
    tip = c > 0 ? 380 - 120 * (ease(seg(c, 0, 0.15)) - ease(seg(c, 0.45, 0.6))) : mix(260, 380, ease(seg(b, 0, 0.3))),
    steady = (u, value) => value + 0.6 * (1 - u) * Math.cos(u * 13),
    value = c > 0.6 ? steady(seg(c, 0.6, 0.9), second) : c > 0 ? (c < 0.05 ? first : null) : b > 0.3 ? steady(seg(b, 0.3, 0.8), first) : null,
    pointer = value ?? (b > 0 || c > 0 ? null : 14 * (a < 0.6 ? ease(seg(a, 0, 0.6)) : 1 - 0.5 * ease(seg(a, 0.6, 1))));
  return (
    board +
    // the scale
    repeat(28, (k) => rect(X(k / 2), 92, 19, 30, shade(k / 2 + 0.25), 0)) +
    rect(60, 92, 518, 30, 'none', 6, outline) +
    repeat(8, (k) => path(`M${X(k * 2)} 122v8`, ice, 2) + text(X(k * 2), 146, String(k * 2), ice, 12)) +
    path(`M${X(7)} 84v46`, '#fff', 3) +
    show(seg(a, 0.6, 0.9) + b + c, chip(X(7), 66, t('neutral', 'උදාසීන'), '#fff', 13)) +
    show(seg(a, 0.2, 0.5) + b + c, text(X(3), 76, `← ${t('more acidic', 'වඩා ආම්ලික')}`, coral, 13)) +
    show(seg(a, 0.4, 0.7) + b + c, text(X(11), 76, `${t('more alkaline', 'වඩා භාෂ්මික')} →`, '#b9a2ff', 13)) +
    (pointer === null ? '' : path(`M${n(X(pointer))} 92l-9 -16h18Z`, line, 2.5, gold)) +
    // readings that stay on the scale
    show(b >= 0.8 || c > 0 ? 1 : 0, path(`M${X(first)} 130v26`, gold, 3) + chip(X(first), 172, 'A · 6.2', gold, 13)) +
    show(seg(c, 0.9, 1), path(`M${X(second)} 130v26`, gold, 3) + chip(X(second), 172, 'B · 8.4', gold, 13)) +
    // bench
    path('M40 404H420', steel, 4) +
    beaker(120, 300, 100, 100, '#8fd3ee') +
    chip(170, 428, t('Sample A', 'නියැදිය A'), ice, 13) +
    beaker(280, 300, 100, 100, '#a8dcc4') +
    chip(330, 428, t('Sample B', 'නියැදිය B'), ice, 13) +
    show(b * 4 + c, path(`M${n(x)} ${n(tip - 110)}C${n(x)} 200 430 190 462 256`, slate, 3.5) + electrode(x, tip)) +
    (c > 0.15 && c < 0.45 ? repeat(4, (k) => dot(x - 12 + k * 8, tip - 60 + ((c * 900 + k * 17) % 60), 3, water)) + chip(x + 58, tip - 70, t('Rinse', 'සෝදන්න'), water, 13) : '') +
    // meter
    rect(450, 226, 160, 150, '#1c7a72', 16, outline) +
    rect(464, 242, 132, 62, line, 8) +
    text(530, 286, value === null ? '–.––' : value.toFixed(2), value === null ? slate : '#7af5a2', 32, 'middle', 800) +
    text(530, 332, 'pH · 25 °C', ice, 13) +
    text(
      530,
      358,
      c >= 0.9 ? t('alkaline', 'භාෂ්මිකයි') : c === 0 && b >= 0.8 ? t('slightly acidic', 'මදක් ආම්ලිකයි') : '',
      gold,
      13,
      'middle',
      800,
    ) +
    card(40, 446, 560, 34) +
    text(
      320,
      468,
      c > 0
        ? t('Rinse between samples so one does not change the next', 'එක් නියැදියක් අනෙකට බල නොපාන ලෙස අතරමැද සෝදන්න')
        : b > 0
          ? t('Wait until the number stops drifting', 'අංකය වෙනස් වීම නවතින තෙක් රැඳෙන්න')
          : t('Each whole step is ten times more acidic or alkaline', 'එක් පූර්ණ ඒකකයක් යනු දස ගුණයක වෙනසකි'),
      ice,
      13,
    )
  );
}

/* ---------- 10 · Clarify a turbid sample ---------- */
function clarify(t, f) {
  const a = at(f, 0),
    b = at(f, 1),
    c = at(f, 2),
    stir = seg(b, 0.2, 0.55),
    sink = ease(seg(b, 0.5, 1)),
    murk = mix(0.6, 0.12, sink),
    ntu = c > 0 ? mix(100, 40, ease(seg(c, 0.1, 0.5))) : b > 0 ? 100 : 100 * ease(seg(a, 0.2, 0.8)),
    measuring = (a > 0.1 && b === 0) || c > 0.05,
    rays = Math.round((measuring ? ntu : 0) / 10);
  return (
    board +
    path('M30 404H330', steel, 4) +
    // jar of sample
    rect(73, 160, 174, 237, water, 2, 'opacity=".8"') +
    rect(73, 160, 174, 237, silt, 2, `opacity="${n(murk)}"`) +
    repeat(42, (k) => {
      const group = k % 7,
        x0 = 84 + rnd(k, 1) * 152,
        y0 = 172 + rnd(k, 2) * 214,
        swirl = Math.sin(stir * Math.PI) * 22,
        fx = 96 + group * 22 + (rnd(k, 3) - 0.5) * 12,
        fy = 388 - rnd(k, 4) * 14,
        join = ease(seg(b, 0.35, 0.7));
      return dot(
        mix(x0, fx, join) + swirl * Math.cos(stir * 9 + k),
        mix(mix(y0, mix(y0, fy, 0.25), join), fy, sink) + swirl * Math.sin(stir * 9 + k) * 0.5,
        mix(2.6, 4.2, join),
        '#5d3f27',
      );
    }) +
    glass(70, 130, 180, 400) +
    // alum and stirring rod
    (b > 0 && b < 0.25 ? dot(160, mix(70, 170, b * 4), 7, '#f3f6f8', outline) + chip(226, 96, t('Alum', 'ඇලම්'), ice, 13) : '') +
    (stir > 0 && stir < 1 ? path(`M${n(160 + 40 * Math.cos(stir * 12))} 110L${n(160 - 30 * Math.cos(stir * 12))} 330`, '#dfeaf0', 6) : '') +
    show(sink * (1 - c * 0.4), chip(160, 372, t('Flocs', 'කැටි'), gold, 12)) +
    show(c * 6, rect(78, 166, 164, 96, 'none', 6, `stroke="${teal}" stroke-width="3" stroke-dasharray="8 6"`)) +
    // turbidity meter: lamp, sample cell, detector at a right angle
    card(350, 50, 270, 226) +
    text(485, 78, t('Turbidity meter', 'බොර බව මානය'), gold, 13, 'middle', 800) +
    dot(390, 150, 13, gold, outline) +
    (measuring ? path('M405 150H585', gold, 5, 'none', 'opacity=".75"') : '') +
    dot(480, 150, 30, water, `stroke="${steel}" stroke-width="4"`) +
    dot(480, 150, 27, silt, `opacity="${n((ntu / 100) * 0.6 * (measuring ? 1 : 0.3))}"`) +
    repeat(rays, (k) => path(`M${468 + ((k * 7) % 26)} ${n(158 + (k % 3) * 4)}l${(k % 5) - 2} ${32 + (k % 4) * 3}`, gold, 2, 'none', 'opacity=".8"')) +
    rect(452, 208, 56, 16, slate, 5, outline) +
    text(480, 246, t('Detector at 90°', '90° හි අනාවරකය'), ice, 11) +
    text(390, 186, t('Lamp', 'පහන'), ice, 11) +
    rect(530, 196, 80, 44, line, 8) +
    text(570, 216, measuring ? ntu.toFixed(0) : '—', '#7af5a2', 18, 'middle', 800) +
    text(570, 233, 'NTU', '#7af5a2', 10) +
    // the sum
    card(350, 292, 270, 112) +
    text(485, 320, `${t('Before', 'පෙර')} ${a >= 0.8 || b > 0 || c > 0 ? '100' : '—'} · ${t('After', 'පසු')} ${c >= 0.5 ? '40' : '—'} NTU`, '#fff', 14) +
    show(seg(c, 0.55, 0.7), text(485, 350, '(100 − 40) ÷ 100 × 100', '#fff', 14)) +
    show(seg(c, 0.7, 0.85), text(485, 384, `= 60 % ${t('removed', 'ඉවත් විය')}`, teal, 19, 'middle', 800)) +
    card(40, 428, 580, 44) +
    text(
      330,
      455,
      c > 0.85
        ? t('Clear water is not proof that it is safe to drink', 'ජලය පැහැදිලි වීම එය පානයට සුදුසු බවට සාක්ෂියක් නොවේ')
        : c > 0
          ? t('Test the clear layer on top, not the flocs', 'කැටි නොව ඉහළ පැහැදිලි ස්තරය මනින්න')
          : b > 0
          ? t('Stir gently, then leave it still to settle', 'සෙමින් කලවා, පසුව තැන්පත් වීමට නිශ්චලව තබන්න')
          : t('More scattered light means a higher NTU', 'විසිරෙන ආලෝකය වැඩි නම් NTU අගය ඉහළයි'),
      c > 0.85 ? gold : ice,
      13,
    )
  );
}

// Job id, then its diagram. Entry 0 is the workshop overview, which keeps the zone's own captions.
export const waterQuality = {
  0: { draw: cylinders },
  8: {
    draw: compare,
    steps: [
      'Measure the temperature of every sample first.~මුලින්ම සෑම නියැදියකම උෂ්ණත්වය මනින්න.',
      'Record pH and salinity separately. ppt means parts per thousand.~pH හා ලවණතාව වෙන්ව සටහන් කරන්න. ppt යනු දහසකට කොටස් වේ.',
      'Compare only samples that are at the same temperature.~එකම උෂ්ණත්වයේ ඇති නියැදි පමණක් සසඳන්න.',
    ],
  },
  9: {
    draw: scale,
    steps: [
      'The pH scale runs from 0 to 14. At 25 °C the middle of the scale is neutral.~pH පරිමාණය 0 සිට 14 දක්වා වේ. 25 °C දී පරිමාණයේ මැද උදාසීනයි.',
      'Rinse the electrode, dip it in the sample and wait for a steady reading.~ඉලෙක්ට්‍රෝඩය සෝදා නියැදියේ ගිල්වා පාඨාංකය ස්ථාවර වන තෙක් රැඳෙන්න.',
      'Below neutral is acidic. Above neutral is alkaline.~උදාසීන අගයට අඩු නම් ආම්ලිකයි. වැඩි නම් භාෂ්මිකයි.',
    ],
  },
  10: {
    draw: clarify,
    steps: [
      'Measure the turbid sample. Suspended particles scatter the light beam.~බොර නියැදිය මනින්න. අවලම්බිත අංශු ආලෝක කදම්බය විසුරුවයි.',
      'Add alum and stir gently. Small particles join into flocs and sink.~ඇලම් එක් කර සෙමින් කලවන්න. කුඩා අංශු එක් වී කැටි සෑදී පතුලට බසී.',
      'Measure the clear water on top. Divide the drop by the starting reading.~ඉහළ පැහැදිලි ජලය මනින්න. අඩු වූ ප්‍රමාණය මුල් අගයෙන් බෙදන්න.',
    ],
  },
};
