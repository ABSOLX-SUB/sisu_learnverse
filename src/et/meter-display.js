const pi = Math.PI;
// Seven-segment glass, including the unlit segments and the scale below the digits.
export function drawMeter(tex, volts, mode = 'DC') {
  const c = tex.image.getContext('2d');
  const grad = c.createLinearGradient(0, 0, 300, 520);
  grad.addColorStop(0, '#89988a');
  grad.addColorStop(0.17, '#becbb4');
  grad.addColorStop(1, '#aab9a0');
  c.fillStyle = grad;
  c.fillRect(0, 0, 1024, 520);
  const ink = '#1c2924';
  c.fillStyle = ink;
  c.font = 'bold 42px monospace';
  c.fillText(mode + '    AUTO', 55, 71);
  c.fillText(mode === 'RES' ? '20 Ω' : mode === 'DIODE' ? '2 V' : '20 V', 815, 71);
  c.font = 'bold 98px Arial';
  c.fillText(mode === 'RES' ? 'Ω' : 'V', 842, 336);
  const digits =
    volts === Infinity
      ? ' OL'
      : volts === null
        ? '---'
        : Math.abs(volts).toFixed(2).replace('.', '');
  c.save();
  c.transform(1, 0, -0.075, 1, 0, 0);
  if (volts < 0) c.fillRect(76, 218, 109, 32);
  for (let i = 0; i < 3; i++) {
    const x = 222 + i * 203;
    const on =
      digits[i] === 'O'
        ? 63
        : digits[i] === 'L'
          ? 56
          : digits[i] === ' '
            ? 0
            : digits[i] === '-'
              ? 64
              : [63, 6, 91, 79, 102, 109, 125, 7, 127, 111][Number(digits[i])];
    function segment(n, u, v, a = 0) {
      c.save();
      c.translate(x + u, 234 + v);
      c.rotate(a);
      c.fillStyle = on & (1 << n) ? ink : '#33463114';
      c.beginPath();
      for (const [dx, dy] of [
        [-63, 0],
        [-47, -16],
        [47, -16],
        [63, 0],
        [47, 16],
        [-47, 16],
      ])
        c.lineTo(dx, dy);
      c.closePath();
      c.fill();
      c.restore();
    }
    segment(0, 0, -130);
    segment(1, 66, -65, pi / 2);
    segment(2, 66, 65, pi / 2);
    segment(3, 0, 130);
    segment(4, -66, 65, pi / 2);
    segment(5, -66, -65, pi / 2);
    segment(6, 0, 0);
  }
  c.restore();
  c.fillStyle = ink;
  if (Number.isFinite(volts)) c.fillRect(mode === 'DIODE' ? 283 : 302, 342, 33, 33);
  c.font = 'bold 30px monospace';
  const divisions = mode === 'DIODE' ? 20 : 2;
  for (let i = 0; i <= 40; i++) {
    const x = 60 + i * 22;
    c.fillStyle = i <= Math.abs(volts) * divisions && Number.isFinite(volts) ? ink : '#33463119';
    c.fillRect(x, 408, 14, 24);
    c.fillStyle = ink;
    c.fillRect(x, 438, 3, i % 10 ? 7 : 16);
    if (i % 10 === 0) c.fillText(i / divisions, x - 7, 492);
  }
  c.fillStyle = '#fff1';
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(580, 0);
  c.lineTo(95, 520);
  c.lineTo(0, 520);
  c.fill();
  tex.needsUpdate = true;
}
