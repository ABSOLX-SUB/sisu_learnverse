import { bench, labelledBench } from '../bst/bench.js';
import { floor, tiles, rim, radius, height, volume, tileArea, wall, base } from './area.js';
const dark = '1c3954',
  white = 'f8fbfc',
  teal = '109e99',
  amber = 'ffaf35',
  blue = '3676c9',
  silver = 'b9d6d7',
  copper = 'd97736';
const { PI, cos, sin } = Math;

function tileRoom(b, n, v, p) {
  const { box } = b;
  const w = n === 0 ? v : floor.length;
  const s = 0.76,
    x0 = (-w * s) / 2,
    z0 = -2 * s;
  const removed = n >= 2 || (n === 1 && v === 1 && p >= 0.98);
  const laid = n === 3 ? Math.round(v * p) : n === 4 ? v : 0;
  // The guide's missing corner occupies the last four columns of the last two rows.
  for (let z = 0; z < 4; z++)
    for (let x = 0; x < w; x++) {
      const notch = n > 0 && z === 3 && x >= 4;
      if (notch && removed) continue;
      const cut = notch && v === 1 && n === 1 ? p : 0;
      const X = x0 + s * (x + 0.5),
        Z = z0 + s * (z + 0.5);
      box(
        X,
        0.106 + cut * 0.54,
        Z + cut * 0.71,
        s - 0.012,
        0.128,
        s - 0.012,
        notch
          ? amber
          : n === 2 && x === 2 && z === 2
            ? 'ffd16c'
            : (x + z) % 2
              ? 'bfd7e0'
              : 'cfe5e8',
      );
    }
  // Low walls and a window frame keep the plan visible from above.
  box(x0 - 0.04, 0.53, 0, 0.09, 0.95, 4 * s + 0.1, white);
  box(0, 0.37, z0 - 0.04, w * s, 0.63, 0.1, white);
  for (const side of [-1, 1]) {
    box(side * w * s * 0.375, 0.913, z0 - 0.04, w * s * 0.25, 0.52, 0.1, white);
    box(side * w * s * 0.25, 0.92, z0 - 0.04, 0.05, 0.55, 0.12, teal);
  }
  box(0, 1.19, z0 - 0.04, w * s, 0.064, 0.14, teal);
  box(0, 0.927, z0 - 0.04, 0.046, 0.54, 0.12, teal);
  box(x0 - 0.04, 1.01, 0, 0.12, 0.06, 4 * s + 0.1, teal);
  const tile = (x, z, y, c) => box(x, y, z, s / 2 - 0.012, 0.054, s / 2 - 0.012, c);
  if (n === 2 && v === 2)
    for (let i = 0; i < Math.ceil(4 * p); i++)
      tile(x0 + ((4.5 + (i % 2)) * s) / 2, z0 + ((4.5 + Math.floor(i / 2)) * s) / 2, 0.2, teal);
  let index = 0;
  for (let z = 0; z < 8; z++)
    for (let x = 0; x < 12; x++) {
      if (z >= 6 && x >= 8) continue;
      if (index++ < laid)
        tile(
          x0 + ((x + 0.5) * s) / 2,
          z0 + ((z + 0.5) * s) / 2,
          0.2,
          (x + z) % 2 ? '16887f' : '40b6aa',
        );
    }
  for (let i = 0; i < laid - tiles; i++) tile(2.65, 1.04, 0.084 + 0.057 * i, amber);
}

