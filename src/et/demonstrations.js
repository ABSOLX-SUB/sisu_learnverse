// Each view builds its SVG once. The timeline updates only the moving parts.
import { rotation, resistance } from './machines.js';
import { readings } from './analogue-state.js';

const mint = '#5ef3ce',
  gold = '#ffcc62',
  ice = '#eaf9ff',
  steel = '#86afc7',
  dark = '#11283f',
  coral = '#ff8972',
  blue = '#6bccff';
const many = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
const path = (d, c = steel, w = 4, fill = 'none') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linejoin="round" stroke-linecap="round"/>`;
const rect = (x, y, w, h, c = dark, r = 9) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot = (x, y, r, c, stroke = 'none', w = 3) =>
  `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}" stroke="${stroke}" stroke-width="${w}"/>`;
const label = (x, y, str, c = ice, size = 23) =>
  `<text x="${x}" y="${y}" font-size="${size}" font-weight="650" text-anchor="middle" fill="${c}">${str}</text>`;
const clamp = (x) => Math.min(1, Math.max(0, x));
const ease = (x) => (1 - Math.cos(Math.PI * clamp(x))) / 2;
const spin = (a, x, y) => `rotate(${a} ${x} ${y})`;
const slide = (x, y) => `translate(${x} ${y})`;
const wire = (d, on = true, c = mint) =>
  path(d, '#456981', 10) +
  (on ? `<path d="${d}" stroke="${c}" stroke-width="6" fill="none" class="thFlow"/>` : '');
const ring = (x, y, r, a) => [x + r * Math.sin(a), y - r * Math.cos(a)];

// Slow-motion, idealised field and shaft speeds. Positive angles are clockwise on screen.
function motor(i, t, move, three) {
  const test = !three && i === 0,
    dir = rotation(three ? i : i === 2 ? 2 : 0);
  const shades = three ? [coral, gold, mint] : [gold, mint];
  const wheel = (html) => `<g transform="translate(445 204)">${html}</g>`;
  const coil =
    rect(-31, -128, 62, 46, '#8d512e', 8) +
    many(7, (k) => rect(-26 + 8 * k, -130, 5, 50, k % 2 ? '#f09751' : '#ffbd78', 2));
  const stator =
    dot(0, 0, 147, '#0c2235', steel, 6) +
    dot(0, 0, 134, '#375570', '#527690', 5) +
    many(shades.length * 2, (k) => {
      const a = (k * 180) / shades.length;
      const color = shades[three ? (k * 2) % 3 : k % 2];
      return `<g transform="rotate(${a})">${coil}${rect(-35, -90, 70, 12, color, 4)}</g>`;
    });
  const rotor =
    dot(0, 0, 70, '#bdd7de', dark, 4) +
    dot(0, 0, 62, '#476d86') +
    many(12, (k) => `<g transform="rotate(${k * 30})">${rect(-4, -59, 8, 25, '#18374d', 3)}</g>`) +
    dot(0, 0, 29, dark, steel, 5) +
    path('M0 0V-43', gold, 9) +
    dot(0, 0, 10, gold);
  const field =
    path('M-99 -105A144 144 0 0 1 99 -105', mint, 7) +
    path('M85 -121L105 -100L76 -102', mint, 3, mint);
  let body = wheel(
    stator +
      (test
        ? rotor
        : move((p) => spin(dir * 630 * p * p, 0, 0), rotor) +
          move((p) => spin(dir * 1440 * p, 0, 0), `<g transform="scale(${dir} 1)">${field}</g>`)),
  );
  if (test) {
    body += label(141, 69, t('Coil pairs', 'දඟර යුගල'), ice);
    for (let k = 0; k < 2; k++) {
      const y = 145 + 130 * k,
        c = shades[k];
      body +=
        path(`M43 ${y}h32` + 'q11 -55 22 0'.repeat(6) + 'h32', c, 6) +
        dot(43, y, 9, ice) +
        dot(239, y, 9, ice) +
        label(43, y - 24, k ? 'C' : 'A') +
        label(239, y - 24, k ? 'D' : 'B') +
        label(141, y + 45, resistance[k ? 5 : 0] + ' Ω', c, 26);
      body += move(
        (p) => slide(43 + 196 * clamp(2 * p - k), y + 10),
        path('M0 4L-9 21H9Z', ice, 2, ice),
      );
    }
    return body + label(445, 390, t('Stationary', 'නිසලයි'), steel);
  }
  const count = shades.length;
  body += label(
    145,
    64,
    three ? (i ? 'A → C → B' : 'A → B → C') : t('Coil currents', 'දඟර ධාරා'),
    ice,
  );
  for (let k = 0; k < count; k++) {
    const y = three ? 130 + 84 * k : 155 + 110 * k,
      c = shades[k];
    const wave = (x) => y - 27 * Math.sin(Math.PI * 2 * (x - (dir * k) / (three ? 3 : 4)));
    body +=
      label(37, y + 7, three ? 'ABC'[k] : k ? 'CD' : 'AB', c, 19) +
      path(`M68 ${y}h177`, '#5a829a', 2) +
      path('M' + many(81, (j) => `${68 + (177 * j) / 80},${wave(j / 80)} `), c, 4);
    body += move((p) => slide(68 + 177 * ((p * 4) % 1), wave(p * 4)), dot(0, 0, 7, ice, dark, 2));
  }
  return (
    body +
    path('M46 355h30l-6 -6m6 6l-6 6', mint, 4) +
    label(154, 362, t('Field', 'ක්ෂේත්‍රය'), mint, 20) +
    path('M46 383h30', gold, 6) +
    label(154, 390, t('Shaft', 'අක්ෂය'), gold, 20) +
    label(
      445,
      390,
      dir > 0 ? t('Clockwise ↻', 'දක්ෂිණාවර්ත ↻') : t('Anticlockwise ↺', 'වාමාවර්ත ↺'),
      gold,
      21,
    )
  );
}

