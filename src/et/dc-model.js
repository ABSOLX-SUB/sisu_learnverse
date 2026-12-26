import { worktop } from './worktop.js';

const navy = '1c3048',
  black = '172634',
  silver = 'c7d7df',
  steel = '91a9ba',
  gold = 'ffb32e',
  red = 'ef4937',
  blue = '258ae4',
  green = '23d2a3',
  cream = 'fff5d6';
const pi = Math.PI;
const contacts = {
  16: [
    [0.26, 0.48, 1.23],
    [1.84, 0.48, 1.23],
  ],
  17: [
    [-0.35, 0.46, 1.12],
    [2.2, 0.46, 1.12],
  ],
};
export const sockets = (id) => contacts[id] || [];

// Steady-state, idealised teaching models. Voltages are in V and currents in mA.
export function reading(id, s, v) {
  if (id === 16) return { volts: s === 0 ? 0 : s === 1 || s === 3 ? v : s === 2 ? 3 : -3 };
  if (id === 17) return { ohms: s === 1 ? 0 : s >= 3 ? 4700 : null };
  if (id === 18) {
    const resistance = s === 1 ? v : 300;
    return { resistance, current: s === 0 || s === 2 ? 0 : 3000 / resistance };
  }
  if (id === 20) {
    // Fixed hot resistances. Only the 3 W lamp shares its 6 V with the shunt.
    const shunt = s < 2 ? null : s === 2 ? v : 12;
    const branch = shunt ? (12 * shunt) / (12 + shunt) : 12;
    const low = (12 * branch) / (6 + branch);
    return { high: 12 - low, low, shunt };
  }
  const fault = s === 1 || s === 2;
  const open = id === 19;
  const probe = s === 1 ? v : s === 2 ? (open ? 3 : 2) : 1;
  const drops = !fault ? [1.5, 1.5, 1.5, 1.5] : open ? [0, 0, 6, 0] : [2, 0, 2, 2];
  return { probe, drops, current: !fault ? 15 : open ? 0 : 20 };
}
export function caption(id, s, v, t) {
  const r = reading(id, s, v);
  if (id === 16)
    return (
      'M1 − M2   ' +
      (r.volts > 0 ? '+' : '') +
      r.volts +
      ' V   ·   ' +
      (r.volts > 0
        ? t('Clockwise', 'දක්ෂිණාවර්ත')
        : r.volts < 0
          ? t('Anticlockwise', 'වාමාවර්ත')
          : t('Stopped', 'නතර වී ඇත'))
    );
  if (id === 17) return (r.ohms == null ? '∞' : r.ohms / 100) + '   ×   100 Ω';
  if (id === 18)
    return '5 V   ·   ' + (s === 2 ? t('Disconnected', 'විසන්ධි කර ඇත') : r.current.toFixed(1) + ' mA');
  if (id === 20)
    return '6 W   ·   ' + r.high.toFixed(2) + ' V     |     3 W   ·   ' + r.low.toFixed(2) + ' V';
  return s === 0
    ? '6 V   ·   4 × 100 Ω'
    : s === 3
      ? '6 V   ·   ' + r.current + ' mA'
      : 'R' + r.probe + '   ·   ' + r.drops[r.probe - 1] + ' V   ·   ' + r.current + ' mA';
}

