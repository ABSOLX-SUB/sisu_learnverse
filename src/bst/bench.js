import { project } from '../et/projection.js';

export function bench(angle, customBase = false) {
  const parts = [],
    pins = [];
  const yaw = angle - 0.18,
    c = Math.cos(yaw),
    s = Math.sin(yaw);
  function pos(x, y, z) {
    return [x * c + z * s, y + 0.18, z * c - x * s];
  }
  function box(x, y, z, w, h, d, color, top = -1, tilt = 0, r = 0, glass = 0) {
    parts.push([...pos(x, y, z), w, h, d, color, top, yaw + r, tilt, glass]);
  }
  function tube(x, y, z, d, h, color, top = 1, glass = 0) {
    box(x, y, z, d, h, d, color, top, 0, 0, glass);
  }
  function tag(x, y, z, label, camera) {
    pins.push([...project(pos(x, y, z), 1, camera).slice(0, 2), label]);
  }
  const apparatus = {
    parts,
    pins,
    box,
    tube,
    tag,
    projectPoint: (x, y, z) => project(pos(x, y, z)),
  };
  if (customBase) return apparatus;
  const ink = '20394e',
    metal = '91a9ba';
  box(0, -0.17, 0, 6.15, 0.27, 3.45, ink);
  box(0, -0.045, 0, 6.24, 0.12, 3.53, 'b9d6d7');
  box(0, 0.015, 0, 6.04, 0.045, 3.32, 'def0ee');
  for (const x of [-2.92, 2.92])
    for (const z of [-1.56, 1.56]) tube(x, 0.055, z, 0.095, 0.04, metal);
  return apparatus;
}

export function labelledBench(b) {
  // Separate projected markers in side views on narrow phones.
  const origins = b.pins.map(([x, y]) => [x, y]);
  for (let round = 0; round < 5; round++) {
    for (const [i, a] of b.pins.entries()) {
      for (const c of b.pins.slice(i + 1)) {
        const dx = a[0] - c[0],
          dy = a[1] - c[1],
          d = Math.hypot(dx, dy);
        if (d >= 129 || d === 0) continue;
        const move = (130 - d) / (2 * d);
        a[0] += dx * move;
        a[1] += dy * move;
        c[0] -= dx * move;
        c[1] -= dy * move;
      }
    }
  }
  function lettering(canvas) {
    const ctx = canvas.getContext('2d');
    ctx.save();
    ctx.scale(canvas.width / 840, canvas.height / 640);
    ctx.strokeStyle = '#125853';
    ctx.lineWidth = 3;
    b.pins.forEach(([x, y], i) => {
      const [ox, oy] = origins[i];
      if (Math.hypot(x - ox, y - oy) < 24) return;
      ctx.beginPath();
      ctx.moveTo(x, y);
      ctx.lineTo(ox, oy);
      ctx.stroke();
    });
    ctx.restore();
  }
  return { parts: b.parts, pins: b.pins, lettering: b.pins.length ? lettering : undefined };
}
