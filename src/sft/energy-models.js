import { bench, labelledBench } from '../bst/bench.js';

const ink = '193954',
  steel = '91a9ba',
  white = 'f8fcfd',
  teal = '0e9387',
  gold = 'ffb42d',
  blue = '2776cf',
  red = 'df5846';
const mass = 0.5,
  g = 10,
  shelf = 0.8,
  weight = mass * g,
  work = weight * shelf;
const scale = 2; // World units per metre.
const { PI, sin, cos } = Math;

export function liftState(n, v, p = 1) {
  const height = n === 0 ? 0 : n === 1 ? v * p : n === 2 ? shelf * p : shelf;
  const horizontal = n >= 3;
  return {
    height,
    x: -1.34 + (horizontal ? 2.75 * p : 0),
    angle: horizontal ? 90 : 0,
    energy: weight * height,
  };
}

export function hoistState(n, v, p = 1) {
  const durations = [n === 0 ? v : 2, n === 2 ? v : 4];
  // The shared playback clock is scaled to the duration of the slower lift.
  const elapsed = Math.max(...durations) * p;
  return durations.map((duration) => {
    const time = Math.min(duration, elapsed);
    return { duration, time, height: shelf * (time / duration), power: work / duration };
  });
}

export function dropState(n, v, p = 1) {
  const start = n === 0 ? v : shelf;
  const target = n === 0 ? 0 : n === 1 ? v : n === 2 ? shelf / 2 : shelf;
  // Slow motion from rest. Remaining height, gate readings and both bars use the same instant.
  const time = Math.sqrt((2 * target) / g) * p;
  const distance = target * p * p,
    height = start - distance,
    speed = g * time;
  return {
    start,
    time,
    height,
    distance,
    speed,
    potential: weight * height,
    kinetic: (mass * speed ** 2) / 2,
  };
}

function book({ box }, x, y, cover) {
  for (const dy of [0.023, 0.253]) box(x, y + dy, 0, 1.54, 0.046, 1.14, cover);
  box(x - 0.74, y + 0.138, 0, 0.075, 0.23, 1.14, cover);
  box(x, y + 0.138, 0, 1.43, 0.19, 1.06, 'fff2ca');
  for (let j = 1; j <= 3; j++) box(x, y + 0.04 + j * 0.048, 0.532, 1.41, 0.01, 0.01, 'dabd90');
  box(x + 0.36, y + 0.141, 0.59, 0.124, 0.02, 0.17, red);
  box(x - 0.58, y + 0.281, 0, 0.018, 0.012, 1.1, white);
  box(x + 0.05, y + 0.282, -0.17, 0.8, 0.013, 0.14, white);
  box(x + 0.05, y + 0.282, 0.03, 0.49, 0.013, 0.052, white);
}

function ruler(b, x, y, z, h) {
  b.box(x, y + 1, z, 0.35, 2.2, 0.13, ink);
  for (let i = 0; i <= 20; i++)
    b.box(x, y + i * 0.1, z + 0.073, i % 4 ? 0.12 : 0.29, 0.022, 0.025, i === 16 ? gold : white);
  b.box(x, y + h * scale, z + 0.1, 0.44, 0.064, 0.05, red);
}
function lift(b, n, v, p) {
  const { height, x } = liftState(n, v, p),
    y = 0.61 + height * scale,
    top = 0.61 + shelf * scale;
  const centre = -1.34;
  b.box(centre, 0.14, 0, 2.8, 0.18, 1.73, ink);
  b.box(centre, y - 0.075, 0, 2.7, 0.15, 1.62, teal);
  b.box(centre, y - 0.07, 0.819, 2.57, 0.046, 0.025, white);
  const rise = y - 0.39,
    angle = Math.asin(rise / 2.42);
  for (const side of [-1, 1]) {
    const z = side * 0.61;
    for (const sign of [-1, 1]) {
      b.box(
        centre,
        0.24 + rise / 2,
        z + sign * 0.06,
        2.42,
        0.14,
        0.11,
        sign === 1 ? gold : steel,
        -1,
        sign * angle,
      );
      for (const foot of [-1, 1])
        b.box(
          centre + sign * foot * 1.21 * cos(angle),
          0.24 + ((foot + 1) * rise) / 2,
          z,
          0.16,
          0.27,
          0.16,
          ink,
          1,
          PI / 2,
          PI / 2,
        );
    }
    b.box(centre, 0.24 + rise / 2, z, 0.21, 0.33, 0.21, ink, 1, PI / 2, PI / 2);
    b.box(centre, 0.24 + rise / 2, z, 0.11, 0.35, 0.11, steel, 1, PI / 2, PI / 2);
    for (const a of [0.28, 2.57])
      b.box(a, top / 2 - 0.05, side * 0.68, 0.14, top - 0.15, 0.14, ink);
  }
  b.box(1.44, top - 0.075, 0, 2.83, 0.15, 1.62, 'd08442');
  b.box(1.44, 0.24, 0, 2.79, 0.12, 1.6, 'efa45b');
  ruler(b, 0, 0.61, -1.05, height);
  book(b, x, y, blue);
  if (n === 0 || n >= 3) {
    const up = n !== 0,
      base = y + 0.29;
    const X = up ? x : x - 1.05;
    b.tube(X, base + 0.27, 0, 0.068, 0.54, up ? teal : red);
    b.box(X, base + (up ? 0.61 : 0.04), 0, 0.26, 0.26, 0.26, up ? teal : red, 0.01, up ? 0 : PI);
    if (up) {
      b.box(x + 0.39, base, 0, 0.78, 0.065, 0.065, gold);
      b.box(x + 0.83, base, 0, 0.25, 0.24, 0.25, gold, 0.01, -PI / 2);
    }
  }
}

