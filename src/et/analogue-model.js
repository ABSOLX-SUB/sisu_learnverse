import { worktop } from './worktop.js';
import { readings } from './analogue-state.js';
import { drops } from './analogue.js';

const ink = '182b3c',
  black = '15202a',
  steel = '91a9ba',
  tin = 'd9e7e7',
  gold = 'ffb333',
  copper = 'cb7843',
  red = 'ec493a',
  teal = '0a7367',
  blue = '2771b8',
  mint = '55ffd2';
export function sockets(id) {
  if (id === 43) return [-1.4, 1.4].map((x) => [x, 0.36, 1.15]);
  if (id === 46) return [0.02, 1.47].flatMap((z) => [-1.8, 0, 1.8].map((x) => [x, 0.32, z]));
  return [];
}
export function model(id, s, done = [], value = 0) {
  const p = worktop(ink, steel, '136058'),
    r = readings(id, s, value, done);
  const box = (x, y, z, w, h, d, c, angle = 0, yaw = 0) => p.push([x, y, z, w, h, d, c, -1, yaw, angle]);
  const round = (x, y, z, d, h, c, tilt = 0, top = 1) => p.push([x, y, z, d, h, d, c, top, 0, tilt]);
  const axial = (x, y, z, d, l, c) => round(x, y, z, d, l, c, Math.PI / 2);
  // Traces and plated pads on the trainer PCB.
  function trace(x, z, u, w) {
    box((x + u) / 2, 0.066, z, Math.abs(u - x) + 0.055, 0.013, 0.053, '61ac84');
    box(u, 0.066, (z + w) / 2, 0.053, 0.014, Math.abs(w - z) + 0.055, '61ac84');
    for (const [a, b] of [
      [x, z],
      [u, w],
    ])
      round(a, 0.082, b, 0.17, 0.028, copper);
  }
  for (let i = 0; i < 8; i++) round(i * 0.32 - 1.12, 0.074, -1.68, 0.12, 0.032, gold);
  function part(x, z, k, diode = false) {
    const h = 0.08 + 0.31 * k;
    for (const side of [-1, 1]) {
      round(x + side * 0.88 * k, 0.08 + 0.15 * k, z, 0.061 * k, 0.32 * k, tin);
      round(x + side * 0.88 * k, 0.09, z, 0.21 * k, 0.065, steel);
    }
    axial(x, h, z, 0.066 * k, 1.82 * k, tin);
    axial(x, h, z, 0.39 * k, 1.16 * k, diode ? black : 'ddb682');
    if (diode) axial(x + 0.36 * k, h, z, 0.405 * k, 0.145 * k, tin);
    else
      [copper, copper, '733a24', gold].forEach((c, i) =>
        axial(x + [-0.38, -0.17, 0.04, 0.36][i] * k, h, z, 0.403 * k, 0.086 * k, c),
      );
  }
  function electrolytic(x, z, k) {
    round(x, 0.1 + 0.73 * k, z, 0.88 * k, 1.46 * k, blue);
    round(x, 0.1 + 1.46 * k, z, 0.83 * k, 0.06 * k, tin);
    box(x, 0.1 + 1.5 * k, z, 0.59 * k, 0.025, 0.048, ink);
    box(x, 0.1 + 1.5 * k, z, 0.048, 0.026, 0.59 * k, ink);
    box(x, 0.1 + 0.75 * k, z + 0.436 * k, 0.15 * k, 1.42 * k, 0.032, lightBlue);
  }
  const lightBlue = '89d7fd';
  function transistor(x, z, k) {
    for (let i = -1; i <= 1; i++) {
      round(x + i * 0.4 * k, 0.1, z, 0.19 * k, 0.07, steel);
      box(x + i * 0.4 * k, 0.12 + 0.42 * k, z, 0.082 * k, 0.84 * k, 0.08 * k, tin);
    }
    round(x, 0.1 + 1.19 * k, z - 0.14 * k, 1.29 * k, 0.92 * k, black);
    box(x, 0.1 + 1.19 * k, z + 0.22 * k, 1.1 * k, 0.94 * k, 0.65 * k, ink);
    for (let i = 0; i < 3; i++)
      box(
        x,
        0.1 + (1.39 - i * 0.17) * k,
        z + 0.55 * k,
        (i === 0 ? 0.62 : 0.37) * k,
        0.053 * k,
        0.016,
        steel,
      );
  }
  function chip(x, z) {
    for (const side of [-1, 1])
      for (let i = 0; i < 4; i++) {
        const a = x - 0.68 + i * 0.45;
        box(a, 0.32, z + 0.58 * side, 0.13, 0.08, 0.43, tin);
        box(a, 0.2, z + 0.77 * side, 0.13, 0.26, 0.085, steel);
      }
    box(x, 0.43, z, 1.9, 0.53, 1.04, black);
    round(x - 0.69, 0.704, z + 0.25, 0.155, 0.025, steel);
    for (let i = 0; i < 3; i++) box(x, 0.71, z + (0.19 * i - 0.19), 0.79 - i * 0.14, 0.025, 0.06, steel);
  }
  function led(x, z, on) {
    for (const side of [-1, 1]) round(x + 0.18 * side, 0.29, z, 0.074, 0.44, steel);
    round(x, 0.49, z, 0.86, 0.15, on ? mint : teal);
    round(x, 0.79, z, 0.72, 0.5, on ? '19fcb2' : '20584c');
    round(x, 1.126, z, 0.72, 0.2, on ? mint : teal, 0, 0.69);
    round(x, 1.264, z, 0.5, 0.08, on ? 'e6fff2' : '488074', 0, 0.41);
    if (on) round(x, 0.1, z, 1.1, 0.035, '47d6a0');
  }
  function knob(x, z, f) {
    round(x, 0.21, z, 0.99, 0.24, steel);
    round(x, 0.44, z, 0.83, 0.4, blue);
    const angle = -2.3 + 4.6 * f;
    box(
      x + Math.sin(angle) * 0.21,
      0.652,
      z - Math.cos(angle) * 0.21,
      0.075,
      0.026,
      0.38,
      tin,
      0,
      -angle,
    );
  }
  function scope(amplitude, centre = 0.97) {
    box(-0.48, 0.94, -1.12, 3.63, 1.76, 1.03, steel);
    box(-0.48, 0.97, -0.59, 3.5, 1.61, 0.1, ink);
    box(-0.86, 0.99, -0.528, 2.47, 1.26, 0.05, '0a2935');
    for (let i = 0; i < 5; i++) box(-0.86, 0.49 + i * 0.25, -0.495, 2.4, 0.012, 0.012, '245063');
    const y = (i) => centre + r.wave(i / 24) * amplitude;
    for (let i = 0; i < 48; i++) {
      const dy = y(i + 1) - y(i),
        dx = 2.34 / 48;
      box(
        -2.03 + (i + 0.5) * dx,
        (y(i) + y(i + 1)) / 2,
        -0.464,
        Math.hypot(dx, dy) + 0.02,
        0.042,
        0.026,
        mint,
        Math.atan2(dy, dx),
      );
    }
    for (const y of [0.59, 1.26])
      p.push([0.81, y, -0.43, 0.41, 0.32, 0.41, y > 1 ? gold : tin, 1, Math.PI / 2, Math.PI / 2]);
  }
  if (id === 43 || id === 46) {
    if (id === 43) {
      box(-1.26, 0.91, -0.79, 2.14, 1.68, 0.86, gold);
      box(-1.26, 1.17, -0.34, 1.82, 0.86, 0.06, tin);
      for (let i = -4; i <= 4; i++)
        box(-1.26 + i * 0.174, 1.46 - i * i * 0.01, -0.294, 0.037, 0.135, 0.026, ink, -i * 0.15);
      const a = r.low ? -0.91 : 0.91;
      box(-1.26 - Math.sin(a) * 0.39, 0.82 + Math.cos(a) * 0.39, -0.254, 0.052, 0.79, 0.038, red, a);
      for (const dir of [-1, 1])
        round(-1.26 + dir * 0.59, 0.19, 0.14, 0.32, 0.23, dir === 1 ? red : black);
      if (s >= 3) led(1.28, -0.49, false);
      else if (s === 0) part(1.28, -0.49, 1.25, true);
      else {
        axial(1.28, 0.47, -0.49, 0.09, 2.22, tin);
        for (const x of [0.17, 2.39]) round(x, 0.28, -0.49, 0.08, 0.4, tin);
        axial(1.28, 0.47, -0.49, 0.49, 1.45, black);
      }
    } else transistor(0.05, -1, 1.15);
    sockets(id).forEach(([x, y, z], i) => {
      const tested = r.tested(i),
        conducts = id === 43 ? s < 3 && i === 0 : drops[i] != null;
      box(x, 0.15, z, 1.3, 0.17, 0.68, ink);
      round(x, 0.26, z, 0.62, 0.11, tested ? (conducts ? mint : gold) : steel);
    });
  } else if (id === 44) {
    scope(0.143, 0.47);
    for (const x of [-1.44, 0.45])
      for (const z of [0.32, 1.17]) {
        part(x, z, 0.8, true);
      }
    if (r.cap) electrolytic(1.98, -0.61, 0.96);
    knob(1.96, 1.01, r.cap / 2000);
  } else if (id === 45) {
    box(-0.55, 1.43, -0.93, 2.13, 1.88, 0.39, ink);
    for (let i = 0; i < 7; i++) box(-1.49 + i * 0.31, 1.43, -1.32, 0.12, 1.88, 0.59, black);
    for (let i = -1; i <= 1; i++) box(-0.55 + i * 0.35, 0.49, -0.39, 0.1, 0.82, 0.085, tin);
    box(-0.55, 1.16, -0.44, 1.19, 0.87, 0.55, black);
    box(-0.55, 1.8, -0.64, 1.16, 0.7, 0.18, steel);
    p.push([-0.55, 1.88, -0.48, 0.29, 0.19, 0.29, tin, 1, Math.PI / 2, Math.PI / 2]);
    trace(-1.99, 0.48, -0.9, -0.39);
    trace(-0.2, -0.39, 1.91, 0.62);
    electrolytic(-2.04, 0.61, 0.85);
    electrolytic(0.59, 0.54, 0.59);
    knob(-0.64, 1.1, (r.vin - 8) / 6);
    led(1.87, -0.85, r.out === 9);
    part(1.84, 1.19, 0.73);
  } else if (id === 47) {
    trace(-1.89, 1.19, -0.37, -0.6);
    trace(0.36, -0.6, 1.85, 0.89);
    transistor(-0.42, -0.62, 1.09);
    led(1.82, -0.73, r.on);
    part(-1.97, -0.51, 0.69);
    part(1.43, 0.95, 1);
    box(-1.41, 0.24, 1.08, 1.58, 0.35, 0.76, ink);
    box(-1.41, 0.43, 1.08, 1.34, 0.06, 0.59, steel);
    box(-1.41 + (r.on ? 0.36 : -0.36), 0.55, 1.08, 0.58, 0.24, 0.56, r.on ? mint : red);
  } else if (id === 48) {
    scope(0.51);
    transistor(1.79, -0.58, 0.86);
    part(-0.11, 1.05, 0.88);
    electrolytic(-0.97, 0.33, 0.61);
    electrolytic(0.84, 0.31, 0.61);
    knob(1.91, 1.05, r.input / 80);
  } else if (id === 49) {
    trace(-1.9, -0.84, -0.64, 0.11);
    trace(0.74, 0.05, 1.88, -0.78);
    chip(0.01, -0.45);
    led(1.89, -0.86, r.on);
    round(-1.87, 0.39, -0.79, 0.18, 0.66, tin);
    round(-1.87, 0.78, -0.79, 1.14, 0.23, copper);
    round(-1.87, 0.92, -0.79, 1.01, 0.07, 'ffc679');
    for (let i = 0; i < 5; i++) {
      box(-2.19 + i * 0.16, 0.971, -0.79, 0.065, 0.035, 0.62, 'a13928');
      if (i < 4)
        box(-2.11 + i * 0.16, 0.971, -0.79 + (i % 2 ? 0.28 : -0.28), 0.17, 0.035, 0.07, 'a13928');
    }
    knob(-1.85, 1.11, (r.sensor - 4.9) / 1.2);
    part(0.39, 1.02, 1);
  } else if (id === 50) {
    scope(3.4);
    chip(-0.5, 0.6);
    part(1.74, -0.83, 0.78);
    part(1.74, 0.03, 0.78);
    knob(1.8, 1.2, r.rf / 150);
  }
  return p;
}
