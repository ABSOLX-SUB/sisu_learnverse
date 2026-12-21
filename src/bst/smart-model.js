import { bench } from './bench.js';
import { watering } from './smart-course.js';

const ink = '19344b',
  steel = '91a9ba',
  silver = 'c7d7df',
  red = 'db4643',
  teal = '128675',
  gold = 'ffbf38',
  mint = '43edb3',
  blue = '1981bb',
  white = 'f5f5e9';
function led(b, x, y, z, on) {
  const { tube } = b;
  for (const d of [-0.114, 0.114]) tube(x + d, y + 0.202, z, 0.058, 0.44, steel);
  const col = on ? '25e88f' : '436773';
  tube(x, y + 0.39, z, 0.535, 0.092, on ? mint : ink);
  tube(x, y + 0.612, z, 0.459, 0.37, col);
  tube(x, y + 0.848, z, 0.459, 0.106, col, 0.73);
  tube(x, y + 0.928, z, 0.335, 0.069, on ? '94ffd5' : col, 0.36);
  if (on) {
    for (const d of [-1, 1])
      b.box(x + d * 0.293, y + 1.014, z, 0.038, 0.178, 0.045, gold, -1, -d * 0.52);
    tube(x, y + 1.129, z, 0.041, 0.149, gold);
  }
}
function resistor(b, x, z, high, active, p) {
  if (active)
    for (let i = 0; i < 3; i++)
      b.tube(x - 0.58 + 1.16 * ((p + i / 3) % 1), 0.911, z, 0.084, 0.076, gold);
  const bar = (dx, d, len, c) => b.box(x + dx, 0.693, z, d, len, d, c, 1, Math.PI / 2);
  bar(0, 0.061, 1.94, silver);
  bar(0, 0.314, 1.17, 'efd499');
  for (const d of [-1, 1]) {
    bar(0.49 * d, 0.37, 0.22, 'efc386');
    b.tube(x + 0.92 * d, 0.52, z, 0.06, 0.36, steel);
  }
  ['7d4627', '132234', high ? 'f28220' : red, 'c29436'].forEach((c, i) =>
    bar([-0.34, -0.155, 0.035, 0.34][i], 0.331, 0.089, c),
  );
}
function trace(b, points, color, active, p) {
  for (let i = 1; i < points.length; i++) {
    const [x, z] = points[i - 1],
      [x2, z2] = points[i],
      dx = x2 - x,
      dz = z2 - z;
    b.box(x + dx / 2, 0.397, z + dz / 2, Math.abs(dx) + 0.074, 0.071, Math.abs(dz) + 0.074, color);
    if (!active) continue;
    const count = Math.ceil(Math.hypot(dx, dz) / 0.41);
    for (let j = 0; j < count; j++) {
      const a = ((j + p * 3) % count) / count;
      b.tube(x + a * dx, 0.461, z + a * dz, 0.089, 0.055, gold);
    }
  }
}
function contacts(b, x, z, width) {
  for (const side of [-1, 1]) {
    const px = x + side * width;
    b.tube(px, 0.582, z, 0.153, 0.26, steel);
    b.tube(px, 0.795, z, 0.192, 0.28, side < 0 ? red : ink);
    b.tube(px, 0.952, z, 0.208, 0.064, silver);
  }
}
function circuit(b, mixed, n, v, p) {
  const { box, tube, tag } = b;
  const measuring = n === 4 && v >= 0,
    focus = measuring ? Math.floor(v / 2) : n === 0 ? v : -1;
  const powered = n > 0 || v === 1;
  const z = mixed ? 0.535 : -0.25,
    split = mixed ? -0.196 : z;
  // Insulated supply with separate terminals and the breadboard contact rows.
  box(-2.314, 0.774, 0, 1.029, 1.427, 1.39, ink);
  box(-2.314, 1.313, 0, 1.035, 0.306, 1.399, 'd17d36');
  box(-2.314, 1.515, 0, 1.051, 0.088, 1.42, steel);
  for (const s of [-1, 1]) {
    tube(-2.314, 1.633, 0.406 * s, 0.303, 0.182, s < 0 ? red : ink);
    box(-2.314, 1.769, 0.406 * s, 0.623, 0.087, 0.086, s < 0 ? red : ink);
    box(-1.988, 1.081, 0.406 * s, 0.093, 1.48, 0.093, s < 0 ? red : ink);
    box(-1.797, 0.395, 0.406 * s, 0.399, 0.087, 0.091, s < 0 ? red : ink);
    box(-2.314, 1.815, 0.404 * s, 0.168, 0.02, 0.035, white);
    if (s < 0) box(-2.314, 1.815, 0.404 * s, 0.034, 0.02, 0.145, white);
  }

  box(0.536, 0.195, 0, 4.583, 0.27, 2.964, white);
  for (let i = 0; i < 21; i++)
    for (const row of [-1.102, -0.603, 0.205, 0.941])
      box(-1.479 + 0.198 * i, 0.339, row, 0.072, 0.012, 0.061, '849eaa');
  box(0.536, 0.34, -1.326, 4.338, 0.023, 0.034, red);
  box(0.536, 0.34, 1.342, 4.338, 0.023, 0.034, blue);
  trace(
    b,
    [
      [-1.6, -0.406],
      [-1.6, split],
      [-1.411, split],
    ],
    red,
    powered && n === 1,
    p,
  );
  trace(
    b,
    [
      [0.429, split],
      [0.54, split],
    ],
    red,
    n === 1,
    p,
  );
  resistor(b, -0.491, split, false, n === 1, p);
  if (mixed) {
    trace(
      b,
      [
        [0.54, split],
        [0.54, -0.904],
        [0.597, -0.904],
      ],
      teal,
      n === 1,
      p,
    );
    trace(
      b,
      [
        [2.437, -0.904],
        [2.492, -0.904],
        [2.492, split],
      ],
      teal,
      n === 1,
      p,
    );
    resistor(b, 1.517, -0.904, true, n === 1, p);
  }
  trace(
    b,
    [
      [0.54, split],
      [0.54, z],
      [1.403, z],
    ],
    teal,
    n === 1,
    p,
  );
  led(b, 1.517, 0.392, z, powered);
  trace(
    b,
    [
      [1.631, z],
      [2.492, z],
      [2.492, 1.145],
      [-1.585, 1.145],
      [-1.585, 0.406],
    ],
    ink,
    n === 1,
    p,
  );
  if (mixed)
    trace(
      b,
      [
        [2.492, split],
        [2.492, z],
      ],
      ink,
      n === 1,
      p,
    );
  for (const x of [0.54, 2.492]) tube(x, 0.457, split, 0.161, 0.106, gold);
  const slots = mixed
    ? [
        [-0.491, split, 0.924],
        [1.517, -0.904, 0.924],
        [1.517, z, 0.35],
      ]
    : [
        [-2.314, 0, 0.32],
        [-0.491, split, 0.924],
        [1.517, z, 0.35],
      ];
  slots.forEach(([x, d, w], i) => {
    const battery = !mixed && i === 0;
    if (n === 0 || n === 4) {
      if (mixed && i === 1) tag(x, 1.68, d, 'B');
      else tag(x, battery ? 0.476 : 0.31, i === 2 ? 1.51 : d + 0.822, 'ABC'[i]);
    }
    if (focus === i) {
      if (battery) box(x, 0.179, 0, 1.211, 0.14, 1.58, gold);
      else box(x, 0.357, d, 2 * w + 0.178, 0.026, 0.426, gold);
      if (measuring && v % 2 === 0) {
        if (battery)
          for (const side of [-1, 1])
            tube(x, 2.01, 0.406 * side, 0.139, 0.375, side < 0 ? red : ink);
        else contacts(b, x, d, i === 2 ? 0.114 : w);
      }
      if (measuring && v % 2 === 1) {
        // Inline ammeter on the selected path, before the junction or inside the branch.
        const sx = battery ? -0.77 : i === 2 ? 0.941 : mixed && i === 1 ? 0.54 : -1.6;
        const sz = battery ? 1.145 : mixed && i === 1 ? -0.55 : d;
        tube(sx, 0.493, sz, 0.345, 0.228, ink);
        tube(sx, 0.62, sz, 0.298, 0.038, gold);
      }
    }
  });
}
export function sensorValue(n, v) {
  return n === 3 || n === 4 ? v : 740;
}
function controller(b, n, v, p) {
  const { box, tube, tag } = b;
  const on = n === 5 ? v === 2 : watering(sensorValue(n, v));
  // Soil bed and fork sensor.
  box(-1.825, 0.346, -0.058, 1.935, 0.57, 2.31, 'ab6237');
  box(-1.825, 0.636, -0.058, 1.79, 0.058, 2.206, on ? '64432e' : '96643e');
  for (const s of [-1, 1]) {
    box(-1.825 + s * 0.934, 0.651, -0.058, 0.107, 0.138, 2.404, 'd08442');
    box(-1.825, 0.651, -0.058 + s * 1.131, 1.895, 0.138, 0.112, 'd08442');
    tube(-2.215 + s * 0.086, 0.946, 0.549, 0.057, 0.696, steel);
  }
  box(-2.215, 1.422, 0.549, 0.44, 0.468, 0.117, n === 0 && v === 0 ? gold : teal);
  box(-2.215, 1.442, 0.62, 0.227, 0.218, 0.051, ink);
  for (const [x, z, h] of [
    [-2.163, -0.57, 1],
    [-1.44, 0.285, 0.714],
  ]) {
    tube(x, 0.673, z, 0.609, 0.027, on ? '473a30' : '83542c');
    tube(x, 0.673 + h / 2, z, 0.079, h, '35824a');
    for (const s of [-1, 1]) {
      box(x + 0.202 * s, 0.677 + h * 0.741, z, 0.533, 0.089, 0.329, '48a145', -1, 0.571 * s);
      box(x + 0.124 * s, 0.693 + h, z, 0.337, 0.071, 0.195, '8fbd3a', -1, 0.826 * s);
    }
  }
  // Simulated water delivery is a visualisation of the LED command.
  tube(-1.178, 1.508, -0.924, 0.128, 1.718, blue);
  box(-1.523, 2.35, -0.924, 0.834, 0.141, 0.14, blue);
  tube(-1.89, 2.201, -0.924, 0.246, 0.251, ink);
  if (on)
    for (let i = 0; i < 7; i++) {
      const f = (i / 7 + p * 1.7) % 1;
      tube(-1.89 + Math.sin(i * 2.42) * f * 0.17, 2.015 - f * 1.31, -0.924, 0.076, 0.123, '20b6ee');
    }
  // Controller, headers, A5 signal trace and D6 indicator.
  box(0.531, 0.21, -0.166, 2.1, 0.192, 2.36, ink);
  box(0.531, 0.347, -0.166, 2.14, 0.096, 2.381, n === 0 && v === 1 ? gold : teal);
  box(0.57, 0.471, -0.14, 1.092, 0.154, 0.488, ink);
  for (let i = 0; i < 8; i++)
    for (const s of [-1, 1]) {
      box(0.096 + i * 0.134, 0.455, -0.14 + s * 0.303, 0.053, 0.087, 0.119, steel);
      box(-0.19 + i * 0.21, 0.461, -0.14 + s * 0.89, 0.153, 0.148, 0.165, ink);
      tube(-0.19 + i * 0.21, 0.543, -0.14 + s * 0.89, 0.049, 0.051, steel);
    }
  box(-0.402, 0.531, -0.458, 0.511, 0.271, 0.562, silver);
  box(1.321, 0.46, 0.326, 0.177, 0.131, 0.166, on ? mint : gold);
  box(2.243, 0.197, 0.079, 0.976, 0.279, 1.432, white);
  led(b, 2.243, 0.35, 0.144, on);
  trace(
    b,
    [
      [-2.215, 1.356],
      [-0.19, 1.356],
      [-0.19, 0.75],
    ],
    n === 1 ? gold : blue,
    n === 1,
    p,
  );
  box(-2.215, 1.204, 1.356, 0.074, 1.652, 0.071, blue);
  box(-2.215, 1.997, 0.964, 0.079, 0.067, 0.838, blue);
  box(-2.215, 1.798, 0.549, 0.074, 0.472, 0.078, blue);
  trace(
    b,
    [
      [1.28, -1.03],
      [2.129, -1.03],
      [2.129, 0.144],
    ],
    n === 2 ? gold : red,
    on,
    p,
  );
  // Current-limiting resistor on the indicator module.
  box(2.129, 0.416, -0.528, 0.172, 0.489, 0.172, 'efd499', 1, Math.PI / 2, Math.PI / 2);
  for (const [k, col] of [red, red, '7d4627', gold].entries())
    box(2.129, 0.416, -0.669 + k * 0.084, 0.19, 0.038, 0.19, col, 1, Math.PI / 2, Math.PI / 2);
  trace(
    b,
    [
      [2.357, 0.144],
      [2.357, 0.75],
      [1.28, 0.75],
    ],
    ink,
    on,
    p,
  );
  if (n === 0) {
    tag(-2.215, 0.733, 1.11, 'A');
    tag(0.547, 0.27, 1.155, 'B');
    tag(2.247, 0.26, 1.162, 'C');
  }
}
export function smartModel(id, n = 0, v = -1, angle = 0, p = 1) {
  const b = bench(angle + 0.421);
  if (id === 41) controller(b, n, v, p);
  else circuit(b, id === 40, n, v, p);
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
