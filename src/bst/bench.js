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
  function tag(x, y, z, label) {
    pins.push([...project(pos(x, y, z)).slice(0, 2), label]);
  }
  if (customBase) return { parts, pins, box, tube, tag };
  const ink = '20394e',
    metal = '91a9ba';
  box(0, -0.17, 0, 6.15, 0.27, 3.45, ink);
  box(0, -0.045, 0, 6.24, 0.12, 3.53, 'b9d6d7');
  box(0, 0.015, 0, 6.04, 0.045, 3.32, 'def0ee');
  for (const x of [-2.92, 2.92])
    for (const z of [-1.56, 1.56]) tube(x, 0.055, z, 0.095, 0.04, metal);
  return { parts, pins, box, tube, tag, projectPoint: (x, y, z) => project(pos(x, y, z)) };
}
