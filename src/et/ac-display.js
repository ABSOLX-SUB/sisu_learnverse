const mint = '#59edca',
  gold = '#ffcb60',
  white = '#f2f9ff',
  blue = '#a4c6ef';
const tau = 2 * Math.PI;
const round = (n) => Number(n.toFixed(2));
export const rmsValue = (vpp) => vpp / (2 * Math.SQRT2);
export function reactance(kHz) {
  const omega = tau * 1000 * kHz;
  return { xl: omega * 0.01, xc: 1 / (omega * 1e-6) };
}
// One time base for the 3D screen, measurement display and lessons.
// Positive phase means current leads voltage. Trace heights use separate scales.
export function experiment(id, step, v) {
  if (id === 26) {
    const kHz = step === 3 ? v : step > 3 ? 2 : 1;
    return { id, step, kHz, ...reactance(kHz) };
  }
  if (id === 27) {
    const vc = step === 1 ? v : step === 0 ? 2 : 4;
    return { id, step, vc, source: Math.hypot(3, vc), arrow: step === 3 ? v : null };
  }
  const hz = id === 23 ? (step === 3 ? v : step < 3 ? 500 : 1000) : id === 24 && step >= 3 ? 2000 : 1000;
  const peak = id === 22 && step >= 2 ? (step === 2 ? v / 2 : 6) : 4;
  const phase = id === 24 ? 90 : id === 25 ? (step < 3 ? -90 : -72) : id === 23 && step === 2 ? 180 : 0;
  const period = 1000 / hz;
  const state = { id, step, peak, hz, phase, period, dual: id >= 23 };
  if (id === 21) {
    if (step === 0) state.guides = v / 2;
    if (step === 2) state.cursor = v;
    if (step === 3) state.trialHz = v;
  }
  if (id === 23 && step === 1) state.cursor = v;
  if (id === 24 || id === 25) {
    const d = (period * Math.abs(phase)) / 360;
    state.a = phase > 0 ? 1 - d : 1;
    state.b = state.a + d;
    if (step === 1) state.cursor = state.a + v;
    if (step === 2) state.trialPhase = Math.sign(phase) * v;
  }
  return state;
}
export function sample(state, ms) {
  const a = (tau * ms) / state.period;
  return { volts: state.peak * Math.sin(a), current: Math.sin(a + (state.phase * Math.PI) / 180) };
}
// Convert a pointer in the SVG viewBox back into a reading on the slider scale.
export function pick(state, x, y) {
  if (state.guides != null) return (2 * Math.abs(132 - y)) / 13;
  if (state.cursor != null) return (x - 64) / 256 - (state.a ?? 0);
  if (state.id === 22 && state.step === 2) return (2 * Math.abs(132 - y)) / 13;
  if (state.id === 27 && state.step === 1) return (y - 42) / 30;
  if (state.arrow != null) return ((x - 66) * 3 + (y - 42) * state.vc) / (30 * state.source);
  return null;
}
const text = (x, y, s, c = white, anchor = 'start', size = 20) =>
  `<text x="${x}" y="${y}" fill="${c}" text-anchor="${anchor}" font-size="${size}" font-weight="600">${s}</text>`;
const path = (d, c, w = 2, dash = '') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${dash || 'none'}"/>`;
const dot = (x, y, c) =>
  `<circle cx="${x}" cy="${y}" r="6" fill="${c}" stroke="#10263b" stroke-width="2"/>`;
