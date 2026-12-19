import { worktop } from './worktop.js';
import { experiment, sample } from './ac-display.js';

const navy = '1c3048',
  charcoal = '142334',
  silver = 'c7d7df',
  steel = '91a9ba',
  jade = '36e2be',
  amber = 'ffc145',
  red = 'ed6446',
  blue = '3788e7';
const pi = Math.PI;
export function model(id, step, done, value) {
  const state = experiment(id, step, value);
  const parts = worktop(navy, '9fbfc9', '364f61');
  const box = (x, y, z, w, h, d, c, yaw = 0, roll = 0) =>
    parts.push([x, y, z, w, h, d, c, -1, yaw, roll]);
  const disk = (x, y, z, w, h, c, top = 1, tilt = 0, yaw = 0) =>
    parts.push([x, y, z, w, h, w, c, top, yaw, tilt]);
  const front = (x, y, z, w, d, c) => disk(x, y, z, w, d, c, 1, pi / 2, pi / 2);
  const segment = (x, y, a, b, c, z = 0.066, width = 0.028) =>
    box(
      (x + a) / 2,
      (y + b) / 2,
      z,
      Math.hypot(a - x, b - y) + 0.01,
      width,
      0.021,
      c,
      0,
      Math.atan2(b - y, a - x),
    );
  // Rubber feet, equipment shell, recessed screen and graticule.
  for (const x of [-2.24, 1.01]) box(x, 0.145, -0.81, 0.43, 0.18, 1.24, charcoal);
  box(-0.62, 1.34, -0.81, 4.02, 2.21, 1.48, steel);
  box(-0.62, 1.36, -0.153, 4.065, 2.24, 0.27, 'dee6e7');
  box(-1.07, 1.47, -0.012, 2.8, 1.64, 0.09, navy);
  box(-1.07, 1.47, 0.032, 2.63, 1.49, 0.016, '0b202e');
  for (let n = 0; n < 9; n++) box(-2.35 + n * 0.32, 1.47, 0.045, 0.008, 1.42, 0.008, '285367');
  for (let n = 0; n < 7; n++)
    box(-1.07, 0.78 + n * 0.23, 0.045, 2.59, 0.009, 0.008, n === 3 ? '6897a1' : '285367');
  for (let i = 0; i < 12; i++) box(-2.24 + i * 0.145, 2.45, -0.9, 0.052, 0.03, 0.78, navy);
  for (let i = 0; i < 7; i++) box(1.402, 1.03 + i * 0.155, -0.895, 0.02, 0.057, 0.8, navy);
  if (id === 26) {
    for (const [index, amount, c] of [
      [0, 100, silver],
      [1, state.xl, jade],
      [2, state.xc, amber],
    ]) {
      const width = amount * 0.0076;
      box(-2.31 + width / 2, 1.9 - index * 0.44, 0.07, width, 0.16, 0.04, c);
    }
  } else if (id === 27) {
    const h = 2.085 - state.vc * 0.2;
    segment(-1.68, 2.085, -1.08, 2.085, jade, 0.06, 0.05);
    segment(-1.08, 2.085, -1.08, h, amber, 0.06, 0.05);
    segment(-1.68, 2.085, -1.08, h, silver, 0.08, 0.036);
  } else {
    const samples = 48;
    for (let i = 0; i < samples; i++) {
      const a = sample(state, (2 * i) / samples),
        b = sample(state, (2 * (i + 1)) / samples);
      const x = -2.35 + (2.56 * i) / samples,
        end = x + 2.56 / samples;
      segment(x, 1.47 + 0.115 * a.volts, end, 1.47 + 0.115 * b.volts, jade);
      if (state.dual) segment(x, 1.47 + 0.299 * a.current, end, 1.47 + 0.299 * b.current, amber, 0.09);
    }
  }
  // Two rotary controls with index marks and colour-coded channel jacks.
  for (const [y, c] of [
    [1.94, jade],
    [1.22, amber],
  ]) {
    front(0.85, y, 0.01, 0.62, 0.08, navy);
    front(0.85, y, 0.144, 0.48, 0.23, steel);
    front(0.85, y, 0.277, 0.41, 0.056, charcoal);
    const angle = (y > 1.5 ? step * 0.69 : value * 0.27) + 0.5;
    segment(0.85, y, 0.85 + 0.18 * Math.cos(angle), y + 0.18 * Math.sin(angle), c, 0.31, 0.052);
    for (let i = 0; i < 3; i++)
      box(0.43, y - 0.14 + i * 0.145, 0.02, 0.12, 0.083, 0.085, i === step % 3 ? c : steel);
  }
  for (const [x, c] of [
    [-2.21, jade],
    [-1.77, amber],
    [0.54, red],
    [1, blue],
  ]) {
    front(x, 0.464, 0.044, 0.266, 0.137, navy);
    front(x, 0.464, 0.132, 0.194, 0.063, c);
    front(x, 0.464, 0.17, 0.092, 0.021, charcoal);
  }
  box(-0.75, 0.467, 0.014, 1.08, 0.107, 0.074, charcoal);
  for (let i = 0; i < 4; i++)
    box(-1.14 + i * 0.26, 0.467, 0.063, 0.19, 0.069, 0.029, i < step ? jade : steel);
  // Plug-in source or passive component carrier.
  box(2.055, 0.154, -0.42, 1.04, 0.19, 2.23, navy);
  box(2.055, 0.267, -0.42, 0.98, 0.046, 2.15, '146659');
  if (id < 23) {
    disk(2.055, 0.42, -0.67, 0.77, 0.26, navy);
    disk(2.055, 0.603, -0.67, 0.67, 0.2, steel, 0.87);
    box(2.055, 0.716, -0.67, 0.53, 0.047, 0.073, navy, value * 0.014 + step);
    for (let i = 0; i < 3; i++)
      box(1.8 + i * 0.25, 0.36, 0.019, 0.17, 0.135, 0.21, i === step % 3 ? jade : navy);
  }
  if ([23, 26, 27].includes(id)) {
    const z = id === 26 ? -1.22 : -0.98;
    disk(2.055, 0.54, z, 0.059, 0.95, silver, 1, pi / 2);
    disk(2.055, 0.54, z, 0.286, 0.678, 'e7bc82', 1, pi / 2);
    for (const [x, c] of [
      [1.84, '874435'],
      [1.958, charcoal],
      [2.087, '874435'],
      [2.256, amber],
    ])
      disk(x, 0.54, z, 0.299, 0.049, c, 1, pi / 2);
    for (const x of [1.61, 2.5]) disk(x, 0.413, z, 0.059, 0.269, silver);
  }
  if (id === 25 || id === 26) {
    const z = id === 26 ? -0.548 : -0.72;
    disk(2.055, 0.602, z, 0.47, 0.946, charcoal, 1, pi / 2);
    for (let i = 0; i < 7; i++) disk(1.727 + i * 0.109, 0.602, z, 0.596, 0.088, 'cc692e', 1, pi / 2);
  }
  if ([24, 26, 27].includes(id)) {
    const z = id === 26 ? 0.042 : id === 24 ? -0.68 : -0.16;
    for (const x of [1.846, 2.266]) {
      disk(x, 0.649, z, 0.36, 0.735, blue);
      disk(x, 1.026, z, 0.326, 0.034, silver);
      box(x, 1.05, z, 0.22, 0.017, 0.026, navy);
    }
  }
  for (const [x, c, channel] of [
    [1.79, red, 0.54],
    [2.32, blue, 1],
  ]) {
    const z = c === red ? 1.443 : 1.047;
    disk(x, 0.384, 0.443, 0.22, 0.18, c);
    disk(x, 0.473, 0.443, 0.115, 0.041, silver);
    for (const [x0, z0, x1, z1] of [
      [channel, 0.157, channel, z],
      [channel, z, x, z],
      [x, z, x, 0.443],
    ]) {
      box(
        (x0 + x1) / 2,
        0.461,
        (z0 + z1) / 2,
        Math.abs(x1 - x0) + 0.067,
        0.067,
        Math.abs(z0 - z1) + 0.067,
        c,
      );
    }
  }
  return parts;
}
