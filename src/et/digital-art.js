// Digital electronics theory scenes, drawn as pure functions of the scrub position p (0 to 1).
// Logic levels and timings come from the same model as the workshop jobs.
import { timer, counter } from './digital-state.js';
import { ice, teal, gold, panel, seg, n, repeat, trail, path, text, chip, beads, defs } from './structure-art.js';

const line = '#0b2236',
  steel = '#b9cdd9',
  slate = '#27475e',
  dim = '#587c90',
  coral = '#ff7a6b';
const rect = (x, y, w, h, fill, r = 4, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(Math.max(0, w))}" height="${n(Math.max(0, h))}" rx="${r}" fill="${fill}" ${extra}/>`;
const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(Math.max(0, r))}" fill="${fill}" ${extra}/>`;
const show = (u, html) => (u > 0 ? `<g opacity="${n(Math.min(1, u))}">${html}</g>` : '');
const board =
  '<rect width="640" height="414" fill="#0f2739"/>' +
  repeat(20, (k) => `<path d="M${k * 32} 0V414" stroke="${ice}" stroke-width=".6" opacity=".06"/>`) +
  repeat(13, (k) => `<path d="M0 ${k * 32}H640" stroke="${ice}" stroke-width=".6" opacity=".06"/>`);
const screen = (x, y, w, h) => rect(x, y, w, h, 'url(#st-screen)', 10, `stroke="${line}" stroke-width="2.5"`);
// A wire that glows and carries pulses while its level is 1.
const signal = (list, on, p, color = teal) =>
  path(trail(list), line, 9) + path(trail(list), on ? color : dim, 4) + (on ? beads(list, p * 4, list.length > 3 ? 3 : 2, '#fff', 1) : '');
const shapes = {
  OR: 'M-36 -32Q-14 0 -36 32Q16 32 42 0Q16 -32 -36 -32Z',
  XOR: 'M-36 -32Q-14 0 -36 32Q16 32 42 0Q16 -32 -36 -32Z',
  AND: 'M-36 -32H6A32 32 0 0 1 6 32H-36Z',
};
const gate = (x, y, kind, on) =>
  `<g transform="translate(${x} ${y})">` +
  path(shapes[kind], on ? teal : steel, 3.5, '#16303f', 'stroke-linejoin="round"') +
  (kind === 'XOR' ? path('M-46 -32Q-24 0 -46 32', on ? teal : steel, 3.5) : '') +
  text(kind === 'AND' ? -2 : 2, 5, kind, on ? teal : ice, 14) +
  '</g>';
const input = (x, y, name, on, color = teal) =>
  rect(x - 62, y - 17, 62, 34, on ? color : '#16303f', 17, `stroke="${on ? '#fff' : steel}" stroke-width="2.5"`) +
  dot(on ? x - 17 : x - 45, y, 11, on ? '#fff' : steel) +
  text(on ? x - 42 : x - 22, y + 5, on ? 1 : 0, on ? line : ice, 15, 'middle', 800) +
  text(x - 80, y + 7, name, on ? color : ice, 20);
const lamp = (x, y, on, name) =>
  dot(x, y, 50, gold, `opacity="${on ? 0.28 : 0}"`) +
  dot(x, y, 28, on ? gold : '#16303f', `stroke="${on ? '#fff3c4' : steel}" stroke-width="3.5"`) +
  path(`M${x - 12} ${y - 12}l24 24m0 -24l-24 24`, on ? line : steel, 3) +
  text(x, y - 44, `${name} = ${+on}`, on ? gold : ice, 17);

