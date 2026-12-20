// Construction theory scenes. Each one is a pure function of the scrub position p (0 to 1),
// so the slider can replay any frame and the tests can render without a browser.
const ice = '#d9f2ff';
const teal = '#52e5c5';
const gold = '#ffca55';
const red = '#ff8664';
const blue = '#66c3ff';
const dark = '#112c44';
const panel = '#0c2134';
const ink = '#1f3d54';
const amber = '#f08c00';
const sea = '#0c9c86';
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const seg = (p, a, b) => clamp((p - a) / (b - a));
const ease = (u) => u * u * (3 - 2 * u);
const mix = (a, b, u) => a + (b - a) * u;
const n = (v) => +v.toFixed(1);
const repeat = (count, f) => Array.from({ length: count }, (_, i) => f(i)).join('');
const pts = (list) => list.map(([x, y]) => n(x) + ' ' + n(y)).join(' ');
const trail = (list) => 'M' + list.map(([x, y]) => n(x) + ' ' + n(y)).join('L');

const poly = (list, fill, stroke = 'none', w = 1.5, extra = '') =>
  `<polygon points="${pts(list)}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linejoin="round" ${extra}/>`;
const path = (d, stroke, w = 2, fill = 'none', extra = '') =>
  `<path d="${d}" fill="${fill}" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const text = (x, y, str, color = ice, size = 15, anchor = 'middle', weight = 650) =>
  `<text x="${n(x)}" y="${n(y)}" text-anchor="${anchor}" fill="${color}" font-size="${size}" font-weight="${weight}">${str}</text>`;
// A label on a dark plate, sized from its text so Sinhala and English both fit.
function chip(x, y, str, color = ice, size = 14) {
  const w = Math.max(34, String(str).length * size * 0.6 + 20),
    h = size + 13;
  return (
    `<rect x="${n(x - w / 2)}" y="${n(y - h / 2)}" width="${n(w)}" height="${h}" rx="${h / 2}" fill="${panel}" fill-opacity=".86" stroke="${color}" stroke-opacity=".55"/>` +
    text(x, y + size * 0.36, str, color, size)
  );
}
const arrow = (x, y, len, color, w = 3, head = 6) =>
  path(
    `M${n(x)} ${n(y)}v${n(len)}m${-head} ${-head * Math.sign(len)}l${head} ${head * Math.sign(len)} ${head} ${-head * Math.sign(len)}`,
    color,
    w,
  );
const sideArrow = (x, y, len, color, w = 2.4, head = 5) =>
  path(
    `M${n(x)} ${n(y)}h${n(len)}m${-head * Math.sign(len)} ${-head}l${head * Math.sign(len)} ${head} ${-head * Math.sign(len)} ${head}`,
    color,
    w,
  );
// Point at fraction u of a polyline, measured along its length.
export function along(list, u) {
  const lengths = list.slice(1).map(([x, y], i) => Math.hypot(x - list[i][0], y - list[i][1]));
  let left = clamp(u) * lengths.reduce((a, b) => a + b, 0);
  for (let i = 0; i < lengths.length; i++) {
    if (left <= lengths[i] || i === lengths.length - 1) {
      const f = lengths[i] ? Math.min(1, left / lengths[i]) : 0;
      return [mix(list[i][0], list[i + 1][0], f), mix(list[i][1], list[i + 1][1], f)];
    }
    left -= lengths[i];
  }
  return list[0];
}
// Glowing beads that carry the eye along a load path.
const beads = (list, p, count, color, laps = 2) =>
  repeat(count, (k) => {
    const [x, y] = along(list, (p * laps + k / count) % 1);
    return `<circle cx="${n(x)}" cy="${n(y)}" r="9" fill="${color}" opacity=".3"/><circle cx="${n(x)}" cy="${n(y)}" r="4" fill="${color}" stroke="${ink}" stroke-width="1.2"/>`;
  });
const grad = (id, colors, vertical = true) =>
  `<linearGradient id="st-${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${colors.map((c, i) => `<stop offset="${n((i / (colors.length - 1)) * 100)}%" stop-color="${c}"/>`).join('')}</linearGradient>`;
