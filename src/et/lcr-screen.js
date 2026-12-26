import { parts, readings, sweep, steps, impedance } from './lcr-state.js';
const colours = { R: '#ffcc61', L: '#4deadc', C: '#ff97b8' };
const pale = '#dcebef',
  muted = '#a3bec6';
export function drawLcr(canvas, s) {
  const ctx = canvas.getContext('2d');
  function rect(x, y, w, h, colour) {
    ctx.fillStyle = colour;
    ctx.fillRect(x, y, w, h);
  }
  function text(label, x, y, size, colour = pale, align = 'left') {
    ctx.font = 'bold ' + size + 'px monospace';
    ctx.fillStyle = colour;
    ctx.textAlign = align;
    ctx.fillText(label, x, y);
  }
  function line(x, y, u, v, colour, width = 2) {
    ctx.strokeStyle = colour;
    ctx.lineWidth = width;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, v);
    ctx.stroke();
  }
  rect(0, 0, 1200, 900, '#07171e');
  rect(0, 0, 1200, 94, '#153340');
  text(
    s.stage === 'zero'
      ? 'FIXTURE'
      : sweep(s)
        ? 'FREQUENCY SWEEP'
        : parts.includes(s.stage)
          ? 'LCR   /   ' + (s.mode || '—')
          : 'STORED READINGS',
    41,
    63,
    46,
  );
  text((s.hz / 1000).toFixed(2) + ' kHz', 1150, 63, 48, '#83f7cd', 'right');
  if (sweep(s)) {
    const val = impedance(s.hz);
    const x = (f) => 130 + 0.4 * (f - 500);
    const y = (n) => 744 - n * 1.3;
    for (const [j, k] of ['R', 'L', 'C'].entries()) {
      const a = 30 + j * 390;
      rect(a, 119, 361, 161, s.part === k ? '#21414a' : '#112932');
      rect(a, 119, 361, 6, colours[k]);
      text(k === 'R' ? k : 'X' + k, a + 24, 176, 43, colours[k]);
      text(readings[k], a + 334, 174, 36, muted, 'right');
      text(val[k].toFixed(1) + ' Ω', a + 22, 251, 60);
    }
    rect(130, 306, 1000, 438, '#0c242e');
    for (let i = 0; i <= 6; i++) {
      line(130, y(i * 50), 1130, y(i * 50), '#2c4851');
      if (i % 2 === 0) text(i * 50, 108, y(i * 50) + 11, 38, muted, 'right');
    }
    for (let i = 500; i <= 3000; i += 250) {
      line(x(i), 306, x(i), 744, '#2c4851');
      if (i % 500 === 0) text((i / 1000).toFixed(1), x(i), 797, 36, muted, 'center');
    }
    text('Ω', 54, 321, 36);
    text('kHz', 1153, 864, 38, muted, 'right');
    for (const k of parts) {
      ctx.setLineDash(k === 'R' ? [24, 12] : k === 'C' ? [10, 7] : []);
      ctx.beginPath();
      ctx.lineWidth = s.part === k ? 10 : 6;
      ctx.strokeStyle = colours[k];
      for (let i = 500; i <= 3000; i += 5) ctx.lineTo(x(i), y(impedance(i)[k]));
      ctx.stroke();
    }
    ctx.setLineDash([]);
    line(x(s.hz), 302, x(s.hz), 751, pale, 3);
    for (const k of parts) {
      ctx.beginPath();
      ctx.arc(x(s.hz), y(val[k]), 12, 0, 2 * Math.PI);
      ctx.fillStyle = colours[k];
      ctx.fill();
      ctx.strokeStyle = '#07171e';
      ctx.lineWidth = 4;
      ctx.stroke();
    }
    text('XL = 2πfL', 130, 865, 39, colours.L);
    text('XC = 1/(2πfC)', 553, 865, 39, colours.C);
    return;
  }
  const zero = s.stage === 'zero';
  const measuring = parts.includes(s.stage);
  const valid = s.part && s.part === s.mode;
  const value = zero
    ? 'OPEN'
    : measuring
      ? !s.part
        ? '— — —'
        : !s.mode
          ? 'MODE ?'
          : valid
            ? readings[s.part]
            : 'CHECK MODE'
      : 'LOG';
  const active = s.part ? colours[s.part] : pale;
  text(
    zero
      ? 'AUTO ZERO'
      : measuring
        ? 'BAY  ' + (s.part ? '0' + (parts.indexOf(s.part) + 1) : '—')
        : '1 kHz   /   MEMORY',
    48,
    172,
    40,
    muted,
  );
  text(zero ? 'READY' : measuring ? 'ZERO ✓' : '3 / 3', 1150, 172, 42, '#85edc3', 'right');
  if (measuring || zero) {
    text(value, 600, 336, value.length > 7 ? 96 : 141, active, 'center');
    // Use the same numbered bays in flat view as on the 3D fixture.
    for (const [i, k] of parts.entries()) {
      const a = 32 + 390 * i;
      rect(a, 406, 357, 218, s.part === k ? '#255459' : '#132b35');
      text('0' + (i + 1), a + 23, 468, 43, s.part === k ? colours[k] : muted);
      const mid = a + 179,
        y = 540;
      line(mid - 130, y, mid - 69, y, pale, 6);
      line(mid + 69, y, mid + 130, y, pale, 6);
      if (k === 'L') {
        for (let j = 0; j < 4; j++) {
          ctx.beginPath();
          ctx.arc(mid - 51.75 + 34.5 * j, y, 17.25, Math.PI, 2 * Math.PI);
          ctx.strokeStyle = pale;
          ctx.lineWidth = 6;
          ctx.stroke();
        }
      } else if (k === 'R') {
        ctx.strokeStyle = pale;
        ctx.lineWidth = 6;
        ctx.strokeRect(mid - 69, y - 26, 138, 52);
      } else
        for (const side of [-1, 1]) {
          line(mid + side * 69, y, mid + side * 13, y, pale, 6);
          line(mid + side * 13, y - 49, mid + side * 13, y + 49, pale, 7);
        }
    }
  }
  for (const [i, k] of ['R', 'L', 'C'].entries()) {
    const logged = steps.indexOf(s.stage) > steps.indexOf(k);
    const a = measuring || zero ? 30 + i * 390 : 50;
    const y = measuring || zero ? 681 : 222 + i * 211;
    rect(a, y, measuring || zero ? 361 : 1100, 169, '#122933');
    text(k, a + 25, y + 61, 45, colours[k]);
    text(logged ? readings[k] : '—', a + 24, y + 137, 55, logged ? pale : muted);
    if (!measuring && !zero) {
      const si = { R: '100 Ω', L: '0.010 H', C: '0.000001 F' };
      const showSI =
        k === 'L'
          ? steps.indexOf(s.stage) > steps.indexOf('henry')
          : k === 'C' && steps.indexOf(s.stage) > steps.indexOf('farad');
      if (showSI) text(si[k], a + 355, y + 105, 47, muted);
      if (
        (k === 'L' && steps.indexOf(s.stage) > steps.indexOf('xl')) ||
        (k === 'C' && s.stage === 'predict')
      )
        text(impedance(1000)[k].toFixed(1) + ' Ω', a + 1065, y + 105, 44, colours[k], 'right');
    }
  }
}
