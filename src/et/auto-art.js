// Automobile theory scenes. Like the construction scenes, each is a pure function of the
// scrub position p (0 to 1), so any frame can be replayed and rendered without a browser.
import {
  ice,
  teal,
  gold,
  red,
  blue,
  panel,
  ink,
  amber,
  sea,
  seg,
  ease,
  mix,
  n,
  repeat,
  trail,
  path,
  text,
  chip,
  arrow,
  sideArrow,
  beads,
  defs,
  sky,
  along,
} from './structure-art.js';

// The crank and piston share a rigid link, even when the user scrubs backwards.
export function position(deg) {
  const a = (deg * Math.PI) / 180,
    dx = 52 * Math.sin(a),
    y = 325 - 52 * Math.cos(a);
  return {
    x: 320 + dx,
    y,
    pin: y - Math.sqrt(145 ** 2 - dx ** 2),
    stage: Math.min(3, Math.floor(deg / 180)),
  };
}
const line = '#0b2236';
const more =
  '<defs>' +
  '<radialGradient id="au-bay" cx="50%" cy="42%" r="80%"><stop offset="0" stop-color="#2c3848"/><stop offset="1" stop-color="#0c1119"/></radialGradient>' +
  '<radialGradient id="au-flame"><stop offset="0" stop-color="#fff6c2"/><stop offset=".45" stop-color="#ffb23e"/><stop offset="1" stop-color="#ff5a2c" stop-opacity="0"/></radialGradient>' +
  '<linearGradient id="au-bus" x2="0" y2="1"><stop offset="0" stop-color="#ff8f6f"/><stop offset="1" stop-color="#d9553f"/></linearGradient>' +
  '</defs>';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
