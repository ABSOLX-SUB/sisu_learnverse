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
  const cap = config.load === 'capacitor';
  const coil = config.load === 'inductor';
  const model = config.model?.(s);
  const sample = (state, ms) => config.sample(state, ms, model);
  const gap = model?.delay ?? periodMs(s.hz) / 4;
  const c = canvas.getContext('2d');
  const x = (ms) => zero + ms * perMs;
  const phase = s.stage;
  const measuring = phase === 'delay' || phase === 'winding';
  const markers = measuring || ((cap || coil) && phase !== 'demo' && phase !== 'peak');
  const delta = measuring ? s.cursor : gap;
  const cursor =
    phase === 'demo' ? time : phase === 'peak' ? 2 * gap : phase === 'invert' ? 0.5 : 0;
  const voltageTime = markers ? (cap ? delta : 0) : cursor;
  const currentTime = markers ? (cap ? 0 : delta) : cursor;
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
  const voltage = sample(s, voltageTime).voltage;
  const mAStep = coil ? (s.hz < 1000 ? 30 : 15) : cap ? (s.hz <= 1000 ? 12 : 24) : 20;
  label('CH1  ' + display(voltage, 2) + ' V', 40, 55, gold, 36);
  label('CH2  ' + display(sample(s, currentTime).channel, 1) + ' mA', 443, 55, current, 36);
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
    const trial = (coil || cap) && phase === 'angle' && row;
    const ghost = coil && s.winding && phase === 'winding' && row;
    const showR = coil && ['explain', 'won'].includes(phase) && !row;
    if (trial || ghost || showR) {
      c.save();
      c.strokeStyle = ghost ? '#b4c7d6' : showR ? '#82ffaf' : '#ffa7de';
      c.lineWidth = ghost ? 4 : 5;
      c.setLineDash(ghost ? [6, 9] : [13, 10]);
      c.beginPath();
      const ideal = ghost ? { ...s, winding: false } : null;
      const original = ghost ? config.model(ideal) : null;
      for (let i = 0; i <= width; i++) {
        const ms = (left + i - zero) / perMs;
        const point = ghost ? config.sample(ideal, ms, original) : sample(s, ms);
        const offset = showR
          ? point.resistiveV * 30
          : ((ghost ? point.channel : point.trial) * 60) / mAStep;
        c.lineTo(left + i, mid - offset);
      }
      c.stroke();
      c.restore();
    }
    const t = row ? currentTime : voltageTime;
    line(x(t), mid - 149, x(t), mid + 149, markers ? color : '#e2f6ff94', markers ? 4 : 3);
    if (markers) label(Boolean(row) === cap ? 'A' : 'B', x(t) + 14, mid - 125, color, 30);
    pin(x(t), y(sample(s, t)), color);
  }
  if (markers) {
    line(x(voltageTime), 409, x(voltageTime), 439, gold, 3);
    line(x(currentTime), 439, x(currentTime), 466, current, 3);
    line(zero, 439, x(delta), 439, white, 3);
  }
  label('ms', 1174, 794, white, 26, 'right');
  label('0.25 ms/div', 40, 857, white, 32);
  label(
    (cap || coil) && phase === 'angle'
      ? 'TRIAL ' + s.angle + '°'
      : (cap || coil) && phase === 'won'
        ? 'Δt ' + gap.toFixed(3) + ' ms'
        : markers && !measuring
          ? 'A  →  B'
          : measuring
            ? 'Δt ' + s.cursor.toFixed(2) + ' ms'
            : 't ' + cursor.toFixed(2) + ' ms',
    582,
    857,
    (cap || coil) && phase === 'angle' ? '#ffa7de' : cyan,
    32,
    'center',
  );
  label('T ' + periodMs(s.hz).toFixed(2) + ' ms', 1157, 857, white, 32, 'right');
}
