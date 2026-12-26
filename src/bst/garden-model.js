import { bench, labelledBench } from './bench.js';
const jade = '22815c',
  leaf = '72b540',
  ink = '1c3947',
  clay = 'd16a43',
  gold = 'ffc43b',
  cream = 'fff3df',
  red = 'ec3549',
  violet = 'a055cb';
const { PI, cos, sin } = Math;

function blades(b, x, y, z, r, count) {
  for (let i = 0; i < count; i++) {
    const a = (2 * PI * i) / count;
    b.box(
      x + r * 0.46 * cos(a),
      y + 0.15 * r,
      z - r * 0.46 * sin(a),
      r,
      0.06 * r,
      0.36 * r,
      i % 2 ? jade : leaf,
      1,
      0.3,
      a,
    );
  }
}
function bloom(b, x, y, z, r, color) {
  for (let i = 0; i < 6; i++) {
    const a = (PI * i) / 3;
    b.box(
      x + 0.48 * r * cos(a),
      y,
      z - 0.48 * r * sin(a),
      r,
      0.21 * r,
      0.61 * r,
      color,
      1,
      0.19,
      a,
    );
  }
  b.tube(x, y + 0.11 * r, z, 0.62 * r, 0.33 * r, color === gold ? 'b95016' : gold);
}
function pot(b, x, y, z, h, w, c, slotted = false) {
  b.tube(x, y + h * 0.45, z, w * 0.78, h * 0.9, c, 1.23);
  b.tube(x, y + h * 0.92, z, w, h * 0.16, c);
  b.tube(x, y + h, z, w * 0.87, 0.018, '69392b');
  if (slotted)
    for (let i = 0; i < 12; i++) {
      const a = (i * PI) / 6;
      b.box(
        x + 0.445 * w * cos(a),
        y + h * 0.47,
        z - 0.445 * w * sin(a),
        0.036,
        h * 0.46,
        0.11,
        '482e29',
        -1,
        -0.1,
        a,
      );
    }
}
function chip(b, x, y, z, i, charcoal) {
  b.box(x, y, z, 0.24, 0.13, 0.21, charcoal ? '344854' : 'dc7143', -1, sin(i) * 0.27, i * 2.1);
}
function orchid(b, n, v, p) {
  const { tube, box, tag } = b;
  if (!n) {
    pot(b, -1.9, 0.05, 0, 1.3, 1.52, 'e5a767');
    pot(b, 0, 0.05, 0, 1.3, 1.52, clay, true);
    tube(1.9, 0.95, 0, 1.15, 1.8, '83cbd5', 0.75, 0.45);
    tube(1.9, 1.86, 0, 0.93, 0.11, '92bccc');
    for (let i = 0; i < 3; i++) tag(1.9 * (i - 1), 0.19, 1.21, 'ABC'[i]);
    return;
  }
  if (n === 1) {
    for (let i = -2; i <= 2; i++) {
      const dead = Math.abs(i) === 2;
      const len = dead && v === 2 ? 1 - 0.97 * p : 1;
      box(0.16 * i, 1.15 - len * 0.5, 0, 0.1, len, 0.1, dead ? '874b29' : 'a8c992', 0.76, 0.25 * i);
    }
    blades(b, 0, 1.14, 0, 1.26, 7);
    tube(0, 1.85, 0, 0.08, 1.42, jade);
    bloom(b, 0, 2.58, 0, 0.54, violet);
    return;
  }
  if (n === 2) {
    for (let i = 0; i < 6; i++) {
      const x = ((i % 3) - 1) * 1.7,
        z = i < 3 ? -0.78 : 0.78;
      tube(x, 0.25, z, 1.06, 0.4, cream, 1.16);
      tube(x, 0.46, z, 1.06, 0.035, i < v ? ink : clay);
      for (let j = 0; j < 7; j++) chip(b, x + 0.34 * cos(j), 0.53, z + 0.34 * sin(j), j, i < v);
      chip(b, x, 0.59, z, i, i < v);
    }
    return;
  }
  const k = n === 4 && v === 1 ? p : 0;
  const fill = n === 3 ? v : 4 + Math.floor(2 * k);
  // Cutaway at the fill step exposes the medium and support.
  if (n === 3) {
    tube(0, 0.07, 0, 1.62, 0.06, clay);
    tube(0, 0.74, 0, 1.6, 1.34, 'b5e4eb', 1.27, 0.18);
    for (let i = 0; i < 6; i++)
      box(0.01, 0.22 + i * 0.21, 0.84 + 0.034 * i, 0.28, 0.032, 0.04, ink);
  } else pot(b, 0, 0.05, 0, 1.32, 1.95, clay, true);
  tube(0.33, 1.52, -0.13, 0.055, 2.96, 'a6793c');
  for (let i = 0; i < fill; i++) {
    tube(0, 0.205 + 0.21 * i, 0, 1.46 + 0.05 * i, 0.202, i % 2 ? ink : clay);
    for (let j = 0; j < 13; j++)
      chip(b, 0.61 * cos(j * 2.4), 0.3 + 0.21 * i, 0.61 * sin(j * 2.4), i + j, j % 2);
  }
  if (n === 3) return;
  const y = 1.48 + 0.35 * (1 - k);
  blades(b, 0, y, 0, 1.13, 8);
  tube(0, y + 0.67, 0, 0.075, 1.39, jade);
  for (let i = -1; i <= 1; i++) {
    box(i * 0.26, y + 1.05, 0, 0.048, 0.6, 0.048, jade, 1, -1.1 * i);
    bloom(b, 0.53 * i, y + 1.41 - 0.24 * Math.abs(i), 0, 0.42, i === 0 ? 'e677bc' : violet);
  }
  if (k > 0.36) box(0.165, 2.17, -0.068, 0.47, 0.075, 0.22, 'ffc34e', 1);
  if (k > 0.55 && k < 1)
    for (let i = 0; i < 6; i++)
      tube(-0.53, 1.54 + (((1 - k) * 7 + i * 0.15) % 1), 0.18, 0.072, 0.14, '39c8f2');
  if (k === 1) tube(0, 0.052, 0, 2.08, 0.025, '62d2dc');
}
function specimen(b, x, y, z, h, flower, variant = 0) {
  const { box, tube } = b;
  tube(x, y + h / 2, z, 0.065, h, jade);
  const top = y + h;
  if (flower) {
    for (const i of [-1, 1])
      box(x + 0.216 * i, top, z, 0.87, 0.126, 1.24, i < 0 ? red : 'fc4856', 1, 0.14 * i, -0.39 * i);
    box(x, top + 0.33, z, 0.14, 0.66, 0.14, 'ffdb76', 0.6, -0.26);
    if (variant === 2) tube(x + 0.4, top + 0.115, z, 0.24, 0.046, '924034');
  } else {
    const c = variant === 1 ? 'd9bb35' : '399859';
    box(x, top, z, 0.97, 0.16, 1.65, c, 1, 0.51);
    box(x, top + 0.088, z, 0.032, 0.028, 1.62, 'c5db68', -1, 0.51);
    for (let i = -2; i <= 2; i++)
      for (const j of [-1, 1])
        box(
          x + j * 0.19,
          top + 0.093 + j * 0.11,
          z + i * 0.255,
          0.45,
          0.02,
          0.021,
          'b4d662',
          -1,
          0.51,
          j * 0.45,
        );
    if (variant === 0)
      for (let i = 0; i < 4; i++)
        tube(
          x + 0.21 * cos(i * 3),
          top + 0.14 + 0.12 * cos(i * 3),
          z - 0.47 + i * 0.27,
          0.16,
          0.05,
          '7f4932',
        );
  }
}
function carton(b, x, z, w, d) {
  const { box } = b;
  box(x, 0.14, z, w, 0.18, d, 'c28647');
  box(x, 0.24, z, w - 0.12, 0.025, d - 0.12, cream);
  for (const i of [-1, 1]) {
    box(x, 0.42, z + (i * d) / 2, w, 0.56, 0.07, 'dfaa6b');
    box(x + (i * w) / 2, 0.42, z, 0.08, 0.56, d, 'bf8546');
    for (let j = -2; j <= 2; j++)
      box(x + w * j * 0.15, 0.44, z + i * (d / 2 + 0.039), w * 0.077, 0.12, 0.02, '65412b');
  }
}
function pack(b, n, v, p) {
  if (n === 3) {
    for (let i = 0; i < v; i++) carton(b, 1.14 * (i - (v - 1) / 2), 0, 0.99, 2.12);
    return;
  }
  carton(b, 0, 0, 5.3, 2.55);
  const count = v === 2 ? Math.ceil(p * 5) : 0;
  for (let i = 0; i < count; i++) {
    const d = i % 2 ? 1 : -1,
      z = (i - 2) * 0.465;
    b.box(-0.13 * d, 0.36, z, 4.02, 0.055, 0.06, jade);
    b.box(-2.13 * d, 0.36, z, 0.53, 0.16, 0.16, 'c7d7df');
    b.box(1.93 * d, 0.384, z, 0.91, 0.08, 0.414, red, 1);
    b.box(1.89 * d, 0.45, z, 0.45, 0.067, 0.067, gold);
    b.box(1.93 * d, 0.425, z, 1, 0.228, 0.457, cream, -1, 0, 0, 0.24);
  }
}
function harvest(b, flower, n, v, p) {
  const { tube, box, tag } = b;
  if (n === 0) {
    for (let i = 0; i < 3; i++) {
      const x = 1.86 * (i - 1);
      tube(x, 0.16, 0, 0.76, 0.21, ink);
      specimen(b, x, 0.26, 0, flower && i === 1 ? 0.84 : 1.84, flower, i);
      tag(x, 0.2, 1.13, 'ABC'[i]);
    }
    return;
  }
  if (flower && n >= 3) return pack(b, n, v, p);
  if (!flower && n === 3) {
    for (const side of [-1, 1]) {
      const x = 1.41 * side;
      box(x, 0.25, 0, 2, 0.39, 1.88, ink);
      box(x, 0.458, 0, 1.41, 0.05, 1.57, '91a9ba');
      const h = side < 0 ? 1 : 1 - v / 100;
      tube(x, 0.49 + h * 0.52, 0, 1.2, h, '52995d');
      for (let j = 0; j < 6; j++) tube(x, 0.55 + ((j + 0.5) * h) / 6, 0, 1.22, 0.045, '9ed262');
      blades(b, x, 0.52 + h, 0, 0.72, 5);
    }
    return;
  }
  if (!flower && n === 4) {
    const k = v === 2 ? p : 0;
    tube(0, 0.6, 0, 1.66, 1.11, 'a7dcda', 1, 0.31);
    tube(0, 0.445, 0, 1.53, 0.75, '3ebfc9', 1, 0.48);
    for (const s of [-1, 0, 1])
      specimen(
        b,
        s * 0.41,
        0.18 + 0.78 * Math.max(0, 1 - 2 * k),
        -0.23 * Math.abs(s),
        1.8 + (!s ? 0.4 : 0),
        false,
        2,
      );
    if (k > 0.5) tube(0, 1.18 + (k - 0.5) * 1.46, 0, 1.26, 1.75, 'e2f7ee', 2.06, 0.32);
    return;
  }
  if (flower && n === 2) {
    specimen(b, 0, 0.3, 0, 2.05, true);
    tube(0, 0.24, 0, 0.42, 0.33, cream);
    if (v === 1) tube(0, 0.38, 0, 0.53, 0.7 * p + 0.01, '93d1dd', 0.77, 0.42);
    return;
  }
  const cut = flower ? (v === 2 ? 5 * p : 0) : n === 2 ? v : 0;
  box(0, 0.09, 0, 3.33, 0.08, 1.93, ink);
  box(0, 0.61, 0, 3.28, 0.94, 1.9, '75c8cf', -1, 0, 0, 0.26);
  box(0, 0.51, 0, 3.18, 0.75, 1.8, '40cbe4', -1, 0, 0, 0.38);
  specimen(b, 0, 0.19 + 0.06 * cut, 0, 2.1 - 0.06 * cut, flower, flower ? 0 : 2);
  if (flower || n === 2) {
    const y = 0.19 + cut * 0.06;
    box(0.69, y, 0, 1.43, 0.064, 0.115, 'c7d7df', -1, 0.07);
    box(1.52, y + 0.06, 0, 0.68, 0.16, 0.19, 'f7ae2d');
    if (cut > 0) box(-0.28, 0.17, 0, 0.055, 0.06 * cut, 0.055, jade, 1, PI / 2);
  } else if (v === 1)
    for (let i = 0; i < 8; i++)
      tube(
        0.44 * cos(i * 2),
        0.94 + ((i / 8 + 1 - p) % 1) * 1.31,
        0.41 * sin(i * 2),
        0.078,
        0.14,
        '3cbfe9',
      );
}
function centre(b, n, v, p) {
  const { tube, box, tag } = b;
  if (!n) {
    pot(b, -1.89, 0.05, 0, 1.89, 1.08, '338887');
    pot(b, 0, 0.05, 0, 0.51, 1.73, 'f08d42');
    tube(1.89, 0.75, 0, 0.27, 1.42, '4874a2');
    tube(1.89, 1.51, 0, 0.98, 0.23, '5c8fbe');
    for (let i = 0; i < 3; i++) tag((i - 1) * 1.89, 0.21, 1.15, 'ABC'[i]);
    return;
  }
  for (const s of [-1, 1]) {
    tube(s * 2.05, 0.12, 0, 1.44, 0.136, cream);
    tube(s * 2.05, 0.21, 0, 1.09, 0.05, 'c7d7df');
    for (let i = 0; i < 3; i++)
      box(s * 2.05 + (i - 1) * 0.135, 0.25, 0, 0.08, 0.024, 0.87, 'eb9774', -1, 0, 0.31);
  }
  pot(b, 0, 0.05, 0, 0.61, 1.9, 'df7436');
  box(
    0,
    0.74 + (n === 1 ? 0.95 * (v === 2 ? 1 - p : 1) : 0),
    0,
    1.23,
    0.32,
    1.08,
    n === 1 && v !== 2 ? 'a5c473' : '336950',
  );
  if (n < 2) return;
  const h = 0.66 + (n === 2 ? v : 16) * 0.078;
  for (let j = 0; j < 5; j++) {
    const a = (PI * j) / 2,
      r = j === 4 ? 0 : 0.77,
      y = h - (r ? 0.4 : 0);
    const len = Math.hypot(r, y - 0.74);
    box(
      0.5 * r * cos(a),
      (y + 0.74) / 2,
      -0.5 * r * sin(a),
      0.054,
      len,
      0.054,
      jade,
      1,
      -Math.atan2(r, y - 0.74),
      a,
    );
    bloom(b, r * cos(a), y, -r * sin(a), r ? 0.405 : 0.533, gold);
  }
  if (n > 3 || v === 1) blades(b, 0, 0.81, 0, n === 3 ? 0.24 + 1.15 * p : 1.39, 13);
  if (n === 4 && v === 2)
    for (let i = 0; i < Math.ceil(4 * p); i++) {
      const a = (PI * (i + 0.5)) / 2;
      box(0.45 * cos(a), 1.05, -0.45 * sin(a), 0.051, 1.08, 0.051, jade, 1, -0.985, a);
      bloom(b, 0.91 * cos(a), 1.36, -0.91 * sin(a), 0.357, violet);
    }
}