const defs =
  '<defs>' +
  grad('steel', ['#6f8aa2', '#eefaff', '#b9cdd9', '#5d7890'], false) +
  grad('concrete', ['#e6eef2', '#aebfca']) +
  grad('beam', ['#ffe08a', '#f0a93a']) +
  grad('roof', ['#ff9b78', '#a3463e']) +
  grad('soil', ['#8a6648', '#5a402f', '#3b2b25']) +
  grad('glass', ['#2b5873', '#4f8fae', '#1d3b52'], false) +
  grad('wall', ['#f4fbff', '#c2d6e2']) +
  grad('sky', ['#9fd6ff', '#dff2ff', '#fff1d6']) +
  grad('shop', ['#eef6fa', '#cfe1ea']) +
  '<radialGradient id="st-screen" cx="50%" cy="45%" r="75%"><stop offset="0" stop-color="#1c4a6b"/><stop offset="1" stop-color="#071624"/></radialGradient>' +
  '<pattern id="st-grit" width="26" height="22" patternUnits="userSpaceOnUse"><circle cx="5" cy="6" r="1.6" fill="#f3d9b5" opacity=".34"/><circle cx="17" cy="15" r="2.2" fill="#f3d9b5" opacity=".2"/><circle cx="22" cy="4" r="1.1" fill="#f3d9b5" opacity=".3"/></pattern>' +
  '</defs>';
// Daylight for the real site. The digital model keeps a dark screen.
const cloud = (x, y, s = 1) =>
  `<g transform="translate(${n(x)} ${y}) scale(${s})" fill="#fff" opacity=".85"><ellipse rx="30" ry="11"/><ellipse cx="-12" cy="-8" rx="15" ry="11"/><ellipse cx="9" cy="-11" rx="18" ry="13"/></g>`;
const sky = (p, horizon) =>
  '<rect width="640" height="414" fill="url(#st-sky)"/>' +
  '<circle cx="582" cy="52" r="58" fill="#fff6c9" opacity=".5"/><circle cx="582" cy="52" r="30" fill="#ffe28a"/>' +
  cloud(52 + 34 * p, 148) +
  cloud(600 - 26 * p, 214, 0.8) +
  cloud(250 + 18 * p, 22, 0.6) +
  `<path d="M0 ${horizon}q60 -46 150 -24t170 -8 160 6 160 -22v48Z" fill="#8fcdb0" opacity=".55"/>` +
  `<path d="M0 ${horizon}q90 -22 200 -10t230 -4 210 -6v20Z" fill="#6fb694" opacity=".55"/>`;
// Oblique solid: front, top and right side.
const OX = 0.75,
  OY = -0.45;
function box(x, y, w, h, d, [front, top, side], stroke = '#0b2236') {
  const ox = d * OX,
    oy = d * OY;
  return (
    poly(
      [
        [x, y],
        [x + ox, y + oy],
        [x + w + ox, y + oy],
        [x + w, y],
      ],
      top,
      stroke,
      1,
    ) +
    poly(
      [
        [x + w, y],
        [x + w + ox, y + oy],
        [x + w + ox, y + h + oy],
        [x + w, y + h],
      ],
      side,
      stroke,
      1,
    ) +
    `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${front}" stroke="${stroke}"/>`
  );
}

/* ---------- What holds a building up? ---------- */
const GY = 290,
  COL = [190, 450],
  BEAM = 128,
  DEPTH = 26;
function ground() {
  return (
    `<rect y="${GY - 12}" width="640" height="12" fill="#6fae7f"/>` +
    `<rect y="${GY}" width="640" height="${414 - GY}" fill="url(#st-soil)"/>` +
    `<rect y="${GY}" width="640" height="${414 - GY}" fill="url(#st-grit)"/>` +
    path(`M0 ${GY + 46}q80 -9 160 0t160 0 160 0 160 0`, '#f3d9b5', 1.2, 'none', 'opacity=".22"') +
    path(`M0 ${GY + 84}q80 8 160 0t160 0 160 0 160 0`, '#f3d9b5', 1.2, 'none', 'opacity=".16"') +
    path(`M0 ${GY}H640`, '#9fe0a8', 3)
  );
}
function footing(x, w, lit) {
  return box(
    x - w / 2,
    GY + 16,
    w,
    22,
    DEPTH,
    lit ? ['url(#st-beam)', '#ffe9a8', '#c98a2c'] : ['url(#st-concrete)', '#f2f7fa', '#8fa3b1'],
  );
}
const column = (x, lit) =>
  box(
    x - 15,
    BEAM + 22,
    30,
    GY + 16 - BEAM - 22,
    DEPTH,
    lit ? ['url(#st-beam)', '#ffe9a8', '#c98a2c'] : ['url(#st-steel)', '#f2fbff', '#56708a'],
  );
