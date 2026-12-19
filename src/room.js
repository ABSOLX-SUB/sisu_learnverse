import { rows } from './classmates.js';
import * as T from 'three';
import {
  V,
  pi,
  rand,
  pick,
  material,
  mesh,
  group,
  box,
  ball,
  cyl,
  rod,
  line,
  ring,
  texture,
  surfaces,
  shade,
  consolidate,
} from './studio.js';
const cream = 0xffe8c4,
  gold = 0xc88e44,
  trim = 0xa4815f,
  walnut = 0x614635,
  metal = 0x302e28;
const jacket = [
  0x343a3c, 0xb65c35, 0x697272, 0x74442d, 0xc79257, 0x93836b, 0xefe1ce, 0xe5b895, 0x424741,
];
const bronze = material(0xc89c68, { metalness: 0.4, roughness: 0.34 });
function volume(p, x, y, z, w, h, d, m) {
  const g = group(p, x, y, z);
  box(g, m, 0, 0, 0, w, h, d, 0.012);
  box(g, 0xefe0bf, 0.013, 0, 0.012, w, h * 0.72, d * 0.96);
  box(g, m, -w / 2, 0, 0, 0.025, h, d, 0.01);
  return g;
}
function stack(p, x, y, z, n = 4, s = 1) {
  const g = group(p, x, y, z);
  g.scale.setScalar(s);
  for (let i = 0; i < n; i++)
    volume(g, 0, i * 0.105 + 0.055, 0, 0.76, 0.107, 0.54, pick(jacket)).rotation.y =
      (rand() - 0.5) * 0.55;
  shade(g, 0, 0, 0, 1.3, 1);
  return g;
}
function plant(p, x, y, z, k) {
  const g = group(p, x, y, z);
  g.scale.setScalar(k);
  shade(g, 0, 0, 0, 1.7, 1.6, 0.5);
  cyl(g, 0xc16b47, 0, 0.3, 0, 0.42, 0.6, 0.28);
  cyl(g, 0xe18d65, 0, 0.565, 0, 0.45, 0.12);
  cyl(g, 0x483327, 0, 0.625, 0, 0.405, 0.009);
  for (let i = 0; i < 24; i++) {
    const a = rand() * pi * 2,
      b = rand(),
      h = 0.89 + b * 1.54,
      r = (0.24 + rand() * 0.42) * (1.5 - b);
    const X = Math.sin(a) * r,
      Z = Math.cos(a) * r;
    const c = pick([0x394331, 0x545c3b, 0x283628, 0x7d8056, 0x626d4b]);
    rod(g, 0x446631, [0, 0.48, 0], [X, h, Z], 0.014);
    const leaf = group(g, X, h, Z);
    leaf.rotation.order = 'YXZ';
    leaf.rotation.y = a;
    leaf.rotation.x = 0.52 + rand() * 1.21;
    const o = ball(leaf, c, 0, 0.28, 0, 0.19, 0.425, 0.039, 10);
    o.rotation.x = 0.18;
    rod(leaf, 0x9aa94c, [0, 0, 0.003], [0, 0.63, 0.092], 0.009, 0.002);
  }
}
function shelf(p, x, z, w, rows, s) {
  const g = group(p, x, 0, z);
  const h = rows * 0.81 + 0.19;
  box(g, 0x402f24, 0, h / 2, -0.34, w, h, 0.08);
  for (const sign of [-1, 1]) box(g, s.wood, (sign * (w - 0.08)) / 2, h / 2, 0, 0.09, h, 0.79);
  for (let i = 0; i <= rows; i++) {
    const y = 0.14 + i * 0.81;
    box(g, s.wood, 0, y, 0, w + 0.05, 0.105, 0.8, 0.016);
    if (i === rows) break;
    // The lip of the shelf shades the recessed books underneath it.
    const recess = shade(g, 0, y + 0.755, 0.35, w - 0.09, 0.68, 0.66);
    recess.rotation.x = 0;
    let t = -w / 2 + 0.1;
    while (t < w / 2 - 0.27) {
      const bw = 0.082 + rand() * 0.109,
        bh = 0.39 + rand() * 0.31,
        bz = rand() * 0.11;
      box(g, pick(jacket), t + bw / 2, y + 0.052 + bh / 2, bz, bw, bh, 0.43);
      if (rand() > 0.25) box(g, cream, t + bw / 2, y + 0.16, bz + 0.219, bw * 0.84, 0.022, 0.01);
      if (rand() > 0.65)
        box(g, cream, t + bw / 2, y + bh - 0.045, bz + 0.219, bw * 0.8, 0.049, 0.01);
      t += bw + 0.013 + rand() * 0.012;
    }
  }
  return h;
}
function clock(p, x, y) {
  const g = group(p, x, y, 0.13);
  cyl(g, metal, 0, 0, 0, 0.48, 0.17, 0.48, 48).rotation.x = pi / 2;
  cyl(g, 0xfffae3, 0, 0, 0.092, 0.425, 0.018, 0.425, 48).rotation.x = pi / 2;
  for (let i = 0; i < 12; i++) {
    let a = (i * pi) / 6;
    box(g, metal, 0.367 * Math.cos(a), 0.367 * Math.sin(a), 0.109, 0.057, 0.016, 0.019).rotation.z =
      a;
  }
  function hand(z, length, width, paint, tail = 0) {
    const pivot = group(g, 0, 0, z);
    box(pivot, paint, 0, (length - tail) / 2, 0, width, length + tail, 0.008, 0.003);
    return pivot;
  }
  const hands = [
    hand(0.119, 0.219, 0.036, metal),
    hand(0.133, 0.314, 0.022, metal),
    hand(0.148, 0.345, 0.011, 0xb5372f, 0.075),
  ];
  ball(g, trim, 0, 0, 0.161, 0.029);
  return hands;
}
function desk(p, x, z, s) {
  const g = group(p, x, 0, z);
  g.rotation.y = (rand() - 0.5) * 0.075;
  const tube = 0x38423e;
  shade(g, 0, 0.001, 0.3, 3.6, 3.2);
  box(g, s.wood, 0, 1.035, 0, 1.81, 0.104, 1.04, 0.039);
  box(g, walnut, 0, 0.836, 0, 1.58, 0.22, 0.84, 0.025);
  box(g, 0x392219, 0, 0.854, 0.423, 1.4, 0.13, 0.01);
  for (let a of [-1, 1]) {
    const xx = 0.694 * a;
    line(
      g,
      tube,
      [
        [xx, 0.966, -0.37],
        [xx, 0.16, -0.37],
        [xx, 0.072, -0.29],
        [xx, 0.072, 0.33],
        [xx, 0.16, 0.38],
        [xx, 0.965, 0.38],
      ],
      0.044,
    );
    for (const b of [-1, 1]) ball(g, metal, xx, 0.053, b * 0.3, 0.068, 0.054, 0.105, 9);
  }
  const ch = group(g, rand() * 0.18 - 0.09, 0, 0.93 + rand() * 0.19);
  ch.rotation.y = rand() * 0.17 - 0.085;
  for (let a of [-1, 1]) {
    rod(ch, tube, [a * 0.43, 0.055, 0.37], [a * 0.36, 1.26, 0.376], 0.037);
    rod(ch, tube, [a * 0.43, 0.055, -0.38], [a * 0.35, 0.59, -0.23], 0.037);
    rod(ch, tube, [a * 0.36, 0.51, -0.26], [a * 0.36, 0.51, 0.4], 0.04);
  }
  box(ch, s.wood, 0, 0.61, 0, 0.97, 0.109, 0.8, 0.045);
  box(ch, s.wood, 0, 1.176, 0.403, 1.01, 0.359, 0.099, 0.046).rotation.x = 0.1;
  for (const a of [-1, 1]) ball(ch, bronze, a * 0.352, 1.19, 0.463, 0.025, 0.025, 0.01, 8);
}
function windows(p, side) {
  const g = group(p, side * 6.35, 0, 0);
  g.rotation.y = (-side * pi) / 2;
  const start = side * 11;
  for (let i = 0; i < 7; i++) {
    const x = side * (1.59 + 3.18 * i);

    box(g, 0xfff3df, x, 6.15, 0, 3.2, 0.94, 0.32);
    box(g, 0xf4deba, x, 0.48, 0, 3.2, 0.97, 0.32);
    for (const k of [-1, 1]) {
      box(g, 0xfcead2, x + k * 1.51, 3.4, 0, 0.29, 5.3, 0.34);
      box(g, 0xfbf1db, x + k * 1.38, 3.33, 0.166, 0.102, 4.78, 0.18);
    }
    box(g, 0xffefd2, x, 1.01, 0.194, 3.13, 0.152, 0.54);
    box(g, cream, x, 3.36, 0.12, 0.09, 4.72, 0.13);
    for (const y of [2.45, 4.36, 5.67]) box(g, 0xfff3d9, x, y, 0.12, 2.75, 0.082, 0.14);
  }
  box(g, trim, start, 0.144, 0.2, 22, 0.26, 0.14);
  const view = texture(1024, 512, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, '#d6d3c9');
    grad.addColorStop(0.52, '#fffdf7');
    grad.addColorStop(0.72, '#fff8eb');
    grad.addColorStop(1, '#dad4c4');
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 240; i++) {
      c.fillStyle = '#ffffff3c';
      c.beginPath();
      c.ellipse(rand() * w, 160 + rand() * 100, 8 + rand() * 65, rand() * 18, 0, 0, 7);
      c.fill();
    }
    for (let i = 0; i < 55; i++) {
      const x = rand() * w,
        y = 265 + rand() * 140,
        r = 24 + rand() * 58;
      c.fillStyle = pick(['#bfbfac', '#e5e1d8', '#a1a18f', '#dcd7c9', '#929483']);
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
    }
  });
  const outside = mesh(
    g,
    new T.PlaneGeometry(40, 13),
    new T.MeshBasicMaterial({ map: view }),
    start,
    3,
    -3.8,
  );
  outside.castShadow = false;
  return outside.material;
}
export function buildRoom(scene, editable = false) {
  const s = surfaces(),
    p = group(scene);
  box(p, s.wall, 0, 3.35, -0.112, 12.9, 6.7, 0.22);
  box(p, s.floor, 0, -0.115, 11, 13, 0.23, 22.5);
  box(p, 0xac8e71, 0, 6.66, 11, 13, 0.11, 22.4);
  windows(p, -1);
  const courtyardBackdrop = windows(p, 1);
  for (const y of [0.135, 1.02, 6.48]) box(p, trim, 0, y, 0.045, 12.7, 0.18, 0.16);
  box(p, 0xac8462, 0, 0.545, 0.025, 12.65, 0.87, 0.05);
  for (let i = -18; i < 19; i++) box(p, 0x8b6848, i * 0.346, 0.56, 0.06, 0.022, 0.84, 0.023);
  // Timber frame, green board, chalk rail and eraser.
  const cy = 3.21;
  box(p, walnut, 0, cy, 0.105, 8.67, 4.22, 0.18, 0.055);
  box(p, s.wood, 0, cy, 0.195, 8.6, 4.14, 0.105, 0.022);
  box(p, 0x102a29, 0, cy, 0.246, 8.39, 3.94, 0.027);
  box(p, s.board, 0, cy, 0.267, 8.32, 3.87, 0.029).name = 'Chalkboard';
  box(p, s.wood, 0, 1.155, 0.319, 8.72, 0.102, 0.41, 0.02);
  for (let i = 0; i < 9; i++)
    cyl(
      p,
      pick([cream, 0xffffed, 0xffd566]),
      -3.91 + i * 0.193,
      1.237,
      0.38,
      0.024,
      0.165,
    ).rotation.z = pi / 2;
  box(p, walnut, 1.21, 1.255, 0.34, 0.47, 0.1, 0.2, 0.02);
  box(p, 0x384749, 1.21, 1.22, 0.34, 0.47, 0.037, 0.21);
  const hands = clock(scene, 5.47, 4.985);
  const shelfH = shelf(p, 5.33, 0.57, 1.87, 4, s);
  plant(p, 5.843, shelfH + 0.01, 0.584, 0.26);
  plant(p, -5.45, 0, 1.38, 1.17);
  const low = shelf(p, -3.984, 0.66, 2.38, 2, s);
  stack(p, -4.77, low, 0.75, 3, 0.73);
  // A brass-mounted globe, free to turn.
  const axis = group(scene, -3.81, low + 1.015, 0.916);
  axis.rotation.z = -0.31;
  const globe = ball(axis, s.earth, 0, 0, 0, 0.726, 0.726, 0.726, 56);
  globe.rotation.y = -pi * 0.94;
  ring(p, bronze, -3.81, low + 1.015, 0.916, 0.8, 0.033);
  cyl(p, bronze, -3.81, low + 0.15, 0.916, 0.07, 0.269);
  cyl(p, walnut, -3.81, low + 0.045, 0.916, 0.37, 0.105);
  shade(p, -3.81, low + 0.005, 0.916, 1.4, 1.25);
  // Demonstration bench.
  box(p, s.wood, 0.52, 1.224, 2.185, 6.36, 0.179, 1.4, 0.053);
  box(p, trim, 0.52, 0.638, 2.57, 6.06, 1.054, 0.16);
  for (let i = -10; i <= 10; i++) box(p, walnut, 0.52 + i * 0.295, 0.63, 2.657, 0.022, 1, 0.03);
  for (const k of [-1, 1]) box(p, walnut, 0.52 + k * 3, 0.583, 2.19, 0.163, 1.18, 1.14);
  shade(p, 0, 0, 2.11, 7, 3, 0.55);
  stack(p, -0.73, 1.32, 2.18, 3, 0.96);
  stack(p, -0.17, 1.32, 2.49, 2, 0.74);
  cyl(p, 0x4f6659, 0.39, 1.514, 2.16, 0.138, 0.4, 0.11);
  for (let i = 0; i < 12; i++)
    rod(
      p,
      pick(jacket),
      [0.39, 1.5, 2.16],
      [0.39 + (rand() - 0.5) * 0.37, 1.785 + rand() * 0.25, 2.16 + (rand() - 0.5) * 0.35],
      0.016,
    );
  plant(p, -2.32, 1.316, 1.82, 0.32);
  for (const { z, seats } of rows) for (const x of seats) desk(p, x, z, s);
  for (let row = 0; row < 2; row++)
    for (const x of [-3.94, 3.94]) {
      const z = 2.25 + row * 4.58;
      cyl(p, metal, x, 6.18, z, 0.016, 0.96);
      cyl(p, metal, x, 5.75, z, 0.108, 0.292);
      cyl(p, 0x46443b, x, 5.508, z, 0.128, 0.308, 0.546);
      cyl(p, 0xffcd77, x, 5.348, z, 0.547, 0.025);
      ball(p, new T.MeshBasicMaterial({ color: 0xfff1ca }), x, 5.31, z, 0.108);
    }
  // A single local frame keeps the light, rings and base together on the top shelf.
  const display = group(scene, 4.85, shelfH + 0.001, 0.584);
  display.scale.setScalar(0.805);
  const crystal = group(display, 0, 0.745, 0);
  cyl(display, metal, 0, 0.065, 0, 0.498, 0.13);
  cyl(display, bronze, 0, 0.146, 0, 0.428, 0.04);
  shade(display, 0, 0.003, 0, 1.39, 0.96);
  const cut = mesh(
    crystal,
    new T.OctahedronGeometry(0.39),
    material(0xe09b58, { metalness: 0.35, roughness: 0.17, flatShading: true, emissive: 0x733414 }),
  );
  cut.scale.y = 1.24;
  const orbit = ring(crystal, bronze, 0, 0, 0, 0.517, 0.021);
  orbit.rotation.y = 0.38;
  orbit.rotation.x = -0.26;
  ring(crystal, bronze, 0, 0, 0, 0.55, 0.014).rotation.x = 1.91;
  const light = new T.PointLight(0xffcf91, 0.98, 1.18);
  light.position.set(0, 0.315, 0);
  display.add(light);
  if (!editable) consolidate(p);
  return { globe, crystal, display, hands, courtyardBackdrop, wall: s.wall, wood: s.wood };
}