function pump(i, t, move) {
  const dry = i === 2,
    c = dry ? steel : blue;
  const vanes = many(
    7,
    (k) =>
      `<g transform="rotate(${(k * 360) / 7})">${path('M0 -28Q-2 -81 -65 -97', ice, 14)}${path('M0 -28Q-2 -81 -65 -97', steel, 6)}</g>`,
  );
  const pipe = 'M237 87H570';
  return (
    path(pipe, steel, 72) +
    path(pipe, dark, 58) +
    dot(236, 217, 151, dark, steel, 8) +
    dot(236, 217, 135, dry ? '#314b61' : '#145677') +
    (dry ? '' : wire('M236 87H565', true, c) + path('M538 72L565 87L538 102', ice)) +
    `<g transform="translate(236 217)">${move((p) => spin(720 * p, 0, 0), vanes)}${dot(0, 0, 36, dark, ice, 4)}${dot(0, 0, 20, c)}${many(
      14,
      (k) =>
        move(
          (p) => {
            const f = (p * 4 + k / 14) % 1;
            return slide(
              ...ring(0, 0, dry ? 85 : 28 + 104 * f, 4 * Math.PI * p + k * 2.4 - f * 0.6),
            );
          },
          dot(0, 0, 5, dry ? 'none' : mint, ice, 1),
        ),
    )}</g>` +
    path('M270 217H399', ice, 2) +
    label(494, 225, t('Inlet', 'ඇතුළු වීම')) +
    label(490, 40, dry ? t('No flow', 'ගලා නොයයි') : t('Outlet', 'පිටවීම'), c) +
    label(493, 323, dry ? t('Air pockets', 'වායු බුබුළු') : t('Impeller', 'ඉම්පෙලරය'), gold) +
    path('M403 315L322 279', gold, 2)
  );
}

function pipes(i, t, move) {
  const gap = i === 0,
    short = i === 2;
  const start = gap ? 145 : 125,
    end = gap ? 495 : short ? 510 : 515;
  return (
    label(
      320,
      52,
      gap ? '350 mm' : short ? t('Check depth', 'ගැඹුර බලන්න') : '350 + 20 + 20 = 390 mm',
      gold,
      27,
    ) +
    path('M145 159V119H495V159M145 119V109M495 119V109', steel, 3) +
    label(320, 108, '350 mm') +
    rect(start, 196, end - start, 68, '#66c7e9', 2) +
    rect(start, 208, end - start, 43, dark, 2) +
    path(`M${start + 20} 191v78M${end - 20} 191v78`, coral, 5) +
    [0, 1]
      .map(
        (k) =>
          `<g transform="translate(${640 * k} 0) scale(${k ? -1 : 1} 1)">${move(
            (p) => slide(-46 + 46 * ease(p * 1.65), 0),
            path('M63 213H117V184H145M63 246H117V276H145', ice, 15) +
              path('M145 173V192M145 269V288', gold, 4),
          )}</g>`,
      )
      .join('') +
    label(
      320,
      324,
      gap
        ? t('No overlap', 'ඇතුළු වී නැහැ')
        : short
          ? t('5 mm short', '5 mm අඩුයි')
          : t('20 mm each side', 'දෙපසට 20 mm බැගින්'),
      gap || short ? coral : mint,
    ) +
    label(320, 375, t('Red lines = depth marks', 'රතු ඉරි = ගැඹුරු සලකුණු'), ice, 19)
  );
}

