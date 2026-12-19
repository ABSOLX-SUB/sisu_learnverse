// Orthographic scan conversion for the Lite bench. All faces are convex.
// Per-pixel depth keeps thin details visible even when a post crosses the worktop.
export function project([x, y, z], scale = 1) {
  const sin = Math.sin(0.48),
    cos = Math.cos(0.48);
  const forward = x * sin + z * cos;
  return [
    (420 + 98 * (x * cos - z * sin)) * scale,
    (385 + 49 * forward - 84.87 * y) * scale,
    0.866 * forward + 0.5 * y,
  ];
}
export function blueprint(parts, pixels, depth, width) {
  const height = depth.length / width,
    scale = width / 840;
  const sin = Math.sin(0.48),
    cos = Math.cos(0.48);
  const point = (v) => project(v, scale);
  pixels.fill(0);
  depth.fill(-Infinity);
  function polygon(vertices, paint, factor) {
    const color = paint.match(/../g).map((c) => Math.min(255, Math.round(parseInt(c, 16) * factor)));
    const points = vertices.map(point);
    const ys = points.map((p) => p[1]);
    const bottom = Math.min(height, Math.ceil(Math.max(...ys)));
    for (let y = Math.max(0, Math.ceil(Math.min(...ys))); y < bottom; y++) {
      let left = Infinity,
        right = -Infinity,
        near,
        far;
      for (let i = 0; i < points.length; i++) {
        const a = points[i],
          b = points[(i + 1) % points.length];
        if (a[1] > y === b[1] > y) continue;
        const u = (y - a[1]) / (b[1] - a[1]);
        const x = a[0] + u * (b[0] - a[0]),
          z = a[2] + u * (b[2] - a[2]);
        if (x < left) {
          left = x;
          near = z;
        }
        if (x > right) {
          right = x;
          far = z;
        }
      }
      for (let x = Math.max(0, Math.ceil(left)); x < Math.min(width, right); x++) {
        const k = y * width + x,
          d = near + ((far - near) * (x - left)) / (right - left);
        if (d <= depth[k]) continue;
        depth[k] = d;
        pixels[4 * k] = color[0];
        pixels[4 * k + 1] = color[1];
        pixels[4 * k + 2] = color[2];
        pixels[4 * k + 3] = 255;
      }
    }
  }
  for (const [x, y, z, w, h, d, c, top, r, tilt = 0] of parts) {
    // Match the Godot bench's local Z rotation followed by Y rotation.
    const ct = Math.cos(tilt),
      st = Math.sin(tilt);
    const n = top < 0 ? 4 : 24;
    const ring = (sign) =>
      Array.from({ length: n }, (_, i) => {
        const theta = ((i + 0.5) * 2 * Math.PI) / n;
        const k = top < 0 ? Math.SQRT1_2 : sign > 0 ? top / 2 : 0.5;
        const a = k * w * Math.cos(theta),
          b = k * d * Math.sin(theta);
        const u = a * ct - sign * h * 0.5 * st;
        return [
          x + u * Math.cos(r) + b * Math.sin(r),
          y + a * st + sign * h * 0.5 * ct,
          z - u * Math.sin(r) + b * Math.cos(r),
        ];
      });
    const up = ring(1),
      down = ring(-1);
    if (tilt) {
      // A horizontal shaft exposes the end cap and the upper half of the barrel.
      polygon(up, c, 0.88);
      polygon(down, c, 0.74);
      down.forEach((v, i) => {
        const j = (i + 1) % n;
        const theta = ((i + 1) * 2 * Math.PI) / n;
        polygon(
          [v, down[j], up[j], up[i]],
          c,
          0.84 + 0.27 * st * Math.cos(theta) + 0.08 * Math.sin(theta),
        );
      });
      continue;
    }
    polygon(up, c, 1.11);
    down.forEach(([a, _, b], i) => {
      const j = (i + 1) % n;
      const dx = down[j][0] - a,
        dz = down[j][2] - b;
      if (dz * sin - dx * cos > 0)
        polygon([down[i], down[j], up[j], up[i]], c, 0.82 - (0.18 * (dx + dz)) / Math.hypot(dx, dz));
    });
  }
}
export function drawer(canvas) {
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  const depth = new Float32Array(canvas.width * canvas.height);
  return (parts) => {
    blueprint(parts, image.data, depth, image.width);
    ctx.putImageData(image, 0, 0);
  };
}