function hoists(b, n, v, p) {
  hoistState(n, v, p).forEach(({ height }, i) => {
    const x = i ? 1.44 : -1.44,
      color = i ? gold : teal,
      y = 0.45 + height * scale;
    b.box(x, 0.155, 0, 2.48, 0.2, 1.99, ink);
    b.box(x, 0.26, 0, 2.29, 0.04, 1.81, color);
    for (const side of [-1, 1]) {
      const X = x + side * 1.07;
      b.tube(X, 1.55, 0, 0.15, 2.65, steel);
      b.tube(X, 0.35, 0, 0.28, 0.18, ink);
      b.tube(X, 2.05, 0, 0.21, 0.06, red);
      b.tube(X, y - 0.08, 0, 0.24, 0.2, color);
      b.tube(x + side * 0.89, (2.8 + y) / 2, 0, 0.038, 2.8 - y, ink);
    }
    b.box(x, y - 0.075, 0, 2.17, 0.15, 1.36, ink);
    b.box(x, y - 0.075, 0.68, 1.98, 0.075, 0.03, color);
    book(b, x, y, color);
    b.box(x, 2.84, 0, 2.42, 0.2, 0.56, ink);
    b.box(x, 2.95, -0.045, 1.03, 0.52, 0.62, color);
    for (let j = -2; j <= 2; j++) b.box(x + j * 0.18, 3.23, -0.045, 0.065, 0.06, 0.57, ink);
    const rotation = (height * scale) / 0.215;
    for (const side of [-1, 1]) {
      const X = x + side * 0.675,
        a = side * rotation;
      b.box(X, 2.84, 0, 0.43, 0.73, 0.43, steel, 1, PI / 2, PI / 2);
      b.box(X, 2.84, 0.38, 0.36, 0.047, 0.36, ink, 1, PI / 2, PI / 2);
      b.box(X + 0.092 * cos(a), 2.84 + 0.092 * sin(a), 0.413, 0.16, 0.042, 0.023, white, -1, a);
    }
    b.tube(x + 1.07, 3.04, 0, 0.21, 0.2, height >= shelf ? '46d69c' : red);
    b.tag(x, 2.91, 0.55, i ? 'B' : 'A');
  });
}
function drop(b, n, v, p) {
  const { start, height, potential, kinetic } = dropState(n, v, p);
  const base = 0.44,
    x = -1.01;
  b.box(x, 0.17, 0, 3.12, 0.22, 2.27, ink);
  b.box(x, 0.36, 0, 2.63, 0.16, 1.98, '4b667c');
  for (const side of [-1, 1]) {
    const X = x + side * 1.25;
    b.box(X, 1.6, -0.87, 0.18, 2.74, 0.19, steel);
    b.box(X, base + start * scale, -0.44, 0.21, 0.16, 1.15, teal);
    b.box(X - side * 0.14, base + start * scale, 0, 0.12, 0.09, 0.19, gold);
    for (let i = 0; i <= 4; i++) {
      const h = i * 0.2;
      b.box(X, base + scale * h, 0.76, 0.16, 0.065, 0.17, h <= start && h >= height ? gold : steel);
    }
    b.box(X, base + 1.24, 0.76, 0.05, 2.48, 0.06, ink);
  }
  b.box(x, 2.98, -0.87, 2.86, 0.19, 0.36, ink);
  ruler(b, x - 1.55, base, 0.1, height);
  book(b, x, base + height * scale, blue);
  // The two columns use a common scale of 0.5 world units per joule.
  b.box(1.72, 0.17, 0, 2, 0.2, 1.52, ink);
  b.box(1.72, 1.63, -0.54, 1.91, 2.81, 0.12, '385870');
  for (let i = 0; i <= 5; i++) b.box(1.72, 0.28 + i * 0.5, -0.46, 1.81, 0.021, 0.03, white);
  for (const [X, energy, color] of [
    [1.29, potential, teal],
    [2.15, kinetic, gold],
  ]) {
    if (energy > 0.00001) b.box(X, 0.28 + energy / 4, 0, 0.62, energy / 2, 0.62, color);
    b.box(X, 0.29, 0.5, 0.62, 0.045, 0.15, color);
  }
}

