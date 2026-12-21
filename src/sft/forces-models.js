import { bench, labelledBench } from '../bst/bench.js';
const { PI, sin, cos, atan2, hypot } = Math;
const navy = '193954',
  teal = '0e9387',
  gold = 'ffb42d',
  blue = '2776cf',
  red = 'df5846',
  steel = '91a9ba',
  white = 'f8fcfd',
  wood = 'd08442';
const degrees = PI / 180;
export function flight(force, time) {
  const mass = 0.5,
    acceleration = force / mass,
    velocity = acceleration * time;
  return { acceleration, velocity, distance: 0.5 * velocity * time, momentum: mass * velocity };
}
export function frictionState(n, v, p) {
  const normal = n === 4 ? 20 : 10,
    peak = 0.4 * normal;
  const pull = n === 0 ? 2 : n === 2 ? 3 : n === 3 ? 4 : v;
  const sliding = n === 2 || pull > peak;
  const drag = sliding ? 0.3 * normal : pull;
  // Constant-speed pass starts in motion. Other passes start at rest.
  const travel = n === 2 ? 1.6 * p : ((0.48 * (pull - drag) * 10) / normal) * p * p;
  return { normal, peak, pull, drag, sliding, travel };
}
export function combine(east, other, angle) {
  const x = east + other * cos(angle * degrees),
    y = other * sin(angle * degrees);
  return { x, y, size: hypot(x, y), direction: atan2(y, x) / degrees };
}
export function doorState(n, v, p) {
  const cm = n === 0 || n === 2 ? v : n === 1 ? 5 : 20;
  const angle = n === 4 ? v : 90,
    arm = (cm / 100) * sin(angle * degrees),
    moment = 2 * arm;
  // Same time interval for both pushes, force follows the door at a fixed relative angle.
  return { cm, angle, arm, moment, turn: 1.5 * moment * p * p };
}
export function beamState(n, v) {
  const left = n === 0 ? 0 : n === 1 ? v : 12,
    right = n === 2 ? v : 0;
  const difference = 2 * left - 3 * right;
  return { left, right, difference, tilt: Math.max(-0.24, Math.min(0.24, difference * 0.022)) };
}
function line(b, a, c, w, color) {
  const [x, y, z] = a,
    [X, Y, Z] = c,
    dx = X - x,
    dy = Y - y,
    dz = Z - z,
    len = hypot(dx, dy, dz);
  if (len > 0.00001)
    b.box(
      (x + X) / 2,
      (y + Y) / 2,
      (z + Z) / 2,
      len,
      w,
      w,
      color,
      -1,
      atan2(dy, hypot(dx, dz)),
      -atan2(dz, dx),
    );
}
// A conical tip points along the 3D shaft.
function arrow(b, a, c, color, w = 0.075) {
  const [x, y, z] = c.map((q, i) => q - a[i]),
    d = hypot(x, y, z);
  if (d < 0.001) return;
  const head = Math.min(d * 0.55, w * 3.8);
  const point = (k) => c.map((q, i) => q - (k * head * (q - a[i])) / d);
  line(b, a, point(0.88), Math.min(w, d * 0.2), color);
  const width = Math.min(w * 3, d * 0.54);
  b.box(
    ...point(0.5),
    width,
    head,
    width,
    color,
    0.03,
    atan2(y, hypot(x, z)) - PI / 2,
    -atan2(z, x),
  );
}
function trolley(b, n, v, p) {
  const { box } = b;
  const force = n === 3 ? v : 1;
  const { distance } = flight(force, n === 1 ? 1 : 2 * p);
  const start = -2.37,
    x = start + 0.93 * distance;
  box(0, 0.16, 0, 5.98, 0.2, 1.91, navy);
  for (const side of [-1, 1]) {
    box(0, 0.29, 0.54 * side, 5.89, 0.09, 0.1, steel);
    for (const dx of [-0.36, 0.36]) {
      const X = x + dx,
        Z = 0.54 * side,
        spin = (-distance * 0.93) / 0.225;
      // Cylinder axes follow the axle. The bright spoke rolls with the wheel.
      for (const [d, c, offset] of [
        [0.45, navy, 0],
        [0.32, steel, 0.06],
        [0.14, gold, 0.09],
      ])
        box(X, 0.56, Z + side * offset, d, 0.15, d, c, 1, PI / 2, PI / 2);
      line(
        b,
        [X, 0.56, Z + side * 0.145],
        [X + 0.154 * cos(spin), 0.56 + 0.154 * sin(spin), Z + side * 0.145],
        0.046,
        navy,
      );
    }
  }
  for (let i = 0; i <= 20; i++)
    box(start + (0.93 * i) / 4, 0.27, 0.79, 0.025, 0.022, i % 4 ? 0.09 : 0.24, white);
  for (const [i, d] of [0, 1, 4].entries()) {
    const X = start + 0.93 * d;
    for (const side of [-1, 1]) {
      box(X, 0.94, side * 0.86, 0.086, 1.38, 0.1, steel);
      box(X, 1.48, side * 0.86, 0.14, 0.2, 0.15, navy);
    }
    box(X, 1.68, 0, 0.14, 0.14, 1.87, distance >= d ? teal : gold);
    b.tag(X, 2.07, 0, 'ABC'[i]);
  }
  box(x, 0.81, 0, 1.12, 0.25, 1.02, teal);
  box(x, 1.035, 0, 0.84, 0.21, 0.84, gold);
  box(x, 1.17, 0, 0.45, 0.06, 0.41, steel);
  box(x, 0.83, 0.52, 0.7, 0.08, 0.02, white);
}
function friction(b, n, v, p) {
  const { pull, normal, travel, drag } = frictionState(n, v, p);
  const x = -2.05 + travel;
  b.box(0, 0.15, 0, 5.88, 0.19, 2.02, navy);
  for (let j = -3; j <= 3; j++)
    b.box(0, 0.275, j * 0.27, 5.82, 0.066, 0.264, j % 2 ? 'd68741' : 'efa45b');
  b.box(x, 0.74, 0, 1.26, 0.85, 1.16, wood);
  for (const side of [-1, 1]) b.box(x, 0.74, side * 0.58, 1.05, 0.61, 0.04, 'f3b559');
  b.box(x, 1.19, 0, 1.26, 0.09, 1.17, teal);
  if (normal === 20) {
    b.tube(x, 1.44, 0, 0.99, 0.4, steel);
    b.tube(x, 1.68, 0, 0.42, 0.11, navy);
  }
  // Extend the spring in proportion to the applied pull.
  const hook = x + 0.64,
    end = hook + 1.08 + 0.102 * pull;
  line(b, [hook, 0.8, 0], [hook + 0.27, 0.8, 0], 0.06, navy);
  const turn = (i) => [
    hook + 0.27 + ((end - hook - 0.27) * i) / 42,
    0.8 + 0.1 * sin((i * PI) / 3),
    0.1 * cos((i * PI) / 3),
  ];
  for (let i = 0; i < 42; i++) line(b, turn(i), turn(i + 1), 0.043, steel);
  b.box(end + 0.52, 0.8, 0, 1.09, 0.52, 0.51, teal);
  b.box(end + 0.5, 1.07, 0, 0.92, 0.036, 0.39, white);
  for (let i = 0; i <= 10; i++)
    b.box(end + 0.09 + 0.082 * i, 1.1, 0, 0.014, 0.02, i % 5 ? 0.14 : 0.26, navy);
  b.box(end + 0.09 + pull * 0.082, 1.128, 0, 0.044, 0.036, 0.35, red);
  b.box(end + 1.12, 0.8, 0, 0.14, 0.65, 0.66, navy);
  arrow(b, [x, 2, 0], [x + 0.2 * pull, 2, 0], blue);
  arrow(b, [x + 0.47, 0.4, 0.78], [x + 0.47 - 0.2 * drag, 0.4, 0.78], red);
}
function vectorValues(n, v, p) {
  const east = n === 0 ? v : 4,
    other = n === 0 ? 0 : n === 1 ? v : 3,
    angle = n === 4 ? 90 + (v - 90) * p : 90;
  return { east, other, angle, ...combine(east, other, angle) };
}
function vectors(b, n, v, p) {
  const { east, other, angle, x, y } = vectorValues(n, v, p);
  const scale = 0.55,
    ox = -1.23,
    oz = 1.23;
  b.box(0, 0.115, 0, 5.92, 0.145, 3.13, navy);
  for (let j = -3; j <= 7; j++) b.box(ox + scale * j, 0.2, 0, 0.014, 0.018, 2.9, '50728b');
  for (let j = 0; j <= 5; j++) b.box(0, 0.2, oz - scale * j, 5.79, 0.018, 0.014, '50728b');
  const pos = (X, Y, h) => [ox + scale * X, Math.abs(y) < 0.15 ? h : 0.4, oz - scale * Y];
  const dx = other * cos(angle * degrees);
  // Parallel copies and the resultant sit on separate layers when collinear.
  arrow(b, pos(0, 0, 0.34), pos(east, 0, 0.34), blue);
  arrow(b, pos(0, 0, 0.46), pos(dx, y, 0.46), teal);
  if (n >= 2) {
    const k = n === 2 ? p : 1;
    for (let j = 0; j < 9 * k; j++) {
      const u = j / 9,
        w = Math.min(k, (j + 0.55) / 9);
      line(b, pos(dx + east * u, y, 0.3), pos(dx + east * w, y, 0.3), 0.037, white);
      line(b, pos(east + dx * u, y * u, 0.3), pos(east + dx * w, y * w, 0.3), 0.037, white);
    }
    arrow(b, pos(0, 0, 0.59), pos(x * k, y * k, 0.59), gold, 0.09);
  }
  b.tube(ox, 0.43, oz, 0.25, 0.51, steel);
  b.tube(ox, 0.7, oz, 0.14, 0.06, navy);
}
function hinge(b, n, v, p) {
  const { cm, angle, turn } = doorState(n, v, p);
  const axis = -2.03,
    z = 1.11;
  const pt = (r, h, d = 0) => [
    axis + r * cos(turn) + d * sin(turn),
    h,
    z - r * sin(turn) + d * cos(turn),
  ];
  const panel = (r, h, d, w, H, D, c) => b.box(...pt(r, h, d), w, H, D, c, -1, 0, turn);
  b.box(axis, 0.17, z, 0.66, 0.23, 0.65, navy);
  b.tube(axis, 1.3, z, 0.24, 2.53, navy);
  for (const h of [0.55, 2.11]) b.tube(axis, h, z, 0.31, 0.38, gold);
  panel(2.07, 1.34, 0, 4.07, 2.04, 0.14, wood);
  for (const side of [-1, 1]) {
    for (const r of [1.08, 3.02]) panel(r, 1.32, side * 0.082, 1.66, 1.6, 0.04, 'efa45b');
    panel(2.06, 2.28, side * 0.11, 4.07, 0.18, 0.06, navy);
    for (let i = 0; i <= 20; i++)
      panel(i * 0.2, 2.27, side * 0.15, 0.023, i % 5 ? 0.06 : 0.15, 0.02, white);
  }
  const r = cm * 0.2;
  panel(r, 1.27, 0.18, 0.15, 0.16, 0.36, steel);
  b.tube(...pt(r, 1.27, 0.38), 0.27, 0.4, teal);
  panel(r, 2.32, 0, 0.095, 0.3, 0.39, gold);
  const a = angle * degrees;
  arrow(b, pt(r + 1.08 * cos(a), 1.5, 1.08 * sin(a)), pt(r, 1.5, 0), blue, 0.1);
  line(b, [axis, 0.07, z], [axis + 4.08, 0.07, z], 0.047, navy);
  for (let i = 0; i < 18; i++) {
    const a = i * 0.035;
    b.box(axis + 4 * cos(a), 0.085, z - 4 * sin(a), 0.09, 0.035, 0.069, a < turn ? teal : steel);
  }
}
function balance(b, n, v, p) {
  if (n < 3) {
    const { left, right, tilt } = beamState(n, v);
    const a = n === 2 ? 0.24 * (1 - p) + tilt * p : tilt;
    const pos = (d, h) => [d * cos(a) - h * sin(a), 1.22 + d * sin(a) + h * cos(a), 0];
    b.box(0, 0.14, 0, 1.11, 0.18, 1.55, navy);
    b.tube(0, 0.67, 0, 0.86, 1, teal, 0.2);
    b.box(0, 1.1, 0, 0.24, 1.16, 0.24, steel, 1, PI / 2, PI / 2);
    b.box(...pos(0, 0), 5.78, 0.18, 0.93, wood, -1, a);
    for (let i = -15; i <= 15; i++)
      b.box(...pos(i * 0.18, 0.1), 0.022, 0.025, i % 5 ? 0.22 : 0.82, i === 0 ? red : navy, -1, a);
    for (const [d, count] of [
      [-left, 2],
      [right, 3],
    ]) {
      if (!d) continue;
      for (let i = 0; i < count; i++) {
        b.box(...pos(d * 0.18, 0.18 + i * 0.16), 0.73, 0.15, 0.73, gold, 1, a);
        b.box(...pos(d * 0.18, 0.255 + i * 0.16), 0.63, 0.02, 0.63, 'd68741', 1, a);
      }
    }
    return;
  }
  const L = n === 3 ? 0 : v,
    R = n === 3 ? v : 20;
  b.box(0, 1.55, 0, 5.45, 0.26, 0.88, navy);
  for (let i = -2; i <= 2; i++) b.box(i * 1.24, 1.56, 0.45, 0.054, 0.26, 0.03, white);
  for (const s of [-1, 1]) {
    const x = s * 2.48;
    b.box(x, 0.18, 0, 0.97, 0.19, 1.33, navy);
    b.tube(x, 0.81, 0, 0.8, 1.18, steel, 0.24);
    const amount = s < 0 ? L : R;
    arrow(b, [x, 0.23, 0.74], [x, 0.23 + 0.014 * amount, 0.74], teal);
  }
  b.box(-1.24, 1.86, 0, 0.84, 0.36, 0.83, gold);
  arrow(b, [-1.24, 3.16, 0], [-1.24, 2.04, 0], red, 0.1);
}
const models = { trolley, friction, vectors, hinge, balance };
export function forcesModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + (id === 'vectors' || id === 'balance' ? 0.66 : 0.39));
  models[id](b, n, v, p);
  return labelledBench(b);
}