/* ---------- An alarm or a lamp? ---------- */
function logic(i, t, p) {
  // Each gate answers 0.15 of the slider after its inputs change.
  const kind = i ? 'XOR' : 'OR',
    f = (u, v) => (i ? u ^ v : u | v),
    A = (q) => +(i > 0 || q > 0.1),
    B = (q) => +(i > 0 || q > 0.22),
    C = (q) => +(i === 2 && q > 0.35),
    X = (q) => f(A(q - 0.15), B(q - 0.15)),
    Y = (q) => f(X(q - 0.15), C(q - 0.15)),
    [a, b, c, x, y] = [A, B, C, X, Y].map((level) => level(p));
  return (
    board +
    signal([[110, 100], [160, 100], [160, 124], [198, 124]], a, p) +
    signal([[110, 180], [160, 180], [160, 156], [198, 156]], b, p) +
    signal([[110, 300], [330, 300], [330, 246], [368, 246]], c, p) +
    signal([[272, 140], [330, 140], [330, 214], [368, 214]], x, p) +
    signal([[442, 230], [512, 230]], y, p, gold) +
    input(110, 100, 'A', a) +
    input(110, 180, 'B', b) +
    input(110, 300, 'C', c) +
    gate(230, 140, kind, x) +
    gate(400, 230, kind, y) +
    chip(302, 114, `X = ${x}`, x ? teal : ice, 15) +
    lamp(542, 230, y, 'Y') +
    rect(150, 340, 340, 54, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    text(320, 362, `${A(p - 0.15)} ${kind} ${B(p - 0.15)} = ${x}`, x ? teal : ice, 15) +
    text(320, 384, `${X(p - 0.15)} ${kind} ${C(p - 0.15)} = ${y}`, y ? gold : ice, 15) +
    text(542, 300, i ? t('Lamp', 'පහන') : t('Alarm', 'අනතුරු සංඥාව'), ice, 13) +
    text(320, 40, `ABC = ${a}${b}${c}`, '#fff', 18)
  );
}

/* ---------- How a circuit remembers ---------- */
function latch(i, t, p) {
  // Q next = (S OR Q) AND E. The top wire carries Q back to the OR gate.
  const s = +(i === 1 ? p > 0.15 : i === 2 ? p < 0.3 : 0),
    e = +(i === 3 ? p < 0.2 : 1),
    q = +(i === 1 ? p > 0.45 : i === 2 ? 1 : i === 3 ? p < 0.35 : 0),
    back = +(i === 1 ? p > 0.6 : i === 2 ? 1 : i === 3 ? p < 0.5 : 0),
    or = +(i === 1 ? p > 0.3 : i === 2 ? 1 : i === 3 ? p < 0.65 : 0),
    note = [
      t('Waiting for a start signal', 'ආරම්භක සංඥාවක් තෙක් රැඳී සිටී'),
      back ? t('Q now feeds itself', 'Q දැන් තමාටම සපයයි') : t('S sets the output', 'S මගින් ප්‍රතිදානය සක්‍රිය වේ'),
      s ? t('S is still pressed', 'S තවමත් ඔබා ඇත') : t('S is released, yet Q stays at 1', 'S අතහැරියත් Q තවමත් 1 යි'),
      e ? t('Q is holding itself on', 'Q තමාම රඳවා ගනී') : or ? t('E = 0 forces Q to 0', 'E = 0 නිසා Q ද 0 වේ') : t('The memory is cleared', 'මතකය මැකී ඇත'),
    ][i];
  return (
    board +
    signal([[480, 220], [480, 70], [160, 70], [160, 134], [188, 134]], back, p, gold) +
    signal([[110, 166], [188, 166]], s, p) +
    signal([[110, 300], [330, 300], [330, 236], [364, 236]], e, p) +
    signal([[262, 150], [330, 150], [330, 204], [364, 204]], or, p) +
    signal([[438, 220], [512, 220]], q, p, gold) +
    dot(480, 220, 5, q ? gold : dim) +
    input(110, 166, 'S', s) +
    input(110, 300, 'E', e, e ? teal : coral) +
    gate(220, 150, 'OR', or) +
    gate(396, 220, 'AND', q) +
    lamp(542, 220, q, 'Q') +
    chip(320, 52, t('Feedback', 'ප්‍රතිපෝෂණය') + ` = ${back}`, back ? gold : ice, 14) +
    (i === 0 ? dot(79, 166, 22 + 10 * ((p * 4) % 1), 'none', `stroke="${teal}" stroke-width="2" opacity="${n(0.7 * (1 - ((p * 4) % 1)))}"`) : '') +
    rect(150, 340, 340, 54, panel, 14, `stroke="${ice}" stroke-opacity=".25"`) +
    text(320, 362, `S = ${s} · E = ${e} · Q = ${q}`, '#fff', 15) +
    text(320, 384, note, q ? gold : ice, 13)
  );
}

/* ---------- Reading a timer trace ---------- */
function astable(cap, t, p) {
  // Capacitor voltage as a fraction of the supply; times in milliseconds.
  const { high, period } = timer(cap),
    tauUp = 20 * cap,
    tauDown = 10 * cap,
    span = 650,
    out = (ms) => +(ms % period < high),
    volts = (ms) => {
      const at = ms % period;
      return at < high ? 1 - (2 / 3) * Math.exp(-at / tauUp) : (2 / 3) * Math.exp(-(at - high) / tauDown);
    },
    now = span * p,
    X = (ms) => 60 + (ms / span) * 528,
    steps = Array.from({ length: 265 }, (_, k) => (k * span) / 264),
    square = (end) => steps.filter((ms) => ms <= end).map((ms) => [X(ms), 150 - 76 * out(ms)]),
    curve = (end) => steps.filter((ms) => ms <= end).map((ms) => [X(ms), 330 - 120 * volts(ms)]),
    cycles = Math.floor(now / period);
  return (
    board +
    screen(44, 44, 560, 124) +
    screen(44, 196, 560, 150) +
    text(56, 64, t('Output', 'ප්‍රතිදානය'), gold, 13, 'start') +
    text(56, 216, t('Capacitor', 'ධාරිත්‍රකය') + ` · ${cap} µF`, teal, 13, 'start') +
    [1 / 3, 2 / 3].map((v) => path(`M60 ${330 - 120 * v}h528`, ice, 1.2, 'none', 'stroke-dasharray="5 6" opacity=".4"')).join('') +
    text(596, 294, '⅓', ice, 12, 'end') +
    text(596, 254, '⅔', ice, 12, 'end') +
    path(trail(square(span)), gold, 2, 'none', 'opacity=".25" stroke-linejoin="round"') +
    path(trail(curve(span)), teal, 2, 'none', 'opacity=".25"') +
    (now > 6 ? path(trail(square(now)), gold, 3.6, 'none', 'stroke-linejoin="round"') + path(trail(curve(now)), teal, 3.6) : '') +
    path(`M${n(X(now))} 52V338`, '#fff', 1.2, 'none', 'opacity=".5" stroke-dasharray="4 6"') +
    dot(X(now), 330 - 120 * volts(now), 6, teal, 'stroke="#fff" stroke-width="2"') +
    // one period, from one rising edge to the next
    show(seg(now, period, period + 30), path(`M${X(0)} 160v12M${n(X(period))} 160v12M${X(0)} 166H${n(X(period))}`, '#fff', 2) + chip((X(0) + X(period)) / 2, 182, `${Math.round(period)} ms`, '#fff', 14)) +
    chip(150, 380, out(now) ? t('Charging: output high', 'ආරෝපණය: ප්‍රතිදානය ඉහළයි') : t('Discharging: output low', 'විසර්ජනය: ප්‍රතිදානය පහළයි'), out(now) ? gold : teal, 13) +
    chip(470, 380, `${t('Full cycles', 'සම්පූර්ණ චක්‍ර')}: ${cycles}   ·   650 ms`, ice, 13)
  );
}
function oneShot(t, p) {
  // R = 100 kΩ, C = 10 µF. The pulse lasts 1.1 × R × C.
  const width = timer(10).width,
    start = 300,
    span = 2000,
    now = span * p,
    X = (ms) => 60 + (ms / span) * 528,
    out = (ms) => +(ms >= start && ms < start + width),
    volts = (ms) => (out(ms) ? 1 - Math.exp(-(ms - start) / 1000) : 0),
    steps = Array.from({ length: 265 }, (_, k) => (k * span) / 264),
    upTo = (end, fn, base, height) => steps.filter((ms) => ms <= end).map((ms) => [X(ms), base - height * fn(ms)]);
  return (
    board +
    screen(44, 44, 560, 124) +
    screen(44, 196, 560, 150) +
    text(56, 64, t('Output', 'ප්‍රතිදානය'), gold, 13, 'start') +
    text(56, 216, t('Capacitor', 'ධාරිත්‍රකය') + ' · 10 µF', teal, 13, 'start') +
    path(`M60 ${330 - 120 * (2 / 3)}h528`, ice, 1.2, 'none', 'stroke-dasharray="5 6" opacity=".4"') +
    text(596, 244, '⅔', ice, 12, 'end') +
    path(trail(upTo(span, out, 150, 76)), gold, 2, 'none', 'opacity=".25" stroke-linejoin="round"') +
    path(trail(upTo(span, volts, 330, 120)), teal, 2, 'none', 'opacity=".25"') +
    (now > 16 ? path(trail(upTo(now, out, 150, 76)), gold, 3.6, 'none', 'stroke-linejoin="round"') + path(trail(upTo(now, volts, 330, 120)), teal, 3.6) : '') +
    path(`M${n(X(start))} 176v-18m-6 8l6 -8 6 8`, coral, 3) +
    text(X(start), 190, t('Trigger', 'ප්‍රේරණය'), coral, 12) +
    path(`M${n(X(now))} 52V338`, '#fff', 1.2, 'none', 'opacity=".5" stroke-dasharray="4 6"') +
    dot(X(now), 330 - 120 * volts(now), 6, teal, 'stroke="#fff" stroke-width="2"') +
    show(
      seg(now, start + width, start + width + 80),
      path(`M${n(X(start))} 62H${n(X(start + width))}`, '#fff', 2) + chip(X(start + width / 2), 96, `${(width / 1000).toFixed(1)} s`, '#fff', 15),
    ) +
    chip(190, 380, '1.1 × 100 kΩ × 10 µF = 1.1 s', '#fff', 14) +
    chip(476, 380, now < start ? t('Waiting', 'රැඳී සිටී') : out(now) ? t('Timing', 'කාලය මනියි') : t('Low until the next trigger', 'ඊළඟ ප්‍රේරණය තෙක් පහළයි'), out(now) ? gold : ice, 13)
  );
}

/* ---------- Count pulses and divide time ---------- */
const leds = (x, y, value, color) =>
  [8, 4, 2, 1]
    .map((weight, k) => {
      const lit = (value & weight) > 0;
      return (
        dot(x + k * 52, y, 26, color, `opacity="${lit ? 0.25 : 0}"`) +
        dot(x + k * 52, y, 17, lit ? color : '#16303f', `stroke="${lit ? '#fff' : steel}" stroke-width="2.5"`) +
        text(x + k * 52, y + 5, +lit, lit ? line : ice, 14, 'middle', 800) +
        text(x + k * 52, y + 42, weight, ice, 12)
      );
    })
    .join('');
function count(from, to, t, p) {
  const at = from + (to - from) * seg(p, 0.04, 0.96),
    edges = Math.min(to, Math.floor(at + 0.001)),
    { binary, decimal } = counter(edges),
    X = (k) => 60 + ((k - from) / (to - from + 0.6)) * 520,
    clock = [[X(from), 110]].concat(...Array.from({ length: to - from }, (_, k) => [[X(from + k + 1), 110], [X(from + k + 1), 70], [X(from + k + 1.5), 70], [X(from + k + 1.5), 110]]), [[X(to + 0.6), 110]]),
    card = (x, title, value, base, color) =>
      rect(x, 150, 270, 226, panel, 16, `stroke="${ice}" stroke-opacity=".25"`) +
      text(x + 135, 180, title, ice, 14) +
      leds(x + 57, 232, value, color) +
      text(x + 135, 330, value, color, 44, 'middle', 800) +
      text(x + 135, 358, `0 – ${base - 1}`, ice, 12);
  return (
    board +
    screen(44, 36, 552, 92) +
    path(trail(clock), ice, 2, 'none', 'opacity=".3" stroke-linejoin="round"') +
    Array.from({ length: to - from }, (_, k) => {
      const edge = from + k + 1,
        seen = edge <= edges;
      return path(`M${n(X(edge))} 110V70H${n(X(edge + 0.5))}V110`, seen ? gold : 'none', 3.4, 'none', 'stroke-linejoin="round"') + text(X(edge) + 2, 62, edge, seen ? gold : dim, 11);
    }).join('') +
    path(`M${n(X(Math.min(at, to + 0.5)))} 44V120`, '#fff', 1.2, 'none', 'opacity=".5" stroke-dasharray="4 6"') +
    card(40, t('Binary counter', 'ද්විමය ගණකය'), binary, 16, teal) +
    card(330, t('Decimal counter', 'දශම ගණකය'), decimal, 10, gold) +
    (edges >= 10 && to > 10 ? chip(465, 396, t('Back to 0 at edge 10', '10 වන දාරයේදී 0 වෙත'), gold, 12) : '') +
    (edges >= 16 ? chip(175, 396, t('Back to 0 at edge 16', '16 වන දාරයේදී 0 වෙත'), teal, 12) : '')
  );
}
function divider(t, p) {
  // 50 clock cycles in one second: ÷10 gives 5 events, then ÷5 gives 1.
  const cycles = Math.min(50, Math.floor(50 * seg(p, 0.04, 0.96) + 0.001)),
    X = (k) => 150 + (k / 50) * 450,
    row = (y, every, color) =>
      path(`M150 ${y}H600`, ice, 1.2, 'none', 'opacity=".3"') +
      Array.from({ length: 50 / every }, (_, k) => {
        const end = (k + 1) * every,
          done = end <= cycles;
        return path(`M${n(X(end) - (every > 1 ? 12 : 3))} ${y}V${y - 34}H${n(X(end))}V${y}`, done ? color : dim, done ? 3 : 1.4, 'none', 'stroke-linejoin="round"');
      }).join(''),
    box = (x, label, value) => rect(x, 36, 96, 56, '#16303f', 12, `stroke="${ice}" stroke-opacity=".5" stroke-width="2"`) + text(x + 48, 60, label, '#fff', 17) + text(x + 48, 82, value, ice, 12);
  return (
    board +
    box(196, '÷ 10', `${cycles % 10} / 10`) +
    box(400, '÷ 5', `${Math.floor(cycles / 10) % 5} / 5`) +
    path('M130 64h60m-8 -6l8 6 -8 6M298 64h96m-8 -6l8 6 -8 6M502 64h60m-8 -6l8 6 -8 6', ice, 2.5) +
    chip(92, 64, '50 Hz', ice, 14) +
    chip(346, 44, '5 Hz', teal, 13) +
    chip(596, 64, '1 Hz', gold, 14) +
    screen(40, 116, 572, 236) +
    text(54, 176, '50 Hz', ice, 13, 'start') +
    text(54, 250, '5 Hz', teal, 13, 'start') +
    text(54, 324, '1 Hz', gold, 13, 'start') +
    row(186, 1, ice) +
    row(260, 10, teal) +
    row(334, 50, gold) +
    path(`M${n(X(cycles))} 124V344`, '#fff', 1.2, 'none', 'opacity=".5" stroke-dasharray="4 6"') +
    chip(200, 384, `${t('Clock cycles', 'ඔරලෝසු චක්‍ර')}: ${cycles}`, '#fff', 14) +
    chip(450, 384, '10 × 5 = 50', gold, 15)
  );
}
function seconds(t, p) {
  // Six rising edges at 1 Hz enclose five intervals.
  const now = 5.6 * seg(p, 0.04, 0.96),
    X = (s) => 70 + (s / 5.6) * 500,
    closed = Math.min(5, Math.floor(now + 0.001)),
    hand = (Math.min(now, 5) / 5) * 300;
  return (
    board +
    screen(40, 60, 560, 150) +
    repeat(6, (k) => {
      const seen = k <= now;
      return (
        path(`M${n(X(k))} 180V110H${n(X(k + 0.3))}V180` + (k < 5 ? `H${n(X(k + 1))}` : ''), seen ? gold : dim, seen ? 3.4 : 1.6, 'none', 'stroke-linejoin="round"') +
        dot(X(k), 92, 12, seen ? gold : '#16303f', `stroke="${seen ? '#fff' : dim}" stroke-width="2"`) +
        text(X(k), 97, k + 1, seen ? line : dim, 13, 'middle', 800)
      );
    }) +
    repeat(5, (k) =>
      k < closed
        ? path(`M${n(X(k) + 4)} 232H${n(X(k + 1) - 4)}M${n(X(k) + 4)} 226v12M${n(X(k + 1) - 4)} 226v12`, teal, 2.5) + text((X(k) + X(k + 1)) / 2, 256, '1 s', teal, 13)
        : '',
    ) +
    path(`M${n(X(now))} 68V204`, '#fff', 1.2, 'none', 'opacity=".5" stroke-dasharray="4 6"') +
    // stopwatch
    dot(130, 334, 44, '#16303f', `stroke="${steel}" stroke-width="4"`) +
    path('M130 284v-8M118 276h24', steel, 4) +
    `<path d="M130 334V300" stroke="${coral}" stroke-width="4" stroke-linecap="round" transform="rotate(${n(hand)} 130 334)"/>` +
    dot(130, 334, 5, coral) +
    text(250, 344, Math.min(now, 5).toFixed(1) + ' s', '#fff', 30, 'middle', 800) +
    chip(470, 318, `${t('Edges', 'දාර')}: ${Math.min(6, closed + 1)}`, gold, 14) +
    chip(470, 356, `${t('Intervals', 'පරතර')}: ${closed}`, teal, 14)
  );
}

const scenes = {
  logicGates: [logic, logic, logic],
  memory: [latch, latch, latch, latch],
  timer: [(i, t, p) => astable(10, t, p), (i, t, p) => astable(20, t, p), (i, t, p) => oneShot(t, p)],
  counting: [(i, t, p) => count(0, 9, t, p), (i, t, p) => count(6, 16, t, p), (i, t, p) => divider(t, p), (i, t, p) => seconds(t, p)],
};
export const digital = (kind, i, t, p = 0.68) => defs + scenes[kind][i](i, t, Math.min(1, Math.max(0, p)));
