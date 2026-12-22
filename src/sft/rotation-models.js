import { bench, labelledBench } from '../bst/bench.js';
const { PI, cos, sin } = Math;
const navy = '17344d',
  metal = '91a9ba',
  silver = 'c7d7df',
  teal = '099d96',
  gold = 'ffbc21',
  red = 'fa5137',
  paper = 'f5fcff';

export function wheelState(n, v, p = 1) {
  const time = (n === 1 || n === 3 ? v : n === 0 ? 0.5 : 1) * p;
  const turns = 2 * time,
    angle = 2 * PI * turns;
  return { time, turns, angle, inner: 0.05 * angle, outer: 0.1 * angle };
}
export function barState(n, v, p = 1) {
  const radius = n === 0 || n === 2 ? v : n === 1 ? 0.1 : 0.2;
  // Each run starts at rest with the masses fixed in their new positions.
  const inertia = 2 * 0.1 * radius ** 2,
    alpha = 0.008 / inertia;
  return { radius, inertia, alpha, angle: (alpha * p * p) / 2 };
}
export function flyState(n, v, p = 1) {
  const inertia = 0.5,
    torque = n === 2 ? v : 1,
    time = (n === 0 || n === 4 ? v : 4) * p;
  const alpha = torque / inertia,
    speed = alpha * time;
  return {
    time,
    torque,
    alpha,
    speed,
    angle: (speed * time) / 2,
    energy: (inertia * speed ** 2) / 2,
  };
}

