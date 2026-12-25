import * as T from 'three';
import { stage } from './lesson-stage.js';
import { chartKit } from './chart-kit.js';
import { sheet } from './crop-models.js';

const letters = ['A', 'B', 'C'];
const marks3 = (kit, xs, y, z, size = 0.7) => xs.map((x, i) => kit.option(letters[i], i, x, y, z, size));
const show = (marks, on, lit = on) =>
  marks.forEach((m) => {
    m.g.visible = on;
    m.halo.visible = lit;
  });
// A flat oval leaf, tilted outward around a centre.
function leaf(st, p, m, x, y, z, len, turn = 0, lift = 0.5) {
  const g = st.group(p, x, y, z),
    l = st.mesh(g, new T.SphereGeometry(0.5, 14, 10), m, len / 2, 0, 0);
  l.scale.set(len, 0.06, len * 0.42);
  g.rotation.set(0, turn, lift);
  return g;
}
// An anthurium: stem, heart-shaped spathe and spadix. `len` is the stem length.
function anthurium(st, p, x, y, z, len, colour = 0xd32f3f) {
  const g = st.group(p, x, y, z);
  st.cyl(g, st.mat(0x3f8f4a, 0, 0.6), 0, len / 2, 0, 0.05, len, 8);
  const sp = st.mesh(g, new T.SphereGeometry(0.5, 18, 12), st.mat(colour, 0, 0.35), 0, len + 0.2, 0.08);
  sp.scale.set(1, 1.2, 0.12);
  sp.rotation.x = -0.5;
  const sx = st.cyl(g, st.mat(0xf2d25a, 0, 0.6), 0, len + 0.35, 0.22, 0.06, 0.6, 8);
  sx.rotation.x = 0.6;
  return g;
}
const bloom = (st, p, x, y, z, colour, r = 0.3) => st.mesh(p, new T.SphereGeometry(r, 14, 10), st.mat(colour, 0, 0.5), x, y, z);

// Job 42. Three pots, a slotted pot being filled, a stake and the orchid.
export const orchidBench = (host, act, h) =>
  stage(host, act, { home: [[-0.4, 2.0, 0.5], [1.2, 3.6, 15], 1.08] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const green = mat(0x3f8f4a, 0, 0.6),
      clay = mat(0xb5613a, 0, 0.8),
      coal = mat(0x2a2a2a, 0, 0.9);
    shadow(scene, 0, 0.004, 0.6, 14, 5);
    const pots = group(scene, 0, 0, 0);
    cyl(pots, clay, -5.4, 0.8, 0.6, 0.9, 1.6, 24);
    const vase = cyl(pots, kit.glass, -0.6, 1.0, 0.6, 0.7, 2.0, 24);
    vase.castShadow = false;
    const slotted = (p, x) => {
      const g = group(p, x, 0, 0.6);
      mesh(g, new T.CylinderGeometry(1.1, 0.85, 1.6, 28, 1, true), clay, 0, 0.8, 0).material.side = T.DoubleSide;
      cyl(g, clay, 0, 0.05, 0, 0.85, 0.1, 28);
      for (let k = 0; k < 10; k++) {
        const a = (k * Math.PI) / 5;
        box(g, mat(0x1c1410, 0, 1), Math.sin(a) * 1.0, 0.8, Math.cos(a) * 1.0, 0.16, 0.9, 0.1).rotation.y = a;
      }
      return g;
    };
    slotted(pots, -3.0);
    const marks = marks3(kit, [-5.4, -3.0, -0.6], 2.9, 0.6);
    const pot = slotted(scene, 0),
      fill = cyl(pot, mat(0x4d3a30, 0, 1), 0, 0.2, 0, 0.9, 0.2, 24),
      stake = cyl(pot, mat(0xcaa46a, 0, 0.7), 0.35, 2.2, -0.2, 0.05, 4.2, 8),
      tie = mesh(pot, new T.TorusGeometry(0.16, 0.03, 6, 16), mat(0xf7f9f6, 0, 0.6), 0.2, 2.6, -0.1);
    tie.rotation.x = Math.PI / 2;
    // Mixing tray: six scoops.
    const tray = group(scene, -4.2, 0, 2.4);
    box(tray, mat(0xdfe7e6, 0.02, 0.4), 0, 0.05, 0, 5.0, 0.1, 1.3, 0.1);
    const scoops = [0, 1, 2, 3, 4, 5].map((k) => mesh(tray, new T.DodecahedronGeometry(0.3), coal, -1.9 + k * 0.76, 0.38, 0));
    // The orchid.
    const plant = group(scene, 4.6, 0.1, 0.8);
    [-0.5, 0, 0.5].forEach((a) => (cyl(plant, mat(0xa9b89a, 0, 0.7), a * 0.5, -0.0, 0, 0.06, 0.9, 8).rotation.z = a));
    [0, 1, 2, 3].forEach((k) => leaf(st, plant, green, 0, 0.5 + (k % 2) * 0.12, 0, 1.7, k * (Math.PI / 2) + 0.4, 0.45));
    cyl(plant, green, 0.1, 1.8, 0, 0.04, 2.8, 8);
    [[0.15, 2.4, 0.15], [-0.15, 2.8, 0.1], [0.2, 3.15, 0.05]].forEach(([x, y, z]) => bloom(st, plant, x, y, z, 0xc86ad6, 0.24));
    return (s) => {
      const i = h.at(s),
        coalN = i >= 2 ? h.val(s, 2) : 0,
        level = i >= 3 ? h.val(s, 3) : 0,
        top = 0.2 + (level / 6) * 1.3;
      pots.visible = i < 1;
      show(marks, i < 1, i === 0);
      pot.visible = i >= 1;
      tray.visible = i >= 2;
      scoops.forEach((m, k) => (m.material = k < coalN ? coal : clay));
      fill.visible = level > 0;
      fill.scale.y = Math.max(0.05, (top - 0.1) / 0.2);
      fill.position.y = 0.1 + (top - 0.1) / 2;
      stake.visible = i >= 3;
      tie.visible = h.ok(s, 4);
      plant.position.set(i >= 4 ? 0 : 4.6, i >= 4 ? top + 0.3 : 0.5, i >= 4 ? 0.6 : 0.8);
    };
  });

