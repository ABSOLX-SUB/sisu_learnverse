// DC circuit theory scenes, drawn as pure functions of the scrub position p (0 to 1).
import {
  ice,
  teal,
  gold,
  red,
  blue,
  panel,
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
  beads,
  defs,
  along,
} from './structure-art.js';

const line = '#0b2236',
  copper = '#f2b56b',
  live = '#37efbc';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
// A trainer board on a light bench.
const board =
  '<rect width="640" height="414" fill="url(#st-shop)"/>' +
  `<rect x="12" y="8" width="616" height="398" rx="24" fill="#12303f" stroke="${line}" stroke-width="2.5"/>` +
  repeat(19, (k) => `<path d="M${32 + k * 32} 10V404" stroke="${ice}" stroke-width=".6" opacity=".05"/>`) +
  repeat(12, (k) => `<path d="M14 ${24 + k * 32}H626" stroke="${ice}" stroke-width=".6" opacity=".05"/>`) +
  [
    [30, 26],
    [610, 26],
    [30, 388],
    [610, 388],
  ]
    .map(([x, y]) => dot(x, y, 6, '#9fb4c2', `stroke="${line}"`) + path(`M${x - 3} ${y - 3}l6 6`, line, 1.6))
    .join('');
const wire = (list) => path(trail(list), line, 9) + path(trail(list), '#9cc6d6', 5);
// Moving current: the dashed overlay keeps the class the lesson checks for, and its offset
// comes from the slider instead of a free-running animation.
const current = (list, travel, count) =>
  `<path d="${trail(list)}" class="thFlow" style="animation:none;stroke-dashoffset:${n(-travel * 420)}" fill="none" stroke="${live}" stroke-width="4" stroke-linecap="round"/>` +
  beads(list, travel, count, live, 1);
const cell = (x, y, volts) =>
  rect(x - 26, y, 52, 120, '#27475e', 10, `stroke="${line}" stroke-width="2"`) +
  rect(x - 26, y, 52, 34, gold, 10, `stroke="${line}" stroke-width="2"`) +
  rect(x - 9, y - 9, 18, 10, '#c6d6e0', 3, `stroke="${line}"`) +
  text(x, y + 24, '+', line, 22, 'middle', 800) +
  text(x, y + 74, volts, gold, 17) +
  text(x, y + 108, '−', ice, 22, 'middle', 800);

/* ---------- What makes a motor turn? ---------- */
const A = [200, 180],
  B = [200, 236],
  C = [300, 180],
  D = [300, 236],
  M = [470, 216];