function can(b, n, v, p) {
  const { box, tube, tag } = b;
  if (n === 0) {
    let x = -2.86;
    for (const [i, width] of [11, rim, 28].entries()) {
      const w = width * 0.085;
      tube(x + w / 2, 0.095, -0.72, 0.595, 0.084, amber);
      box(x + w / 2, 0.086, 0.21, w, 0.08, 0.85, i === v ? teal : '4c95cc');
      for (const side of [-1, 1])
        box(x + w / 2 + side * (w / 2 - 0.017), 0.136, 0.21, 0.034, 0.02, 0.85, amber);
      tag(x + w / 2, 0.17, 1.21, 'ABC'[i]);
      x += w + 0.27;
    }
    return;
  }
  const scale = 0.218,
    h = height * scale,
    r = radius * scale;
  // Constant arc length. Each facet follows the tangent at its midpoint.
  const arc = n === 1 ? (v * p * PI) / 180 : 2 * PI,
    N = 48,
    step = arc / N;
  const R = arc ? (rim * scale) / arc : 0;
  const y0 = 0.15;
  for (let i = 0; i < N; i++) {
    const a = (i + 0.5 - N / 2) * step;
    const x = arc ? R * sin(a) : ((i + 0.5) / N - 0.5) * rim * scale;
    const z = arc ? -R * (cos(a) - 0.5 * (1 + cos(arc / 2))) : 0;
    const colour = i === 0 || i === N - 1 ? amber : i % 6 === 0 ? '398b96' : '45adb2';
    box(x, y0 + h / 2, z, (rim * scale) / N + 0.003, h, 0.036, colour, -1, 0, -a);
    for (const y of [y0, y0 + h])
      box(x, y, z, (rim * scale) / N + 0.004, 0.047, 0.055, silver, -1, 0, -a);
  }
  if (n >= 2) {
    const k = n === 2 ? (v === 2 ? p : 0) : 1;
    tube(-1.92 * (1 - k), 0.102, 0, r * 2, 0.09, copper);
  }
  if (n === 4 && v === 2) {
    // Stacked frusta trace the curved lid without a second flat disc.
    for (let j = 0; j < 14; j++) {
      const y = j / 14,
        d = 2 * r * Math.sqrt(1 - y * y),
        next = 2 * r * Math.sqrt(1 - ((j + 1) / 14) ** 2);
      tube(0, y0 + h + (y + 1 / 28) * r + 0.64 * (1 - p), 0, d, r / 14, amber, next / d);
    }
  }
}
function tank(b, n, v, p) {
  const { box, tube } = b;
  if (n === 4) {
    // Build the annulus from radial strips, with an open bore through the full height.
    const s = 0.292,
      inner = s * v * p,
      outer = 3 * s;
    if (!inner) tube(0, 1.51, 0, 2 * outer, 10 * s, blue);
    else
      for (let i = 0; i < 48; i++) {
        const a = (2 * PI * i) / 48;
        for (let j = 0; j < 4; j++) {
          const dr = (outer - inner) / 4,
            r = inner + (j + 0.5) * dr;
          box(
            r * sin(a),
            1.51,
            r * cos(a),
            2 * (r + dr / 2) * Math.tan(PI / 48),
            10 * s,
            dr + 0.002,
            j === 0 ? dark : blue,
            -1,
            0,
            a,
          );
        }
      }
    return;
  }
  const depth = n === 0 ? 0 : n === 2 ? 6 : v * p;
  const x = -0.53;
  box(x, 0.145, 0, 4.25, 0.19, 2.25, dark);
  for (const i of [-1, 1]) {
    box(x + i * 1.996, 1.05, 0, 0.035, 1.6, 2, '9fdaeb', -1, 0, 0, 0.2);
    box(x, 1.05, i, 4, 1.6, 0.035, '9fdaeb', -1, 0, 0, 0.16);
    box(x, 1.88, i, 4.09, 0.065, 0.065, silver);
    box(x + 2 * i, 1.88, 0, 0.065, 0.065, 2.06, silver);
    for (const j of [-1, 1]) box(x + 2 * i, 1.05, j, 0.06, 1.62, 0.06, silver);
  }
  if (depth > 0) {
    box(x, 0.25 + 0.1 * depth, 0, 3.94, 0.2 * depth, 1.94, '159cd1');
    box(x, 0.25 + 0.2 * depth, 0, 3.94, 0.018, 1.94, '42cce8');
  }
  for (let i = 0; i <= 8; i++)
    box(1.21, 0.25 + i * 0.2, 1.038, i % 2 ? 0.16 : 0.29, 0.028, 0.035, i === 6 ? amber : dark);
  if (n !== 0) box(x, 1.45, 1.036, 3.39, 0.025, 0.024, amber);
  tube(2.29, 0.7, 0, 0.76, 1.31, '93d0e5', 1.26, 0.4);
  tube(2.29, 1.37, 0, 0.99, 0.049, teal);
  tube(2.29, 0.587, 0, 0.73, 1.056, '159cd1', 1.23);
  for (let i = 0; i < 5; i++) box(2.29, 0.32 + i * 0.2, 0.424 + 0.017 * i, 0.22, 0.027, 0.04, dark);
}
export function areaModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.36);
  if (id === 'tiles') tileRoom(b, n, v, p);
  else if (id === 'sheet') can(b, n, v, p);
  else tank(b, n, v, p);
  const result = labelledBench(b);
  // Dimension lines sit outside the front elevation. Hide them while inspecting the back.
  if (Math.cos(angle) > 0.99 && !result.pins.length) {
    result.lettering = (canvas) => {
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.font = '600 26px Arial,sans-serif';
      ctx.lineWidth = 3;
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      function dimension(from, to, text) {
        const [x, y] = b.projectPoint(...from),
          [u, w] = b.projectPoint(...to);
        const a = Math.atan2(w - y, u - x),
          dx = 9 * Math.sin(a),
          dy = 9 * Math.cos(a);
        ctx.strokeStyle = '#164658';
        ctx.fillStyle = '#164658';
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(u, w);
        for (const [i, j] of [
          [x, y],
          [u, w],
        ]) {
          ctx.moveTo(i - dx, j + dy);
          ctx.lineTo(i + dx, j - dy);
        }
        ctx.stroke();
        const width = ctx.measureText(text).width + 22,
          cx = (x + u) / 2,
          cy = (y + w) / 2;
        ctx.beginPath();
        ctx.roundRect(cx - width / 2, cy - 20, width, 40, 9);
        ctx.fill();
        ctx.fillStyle = 'white';
        ctx.fillText(text, cx, cy + 1);
      }
      if (id === 'tiles' && n < 3) {
        const length = n === 0 ? v : 6,
          half = length * 0.38;
        dimension([-half, 0.16, 2.12], [half, 0.16, 2.12], length + ' m');
        dimension([half + 0.45, 0.16, -1.52], [half + 0.45, 0.16, 1.52], '4 m');
      }
      if (id === 'sheet' && n > 0) {
        const x = n === 1 ? 2.86 : 1.56;
        dimension([x, 0.15, 0], [x, 2.33, 0], '10 cm');
      }
      if (id === 'tank') {
        if (n === 4) dimension([1.55, 0.05, 0], [1.55, 2.97, 0], '10 cm');
        else {
          dimension([-2.53, 0.25, 1.87], [1.47, 0.25, 1.87], '20 cm');
          dimension([-2.99, 0.25, 1], [-2.99, 1.85, 1], '8 cm');
        }
      }
      ctx.restore();
    };
  }
  return result;
}
export function areaView(id, n, v, t, course) {
  const q = course.steps[n];
  const show = (...pairs) => ({
    title: q.label,
    content: pairs
      .map(([caption, value]) => '<span>' + caption + '<b>' + value + '</b></span>')
      .join(''),
  });
  if (id === 'tiles') {
    if (n === 0)
      return show(
        [t('Length', 'දිග'), v + ' m'],
        [t('Width', 'පළල'), '4 m'],
        [t('Area', 'වර්ගඵලය'), v * 4 + ' m²'],
      );
    if (n === 1) return show([t('Room', 'කාමරය'), '6 × 4 m'], [t('Corner', 'මුල්ල'), '2 × 1 m']);
    if (n === 2) return show([t('Tile', 'උළුව'), '0.5 × 0.5 m'], [t('Square', 'කොටුව'), '1 × 1 m']);
    return show(
      [t('Covered', 'වැසූ ප්‍රමාණය'), Math.min(tiles, v) * tileArea + ' m²'],
      [t('Laid', 'ඇල්ලූ උළු'), Math.min(v, tiles)],
      [t('Spare', 'අමතර උළු'), Math.max(v - tiles, 0)],
    );
  }
  if (id === 'sheet') {
    if (n === 0)
      return show(
        [t('Radius', 'අරය'), radius + ' cm'],
        ['π', '22/7'],
        [t('Selected', 'තේරීම'), v < 0 ? '—' : 'ABC'[v]],
      );
    if (n === 1) return show([t('Sheet', 'තහඩුව'), '22 × 10 cm'], [t('Bend', 'නැමීම'), v + '°']);
    if (n === 2) return show([t('Radius', 'අරය'), '3.5 cm'], [t('Base', 'පාදම'), 'πr²']);
    return show(
      [t('Wall', 'බිත්තිය'), wall + ' cm²'],
      [t('Base', 'පාදම'), base + ' cm²'],
      ...(n === 4 ? [[t('Dome', 'පියන'), v === 2 ? 2 * base + ' cm²' : '2πr²']] : []),
    );
  }
  if (n === 4)
    return show(
      [t('Outer', 'පිටත අරය'), '3 cm'],
      [t('Inner', 'ඇතුළත අරය'), v + ' cm'],
      [t('Length', 'දිග'), '10 cm'],
    );
  if (n === 0)
    return show(
      [t('Length', 'දිග'), '20 cm'],
      [t('Width', 'පළල'), '10 cm'],
      [t('Height', 'උස'), '8 cm'],
    );
  const depth = n === 2 ? 6 : v;
  return show(
    [t('Depth', 'ගැඹුර'), depth + ' cm'],
    [t('Volume', 'පරිමාව'), volume(depth) + (n === 3 ? ' mL' : ' cm³')],
    [t('Cup', 'කෝප්පය'), '200 mL'],
  );
}