// Axles and dials face the front edge of the workbench.
function disc(b, x, y, z, d, length, color) {
  b.box(x, y, z, d, length, d, color, 1, PI / 2, PI / 2);
}
function stand(b, x, h) {
  b.box(x, 0.14, -0.52, 1.65, 0.2, 1.68, navy);
  b.box(x, h / 2 + 0.1, -0.69, 0.55, h - 0.15, 0.42, metal);
  disc(b, x, h, -0.69, 0.72, 0.5, navy);
  disc(b, x, h, -0.21, 0.29, 0.84, silver);
  for (const i of [-1, 1])
    for (const j of [-1, 1]) b.tube(x + i * 0.66, 0.26, -0.52 + j * 0.66, 0.13, 0.07, metal);
}
function wheel(b, n, v, p) {
  const { angle, turns } = wheelState(n, v, p),
    x = -0.78,
    y = 1.97;
  stand(b, x, y);
  for (const [z, d, color] of [
    [0.16, 3.25, navy],
    [0.26, 3.14, teal],
    [0.3, 2.97, navy],
    [0.33, 1.65, teal],
    [0.36, 1.47, navy],
  ])
    disc(b, x, y, z, d, z === 0.16 ? 0.2 : 0.04, color);
  for (let i = 0; i < 24; i++) {
    const a = (i * PI) / 12;
    b.box(
      x + 1.39 * cos(a),
      y + 1.39 * sin(a),
      0.35,
      i % 3 ? 0.085 : 0.19,
      0.035,
      0.05,
      paper,
      -1,
      a,
    );
  }
  const a = angle + PI / 4;
  b.box(x + 0.765 * cos(a), y + 0.765 * sin(a), 0.4, 1.53, 0.055, 0.05, paper, -1, a);
  for (const [r, c] of [
    [0, metal],
    [0.765, red],
    [1.53, gold],
  ]) {
    const X = x + r * cos(a),
      Y = y + r * sin(a);
    disc(b, X, Y, 0.45, 0.33, 0.08, paper);
    disc(b, X, Y, 0.51, 0.26, 0.08, c);
  }
  // A ten-lamp counter. Extra turns beyond the target are shown in the readout.
  b.box(1.98, 0.18, 0, 1.52, 0.28, 1.31, navy);
  b.box(1.98, 1.06, 0, 0.28, 1.6, 0.37, metal);
  b.box(1.98, 1.81, 0, 1.38, 2.21, 0.52, teal);
  b.box(1.98, 1.81, 0.28, 1.21, 2.03, 0.085, navy);
  for (let i = 0; i < 10; i++) {
    const lit = i + 1 <= turns + 1e-8;
    b.box(
      1.98,
      1.01 + i * 0.178,
      0.34,
      0.94,
      0.114,
      0.06,
      lit ? (i === 9 ? gold : '48efd0') : '486377',
    );
  }
}
function bar(b, n, v, p) {
  const { radius, angle } = barState(n, v, p);
  b.tube(0, 0.16, 0, 3.22, 0.24, navy);
  b.tube(0, 0.3, 0, 3.1, 0.06, silver);
  b.tube(0, 0.36, 0, 2.72, 0.081, teal);
  for (let i = 0; i < 32; i++) {
    const a = (i * PI) / 16;
    b.box(
      1.45 * cos(a),
      0.345,
      -1.45 * sin(a),
      0.14,
      i % 4 ? 0.035 : 0.052,
      i % 4 ? 0.028 : 0.072,
      navy,
      -1,
      0,
      a,
    );
  }
  b.tube(0, 0.81, 0, 1.22, 0.85, navy);
  for (let i = 0; i < 5; i++) b.tube(0, 0.52 + 0.15 * i, 0, 1.27, 0.072, teal);
  b.tube(0, 1.32, 0, 0.48, 0.37, metal);
  b.box(0, 1.57, 0, 5, 0.21, 0.33, navy, -1, 0, angle);
  b.tube(0, 1.61, 0, 0.65, 0.39, silver);
  b.tube(0, 1.83, 0, 0.41, 0.09, teal);
  for (const sign of [-1, 1]) {
    for (let i = 4; i <= 22; i++) {
      const d = sign * i * 0.1;
      b.box(
        d * cos(angle),
        1.68,
        -d * sin(angle),
        0.026,
        0.025,
        i % 5 ? 0.11 : 0.29,
        paper,
        -1,
        0,
        angle,
      );
    }
    const x = sign * radius * 10 * cos(angle),
      z = -sign * radius * 10 * sin(angle);
    for (const [y, d, h, c] of [
      [1.31, 0.72, 0.12, metal],
      [1.64, 0.76, 0.56, gold],
      [1.95, 0.72, 0.09, 'cc692e'],
      [2.04, 0.36, 0.13, navy],
      [2.12, 0.21, 0.05, silver],
    ])
      b.tube(x, y, z, d, h, c);
  }
}
function fly(b, n, v, p) {
  const { angle, speed } = flyState(n, v, p);
  const x = -0.75,
    y = 1.95;
  stand(b, x, y);
  disc(b, x, y, 0.29, 3.19, 0.55, metal);
  disc(b, x, y, 0.58, 2.98, 0.06, navy);
  disc(b, x, y, 0.62, 2.5, 0.05, teal);
  for (let i = 0; i < 8; i++) {
    const a = angle + (i * PI) / 4;
    b.box(x + 0.74 * cos(a), y + 0.74 * sin(a), 0.68, 1.13, 0.16, 0.12, silver, -1, a);
    disc(b, x + 1.38 * cos(a), y + 1.38 * sin(a), 0.65, i ? 0.12 : 0.29, 0.1, i ? metal : gold);
  }
  disc(b, x, y, 0.74, 0.89, 0.26, navy);
  disc(b, x, y, 0.92, 0.53, 0.14, gold);
  disc(b, x, y, 1.02, 0.28, 0.12, silver);
  // Equal rear pulleys couple the motor and wheel at the same angular speed.
  const beltAngle = Math.atan2(1.06 - y, 1.93 - x);
  for (const [px, py] of [
    [x, y],
    [1.93, 1.06],
  ]) {
    disc(b, px, py, -1.22, 0.22, 0.67, metal);
    disc(b, px, py, -1.49, 0.77, 0.14, navy);
    disc(b, px, py, -1.58, 0.66, 0.055, gold);
    disc(b, px, py, -1.63, 0.23, 0.08, metal);
    disc(b, px + 0.23 * cos(angle), py + 0.23 * sin(angle), -1.62, 0.09, 0.03, navy);
  }
  for (const side of [-1, 1]) {
    b.box(
      (x + 1.93) / 2 - side * 0.36 * sin(beltAngle),
      (y + 1.06) / 2 + side * 0.36 * cos(beltAngle),
      -1.49,
      Math.hypot(1.93 - x, 1.06 - y),
      0.055,
      0.13,
      navy,
      -1,
      beltAngle,
    );
  }
  // Motor and speed indicator on a common mounting plate.
  b.box(1.93, 0.17, -0.16, 1.72, 0.26, 2.18, navy);
  b.box(1.93, 0.52, -0.47, 1.09, 0.51, 1.22, metal);
  disc(b, 1.93, 1.06, -0.47, 1.29, 1.64, teal);
  for (let i = 0; i < 7; i++) disc(b, 1.93, 1.06, -1.18 + 0.21 * i, 1.37, 0.065, '087677');
  disc(b, 1.93, 1.06, 0.39, 1.18, 0.15, silver);
  disc(b, 1.93, 1.06, 0.51, 0.91, 0.12, navy);
  for (let i = 0; i < 4; i++)
    b.box(1.93, 1.06, 0.6, 0.76, 0.05, 0.05, metal, -1, angle + (i * PI) / 4);
  b.box(1.93, 1.97, -0.48, 1.51, 0.65, 0.81, navy);
  b.box(1.93, 2.33, -0.48, 1.57, 0.09, 0.85, gold);
  for (let i = 0; i < 8; i++)
    b.box(
      1.34 + i * 0.17,
      1.98,
      -0.055,
      0.1,
      0.35,
      0.07,
      speed > 8 ? gold : i < Math.floor(speed) ? '55fad0' : '486377',
    );
}
export const rotationExhibits = [
  (b) => wheel(b, 1, 3.52, 1),
  (b) => bar(b, 2, 0.2, 1),
  (b) => fly(b, 0, 3, 1),
];
export function rotationModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.4);
  ({ wheelTimer: wheel, slidingMasses: bar, flywheelDrive: fly })[id](b, n, v, p);
  for (const part of b.parts) part[1] -= id === 'slidingMasses' ? 0.13 : 0.53;
  return labelledBench(b);
}
// While a question is open (asking), the value it asks for shows as “?”.
export function rotationView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows.map(([name, value]) => '<span>' + name + '<b>' + value + '</b></span>').join(''),
  });
  if (id === 'wheelTimer') {
    const { time, turns, inner, outer } = wheelState(n, v, p);
    if (n === 0)
      return show(
        [t('Red', 'රතු'), inner.toFixed(3) + ' m'],
        [t('Gold', 'රන්'), outer.toFixed(3) + ' m'],
        ['θ', (turns * 2).toFixed(2) + 'π'],
      );
    return show(
      [t('Time', 'කාලය'), time.toFixed(2) + ' s'],
      [t('Turns', 'වට'), asking && n === 2 ? '?' : turns.toFixed(2)],
      ['θ', asking && (n === 2 || n === 4) ? '?' : (2 * turns).toFixed(2) + 'π'],
    );
  }
  if (id === 'slidingMasses') {
    const { radius, angle } = barState(n, v, p);
    return show(
      ['r', radius.toFixed(2) + ' m'],
      [t('Time', 'කාලය'), p.toFixed(2) + ' s'],
      ['θ', angle.toFixed(2) + ' rad'],
    );
  }
  const { time, speed, energy, alpha } = flyState(n, v, p);
  if (n === 1 || n === 2) {
    const x = 32 + time * 42,
      y = 60 - speed * 3;
    return {
      title,
      content: `<svg class="sfScale" viewBox="0 0 360 76" role="img" aria-label="ω = ${speed.toFixed(1)} rad/s, t = ${time.toFixed(1)} s" font-size="12" fill="#193954">
 <path d="M32 6V60H214" fill="none" stroke="#193954"/><path d="M32 36H200V60" fill="none" stroke="#8296ab" stroke-dasharray="3 3"/>
 <text x="6" y="14">ω</text><text x="12" y="40">8</text><text x="15" y="64">0</text><text x="196" y="74">4</text><text x="219" y="64">t</text>
 <path d="M32 60L${x} ${y}" stroke="#098883" stroke-width="3"/><circle cx="${x}" cy="${y}" r="4" fill="#e0790e"/>
 <text x="241" y="23">t = ${time.toFixed(2)} s</text><text x="241" y="41">ω = ${speed.toFixed(1)} rad/s</text>${n === 2 ? '<text x="241" y="59">α = ' + alpha + ' rad/s²</text>' : ''}</svg>`,
    };
  }
  return show(
    [t('Time', 'කාලය'), time.toFixed(2) + ' s'],
    ['ω', speed.toFixed(2) + ' rad/s'],
    n === 4 ? ['E', energy.toFixed(2) + ' J'] : ['I', '0.50 kg·m²'],
  );
}
