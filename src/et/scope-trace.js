import { signal } from './scope-state.js';

// One 100 px division in both views. Cursor coordinates refer to the same graticule.
const left = 100,
  top = 140,
  zero = 440,
  div = 100;
const yellow = '#ffdb54',
  aqua = '#60f9dc',
  pink = '#ff91c3';
export function cursorAt(s, u, v, held) {
  const x = u * 1200,
    y = v * 900;
  if (s.stage === 'span') {
    const volts = ((zero - y) * s.volts) / div;
    const key = held || (volts >= 0 ? 'high' : 'low');
    return [
      key,
      Math.round(Math.max(key === 'high' ? 0 : -6, Math.min(key === 'high' ? 6 : 0, volts))) || 0,
    ];
  }
  if (s.stage === 'period')
    return ['cursor', Math.max(0, Math.min(10, Math.round((x - left) / div))) * s.time];
}
export function drawTrace(c, s, phase = 0) {
  c.fillStyle = '#08151b';
  c.fillRect(0, 0, 1200, 900);
  function text(str, x, y, size = 32, col = '#b1cbd3', align = 'left') {
    c.fillStyle = col;
    c.font = 'bold ' + size + 'px monospace';
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillText(str, x, y);
  }
  function line(x, y, X, Y, color, width = 2) {
    c.strokeStyle = color;
    c.lineWidth = width;
    c.beginPath();
    c.moveTo(x, y);
    c.lineTo(X, Y);
    c.stroke();
  }
  function tag(x, y, label, col) {
    c.fillStyle = col;
    c.beginPath();
    c.roundRect(x, y, 128, 56, 9);
    c.fill();
    text(label, x + 64, y + 29, 32, '#06161b', 'center');
  }
  tag(36, 35, 'CH 1', yellow);
  text(s.volts + ' V/div', 189, 65, 36, yellow);
  text(s.time + ' ms/div', 578, 65, 36, '#eaf4f4', 'center');
  text(s.trigger ? '↑ TRIG' : 'AUTO', 1135, 65, 37, s.trigger ? aqua : '#ffa579', 'right');
  const bg = c.createLinearGradient(0, 140, 0, 740);
  bg.addColorStop(0, '#102630');
  bg.addColorStop(1, '#0a1b22');
  c.fillStyle = bg;
  c.fillRect(left, top, 1000, 600);
  for (let i = 0; i <= 10; i++) {
    const x = left + i * div;
    line(x, top, x, 740, i % 5 ? '#3a5059' : '#607680', 2);
    if (i % 2 === 0) text(Number((s.time * i).toFixed(2)), x, 777, 28, '#bfcede', 'center');
  }
  for (let j = -3; j <= 3; j++) {
    const y = zero - j * div;
    line(left, y, 1100, y, j ? '#40545c' : '#829a9e', j ? 2 : 3);
    text(j * s.volts, 80, y, 29, '#b0c5c7', 'right');
  }
  for (let i = 0; i <= 50; i++) line(left + i * 20, 433, left + i * 20, 447, '#7b959d');
  for (let i = 0; i <= 30; i++) line(594, top + i * 20, 606, top + i * 20, '#7b959d');
  text('ms', 1177, 777, 26, '#ade1e2', 'right');
  text('V', 26, zero, 29, '#b0c5c7', 'center');
  const yV = (v) => zero - (div * v) / s.volts;
  const xT = (ms) => left + (ms * div) / s.time;
  c.save();
  c.beginPath();
  c.rect(98, 138, 1004, 604);
  c.clip();
  function wave(ref) {
    c.strokeStyle = ref ? pink : yellow;
    c.shadowColor = c.strokeStyle;
    c.shadowBlur = ref ? 5 : 12;
    c.lineWidth = ref ? 5 : 6;
    c.setLineDash(ref ? [17, 14] : []);
    c.beginPath();
    for (let px = 0; px <= 1000; px++)
      c.lineTo(left + px, yV(signal(s, (px * s.time) / div, phase, ref)));
    c.stroke();
    c.shadowBlur = 0;
    c.setLineDash([]);
  }
  wave(false);
  if (s.stage === 'match') wave(true);
  c.restore();
  function dot(x, y, col) {
    c.fillStyle = '#07181f';
    c.strokeStyle = col;
    c.lineWidth = 5;
    c.beginPath();
    c.arc(x, y, 12, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }
  if (['span', 'peak'].includes(s.stage)) {
    for (const [j, v] of [s.high, s.stage === 'peak' ? 0 : s.low].entries()) {
      const y = yV(v),
        col = j ? pink : aqua;
      c.setLineDash([13, 9]);
      line(left, y, 1100, y, col, 4);
      c.setLineDash([]);
      dot(j ? 400 : 200, y, col);
      text(j ? 'B' : 'A', 1145, y, 37, col, 'center');
    }
  }
  if (s.stage === 'period' || s.stage === 'won') {
    const x = xT(s.cursor);
    for (const p of [left, x]) line(p, top, p, 740, aqua, 4);
    dot(left, zero, aqua);
    dot(x, yV(signal(s, s.cursor)), aqua);
    line(left, top + 30, x, top + 30, aqua, 4);
  }
  const label = {
    demo: `SINE    ${s.hz} Hz    ±${s.amplitude} V`,
    setup: 'SINE    1×',
    span: `A ${s.high} V    B ${s.low} V`,
    peak: '0 V → Vmax',
    period: `Δt  ${s.cursor.toFixed(2)} ms`,
    match: `REF  ${s.hz} Hz`,
    won: '8 Vpp    1.00 ms    1 kHz',
  }[s.stage];
  text(label, 48, 850, 36, s.stage === 'match' ? pink : aqua);
  text(
    s.amplitude > 3 * s.volts ? 'CLIP' : 'DC   1×',
    1150,
    850,
    32,
    s.amplitude > 3 * s.volts ? '#ff9d67' : '#c7d7de',
    'right',
  );
}
