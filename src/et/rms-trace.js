import { instant, rmsValues } from './rms-state.js';

export function rmsTrace(canvas, s, ms) {
  const c = canvas.getContext('2d');
  const { peak, rms, meanMW } = rmsValues(s);
  const { volts, mW } = instant(peak, ms);
  const yellow = '#ffda53',
    green = '#59f3ca',
    pale = '#cfdee3',
    pink = '#ffa0cc';
  const left = 105,
    right = 1125,
    zero = 344;
  const x = (t) => left + t * 510,
    yV = (v) => zero - 38 * v,
    yP = (p) => 793 - p * 0.47;
  function label(str, x, y, color = pale, size = 32, align = 'left') {
    c.fillStyle = color;
    c.font = 'bold ' + size + 'px monospace';
    c.textAlign = align;
    c.textBaseline = 'middle';
    c.fillText(str, x, y);
  }
  function line(x1, y1, x2, y2, col = '#354951', w = 2) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    c.moveTo(x1, y1);
    c.lineTo(x2, y2);
    c.stroke();
  }
  c.fillStyle = '#08151d';
  c.fillRect(0, 0, 1200, 900);
  c.fillStyle = '#10252d';
  c.fillRect(left, 116, 1020, 456);
  c.fillRect(left, 605, 1020, 188);
  label('CH 1', 41, 52, yellow, 37);
  label(s.vpp + ' Vpp', 171, 52, yellow, 37);
  if (ms === null) label('1 kHz', 505, 52, pale, 34, 'center');
  else {
    label(volts.toFixed(2) + ' V', 462, 52, yellow, 33, 'center');
    label(mW.toFixed(1) + ' mW', 686, 52, pink, 33, 'center');
  }
  const reveal = !['peak', 'heat', 'mode'].includes(s.stage);
  label(reveal ? 'RMS ' + rms.toFixed(2) + ' V' : '2 V/div', 1145, 52, green, 37, 'right');
  for (let j = 0; j <= 10; j++) {
    const a = left + j * 102;
    for (const [u, v] of [
      [116, 572],
      [605, 793],
    ])
      line(a, u, a, v, j % 5 ? '#39535e' : '#738c94');
    if (j % 2 === 0) label((j / 5).toFixed(1), a, 847, pale, 31, 'center');
  }
  label('ms', 1188, 847, pale, 28, 'right');
  for (let j = -6; j <= 6; j += 2) {
    line(left, yV(j), right, yV(j), j ? '#415862' : '#a3b9bd', j ? 2 : 3);
    label(j, 83, yV(j), pale, 30, 'right');
  }
  label('V', 22, zero, yellow);
  for (let j = 0; j <= 400; j += 200) {
    line(left, yP(j), right, yP(j));
    label(j, 86, yP(j), pale, 28, 'right');
  }
  function curve(field, y, col) {
    c.beginPath();
    for (let i = 0; i <= 1020; i++) c.lineTo(left + i, y(instant(peak, i / 510)[field]));
    c.strokeStyle = col;
    c.lineWidth = 6;
    c.shadowColor = col;
    c.shadowBlur = 9;
    c.stroke();
    c.shadowBlur = 0;
    if (field === 'mW') {
      c.lineTo(right, 793);
      c.lineTo(left, 793);
      c.closePath();
      c.fillStyle = col + '27';
      c.fill();
    }
  }
  curve('volts', yV, yellow);
  curve('mW', yP, pink);
  c.setLineDash([16, 11]);
  if (reveal) line(left, yV(rms), right, yV(rms), green, 4);
  line(left, yP(meanMW), right, yP(meanMW), green, 4);
  c.setLineDash([]);
  label('mW', 22, 746, pink, 27);
  if (ms !== null) {
    const at = x(ms);
    line(at, 114, at, 793, '#f8feff8a', 3);
    for (const [y, col] of [
      [yV(volts), yellow],
      [yP(mW), pink],
    ]) {
      c.beginPath();
      c.arc(at, y, 11, 0, 2 * Math.PI);
      c.strokeStyle = col;
      c.fillStyle = '#08151d';
      c.lineWidth = 5;
      c.fill();
      c.stroke();
    }
  }
}