function gates(i, t, move) {
  const xor = i !== 0,
    third = i === 2,
    x = +!xor,
    y = +(!!x || third);
  const gate = (cx, cy) =>
    rect(cx - 46, cy - 44, 92, 88, '#42637a', 18) + label(cx, cy + 8, xor ? 'XOR' : 'OR', ice, 24);
  const signal = (d, on, delay) =>
    wire(d, false) + (on ? move((p) => (p > delay ? 1 : 0), wire(d), 'opacity') : '');
  return (
    label(323, 54, t('Signal path', 'සංඥා මාර්ගය'), ice) +
    [1, 1, +third]
      .map((b, k) => label(52, 124 + k * 95, `${'ABC'[k]}  ${b}`, b ? mint : steel))
      .join('') +
    signal('M90 116H120V144H155M90 211H120V182H155', true, 0) +
    signal('M90 306H310V249H352', third, 0) +
    gate(201, 163) +
    signal('M247 163H310V211H352', x, 0.22) +
    label(293, 136, `X = ${x}`, x ? mint : steel) +
    gate(398, 230) +
    signal('M444 230H527', y, 0.44) +
    dot(551, 230, 36, dark, steel) +
    move(
      (p) => (y && p > 0.5 ? 1 : 0),
      dot(551, 230, 52, '#ffcb552b') + dot(551, 230, 35, gold),
      'opacity',
    ) +
    path('M533 212l36 36m0 -36l-36 36', ice, 5) +
    label(546, 159, `Y = ${y}`, y ? gold : steel) +
    label(
      320,
      378,
      y ? t('Output on', 'ප්‍රතිදානය සක්‍රියයි') : t('Output off', 'ප්‍රතිදානය අක්‍රියයි'),
      y ? gold : steel,
    )
  );
}
function sketch(i, t, move) {
  const x = i === 1 ? 250 : 400;
  const plan =
    path('M40 332H590', ice, 5) +
    dot(40, 332, 9, mint) +
    dot(590, 332, 9, mint) +
    label(40, 371, 'A') +
    label(590, 371, 'B') +
    dot(400, 242, 10, gold) +
    label(400, 218, 'T', gold, 26);
  if (i === 0)
    return (
      plan +
      path('M126 144L240 65L354 144Z', coral, 8) +
      rect(150, 147, 180, 88, steel) +
      rect(213, 174, 54, 61, dark) +
      move((p) => `M40 332H${40 + 550 * p}`, `<path stroke="${mint}" stroke-width="7"/>`, 'd') +
      label(425, 102, t('Sketch', 'දළ සටහන'))
    );
  if (i === 3)
    return (
      plan +
      move(
        (p) =>
          `M40 332L${40 + 360 * ease(2 * p)} ${332 - 90 * ease(2 * p)}L${40 + 360 * ease(2 * p) + 190 * ease(2 * p - 1)} ${332 - 90 * ease(2 * p) + 90 * ease(2 * p - 1)}`,
        `<path fill="none" stroke="${gold}" stroke-width="5"/>`,
        'd',
      ) +
      label(320, 114, t('Three sides', 'පැති තුන'), mint)
    );
  return (
    plan +
    path('M400 242V332H380V312H400', steel, 2) +
    move(
      (p) => slide(x, 332) + ' scale(' + ease(p * 2) + ')',
      path(`M0 0L${400 - x} -90`, gold, 6) + dot(0, 0, 8, gold),
    ) +
    label(x, 372, i === 1 ? '7 m' : '12 m', gold) +
    label(320, 99, i === 1 ? '√(5² + 3²) ≈ 5.83 m' : '90°  ·  3 m', mint, 28) +
    label(448, 296, '3 m')
  );
}
function fabrication(i, t, move) {
  if (!i)
    return (
      label(320, 66, '102 mm', ice, 26) +
      path('M65 122V83H575V122', steel, 3) +
      rect(65, 136, 510, 163, steel, 3) +
      path('M70 122V314M570 122V314', dark, 3) +
      move(
        (p) => `M70 218H${70 + 500 * ease(p * 1.5)}`,
        `<path stroke="${gold}" stroke-width="6"/>`,
        'd',
      ) +
      move((p) => slide(70 + 500 * ease(p * 1.5), 218), path('M0 0L24 -61L39 -51Z', ice, 3, ice)) +
      label(320, 355, '1 + 100 + 1 mm', mint, 26)
    );
  if (i === 1)
    return (
      rect(119, 217, 111, 148, '#23686d') +
      rect(102, 193, 145, 26, gold) +
      move(
        (p) => spin(-10 * ease(p * 1.7), 223, 186),
        path('M97 220L89 179L222 186L518 193', steel, 20) +
          path('M349 190L518 193', mint, 26) +
          path('M500 150V72M482 90L500 72L518 90', gold, 7),
      ) +
      dot(223, 186, 9, ice) +
      label(223, 110, t('Pivot', 'හැරුම් ලක්ෂ්‍යය')) +
      label(477, 290, t('Leverage', 'ලීවර බලය'), gold)
    );
  return (
    dot(320, 213, 137, steel, dark, 6) +
    move(
      (p) => spin(100 * ease(p), 320, 213),
      rect(196, 192, 248, 42, dark) + rect(211, 197, 218, 32, gold, 3) + dot(320, 213, 29, ice),
    ) +
    label(320, 383, t('Matching faces', 'ගැළපෙන පෘෂ්ඨ'), gold)
  );
}
function probes(i, t, move) {
  const transistor = i === 2;
  const probe = (x, red) =>
    move(
      (p) => slide(x, -31 + 31 * ease(3 * p)),
      path('M0 0V-96', ice, 7) +
        path('M0 -42V-116', red ? '#ec584d' : '#0b1621', 28) +
        label(0, -141, red ? t('Red', 'රතු') : t('Black', 'කළු'), ice, transistor ? 16 : 23),
    );
  const reference =
    path('M104 217H536', ice, 10) +
    rect(204, 175, 232, 84, '#081627') +
    rect(383, 175, 17, 84, ice, 2) +
    label(125, 270, i ? 'X' : 'A') +
    label(515, 270, i ? 'Y' : 'K');
  const device =
    rect(191, 119, 258, 125, dark) +
    path('M234 244V297M320 244V297M406 244V297', steel, 12) +
    label(233, 104, '1') +
    label(320, 104, '2') +
    label(406, 104, '3');
  if (transistor)
    return (
      device +
      '<g transform="translate(0 296)">' +
      probe(320, true) +
      probe(406, false) +
      '</g>' +
      label(320, 368, '2 → 3    ·    0.67 V', mint)
    );
  const reverse = i === 1;
  const probes = (flip) =>
    `<g transform="translate(0 209)">${probe(125, flip)}${probe(515, !flip)}</g>`;
  const forward = move(
    (p) => (reverse && p >= 0.5 ? 0 : 1),
    probes(false) +
      move(
        (p) => (p > 0.32 ? 1 : 0),
        wire('M125 217H515') + label(320, 342, t('Low resistance', 'අඩු ප්‍රතිරෝධය'), mint),
        'opacity',
      ),
    'opacity',
  );
  const backward = reverse
    ? move(
        (p) => (p >= 0.5 ? 1 : 0),
        probes(true) + label(320, 342, t('High resistance', 'වැඩි ප්‍රතිරෝධය'), gold),
        'opacity',
      )
    : '';
  return reference + forward + backward;
}
function scope(view, i, t, move) {
  const [id, s, , v] = view.pose,
    state = readings(id, s, v);
  const f = state.wave ?? (() => state.out);
  const curve = (x) => Math.max(55, Math.min(355, 304 - 25 * f(x)));
  return (
    path('M55 48V304H595', steel, 3) +
    path('M' + many(301, (n) => `${55 + n * 1.8} ${curve(n / 100)} `), mint, 5) +
    move((p) => slide(55 + 540 * p, 0), path('M0 48V330', ice, 2)) +
    move((p) => slide(55 + 540 * p, curve(3 * p)), dot(0, 0, 9, gold, dark)) +
    label(320, 384, view.label, ice, 25)
  );
}
function supply(i, t, move) {
  const left = i === 0,
    right = i !== 2;
  return (
    wire('M47 206H260', right, blue) +
    wire('M260 206V100H556', left, blue) +
    wire('M260 206V312H556', right, blue) +
    [
      [149, 206, right, 'A'],
      [391, 100, i !== 1, 'B'],
      [391, 312, true, 'C'],
    ]
      .map(
        ([x, y, on, l]) =>
          dot(x, y, 25, dark, on ? mint : coral, 4) +
          path(on ? `M${x - 15} ${y}h30` : `M${x} ${y - 15}v30`, on ? mint : coral, 6) +
          label(x, y - 43, l),
      )
      .join('') +
    label(527, 62, t('Tap', 'කරාමය')) +
    label(528, 276, t('Shower', 'ෂවර්')) +
    [left, right]
      .map((on, k) =>
        on
          ? many(3, (n) =>
              move(
                (p) => slide(556, 100 + 212 * k + 70 * ((p * 6 + n / 3) % 1)),
                dot(0, 0, 5, blue),
              ),
            )
          : '',
      )
      .join('')
  );
}

