import { worktop } from './worktop.js';

// A single parts list drives the software and Godot renderers.
// Each part stores centre XYZ, size XYZ, colour, top radius ratio (-1 for boxes) and yaw.
const ink = '213554',
  steel = '8da8b6',
  ice = 'd9e7e7',
  gold = 'ffb729',
  wood = 'd08442',
  red = 'c45131',
  green = '12af94',
  water = '4bc9ee';
export function model(id, s, done, value) {
  const parts = worktop(ink, 'b9d6d7');
  const box = (x, y, z, w, h, d, color, top = -1, angle = 0) =>
    parts.push([x, y, z, w, h, d, color, top, angle]);
  const rod = (x, y, z, w, h, c, top = 1) => box(x, y, z, w, h, w, c, top);
  const ruler = (x, height) => {
    box(x, height / 2, 0, 0.32, height, 0.14, ice);
    for (let i = 0; i <= 20; i++)
      box(x - 0.04, (i * height) / 20, 0.08, i % 5 ? 0.1 : 0.23, 0.025, 0.02, ink);
  };
  const stage = (n) => s > n;
  const inserted = (n, i) => stage(n) || (s === n && done.includes(i));
  if ([0, 1, 78].includes(id)) {
    const silt = id === 1,
      damp = id === 78 ? 150 : 120,
      settled = id === 78 ? 120 : 100;
    const full = silt ? 150 : damp;
    const level = silt
      ? s === 0
        ? 0
        : s === 1
          ? value
          : s === 2
            ? 100
            : 150
      : !s
        ? value
        : s === 1
          ? damp
          : 160;
    const cylinder = (x, amount, liquid, deposit) => {
      rod(x, 0.13, 0, 1.67, 0.2, ink);
      rod(x, 0.198, 0, 1.69, 0.05, steel);
      // Leave the mouth open for the sample and stirring rod.
      for (let j = 0; j < 32; j++) {
        const a = (2 * Math.PI * j) / 32;
        box(x + 0.634 * Math.cos(a), 3.4, 0.634 * Math.sin(a), 0.09, 0.066, 0.134, steel, -1, -a);
      }
      // Optional final opacity marks an open glass sleeve in both renderers.
      parts.push([x, 1.815, 0, 1.26, 3.17, 1.26, '6bb0c9', 1, 0, 0, 0.18]);
      const depth = amount * 0.018;
      if (amount) rod(x, 0.23 + depth / 2, 0, 1.19, depth, 'eca852');
      if (deposit) rod(x, 0.26 + depth, 0, 1.2, 0.07, '8c4f35');
      if (liquid > amount)
        rod(x, 0.23 + (liquid + amount) * 0.009, 0, 1.17, (liquid - amount) * 0.018, water);
      ruler(x + 0.85, 3.4);
    };
    cylinder(-1.35, silt ? 0 : full, silt ? 50 : 0, false);
    cylinder(
      1.1,
      silt
        ? s >= 4
          ? 80
          : s > 0
            ? Math.max(0, level - 50)
            : 0
        : s >= 3
          ? settled
          : s === 0
            ? value
            : damp,
      level,
      silt && s >= 4,
    );
    if (s === 2 && !silt) rod(1.35, 3.61, 0, 0.08, 0.95, wood);
  } else if (id === 2 || id === 79) {
    const depth = (s === 0 ? value : 400) / 100;
    box(-0.4, 0.08, -1.84, 3, 0.08, 0.08, gold);
    box(-1.9, 0.08, depth / 2 - 1.88, 0.08, 0.08, depth, gold);
    const brick = (x, y, z, w, d, c = red) => {
      box(x, y - 0.244, z, w + 0.021, 0.04, d + 0.021, 'becdd5');
      box(x, y, z, w, 0.46, d, c);
    };
    if (s > 1) brick(-1.59, 0.29, -1.21, 0.6, 1.23);
    if (s > 2) brick(-1.1, 0.29, -1.21, 0.29, 1.23, 'e78a49');
    for (let i = 0; i < 4; i++)
      if (inserted(3, i)) {
        if (i < 2) brick(-0.59 + i * 0.63, 0.29, -1.21, 0.6, 1.23);
        else brick(-1.59, 0.29, 0.06 + (i - 2) * 1.26, 0.6, 1.22, 'de683c');
      }
    if (s >= 5) {
      for (let j = 0; j < 2; j++) brick(-1.28 + j * 1.26, 0.79, -1.54, 1.22, 0.6, 'e66c37');
      for (let j = 0; j < 4; j++) brick(-1.28, 0.79, -1 + j * 0.64, 1.22, j ? 0.6 : 0.29);
      if (s > 5) rod(-2.15, 1.01, 1.1, 0.04, 2, ink);
    }
  } else if (id === 3) {
    for (const sign of [-1, 1]) {
      box(0, 0.41, sign * 1.57, 4.35, 0.76, 0.14, wood);
      box(sign * 2.07, 0.41, 0, 0.14, 0.76, 3, wood);
    }
    for (let i = 0; i < 4; i++)
      if (inserted(1, i)) box(i % 2 ? 1.52 : -1.52, 0.14, i < 2 ? -1.04 : 1.04, 0.28, 0.24, 0.28, gold);
    if (s > 2) {
      for (let i = -3; i <= 3; i++) box(i * 0.55, 0.28, 0, 0.075, 0.08, 2.62, ink);
      for (let i = -2; i <= 2; i++) box(0, 0.36, i * 0.56, 3.72, 0.08, 0.075, ink);
    }
    if (s >= 3) {
      const h = (s === 3 ? value : 6) * 0.12;
      box(0, 0.04 + h / 2, 0, 3.99, h, 2.99, s > 4 ? ice : steel);
    }
  } else if (id === 4) {
    for (let i = 0; i < 4; i++) rod(i % 2 ? 1.54 : -1.54, 0.28, i < 2 ? -1.51 : 1.51, 0.36, 0.48, steel);
    const bends = s > 1 ? 3 : done.length;
    box(0, 0.19, -1.8, s === 0 ? value / 144 : 3.65, 0.14, 0.14, gold);
    if (bends > 0) box(1.83, 0.19, 0, 0.14, 0.14, 3.68, gold);
    if (bends > 1) box(0, 0.19, 1.8, 3.68, 0.14, 0.14, gold);
    if (bends > 2) box(-1.83, 0.19, 0, 0.14, 0.14, 3.68, gold);
    if (s >= 2)
      for (const side of [-1, 1])
        box(-1.52 + 0.17 * side, 0.31, -1.48 - 0.14 * side, 0.14, 0.14, 0.9, green, -1, -0.75);
  } else if (id === 5) {
    const layers = s < 2 ? 0 : s === 2 ? done.length : 3;
    for (let i = 0; i < layers; i++)
      box(0, 0.39 + i * 0.72, 0, 2.16, 0.71, 2.16, s >= 4 ? ice : ['8395a5', 'a6bbc5', 'becdd5'][i]);
    if (s < 4) {
      for (const side of [-1, 1]) box(side * 1.18, 1.14, 0, 0.15, 2.22, 2.38, ink);
      box(0, 1.14, -1.18, 2.24, 2.22, 0.15, steel);
      box(0, 0.16, 1.15, 2.48, 0.28, 0.12, ink);
      if (s >= 1) box(0, 0.16, 1.23, 0.8, 0.21, 0.05, gold);
    } else {
      for (const side of [-1, 1]) rod(side * 1.65, 1.7, 0, 0.27, 3.32, ink);
      box(0, 3.23, 0, 3.85, 0.28, 2.3, ink);
      rod(0, 2.83, 0, 0.86, 0.63, gold);
      box(0, 2.35, 0, 2.56, 0.25, 2.4, steel);
    }
  } else if (id === 6) {
    box(0, 0.11, 0, 4.9, 0.17, 3, steel);
    const n = s > 1 ? 3 : s === 1 ? done.length : 0;
    if (s >= 3) {
      rod(-1.1, 1.68, 0, 1.86, 3, gold, 0.5);
      rod(1.13, 1.355, 0, 2.13, 2.35, '8999a4', 0.56);
      box(0.06, 3.23, 0, 3.8, 0.07, 0.12, ink);
      ruler(2.38, 3.2);
    } else {
      for (let i = 0; i < n; i++)
        rod(0, 0.69 + i, 0, 2.08 - i * 0.34, 0.99, steel, (1.74 - i * 0.34) / (2.08 - i * 0.34));
      for (let i = 0; i < 4; i++) rod(0, 0.2 + i, 0, 2.2 - i * 0.34, 0.08, gold);
      for (const side of [-1, 1]) box(side * 0.81, 1.7, 0, 0.09, 3, 0.12, ink);
    }
  } else if (id === 7 || id === 81) {
    const h = id === 7 ? 1.12 : 0.9;
    const cut = s === 0 ? 0 : ((s === 1 ? value : id === 7 ? 25 : 16) * h) / (id === 7 ? 50 : 30);
    const left = h - cut,
      upper = id === 7 ? cut : (14 / 30) * h;
    for (const e of [-1, 1]) box(e * 1.53, 0.04 + h / 2, 0, 1.86, h, 1.2, wood);
    box(0, 0.04 + left / 2, 0, 1.2, Math.max(0.025, left), 1.2, 'efa45b');
    const lift = s > 3 ? 0 : 1.48;
    for (const e of [-1, 1]) box(0, 0.04 + h / 2 + lift, e * 1.17, 1.2, h, 1.14, 'a86030');
    const depth = s > 2 ? upper : 0;
    box(0, 0.04 + lift + (h + depth) / 2, 0, 1.2, h - depth, 1.2, 'cf7a36');
  } else if (id === 8) {
    box(0, 0.44, 0, 1.35, 0.8, 3.86, wood);
    const reach = s === 1 ? 0.6 / Math.tan((value * Math.PI) / 180) : s === 2 ? (0.6 * value) / 25 : 0.6;
    const gap = s > 3 ? 0 : 0.68;
    for (let j = 0; j < 18; j++) {
      const off = reach * ((j + 0.5) / 18 - 0.5);
      for (const k of [-1, 1]) {
        const len = 2.15 - k * off;
        box(
          off + k * (gap + len / 2),
          0.86 + 0.034 * j,
          0,
          len,
          0.035,
          1.05,
          k === 1 ? 'd68741' : 'f3b559',
        );
      }
    }
  } else if (id === 9) {
    const gap = s === 0 ? value * 0.024 : 0.048;
    if (s > 1) for (let j = 0; j < 21; j++) box((j - 10) * 0.245, 0.095, 0, 0.12, 0.15, 3.36, steel);
    for (let i = 0; i < 6; i++) {
      const laid = inserted(2, i);
      box(
        ((i % 3) - 1) * (1.62 + gap),
        laid ? 0.25 : 0.18,
        (i < 3 ? -1 : 1) * (0.81 + gap / 2),
        1.62,
        laid ? 0.16 : 0.035,
        1.62,
        laid ? (i % 2 ? '2a9c9d' : ice) : '749199',
      );
    }
    if (s > 3) box(0, 0.42, 0, 4.35, 0.16, 0.3, gold);
  } else {
    if (!s) box(0, 1.43, 0, 4, 2.8, 0.43, 'd87546');
    else {
      for (const e of [-1, 1]) box(e * 1.225, 1.43, 0, 1.55, 2.8, 0.43, 'd87546');
      box(0, 2.48, 0, 0.9, 0.7, 0.43, 'd87546');
      if (s === 1) box(0, 1.08, 0, 0.9, 2.1, 0.44, ink);
    }
    ruler(2.32, 2.85);
  }
  return parts;
}
// These anchors sit on the centre of each space on the actual bench.
export function sockets(id) {
  if (id === 2 || id === 79)
    return [
      [-0.59, 0.27, -1.21],
      [0.04, 0.27, -1.21],
      [-1.59, 0.27, 0.06],
      [-1.59, 0.27, 1.32],
    ];
  if (id === 3)
    return [
      [-1.52, 0.24, -1.04],
      [1.52, 0.24, -1.04],
      [-1.52, 0.24, 1.04],
      [1.52, 0.24, 1.04],
    ];
  if (id === 9)
    return Array.from({ length: 6 }, (_, i) => [((i % 3) - 1) * 1.668, 0.28, i < 3 ? -0.834 : 0.834]);
  return [];
}