export function campusModel(angle = 0, exhibits) {
  const b = bench(angle + 0.12, true);
  const { box, tube, tag } = b;
  box(0, -0.28, 0, 6.18, 0.46, 4.55, '855532');
  box(0, -0.04, 0, 6.2, 0.18, 4.57, '91bc65');
  box(0, 0.063, 0, 6.2, 0.025, 0.63, '516070');
  box(0, 0.064, 1.23, 0.65, 0.027, 1.94, '516070');
  for (let i = -7; i <= 7; i++) if (i) box(i * 0.412, 0.083, 0, 0.21, 0.012, 0.023, white);
  for (let i = 1; i <= 4; i++) box(0, 0.083, i * 0.45, 0.023, 0.01, 0.21, white);
  for (const [x, z] of [
    [-2.8, -1.88],
    [-2.34, -1.93],
    [-2.85, -1.33],
    [2.86, -1.89],
    [2.8, 0.6],
    [2.83, 1.99],
    [-2.81, 2],
    [0.7, 1.87],
    [0.99, 1.92],
    [-0.61, 1.84],
  ]) {
    tube(x, 0.275, z, 0.083, 0.44, '956336');
    tube(x, 0.55, z, 0.39, 0.58, '33814b', 0.19);
    tube(x, 0.76, z, 0.294, 0.52, '64a645', 0.04);
  }
  // Three full-scale exhibits on the same site, in lesson order.
  function exhibit(model, x, z, k, y, label) {
    const mini = bench(0.18, true);
    model(mini);
    for (const [a, h, c, w, H, d, col, top, r, tilt, opacity] of mini.parts)
      box(
        x + a * k,
        0.148 + (h - 0.18) * k,
        z + c * k,
        w * k,
        H * k,
        d * k,
        col,
        top,
        tilt,
        r,
        opacity,
      );
    tag(x, y, z, label);
  }
  for (const x of [-1.55, 1.55]) box(x, 0.1, 1.19, 2.12, 0.095, 1.52, 'dbdfd2');
  box(0, 0.1, -1.27, 2.53, 0.095, 1.63, 'dbdfd2');
  if (exhibits) {
    exhibit((m) => exhibits[0](m, 1, 10, 1), -1.55, 1.2, 0.39, 1.03, '1');
    exhibit((m) => exhibits[1](m, 1, 6, 1), 0, -1.23, 0.44, 1.19, '2');
    exhibit((m) => exhibits[2](m, 0, 0, 0.25), 1.56, 1.19, 0.35, 1.19, '3');
  } else {
    exhibit((m) => tileRoom(m, 3, 66, 1), -1.55, 1.2, 0.414, 0.99, '1');
    exhibit((m) => can(m, 4, 2, 1), 0, -1.23, 0.615, 2.34, '2');
    exhibit((m) => tank(m, 1, 6, 1), 1.56, 1.19, 0.36, 1.12, '3');
  }
  for (const i of [-1, 1]) {
    box(i * 1.95, 0.54, -1.08, 0.89, 0.98, 1.12, white);
    box(i * 1.95, 1.05, -1.08, 1.01, 0.14, 1.23, teal);
    for (let j = -1; j <= 1; j++) box(i * 1.95 + j * 0.232, 0.66, -0.51, 0.157, 0.41, 0.033, dark);
    box(i * 1.95, 0.28, -0.5, 0.67, 0.23, 0.05, silver);
    tube(i * 1.95, 1.19, -1.06, 0.455, 0.17, silver);
    tube(i * 1.95, 1.29, -1.06, 0.34, 0.05, dark);
  }
  return labelledBench(b);
}
