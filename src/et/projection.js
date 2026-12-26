import { graphicsBudget } from '../device.js';

// Orthographic scan conversion for the Lite bench. All faces are convex.
// Per-pixel depth keeps thin details visible even when a post crosses the worktop.
// The campus camera looks down more steeply so neighbouring streets stay distinct.
const benchCamera = { rise: 0.5, run: 0.866, centre: 385 };
export const campusCamera = { rise: Math.sin(0.705), run: Math.cos(0.705), centre: 350 };
export function project([x, y, z], scale = 1, camera = benchCamera) {
  const sin = Math.sin(0.48),
    cos = Math.cos(0.48);
  const forward = x * sin + z * cos;
  return [
    (420 + 98 * (x * cos - z * sin)) * scale,
    (camera === benchCamera
      ? 385 + 49 * forward - 84.87 * y
      : camera.centre + 98 * (camera.rise * forward - camera.run * y)) * scale,
    camera.run * forward + camera.rise * y,
  ];
}

// One directional depth map per pose. The bench doesn't need a WebGL context.
const mapSize = 448;
const sunScale = mapSize / 11;
const sunPoint = ([x, y, z]) => [
  (x + 0.57 * y + 5.5) * sunScale,
  (z - 0.38 * y + 5.5) * sunScale,
  y,
];
const metals = new Set(['91a9ba', 'c7d7df', '8da8b6', '9fbfc9', 'b9d6d7', 'cc692e']);
const timber = new Set(['d08442', 'efa45b', 'a86030', 'cf7a36', 'd68741', 'f3b559']);
const granular = new Set([
  'c45131',
  'de683c',
  'e66c37',
  'e78a49',
  'eca852',
  '8c4f35',
  '8999a4',
  '8395a5',
  'a6bbc5',
  'becdd5',
]);

function buffers(size) {
  return { sun: new Float32Array(mapSize * mapSize), surface: new Uint8Array(size) };
}

function scan(points, width, depth, paint, surface, pixels) {
  const height = depth.length / width;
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
      if (paint?.length === 5) {
        // Composite the glass over the completed opaque bench, preserving
        // transparency where the empty cylinder is against the background.
        const src = paint[4],
          dst = ((1 - src) * pixels[4 * k + 3]) / 255;
        for (let i = 0; i < 3; i++)
          pixels[4 * k + i] = (paint[i] * src + pixels[4 * k + i] * dst) / (src + dst);
        pixels[4 * k + 3] = (src + dst) * 255;
        continue;
      }
      depth[k] = d;

      if (!paint) continue;
      surface[k] = paint[3];
      pixels[4 * k] = paint[0];
      pixels[4 * k + 1] = paint[1];
      pixels[4 * k + 2] = paint[2];
      pixels[4 * k + 3] = 255;
    }
  }
}

// Reconstruct the surface from the orthographic depth buffer. Offset taps
// soften cast shadows. A narrow occlusion band grounds small fittings.
function finish(pixels, depth, width, { sun, surface }, camera) {
  const unit = 840 / (98 * width),
    sin = Math.sin(0.48),
    cos = Math.cos(0.48);
  const radius = Math.max(1, Math.round(width / 210));
  const taps = [-radius, radius, -width * radius, width * radius];
  for (let k = 0; k < depth.length; k++) {
    const d = depth[k];
    if (d === -Infinity) continue;
    const px = k % width,
      py = (k - px) / width;
    const u = px * unit - 420 / 98,
      v = py * unit - camera.centre / 98;
    const forward = camera.rise * v + camera.run * d,
      y = camera.rise * d - camera.run * v;
    const x = u * cos + forward * sin,
      z = forward * cos - u * sin;
    const type = surface[k];
    let light = 1;
    if (type & 8) {
      const sx = Math.round((x + 0.57 * y + 5.5) * sunScale),
        sz = Math.round((z - 0.38 * y + 5.5) * sunScale);
      const p = sz * mapSize + sx;
      const level = y + 0.042;
      let cover = 0;
      for (let j = -2; j <= 2; j++) {
        const row = p + j * mapSize;
        cover +=
          Number(sun[row - 1] > level) + Number(sun[row + 1] > level) + Number(sun[row] > level);
      }
      light -= cover * 0.023;
    }
    for (const offset of taps) {
      const delta = depth[k + offset] - d;
      if (delta > 0.095 && delta < 0.85) light -= 0.1 * (1 - delta / 0.85);
    }
    // A small catchlight along the exposed lip of a machined edge.
    const material = type & 7;
    let grain = 0;
    const seed = (px * 374761393 + py * 668265263) | 0;
    const hash = Math.imul(seed ^ (seed >>> 13), 1274126177);
    const noise = ((hash ^ (hash >>> 13)) & 255) / 255 - 0.5;
    if (material === 2) {
      const line = 120 * (y + z * 0.47 + x * 0.09) + 2 * Math.sin(x * 3 + z * 2);
      grain = 7 * Math.sin(line) + 3 * Math.sin(2.3 * line) + noise * 10;
    } else if (material === 3) grain = noise * 35;
    else {
      grain = noise * 4;
      if (d - depth[k - width] > 0.08 || d - depth[k - 1] > 0.08) grain += material === 1 ? 44 : 18;
    }
    for (let c = 4 * k; c < 4 * k + 3; c++) pixels[c] = pixels[c] * light + grain;
  }
}

