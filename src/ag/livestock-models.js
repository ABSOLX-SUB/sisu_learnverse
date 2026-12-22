import { town } from '../sft/campus.js';
import { produceBench, blend } from './produce-bench.js';
import {
  ink,
  earth,
  soil,
  grass,
  leaf,
  lime,
  gold,
  red,
  white,
  sky,
  water,
  teal,
  steel,
} from './field.js';
import { jobs, livestockCourse } from './livestock.js';
const lessons = livestockCourse((a) => a);
const tau = Math.PI * 2,
  black = '25303a',
  ivory = 'fffcf1',
  pink = 'f09c8e',
  orange = 'f68e31',
  mint = '5dd7ad',
  straw = 'edb94c';
const hues = [teal, water, orange];
function txt(str, t) {
  const [en, si = en] = str.split('~');
  return t(en, si);
}
// The dial drives the estimate. The source measurements stay fixed.
function pose(id, n, v, p) {
  const q = lessons[id].steps[n],
    d = q.dial;
  const value = d ? Number((Math.round((v * p) / d.step) * d.step).toFixed(2)) : v;
  const k = d ? Math.min(1, value / q.answer) : v === q.answer ? p : 0;
  return { n, value, k, choice: q.answer, d };
}
function pad(b, x, width, c, k = 0) {
  b.box(x, 0.345 + k * 0.09, 0, width, 0.164 + k * 0.18, 2.36, ink);
  b.box(x, 0.45 + k * 0.18, 0, width - 0.048, 0.052, 2.32, k > 0 ? blend(c, mint, k) : c);
  return 0.48 + k * 0.18;
}
function pin(tag, x, i, y = 0.5) {
  tag(x, y, 1.22, 'ABC'[i]);
}
export function cow(b, x, y, z, s, colour = black, head = 0) {
  const box = (a, h, d, w, l, r, c, tilt = 0) =>
    b.box(x + a * s, y + h * s, z + d * s, w * s, l * s, r * s, c, -1, tilt);
  box(0, 0.876, 0, 1.62, 0.755, 0.739, ivory);
  box(-0.52, 0.946, 0, 0.55, 0.66, 0.757, colour);
  box(0.26, 1.048, 0, 0.48, 0.434, 0.764, colour);
  box(-0.1, 0.706, 0, 0.312, 0.414, 0.762, colour);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) {
      box(0.6 * side, 0.316, 0.258 * end, 0.198, 0.54, 0.188, ivory);
      box(0.6 * side, 0.085, 0.258 * end, 0.228, 0.152, 0.211, black);
    }
    box(0.987, 1.28 - head, side * 0.302, 0.104, 0.096, 0.045, black);
    box(0.886, 1.418 - head, side * 0.383, 0.226, 0.116, 0.244, colour);
    box(1.296, 1.03 - head, side * 0.146, 0.032, 0.079, 0.079, soil);
  }
  box(0.738, 1.123 - head / 2, 0, 0.462, 0.656, 0.56, colour, -0.32);
  box(0.973, 1.231 - head, 0, 0.476, 0.567, 0.58, ivory);
  box(1.143, 0.992 - head, 0, 0.302, 0.24, 0.589, pink);
  box(-0.875, 0.856, 0, 0.056, 0.718, 0.06, ivory, -0.13);
  box(-0.922, 0.495, 0, 0.105, 0.236, 0.108, colour);
}
function hen(b, x, y, z, s, c) {
  const part = (dx, h, w, l, col, r = 1) => b.tube(x + s * dx, y + s * h, z, s * w, s * l, col, r);
  for (const sign of [-1, 1]) {
    b.box(x, y + s * 0.16, z + sign * s * 0.1, 0.053 * s, 0.32 * s, 0.06 * s, orange);
    b.box(x + 0.05 * s, y + s * 0.032, z + sign * s * 0.1, 0.21 * s, 0.055 * s, 0.086 * s, orange);
    b.box(
      x - 0.08 * s,
      y + s * 0.5,
      z + sign * 0.286 * s,
      0.391 * s,
      0.238 * s,
      0.092 * s,
      c === ivory ? 'dedacc' : straw,
      -1,
      0.18,
    );
    b.tube(x + 0.346 * s, y + 0.891 * s, z + 0.159 * s * sign, 0.066 * s, 0.068 * s, black);
  }
  part(0, 0.354, 0.383, 0.222, c, 1.76);
  part(0, 0.58, 0.682, 0.255, c, 0.662);
  part(0.23, 0.723, 0.354, 0.43, c, 0.837);
  part(0.295, 0.884, 0.38, 0.271, c, 0.9);
  part(0.266, 1.053, 0.148, 0.14, red);
  b.box(x + 0.51 * s, y + 0.814 * s, z, 0.237 * s, 0.107 * s, 0.128 * s, orange, -1, -0.23);
  b.box(x - 0.33 * s, y + 0.57 * s, z, 0.19 * s, 0.421 * s, 0.294 * s, c, -1, 0.733);
}
function cylinder(b, x, y, z, h, c, w = 0.67) {
  b.tube(x, y + 0.06, z, w + 0.14, 0.12, ink);
  if (h > 0) b.tube(x, y + 0.12 + h / 2, z, w, h, c);
  b.tube(x, y + 0.145 + h, z, w + 0.03, 0.05, steel);
  b.tube(x, y + 0.178 + h, z, w * 0.85, 0.025, ivory);
  for (let j = 0.21; j < h + 0.1; j += 0.202) b.box(x, y + j, z + w / 2, 0.207, 0.03, 0.043, ink);
}
function bale(b, x, y, z, w, h, c) {
  b.box(x, y + h / 2, z, w, h, w * 0.792, c);
  for (let j = 0; j < 2; j++)
    b.box(x + (j ? 1 : -1) * w * 0.256, y + h / 2, z, w * 0.068, h + 0.012, w * 0.823, soil);
  for (let j = 0; j < 4; j++)
    b.box(x, y + h * (0.12 + j * 0.231), z + w * 0.398, w * 0.982, h * 0.028, 0.014, white);
}
function shelter(b, x, y, z, h) {
  for (const dx of [-1, 1])
    for (const dz of [-1, 1]) b.box(x + dx, y + h / 2, z + dz * 0.72, 0.085, h, 0.086, soil);
  for (const side of [-1, 1])
    b.box(x + side * 0.595, y + h + 0.105, z, 1.27, 0.114, 1.793, red, -1, -side * 0.32);
}
function herdClimate(b, { n, k, value }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.48 : -1.48,
      y = pad(b, x, 2.81, grass, n === 0 && i ? k : 0);
    cow(b, x - 0.463, y, 0, 0.74, black, i * 0.213 * (1 - k));
    if (!i || (n === 3 && k > 0)) shelter(b, x - 0.207, y, -0.108, 1.46 + (i ? (1 - k) * 0.34 : 0));
    cylinder(b, x + 0.877, y, 0.53, (i ? 10 : 12) * 0.109, i ? orange : water, 0.524);
    if (n === 0) pin(tag, x, i, y);
  }
  if (n === 1 || n === 2) {
    const w = (5.36 * value) / (n === 1 ? 12 : 100);
    b.box(0, 0.53, 1.171, 5.48, 0.129, 0.162, ink);
    if (w > 0) b.box(-2.68 + w / 2, 0.614, 1.171, w, 0.054, 0.138, orange);
  }
}
function forageMass(b, { n, k, value }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.48 : -1.48,
      y = pad(b, x, 2.755, hues[i], n === 2 && i ? k : 0);
    const dry = i ? 4.25 : 4;
    bale(b, x - 0.416, y, 0, 1.371, 0.893, i ? straw : leaf);
    const level = n === i ? value : n > i ? dry : 0;
    cylinder(b, x + 0.754, y, 0, (n === 0 ? 0.0765 : 0.376) * level, i ? gold : lime);
    if (n === 2) pin(tag, x, i, y);
  }
}
function forageStore(b, { n, k, value }, tag) {
  const y = pad(b, -1.47, 2.78, grass);
  shelter(b, -1.47, y, 0, 1.753);
  for (let i = 0; i < 6; i++)
    bale(b, -1.931 + (i % 2) * 0.9, y + Math.floor(i / 2) * 0.51, 0, 0.863, 0.49, straw);
  const z = pad(b, 1.49, 2.72, teal);
  b.tube(1.55, z + 0.856, 0, 1.66, 1.71, '548e7e');
  for (let j = 0; j < 4; j++) b.tube(1.55, z + 0.1 + j * 0.498, 0, 1.7, 0.074, steel);
  b.tube(1.55, z + 1.822 + (n === 0 ? 0.53 * (1 - k) : 0), 0, 1.79, 0.223, ink, 0.88);
  if (n === 0) {
    pin(tag, -1.47, 0);
    pin(tag, 1.49, 1);
  } else {
    const length = (5.41 * value) / [1, 120, 600, 60][n];
    b.box(0, 0.54, 1.156, 5.6, 0.129, 0.255, ink);
    if (length)
      b.box(-2.705 + length / 2, 0.631, 1.156, length, 0.059, 0.194, n === 1 ? orange : mint);
  }
}
function digestMap(b, { n, k }, tag) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.954,
      f = i === n ? k : 0,
      y = pad(b, x, 1.82, hues[i], f);
    const w = [1.46, 0.977, 1.211 - 0.146 * f][i],
      c = ['ac5552', 'e69670', 'a7474d'][i];
    b.tube(x, y + 0.327, 0, w * 0.633, 0.654, c, 1.56);
    b.tube(x, y + 0.75, 0, w, 0.245, c);
    b.tube(x, y + 0.921, 0, w, 0.123, pink);
    b.tube(x - 0.21, y + 1.28, -0.399, 0.254, 0.62, c);
    b.tube(x, y + 1.002, 0, w * 0.79, 0.074, soil);
    for (let j = 0; j < 9; j++) {
      const a = (j * tau) / 9 + f * 1.7,
        r = w * 0.26;
      b.tube(
        x + r * Math.cos(a),
        y + 1.081 + 0.064 * (j % 2),
        r * Math.sin(a),
        0.111 * (i === 2 ? 1 - 0.58 * f : 1),
        0.08,
        i ? gold : lime,
      );
    }
    pin(tag, x, i, y);
  }
}
function herdPlan(b, { n, k }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.493 : -1.493,
      y = pad(b, x, 2.788, i ? grass : 'd7c6ae', n === i ? k : 0);
    if (!i) shelter(b, x, y, -0.17, 1.517);
    else for (let j = 0; j < 3; j++) b.box(x - 1 + j, y + 0.41, -0.901, 0.09, 0.82, 0.09, soil);
    if (i)
      for (let j = 0; j < 2; j++) b.box(x, y + 0.27 + j * 0.382, -0.9, 2.3, 0.105, 0.07, earth);
    cow(b, x - 0.213, y, 0, 0.794, i ? soil : black, n === 2 ? 0.247 * k : 0);
    if (!i) bale(b, x + 0.745, y, 0.71, 0.71, 0.35, leaf);
    if (n < 2) pin(tag, x, i, y);
  }
}
function calfLog(b, { n, k, value }) {
  const y = pad(b, -1.39, 2.912, steel);
  b.box(-1.39, y + 0.076, 0, 2.682, 0.15, 1.814, ink);
  b.box(-1.39, y + 0.174, 0, 2.599, 0.069, 1.769, ivory);
  cow(b, -1.532, y + 0.21, 0, 0.813 + 0.135 * n + 0.085 * k, soil);
  for (let j = 0; j < 3; j++) {
    const h = [28, 38, 46][j] * 0.042;
    cylinder(
      b,
      0.647 + j * 0.852,
      0.301,
      0,
      h * (n < 2 && j === n + 1 ? 0.21 + 0.79 * k : 1),
      hues[j],
      0.516,
    );
  }
}
function cycleLog(b, { n, k, value }) {
  const flags = [1, 22, 43];
  for (let j = 0; j < 70; j++) {
    const day = j + 1,
      x = ((j % 10) - 4.5) * 0.562,
      z = (Math.floor(j / 10) - 3) * 0.36;
    const logged = flags.includes(day),
      expected = n > 0 && day === (n === 1 ? value : 64);
    const interval = n === 0 && day > 1 && day <= 1 + value;
    b.box(
      x,
      0.35,
      z,
      0.514,
      0.151,
      0.311,
      logged ? teal : expected ? orange : interval ? sky : ivory,
    );
    if (logged || expected) {
      const h = expected && n === 2 ? 0.33 + 0.38 * k : 0.658;
      b.tube(x - 0.124, 0.42 + h / 2, z, 0.045, h, ink);
      b.box(x + 0.048, 0.316 + h, z, 0.33, 0.201, 0.064, logged ? teal : gold);
    }
  }
  if (n === 1 && value > 0)
    b.box(-2.76 + value * 0.031, 0.515, 1.343, value * 0.062, 0.075, 0.088, orange);
}
function breedLog(b, { n, k, value }, tag) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.958,
      y = pad(b, x, 1.801, 'b0d578', n === 2 && i === 1 ? k : 0);
    cow(b, x - 0.12, y, 0.467, 0.651, [black, soil, 'b27539'][i]);
    cylinder(b, x, y, -0.577, [8, 12, 11][i] * 0.148, hues[i], 0.632);
    if (n === 2) pin(tag, x, i, y);
  }
  if (n < 2)
    b.box(
      0,
      0.67 + 0.148 * (n === 0 ? value : 10 * (1 + value / 100)),
      -0.204,
      5.81,
      0.055,
      0.056,
      orange,
    );
}
function milkSolids(b, { n, k, value }) {
  if (n === 3) {
    for (let j = 0; j < 6; j++) {
      const a = (j * tau) / 6;
      b.tube(
        -1.61 + Math.cos(a) * (0.703 - 0.174 * k),
        0.83,
        Math.sin(a) * (0.703 - 0.174 * k),
        0.706 - 0.142 * k,
        0.94,
        pink,
        0.63,
      );
      b.tube(
        -1.61 + Math.cos(a) * (0.703 - 0.174 * k),
        1.32,
        Math.sin(a) * (0.703 - 0.174 * k),
        0.29,
        0.059,
        ivory,
      );
    }
    b.box(0.012, 0.55, 0, 2.62, 0.174, 0.42, teal);
    for (let j = 0; j < 4; j++)
      b.tube(-1.248 + ((k + j / 4) % 1) * 2.59, 0.71, 0, 0.184, 0.12, ivory);
    cylinder(b, 1.851, 0.276, 0, k * 1.29, ivory, 1.13);
    return;
  }
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.95,
      m = [65, 20, 45][i];
    const height = n === i ? value : i < n ? m : 0;
    const y = pad(b, x, 1.753, hues[i]);
    cylinder(b, x, y, 0, 0.021 * height, [ivory, gold, 'f2d298'][i], 1.03);
  }
}
function milkRoute(b, { n, k, value }, tag) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.965,
      y = pad(b, x, 1.826, hues[i], (n === 0 && i === 2) || (n === 2 && i === 1) ? k : 0);
    if (n < 2)
      cylinder(
        b,
        x,
        y,
        0,
        (i === 2 && n === 1 ? 10 - value / 10 : [10, 10, 7][i]) * 0.17,
        ivory,
        1.118,
      );
    else if (i === 2) {
      b.tube(x, y + 0.586, 0, 1.18, 1.16, steel);
      b.tube(x, y + 1.313, 0, 1.18, 0.3, steel, 0.61);
      b.tube(x, y + 1.52, 0, 0.762, 0.156, teal);
    } else {
      b.box(x, y + 0.185, 0, 1.536, 0.369, 1.822, i ? orange : mint);
      for (let j = -1; j <= 1; j++) {
        b.tube(x + 0.427 * j, y + 0.712, 0, 0.295, 0.716, i ? steel : ivory);
        b.tube(x + 0.427 * j, y + 1.086, 0, 0.332, 0.089, ink);
      }
    }
    if (n !== 1) pin(tag, x, i, y);
  }
}
function chickSpread(b, { n, k, value }, tag) {
  for (let i = 0; i < 3; i++) {
    const x = (i - 1) * 1.991,
      y = 0.388;
    b.tube(x, 0.32, 0, 1.923, 0.115, teal);
    b.tube(x, y, 0, 1.838, 0.06, i === n ? blend(white, 'ffdf83', k) : white);
    b.tube(x, 0.533, 0, 0.202, 0.213, orange);
    b.tube(x, 0.69, 0, 0.389, 0.179, red, 0.297);
    for (let j = 0; j < 10; j++) {
      const a = (tau * j) / 10,
        target = [0.355, 0.797, j % 2 ? 0.772 : 0.44][i];
      const r = value === n && i === n ? 0.59 + (target - 0.59) * k : target;
      const dx = x + r * Math.sin(a),
        dz = r * Math.cos(a);
      b.tube(dx, 0.496, dz, 0.183, 0.141, 'e89214', 0.89);
      b.tube(dx + 0.043, 0.603, dz, 0.136, 0.109, gold);
      b.box(dx + 0.106, 0.599, dz, 0.065, 0.039, 0.047, soil);
    }
    pin(tag, x, i, 0.4);
  }
}
function henRate(b, { n, k, value }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.492 : -1.492,
      y = pad(b, x, 2.785, hues[i], n === 2 && i === 0 ? k : 0);
    hen(b, x - 0.495, y, 0, 1.314, i ? earth : ivory);
    const rate = n === i ? value : n > i ? [85, 80][i] : 0;
    b.box(x + 0.698, y + 0.097, 0, 1.024, 0.189, 1.63, straw);
    for (let j = 0; j < 12; j++)
      b.tube(
        x + 0.389 + (j % 3) * 0.308,
        y + 0.343,
        Math.floor(j / 3) * 0.352 - 0.54,
        0.298,
        0.332,
        ivory,
        0.614,
      );
    b.box(x, y + 0.84, -0.98, 2.282, 1.657, 0.09, ink);
    if (rate) b.box(x, y + 0.08 + rate * 0.0075, -0.908, 2.18, rate * 0.015, 0.067, mint);
    if (n === 2) pin(tag, x, i, y);
  }
}
// Matched longitudinal egg sections. Build the contours from adjacent slices.
function eggView(b, { n, k }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.475 : -1.475,
      y = pad(b, x, 2.809, teal, n === 1 && i ? k : 0);
    for (let j = 0; j < 36; j++) {
      const u = (j + 0.5) / 18 - 1,
        w = 1.735 * Math.sqrt(1 - u * u) * (1 - 0.174 * u);
      const dx = x + u * 1.236;
      b.box(dx, y + 0.169, 0, 0.072, 0.34, w, 'cc864f');
      if (j && j < 35)
        b.box(dx, y + 0.362, 0, 0.072, 0.051, w - 0.09, j < (i ? 8 : 4) ? '36b9ea' : ivory);
    }
    for (const sign of [-1, 1]) {
      for (let j = 0; j < 8; j++)
        b.box(
          x + 0.076 + sign * (0.32 + 0.059 * j),
          y + 0.417,
          0.056 * Math.sin(j * 1.55),
          0.096,
          0.066,
          0.084,
          n === 2 ? blend('edd9bc', teal, k) : 'edd9bc',
        );
      if (n === 0) b.box(x + sign * (1.046 + 0.249 * k), y + 0.48, 0, 0.043, 0.08, 1.75, ink);
    }
    b.tube(x + 0.081, y + 0.474, 0, 0.887, 0.167, orange, 0.86);
    b.tube(x + 0.081, y + 0.592, 0, 0.751, 0.104, gold, 0.71);
    if (n === 1) pin(tag, x, i, y);
  }
}
function broilerFeed(b, { n, value, k }, tag) {
  for (let i = 0; i < 2; i++) {
    const x = i ? 1.48 : -1.48,
      y = pad(b, x, 2.747, grass, n === 2 && i === 0 ? k : 0);
    hen(b, x - 0.54, y, 0.221, 1.48, ivory);
    const h = (n === i ? value : i ? 1.9 : 1.7) * 0.65;
    b.tube(x + 0.728, y + 0.118, 0, 1.119, 0.231, teal);
    if (h) b.tube(x + 0.728, y + 0.246 + h / 2, 0, 0.849, h, straw);
    for (let j = 0; j < 18; j++) {
      const a = j * 2.4,
        r = Math.sqrt(j / 18) * 0.372;
      b.tube(
        x + 0.728 + r * Math.sin(a),
        y + 0.246 + h,
        Math.cos(a) * r,
        0.109,
        0.091,
        j % 2 ? orange : gold,
      );
    }
    if (n === 2) pin(tag, x, i, y);
  }
}
const scenes = {
  herdClimate,
  forageMass,
  forageStore,
  digestMap,
  herdPlan,
  calfLog,
  cycleLog,
  breedLog,
  milkSolids,
  milkRoute,
  chickSpread,
  henRate,
  eggView,
  broilerFeed,
};
const labels = ['A', 'B', 'C'];
function data(id, n) {
  switch (id) {
    case 'herdClimate':
      return [
        ['A · Cool~A · සිසිල්', '12 L'],
        ['B · Hot~B · උණුසුම්', '10 L'],
      ];
    case 'forageMass':
      return n === 2
        ? [
            ['A', '4 kg'],
            ['B', '4.25 kg'],
          ]
        : [
            ['A', '20 kg · 80%'],
            ['B', '5 kg · 15%'],
          ];
    case 'forageStore':
      return n === 0
        ? [
            ['A', 'Hay~හේ'],
            ['B', 'Silage~සයිලේජ්'],
          ]
        : [
            ['Stock~තොගය', n === 3 ? '540 kg' : '600 kg'],
            ['Loss~හානිය', '10%'],
            ['Daily~දිනකට', '18 kg'],
          ];
    case 'digestMap':
      return [
        ['A', 'Rumen~රූමනය'],
        ['B', 'Crop~ආහාර මල්ල'],
        ['C', 'Gizzard~පේෂීමය ආමාශය'],
      ];
    case 'herdPlan':
      return [
        ['A', 'Cut grass~කැපූ තණ'],
        ['B', 'Pasture~තණබිම'],
      ];
    case 'calfLog':
      return [
        ['Day 0~දින 0', '28 kg'],
        ['Day 20~දින 20', '38 kg'],
        ['Day 40~දින 40', '46 kg'],
      ];
    case 'cycleLog':
      return [
        ['First~පළමු', '1'],
        ['Second~දෙවන', '22'],
        ['Third~තෙවන', '43'],
      ];
    case 'breedLog':
      return [
        ['A', '8 L'],
        ['B', '12 L'],
        ['C', '11 L'],
      ];
    case 'milkSolids':
      return n === 3
        ? [
            ['Sacs~කෝෂ', 'Milk~කිරි'],
            ['Duct~නාලය', 'Flow →~ගලා යයි →'],
          ]
        : [
            ['Sample~නියැදිය', '500 g'],
            ['Water~ජලය', '87%'],
            ['Fat~මේදය', '4%'],
          ];
    case 'milkRoute':
      return (
        n === 2 ? ['Clean~පිරිසිදු', 'Used~භාවිත කළ', 'Milk~කිරි'] : ['10 L', '10 L', '7 L']
      ).map((x, i) => [labels[i], x]);
    case 'chickSpread':
      return labels.map((x) => [x, '10 chicks~පැටවුන් 10']);
    case 'henRate':
      return [
        ['A', n === 2 ? '85%' : '68 / 80'],
        ['B', n === 2 ? '80%' : '80 / 100'],
      ];
    case 'eggView':
      return [
        ['Blue~නිල්', 'Air cell~වායු කුටීරය'],
        ['Gold~රන්', 'Yolk~කහ මදය'],
      ];
    case 'broilerFeed':
      return [
        ['A', n === 2 ? '1.70' : '170 kg'],
        ['Gain each~වැඩිවීම', '100 kg'],
        ['B', n === 2 ? '1.90' : '190 kg'],
      ];
  }
}
const clues = {
  herdClimate: ['Daily yield~දෛනික ඵලය', 'Per cow~දෙනකට'],
  forageMass: ['Moisture~තෙතමනය', 'Water %~ජලය %'],
  forageStore: ['Budget~සැලැස්ම', 'Dry matter~වියළි ද්‍රව්‍ය'],
  digestMap: ['A · Cow~A · ගවයා', 'B, C · Chicken~B, C · කුකුළා'],
  herdPlan: ['A · Shed~A · ගාල', 'B · Grazing~B · තණබිම'],
  calfLog: ['Interval~පරතරය', '20 days~දින 20'],
  cycleLog: ['One row~එක් පේළියක්', '10 days~දින 10'],
  breedLog: ['Crossbred~දෙමුහුම', 'C'],
  milkSolids: ['Basis~පදනම', 'Mass~ස්කන්ධය'],
  milkRoute: ['Cow ID~ගව අංකය', '17'],
  chickSpread: ['Centre~මැද', 'Heat source~තාප ප්‍රභවය'],
  henRate: ['Daily log~දෛනික සටහන', 'Eggs / hens~බිත්තර / කිකිළියන්'],
  eggView: ['Magnification~විශාලනය', 'Same~සමානයි'],
  broilerFeed: ['FCR', 'Feed / gain~ආහාර / වැඩිවීම'],
};
export function livestockView(id, n, v, t, c, p = 1, asking = false) {
  const q = c.steps[n],
    s = pose(id, n, v, p),
    [label, info] = asking && id === 'herdPlan' && n < 2 ? ['Farms~ගොවිපළ', 'A, B'] : clues[id];
  const detail = q.dial
    ? s.value.toFixed((String(q.dial.step).split('.')[1] || '').length) + ' ' + q.dial.unit
    : q.label;
  return {
    title: q.label,
    content:
      '<span>' +
      txt(label, t) +
      '<b>' +
      txt(info, t) +
      '</b></span><span>' +
      (q.dial ? t('Your reading', 'ඔබේ අගය') : t('Observe', 'බලන්න')) +
      '<b>' +
      detail +
      '</b></span>',
  };
}
const drops = {
  eggView: 0.55,
  chickSpread: 0.58,
  cycleLog: 0.59,
  forageStore: 1.22,
  herdClimate: 1.12,
  breedLog: 1.17,
  herdPlan: 1.08,
};
export function livestockModel(id, n, v, angle = 0, p = 1) {
  const s = pose(id, n, v, p);
  return produceBench(
    angle,
    drops[id] ?? 1,
    (b, tag) => scenes[id](b, s, tag),
    (t) => data(id, n).map((row) => row.map((x) => txt(x, t))),
  );
}
let exhibits;
export function livestockCampus(angle = 0) {
  exhibits ??= jobs.map(({ id }) => {
    const [n, v] = lessons[id].demo[1];
    return livestockModel(id, n, v).parts;
  });
  return town(angle, exhibits);
}
