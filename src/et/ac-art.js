// AC theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// The numbers come from the same experiment model as the practical displays.
import { sample, rmsValue, reactance, describe } from './ac-display.js';
import { ice, teal, gold, red, panel, seg, ease, mix, n, repeat, trail, path, text, chip, beads, defs } from './structure-art.js';

const line = '#0b2236',
  body = '#16303f',
  tau = 2 * Math.PI;
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`;
const bench =
  '<rect width="640" height="414" fill="url(#st-shop)"/>' +
  `<rect x="12" y="8" width="616" height="398" rx="24" fill="${body}" stroke="${line}" stroke-width="2.5"/>`;

/* ---------- oscilloscope ---------- */
// Screen: 8 divisions of 0.25 ms across, 6 divisions of 2 V up.
const SX = 36,
  SY = 52,
  X = (ms) => SX + ms * 200,
  Y = (v) => 172 - v * 20;
const curve = (fn, to) =>
  trail(
    Array.from({ length: Math.max(2, Math.round(to * 80) + 1) }, (_, j) => {
      const ms = Math.min(to, j / 80);
      return [X(ms), Y(fn(ms))];
    }),
  );
// The whole trace stays faintly visible; the part the beam has drawn is bright.
function trace(fn, beam, color, dash = '') {
  const style = dash ? `stroke-dasharray="${dash}"` : '';
  return (
    path(curve(fn, 2), color, 2.4, 'none', `opacity=".26" ${style}`) +
    (beam > 0.02 ? path(curve(fn, beam), color, 3.6, 'none', style) : '') +
    dot(X(beam), Y(fn(beam)), 11, color, 'opacity=".28"') +
    dot(X(beam), Y(fn(beam)), 5, color, `stroke="#fff" stroke-width="1.5"`)
  );
}
const knob = (x, label, turn, color) =>
  dot(x, 350, 17, '#27475e', `stroke="${line}" stroke-width="2"`) +
  path(`M${x} 350L${n(x + 13 * Math.sin(turn))} ${n(350 - 13 * Math.cos(turn))}`, color, 3) +
  text(x, 386, label, ice, 10);
function scope(state, t, dual, turn) {
  return (
    bench +
    rect(SX - 8, SY - 8, 416, 256, line, 14) +
    rect(SX, SY, 400, 240, 'url(#st-screen)', 6) +
    repeat(9, (k) => path(`M${SX + k * 50} ${SY}v240`, ice, k === 4 ? 1 : 0.6, 'none', `opacity="${k === 4 ? 0.3 : 0.14}"`)) +
    repeat(7, (k) => path(`M${SX} ${SY + k * 40}h400`, ice, k === 3 ? 1.4 : 0.6, 'none', `opacity="${k === 3 ? 0.45 : 0.14}"`)) +
    repeat(5, (k) => text(X(k / 2), 312, k / 2 + (k === 4 ? ' ms' : ''), ice, 12)) +
    text(SX, 36, '━ V', teal, 15, 'start') +
    (dual ? text(SX + 62, 36, '┄ I', gold, 15, 'start') : '') +
    text(SX + 400, 36, '2 V/div · 0.25 ms/div', ice, 12, 'end') +
    rect(452, SY - 8, 164, 256, panel, 14, `stroke="${ice}" stroke-opacity=".22"`) +
    text(236, 356, describe(state, t), ice, 16) +
    knob(486, 'CH1', -0.6, teal) +
    knob(534, 'CH2', dual ? 0.5 : -2.2, gold) +
    knob(582, 'TIME', turn, ice)
  );
}
const reading = (y, label, value, color, show = 1) =>
  `<g opacity="${n(show)}">${text(534, y, label, ice, 12)}${text(534, y + 24, value, color, 20, 'middle', 750)}</g>`;
const tick = (x, y, len, color, label, show) =>
  `<g opacity="${n(show)}">${path(`M${n(x)} ${n(y)}v${n(len)}m-5 ${-6 * Math.sign(len)}l5 ${6 * Math.sign(len)} 5 ${-6 * Math.sign(len)}M${n(x - 5)} ${n(y + 6 * Math.sign(len))}l5 ${-6 * Math.sign(len)} 5 ${6 * Math.sign(len)}`, color, 2)}${label}</g>`;

function height(state, t, p) {
  const fn = (ms) => sample(state, ms).volts,
    close = ease(seg(p, 0.08, 0.4)),
    guide = mix(6, state.peak, close),
    a = seg(p, 0.42, 0.52),
    b = seg(p, 0.6, 0.7);
  return (
    scope(state, t, false, 0.4) +
    trace(fn, p * 2, teal) +
    [-guide, guide].map((v) => path(`M${SX} ${n(Y(v))}h400`, gold, 2, 'none', 'stroke-dasharray="7 6"')).join('') +
    tick(X(0.25), Y(0), -state.peak * 20, '#fff', text(X(0.25), Y(state.peak) - 9, state.peak + ' V', '#fff', 14), a) +
    tick(X(0.75), Y(state.peak), state.peak * 40, gold, text(X(0.75), Y(-state.peak) + 20, 2 * state.peak + ' V', gold, 14), b) +
    reading(84, '2 V/div', (guide / 2).toFixed(1) + ' div', ice) +
    reading(150, t('Peak', 'ශීර්ෂ අගය'), `2 × 2 = ${state.peak} V`, '#fff', a) +
    reading(216, t('Peak to peak', 'ශීර්ෂයෙන් ශීර්ෂයට'), `4 × 2 = ${2 * state.peak} V`, gold, b)
  );
}
function period(state, t, p) {
  const fn = (ms) => sample(state, ms).volts,
    at = state.cursor * ease(seg(p, 0.1, 0.6)),
    done = seg(p, 0.6, 0.68),
    f = seg(p, 0.74, 0.82);
  return (
    scope(state, t, false, 0.4 + at * 2) +
    trace(fn, p * 2, teal) +
    rect(X(0), SY, at * 200, 240, '#fff', 0, 'opacity=".07"') +
    path(`M${X(0)} ${SY}v240`, gold, 2, 'none', 'stroke-dasharray="5 5"') +
    path(`M${n(X(at))} ${SY}v240`, '#fff', 2.5) +
    dot(X(0), Y(0), 6, gold, `stroke="${line}" stroke-width="2"`) +
    dot(X(at), Y(0), 6, '#fff', `stroke="${line}" stroke-width="2"`) +
    (at > 0.12 ? path(`M${X(0) + 4} 276H${n(X(at) - 4)}m-7 -5l7 5 -7 5M${X(0) + 11} 271l-7 5 7 5`, '#fff', 2) : '') +
    reading(84, '0.25 ms/div', (at * 4).toFixed(1) + ' div', ice) +
    reading(150, t('Period', 'ආවර්තය') + ' T', `${at.toFixed(2)} ms`, '#fff', 0.35 + 0.65 * done) +
    reading(216, t('Frequency', 'සංඛ්‍යාතය'), `1 ÷ T = ${state.hz / 1000} kHz`, gold, f)
  );
}
function rms(state, t, p) {
  const fn = (ms) => sample(state, ms).volts,
    ms = p * 2,
    level = rmsValue(state.peak * 2),
    now = Math.sin((tau * ms) / state.period) ** 2,
    ac = ms / 2 - (Math.sin((2 * tau * ms) / state.period) * state.period) / (4 * tau),
    heater = (y, label, glow, heat) =>
      text(470, y, label, ice, 13, 'start') +
      rect(470, y + 8, 128, 22, '#3b2a2a', 6, `stroke="${line}" stroke-width="2"`) +
      rect(470, y + 8, 128, 22, '#ff7a2c', 6, `opacity="${n(0.12 + 0.88 * glow)}"`) +
      repeat(7, (k) => path(`M${480 + k * 18} ${y + 12}v14`, line, 2, 'none', 'opacity=".5"')) +
      rect(470, y + 38, 128, 9, '#27475e', 4) +
      rect(470, y + 38, 128 * Math.min(1, heat), 9, red, 4);
  return (
    scope(state, t, false, 0.4) +
    path(`M${X(0)} ${Y(0)}` + curve(fn, 2).slice(1).replace(/^[^L]*/, '') + `V${Y(0)}Z`, 'none', 0, teal, 'opacity=".1"') +
    trace(fn, ms, teal) +
    path(`M${SX} ${n(Y(level))}h400`, gold, 2.4, 'none', 'stroke-dasharray="9 6"') +
    text(SX + 392, Y(level) - 8, `RMS ${level.toFixed(2)} V`, gold, 14, 'end') +
    heater(76, `AC · ${state.peak} V ` + t('peak', 'ශීර්ෂ'), now, ac) +
    heater(146, `DC · ${level.toFixed(2)} V`, 0.5, ms / 2) +
    text(534, 224, t('Same heating', 'සමාන තාපනය'), ice, 13) +
    chip(534, 262, `${state.peak} ÷ √2 = ${level.toFixed(2)}`, gold, 14)
  );
}

/* ---------- phase ---------- */
function vector(cx, cy, len, angle, color, label) {
  const x = cx + len * Math.cos(angle),
    y = cy - len * Math.sin(angle),
    wing = (turn) => `L${n(x - 9 * Math.cos(angle + turn))} ${n(y + 9 * Math.sin(angle + turn))}`;
  return (
    path(`M${cx} ${cy}L${n(x)} ${n(y)}M${n(x)} ${n(y)}${wing(0.45)}M${n(x)} ${n(y)}${wing(-0.45)}`, color, 3.4) +
    text(cx + (len + 13) * Math.cos(angle), cy - (len + 13) * Math.sin(angle) + 5, label, color, 14)
  );
}
const symbol = {
  23: path('M486 222h14l5 -10 9 20 9 -20 9 20 9 -20 9 20 5 -10h14', ice, 3),
  24: path('M486 222h40m16 0h40M526 204v36M542 204v36', ice, 3),
  25: path('M486 222h10a9 10 0 0 1 18 0a9 10 0 0 1 18 0a9 10 0 0 1 18 0a9 10 0 0 1 18 0h14', ice, 3),
};
function phase(state, t, p) {
  const ms = p * 2,
    lead = (state.phase * Math.PI) / 180,
    turn = (tau * ms) / state.period,
    volts = (at) => sample(state, at).volts,
    amps = (at) => sample(state, at).current * 2.6,
    show = seg(p, 0.14, 0.26),
    cx = 534,
    cy = 124,
    [from, to] = [turn, turn + lead],
    arc = (r) =>
      `M${n(cx + r * Math.cos(from))} ${n(cy - r * Math.sin(from))}A${r} ${r} 0 0 ${lead > 0 ? 0 : 1} ${n(cx + r * Math.cos(to))} ${n(cy - r * Math.sin(to))}`,
    marks =
      state.a == null
        ? [0.25, 1.25].map((at) => path(`M${X(at)} ${SY}v240`, '#fff', 1.6, 'none', 'stroke-dasharray="4 6" opacity=".7"')).join('') +
          chip(X(0.75), 274, '0 ms = 0°', '#fff', 13)
        : [
            [state.a, 'A', state.id === 24 ? gold : teal],
            [state.b, 'B', state.id === 24 ? teal : gold],
          ]
            .map(
              ([at, label, color]) =>
                path(`M${X(at)} ${SY}v240`, color, 1.8, 'none', 'stroke-dasharray="4 5"') +
                text(X(at) + (label === 'A' ? -11 : 11), SY + 18, label, color, 15) +
                dot(X(at), Y(0), 6, color, `stroke="${line}" stroke-width="2"`),
            )
            .join('') +
          path(`M${X(state.a) + 3} 262H${X(state.b) - 3}`, '#fff', 2.2) +
          chip((X(state.a) + X(state.b)) / 2, 278, `${(state.b - state.a).toFixed(2)} ms = ${Math.abs(state.phase)}°`, '#fff', 13);
  return (
    scope(state, t, true, 0.4) +
    `<g opacity="${n(show)}">${marks}</g>` +
    trace(volts, ms, teal) +
    trace(amps, ms, gold, '8 6') +
    // phasors turn at the same rate as the beam
    dot(cx, cy, 62, 'none', `stroke="${ice}" stroke-opacity=".25" stroke-dasharray="3 5"`) +
    path(`M${cx - 68} ${cy}h136M${cx} ${cy - 68}v136`, ice, 1, 'none', 'opacity=".2"') +
    (lead ? path(arc(22), '#fff', 2) + text(cx + 36 * Math.cos(turn + lead / 2), cy - 36 * Math.sin(turn + lead / 2) + 4, '90°', '#fff', 11) : '') +
    vector(cx, cy, 40, turn + lead, gold, 'I') +
    vector(cx, cy, 58, turn, teal, 'V') +
    dot(cx, cy, 4, '#fff') +
    symbol[state.id] +
    chip(
      534,
      266,
      state.id === 23 ? t('In phase', 'එකම කලාවේ') : state.id === 24 ? t('I leads V', 'I, V ට ඉදිරියෙන්') : t('I lags V', 'I, V ට පසුපසින්'),
      state.id === 23 ? '#fff' : gold,
      13,
    )
  );
}

/* ---------- frequency and reactance ---------- */
const GX = (kHz) => 310 + (kHz - 0.5) * 140,
  GY = (ohm) => 318 - ohm * 1.1;
function components(state, t, p) {
  const start = state.kHz === 1 ? 0.8 : 1,
    kHz = mix(start, state.kHz, ease(seg(p, 0.1, 0.6))),
    { xl, xc } = reactance(kHz),
    doubled = state.kHz === 2 ? seg(p, 0.64, 0.74) : 0,
    span = (fn, from) => trail(Array.from({ length: 41 }, (_, j) => [GX(from + ((2.5 - from) * j) / 40), GY(fn(from + ((2.5 - from) * j) / 40))])),
    bar = (x, name, ohm, color, note) => {
      const h = Math.min(205, ohm) * 1.1;
      return (
        rect(x - 24, 318 - h, 48, h, color, 6, `stroke="${line}" stroke-width="2"`) +
        text(x, 318 - h - 10, ohm.toFixed(1) + ' Ω', color, 14) +
        text(x, 342, name, color, 16) +
        (note ? `<g opacity="${n(doubled)}">${chip(x, 318 - h - 38, note, color, 13)}</g>` : '')
      );
    };
  return (
    bench +
    rect(30, 22, 580, 370, panel, 18, `stroke="${ice}" stroke-opacity=".22"`) +
    // signal generator: the wave bunches up as the frequency rises
    rect(46, 34, 176, 40, 'url(#st-screen)', 8, `stroke="${line}" stroke-width="2"`) +
    path(trail(Array.from({ length: 81 }, (_, j) => [52 + j * 2.05, 54 - 13 * Math.sin((tau * kHz * 2.5 * j) / 80 + p * 9)])), teal, 2.2) +
    chip(300, 54, `f = ${kHz.toFixed(2)} kHz`, '#fff', 16) +
    path('M50 318H270', ice, 1.5, 'none', 'opacity=".5"') +
    bar(90, 'R', 100, '#e8f4ff') +
    bar(160, 'X<tspan font-size="11" dy="4">L</tspan>', xl, teal, '× 2') +
    bar(230, 'X<tspan font-size="11" dy="4">C</tspan>', xc, gold, '÷ 2') +
    // reactance against frequency
    [0, 100, 200].map((ohm) => path(`M${GX(0.5)} ${GY(ohm)}H${GX(2.5)}`, ice, 1, 'none', 'opacity=".2"') + text(GX(0.5) - 8, GY(ohm) + 4, ohm, ice, 12, 'end')).join('') +
    text(GX(0.5) - 8, GY(200) - 16, 'Ω', ice, 12, 'end') +
    [0.5, 1, 1.5, 2, 2.5].map((f) => path(`M${GX(f)} ${GY(0)}v5`, ice, 1.2) + text(GX(f), GY(0) + 22, f, ice, 12)).join('') +
    text(GX(2.5), GY(0) + 40, 'kHz', ice, 12, 'end') +
    path(`M${GX(0.5)} ${GY(100)}H${GX(2.5)}`, '#e8f4ff', 2.4) +
    path(span((f) => reactance(f).xl, 0.5), teal, 3) +
    path(span((f) => reactance(f).xc, 0.78), gold, 3) +
    path(`M${n(GX(kHz))} ${GY(205)}V${GY(0)}`, '#fff', 2, 'none', 'stroke-dasharray="5 5"') +
    `<g stroke="${panel}" stroke-width="6" paint-order="stroke" stroke-linejoin="round">` +
    text(GX(2.5) - 4, GY(170) - 2, 'X<tspan font-size="10" dy="3">L</tspan><tspan dy="-3"> = 2πfL</tspan>', teal, 13, 'end') +
    text(GX(2.5) - 4, GY(64) + 22, 'X<tspan font-size="10" dy="3">C</tspan><tspan dy="-3"> = 1 ÷ (2πfC)</tspan>', gold, 13, 'end') +
    '</g>' +
    [
      [100, '#e8f4ff'],
      [xl, teal],
      [xc, gold],
    ]
      .map(([ohm, color]) => (ohm <= 205 ? dot(GX(kHz), GY(ohm), 6.5, color, `stroke="${line}" stroke-width="2"`) : ''))
      .join('') +
    text(320, 376, 'R = 100 Ω  ·  L = 10 mH  ·  C = 1 µF', ice, 13)
  );
}

/* ---------- RC voltage triangle ---------- */
function triangle(state, t, p) {
  const vr = 3,
    s = 42,
    ox = 372,
    oy = 96,
    a = ease(seg(p, 0.05, 0.28)),
    b = ease(seg(p, 0.3, 0.55)),
    c = ease(seg(p, 0.58, 0.8)),
    sum = seg(p, 0.84, 0.92),
    ex = ox + vr * s,
    ey = oy + state.vc * s,
    angle = Math.round((Math.atan2(state.vc, vr) * 180) / Math.PI),
    head = (x, y, dx, dy, color) => {
      const len = Math.hypot(dx, dy) || 1,
        [ux, uy] = [dx / len, dy / len];
      return path(`M${n(x - 11 * ux - 6 * uy)} ${n(y - 11 * uy + 6 * ux)}L${n(x)} ${n(y)}L${n(x - 11 * ux + 6 * uy)} ${n(y - 11 * uy - 6 * ux)}`, color, 4);
    },
    loop = [
      [56, 250],
      [56, 96],
      [252, 96],
      [252, 290],
      [56, 290],
      [56, 250],
    ];
  return (
    bench +
    rect(30, 22, 580, 370, panel, 18, `stroke="${ice}" stroke-opacity=".22"`) +
    // series circuit with its three meter readings
    path(trail(loop), line, 9) +
    path(trail(loop), '#9cc6d6', 5) +
    beads(loop, 1 + 0.07 * Math.sin(tau * 3 * p), 6, gold, 1) +
    dot(56, 196, 24, body, `stroke="${ice}" stroke-width="3"`) +
    path('M43 196q6.5 -13 13 0t13 0', ice, 3) +
    rect(118, 80, 72, 32, '#e9c98a', 8, `stroke="${line}" stroke-width="2.5"`) +
    text(154, 102, 'R', line, 16, 'middle', 800) +
    rect(232, 180, 40, 26, panel, 0) +
    path('M230 182h44M230 204h44', ice, 5) +
    text(288, 199, 'C', ice, 16) +
    `<g opacity="${n(0.3 + 0.7 * a)}">${chip(154, 58, `VR ${vr.toFixed(1)} V`, teal, 14)}</g>` +
    `<g opacity="${n(0.3 + 0.7 * b)}">${chip(186, 232, `VC ${state.vc.toFixed(1)} V`, gold, 14)}</g>` +
    `<g opacity="${n(0.3 + 0.7 * c)}">${chip(140, 160, `VS ${c > 0.95 ? state.source.toFixed(1) : '?'} V`, '#fff', 14)}</g>` +
    `<g opacity="${n(sum)}">${chip(154, 346, `${vr} V + ${state.vc} V ≠ ${vr + state.vc} V`, red, 15)}</g>` +
    // the same three voltages added as arrows
    repeat(6, (k) => path(`M${ox - s + k * s} ${oy - 24}v${5 * s}M${ox - s} ${oy + k * s - 24 + (24 % s)}h${5 * s}`, ice, 0.7, 'none', 'opacity=".12"')) +
    path(`M${ox} ${oy}H${n(ox + vr * s * a)}`, teal, 5) +
    (a > 0.2 ? head(ox + vr * s * a, oy, 1, 0, teal) : '') +
    text(ox + (vr * s) / 2, oy - 14, `${vr.toFixed(1)} V`, teal, 15) +
    (b > 0
      ? path(`M${ex} ${oy}V${n(oy + state.vc * s * b)}`, gold, 5) +
        (b > 0.15 ? head(ex, oy + state.vc * s * b, 0, 1, gold) : '') +
        path(`M${ex - 14} ${oy}v14h14`, ice, 1.5, 'none', 'opacity=".7"') +
        text(ex + 14, oy + (state.vc * s) / 2 + 5, `${state.vc.toFixed(1)} V`, gold, 15, 'start')
      : '') +
    (c > 0
      ? path(`M${ox} ${oy}L${n(mix(ox, ex, c))} ${n(mix(oy, ey, c))}`, '#fff', 4.5, 'none', 'stroke-dasharray="9 6"') +
        (c > 0.15 ? head(mix(ox, ex, c), mix(oy, ey, c), ex - ox, ey - oy, '#fff') : '') +
        `<g opacity="${n(seg(c, 0.8, 1))}">${text(ox + (vr * s) / 2 - 16, oy + (state.vc * s) / 2 + 24, `${state.source.toFixed(1)} V`, '#fff', 16, 'end')}${path(`M${ox + 30} ${oy}A30 30 0 0 1 ${n(ox + 30 * Math.cos(Math.atan2(state.vc, vr)))} ${n(oy + 30 * Math.sin(Math.atan2(state.vc, vr)))}`, ice, 1.8)}${text(ox + 44, oy + 30, angle + '°', ice, 12)}</g>`
      : '') +
    dot(ox, oy, 5, '#fff') +
    `<g opacity="${n(sum)}">${chip(460, 346, `√(${vr}² + ${state.vc}²) = ${state.source.toFixed(1)} V`, '#fff', 15)}</g>` +
    text(320, 380, describe(state, t), ice, 12)
  );
}

export function acScene(view, t, p = 0.68) {
  const { state } = view,
    u = Math.min(1, Math.max(0, p));
  const art =
    state.id === 26
      ? components(state, t, u)
      : state.id === 27
        ? triangle(state, t, u)
        : state.id >= 23
          ? phase(state, t, u)
          : state.id === 22
            ? rms(state, t, u)
            : state.cursor != null
              ? period(state, t, u)
              : height(state, t, u);
  return defs + art;
}