// Job 43. Three leaves to grade, an underwater cut, a balance and the sleeve.
export const foliageBench = (host, act, h) =>
  stage(host, act, { home: [[-0.4, 1.7, 0.5], [1.2, 3.8, 15], 1.0] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit);
    shadow(scene, 0, 0.004, 0.6, 14, 5);
    box(scene, mat(0xdfe7e6, 0.02, 0.4), -4.6, 0.05, 0.8, 6.4, 0.1, 2.8, 0.12);
    const tints = [0x4f9a3a, 0xb8b23c, 0x2f8a45];
    tints.forEach((c, k) => {
      const g = leaf(st, scene, mat(c, 0, 0.5), -7.2 + k * 2.1, 0.2, 0.8, 1.9, -0.3, 0.02);
      if (k === 0) [[0.5, 0.2], [1.0, -0.15], [1.4, 0.1]].forEach(([x, z]) => cyl(g, mat(0x5a3a22, 0, 0.9), x, 0.04, z, 0.1, 0.02, 10));
    });
    const marks = marks3(kit, [-6.4, -4.3, -2.2], 1.5, 0.6);
    // Basin with a stem to cut.
    const basin = group(scene, 1.2, 0, 0.8);
    box(basin, kit.glass, 0, 0.6, 0, 5.6, 1.2, 2.0).castShadow = false;
    box(basin, mat(0x4aa3d8, 0, 0.2, { transparent: true, opacity: 0.55 }), 0, 0.45, 0, 5.4, 0.8, 1.8).castShadow = false;
    const stem = group(basin, 2.2, 0.4, 0),
      rod = cyl(stem, mat(0x3f8f4a, 0, 0.6), 0, 0, 0, 0.07, 1, 8);
    rod.rotation.z = Math.PI / 2;
    const blade = leaf(st, stem, mat(0x2f8a45, 0, 0.5), 0, 0, 0, 1.6, Math.PI, 0.02);
    const paint = sheet(st, kit, 1.2, 3.2, -1.0, 3.6, 1.3, 540, 195);
    // Balance.
    const scale = group(scene, 6.4, 0, 0.8);
    box(scale, mat(0xe6eaea, 0.1, 0.4), 0, 0.25, 0, 2.6, 0.5, 2.2, 0.1);
    leaf(st, scale, mat(0x2f8a45, 0, 0.5), -0.9, 0.56, 0, 1.8, 0, 0.02);
    ch.label(scale, 0, 2.3, 0, 3.4, 0.5, '200 g  →  190 g', 0.32, '#ffdc81');
    const sleeve = mesh(scene, new T.ConeGeometry(0.9, 2.6, 20, 1, true), mat(0xf7f9f6, 0, 0.4, { transparent: true, opacity: 0.5 }), 1.2, 2.6, 2.6);
    sleeve.rotation.x = Math.PI;
    sleeve.castShadow = false;
    const sleeved = leaf(st, scene, mat(0x2f8a45, 0, 0.5), 1.2, 1.6, 2.6, 2.2, 0, Math.PI / 2);
    return (s) => {
      const i = h.at(s),
        cut = i >= 2 ? h.val(s, 2) : 0,
        len = (35 - cut) / 10;
      show(marks, i < 1, i === 0);
      basin.visible = i >= 1;
      rod.scale.y = len;
      rod.position.x = -len / 2;
      blade.position.x = 0;
      scale.visible = i >= 3;
      sleeve.visible = sleeved.visible = h.ok(s, 4);
      paint(i >= 2 ? String(cut) : '', (c, w, ht) => {
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, ht);
        if (i < 2) return;
        c.fillStyle = '#ffdc81';
        c.textAlign = 'center';
        c.font = 'bold 96px sans-serif';
        c.fillText(35 - cut + ' cm', w / 2, 130);
      });
    };
  });