function garden(b, n, v, p) {
  const { box, tube, tag } = b;
  box(0, 0.073, 0, 5.96, 0.075, 3.26, '9cc776');
  box(0, 0.125, 1.444, 5.96, 0.025, 0.39, '596677');
  for (let i = -5; i <= 5; i++) box(i * 0.53, 0.145, 1.45, 0.3, 0.012, 0.024, cream);
  // House, east window, door, driveway and retained shade tree.
  box(0, 0.6, -0.57, 1.84, 0.96, 1.15, cream);
  for (const s of [-1, 1]) {
    box(0.5 * s, 1.285, -0.57, 1.174, 0.113, 1.4, 'c45131', -1, -0.43 * s);
    box(0.576 * s, 0.679, 0.023, 0.39, 0.42, 0.062, '3c8198');
    box(0.576 * s, 0.679, 0.056, 0.045, 0.42, 0.023, cream);
  }
  // Kitchen window facing the edible border.
  box(0, 0.69, -1.157, 0.83, 0.41, 0.05, '3c8198');
  box(0, 0.69, -1.19, 0.045, 0.41, 0.022, cream);
  box(0, 0.469, -1.19, 0.93, 0.061, 0.11, 'd08442');
  box(0, 0.474, 0.03, 0.39, 0.731, 0.064, '8a5130');
  box(0.94, 0.679, -0.63, 0.055, 0.44, 0.61, '3c8198');
  box(1.58, 0.126, 0.128, 0.714, 0.03, 2.24, 'd4c5a6');
  tube(-2.21, 0.922, -0.58, 0.18, 1.61, '855632', 0.63);
  for (let i = 0; i < 7; i++) {
    const x = -2.21 + 0.339 * cos(i),
      z = -0.58 + 0.334 * sin(i),
      y = 1.57 + 0.17 * sin(i * 2);
    tube(x, y, z, 0.89, 0.74, i % 2 ? '479446' : '68ad4a', 0.68);
  }
  tube(-2.2, 2.01, -0.58, 0.95, 0.5, '84bd45', 0.52);
  if (!n) {
    tag(-2.17, 0.28, 0.36, 'A');
    tag(0, 0.31, 0.34, 'B');
    tag(1.58, 0.21, 0.78, 'C');
  }
  if (n > 0 || v === 0) {
    for (const x of [-2.49, -1.89]) box(x, 0.245, 0.19, 0.07, 0.27, 0.23, ink);
    for (let i = 0; i < 3; i++) box(-2.19, 0.4, 0.09 + 0.096 * i, 0.89, 0.046, 0.077, 'd08442');
    box(-2.19, 0.514, 0.048, 0.89, 0.24, 0.06, 'a86030');
  }
  const length = n === 1 ? v : n > 1 ? 6 : 0;
  for (let i = 0; i < length; i++) box(0, 0.164, 1.144 - i * 0.196, 0.441, 0.057, 0.16, 'f4dcb2');
  if (n > 2 || (n === 2 && v === 1)) {
    for (let i = 0; i < 8; i++)
      box(-1.9 + 0.204 * i, 0.127, 0.807, 0.204, 0.027, 0.694, i % 2 ? '84c952' : '7dbf4e');
    for (let j = 0; j < 13; j++)
      box(
        -2.82,
        0.14 + 0.16 * (n === 2 ? p : 1),
        -1.42 + 0.21 * j,
        0.231,
        0.32 * (n === 2 ? p : 1) + 0.007,
        0.206,
        '337541',
      );
  }
  if (n > 3 || (n === 3 && v === 2)) {
    for (let j = 0; j < 10; j++) {
      const x = -1.28 + 0.266 * j;
      box(x, 0.147, -1.412, 0.268, 0.079, 0.329, '8c4f35');
      blades(b, x, 0.23, -1.412, 0.17 * (n === 3 ? p : 1) + 0.01, 5);
    }
  }
  if (n === 4 && v === 1) {
    for (let i = 0; i < Math.ceil(p * 17); i++) {
      const x = i < 9 ? -2.59 + i * 0.253 : 2.43,
        z = i < 9 ? 1.148 : -1.18 + 0.292 * (i - 9);
      tube(x, 0.26, z, 0.036, 0.29, jade);
      bloom(b, x, 0.42, z, 0.148, [red, gold, violet][i % 3]);
    }
  }
}
export function gardenModel(id, n = 0, v = -1, angle = 0, p = 1) {
  // Turn to the back of the house for the kitchen beds.
  const b = bench(angle + 0.42 + (id === 46 && n === 3 ? PI : 0));
  if (id === 42) orchid(b, n, v, p);
  else if (id <= 44) harvest(b, id === 44, n, v, p);
  else if (id === 45) centre(b, n, v, p);
  else garden(b, n, v, p);
  const result = labelledBench(b);
  if (id === 46) {
    const leaders = result.lettering;
    const [x, y] = b.projectPoint(0, 0, 0),
      [nx, ny] = b.projectPoint(0, 0, -1);
    const heading = Math.atan2(ny - y, nx - x);
    result.lettering = (canvas) => {
      leaders?.(canvas);
      const ctx = canvas.getContext('2d');
      ctx.save();
      ctx.scale(canvas.width / 840, canvas.height / 640);
      ctx.translate(89, 115);
      ctx.fillStyle = '#15374a';
      ctx.font = 'bold 28px sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText('N', 51 * cos(heading), 51 * sin(heading) + 10);
      ctx.rotate(heading);
      for (const color of ['#176d5c', '#98b3be']) {
        ctx.fillStyle = color;
        ctx.beginPath();
        ctx.moveTo(35, 0);
        ctx.lineTo(0, -11);
        ctx.lineTo(0, 11);
        ctx.fill();
        ctx.rotate(PI);
      }
      ctx.restore();
    };
  }
  return result;
}