// The beam sags most where the load sits. sag is the midspan drop in pixels.
function beam(sag, at = 320, lit = true) {
  const ox = DEPTH * OX,
    oy = DEPTH * OY,
    c = BEAM + 2 * sag;
  const colors = lit ? ['url(#st-beam)', '#ffeeb5', '#c98a2c'] : ['#8fb0c4', '#c9dde8', '#5f7f95'];
  return (
    path(
      `M160 ${BEAM}Q${n(at)} ${n(c)} 480 ${BEAM}l${n(ox)} ${n(oy)}Q${n(at + ox)} ${n(c + oy)} ${n(160 + ox)} ${n(BEAM + oy)}Z`,
      '#0b2236',
      1,
      colors[1],
    ) +
    poly(
      [
        [480, BEAM],
        [480 + ox, BEAM + oy],
        [480 + ox, BEAM + 22 + oy],
        [480, BEAM + 22],
      ],
      colors[2],
      '#0b2236',
      1,
    ) +
    path(
      `M160 ${BEAM}Q${n(at)} ${n(c)} 480 ${BEAM}v22Q${n(at)} ${n(c + 22)} 160 ${BEAM + 22}Z`,
      '#0b2236',
      1,
      colors[0],
    )
  );
}
function roof(drop, opacity = 1) {
  const ox = DEPTH * OX,
    oy = DEPTH * OY,
    y = BEAM - 5 + drop;
  return (
    `<g opacity="${opacity}">` +
    poly(
      [
        [320, 46 + drop],
        [512, y],
        [512 + ox, y + oy],
        [320 + ox, 46 + drop + oy],
      ],
      '#8c3f3a',
      '#0b2236',
      1,
    ) +
    poly(
      [
        [128, y],
        [320, 46 + drop],
        [512, y],
      ],
      'url(#st-roof)',
      'none',
      0,
      'fill-opacity=".5"',
    ) +
    path(
      `M320 ${46 + drop}V${y}M320 ${y}L236 ${n(79 + drop)}M320 ${y}L404 ${n(79 + drop)}M236 ${n(79 + drop)}V${y}M404 ${n(79 + drop)}V${y}`,
      '#ffd9c9',
      3,
      'none',
      'opacity=".85"',
    ) +
    path(`M128 ${y}L320 ${46 + drop}L512 ${y}Z`, red, 9) +
    '</g>'
  );
}
// The ruler across two books from the worked example.
function rulerInset(load) {
  const sag = 13 * load;
  return (
    `<rect x="18" y="14" width="128" height="82" rx="12" fill="${panel}" fill-opacity=".8" stroke="${ice}" stroke-opacity=".25"/>` +
    box(32, 62, 26, 22, 10, ['#5aa6d6', '#8fcbee', '#2f6f9a']) +
    box(104, 62, 26, 22, 10, ['#e98a6d', '#ffb9a1', '#a8523c']) +
    path(`M28 60Q82 ${n(60 + 2 * sag)} 136 60`, gold, 5) +
    `<circle cx="82" cy="${n(47 + sag)}" r="9" fill="${ice}" stroke="${dark}"/>` +
    arrow(82, 24, 10 + sag * 0.3, ice, 2.2, 4)
  );
}
// A magnified slice of the beam: the top fibres squeeze, the bottom fibres stretch.
function lens(t, load, sag) {
  const bend = 16 * load,
    x = 218,
    y = 178,
    w = 204,
    h = 94,
    cy = y + 47;
  const push = 9 * load;
  return (
    path(`M${x + 20} ${y}L308 ${n(BEAM + 22 + sag)}M${x + w - 20} ${y}L332 ${n(BEAM + 22 + sag)}`, ink, 1.2, 'none', 'stroke-dasharray="3 4"') +
    `<circle cx="320" cy="${n(BEAM + 11 + sag)}" r="15" fill="#fff" fill-opacity=".25" stroke="${ink}" stroke-width="2.4"/>` +
    `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="14" fill="${panel}" fill-opacity=".9" stroke="${ice}" stroke-opacity=".35"/>` +
    path(
      `M${x + 22} ${cy - 13}Q320 ${n(cy - 13 + bend)} ${x + w - 22} ${cy - 13}v26Q320 ${n(cy + 13 + bend)} ${x + 22} ${cy + 13}Z`,
      '#0b2236',
      1,
      'url(#st-beam)',
    ) +
    path(`M${x + 22} ${cy - 13}Q320 ${n(cy - 13 + bend)} ${x + w - 22} ${cy - 13}`, red, 4) +
    path(`M${x + 22} ${cy + 13}Q320 ${n(cy + 13 + bend)} ${x + w - 22} ${cy + 13}`, blue, 4) +
    sideArrow(336 - push, y + 13, 18 + push, red) +
    sideArrow(404 + push, y + 13, -18 - push, red) +
    sideArrow(284 - push, y + h - 12, -18 - push, blue) +
    sideArrow(300 + push, y + h - 12, 18 + push, blue) +
    text(x + 12, y + 17, t('Compression', 'සම්පීඩනය'), red, 13, 'start') +
    text(x + w - 12, y + h - 8, t('Tension', 'ආතතිය'), blue, 13, 'end')
  );
}
function frame(t, i, p) {
  if (i === 0) {
    const load = ease(seg(p, 0.05, 0.55)),
      sag = 10 * load;
    const down = (side) => [
      [320, 50 + sag],
      [320, BEAM + sag],
      [COL[side], BEAM + 11],
      [COL[side], BEAM + 40],
    ];
    return (
      sky(p, GY - 12) +
      ground() +
      `<g opacity=".55">${footing(COL[0], 60) + footing(COL[1], 60) + column(COL[0]) + column(COL[1])}</g>` +
      path(`M160 ${BEAM + 22}H480`, ink, 1.2, 'none', 'stroke-dasharray="5 5" opacity=".6"') +
      beam(sag) +
      roof(sag * 0.7) +
      repeat(7, (k) => {
        const x = 176 + k * 48,
          y = 46 + Math.abs(x - 320) * 0.4 + sag * 0.7;
        return `<g opacity="${n(0.25 + 0.75 * load)}">${arrow(x, y - 40 + 5 * Math.sin(2 * Math.PI * (p * 3 + k / 7)), 22, amber, 3.4, 5)}</g>`;
      }) +
      beads(down(0), p, 4, gold) +
      beads(down(1), p, 4, gold) +
      lens(t, load, sag) +
      rulerInset(load) +
      path(`M507 ${BEAM + 4}H532`, ink, 1.5) +
      chip(572, BEAM + 4, t('Beam', 'බාල්කය'), gold) +
      path('M452 72L500 50', ink, 1.5) +
      chip(540, 46, t('Roof', 'වහලය'), red)
    );
  }
  if (i === 1) {
    // A 10 kN load starts at midspan, then moves towards the right column.
    const x = mix(320, 424, ease(seg(p, 0.3, 0.92))),
      share = (x - COL[0]) / (COL[1] - COL[0]),
      r = [10 * (1 - share), 10 * share],
      sag = 7,
      at = BEAM + (2 * sag * (1 - Math.abs(x - 320) / 320)) / 2;
    const gauge = (cx, value) =>
      `<rect x="${cx - 8}" y="126" width="16" height="74" rx="8" fill="${panel}" stroke="${ice}" stroke-opacity=".4"/>` +
      `<rect x="${cx - 5}" y="${n(197 - value * 6.8)}" width="10" height="${n(value * 6.8)}" rx="5" fill="${red}"/>` +
      chip(cx, 222, value.toFixed(1) + ' kN', red);
    return (
      sky(p, GY - 12) +
      ground() +
      `<g opacity=".6">${footing(COL[0], 60) + footing(COL[1], 60)}</g>` +
      column(COL[0], true) +
      column(COL[1], true) +
      COL.map((cx, k) => {
        const s = r[k] / 10;
        return (
          `<rect x="${cx - 15}" y="${BEAM + 22}" width="30" height="${GY + 16 - BEAM - 22}" fill="${red}" opacity="${n(0.12 + 0.5 * s)}"/>` +
          arrow(cx, BEAM + 34, 16 + 34 * s, dark, 4, 6) +
          arrow(cx, GY + 6, -(16 + 34 * s), dark, 4, 6)
        );
      }).join('') +
      beam(sag, x) +
      roof(0, 0.2) +
      path(`M${COL[0]} 172H${COL[1]}${repeat(11, (k) => `M${COL[0] + k * 26} 168v8`)}`, ink, 1.3) +
      poly(
        [
          [x, 166],
          [x - 7, 154],
          [x + 7, 154],
        ],
        amber,
        ink,
        1,
      ) +
      box(x - 29, n(at - 36), 58, 36, 16, ['#35536c', '#5d7f99', '#1d3449']) +
      text(x, n(at - 12), '10 kN', gold, 15) +
      beads(
        [
          [x, at + 11],
          [COL[0], BEAM + 11],
          [COL[0], GY + 10],
        ],
        p,
        Math.max(1, Math.round(r[0] * 0.6)),
        gold,
      ) +
      beads(
        [
          [x, at + 11],
          [COL[1], BEAM + 11],
          [COL[1], GY + 10],
        ],
        p,
        Math.max(1, Math.round(r[1] * 0.6)),
        gold,
      ) +
      gauge(96, r[0]) +
      gauge(544, r[1]) +
      path(`M${COL[0] + 17} 250H272M368 250H${COL[1] - 17}`, ink, 1.5) +
      chip(320, 250, t('Column', 'කණුව'), gold)
    );
  }
  // The right footing doubles its contact area while the left one stays as built.
  const grow = ease(seg(p, 0.2, 0.82)),
    areas = [1, 1 + grow],
    widths = [60, 60 + 60 * grow];
  const way = (side) => [
    [320, 50],
    [320, BEAM],
    [COL[side], BEAM + 11],
    [COL[side], GY + 27],
  ];
  const soil = COL.map((cx, k) => {
    const pressure = 5 / areas[k],
      w = widths[k],
      color = `hsl(${n(mix(165, 12, (pressure - 2.5) / 2.5))} 92% 68%)`,
      count = Math.round(w / 15);
    return (
      repeat(3, (j) =>
        path(
          `M${n(cx - w / 2 - j * 13)} ${GY + 40}A${n(w / 2 + j * 13)} ${17 + j * 13} 0 0 0 ${n(cx + w / 2 + j * 13)} ${GY + 40}`,
          color,
          1.6,
          'none',
          `stroke-dasharray="4 4" opacity="${n((pressure / 5) * (0.75 - j * 0.2))}"`,
        ),
      ) +
      repeat(count, (j) =>
        arrow(n(cx - w / 2 + (w / count) * (j + 0.5)), GY + 42, 4 + pressure * 3.6, color, 2.4, 4),
      ) +
      chip(
        k ? 458 : 172,
        397,
        `5 kN ÷ ${areas[k].toFixed(1)} m² = ${pressure.toFixed(1)} kPa`,
        color,
        13,
      )
    );
  }).join('');
  return (
    sky(p, GY - 12) +
    ground() +
    soil +
    footing(COL[0], widths[0], true) +
    footing(COL[1], widths[1], true) +
    column(COL[0]) +
    column(COL[1]) +
    beam(3, 320, false) +
    roof(2) +
    beads(way(0), p, 6, gold) +
    beads(way(1), p, 6, gold) +
    path(`M${n(COL[0] + widths[0] / 2 + 4)} ${GY + 27}H268M372 ${GY + 27}H${n(COL[1] - widths[1] / 2 - 4)}`, gold, 1.5) +
    chip(320, GY + 27, t('Footing', 'අත්තිවාරම'), gold)
  );
}

