import { rcValues, rcWave, ports, pairs, active, meter } from './rc-state.js';
const gold = '#ffd16b',
  cyan = '#53e4ed',
  pink = '#ff91aa',
  white = '#e6f1f2',
  grid = '#29444e';
export const sockets = [
  [172, 298],
  [1028, 298],
  [1028, 622],
  [172, 622],
];
export const origin = [114, 248],
  unit = 83;
export function plotDial(s, x, y) {
  if (s.stage === 'vector')
    return Math.round((2 * ((x - origin[0]) * 0.6 + (y - origin[1]) * 0.8)) / unit) / 2;
  return Math.round((2 * (y - origin[1])) / unit) / 2;
}
export function drawRc(canvas, s, cycles) {
  const ctx = canvas.getContext('2d');
  const { r, c, v } = rcValues(s);
  const measuring = !!pairs[s.stage],
    link = s.stage === 'link';
  const voltage = meter(s);
  const rect = (x, y, w, h, col) => {
    ctx.fillStyle = col;
    ctx.fillRect(x, y, w, h);
  };
  const text = (msg, x, y, size, col = white, align = 'left') => {
    ctx.font = 'bold ' + size + 'px monospace';
    ctx.fillStyle = col;
    ctx.textAlign = align;
    ctx.fillText(msg, x, y);
  };
  function line(x, y, u, w, col, width = 3) {
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineTo(u, w);
    ctx.strokeStyle = col;
    ctx.lineWidth = width;
    ctx.stroke();
  }
  function circle(x, y, r, col) {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, 2 * Math.PI);
    ctx.fillStyle = col;
    ctx.fill();
  }
  function arrow(x, y, u, w, col) {
    if (x === u && y === w) return;
    const a = Math.atan2(w - y, u - x);
    line(x, y, u, w, col, 8);
    for (const d of [-0.5, 0.5])
      line(u, w, u - 25 * Math.cos(a + d), w - 25 * Math.sin(a + d), col, 8);
  }
  rect(0, 0, 1200, 900, '#06171f');
  rect(0, 0, 1200, 104, '#12313d');
  text('RC   /   1 kHz', 42, 69, 48);
  text(active(s) ? '10 mA RMS' : 'OUTPUT OFF', 1155, 69, 44, active(s) ? '#8df2bf' : gold, 'right');
  if (link || measuring || s.stage === 'scale') {
    text('R   300 Ω', 600, 228, 48, gold, 'center');
    for (const y of [298, 622]) line(172, y, 1028, y, white, 8);
    rect(449, 257, 302, 82, gold);
    rect(457, 265, 286, 66, '#06171f');
    rect(570, 545, 60, 150, '#06171f');
    for (const x of [570, 630]) line(x, 546, x, 698, cyan, 10);
    text('C   ' + rcValues(s).capUF.toFixed(3) + ' µF', 600, 758, 44, cyan, 'center');
    if (link) text('?', 1028, 482, 84, gold, 'center');
    else line(1028, 298, 1028, 622, '#71e3af', 12);
    if (!link) {
      line(172, 298, 172, 622, white, 7);
      circle(172, 460, 66, white);
      circle(172, 460, 59, '#06171f');
      text('~', 172, 489, 92, white, 'center');
    }
    rect(306, 387, 588, 140, '#102d37');
    text(
      link
        ? 'OPEN'
        : !active(s)
          ? '1 kHz'
          : voltage == null
            ? '— — V'
            : voltage.toFixed(2) + ' V RMS',
      600,
      480,
      67,
      white,
      'center',
    );
    sockets.forEach(([x, y], i) => {
      const on = s.pins.includes(ports[i]);
      circle(x, y, 65, on ? '#74ffc2' : '#617b86');
      circle(x, y, 57, on ? '#116353' : '#0c2531');
      text(ports[i], x, y + 17, 53, white, 'center');
    });
    text(
      link ? 'B1   ·   B2' : measuring ? 'AC   /   RMS' : 'AC   /   SINE',
      600,
      855,
      42,
      white,
      'center',
    );
    return;
  }
  const vector = s.stage === 'vector',
    hide = s.stage === 'formula';
  const [ox, oy] = origin,
    end = ox + unit * r,
    bottom = oy + unit * c;
  const length = vector ? s.dial : v;
  for (let i = 0; i <= 6; i++) {
    line(ox + i * unit, oy, ox + i * unit, oy + 6.5 * unit, grid, 2);
    line(ox, oy + i * unit, ox + 6 * unit, oy + i * unit, grid, 2);
  }
  text('RMS   /   1 V per div', 50, 174, 37);
  arrow(ox, oy, end, oy, gold);
  text('VR', end - 99, oy - 24, 37, gold);
  arrow(end, oy, end, bottom, cyan);
  if (c >= 1) text('VC', end + 21, oy + (unit * c) / 2 + 15, 37, cyan);
  if (c > 0) {
    line(end - 30, oy, end - 30, oy + 30, white);
    line(end - 30, oy + 30, end, oy + 30, white);
  }
  if (!hide) {
    const x = ox + (unit * r * length) / v,
      y = oy + (unit * c * length) / v;
    arrow(ox, oy, x, y, pink);
    if (vector) {
      circle(x, y, 16, pink);
      circle(end, bottom, 20, white);
      circle(end, bottom, 12, '#06171f');
    }
  }
  circle(ox, oy, 9, white);
  const left = 666,
    width = 485,
    mid = 465;
  text('V   /   1 ms', left, 174, 37);
  rect(left, 211, width, 508, '#102731');
  for (let j = 0; j <= 8; j++) {
    line(left + (width * j) / 8, 211, left + (width * j) / 8, 719, grid, 2);
    line(left, 211 + j * 63.5, left + width, 211 + j * 63.5, j === 4 ? '#73919a' : grid, 2);
  }
  // One cycle. Instantaneous source voltage is the sum of both signed drops.
  const live = rcWave(s, cycles);
  line(left + cycles * width, 211, left + cycles * width, 719, '#bfd3e0', 3);
  for (const [key, col] of [
    ['vr', gold],
    ['vc', cyan],
    ['vs', pink],
  ]) {
    if (key === 'vs' && (vector || hide)) continue;
    ctx.beginPath();
    ctx.strokeStyle = col;
    ctx.lineWidth = 6;
    if (key === 'vc') ctx.setLineDash([16, 8]);
    for (let i = 0; i <= width; i++) ctx.lineTo(left + i, mid - 23 * rcWave(s, i / width)[key]);
    ctx.stroke();
    ctx.setLineDash([]);
    circle(left + cycles * width, mid - 23 * live[key], 10, col);
  }
  text('0', left - 12, mid + 13, 34, white, 'right');
  text('T/4', left + width / 4, 761, 34, white, 'center');
  text('T', left + width, 761, 34, white, 'right');
  text('VR ' + r.toFixed(1) + ' V', 44, 853, 48, gold);
  text('VC ' + c.toFixed(1) + ' V', 419, 853, 48, cyan);
  text('VS ' + (hide ? '?' : length.toFixed(2)) + ' V', 1156, 853, 48, pink, 'right');
}
