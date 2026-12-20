// Fluid machinery theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Lift figures come from the same ideal model as the workshop job.
import { hydraulic } from './fluid-state.js';
import { ice, teal, gold, panel, seg, ease, mix, n, repeat, trail, pts, path, text, chip, arrow, along, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  iron = '#55748c',
  coral = '#ff7a6b',
  water = '#3fa9f5',
  foam = '#bfe6ff',
  oil = '#f0b24a',
  tau = 2 * Math.PI;
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const turn = (a, x, y, html) => `<g transform="rotate(${n(a)} ${n(x)} ${n(y)})">${html}</g>`;
const shop =
  '<rect width="640" height="414" fill="#0f2739"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".06"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".06"/>`);
const polar = (cx, cy, r, a) => [cx + r * Math.cos(a), cy + r * Math.sin(a)];
// Part of a disc below a level, as a fraction of its height.
const pool = (cx, cy, r, part, fill) => {
  const s = Math.max(-1, Math.min(1, 1 - 2 * part)),
    from = Math.asin(s);
  return part <= 0 ? '' : `<polygon points="${pts(Array.from({ length: 25 }, (_, k) => polar(cx, cy, r, from + ((Math.PI - 2 * from) * k) / 24)))}" fill="${fill}"/>`;
};
// Seven backward-curved vanes around an open eye. The impeller turns anticlockwise.
function impeller(cx, cy, r, angle, tint = steel, chipped = -1) {
  const vane = (k) => {
    const base = angle + (k * tau) / 7,
      end = k === chipped ? 0.78 : 1;
    return Array.from({ length: 9 }, (_, j) => polar(cx, cy, r * (0.3 + 0.66 * end * (j / 8)), base + 0.95 * end * (j / 8)));
  };
  return (
    dot(cx, cy, r, '#27455c', `stroke="${line}" stroke-width="3"`) +
    repeat(7, (k) => path(trail(vane(k)), line, r * 0.13) + path(trail(vane(k)), k === chipped ? coral : tint, r * 0.075)) +
    dot(cx, cy, r * 0.26, '#0c2235', `stroke="${tint}" stroke-width="${n(r * 0.05)}"`)
  );
}

/* ---------- Follow a drop of water ---------- */
function flow(t, p) {
  const cx = 250,
    cy = 222,
    spin = -tau * 2.5 * p,
    shell = Array.from({ length: 61 }, (_, k) => polar(cx, cy, 92 + (42 * k) / 60, (-tau * k) / 60)),
    body = [...shell, [cx + 134, 40], [cx + 92, 40], [cx + 92, cy]],
    route = (k) => {
      const part = k / 12,
        leave = -tau * part,
        steps = Math.max(2, Math.round((1 - part) * 20));
      return [
        ...Array.from({ length: 9 }, (_, j) => polar(cx, cy, 16 + 66 * (j / 8), leave + 1.5 * (1 - j / 8))),
        ...Array.from({ length: steps }, (_, j) => {
          const at = part + ((1 - part) * (j + 1)) / steps;
          return polar(cx, cy, 87 + 23 * at, -tau * at);
        }),
        [cx + 113, 40],
      ];
    };
  return (
    shop +
    `<polygon points="${pts(body)}" fill="${iron}" stroke="${line}" stroke-width="12" stroke-linejoin="round"/>` +
    `<polygon points="${pts(body)}" fill="#1d5f93" stroke="${steel}" stroke-width="5" stroke-linejoin="round"/>` +
    impeller(cx, cy, 80, spin) +
    dot(cx, cy, 20, water, 'opacity=".85"') +
    repeat(12, (k) => {
      const u = (p * 1.6 + k * 0.083 + (k % 3) * 0.21) % 1,
        [x, y] = along(route(k), u);
      return dot(x, y, 5.5, foam, `stroke="${line}" stroke-width="1.5"`);
    }) +
    arrow(cx + 113, 34, -22, foam, 4, 8) +
    path(`M${cx - 118} ${cy + 128}a150 150 0 0 0 80 30m-12 -11l12 11 -15 5`, gold, 3) +
    text(cx - 60, cy + 178, t('Rotation', 'භ්‍රමණය'), gold, 13) +
    rect(430, 60, 186, 292, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    [
      [t('1 Eye', '1 මැද විවරය'), t('Water enters', 'ජලය ඇතුළු වේ'), water],
      [t('2 Vanes', '2 පෙති'), t('Energy is added', 'ශක්තිය ලැබේ'), gold],
      [t('3 Casing', '3 බඳ'), t('Speed becomes pressure', 'වේගය පීඩනය බවට'), teal],
      [t('4 Discharge', '4 පිටවුම'), t('Water leaves', 'ජලය පිට වේ'), foam],
    ]
      .map(([name, note, color], k) => {
        const lit = Math.floor(((p * 4) % 1) * 4) === k;
        return (
          (lit ? rect(440, 72 + k * 68, 166, 58, 'none', 10, `stroke="${color}" stroke-width="2"`) : '') +
          text(452, 96 + k * 68, name, color, 15, 'start') +
          text(452, 118 + k * 68, note, ice, 12, 'start')
        );
      })
      .join('') +
    text(cx, cy + 5, '1', line, 14, 'middle', 800) +
    chip(cx - 56, cy - 100, '2', gold, 13) +
    chip(cx - 128, cy + 60, '3', teal, 13) +
    chip(cx + 160, 70, '4', foam, 13)
  );
}
function eye(t, p) {
  // One drop is followed from the eye to the rim; its speed grows with the radius.
  const cx = 226,
    cy = 208,
    spin = -tau * 1.5 * p,
    u = (p * 2) % 1,
    r = 34 + 106 * u,
    [x, y] = polar(cx, cy, r, -0.4 - 2.6 * u),
    tail = Array.from({ length: 12 }, (_, k) => {
      const v = Math.max(0, u - k * 0.02);
      return polar(cx, cy, 34 + 106 * v, -0.4 - 2.6 * v);
    });
  return (
    shop +
    impeller(cx, cy, 150, spin) +
    dot(cx, cy, 36, water, 'opacity=".8"') +
    dot(cx, cy, 13, steel, `stroke="${line}" stroke-width="3"`) +
    path(trail(tail), foam, 4, 'none', 'opacity=".5"') +
    dot(x, y, 9, foam, `stroke="${line}" stroke-width="2"`) +
    chip(cx, cy - 60, t('Eye', 'මැද විවරය'), water, 14) +
    chip(cx + 96, cy + 96, t('Vane', 'පෙත්ත'), steel, 14) +
    rect(430, 70, 186, 270, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    text(523, 104, t('Speed of the drop', 'ජල බිඳුවේ වේගය'), ice, 13) +
    rect(503, 124, 40, 170, slate, 8) +
    rect(503, 294 - 170 * (0.12 + 0.88 * u), 40, 170 * (0.12 + 0.88 * u), gold, 8) +
    text(523, 322, u < 0.2 ? t('At the eye', 'මැද විවරයේ') : u > 0.85 ? t('At the rim', 'දාරයේ') : t('Along a vane', 'පෙත්ත දිගේ'), gold, 13) +
    text(226, 396, t('The turning vanes pass shaft energy to the water', 'කරකැවෙන පෙති දණ්ඩේ ශක්තිය ජලයට ලබා දෙයි'), ice, 12)
  );
}
function priming(t, p) {
  // Dry run, then the casing is filled, then the pump lifts water.
  const fill = ease(seg(p, 0.3, 0.55)),
    run = seg(p, 0.62, 0.8),
    primed = p >= 0.62,
    cx = 250,
    cy = 190,
    climb = primed ? ease(run) : 0,
    out = seg(p, 0.8, 1),
    pipe = (list) => path(trail(list), line, 30) + path(trail(list), iron, 22) + path(trail(list), '#0c2235', 14),
    wet = (list) => path(trail(list), water, 14);
  return (
    shop +
    rect(40, 300, 190, 84, '#0c2235', 8, `stroke="${steel}" stroke-width="4"`) +
    rect(44, 326 + 10 * out, 182, 54 - 10 * out, water, 4) +
    rect(430, 250, 170, 134, '#0c2235', 8, `stroke="${steel}" stroke-width="4"`) +
    rect(434, 380 - 70 * out, 162, 70 * out, water, 4) +
    pipe([[130, 360], [130, 190], [200, 190]]) +
    pipe([[cx, 140], [cx, 70], [500, 70], [500, 240]]) +
    wet([[130, 360], [130, 326 + 10 * out]]) +
    (climb > 0 ? wet([[130, 330], [130, mix(330, 190, Math.min(1, climb * 1.4))], ...(climb > 0.7 ? [[mix(130, 200, (climb - 0.7) / 0.3), 190]] : [])]) : '') +
    (out > 0 ? wet([[cx, 140], [cx, 70], [500, 70], [500, 240 + 130 * (1 - out) * 0 + 6]]) + repeat(4, (k) => dot(500, 250 + ((p * 600 + k * 30) % 110), 5, foam)) : '') +
    dot(cx, cy, 68, iron, `stroke="${line}" stroke-width="4"`) +
    dot(cx, cy, 58, '#0c2235') +
    pool(cx, cy, 58, primed ? 1 : fill, water) +
    impeller(cx, cy, 44, p < 0.3 || primed ? -tau * 5 * p : -tau * 1.5) +
    (primed ? '' : repeat(7, (k) => {
      const [x, y] = polar(cx, cy, 20 + ((k * 13) % 30), k * 0.9 + (p < 0.3 ? p * 9 : 0));
      return y < cy + 58 - 116 * fill ? dot(x, y - 60 * fill * (k % 2), 7 - (k % 3), 'none', `stroke="${foam}" stroke-width="2" opacity=".8"`) : '';
    })) +
    // priming funnel
    path(`M${cx - 52} 112l12 26h10l12 -26Z`, steel, 3, '#16303f', 'stroke-linejoin="round"') +
    (fill > 0 && fill < 1 ? path(`M${cx - 35} 96v44`, water, 6) : '') +
    chip(cx - 60, 88, t('Priming plug', 'පිරවුම් ඇබය'), ice, 12) +
    text(134, 404, t('Sump', 'ජල ටැංකිය'), ice, 12) +
    chip(
      400,
      400,
      p < 0.3 ? t('Air in the casing: no lift', 'බඳ තුළ වාතය: ජලය නොඑසවේ') : !primed ? t('Fill the casing with water', 'බඳ ජලයෙන් පුරවන්න') : t('Primed: water is lifted', 'පිරවූ පසු ජලය එසවේ'),
      p < 0.3 ? coral : primed ? teal : gold,
      13,
    ) +
    rect(330, 110, 150, 96, panel, 12, `stroke="${ice}" stroke-opacity=".25"`) +
    text(405, 134, t('Pressure difference', 'පීඩන වෙනස'), ice, 12) +
    rect(350, 150, 110, 14, slate, 7) +
    rect(350, 150, 110 * (primed ? 0.15 + 0.85 * ease(run) : 0.08), 14, primed ? teal : coral, 7) +
    text(405, 190, primed ? t('Enough', 'ප්‍රමාණවත්') : t('Too small', 'ඉතා අඩුයි'), primed ? teal : coral, 13)
  );
}

/* ---------- Why does the rotor rub? ---------- */
function damage(t, p) {
  const cx = 216,
    cy = 206,
    angle = -tau * 1.2 * p,
    look = ease(seg(p, 0.5, 0.7)),
    // tip of the chipped vane
    tip = polar(cx, cy, 150 * (0.3 + 0.66 * 0.78), angle + 0.95 * 0.78),
    heavy = polar(cx, cy, 16, angle + 0.95 * 0.78 + Math.PI);
  return (
    shop +
    impeller(cx, cy, 150, angle, steel, 0) +
    dot(tip[0], tip[1], 22 + 6 * Math.sin(p * 30), 'none', `stroke="${coral}" stroke-width="3"`) +
    dot(cx, cy, 5, '#fff') +
    show(look, path(trail([[cx, cy], heavy]), gold, 3) + dot(heavy[0], heavy[1], 8, gold, `stroke="${line}" stroke-width="2"`)) +
    rect(424, 60, 192, 290, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    text(520, 92, t('Vane tips', 'පෙති අග'), ice, 14) +
    repeat(7, (k) => {
      const checked = k < Math.ceil(7 * seg(p, 0.05, 0.5));
      return dot(450 + k * 23.5, 120, 9, checked ? (k === 0 ? coral : teal) : slate, `stroke="${line}" stroke-width="2"`);
    }) +
    text(520, 160, `6 ✓   1 ✗`, '#fff', 15) +
    text(520, 204, t('Balance', 'සමබරතාව'), ice, 14) +
    dot(520, 262, 40, '#16303f', `stroke="${steel}" stroke-width="3"`) +
    path('M520 228v68M486 262h68', ice, 1, 'none', 'opacity=".35"') +
    dot(520 + 12 * look * Math.cos(angle + Math.PI + 0.74), 262 + 12 * look * Math.sin(angle + Math.PI + 0.74), 7, look > 0.5 ? gold : teal, `stroke="${line}" stroke-width="2"`) +
    text(520, 328, look > 0.5 ? t('Off centre', 'මධ්‍යයෙන් බැහැරයි') : t('Checking', 'පරීක්ෂා කරයි'), look > 0.5 ? gold : ice, 13) +
    text(216, 396, t('A chipped vane shifts the centre of mass', 'කැඩුණු පෙත්තක් නිසා ස්කන්ධ කේන්ද්‍රය මාරු වේ'), ice, 12)
  );
}
function gasket(t, p) {
  // Left: the ring sits outside the impeller's path. Right: the cover closes on it.
  const close = ease(seg(p, 0.15, 0.7)),
    gap = mix(70, 0, close),
    cx = 190,
    cy = 200;
  return (
    shop +
    dot(cx, cy, 138, iron, `stroke="${line}" stroke-width="4"`) +
    dot(cx, cy, 118, '#0c2235') +
    dot(cx, cy, 128, 'none', `stroke="${gold}" stroke-width="9" opacity="${n(0.75 + 0.25 * Math.sin(p * 24))}"`) +
    impeller(cx, cy, 92, -tau * 1.5 * p) +
    dot(cx, cy, 102, 'none', `stroke="${ice}" stroke-width="1.6" stroke-dasharray="6 7" opacity=".7"`) +
    repeat(6, (k) => {
      const [x, y] = polar(cx, cy, 128, (k * tau) / 6 + 0.5);
      return dot(x, y, 5, line);
    }) +
    text(cx, 368, t('Seen through the cover', 'වැස්ම තුළින් බැලූ විට'), ice, 12) +
    chip(cx + 92, cy - 132, t('Gasket', 'පැකින් එක'), gold, 13) +
    chip(cx - 96, cy + 132, t('Impeller path', 'භ්‍රමක මාර්ගය'), ice, 12) +
    // side section
    rect(392, 96, 60, 216, iron, 6, `stroke="${line}" stroke-width="3"`) +
    rect(452, 110, 9, 188, gold, 2, `stroke="${line}" stroke-width="2"`) +
    rect(461 + gap, 96, 46, 216, '#7d9ab0', 6, `stroke="${line}" stroke-width="3"`) +
    rect(420, 150, 32, 108, '#0c2235', 2) +
    rect(424, 162, 18, 84, steel, 3, `stroke="${line}" stroke-width="2"`) +
    rect(380, 198, 44, 12, steel, 2, `stroke="${line}" stroke-width="2"`) +
    path('M442 140v-22M452 140v-22M436 124h-12m30 0h12', teal, 2) +
    text(447, 86, t('Gap', 'ඉඩ'), teal, 13) +
    text(422, 336, t('Casing', 'බඳ'), ice, 12) +
    text(484 + gap, 336, t('Cover', 'වැස්ම'), ice, 12) +
    (gap > 4 ? path(`M${n(520 + gap)} 204h-${n(Math.min(40, gap))}m8 -7l-8 7 8 7`, ice, 3) : '') +
    chip(500, 376, close > 0.98 ? t('Sealed, and the rotor turns freely', 'මුද්‍රා වී ඇත, භ්‍රමකය නිදහසේ කැරකේ') : t('The gasket seals the two faces', 'පැකින් එක තල දෙක මුද්‍රා කරයි'), close > 0.98 ? teal : gold, 12)
  );
}
function alignment(t, p) {
  const angle = 45 * (1 - ease(seg(p, 0.15, 0.75))),
    matched = angle < 0.5,
    cx = 226,
    cy = 204,
    mark = (r, w, color) => path(`M${cx} ${cy - r}v${-w}`, line, 12) + path(`M${cx} ${cy - r}v${-w}`, color, 7);
  return (
    shop +
    dot(cx, cy, 160, iron, `stroke="${line}" stroke-width="4"`) +
    repeat(8, (k) => {
      const [x, y] = polar(cx, cy, 147, (k * tau) / 8 + 0.39);
      return dot(x, y, 6, '#0c2235', `stroke="${steel}" stroke-width="2"`);
    }) +
    mark(138, 20, gold) +
    turn(
      angle,
      cx,
      cy,
      dot(cx, cy, 132, '#7d9ab0', `stroke="${line}" stroke-width="4"`) +
        dot(cx, cy, 44, '#55748c', `stroke="${line}" stroke-width="3"`) +
        repeat(4, (k) => turn(k * 90 + 45, cx, cy, rect(cx - 5, cy - 118, 10, 56, '#6887a0', 5))) +
        mark(106, 24, gold),
    ) +
    path(`M${cx} ${cy - 172}A172 172 0 0 1 ${n(cx + 172 * Math.sin((angle * Math.PI) / 180))} ${n(cy - 172 * Math.cos((angle * Math.PI) / 180))}`, coral, 4) +
    rect(430, 80, 186, 250, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    text(523, 116, t('Cover angle', 'වැස්මේ කෝණය'), ice, 13) +
    text(523, 166, Math.round(angle) + '°', matched ? teal : coral, 40, 'middle', 800) +
    text(523, 206, matched ? t('Marks match', 'සලකුණු ගැළපේ') + ' ✓' : t('Turn to the marks', 'සලකුණු වෙත හරවන්න'), matched ? teal : gold, 13) +
    path('M450 228h146', ice, 1, 'none', 'opacity=".3"') +
    text(523, 256, t('Then check:', 'ඉන්පසු බලන්න:'), ice, 12) +
    text(523, 280, t('gasket seated', 'පැකින් එක නිසි තැන'), matched ? '#fff' : slate, 13) +
    text(523, 304, t('rotor turns freely', 'භ්‍රමකය නිදහසේ කැරකේ'), matched ? '#fff' : slate, 13) +
    chip(cx, 392, t('Yellow marks show the original position', 'කහ සලකුණු මුල් පිහිටීම දක්වයි'), gold, 12)
  );
}

/* ---------- Trade distance for force ---------- */
function lift(diameter, stroke, force, air, t, p) {
  // 4 px per millimetre of travel; piston widths follow the diameters.
  const ideal = hydraulic(diameter, stroke, force),
    rise = air ? 3 : ideal.rise,
    push = ease(seg(p, 0.12, 0.72)),
    down = 4 * stroke * push,
    up = 4 * rise * push,
    wide = 4 * diameter,
    left = 110,
    right = 330,
    top = 150,
    base = 330,
    rod = (x, y, w) => rect(x - w / 2, y - 12, w, 12, steel, 3, `stroke="${line}" stroke-width="2.5"`) + rect(x - 6, y - 70, 12, 60, steel, 3, `stroke="${line}" stroke-width="2.5"`);
  return (
    shop +
    // oil: two cylinders joined along the bottom
    rect(left - 20, top + down, 40, base - top - down, oil, 0) +
    rect(right - wide / 2, top + 100 - up, wide, base - top - 100 + up, oil, 0) +
    rect(left - 20, base - 2, right + wide / 2 - left + 20, 34, oil, 0) +
    path(`M${left - 20} ${top - 60}V${base + 32}H${right + wide / 2}V${top - 60 + 100 - 40}M${left + 20} ${top - 60}V${base}H${right - wide / 2}V${top}`, line, 9, 'none', 'stroke-linejoin="round"') +
    path(`M${left - 20} ${top - 60}V${base + 32}H${right + wide / 2}V${top - 60 + 100 - 40}M${left + 20} ${top - 60}V${base}H${right - wide / 2}V${top}`, steel, 4, 'none', 'stroke-linejoin="round"') +
    repeat(5, (k) => dot(left + 40 + ((k * 47 + push * 160) % (right - left - 30)), base + 15 + 6 * Math.sin(k * 2), 3, '#fff3d1', 'opacity=".7"')) +
    (air ? repeat(4, (k) => dot(left + 60 + k * 40, base + 14 + 5 * Math.sin(k * 3), mix(10, 5, push) - (k % 2) * 2, '#e9f6ff', `stroke="${line}" stroke-width="1.5" opacity=".9"`)) : '') +
    rod(left, top + down, 40) +
    rod(right, top + 100 - up, wide) +
    rect(right - Math.max(40, wide / 2), top + 100 - up - 106, Math.max(80, wide), 36, '#6f8aa2', 6, `stroke="${line}" stroke-width="3"`) +
    text(right, top + 100 - up - 82, Math.round(ideal.output) + ' N', '#fff', 15, 'middle', 800) +
    arrow(left, top + down - 124, 44, coral, 5, 9) +
    chip(left, top + down - 140, force + ' N', coral, 15) +
    // travel marks
    path(`M${left - 34} ${top}h-16M${left - 34} ${n(top + down)}h-16M${left - 42} ${top}V${n(top + down)}`, coral, 2) +
    text(left - 52, top + down / 2 + 5, Math.round(stroke * push) + ' mm', coral, 13, 'end') +
    path(`M${right + wide / 2 + 14} ${top + 100}h16M${right + wide / 2 + 14} ${n(top + 100 - up)}h16M${right + wide / 2 + 22} ${top + 100}V${n(top + 100 - up)}`, teal, 2) +
    text(right + wide / 2 + 36, top + 100 - up / 2 + 5, (rise * push).toFixed(1) + ' mm', teal, 13, 'start') +
    (air ? path(`M${right - wide / 2 - 8} ${top + 100 - 4 * ideal.rise}h${wide + 16}`, '#fff', 1.6, 'none', 'stroke-dasharray="5 5"') : '') +
    text(left, base + 62, '⌀ 10 mm', ice, 13) +
    text(right, base + 62, `⌀ ${diameter} mm`, ice, 13) +
    rect(468, 56, 152, 300, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
    text(544, 86, t('Area', 'වර්ගඵලය'), ice, 12) +
    text(544, 112, `1 ∶ ${ideal.ratio}`, '#fff', 20, 'middle', 750) +
    text(544, 150, t('Force', 'බලය'), ice, 12) +
    text(544, 176, `${force} → ${Math.round(ideal.output)} N`, coral, 17, 'middle', 750) +
    text(544, 214, t('Travel', 'චලන දුර'), ice, 12) +
    text(544, 240, `${stroke} → ${rise} mm`, teal, 17, 'middle', 750) +
    path('M484 262h120', ice, 1, 'none', 'opacity=".3"') +
    (air
      ? text(544, 290, t('Ideal lift', 'ගණනයෙන්') + ` ${ideal.rise} mm`, '#fff', 12) + text(544, 316, t('Air is squeezed', 'වාතය හැකිළේ'), gold, 13) + text(544, 338, `− ${ideal.rise - rise} mm`, gold, 15)
      : text(544, 288, t('Work in = work out', 'කාර්යය: ඇතුළු = පිට'), ice, 11) +
        text(544, 314, `${force} × ${stroke} = ${force * stroke}`, coral, 14) +
        text(544, 338, `${Math.round(ideal.output)} × ${rise} = ${Math.round(ideal.output * rise)}`, teal, 14))
  );
}

const scenes = {
  waterPath: [flow, eye, priming],
  clearance: [damage, gasket, alignment],
  hydraulics: [
    (t, p) => lift(10, 20, 30, false, t, p),
    (t, p) => lift(20, 20, 15, false, t, p),
    (t, p) => lift(30, 18, 30, false, t, p),
    (t, p) => lift(20, 20, 30, true, t, p),
  ],
};
export const fluid = (kind, i, t, p = 0.68) => defs + scenes[kind][i](t, Math.min(1, Math.max(0, p)));