const rnd = (k, a) => {
  const v = Math.sin(k * 12.9898 + a * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
// Cool charge is blue, warm charge pales, burning gas is orange. No green on the way.
const TONES = [
  [102, 195, 255],
  [255, 241, 201],
  [255, 122, 44],
];
function warm(T) {
  const u = Math.min(1, Math.max(0, T)) * 2,
    k = u < 1 ? 0 : 1;
  return `rgb(${TONES[k].map((c, j) => Math.round(mix(c, TONES[k + 1][j], u - k))).join(' ')})`;
}

/* ---------- Engine cutaway ---------- */
const STROKE = [blue, teal, '#ff9a4d', '#aab4c0'];
// Chamber height, pressure and temperature on a 0 to 1 scale for one crank angle.
export function chamber(deg, diesel = false) {
  const { x, y, pin, stage } = position(deg),
    crown = pin - 30 - (diesel ? 12 : 0),
    h = crown - 77,
    frac = 1 - (pin - 128) / 104,
    hot = deg >= 352 && deg < 540,
    burn = hot ? seg(deg, 352, 392) : 0,
    squeezeT = frac ** 1.5 * (diesel ? 0.8 : 0.46) + 0.04,
    squeezeP = frac ** 2 * (diesel ? 0.5 : 0.32) + 0.06;
  return {
    x,
    y,
    pin,
    stage,
    crown,
    h,
    frac,
    burn,
    T: stage === 0 ? 0.06 : stage === 3 ? 0.4 : hot ? mix(squeezeT, mix(0.55, 1, frac), burn) : squeezeT,
    P: stage === 0 ? 0.05 : stage === 3 ? 0.09 : hot ? mix(squeezeP, mix(0.22, 1, frac ** 1.5), burn) : squeezeP,
  };
}
function gauge(cx, value, color, label, mark) {
  const top = 104,
    tall = 100;
  return (
    rect(cx - 10, top, 20, tall, panel, 10, `stroke="${ice}" stroke-opacity=".4"`) +
    rect(cx - 6, top + tall - 3 - value * (tall - 6), 12, value * (tall - 6), color, 6) +
    (mark
      ? path(`M${cx - 16} ${n(top + tall - 3 - mark * (tall - 6))}h32`, gold, 2, 'none', 'stroke-dasharray="3 3"') +
        path(
          `M${cx + 22} ${n(top + tall - mark * (tall - 6))}q-7 -7 0 -15q2 5 5 4q-1 -6 2 -9q7 9 2 20Z`,
          line,
          1,
          amber,
        )
      : '') +
    chip(cx, 226, label, color, 12)
  );
}
// Pressure against volume, drawn up to the present crank angle.
function indicator(deg) {
  const x = 462,
    y = 96,
    at = (d) => {
      const c = chamber(d);
      return [x + 22 + (c.h / 128) * 122, y + 112 - c.P * 92];
    };
  const loop = (to) => trail(Array.from({ length: Math.floor(to / 6) + 1 }, (_, k) => at(k * 6)).concat([at(to)]));
  const [cx, cy] = at(deg);
  return (
    rect(x, y, 160, 128, panel, 12, `fill-opacity=".9" stroke="${ice}" stroke-opacity=".3"`) +
    path(`M${x + 18} ${y + 12}V${y + 114}H${x + 150}`, ice, 1.4, 'none', 'opacity=".6"') +
    text(x + 10, y + 22, 'P', ice, 12) +
    text(x + 148, y + 126, 'V', ice, 12) +
    path(loop(720), ice, 1.2, 'none', 'opacity=".22"') +
    path(loop(deg), STROKE[chamber(deg).stage], 2.6) +
    dot(cx, cy, 5, gold, `stroke="${line}"`)
  );
}
function engine(t, deg, diesel, cycle) {
  const c = chamber(deg, diesel),
    { x, y, pin, stage, crown, h, burn, T, P } = c,
    lift = 15 * Math.sin(((deg % 180) * Math.PI) / 180),
    open = [stage === 0 ? lift : 0, stage === 3 ? lift : 0],
    a = (deg * Math.PI) / 180,
    tone = stage === 3 ? STROKE[3] : warm(T),
    spark = deg >= 345 && deg <= 374,
    spray = diesel && deg >= 345 && deg <= 392,
    shown = stage === 0 ? Math.ceil(30 * seg(deg, 0, 180)) : stage === 3 ? Math.ceil(30 * (1 - 0.9 * seg(deg, 540, 720))) : 30;
  const valve = (vx, drop) =>
    rect(vx - 4, 14 + drop, 8, 60, ice, 2, `stroke="${line}"`) +
    path(`M${vx - 21} ${n(74 + drop)}h42l-8 -9h-26Z`, line, 1, ice);
  const stream = (list, on) =>
    on > 0.5
      ? repeat(6, (k) => {
          const [sx, sy] = along(list, (deg / 46 + k / 6) % 1);
          return dot(sx, sy, 3.6, '#f2fbff', `opacity="${n(Math.min(1, on / 6))}"`);
        })
      : '';
  const weight = [-50, -25, 0, 25, 50].map((o) => {
    const b = a + Math.PI + (o * Math.PI) / 180;
    return [320 + 46 * Math.sin(b), 325 - 46 * Math.cos(b)];
  });
  return (
    '<rect width="640" height="414" fill="url(#au-bay)"/>' +
    repeat(21, (k) => `<path d="M${k * 32} 0V414M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".05"/>`) +
    // ports
    path('M150 40H269V70', line, 22) +
    path('M150 40H269V70', blue, 17) +
    path('M490 40H371V70', line, 22) +
    path('M490 40H371V70', red, 17) +
    stream(
      [
        [150, 40],
        [269, 40],
        [269, 96],
      ],
      open[0],
    ) +
    // block, fins and liner
    rect(221, 58, 198, 226, 'url(#st-steel)', 13, `stroke="${line}"`) +
    repeat(10, (k) => rect(213, 88 + k * 18, 214, 8, '#c6d6e0', 3, `stroke="${line}" stroke-width=".8"`)) +
    rect(240, 74, 160, 214, '#0a1622', 3) +
    // charge
    rect(243, 77, 154, h, tone, 2, `opacity="${n(0.2 + 0.34 * P)}"`) +
    (burn > 0 && stage < 3
      ? `<clipPath id="au-ch"><rect x="243" y="77" width="154" height="${n(h)}"/></clipPath>` +
        `<circle clip-path="url(#au-ch)" cx="320" cy="82" r="${n(24 + 150 * burn)}" fill="url(#au-flame)" opacity="${n(mix(0.5, 1, c.frac))}"/>`
      : '') +
    repeat(shown, (k) => {
      const fuel = k % 4 === 0 && (diesel ? burn > 0 : stage < 2);
      return dot(
        249 + 142 * rnd(k, 1) + 3 * Math.sin(deg * 0.21 + k),
        82 + Math.max(0, h - 10) * rnd(k, 2) + 2 * Math.cos(deg * 0.17 + 2 * k),
        3,
        fuel ? gold : tone,
      );
    }) +
    stream(
      [
        [371, 96],
        [371, 40],
        [490, 40],
      ],
      open[1],
    ) +
    valve(269, open[0]) +
    valve(371, open[1]) +
    // plug or injector
    (diesel
      ? rect(311, 30, 18, 32, blue, 4, `stroke="${line}"`) + rect(305, 50, 30, 10, ice, 2, `stroke="${line}"`) + rect(317, 60, 6, 18, ice, 1)
      : rect(311, 30, 18, 30, ice, 4, `stroke="${line}"`) + rect(304, 48, 32, 12, gold, 2, `stroke="${line}"`) + rect(316, 60, 8, 17, ice, 1)) +
    (spray
      ? repeat(5, (k) => path(`M320 79l${(k - 2) * 15} ${n(30 - Math.abs(k - 2) * 4)}`, gold, 2.4, 'none', 'stroke-dasharray="2 5"'))
      : !diesel && spark
        ? dot(320, 82, 13, '#fff6c2', 'opacity=".7"') + path('M320 78l-8 9h14l-8 11', gold, 4)
        : '') +
    // crankcase
    dot(320, 325, 76, 'url(#st-steel)', `stroke="${line}"`) +
    dot(320, 325, 65, '#0a1622') +
    repeat(12, (k) => `<path d="M320 263v6" stroke="${ice}" stroke-width="1.6" opacity=".5" transform="rotate(${k * 30} 320 325)"/>`) +
    // piston, rod and crank
    rect(243, crown, 154, pin + 26 - crown, 'url(#st-steel)', 6, `stroke="${line}"`) +
    path(`M243 ${n(crown + 8)}h154M243 ${n(crown + 15)}h154M243 ${n(crown + 22)}h154`, line, 2.4) +
    `<polygon points="320 325 ${weight.map(([wx, wy]) => n(wx) + ' ' + n(wy)).join(' ')}" fill="#6f8aa2" stroke="${line}"/>` +
    path(`M320 325L${n(x)} ${n(y)}`, line, 30) +
    path(`M320 325L${n(x)} ${n(y)}`, '#8fb3c9', 24) +
    path(`M320 ${n(pin)}L${n(x)} ${n(y)}`, line, 22) +
    path(`M320 ${n(pin)}L${n(x)} ${n(y)}`, '#ffbd4e', 16) +
    dot(320, pin, 13, line) +
    dot(320, pin, 7, gold) +
    dot(x, y, 15, gold, `stroke="${line}"`) +
    dot(x, y, 6, ice) +
    dot(320, 325, 15, ice, `stroke="${line}"`) +
    (stage === 2 && h > 52 ? arrow(320, n(77 + h / 2 - 20), 34, '#fff', 6, 9) : '') +
    path('M405.7 332.5A86 86 0 0 1 363 399.5l10 1m-10 -1l4 -9', gold, 4, 'none', `opacity="${stage === 2 ? 1 : 0.35}"`) +
    // labels
    chip(96, 40, t('Inlet', 'ඇතුළු වීම'), blue) +
    chip(548, 40, t('Exhaust', 'පිටාරය'), red) +
    path(`M148 176H200L243 ${n(pin)}`, ice, 1.4, 'none', 'opacity=".7"') +
    chip(98, 176, t('Piston', 'පිස්ටනය')) +
    path(`M470 272H440L${n((x + 320) / 2 + 8)} ${n((pin + y) / 2)}`, gold, 1.4) +
    chip(542, 272, t('Connecting rod', 'සබැඳුම් දණ්ඩ'), gold, 13) +
    path('M482 344H397', blue, 1.4) +
    chip(542, 344, t('Crankshaft', 'දඟර අක්ෂය'), blue, 13) +
    (cycle
      ? indicator(deg) +
        rect(18, 292, 172, 104, panel, 12, `fill-opacity=".88" stroke="${ice}" stroke-opacity=".3"`) +
        [t('Intake', 'චූෂණය'), t('Compression', 'සම්පීඩනය'), t('Power', 'බලය'), t('Exhaust', 'පිටාරය')]
          .map(
            (name, k) =>
              `<g opacity="${k === stage ? 1 : 0.45}">` +
              (k === stage ? rect(24, 299 + k * 23, 160, 21, STROKE[k], 8, 'opacity=".22"') : '') +
              dot(38, 310 + k * 23, 5.5, STROKE[k]) +
              text(52, 315 + k * 23, name, k === stage ? '#fff' : ice, 14, 'start') +
              '</g>',
          )
          .join('')
      : chip(320, 15, diesel ? t('Injector', 'ඉන්ජෙක්ටරය') : t('Plug', 'පේනුව'), diesel ? blue : gold, 12) +
        gauge(500, P, red, t('Pressure', 'පීඩනය')) +
        gauge(584, T, warm(T), t('Temperature', 'උෂ්ණත්වය'), 0.62) +
        chip(106, 336, `${t('Compression', 'සම්පීඩනය')} ≈ ${diesel ? 18 : 10} : 1`, ice, 13))
  );
}

/* ---------- Vehicles on the road ---------- */
const wrap = (v, m) => ((v % m) + m) % m;
function road(dist) {
  return (
    sky(dist / 900, 334) +
    repeat(6, (k) => {
      const x = wrap(k * 150 - dist * 0.45, 900) - 130;
      return rect(x - 3, 306, 6, 32, '#7a5a44', 2) + dot(x, 296, 20, '#5fae7b') + dot(x + 11, 305, 14, '#4c9a69');
    }) +
    '<rect y="340" width="640" height="74" fill="#454e5b"/><rect y="340" width="640" height="4" fill="#2c343e"/>' +
    repeat(9, (k) => rect(wrap(k * 90 - dist, 810) - 90, 374, 46, 6, '#f4f7fa', 3, 'opacity=".8"'))
  );
}
const wheel = (x, cy, r, dist, heat = 0) =>
  dot(x, cy, r, '#18222c', `stroke="${line}"`) +
  dot(x, cy, r - 11, 'url(#st-steel)') +
  `<g transform="rotate(${n((dist / r) * 57.3)} ${x} ${cy})">${repeat(5, (k) => `<path d="M${x} ${cy}v${-(r - 13)}" stroke="${ink}" stroke-width="6" transform="rotate(${k * 72} ${x} ${cy})"/>`)}</g>` +
  (heat ? `<circle cx="${x}" cy="${cy}" r="${r - 20}" fill="none" stroke="#ff5a3c" stroke-width="7" opacity="${n(heat)}"/>` : '') +
  dot(x, cy, 8, gold, `stroke="${line}"`);
const BODY =
  'M74 300V236Q76 214 100 208L170 196L228 132Q238 120 258 120H372Q394 120 410 132L482 192L548 206Q580 214 582 246V300Z';
// A see-through body so the drivetrain inside stays visible.
function car(inner, dist, heat = 0) {
  return (
    '<ellipse cx="328" cy="342" rx="270" ry="9" fill="#0b2236" opacity=".28"/>' +
    path(BODY, 'none', 0, '#7fc4ee', 'fill-opacity=".4"') +
    path('M186 192L236 138H306V192ZM322 138H370Q384 138 394 146L452 192H322Z', ink, 2, '#fff', 'fill-opacity=".5"') +
    inner +
    path(BODY, ink, 3.5) +
    path('M100 208L170 196M482 192L548 206M312 196V298', ink, 1.5, 'none', 'opacity=".45"') +
    rect(566, 222, 16, 14, gold, 4, `stroke="${ink}"`) +
    rect(74, 222, 10, 18, red, 3, `stroke="${ink}"`) +
    wheel(165, 296, 44, dist, heat) +
    wheel(475, 296, 44, dist, heat)
  );
}
const tank = (level) =>
  rect(96, 232, 74, 36, '#fff', 8, `fill-opacity=".55" stroke="${ink}" stroke-width="2"`) +
  rect(99, 265 - 30 * level, 68, 30 * level, red, 5);
const fuelLine = path('M170 252L196 282H420L452 258', red, 3);
function block(x, y, w, h, p) {
  return (
    rect(x, y, w, h, '#56708a', 6, `stroke="${line}" stroke-width="1.5"`) +
    repeat(3, (k) => {
      const beat = Math.sin(p * 44 + k * 2.1),
        cx = x + (w * (k + 0.5)) / 3;
      return (
        rect(cx - 8, y + 6, 16, h - 12, '#0a1622', 3) +
        (beat > 0.75 ? dot(cx, y + 12, 6, '#ffb23e') : '') +
        rect(cx - 7, y + 14 + (h - 34) * (0.5 + 0.5 * beat), 14, 12, ice, 2)
      );
    })
  );
}
const gearbox = (x, y, p) =>
  rect(x, y, 42, 44, '#8fb3c9', 6, `stroke="${line}" stroke-width="1.5"`) +
  `<circle cx="${x + 14}" cy="${y + 17}" r="8" fill="none" stroke="${line}" stroke-width="4" stroke-dasharray="3 3" transform="rotate(${n(p * 900)} ${x + 14} ${y + 17})"/>` +
  `<circle cx="${x + 27}" cy="${y + 30}" r="11" fill="none" stroke="${line}" stroke-width="4" stroke-dasharray="3 3" transform="rotate(${n(-p * 650)} ${x + 27} ${y + 30})"/>`;
function battery(x, y, w, h, level) {
  const cells = Math.floor(w / 22);
  return (
    rect(x, y, w, h, '#0c2134', 6, `stroke="${teal}" stroke-width="2"`) +
    repeat(cells, (k) =>
      rect(x + 4 + (k * (w - 8)) / cells, y + 4, (w - 8) / cells - 3, h - 8, teal, 2, `opacity="${(k + 0.5) / cells < level ? 1 : 0.18}"`),
    )
  );
}
const controller = (x, y) =>
  rect(x, y, 40, 30, ice, 5, `stroke="${line}" stroke-width="1.5"`) +
  rect(x + 11, y + 8, 18, 14, '#35536c', 2) +
  path(`M${x + 5} ${y + 11}h6m-6 8h6m18 -8h6m-6 8h6`, line, 1.6);
const motor = (x, y, r, turn) =>
  dot(x, y, r, teal, `stroke="${line}" stroke-width="1.5"`) +
  dot(x, y, r - 7, '#0c2134') +
  `<g transform="rotate(${n(turn)} ${x} ${y})">${repeat(3, (k) => `<path d="M${x} ${y}v${-(r - 9)}" stroke="${ice}" stroke-width="5" stroke-linecap="round" transform="rotate(${k * 120} ${x} ${y})"/>`)}</g>` +
  dot(x, y, 4, gold);
const WIRES = [
  [424, 276],
  [452, 276],
  [452, 242],
  [486, 236],
  [510, 250],
  [475, 296],
];
// What sits inside the body, and the energy beads drawn over it.
function train(kind, p, dist, assist = 1, level) {
  if (kind === 0)
    return [
      tank(1 - 0.25 * p) + fuelLine + block(446, 198, 84, 62, p) + gearbox(404, 224, p),
      beads(
        [
          [170, 252],
          [196, 282],
          [420, 282],
          [452, 258],
        ],
        p,
        5,
        red,
      ) +
        beads(
          [
            [488, 232],
            [425, 246],
            [425, 292],
            [475, 296],
          ],
          p,
          4,
          gold,
          3,
        ),
    ];
  if (kind === 1 || kind === 3)
    return [
      battery(196, 262, 228, 28, level ?? 1 - 0.2 * p) + controller(432, 212) + motor(510, 250, 24, (dist / 20) * 57.3),
      beads(kind === 3 ? [...WIRES].reverse() : WIRES, p, 6, teal, 3),
    ];
  return [
    tank(1 - 0.2 * p) + fuelLine + block(462, 200, 66, 52, p) + battery(196, 264, 120, 26, 0.75 - 0.3 * assist * p) + motor(428, 264, 19, (dist / 20) * 57.3),
    beads(
      [
        [170, 252],
        [196, 282],
        [420, 282],
        [470, 250],
      ],
      p,
      4,
      red,
    ) +
      beads(
        [
          [495, 228],
          [478, 262],
          [475, 296],
        ],
        p,
        3,
        gold,
        4,
      ) +
      `<g opacity="${n(assist)}">${beads(
        [
          [316, 277],
          [409, 277],
          [428, 264],
          [475, 296],
        ],
        p,
        4,
        teal,
        3,
      )}</g>`,
  ];
}
const card = (x, y, w, h) => rect(x, y, w, h, panel, 12, `fill-opacity=".88" stroke="${ice}" stroke-opacity=".3"`);
const push =
  sideArrow(592, 262, 34, sea, 6, 9) + sideArrow(468, 357, -42, red, 4.5, 7);
function drive(t, i, p) {
  const dist = i === 3 ? 640 * (p - 0.42 * p * p) : 620 * p;
  if (i === 0) {
    const [inner, flow] = train(0, p, dist);
    return (
      road(dist) +
      car(inner, dist) +
      flow +
      push +
      path('M110 78V232', ink, 1.5) +
      chip(110, 64, t('Fuel', 'ඉන්ධන'), red) +
      path('M524 78L494 198', ink, 1.5) +
      chip(544, 64, t('Engine', 'එන්ජිම'), gold) +
      path('M318 102L420 224', ink, 1.5, 'none', 'stroke-dasharray="4 4"') +
      card(204, 10, 232, 92) +
      `<g transform="rotate(${n(p * 1440)} 240 56)"><circle cx="240" cy="56" r="13" fill="${panel}" stroke="${gold}" stroke-width="6" stroke-dasharray="4 4.17"/><path d="M240 56v-10" stroke="${gold}" stroke-width="3"/></g>` +
      `<g transform="rotate(${n(-p * 720 + 7)} 281 56)"><circle cx="281" cy="56" r="26" fill="${panel}" stroke="${ice}" stroke-width="6" stroke-dasharray="4 4.17"/><path d="M281 56v-22" stroke="${ice}" stroke-width="3"/></g>` +
      text(320, 49, t('Torque', 'ව්‍යාවර්තය') + ' × 2', gold, 13, 'start') +
      text(320, 72, t('Speed', 'වේගය') + ' ÷ 2', ice, 13, 'start')
    );
  }
  if (i === 2) {
    const assist = ease(seg(p, 0.42, 0.66)),
      [inner, flow] = train(2, p, dist, assist),
      hill = [
        [226, 88],
        [300, 88],
        [414, 40],
      ],
      [hx, hy] = along(hill, p);
    return (
      road(dist) +
      car(inner, dist) +
      flow +
      push +
      path('M96 78V232', ink, 1.5) +
      chip(96, 64, t('Fuel', 'ඉන්ධන'), red) +
      path('M530 78L500 200', ink, 1.5) +
      chip(548, 64, t('Engine', 'එන්ජිම'), gold) +
      path('M256 382V292', ice, 1.5) +
      chip(256, 396, t('Battery', 'බැටරිය'), teal) +
      path('M428 382V285', ice, 1.5) +
      chip(428, 396, t('Motor', 'මෝටරය'), teal) +
      card(210, 10, 220, 94) +
      path(trail(hill) + 'V96H226Z', 'none', 0, '#6fae7f', 'opacity=".55"') +
      path(trail(hill), ice, 2.4) +
      dot(hx, hy - 7, 7, gold, `stroke="${line}"`) +
      rect(226, 20, 74, 9, gold, 4.5) +
      rect(226, 34, 74, 9, teal, 4.5, 'opacity=".18"') +
      rect(226, 34, 74 * assist, 9, teal, 4.5)
    );
  }
  const brake = i === 3,
    energy = brake ? 1 - (1 - 0.84 * p) ** 2 : 0,
    [inner, flow] = train(i, p, dist, 1, brake ? 0.4 + 0.2 * p : undefined);
  return (
    road(dist) +
    car(inner, dist, brake ? 0.25 + 0.6 * Math.sin(Math.PI * p) : 0) +
    flow +
    (brake ? sideArrow(632, 262, -34, red, 6, 9) : push) +
    (brake ? '' : path('M408 78L448 212', ink, 1.5) + chip(392, 64, t('Controller', 'පාලකය'))) +
    path('M545 78L520 226', ink, 1.5) +
    chip(554, 64, brake ? t('Generator', 'ජනකය') : t('Motor', 'මෝටරය'), teal) +
    path('M310 382V292', ice, 1.5) +
    chip(310, 396, t('Battery', 'බැටරිය'), teal) +
    (brake
      ? chip(96, 64, Math.round(60 * (1 - 0.84 * p)) + ' km/h', ice, 15) +
        card(196, 10, 250, 78) +
        text(210, 39, t('Battery', 'බැටරිය'), teal, 13, 'start') +
        rect(292, 29, 140 * 0.62 * energy, 12, teal, 6) +
        text(210, 67, t('Heat', 'තාපය'), red, 13, 'start') +
        rect(292, 57, 140 * 0.38 * energy, 12, red, 6)
      : '')
  );
}
const head = (x, y) =>
  dot(x, y, 11, '#f2c9a0', `stroke="${ink}" stroke-width="1.5"`) +
  path(`M${x - 17} ${y + 26}q17 -22 34 0`, ink, 1.5, '#5d7f99');
function kinds(t, i, p) {
  if (i === 0) {
    const dist = 620 * p,
      mode = Math.min(2, Math.floor(p * 3)),
      [inner, flow] = train(mode, p, dist);
    return (
      road(dist) +
      car(head(262, 166) + head(352, 166) + inner, dist) +
      flow +
      chip(320, 28, t('Passengers', 'මගීන්'), gold, 15) +
      [t('Petrol', 'පෙට්‍රල්'), t('Electric', 'විදුලි'), t('Hybrid', 'දෙමුහුන්')]
        .map((name, k) => `<g opacity="${k === mode ? 1 : 0.4}">${chip(190 + k * 130, 72, name, [red, teal, ice][k])}</g>`)
        .join('')
    );
  }
  if (i === 1) {
    // Two stop-to-stop runs: pull away, cruise, brake.
    const speed = (u) => {
      const c = wrap(u * 2, 1);
      return u >= 1 ? 0 : c < 0.35 ? c / 0.35 : c < 0.65 ? 1 : (1 - c) / 0.35;
    };
    let dist = 0;
    for (let k = 0; k < 60; k++) dist += speed((p * (k + 0.5)) / 60) * (p / 60) * 1500;
    const braking = wrap(p * 2, 1) >= 0.65 && p < 1,
      plot = (u) => [166 + u * 308, 68 - speed(Math.min(u, 0.9999)) * 44];
    return (
      road(dist) +
      '<ellipse cx="320" cy="342" rx="290" ry="9" fill="#0b2236" opacity=".28"/>' +
      rect(40, 96, 560, 204, 'url(#au-bus)', 22, `stroke="${ink}" stroke-width="3.5"`) +
      rect(42, 208, 556, 38, ice, 0) +
      battery(210, 262, 170, 26, 0.35 + 0.25 * p) +
      repeat(7, (k) =>
        k === 5
          ? rect(420, 110, 62, 180, '#35536c', 6, `stroke="${ink}" stroke-width="2"`) + rect(427, 118, 22, 110, '#bfe6ff', 3) + rect(453, 118, 22, 110, '#bfe6ff', 3)
          : rect(58 + k * 72.4, 112, 60, 72, '#fff', 6, `fill-opacity=".6" stroke="${ink}" stroke-width="2"`) + (k < 6 ? head(88 + k * 72.4, 150) : ''),
      ) +
      rect(586, 232, 14, 16, gold, 4, `stroke="${ink}"`) +
      wheel(150, 300, 40, dist, braking ? 0.7 : 0) +
      wheel(500, 300, 40, dist, braking ? 0.7 : 0) +
      (braking
        ? beads(
            [
              [150, 300],
              [196, 276],
              [214, 276],
            ],
            p,
            3,
            teal,
            8,
          )
        : '') +
      card(150, 6, 340, 78) +
      path(`M166 68H474M166 68v-48M320 68v-48M474 68v-48`, ice, 1, 'none', 'opacity=".35"') +
      path(trail(Array.from({ length: 61 }, (_, k) => plot(k / 60))), ice, 2.4) +
      [0.325, 0.825]
        .map((u) => path(trail(Array.from({ length: 8 }, (_, k) => plot(u + (k * 0.175) / 7))), teal, 5))
        .join('') +
      dot(...plot(p), 6.5, gold, `stroke="${line}"`) +
      chip(320, 396, t('Public transport', 'පොදු ප්‍රවාහනය'), gold)
    );
  }
  const load = ease(seg(p, 0.1, 0.8)),
    crates = Math.round(8 * load),
    mass = 5 + 5 * load,
    dist = 300 * p;
  return (
    road(dist) +
    '<ellipse cx="320" cy="342" rx="290" ry="9" fill="#0b2236" opacity=".28"/>' +
    rect(50, 100, 362, 152, '#fff', 6, `fill-opacity=".35" stroke="${ink}" stroke-width="3"`) +
    repeat(crates, (k) => {
      const x = 60 + (k % 4) * 86,
        y = 182 - Math.floor(k / 4) * 70;
      return rect(x, y, 80, 66, '#d9a05b', 4, `stroke="${ink}" stroke-width="2"`) + path(`M${x} ${y}l80 66m0 -66l-80 66`, ink, 1.2, 'none', 'opacity=".5"');
    }) +
    path('M424 252V104H530L590 180V252Z', ink, 3.5, gold) +
    path('M446 122H520L560 178H446Z', ink, 2, '#bfe6ff') +
    rect(46, 250, 548, 28, '#2a3a4a', 5, `stroke="${ink}"`) +
    rect(580, 226, 12, 14, '#fff6c2', 3, `stroke="${ink}"`) +
    wheel(140, 302, 38, dist) +
    wheel(250, 302, 38, dist) +
    wheel(500, 302, 38, dist) +
    [140, 250, 500].map((x) => arrow(x, 356, 6 + 2.2 * mass, red, 4, 6)).join('') +
    chip(214, 34, `${mass.toFixed(1)} t × 1 m/s² = ${mass.toFixed(1)} kN`, ice, 14) +
    text(380, 39, 'F', sea, 17, 'start', 800) +
    sideArrow(400, 34, 14 + 6.5 * mass, sea, 7, 10) +
    chip(320, 396, t('Goods', 'භාණ්ඩ'), gold)
  );
}

export function motoring(kind, i, t, p) {
  const at = Math.min(1, Math.max(0, p ?? (kind === 'cycle' || kind === 'ignition' ? 0.5 : 0.68)));
  const art =
    kind === 'cycle'
      ? engine(t, (i + at) * 180, false, true)
      : kind === 'ignition'
        ? engine(t, 235 + 250 * at, i === 1, false)
        : kind === 'types'
          ? kinds(t, i, at)
          : drive(t, i, at);
  return defs + more + art;
}
