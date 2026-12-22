import { bench } from '../bst/bench.js';

const { sin, PI } = Math;
export const fmt = (x) => String(+x.toFixed(2)).replace('-', '−');
const paper = '#f5fbff';

export function chart(ctx, xMin, xMax, yMin, yMax, xStep, yStep, xLabel, yLabel, equal = false) {
  const sx = equal ? Math.min(383 / (xMax - xMin), 182 / (yMax - yMin)) : 383 / (xMax - xMin);
  const sy = equal ? sx : 182 / (yMax - yMin);
  const tx = (x) => 300 + (x - (xMin + xMax) / 2) * sx,
    ty = (y) => 132 - (y - (yMin + yMax) / 2) * sy;
  const label = (text, x, y, color = paper, size = 23, align = 'center') => {
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = 'middle';
    ctx.font = '600 ' + size + 'px system-ui, sans-serif';
    ctx.fillText(text, x, y);
  };
  const line = (x1, y1, x2, y2, color, width = 4, dashed = false) => {
    ctx.beginPath();
    ctx.moveTo(tx(x1), ty(y1));
    ctx.lineTo(tx(x2), ty(y2));
    ctx.strokeStyle = color;
    ctx.lineWidth = width;
    ctx.setLineDash(dashed ? [8, 7] : []);
    ctx.stroke();
    ctx.setLineDash([]);
  };
  const dot = (x, y, color, r = 8) => {
    ctx.beginPath();
    ctx.arc(tx(x), ty(y), r, 0, 2 * PI);
    ctx.fillStyle = color;
    ctx.fill();
    ctx.strokeStyle = '#0b263c';
    ctx.lineWidth = 2;
    ctx.stroke();
  };
  ctx.beginPath();
  ctx.roundRect(47, 12, 746, 258, 24);
  ctx.fillStyle = '#102c43';
  ctx.fill();
  ctx.strokeStyle = '#315570';
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.fillStyle = '#365975';
  ctx.fillRect(546, 36, 2, 209);
  for (let x = xMin; x <= xMax; x += xStep) {
    line(x, yMin, x, yMax, x === 0 ? '#9ab8c9' : '#31516b', x === 0 ? 2.5 : 1.5);
    if (sx * xStep >= 29 || x % 2 === 0) label(fmt(x), tx(x), ty(yMin) + 21, '#c3d8e7', 21);
  }
  for (let y = yMin; y <= yMax; y += yStep) {
    line(xMin, y, xMax, y, y === 0 ? '#9ab8c9' : '#31516b', y === 0 ? 2.5 : 1.5);
    if (sy * yStep >= 27 || y % 2 === 0)
      label(
        fmt(y) + (yLabel === '%' ? '%' : ''),
        tx(xMin) - (yLabel === '%' ? 5 : 11),
        ty(y),
        '#c3d8e7',
        yLabel === '%' ? 18 : 21,
        'right',
      );
  }
  label(xLabel, tx(xMax) + 22, ty(yMin), paper, 22);
  if (yLabel !== '%') label(yLabel, tx(xMin) - 47, ty(yMax), paper, 22);
  function info(rows) {
    rows.forEach(([s, color], i) => label(s, 670, 71 + 68 * i, color, 26));
  }
  return { line, dot, info, tx, ty, label };
}
export function graphBench(models, graph, id, n, v, angle = 0, p = 1, asking = false) {
  const yaw = angle - 0.16;
  const b = bench(0.66 + yaw, true);
  const k = Math.abs(sin(yaw)) < 0.3 ? 0.95 : 0.76;
  models[id](b, n, v, p);
  for (const part of b.parts) {
    // Reserve the upper part of the canvas for a stable graph.
    for (let i = 0; i < 6; i++) part[i] *= k;
    part[1] -= 0.84 + 0.18 * k;
  }
  return {
    parts: b.parts,
    pins: [],
    lettering(canvas, t) {
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      graph(ctx, id, n, v, p, t, asking);
      ctx.restore();
    },
  };
}