// Job 44. Three flowers to grade, then cartons for a fifteen-flower order.
export const anthuriumBench = (host, act, h) =>
  stage(host, act, { home: [[-0.6, 2.2, 0.5], [1.2, 3.8, 15], 0.9] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit);
    shadow(scene, 0, 0.004, 0.6, 14, 5);
    const rack = group(scene, -4.8, 0, 0.6);
    box(rack, mat(0x55707a, 0.1, 0.6), 0, 0.25, 0, 5.6, 0.5, 1.2, 0.1);
    anthurium(st, rack, -1.9, 0.5, 0, 3.0);
    anthurium(st, rack, 0, 0.5, 0, 1.3);
    const hurt = anthurium(st, rack, 1.9, 0.5, 0, 2.9, 0x9c3140);
    cyl(hurt, mat(0x4a1c1c, 0, 0.9), 0.1, 3.15, 0.2, 0.14, 0.03, 10).rotation.x = 1.1;
    const marks = marks3(kit, [-6.7, -4.8, -2.9], 4.7, 0.6);
    // Holding bucket and wrapped base.
    const bucket = kit.vessel(-4.8, 3.0, null, 0.8, 1.2);
    const cotton = mesh(rack, new T.SphereGeometry(0.2, 12, 10), mat(0xf7f9f6, 0, 0.9), -1.9, 0.62, 0);
    // Cartons.
    const cartons = [0, 1, 2, 3, 4].map((k) => {
      const g = group(scene, 1.0 + (k % 3) * 2.9, 0, k < 3 ? 0.2 : 2.6);
      box(g, mat(0xc79a62, 0, 0.9), 0, 0.3, 0, 2.6, 0.6, 1.5, 0.04);
      for (let n = 0; n < 5; n++) {
        const f = anthurium(st, g, -0.9 + n * 0.45, 0.62, n % 2 ? -0.55 : 0.55, 0.9);
        f.rotation.x = n % 2 ? Math.PI / 2 : -Math.PI / 2;
        f.scale.setScalar(0.55);
      }
      return g;
    });
    const note = group(scene, 3.9, 0, -1.4);
    ch.label(note, 0, 2.6, 0, 4.6, 0.6, '15 ÷ 5', 0.42, '#ffdc81');
    return (s) => {
      const i = h.at(s),
        n = i >= 3 ? h.val(s, 3) : 0;
      show(marks, i < 1, i === 0);
      bucket.g.visible = i >= 1;
      bucket.fill(i >= 1 ? 0.5 : 0, 0x4aa3d8, 0.6);
      cotton.visible = i >= 3;
      cartons.forEach((g, k) => (g.visible = k < n));
      note.visible = i === 3;
    };
  });