export function model(id, s, done, value) {
  const r = reading(id, s, value);
  const parts = worktop(navy, '9fbfc9', '204f50');
  const box = (x, y, z, w, h, d, color, yaw = 0) => parts.push([x, y, z, w, h, d, color, -1, yaw]);
  const disc = (x, y, z, w, h, color, top = 1, tilt = 0) =>
    parts.push([x, y, z, w, h, w, color, top, 0, tilt]);
  const wire = (y, color, pts, width = 0.065) => {
    for (let i = 1; i < pts.length; i++) {
      const [x, z] = pts[i - 1],
        [a, b] = pts[i];
      box(
        (x + a) / 2,
        y,
        (z + b) / 2,
        Math.hypot(x - a, z - b) + 0.02,
        width,
        width,
        color,
        Math.atan2(z - b, a - x),
      );
    }
  };
  const terminal = (x, z, c) => {
    disc(x, 0.17, z, 0.31, 0.21, black);
    disc(x, 0.31, z, 0.255, 0.13, c);
    disc(x, 0.39, z, 0.157, 0.065, silver);
    disc(x, 0.426, z, 0.077, 0.008, black);
  };
  const resistor = (x, z, w, bands, span = 1.7 * w) => {
    const roll = (offset, diam, len, color) =>
      disc(x + offset * w, 0.27, z, diam * w, len * w, color, 1, pi / 2);
    roll(0, 0.06, span / w, silver);
    roll(0, 0.34, 1, 'e9c692');
    for (const dir of [-1, 1]) roll(dir * 0.45, 0.385, 0.16, 'e2ba80');
    bands.forEach((c, i) => roll([-0.32, -0.15, 0.02, 0.29][i], 0.355, 0.074, c));
  };
  const connected = (step, i) => s > step || (s === step && done.includes(i));
  const power = (on) => {
    box(-1.96, 0.42, -0.37, 1.18, 0.74, 2.1, navy);
    box(-1.96, 0.81, -0.37, 1.2, 0.1, 2.12, '38556c');
    for (let i = 0; i < 5; i++) box(-1.96, 0.868, -1.18 + i * 0.095, 0.81, 0.02, 0.045, black);
    box(-1.96, 0.884, -0.35, 0.82, 0.07, 0.48, black);
    box(-1.96, 0.942, -0.35, 0.57, 0.11, 0.31, on ? green : '637485');
    for (const [x, c] of [
      [-2.26, r.volts < 0 ? blue : red],
      [-1.66, r.volts < 0 ? red : blue],
    ]) {
      disc(x, 0.94, 0.34, 0.34, 0.14, c);
      disc(x, 1.04, 0.34, 0.19, 0.08, silver);
      disc(x, 0.59, 0.34, 0.08, 1, c);
    }
    box(-2.55, 0.43, -0.36, 0.03, 0.105, 2.04, gold);
  };
  // The patch leads stop at their sockets until the student fits them.
  if (id === 16) {
    power(r.volts !== 0);
    const x = 1.05,
      z = -0.35;
    disc(x, 0.18, z, 2.04, 0.22, black);
    disc(x, 0.77, z, 1.58, 1.05, steel);
    for (let i = 0; i < 4; i++) disc(x, 0.49 + 0.18 * i, z, 1.63, 0.05, '38556c');
    disc(x, 1.33, z, 1.72, 0.2, navy);
    disc(x, 1.49, z, 0.68, 0.16, 'cc692e');
    disc(x, 1.64, z, 0.36, 0.28, silver);
    for (let i = 0; i < 3; i++) {
      const a = (i * 2 * pi) / 3 + r.volts * 0.18;
      box(
        x + 0.61 * Math.cos(a),
        1.83,
        z + 0.61 * Math.sin(a),
        1.08,
        0.12,
        0.32,
        i === 0 ? gold : '21bfad',
        -a,
      );
    }
    disc(x, 1.92, z, 0.43, 0.24, navy, 0.76);
    disc(x, 2.055, z, 0.19, 0.06, silver);
    contacts[id].forEach(([a, , b], i) => {
      const c = (r.volts < 0 ? !i : i) ? blue : red;
      terminal(a, b, c);
      wire(0.16, c, [
        [a, b],
        [a, 0.51],
        [x, 0.08],
      ]);
      if (connected(0, i)) {
        const sx = i ? -1.66 : -2.26;
        wire(i ? 0.115 : 0.25, c, [
          [sx, 0.34],
          [sx, 1.44 + i * 0.24],
          [a, 1.44 + i * 0.24],
          [a, b],
        ]);
        disc(a, 0.46, b, 0.15, 0.12, c);
      }
    });
  } else if (id === 17) {
    box(-0.45, 0.32, -0.5, 3.15, 0.54, 2.06, black);
    box(-0.45, 0.63, -0.5, 3.2, 0.14, 2.08, gold);
    box(-0.45, 0.72, -0.5, 2.93, 0.08, 1.79, navy);
    box(-0.45, 0.774, -0.5, 2.8, 0.055, 1.66, cream);
    const center = [-0.45, 0.12];
    const polar = (a, d) => [center[0] + Math.sin(a) * d, center[1] - Math.cos(a) * d];
    for (let i = -10; i <= 10; i++)
      wire(0.816, navy, [polar(i * 0.113, 1.35), polar(i * 0.113, i % 5 ? 1.25 : 1.15)], 0.028);
    wire(0.85, red, [center, polar(r.ohms === null ? -1.13 : r.ohms === 0 ? 1.13 : 0, 1.31)], 0.046);
    disc(-0.45, 0.88, 0.12, 0.23, 0.09, navy);
    disc(1.93, 0.27, -0.63, 0.96, 0.42, black);
    disc(1.93, 0.55, -0.63, 0.85, 0.2, steel);
    box(1.93, 0.68, -0.63, 0.12, 0.07, 0.65, navy);
    resistor(0.925, 1.12, 1.18, [gold, '9152a1', red, gold], 2.55);
    contacts[id].forEach(([x, , z], i) => {
      const c = i ? red : blue;
      terminal(x, z, c);
      if (connected(2, i))
        wire(0.36, c, [
          [i ? 0.8 : -1.7, 0.13],
          [i ? 2.45 : -1.7, 0.51],
          [i ? 2.45 : -1.7, z],
          [x, z],
        ]);
    });
  } else if (id === 18) {
    power(r.current > 0);
    wire(0.27, red, [
      [-2.26, 0.34],
      [-2.26, 1.33],
      [-0.63, 1.33],
      [-0.63, 0.8],
    ]);
    wire(0.15, blue, [
      [-1.66, 0.34],
      [-1.66, -1.26],
      [1.97, -1.26],
      [1.97, 0.05],
    ]);
    if (s !== 2)
      wire(0.27, gold, [
        [1.06, 0.8],
        [1.35, 0.8],
        [1.35, 0.05],
      ]);
    resistor(0.215, 0.8, 1, [
      ['95522e', red, 'ffa52c', gold, '20ae6d', '258ae4'][Math.floor(r.resistance / 100) - 1],
      r.resistance % 100 ? '20ae6d' : black,
      '95522e',
      gold,
    ]);
    for (const x of [1.35, 1.97]) disc(x, 0.54, 0.05, 0.098, 0.95, silver);
    const c = r.current > 10 ? 'ff8654' : r.current === 10 ? 'ff362b' : r.current ? 'bc332b' : '662d35';
    disc(1.66, 1.03, 0.05, 1.1, 0.16, c);
    disc(1.66, 1.4, 0.05, 0.95, 0.66, c);
    disc(1.66, 1.84, 0.05, 0.95, 0.23, c, 0.76);
    disc(1.66, 2, 0.05, 0.72, 0.11, c, 0.52);
    box(1.65, 1.51, 0.524, 0.14, 0.38, 0.035, r.current ? 'fff0da' : '965d63');
    disc(-0.13, 0.24, -0.77, 1.02, 0.36, black);
    disc(-0.13, 0.53, -0.77, 0.91, 0.32, steel);
    box(-0.13, 0.72, -0.77, 0.75, 0.05, 0.09, navy, (r.resistance - 100) * 0.005);
  } else if (id === 20) {
    power(true);
    wire(0.14, red, [
      [-2.26, 0.34],
      [-2.26, 1.33],
      [-0.81, 1.33],
      [-0.81, -0.4],
      [0.62, -0.4],
      [2.44, -0.4],
      [2.44, -1.52],
      [-1.66, -1.52],
      [-1.66, 0.34],
    ]);
    for (const [x, volts] of [
      [-0.16, r.high],
      [1.78, r.low],
    ]) {
      disc(x, 0.25, -0.4, 1.19, 0.38, cream, 0.9);
      for (let j = 0; j < 4; j++) disc(x, 0.49 + 0.105 * j, -0.4, 0.68, 0.085, j % 2 ? steel : navy);
      const c = volts > 6.01 ? 'fffbd2' : volts < 5.99 ? 'eea34a' : 'ffdb70';
      disc(x, 1.04, -0.4, 0.6, 0.38, c, 1.84);
      disc(x, 1.46, -0.4, 1.104, 0.47, c);
      disc(x, 1.86, -0.4, 1.104, 0.34, c, 0.67);
      disc(x, 2.095, -0.4, 0.74, 0.13, c, 0.44);
      disc(x, 2.16, -0.4, 0.31, 0.02, cream);
    }
    if (r.shunt) {
      wire(0.15, blue, [
        [0.62, -0.4],
        [0.62, 1.18],
        [2.44, 1.18],
        [2.44, -0.4],
      ]);
      box(1.53, 0.34, 1.18, 1.36, 0.41, 0.45, 'f4efde');
      for (let i = -2; i <= 2; i++) box(1.53 + i * 0.2, 0.552, 1.18, 0.07, 0.02, 0.39, 'b3c4c0');
    }
  } else {
    const x = (i) => -2.2 + 1.1 * i;
    wire(0.17, blue, [
      [x(0), 0.85],
      [x(0), -1.23],
      [x(4), -1.23],
      [x(4), 0.85],
    ]);
    box(0, 0.49, -1.16, 2.35, 0.85, 0.78, navy);
    box(0, 0.53, -0.757, 2.05, 0.57, 0.06, black);
    for (let i = 0; i < 12; i++)
      box(-0.87 + i * 0.16, 0.53, -0.71, 0.097, 0.32, 0.04, i < r.current / 2 ? green : '334857');
    for (let i = 0; i < 4; i++) resistor(x(i) + 0.55, 0.85, 0.66, ['95522e', black, '95522e', gold]);
    for (let i = 0; i <= 4; i++) terminal(x(i), 0.85, steel);
    if (s === 1 || s === 2)
      for (let i = 0; i < 2; i++) {
        const a = x(r.probe - 1 + i),
          c = i ? blue : red;
        disc(a, 0.62, 0.85, 0.086, 0.4, silver);
        disc(a, 0.82, 0.85, 0.3, 0.065, c);
        disc(a, 1.22, 0.85, 0.21, 0.81, c, 0.7);
        disc(a, 1.65, 0.85, 0.14, 0.09, black);
      }
    if (s >= 4) for (let i = 0; i < 4; i++) disc(x(i) + 0.55, 0.12, 1.44, 0.16, 0.1, green);
  }
  return parts;
}