function motor(i, p) {
  const dir = i === 2 ? -1 : 1,
    throwAt = i ? ease(seg(p, 0.05, 0.16)) : 0,
    running = i > 0 && p >= 0.14,
    theta = 20 + (running ? dir * 1500 * (p - 0.14) ** 1.15 : 0),
    rad = (theta * Math.PI) / 180,
    made = throwAt > 0.9;
  const [cx, cy] = M;
  const forward = [
    [76, 150],
    [76, 120],
    [180, 120],
    [180, 180],
    A,
    C,
    [340, 180],
    [340, 110],
    [470, 110],
    [470, 204],
    [470, 228],
    [470, 330],
    [340, 330],
    [340, 236],
    D,
    B,
    [180, 236],
    [180, 300],
    [76, 300],
    [76, 270],
  ];
  const backward = [
    [76, 150],
    [76, 120],
    [180, 120],
    [180, 180],
    A,
    D,
    [340, 236],
    [340, 330],
    [470, 330],
    [470, 228],
    [470, 204],
    [470, 110],
    [340, 110],
    [340, 180],
    C,
    B,
    [180, 236],
    [180, 300],
    [76, 300],
    [76, 270],
  ];
  const bar = (from, to, on) =>
    path(trail([from, to]), on ? gold : ice, on ? 7 : 3, 'none', on ? '' : 'opacity=".16" stroke-dasharray="4 5"');
  const ends = [-1, 1].map((s) => [cx + s * 44 * Math.cos(rad), cy + s * 44 * Math.sin(rad)]);
  return (
    board +
    cell(76, 150, '3 V') +
    wire([
      [76, 141],
      [76, 120],
      [180, 120],
      [180, 180],
      A,
    ]) +
    wire([
      [76, 270],
      [76, 300],
      [180, 300],
      [180, 236],
      B,
    ]) +
    wire([C, [340, 180], [340, 110], [470, 110], [470, 130]]) +
    wire([D, [340, 236], [340, 330], [470, 330], [470, 302]]) +
    // reversing switch with a centre-off position
    rect(190, 150, 120, 116, panel, 14, `stroke="${ice}" stroke-opacity=".4" stroke-width="2"`) +
    bar(A, C, i === 1 && made) +
    bar(B, D, i === 1 && made) +
    bar(A, D, i === 2 && made) +
    bar(B, C, i === 2 && made) +
    [A, B, C, D].map(([x, y]) => dot(x, y, 7, gold, `stroke="${line}" stroke-width="1.5"`)).join('') +
    `<g transform="rotate(${n(dir * throwAt * 30)} 250 150)">${path('M250 150V98', line, 13)}${path('M250 150V98', '#c6d6e0', 8)}${dot(250, 96, 11, red, `stroke="${line}" stroke-width="2"`)}</g>` +
    dot(250, 150, 8, '#9fb4c2', `stroke="${line}"`) +
    text(206, 86, '↻', i === 1 ? gold : ice, 20) +
    text(250, 72, '0', i === 0 ? gold : ice, 16) +
    text(294, 86, '↺', i === 2 ? gold : ice, 20) +
    // motor: fixed magnets, turning armature
    dot(cx, cy, 88, '#0c2134', `stroke="#80abc7" stroke-width="5"`) +
    path(`M${cx - 47} ${cy - 56}A73 73 0 0 0 ${cx - 47} ${cy + 56}`, '#e0523f', 24, 'none', 'stroke-linecap="butt"') +
    path(`M${cx + 47} ${cy - 56}A73 73 0 0 1 ${cx + 47} ${cy + 56}`, '#3f8fe0', 24, 'none', 'stroke-linecap="butt"') +
    text(cx - 73, cy + 6, 'N', '#fff', 16, 'middle', 800) +
    text(cx + 73, cy + 6, 'S', '#fff', 16, 'middle', 800) +
    [-26, 0, 26]
      .map((dy) => path(`M${cx - 56} ${cy + dy}H${cx + 56}m-7 -4l7 4 -7 4`, ice, 1.3, 'none', 'opacity=".32" stroke-dasharray="5 4"'))
      .join('') +
    dot(cx, cy, 50, '#27475e', `stroke="${line}" stroke-width="2"`) +
    path(trail(ends), line, 12) +
    path(trail(ends), copper, 8) +
    `<path transform="rotate(${n(theta)} ${cx} ${cy})" d="M${cx - 7} ${cy}L${cx} ${cy - 40}L${cx + 7} ${cy}Z" fill="${gold}" stroke="${line}"/>` +
    ends
      .map(([x, y]) => {
        const left = x < cx,
          out = left === dir > 0,
          push = 30 * Math.abs(Math.cos(rad)),
          up = left === dir > 0;
        return (
          dot(x, y, 11, copper, `stroke="${line}" stroke-width="2"`) +
          (running
            ? (out ? dot(x, y, 3.2, line) : path(`M${n(x - 5)} ${n(y - 5)}l10 10m0 -10l-10 10`, line, 2.4)) +
              (push > 6 ? arrow(x, up ? y - 16 : y + 16, up ? -push : push, gold, 4, 6) : '')
            : '')
        );
      })
      .join('') +
    dot(cx, cy, 13, ice, `stroke="${line}" stroke-width="2"`) +
    path(`M${cx - 13} ${cy}h26`, line, 2) +
    rect(cx - 5, cy - 24, 10, 11, line, 2) +
    rect(cx - 5, cy + 13, 10, 11, line, 2) +
    path(`M${cx} 130V${cy - 24}M${cx} ${cy + 24}V302`, '#9cc6d6', 3) +
    text(cx + 26, 124, 'M1', ice, 15) +
    text(cx + 26, 324, 'M2', ice, 15) +
    (running
      ? current(dir > 0 ? forward : backward, p * 2.4, 12) +
        path(
          `M${cx + 79} ${cy - 66}A103 103 0 0 1 ${cx + 79} ${cy + 66}` + (dir > 0 ? 'l1 -13m-1 13l12 -5' : `M${cx + 79} ${cy - 66}l1 13m-1 -13l12 5`),
          gold,
          4.5,
        )
      : '') +
    chip(cx + 30, 372, `M1 → M2 : ${running ? (dir > 0 ? '+3' : '−3') : '0'} V`, running ? live : ice, 15)
  );
}

/* ---------- Where does the voltage drop? ---------- */
const TOP = 62,
  R1 = [186, 276],
  R2 = [366, 456],
  level = (v) => 378 - v * 20;