// Job 45. Three containers, then a low bowl arrangement whose height can be set.
export const centreBench = (host, act, h) =>
  stage(host, act, { home: [[0, 2.4, 0.5], [1.2, 3.4, 15], 0.98] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const white = mat(0xf2efe6, 0.05, 0.4),
      green = mat(0x3f8f4a, 0, 0.6),
      u = 0.125; // one unit is 8 cm
    shadow(scene, 0, 0.004, 0.6, 14, 6);
    cyl(scene, mat(0x8a5a3a, 0, 0.6), 0, 0.1, 0.6, 7.2, 0.2, 48);
    const set = group(scene, 0, 0.2, 0);
    cyl(set, white, -4.2, 1.6, 0.6, 0.6, 3.2, 20);
    const bowlOf = (p, x) => mesh(p, new T.CylinderGeometry(1.7, 1.1, 1.0, 32), white, x, 0.5, 0.6);
    bowlOf(set, 0);
    cyl(set, white, 4.2, 1.2, 0.6, 0.18, 2.4, 12);
    cyl(set, white, 4.2, 2.45, 0.6, 0.7, 0.1, 20);
    const marks = marks3(kit, [-4.2, 0, 4.2], 4.4, 0.6);
    const piece = group(scene, 0, 0.2, 0);
    bowlOf(piece, 0);
    const foam = cyl(piece, mat(0x4f7d4a, 0, 1), 0, 1.02, 0.6, 1.3, 0.2, 24);
    const stems = [0, 1, 2, 3, 4].map((k) => {
      const a = (k * 2 * Math.PI) / 5,
        g = group(piece, Math.sin(a) * 0.6, 1.0, 0.6 + Math.cos(a) * 0.6),
        rod = cyl(g, green, 0, 0.5, 0, 0.04, 1, 8),
        head = bloom(st, g, 0, 1, 0, 0xe2557a, 0.34);
      return { rod, head };
    });
    const ring = [0, 1, 2, 3, 4, 5, 6, 7].map((k) => leaf(st, piece, green, Math.sin((k * Math.PI) / 4) * 1.1, 1.05, 0.6 + Math.cos((k * Math.PI) / 4) * 1.1, 1.5, (k * Math.PI) / 4 - Math.PI / 2, -0.1));
    const accents = [0, 1, 2, 3, 4, 5].map((k) => bloom(st, piece, Math.sin((k * Math.PI) / 3 + 0.5) * 1.0, 1.5, 0.6 + Math.cos((k * Math.PI) / 3 + 0.5) * 1.0, 0xf2c744, 0.18));
    const paint = sheet(st, kit, 5.2, 3.4, -0.6, 3.6, 1.6, 540, 240);
    return (s) => {
      const i = h.at(s),
        tall = i >= 2 ? h.val(s, 2) : 0,
        len = Math.max(0.2, tall * u);
      set.visible = i < 1;
      show(marks, i < 1, i === 0);
      piece.visible = i >= 1;
      foam.visible = i >= 2;
      stems.forEach(({ rod, head }) => {
        rod.visible = head.visible = i >= 2;
        rod.scale.y = len;
        rod.position.y = len / 2;
        head.position.y = len;
      });
      ring.forEach((g) => (g.visible = i >= 4));
      accents.forEach((m) => (m.visible = h.ok(s, 4)));
      paint(i >= 2 ? String(tall) : '', (c, w, ht) => {
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, ht);
        if (i < 2) return;
        c.textAlign = 'center';
        c.fillStyle = '#ffdc81';
        c.font = 'bold 92px sans-serif';
        c.fillText(8 + tall + ' cm', w / 2, 120);
        c.fillStyle = '#cfd8d6';
        c.font = '48px sans-serif';
        c.fillText('8 + ' + tall, w / 2, 200);
      });
    };
  });