export function blueprint(
  parts,
  pixels,
  depth,
  width,
  scratch = buffers(depth.length),
  camera = benchCamera,
) {
  const scale = width / 840;
  const { sun, surface } = scratch;
  pixels.fill(0);
  depth.fill(-Infinity);
  sun.fill(-Infinity);
  const point = (v) => project(v, scale, camera);
  const glass = [];
  for (const [x, y, z, w, h, d, c, top, r, tilt = 0, opacity] of parts) {
    const material = metals.has(c) ? 1 : timber.has(c) ? 2 : granular.has(c) ? 3 : 0;
    const rgb = c.match(/../g).map((channel) => parseInt(channel, 16));
    const ct = Math.cos(tilt),
      st = Math.sin(tilt),
      cr = Math.cos(r),
      sr = Math.sin(r);
    const rotate = (a, b, t) => {
      const u = a * ct - b * st;
      return [u * cr + t * sr, a * st + b * ct, -u * sr + t * cr];
    };
    function face(vertices, [nx, ny, nz]) {
      const key = -0.57 * nx + ny + 0.38 * nz;
      if (key > 0 && !opacity) scan(vertices.map(sunPoint), mapSize, sun);
      const view =
        camera === benchCamera
          ? 0.4 * nx + 0.5 * ny + 0.768 * nz
          : camera.run * (0.462 * nx + 0.887 * nz) + camera.rise * ny;
      if (view <= 0) return;
      const diffuse = 0.57 + 0.48 * Math.max(0, key) + 0.09 * Math.max(0, nx);
      // Simulate vertical studio softboxes reflected along curved surfaces.
      const strip =
        Math.pow(Math.max(0, 0.12 * nx + 0.993 * nz), 32) +
        0.65 * Math.pow(Math.max(0, 0.96 * nx + 0.28 * nz), 44);
      const gloss = material === 1 ? 1 : material ? 0 : 0.33;
      const shine = gloss * (strip * 80 + 35 * Math.pow(1 - view, 3) + 12 * Math.max(0, ny));
      const paint = [
        rgb[0] * diffuse + shine,
        rgb[1] * diffuse + shine + 3,
        rgb[2] * diffuse + shine + 8 - 8 * Math.max(0, key),
        material | (ny > 0.96 ? 8 : 0),
      ];
      if (opacity) {
        const glint = Math.pow(strip, 4);
        const alpha = Math.min(0.66, opacity + 0.38 * Math.pow(1 - view, 3) + 0.34 * glint);
        glass.push([
          vertices.map(point),
          [91 + 164 * glint, 169 + 86 * glint, 202 + 53 * glint, 0, alpha],
        ]);
      } else scan(vertices.map(point), width, depth, paint, surface, pixels);
    }
    const n = top < 0 ? 4 : w < 0.4 ? 24 : w < 1 ? 64 : 128;
    const ring = (sign) =>
      Array.from({ length: n }, (_, i) => {
        const theta = ((i + 0.5) * 2 * Math.PI) / n;
        const k = top < 0 ? Math.SQRT1_2 : sign > 0 ? top / 2 : 0.5;
        const [a, b, t] = rotate(k * w * Math.cos(theta), sign * h * 0.5, k * d * Math.sin(theta));
        return [x + a, y + b, z + t];
      });
    const up = ring(1),
      down = ring(-1);
    if (!opacity) {
      face(up, rotate(0, 1, 0));
      face(down, rotate(0, -1, 0));
    }
    const slope = top < 0 ? 0 : (w * (1 - top)) / (2 * h);
    const norm = Math.hypot(1, slope);
    down.forEach((v, i) => {
      const j = (i + 1) % n,
        theta = ((i + 1) * 2 * Math.PI) / n;
      face(
        [v, down[j], up[j], up[i]],
        rotate(Math.cos(theta) / norm, slope / norm, Math.sin(theta) / norm),
      );
    });
  }
  finish(pixels, depth, width, scratch, camera);
  for (const [points, paint] of glass) scan(points, width, depth, paint, surface, pixels);
}
export function drawer(canvas) {
  // Scale both dimensions together so the placement overlay stays aligned.
  if (graphicsBudget(navigator, false).limited || window.innerWidth < 640) {
    canvas.width = 630;
    canvas.height = 480;
  }
  const ctx = canvas.getContext('2d');
  const image = ctx.createImageData(canvas.width, canvas.height);
  const depth = new Float32Array(canvas.width * canvas.height);
  const scratch = buffers(depth.length);
  return (parts, camera) => {
    blueprint(parts, image.data, depth, image.width, scratch, camera);
    ctx.putImageData(image, 0, 0);
  };
}