function wave(state) {
  const { id, step, peak, dual, a, b, cursor, guides, trialHz, trialPhase } = state;
  const x = (ms) => 64 + ms * 256;
  const y = (v) => 132 - v * 13;
  let svg = text(24, 26, '━  V', mint) + text(616, 26, '0.25 ms/div', blue, 'end');
  if (dual) svg += text(118, 26, '┄  I', gold);
  if (id === 22 && step >= 2)
    svg += text(302, 26, 'RMS   ' + rmsValue(peak * 2).toFixed(2) + ' V', gold, 'middle');
  if (id === 21 && step === 3) svg += text(292, 26, '┄   ' + trialHz + ' Hz', white, 'middle');
  if (trialPhase != null) svg += text(318, 26, '┄   ' + Math.abs(trialPhase) + '°', white, 'middle');
  for (let n = 0; n <= 8; n++) {
    const xx = 64 + n * 64;
    svg += path(`M${xx} 54V210`, '#35526b', 1);
    if (n % 2 === 0) svg += text(xx, 240, n / 4 + (n === 8 ? ' ms' : ''), blue, 'middle');
  }
  for (let n = -6; n <= 6; n += 2) {
    svg += path(`M64 ${y(n)}H576`, n ? '#35526b' : '#7795ab', n ? 1 : 1.7);
    if (n % 4 === 0) svg += text(46, y(n) + 6, n, blue, 'end');
  }
  const trace = (fn, c, dash = '', w = 3.7) =>
    path(
      Array.from({ length: 161 }, (_, j) => {
        const ms = j / 80;
        return (j ? 'L' : 'M') + round(x(ms)) + ' ' + round(y(fn(ms)));
      }).join(''),
      c,
      w,
      dash,
    );
  svg += trace((ms) => sample(state, ms).volts, mint);
  if (dual) svg += trace((ms) => sample(state, ms).current * 2.6, gold, '8 6');
  if (trialHz != null)
    svg += trace((ms) => peak * Math.sin((tau * ms * trialHz) / 1000), white, '3 7', 2.6);
  if (trialPhase != null)
    svg += trace((ms) => sample({ ...state, phase: trialPhase }, ms).current * 2.6, white, '3 5', 2.4);
  if (guides != null) for (const v of [-guides, guides]) svg += path(`M64 ${y(v)}H576`, gold, 2, '6 5');
  if (a != null)
    for (const [ms, label, c] of [
      [a, 'A', id === 24 ? gold : mint],
      [b, 'B', id === 24 ? mint : gold],
    ]) {
      svg +=
        path(`M${x(ms)} 54V209`, c, 1.6, '4 5') +
        text(x(ms), 48, label, c, 'middle') +
        dot(x(ms), 132, c);
    }
  if (cursor != null) svg += path(`M${x(cursor)} 54V210`, white, 2.5) + dot(x(cursor), 132, white);
  return svg;
}
function meter({ step, kHz, xl, xc }) {
  let svg = text(32, 36, 'LCR', mint) + text(602, 36, kHz + ' kHz', white, 'end');
  for (const [i, label, amount, c] of [
    [0, 'R   100 Ω', 100, white],
    [1, 'L   10 mH', xl, mint],
    [2, 'C   1 µF', xc, gold],
  ]) {
    const row = 84 + i * 62;
    const visible = i === 0 || step > i;
    svg += text(32, row + 6, label, c) + path(`M192 ${row}h266`, '#2e465b', 14);
    if (visible) svg += path(`M192 ${row}h${round(amount * 0.81)}`, c, 14);
    svg += text(
      602,
      row + 6,
      visible ? amount.toFixed(1) + ' Ω' : i === 1 ? '2πfL' : '1 ÷ (2πfC)',
      c,
      'end',
    );
  }
  return svg;
}
function triangle({ vc, source, step, arrow }) {
  const base = 66,
    scale = 30,
    end = base + 3 * scale,
    h = vc * scale;
  const ratio = arrow == null ? 1 : arrow / source;
  const tip = base + 3 * scale * ratio,
    bottom = 42 + h * ratio;
  let svg = '';
  for (let i = 0; i <= 6; i++)
    svg += path(`M${base + scale * i} 42V222M66 ${42 + i * scale}H246`, '#36526b', 1);
  svg += path(`M${base} 42H${end}`, mint, 5) + path(`M${end} 42v${h}`, gold, 5);
  if (vc) svg += path(`M143 42v13h13`, white, 1.5);
  svg +=
    path(`M${base} 42L${tip} ${bottom}`, white, 3.5, '5 5') +
    dot(tip, bottom, white) +
    dot(end, 42 + h, gold);
  return (
    svg +
    text(300, 46, '1 kHz    ·    RMS', blue) +
    text(300, 96, 'VR       3.0 V', mint) +
    text(300, 142, 'VC       ' + vc.toFixed(1) + ' V', gold) +
    text(
      300,
      189,
      'VS       ' +
        (step >= 4 ? source.toFixed(1) + ' V' : arrow != null ? arrow.toFixed(1) + ' V' : '?'),
      white,
    )
  );
}
export function screen(state) {
  return state.id === 26 ? meter(state) : state.id === 27 ? triangle(state) : wave(state);
}
export function describe(state, t) {
  if (state.id === 26) return 'LCR  ·  ' + state.kHz + ' kHz';
  if (state.id === 27) return 'RC  ·  1 kHz  ·  RMS';
  if (state.id === 21) return t('Sine wave', 'සයින් තරංගය') + '  ·  2 V/div';
  if (state.id === 22) return 'Vpp  ·  ' + 2 * state.peak + ' V';
  const component = state.id === 23 ? 'R' : state.id === 24 ? 'C' : state.step >= 3 ? 'RL' : 'L';
  return component + '  ·  ' + state.hz + ' Hz  ·  T = ' + state.period + ' ms';
}