function lift(i, t, move) {
  const ratio = [1, 4, 9, 1][i],
    w = 60 * Math.sqrt(ratio),
    travel = [60, 90, 108, 60][i];
  const output = i === 3 ? 18 : travel / ratio;
  const cylinder = (x, width, y, dy) =>
    path(`M${x - width / 2} 40V340H${x + width / 2}V40`, steel, 6) +
    rect(x - width / 2 + 4, y, width - 8, 336 - y, '#2e91b7', 0) +
    move(
      (p) => slide(x, y + dy * ease(p)),
      rect(-width / 2 + 4, 0, width - 8, Math.abs(dy) + 2, '#2e91b7', 0) +
        rect(-width / 2 + 4, -Math.abs(dy), width - 8, Math.abs(dy), '#18384b', 0) +
        rect(-11, -68, 22, 64, ice, 2) +
        rect(-width / 2, -13, width, 22, gold, 4) +
        rect(-width / 2, -76, width, 13, steel, 3),
    );
  return (
    path('M130 325H478', steel, 35) +
    path('M130 325H478', '#2e91b7', 23) +
    cylinder(130, 60, 119, travel) +
    cylinder(478, w, 194, -output) +
    (i === 3
      ? move((p) => `translate(311 325) scale(${1 - 0.35 * ease(p)})`, dot(0, 0, 11, ice))
      : '') +
    label(305, 97, i === 3 ? t('Air', 'වාතය') : `1 : ${ratio}`, mint, 27) +
    label(130, 390, '↓ ' + travel / 6 + ' mm', gold) +
    label(478, 390, '↑ ' + output / 6 + ' mm', gold)
  );
}
function fill(i, t, move) {
  const seconds = i ? 22.5 : 15;
  return (
    path('M86 56H281V99', steel, 35) +
    path('M86 56H281V99', dark, 22) +
    wire('M86 56H281V99', true, blue) +
    path('M178 128V341H389V128', ice, 7) +
    move(
      (p) => `translate(183 336) scale(1 ${clamp((p * 22.5) / seconds)})`,
      rect(0, -160, 201, 160, '#46ace5', 0),
    ) +
    move((p) => (p * 22.5 < seconds ? 1 : 0), path('M281 99V335', blue, i ? 8 : 12), 'opacity') +
    path('M349 176H415', gold) +
    label(473, 183, '1.5 L', gold) +
    label(486, 264, seconds + ' s') +
    label(321, 389, (i ? 4 : 6) + ' L/min', mint)
  );
}
export const views = {
  windings: (i, t, m) => motor(i, t, m, false),
  rotatingField: (i, t, m) => motor(i, t, m, true),
  waterPath: pump,
  pipeFit: pipes,
  logicGates: gates,
  fieldSketch: sketch,
  fabrication,
  semiconductors: probes,
  powerSupply: (i, t, m, v) => scope(v, i, t, m),
  branch: supply,
  hydraulics: lift,
  collection: fill,
};
export function illustration(kind, i, t, view) {
  const tracks = [];
  const move = (at, html, attribute = 'transform') => {
    const index = tracks.push({ at, attribute }) - 1;
    return `<g data-track="${index}">${html}</g>`;
  };
  const art = views[kind](i, t, move, view);
  return { art, tracks };
}
export function animateLesson(visual, kind, i, t, view) {
  const { art, tracks } = illustration(kind, i, t, view);
  visual.innerHTML = `<svg viewBox="0 0 640 414" aria-hidden="true">${art}</svg>`;
  for (const track of visual.querySelectorAll('[data-track]')) {
    const entry = tracks[+track.dataset.track];
    entry.node = entry.attribute === 'd' ? track.firstElementChild : track;
  }
  return (p) => {
    for (const { node, at, attribute } of tracks) node.setAttribute(attribute, at(p));
  };
}
