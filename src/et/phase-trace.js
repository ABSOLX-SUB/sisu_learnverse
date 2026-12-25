import { periodMs } from './phase-r-state.js';

const left = 92,
  width = 1020,
  zero = left + width / 6,
  perMs = width / 3;
export function timeAt(u, step, max = 2) {
  const t = (u * 1200 - zero) / perMs;
  return Math.min(max, Math.max(0, Number((Math.round(t / step) * step).toFixed(3))));
}
const gold = '#ffda59',
  cyan = '#58e8ff',
  white = '#dae8ee',
  rose = '#ff968c';
export function phaseTrace(canvas, s, time, config) {
  const { sample } = config;
  const cap = config.liveBoard;
  const gap = periodMs(s.hz) / 4;
  const c = canvas.getContext('2d');
  const x = (ms) => zero + ms * perMs;
  const phase = s.stage;
  const markers = cap && ['cross', 'delay', 'angle', 'tune', 'won'].includes(phase);
  const leadTime = phase === 'delay' ? s.cursor : gap;
  const cursor = cap
    ? phase === 'demo'
      ? time
      : phase === 'peak'
        ? 2 * gap
        : 0
    : phase === 'demo'
      ? time
      : phase === 'delay'
        ? s.cursor
        : phase === 'invert'
          ? 0.5
          : 0;
  const at = sample(s, cursor);
  const current = s.inverted ? rose : cyan;
  function label(str, X, Y, col = white, size = 32, align = 'left') {
    c.fillStyle = col;
    c.font = 'bold ' + size + 'px monospace';
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillText(str, X, Y);
  }
  function line(a, b, d, e, col, w = 2) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(a, b);
    c.lineTo(d, e);
    c.stroke();
  }
  function pin(a, b, col) {
    c.strokeStyle = col;
    c.lineWidth = 5;
    c.fillStyle = '#071820';
    c.beginPath();
    c.arc(a, b, 12, 0, Math.PI * 2);
    c.fill();
    c.stroke();
  }
  c.fillStyle = '#07151d';
  c.fillRect(0, 0, 1200, 900);
  const display = (v, n) => (Math.abs(v) < 0.00001 ? 0 : v).toFixed(n);
  const voltage = markers
    ? sample(s, leadTime).voltage
    : phase === 'delay'
      ? sample(s, 0).voltage
      : at.voltage;
  const mAStep = cap ? (s.hz <= 1000 ? 12 : 24) : 20;
  label('CH1  ' + display(voltage, 2) + ' V', 40, 55, gold, 36);
  label('CH2  ' + display(at.channel, 1) + ' mA', 443, 55, current, 36);
  label(s.inverted ? 'INV ON' : s.hz + ' Hz', 1158, 55, s.inverted ? rose : white, 35, 'right');
  for (const [row, mid] of [264, 608].entries()) {
    const color = row ? current : gold;
    c.fillStyle = '#102630';
    c.fillRect(left, mid - 150, width, 300);
    for (let i = 0; i <= 12; i++) {
      const gx = left + i * 85;
      line(gx, mid - 150, gx, mid + 150, i === 2 ? '#96a8b1' : '#344b56', i === 2 ? 3 : 2);
      if (row && i % 2 === 0) label((i / 4 - 0.5).toFixed(1), gx, 794, white, 29, 'center');
    }
    for (let i = -2; i <= 2; i++) {
      const gy = mid - 60 * i;
      line(left, gy, left + width, gy, i ? '#344b56' : '#76919e', i ? 2 : 3);
      label(i * (row ? mAStep : 2), 77, gy, color, 28, 'right');
    }
    label(row ? 'mA' : 'V', 1155, mid, color, 30, 'center');
    const y = (sample) => mid - (row ? (sample.channel * 60) / mAStep : sample.voltage * 30);
    c.beginPath();
    c.strokeStyle = color;
    c.lineWidth = 6;
    c.shadowColor = color;
    c.shadowBlur = 9;
    if (row && phase !== 'angle') c.setLineDash([19, 9]);
    for (let i = 0; i <= width; i++) c.lineTo(left + i, y(sample(s, (left + i - zero) / perMs)));
    c.stroke();
    c.setLineDash([]);
    c.shadowBlur = 0;
    if (cap && phase === 'angle' && row) {
      c.save();
      c.strokeStyle = '#ffa7de';
      c.lineWidth = 5;
      c.setLineDash([13, 10]);
      c.beginPath();
      for (let i = 0; i <= width; i++) {
        const point = sample(s, (left + i - zero) / perMs);
        c.lineTo(left + i, mid - (point.trial * 60) / mAStep);
      }
      c.stroke();
      c.restore();
    }
    if (markers) {
      const t = row ? 0 : leadTime;
      line(x(t), mid - 149, x(t), mid + 149, color, 4);
      label(row ? 'A' : 'B', x(t) + 14, mid - 125, color, 30);
      pin(x(t), y(sample(s, t)), color);
    } else if (phase === 'delay') {
      const t = row ? s.cursor : 0;
      line(x(t), mid - 149, x(t), mid + 149, color, 4);
      label(row ? 'B' : 'A', x(t) + 14, mid - 125, color, 30);
      pin(x(t), y(sample(s, t)), color);
    } else {
      line(x(cursor), mid - 149, x(cursor), mid + 149, '#e2f6ff94', 3);
      pin(x(cursor), y(at), color);
    }
  }
  if (markers) {
    line(x(leadTime), 409, x(leadTime), 456, gold, 3);
    line(zero, 456, zero, 466, current, 3);
    line(zero, 456, x(leadTime), 456, white, 3);
  } else if (phase === 'delay') {
    line(zero, 409, zero, 508, gold, 3);
    line(x(s.cursor), 436, x(s.cursor), 476, current, 3);
    line(zero, 454, x(s.cursor), 454, white, 3);
  }
  label('ms', 1174, 794, white, 26, 'right');
  label('0.25 ms/div', 40, 857, white, 32);
  label(
    cap && phase === 'angle'
      ? 'TRIAL ' + s.angle + '°'
      : cap && phase === 'won'
        ? 'Δt ' + gap.toFixed(3) + ' ms'
        : markers && phase !== 'delay'
          ? 'A  →  B'
          : phase === 'delay'
            ? 'Δt ' + s.cursor.toFixed(2) + ' ms'
            : 't ' + cursor.toFixed(2) + ' ms',
    582,
    857,
    cap && phase === 'angle' ? '#ffa7de' : cyan,
    32,
    'center',
  );
  label('T ' + periodMs(s.hz).toFixed(2) + ' ms', 1157, 857, white, 32, 'right');
}
