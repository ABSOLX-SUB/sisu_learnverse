import { sweep } from './ohms-state.js';
export const angle = (f) => (f - 0.5) * 2.1;
// Both the close-up and the physical dial use this 1000 × 560 artwork.
export function face(c, f) {
  c.save();
  c.scale(c.canvas.width / 1000, c.canvas.height / 560);
  const g = c.createLinearGradient(0, 0, 0, 560);
  ['#b0ac9f', '#fffef3', '#f9f7e9', '#d4d0c5'].forEach((v, i) =>
    g.addColorStop([0, 0.12, 0.73, 1][i], v),
  );
  c.fillStyle = g;
  c.fillRect(0, 0, 1000, 560);
  c.translate(500, 510);
  const ink = '#1c252c',
    red = '#b43a20';
  function arc(r, w, col) {
    c.beginPath();
    c.arc(0, 0, r, -Math.PI / 2 - 1.05, -Math.PI / 2 + 1.05);
    c.lineWidth = w;
    c.strokeStyle = col;
    c.stroke();
  }
  function txt(str, x, y, size, col = ink, weight = 600) {
    c.fillStyle = col;
    c.font = weight + ' ' + size + 'px Arial';
    c.textAlign = 'center';
    c.fillText(str, x, y);
  }
  const silver = c.createLinearGradient(-350, 0, 350, 0);
  ['#4e5861', '#acb6bb', '#f7ffff', '#879398', '#424d57', '#c3cacc', '#76818d'].forEach((v, i) =>
    silver.addColorStop(i / 6, v),
  );
  arc(352, 36, '#868377');
  arc(352, 32, silver);
  arc(396, 3, ink);
  function tick(v, len, w, color = ink) {
    c.save();
    c.rotate(angle(sweep(v)));
    c.fillStyle = color;
    c.fillRect(-w / 2, -396 - len, w, len);
    c.restore();
  }
  for (const [a, b, d] of [
    [0, 10, 0.5],
    [10, 20, 1],
    [20, 50, 2],
    [50, 100, 5],
    [100, 200, 20],
    [200, 500, 50],
    [500, 1000, 250],
  ])
    for (let v = a; v < b; v += d) tick(v, v % 5 === 0 ? 21 : 12, 2.2);
  for (const v of [Infinity, 500, 200, 100, 50, 30, 20, 15, 10, 5, 2, 0]) {
    tick(v, 32, 4);
    c.save();
    c.rotate(angle(sweep(v)));
    txt(isFinite(v) ? v : '∞', 0, -438, v > 50 && v < Infinity ? 24 : 34);
    c.restore();
  }
  tick(47, 27, 3.8, red);
  c.save();
  c.rotate(angle(sweep(47)));
  txt('47', 21, -368, 23, red);
  c.restore();
  arc(308, 2, red);
  for (let i = 0; i <= 50; i++) {
    c.save();
    c.rotate(angle(i / 50));
    c.fillStyle = red;
    c.fillRect(-1, -308, 2, i % 5 ? 9 : 16);
    if (i % 10 === 0) txt(i * 2, 0, -263, 22, red);
    c.restore();
  }
  txt('Ω', 0, -140, 62);
  txt('F.S.  %', 0, -213, 19, red);
  txt('S I S U', -302, -51, 34);
  txt('CLASS  2.5', 301, -52, 20);
  txt('MR – 20', -302, -23, 16);
  if (f !== undefined) {
    c.save();
    c.rotate(angle(f));
    c.shadowColor = '#0005';
    c.shadowBlur = 5;
    c.shadowOffsetX = 4;
    c.fillStyle = '#242328';
    c.fillRect(-3, -425, 6, 435);
    c.fillStyle = '#bf3219';
    c.fillRect(-3, -425, 6, 74);
    c.restore();
    c.beginPath();
    c.arc(0, 0, 58, 0, Math.PI * 2);
    c.fillStyle = ink;
    c.fill();
  }
  c.restore();
}