export const energyExhibits = [
  (b) => lift(b, 1, 0.8, 1),
  (b) => hoists(b, 0, 2, 0.52),
  (b) => drop(b, 1, 0.4, 1),
];
export function energyModel(id, n, v, angle = 0, p = 1) {
  const b = bench(angle + 0.35);
  ({ bookLift: lift, twinHoists: hoists, bookDrop: drop })[id](b, n, v, p);
  // Leave clearance for the motor housings in the back-facing views.
  for (const part of b.parts) part[1] -= 0.51;
  for (const pin of b.pins) pin[1] += 0.51 * 84.87;
  return labelledBench(b);
}

// While a question is open (asking), the value it asks for shows as “?”.
export function energyView(id, n, v, t, lesson, p = 1, asking = false) {
  const title = lesson.steps[n].label;
  const show = (...rows) => ({
    title,
    content: rows
      .map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>')
      .join(''),
  });
  if (id === 'bookLift') {
    const { height, angle } = liftState(n, v, p);
    return show(
      [t('Mass', 'ස්කන්ධය'), '0.5 kg'],
      [t('Height', 'උස'), height.toFixed(2) + ' m'],
      n === 0 ? ['g', '10 m/s²'] : ['F ↑', '5 N · ' + (asking && n === 3 ? '?' : angle + '°')],
    );
  }
  if (id === 'twinHoists') {
    if (n === 4)
      return show(
        [t('Input', 'ආදානය'), '20 J'],
        [t('Useful', 'ප්‍රයෝජනවත්'), '4 J'],
        ['η', '4 / 20 × 100%'],
      );
    const rows = hoistState(n, v, p).map(({ time, height }, i) => [
      i ? 'B' : 'A',
      time.toFixed(1) + ' s · ' + height.toFixed(2) + ' m',
    ]);
    return show(...rows);
  }
  const { time, potential, kinetic, height } = dropState(n, v, p);
  const bars = [
    [t('Potential', 'විභව'), potential, '#087e74'],
    [t('Kinetic', 'චාලක'), kinetic, '#eda21c', asking && (n === 2 || n === 3)],
  ];
  const joules = (value, hide) => (hide ? '?' : value.toFixed(2)) + ' J';
  const content = `<svg class="sfScale" viewBox="0 0 360 72" role="img" aria-label="${bars.map(([label, value, , hide]) => label + ' ' + joules(value, hide)).join(', ')}" font-size="13" fill="#193954">
    ${bars.map(([label, value, color, hide], i) => `<g transform="translate(0 ${i * 32})"><text x="3" y="24">${label}</text><rect x="76" y="12" width="134" height="13" rx="3" fill="#d9e5ec"/><rect x="76" y="12" width="${hide ? 0 : (134 * value) / 5}" height="13" rx="3" fill="${color}"/><text x="218" y="24">${joules(value, hide)}</text></g>`).join('')}
    <text x="282" y="24">h = ${height.toFixed(2)} m</text><text x="282" y="56">t = ${time.toFixed(2)} s</text></svg>`;
  return { title, content };
}