function resistor([from, to], name, glow) {
  const mid = (from + to) / 2;
  return (
    (glow > 0.02 ? rect(from - 6, TOP - 26, to - from + 12, 52, '#ff5a3c', 18, `opacity="${n(Math.min(0.5, glow * 0.5))}"`) : '') +
    rect(from, TOP - 17, to - from, 34, '#e9c98a', 9, `stroke="${line}" stroke-width="2.5"`) +
    ['#7a4a21', '#1b1b1b', '#7a4a21'].map((c, k) => rect(from + 18 + k * 17, TOP - 16, 8, 32, c, 0)).join('') +
    rect(to - 20, TOP - 16, 6, 32, gold, 0) +
    text(mid, TOP - 28, name + ' · 100 Ω', ice, 14)
  );
}
function loop(i, p) {
  // Every view starts from the healthy circuit, then the fault appears.
  const fault = i ? ease(seg(p, 0.22, 0.42)) : 0,
    drops = [mix(3, [3, 0, 6][i], fault), mix(3, [3, 6, 0][i], fault)],
    amps = mix(30, [30, 0, 60][i], fault),
    travel = i === 0 ? p * 2 : Math.min(p, 0.22) * 2 + (i === 2 ? Math.max(0, p - 0.22) * 4 : 0),
    flowing = amps > 1,
    broken = i === 1 && p > 0.22,
    bridged = i === 2 && p > 0.22,
    jump = TOP + 38 + 30 * (1 - fault);
  const route = bridged
    ? [
        [90, 104],
        [90, TOP],
        [346, TOP],
        [346, jump],
        [476, jump],
        [476, TOP],
        [550, TOP],
        [550, 194],
        [90, 194],
        [90, 160],
      ]
    : [
        [90, 104],
        [90, TOP],
        [550, TOP],
        [550, 194],
        [90, 194],
        [90, 160],
      ];
  const profile = [
    [90, level(6)],
    [R1[0], level(6)],
    [R1[1], level(6 - drops[0])],
    [R2[0], level(6 - drops[0])],
    [R2[1], level(0)],
    [550, level(0)],
  ];
  const [bx, by] = along(profile, flowing ? (travel * 1.5) % 1 : 0.02);
  const step = ([from, to], high, drop) =>
    drop > 0.05
      ? path(`M${to + 14} ${n(level(high))}V${n(level(high - drop))}m-5 -7l5 7 5 -7M${to + 9} ${n(level(high) + 7)}l5 -7 5 7`, gold, 2) +
        chip(to + 52, (level(high) + level(high - drop)) / 2, drop.toFixed(1) + ' V', gold, 13)
      : chip(to + 40, level(high) - 16, '0.0 V', ice, 13);
  return (
    board +
    wire([
      [90, 104],
      [90, TOP],
      [550, TOP],
      [550, 194],
      [90, 194],
      [90, 160],
    ]) +
    rect(64, 104, 52, 56, '#27475e', 9, `stroke="${line}" stroke-width="2"`) +
    rect(64, 104, 52, 20, gold, 9, `stroke="${line}" stroke-width="2"`) +
    text(90, 120, '+', line, 18, 'middle', 800) +
    text(90, 148, '6 V', gold, 15) +
    (i === 2 && fault > 0
      ? wire([
          [346, TOP],
          [346, jump],
          [476, jump],
          [476, TOP],
        ])
      : '') +
    (flowing ? current(route, travel, Math.round(amps / 5)) : '') +
    resistor(R1, 'R1', (drops[0] * amps) / 360) +
    (broken
      ? rect(R2[0], TOP - 17, 36, 34, '#e9c98a', 9, `stroke="${line}" stroke-width="2.5"`) +
        rect(R2[1] - 36, TOP - 17, 36, 34, '#e9c98a', 9, `stroke="${line}" stroke-width="2.5"`) +
        rect(R2[0] + 38, TOP - 8, 14, 16, '#12303f', 0) +
        path(`M${R2[0] + 34} ${TOP - 12}l22 24m0 -24l-22 24`, red, 4) +
        text(411, TOP - 28, 'R2 · 100 Ω', ice, 14)
      : resistor(R2, 'R2', (drops[1] * amps) / 360)) +
    chip(320, 194, Math.round(amps) + ' mA', flowing ? live : red, 15) +
    // potential along the top wire, lined up with the parts above it
    rect(30, 232, 580, 164, panel, 16, `fill-opacity=".8" stroke="${ice}" stroke-opacity=".25"`) +
    [R1, R2]
      .map(([from, to]) => path(`M${from} ${TOP + 20}V${level(0)}M${to} ${TOP + 20}V${level(0)}`, ice, 1, 'none', 'opacity=".28" stroke-dasharray="3 5"'))
      .join('') +
    [0, 3, 6]
      .map((v) => path(`M84 ${level(v)}H556`, ice, 1, 'none', 'opacity=".2"') + text(74, level(v) + 5, v + ' V', ice, 13, 'end'))
      .join('') +
    path(trail(profile) + `V${level(0)}H90Z`, 'none', 0, gold, 'opacity=".2"') +
    path(trail(profile), gold, 4) +
    step(R1, 6, drops[0]) +
    step(R2, 6 - drops[0], drops[1]) +
    dot(bx, by - 9, 9, live, `stroke="${line}" stroke-width="2"`)
  );
}

export const circuitDrawing = (kind, i, t, p = 0.68) =>
  defs + (kind === 'motor' ? motor(i, Math.min(1, Math.max(0, p))) : loop(i, Math.min(1, Math.max(0, p))));