/* ---------- New construction technology ---------- */
const P = (x, y, z) => [268 + (x - y) * 64, 172 + (x + y) * 33 - z * 60];
function isoBox(x, y, z, dx, dy, dz, color, fill = 0.16) {
  const face = (list, shade) =>
    poly(
      list.map((c) => P(...c)),
      color,
      color,
      1.3,
      `fill-opacity="${n(fill * shade)}"`,
    );
  return (
    face(
      [
        [x, y, z + dz],
        [x + dx, y, z + dz],
        [x + dx, y + dy, z + dz],
        [x, y + dy, z + dz],
      ],
      1.5,
    ) +
    face(
      [
        [x, y + dy, z],
        [x + dx, y + dy, z],
        [x + dx, y + dy, z + dz],
        [x, y + dy, z + dz],
      ],
      1,
    ) +
    face(
      [
        [x + dx, y, z],
        [x + dx, y + dy, z],
        [x + dx, y + dy, z + dz],
        [x + dx, y, z + dz],
      ],
      0.6,
    )
  );
}
function bim(t, p) {
  const scan = 4.4 * seg(p, 0, 0.5),
    found = scan >= 2,
    fix = ease(seg(p, 0.6, 0.86)),
    solved = fix > 0.98,
    z = 1.85,
    dip = 0.52 * fix;
  const columns = (y) => [0, 2, 4].map((x) => isoBox(x - 0.1, y - 0.1, 0, 0.2, 0.2, 1.7, ice)).join('');
  const longBeam = (y) => isoBox(-0.1, y - 0.1, 1.7, 4.2, 0.2, 0.3, ice);
  const route = [
    [0.55, 1, 0],
    [0.55, 1, z],
    [1.25, 1, z],
    [1.55, 1, z - dip],
    [2.45, 1, z - dip],
    [2.75, 1, z],
    [3.45, 1, z],
    [3.45, 1, 0],
  ].map((c) => P(...c));
  const d = trail(route);
  const hit = P(2, 1, z - dip * 0.2),
    tone = solved ? teal : red,
    pulse = found && !solved ? 4 * Math.sin(p * 40) : 0,
    card = ease(seg(p, 0.36, 0.46)),
    tag = P(0.6, 2, 1.95);
  return (
    '<rect width="640" height="414" fill="url(#st-screen)"/>' +
    repeat(21, (k) => `<path d="M${k * 32} 0V414M0 ${k * 32}H640" stroke="${blue}" stroke-width=".6" opacity=".09"/>`) +
    repeat(5, (k) => path(trail([P(k, 0, 0), P(k, 2, 0)]), teal, 1, 'none', 'opacity=".28"')) +
    repeat(3, (k) => path(trail([P(0, k, 0), P(4, k, 0)]), teal, 1, 'none', 'opacity=".28"')) +
    columns(0) +
    longBeam(0) +
    [0, 2, 4].map((x) => isoBox(x - 0.1, 0.1, 1.7, 0.2, 1.8, 0.3, x === 2 && found && !solved ? red : ice, 0.2)).join('') +
    path(d, '#0b2236', 15) +
    path(d, teal, 11) +
    path(d, '#c8fff1', 2.5, 'none', 'opacity=".7" transform="translate(-2 -3)"') +
    columns(2) +
    longBeam(2) +
    (scan < 4.4
      ? poly(
          [P(scan, 0, 0), P(scan, 2, 0), P(scan, 2, 2.3), P(scan, 0, 2.3)],
          teal,
          teal,
          2,
          'fill-opacity=".13"',
        )
      : '') +
    (found
      ? `<circle cx="${n(hit[0])}" cy="${n(hit[1])}" r="${n(27 + pulse)}" fill="${tone}" fill-opacity=".14" stroke="${tone}" stroke-width="5"/>` +
        (solved ? path(`M${n(hit[0] - 9)} ${n(hit[1])}l7 8 13 -15`, teal, 5) : '') +
        path(`M${n(hit[0] + 20)} ${n(hit[1] - 22)}L446 84`, tone, 1.5) +
        chip(476, 68, t('Clash', 'ගැටුම') + (solved ? ' × 0' : ' × 1'), tone, 15)
      : '') +
    `<g opacity="${n(card)}">` +
    path(`M${n(tag[0])} ${n(tag[1])}L96 318`, gold, 1.5) +
    `<circle cx="${n(tag[0])}" cy="${n(tag[1])}" r="4" fill="${gold}"/>` +
    `<rect x="20" y="318" width="172" height="84" rx="12" fill="${panel}" fill-opacity=".92" stroke="${gold}" stroke-opacity=".6"/>` +
    text(34, 342, t('Beam', 'බාල්කය') + ' B2', gold, 15, 'start') +
    text(34, 364, '300 × 450 mm', ice, 13, 'start', 500) +
    text(34, 384, '4.0 m · C30', ice, 13, 'start', 500) +
    '</g>' +
    `<rect x="20" y="16" width="14" height="14" rx="3" fill="${ice}"/>` +
    text(42, 28, t('Structure', 'ව්‍යුහය'), ice, 14, 'start') +
    `<rect x="20" y="40" width="14" height="14" rx="3" fill="${teal}"/>` +
    text(42, 52, t('Services', 'සේවා'), teal, 14, 'start')
  );
}
function unit(x, y, lit = 0) {
  const w = 160,
    h = 88;
  return (
    box(x, y, w, h, 30, ['url(#st-wall)', '#ffffff', '#8ea8ba']) +
    `<rect x="${x}" y="${n(y)}" width="${w}" height="9" fill="${red}"/>` +
    `<rect x="${x + 16}" y="${n(y + 24)}" width="62" height="40" rx="3" fill="url(#st-glass)" stroke="#0b2236"/>` +
    path(`M${x + 47} ${n(y + 24)}v40M${x + 16} ${n(y + 44)}h62`, ice, 1.5, 'none', 'opacity=".7"') +
    `<rect x="${x + 100}" y="${n(y + 24)}" width="40" height="64" fill="#4d7291" stroke="#0b2236"/>` +
    `<circle cx="${x + 133}" cy="${n(y + 58)}" r="2.6" fill="${gold}"/>` +
    [
      [x, y],
      [x + w - 10, y],
      [x, y + h - 10],
      [x + w - 10, y + h - 10],
    ]
      .map(
        ([cx, cy]) =>
          `<rect x="${cx}" y="${n(cy)}" width="10" height="10" fill="${lit ? teal : gold}" stroke="#0b2236"/>`,
      )
      .join('')
  );
}
function modular(t, p) {
  const drop = ease(seg(p, 0.05, 0.66)),
    seated = seg(p, 0.66, 0.8),
    sway = 7 * Math.sin(p * 30) * (1 - drop),
    x = 310 + sway,
    y = mix(66, 164, drop),
    work = seg(p, 0, 0.6);
  const bar = (row, label, color) =>
    text(30, 37 + row * 24, label, color, 13, 'start') +
    `<rect x="164" y="${27 + row * 24}" width="96" height="11" rx="5.5" fill="${ice}" fill-opacity=".14"/>` +
    `<rect x="164" y="${27 + row * 24}" width="${n(96 * work)}" height="11" rx="5.5" fill="${color}"/>`;
  return (
    sky(p, 330) +
    `<rect x="0" y="342" width="640" height="72" fill="#7a5a44"/><rect x="0" y="328" width="640" height="14" fill="#e6c494"/><rect x="0" y="328" width="640" height="3" fill="#9fe0a8"/>` +
    // crane
    path(`M548 328V30M572 328V30${repeat(12, (k) => `M548 ${328 - k * 25}l24 -25M572 ${328 - k * 25}l-24 -25`)}`, amber, 2.4) +
    path('M300 44H604M300 34H604' + repeat(12, (k) => `M${300 + k * 25} 44l12.5 -10 12.5 10`), amber, 2.2) +
    box(578, 44, 30, 26, 10, ['#35536c', '#5d7f99', '#1d3449']) +
    `<rect x="${n(x + 66)}" y="42" width="28" height="12" rx="3" fill="${ice}" stroke="#0b2236"/>` +
    path(`M${n(x + 80)} 54L${n(x + 30)} ${n(y)}M${n(x + 80)} 54L${n(x + 130)} ${n(y)}`, ink, 1.8) +
    unit(150, 240) +
    unit(310, 240, seated > 0) +
    unit(x, y, seated > 0) +
    (seated
      ? `<g opacity="${n(seated)}">` +
        path('M132 252H516M410 152V340M450 152V340', sea, 2, 'none', 'stroke-dasharray="6 5"') +
        [318, 468].map((cx) => `<circle cx="${cx}" cy="252" r="13" fill="${panel}" stroke="${teal}" stroke-width="2.5"/>${path(`M${cx - 6} 252l4 5 8 -9`, teal, 3)}`).join('') +
        '</g>'
      : arrow(x + 80, n(y + 100), 22, amber, 4, 7)) +
    path('M272 204H306', ink, 1.5) +
    chip(226, 204, t('Module', 'මොඩියුලය'), gold) +
    `<rect x="18" y="14" width="254" height="60" rx="12" fill="${panel}" fill-opacity=".85" stroke="${ice}" stroke-opacity=".25"/>` +
    bar(0, t('Factory', 'කර්මාන්තශාලාව'), gold) +
    bar(1, t('Site', 'වැඩබිම'), teal)
  );
}
const LAYERS = 12;
function printer(t, p) {
  const curve = (k) =>
    Array.from({ length: 41 }, (_, j) => {
      const u = j / 40;
      return [118 + 392 * u, 322 + 22 * Math.sin(u * 5.4 + 0.5) - k * 10];
    });
  const done = Math.min(LAYERS - 0.001, p * LAYERS),
    k = Math.floor(done),
    f = done - k,
    forward = k % 2 === 0,
    now = curve(k),
    steps = Math.round(f * 40),
    laid = forward ? now.slice(0, steps + 1) : now.slice(40 - steps),
    ahead = forward ? now.slice(steps) : now.slice(0, 41 - steps),
    [nx, ny] = along(now, forward ? f : 1 - f),
    tip = ny - 8,
    left = nx > 430;
  const bead = (list, color, w = 10, extra = '') =>
    list.length > 1 ? path(trail(list), color, w, 'none', extra) : '';
  return (
    '<rect width="640" height="414" fill="url(#st-shop)"/>' +
    repeat(21, (k) => `<path d="M${k * 32} 0V414M0 ${k * 32}H640" stroke="${ink}" stroke-width=".6" opacity=".07"/>`) +
    poly(
      [
        [70, 352],
        [128, 300],
        [600, 300],
        [556, 352],
      ],
      '#28506a',
      '#0b2236',
      1,
    ) +
    path('M96 44V330M552 44V330', '#0b2236', 13) +
    path('M96 44V330M552 44V330', '#b9cdd9', 9) +
    repeat(k, (j) => bead(curve(j), '#0b2236', 12) + bead(curve(j), j % 2 ? '#a9c3d3' : '#dbe8ef')) +
    bead(ahead, sea, 2, 'stroke-dasharray="4 5"') +
    bead(laid, '#0b2236', 12) +
    bead(laid, gold) +
    `<rect x="84" y="40" width="480" height="14" rx="4" fill="url(#st-steel)" stroke="#0b2236"/>` +
    `<rect x="${n(nx - 22)}" y="34" width="44" height="26" rx="5" fill="#35536c" stroke="#0b2236"/>` +
    path(`M${n(nx)} 60V${n(tip - 40)}`, '#0b2236', 9) +
    path(`M${n(nx)} 60V${n(tip - 40)}`, '#b9cdd9', 5) +
    `<rect x="${n(nx - 15)}" y="${n(tip - 44)}" width="30" height="24" rx="4" fill="${teal}" stroke="#0b2236"/>` +
    poly(
      [
        [nx - 12, tip - 20],
        [nx + 12, tip - 20],
        [nx + 4, tip],
        [nx - 4, tip],
      ],
      ice,
      '#0b2236',
      1,
    ) +
    `<circle cx="${n(nx)}" cy="${n(ny)}" r="11" fill="${gold}" opacity=".3"/>` +
    path(`M${n(nx + (left ? -17 : 17))} ${n(tip - 32)}H${n(nx + (left ? -34 : 34))}`, ink, 1.5) +
    chip(nx + (left ? -74 : 74), tip - 32, t('Nozzle', 'තුණ්ඩය')) +
    chip(320, 386, `${t('Layers', 'ස්තර')} ${k + 1} / ${LAYERS}`, gold, 15)
  );
}

export const structure = (kind, i, t, p = 0.68) =>
  defs + (kind === 'tech' ? [bim, modular, printer][i](t, clamp(p)) : frame(t, i, clamp(p)));

export {
  ice,
  teal,
  gold,
  red,
  blue,
  dark,
  panel,
  ink,
  amber,
  sea,
  clamp,
  seg,
  ease,
  mix,
  n,
  repeat,
  pts,
  trail,
  poly,
  path,
  text,
  chip,
  arrow,
  sideArrow,
  beads,
  grad,
  defs,
  cloud,
  sky,
  box,
};