// Size the five workbenches to fit the same camera in all four map views.
export function forcesCampus(angle = 0) {
  const b = bench(angle + 0.39, true);
  b.box(0, -0.31, 0, 6.8, 0.54, 6.08, navy);
  b.box(0, -0.02, 0, 6.84, 0.13, 6.1, '98b7bf');
  b.box(0, 0.055, 0, 6.65, 0.04, 5.94, 'd8e8e9');
  for (let i = -5; i <= 5; i++) {
    b.box(i * 0.595, 0.086, 0, 0.015, 0.016, 5.84, 'accacf');
    b.box(0, 0.086, i * 0.55, 6.55, 0.016, 0.015, 'accacf');
  }
  for (const side of [-1, 1]) {
    b.box(3.31 * side, 0.1, 0, 0.09, 0.06, 5.87, teal);
    for (let i = -6; i <= 6; i++) b.box(i * 0.49, 0.095, side * 2.88, 0.26, 0.052, 0.079, gold);
  }
  const layout = [
    ['trolley', 0, 0, -1.65, -1.75, 0.49],
    ['friction', 4, 8, 1.65, -1.75, 1],
    ['vectors', 2, 1, 0, 0, 1],
    ['hinge', 2, 20, -1.65, 1.75, 0.8],
    ['balance', 2, 8, 1.65, 1.75, 1],
  ];
  layout.forEach(([id, n, v, x, z, p], i) => {
    const mini = bench(0.18, true),
      k = 0.44;
    models[id](mini, n, v, p);
    b.box(x, 0.17, z, 2.88, 0.15, 1.61, navy);
    b.box(x, 0.268, z, 2.79, 0.06, 1.54, white);
    b.box(x, 0.18, z + 0.82, 1.6, 0.06, 0.04, gold);
    for (const [X, Y, Z, w, h, d, c, top, r, tilt, opacity] of mini.parts)
      b.box(
        x + k * X,
        0.29 + k * (Y - 0.18),
        z + k * Z,
        k * w,
        k * h,
        k * d,
        c,
        top,
        tilt,
        r,
        opacity,
      );
    b.tag(x, 1.02, z, String(i + 1));
  });
  return labelledBench(b);
}

