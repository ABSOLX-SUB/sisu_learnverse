import { bench, labelledBench } from '../bst/bench.js';
import { project } from '../et/projection.js';
import { platform } from './seven-bench.js';
import { ink, leaf, gold, red, sky } from './field.js';
const mint = '6fe6b9',
  ivory = 'fffaf0';
export function blend(a, b, k) {
  return a
    .match(/../g)
    .map((v, i) =>
      Math.round(parseInt(v, 16) * (1 - k) + parseInt(b.slice(2 * i, 2 * i + 2), 16) * k)
        .toString(16)
        .padStart(2, '0'),
    )
    .join('');
}
export function tomato(b, x, y, z, i) {
  const c = i % 3 ? red : 'e65b32';
  b.tube(x, y - 0.129, z, 0.358, 0.234, c, 1.8);
  b.tube(x, y + 0.08, z, 0.645, 0.191, c, 0.838);
  b.tube(x, y + 0.208, z, 0.54, 0.072, c, 0.51);
  for (let j = 0; j < 3; j++)
    b.box(x, y + 0.263, z, 0.382, 0.035, 0.087, leaf, -1, 0, (j * Math.PI) / 3);
  b.tube(x, y + 0.32, z, 0.064, 0.099, leaf);
}
export function produceCampus(angle, locations, render) {
  const b = bench(angle + 0.48, true);
  b.box(0, -0.14, 0, 6.9, 0.395, 5.96, ink);
  b.box(0, 0.084, 0, 6.93, 0.136, 6, 'a9cdce');
  b.box(0, 0.16, 0, 6.75, 0.073, 5.84, 'f3ecdc');
  for (const [i, [x, z, scale, pinOffset = 1.35]] of locations.entries()) {
    const mini = bench(0.18, true);
    platform(mini);
    render(mini, i);
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + scale * X,
        0.205 + scale * Y,
        z + scale * Z,
        scale * w,
        scale * h,
        scale * d,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 0.71, z + scale * pinOffset, String(i + 1));
  }
  return labelledBench(b);
}

export function produceBench(angle, drop, render, readings) {
  const b = bench(angle + 0.39, true),
    anchors = [];
  function tag(x, y, z, name) {
    b.box(x, y, z, 0, 0, 0, ink);
    anchors.push([b.parts.pop(), name]);
  }
  platform(b);
  render(b, tag);
  const scale = Math.abs(Math.sin(angle - 0.27)) < 0.38 ? 0.914 : 0.8;
  for (const part of [...b.parts, ...anchors.map((a) => a[0])]) {
    for (let j = 0; j < 6; j++) part[j] *= scale;
    part[1] -= drop;
  }
  b.pins.push(...anchors.map(([a, name]) => [...project(a).slice(0, 2), name]));
  const f = labelledBench(b);
  return {
    ...f,
    lettering(canvas, t = (a) => a) {
      f.lettering?.(canvas);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'center';
      const rows = readings(t),
        width = 764 / rows.length;
      ctx.fillStyle = '#' + ink;
      ctx.beginPath();
      ctx.roundRect(38, 20, 764, 122, 23);
      ctx.fill();
      rows.forEach(([label, value], i) => {
        const x = 38 + (i + 0.5) * width;
        ctx.fillStyle = '#' + ivory;
        ctx.font = 'bold 29px system-ui, sans-serif';
        ctx.fillText(label, x, 53, width - 20);
        ctx.fillStyle = '#' + [mint, sky, gold][i];
        ctx.font = 'bold 40px system-ui, sans-serif';
        ctx.fillText(value, x, 101, width - 20);
      });
      ctx.restore();
    },
  };
}