// Job 46. A 1:100 site model: the road is south (towards the viewer). One unit is 1 m.
export const gardenBench = (host, act, h) =>
  stage(host, act, { home: [[0, 0.8, 0.4], [1.0, 9.5, 13], 0.82] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit),
      grass = mat(0x6fae52, 0, 0.9),
      soil = mat(0x9b8466, 0, 1);
    box(scene, soil, 0, 0.05, 0, 16, 0.1, 13, 0.05);
    box(scene, mat(0x4a4f52, 0, 0.9), 0, 0.06, 7.4, 16, 0.12, 1.8);
    // House with door on the south wall and a window on the east wall.
    box(scene, mat(0xf2efe6, 0, 0.7), 0.5, 1.1, -2.6, 6, 2.2, 4.4, 0.05);
    const roof = mesh(scene, new T.ConeGeometry(4.6, 1.6, 4), mat(0xb5553a, 0, 0.8), 0.5, 3.0, -2.6);
    roof.rotation.y = Math.PI / 4;
    roof.scale.z = 0.8;
    box(scene, mat(0x6b4a2f, 0, 0.7), 0.5, 0.7, -0.38, 0.9, 1.4, 0.06);
    box(scene, mat(0x9fd3ea, 0.2, 0.2), 3.52, 1.3, -2.6, 0.06, 0.8, 1.4);
    // Driveway on the west, tree on the east.
    box(scene, mat(0x8a8f92, 0, 0.9), -5.6, 0.11, 2.4, 2.6, 0.04, 8.2);
    cyl(scene, mat(0x6b4a2f, 0, 0.9), 5.6, 1.1, 2.6, 0.3, 2.2, 10);
    mesh(scene, new T.SphereGeometry(1.9, 18, 14), mat(0x3f8f4a, 0, 0.9), 5.6, 3.2, 2.6);
    const marks = [kit.option('A', 0, 5.6, 0.9, 4.6, 0.8), kit.option('B', 1, 0.5, 0.9, 0.6, 0.8), kit.option('C', 2, -5.6, 0.9, 3.0, 0.8)];
    const bench = box(scene, mat(0xcaa46a, 0, 0.7), 5.6, 0.4, 4.4, 1.6, 0.25, 0.5, 0.04);
    const path = box(scene, mat(0xd9cfb8, 0, 0.9), 0.5, 0.12, 0, 1.0, 0.04, 1);
    const lawn = box(scene, grass, 3.2, 0.11, 3.0, 4.2, 0.03, 5.6, 0.05);
    const beds = [-3.6, -1.2, 1.2, 3.6].map((x) => box(scene, mat(0x5a3d24, 0, 1), x + 0.5, 0.16, -5.6, 1.8, 0.14, 1.0, 0.04));
    beds.forEach((b) => [-0.5, 0, 0.5].forEach((dx) => kit.seedling(b, dx, 0.07, 0, 0.5)));
    const borders = group(scene, 0, 0, 0);
    for (let x = -3.4; x <= 6.6; x += 0.8) bloom(st, borders, x, 0.3, 6.1, x * 10 % 3 ? 0xe2557a : 0xf2c744, 0.22);
    for (let z = -4.4; z <= 0.6; z += 0.8) bloom(st, borders, 7.2, 0.3, z, 0xc86ad6, 0.22);
    ch.label(scene, 0, 0.9, 7.4, 3.0, 0.6, 'S · ROAD', 0.4, '#cfd8d6');
    const paint = sheet(st, kit, -5.6, 3.4, -5.4, 3.6, 1.6, 540, 240);
    return (s) => {
      const i = h.at(s),
        len = i >= 1 ? h.val(s, 1) : 0;
      show(marks, i < 1, i === 0);
      bench.visible = i >= 1;
      path.visible = len > 0;
      path.scale.z = Math.max(0.1, len);
      path.position.z = 6.5 - len / 2 - 0.5 + 0.5; // starts at the road edge (z 6.5) and runs north
      lawn.visible = i >= 3;
      beds.forEach((b) => (b.visible = i >= 4));
      borders.visible = h.ok(s, 4);
      paint(i >= 1 ? String(len) : '', (c, w, ht) => {
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, ht);
        c.textAlign = 'center';
        c.fillStyle = '#cfd8d6';
        c.font = '50px sans-serif';
        c.fillText('1 : 100', w / 2, 80);
        if (i < 1) return;
        c.fillStyle = '#ffdc81';
        c.font = 'bold 84px sans-serif';
        c.fillText(len + ' cm = ' + len + ' m', w / 2, 185);
      });
    };
  });