function chart(label, body) {
  return (
    '<svg class="sfScale" viewBox="0 0 360 92" role="img" aria-label="' +
    label +
    '" fill="#173854" font-size="12">' +
    body +
    '</svg>'
  );
}
function text(x, y, value) {
  return '<text x="' + x + '" y="' + y + '" text-anchor="middle">' + value + '</text>';
}
function velocityChart(n, v, p) {
  const force = n === 3 ? v : 1,
    { velocity, distance } = flight(force, 2 * p);
  const mid = n === 1 ? v : force * 2;
  const y = (a) => 69 - 12 * a;
  const now = n === 1 ? 2 : 2 * p;
  const speed = n === 1 ? 4 : velocity;
  return chart(
    'v (m/s) · t (s)',
    [0, 2, 4]
      .map((a) => text(24, y(a) + 4, a) + '<path d="M36 ' + y(a) + 'h166" stroke="#c7d9e0"/>')
      .join('') +
      '<path d="M36 6V69H207 M116 10V69 M196 10V69" fill="none" stroke="#98b5be"/>' +
      [0, 1, 2].map((i) => text(36 + 80 * i, 86, i)).join('') +
      text(225, 86, 't (s)') +
      '<polyline fill="none" stroke="#0a827d" stroke-width="3" points="36,69 116,' +
      y(mid) +
      ' 196,' +
      y(4 * force) +
      '"/>' +
      '<circle cx="116" cy="' +
      y(mid) +
      '" r="5" fill="#ef9917"/>' +
      (n === 1
        ? ''
        : '<circle cx="' + (36 + 80 * now) + '" cy="' + y(speed) + '" r="5" fill="#215ab2"/>') +
      text(290, 22, 'm = 0.5 kg') +
      text(290, 45, 'v = ' + (n === 1 ? v : speed).toFixed(1) + ' m/s') +
      text(290, 67, n === 1 ? 't = 1 s' : 's = ' + distance.toFixed(2) + ' m') +
      text(68, 12, 'v (m/s)'),
  );
}
function springScale(state, t) {
  const { pull, normal, sliding } = state;
  return chart(
    t('Spring scale', 'දුනු තරාදිය') + ' ' + pull + ' N',
    '<rect x="10" y="12" width="228" height="49" rx="7" fill="#e2eff1"/>' +
      Array.from(
        { length: 11 },
        (_, i) =>
          '<path d="M' +
          (24 + i * 20) +
          ' 20v' +
          (i % 2 ? 10 : 17) +
          '" stroke="#294b5c" stroke-width="2"/>' +
          (i % 2 ? '' : text(24 + i * 20, 53, i)),
      ).join('') +
      '<path d="M' +
      (24 + pull * 20) +
      ' 8v31" stroke="#d34837" stroke-width="4"/>' +
      text(121, 83, t('Spring scale', 'දුනු තරාදිය') + ' (N)') +
      text(295, 25, pull.toFixed(1) + ' N') +
      text(295, 47, 'R = ' + normal + ' N') +
      text(295, 72, sliding ? t('Sliding', 'ලිස්සයි') : t('At rest', 'නිශ්චලයි')),
  );
}
export function forcesView(id, n, v, t, lesson, p = 1) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([label, val]) => '<span>' + label + '<b>' + val + '</b></span>').join(''),
  });
  if (id === 'trolley') return { title, content: velocityChart(n, v, p) };
  if (id === 'friction') return { title, content: springScale(frictionState(n, v, p), t) };
  if (id === 'vectors') {
    const { east, other, size, direction, angle } = vectorValues(n, v, p);
    if (n === 4)
      return show(
        [t('Angle', 'කෝණය'), angle.toFixed(0) + '°'],
        [t('Resultant', 'සම්ප්‍රයුක්තය'), size.toFixed(2) + ' N'],
        [t('From east', 'නැගෙනහිර සිට'), direction.toFixed(1) + '°'],
      );
    return show(
      [t('East', 'නැගෙනහිර'), east + ' N'],
      [t('North', 'උතුර'), other + ' N'],
      [t('Scale', 'පරිමාණය'), '1 cm = 1 N'],
    );
  }
  if (id === 'hinge') {
    const { cm, angle, arm } = doorState(n, v, p);
    return show(
      [t('Push', 'තල්ලුව'), '2 N'],
      [t('Handle', 'මිට'), cm + ' cm'],
      n === 4 ? ['d⊥', arm.toFixed(3) + ' m'] : ['θ', angle + '°'],
    );
  }
  if (n < 3) {
    const { left, right, difference } = beamState(n, v);
    return show(
      [t('Left', 'වම'), left ? '2 × ' + left + ' cm' : '—'],
      [t('Ruler', 'කෝදුව'), difference === 0 ? t('Level', 'තිරස්') : difference > 0 ? '↙' : '↘'],
      [t('Right', 'දකුණ'), right ? '3 × ' + right + ' cm' : '—'],
    );
  }
  return show(
    [t('Left', 'වම'), n === 3 ? '?' : v + ' N ↑'],
    [t('Load', 'භාරය'), '80 N ↓'],
    [t('Right', 'දකුණ'), (n === 3 ? v : 20) + ' N ↑'],
  );
}
