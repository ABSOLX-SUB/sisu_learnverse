import * as T from 'three';
import { stage } from './lesson-stage.js';

// Job 17. A glass tank filled in stages, an air line, and a transport bag floated before release.
export const tankBench = (host, act, h) =>
  stage(host, act, { home: [[0.9, 2.0, 0], [1.4, 3.2, 13], 1.08] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const D = 0.55, // height of one scale division
      green = mat(0x2f8f4a, 0, 0.6),
      grey = mat(0x8d9799, 0.1, 0.7),
      dark = mat(0x22292c, 0.2, 0.5),
      water = mat(0x6fc3e0, 0, 0.1, { transparent: true, opacity: 0.45, depthWrite: false }),
      orange = mat(0xf08a2c, 0, 0.5);
    shadow(scene, 0, 0.004, 0, 9, 5);
    box(scene, dark, 0, 0.05, 0, 6.3, 0.1, 3.3);
    for (const [x, z, w, d] of [
      [0, 1.5, 6, 0.06],
      [0, -1.5, 6, 0.06],
      [3, 0, 0.06, 3],
      [-3, 0, 0.06, 3],
    ]) {
      const g = box(scene, kit.glass, x, 1.95, z, w, 3.7, d);
      g.castShadow = false;
      g.renderOrder = 4;
    }
    box(scene, mat(0x9a8468, 0, 1), 0, 0.25, 0, 5.9, 0.3, 2.9);
    const pool = box(scene, water, 0, 0.4, 0, 5.9, 1, 2.9);
    pool.castShadow = false;
    pool.renderOrder = 2;
    kit.rule(3.5, 0.4, 1.5, D, 6, 1, 0.6);
    const plants = group(scene, 0, 0.4, 0);
    for (const [x, z, n] of [
      [-1.0, 0.3, 6],
      [-1.7, -0.5, 5],
      [2.2, -0.6, 5],
    ])
      for (let i = 0; i < n; i++) {
        const l = kit.leaf(plants, green, x + Math.cos(i * 2.3) * 0.18, 0.5 + i * 0.16, z + Math.sin(i * 2.3) * 0.18, i * 2.3, 0.75, 1.1);
        l.castShadow = false;
      }
    cyl(scene, grey, 1.0, 0.5, 0, 0.22, 0.2, 16);
    const hose = mat(0xd9e6e8, 0, 0.4, { transparent: true, opacity: 0.8 });
    cyl(scene, hose, 1.0, 2.35, 0, 0.035, 3.5, 8);
    cyl(scene, hose, 2.9, 4.1, 0, 0.035, 3.8, 8).rotation.z = Math.PI / 2;
    cyl(scene, hose, 4.8, 2.35, 0, 0.035, 3.5, 8);
    box(scene, dark, 4.8, 0.3, 0, 1.0, 0.6, 0.8, 0.1);
    box(scene, dark, -2.5, 2.4, -1.1, 0.7, 2.6, 0.5, 0.06);
    const bubbles = Array.from({ length: 9 }, (_, i) =>
      mesh(scene, new T.SphereGeometry(0.05 + (i % 3) * 0.015, 8, 6), mat(0xffffff, 0, 0.1, { transparent: true, opacity: 0.7 }), 1.0 + Math.sin(i * 1.9) * 0.16, 0.7 + i * 0.3, Math.cos(i * 1.3) * 0.14),
    );
    const marks = [kit.option('A', 0, -1.0, 4.9, 0.3), kit.option('B', 1, 1.0, 4.9, 0.3), kit.option('C', 2, -2.5, 4.9, 0.3)];
    const fish = (p) => {
      const g = group(p, 0, 0, 0);
      const b = mesh(g, new T.SphereGeometry(0.2, 14, 10), orange);
      b.scale.set(1.5, 0.9, 0.6);
      const tail = mesh(g, new T.ConeGeometry(0.16, 0.26, 4), orange, -0.38, 0, 0);
      tail.rotation.z = -Math.PI / 2;
      tail.scale.z = 0.3;
      return g;
    };
    const bag = group(scene, -0.3, 0, 0.4),
      skin = mesh(bag, new T.SphereGeometry(0.62, 20, 14), kit.glass);
    skin.scale.y = 0.85;
    skin.castShadow = false;
    skin.renderOrder = 5;
    cyl(bag, mat(0xe9eef0, 0, 0.5), 0, 0.6, 0, 0.1, 0.24, 10);
    fish(bag);
    const loose = fish(scene);
    loose.position.set(1.9, 1.4, 0.3);
    const tags = [kit.tag(-1.6, 2.6, 'BAG 23 °C', null, 2.3), kit.tag(1.6, 2.6, 'TANK 27 °C', null, 2.5)];
    return (s) => {
      const i = h.at(s),
        level = i >= 2 || h.free(s) ? h.val(s, 2) : h.val(s, 0),
        top = 0.4 + level * D,
        released = h.done(s) || h.g(s) > 0.8;
      pool.visible = level > 0;
      pool.scale.y = Math.max(level * D, 0.01);
      pool.position.y = 0.4 + (level * D) / 2;
      plants.visible = h.ok(s, 0);
      bubbles.forEach((b) => (b.visible = h.ok(s, 1) && b.position.y < top));
      marks.forEach((m) => (m.halo.visible = i === 1));
      bag.visible = i >= 3 && !released;
      bag.position.y = top + 0.1;
      loose.visible = released && i >= 3;
      tags.forEach((g) => (g.visible = i >= 3));
    };
  });

// Job 18. A balance with a bowl, two ingredients, and three graded trays.
export const feedBench = (host, act, h) =>
  stage(host, act, { home: [[1.2, 1.2, 0.4], [1.6, 5.4, 13], 1.02], meters: [[-3.2, 1.0, 0.6], [0.6, 3.6, 7.5], 1.7] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const body = mat(0xe6eaea, 0.1, 0.4),
      steel = mat(0xb9c2c4, 0.8, 0.3),
      x0 = -3.2;
    shadow(scene, x0, 0.004, 0.3, 5, 5);
    box(scene, body, x0, 0.3, 0.3, 3.2, 0.6, 3.8, 0.12);
    cyl(scene, steel, x0, 0.68, -0.2, 1.25, 0.08, 40);
    const face = group(scene, x0, 0.62, 1.6);
    box(face, mat(0x17323a, 0.2, 0.4), 0, 0, 0, 2.4, 0.08, 0.9, 0.05);
    const show = kit.screen(face, 0, 0.05, 0, 2.2, 0.75, 640, 220);
    const bowl = mesh(
      scene,
      kit.lathe([
        [0.5, 0],
        [1.05, 0.55],
        [1.1, 0.6],
        [1.0, 0.56],
        [0.46, 0.06],
        [0, 0.06],
      ]),
      mat(0xf4f1e8, 0.05, 0.4, { side: T.DoubleSide }),
      x0,
      0.72,
      -0.2,
    );
    bowl.castShadow = false;
    const pile = (colour, x) => {
      const m = mesh(scene, new T.SphereGeometry(0.5, 18, 12), mat(colour, 0, 1), x0 + x, 0.86, -0.2);
      m.castShadow = false;
      return m;
    };
    const binder = pile(0xf0e3b4, -0.3),
      rest = pile(0x7a5230, 0.25),
      mixed = pile(0xb08a58, 0);
    const marks = [];
    [
      ['A', 1.0, [0.17, 0.17, 0.17, 0.17, 0.17, 0.17, 0.17, 0.17, 0.17]],
      ['B', 3.7, [0.17, 0.06, 0.11, 0.05, 0.16, 0.08, 0.05, 0.12, 0.06, 0.15, 0.07, 0.1]],
      ['C', 6.4, Array(42).fill(0.05)],
    ].forEach(([letter, x, sizes], k) => {
      shadow(scene, x, 0.004, 0.3, 3, 3);
      box(scene, mat(0x2d6f77, 0.1, 0.5), x, 0.08, 0.3, 2.3, 0.16, 2.3, 0.1);
      sizes.forEach((r, n) => {
        const a = n * 2.4,
          d = 0.25 + ((n * 0.37) % 0.7);
        mesh(scene, new T.SphereGeometry(r, 10, 8), mat(0xa5794a, 0, 1), x + Math.cos(a) * d, 0.16 + r, 0.3 + Math.sin(a) * d);
      });
      marks.push(kit.option(letter, k, x, 1.5, -1.2));
    });
    let shown = '';
    return (s) => {
      const i = h.at(s),
        free = h.free(s),
        b = i >= 1 || free ? h.val(s, 1) : 0,
        r = i >= 2 || free ? h.val(s, 2) : 0,
        blended = h.ok(s, 3) && !free,
        reading = i <= 0 ? 12 : b + r,
        text = reading + ' g';
      if (text !== shown) {
        shown = text;
        show((c, w, ht) => {
          c.fillStyle = '#0c1c20';
          c.fillRect(0, 0, w, ht);
          c.fillStyle = '#5ff5cf';
          c.font = 'bold 150px monospace';
          c.textAlign = 'center';
          c.fillText(text, w / 2, ht * 0.76);
        });
      }
      const size = (g, max) => Math.max(0.001, Math.cbrt(g / max));
      binder.visible = b > 0 && !blended;
      binder.scale.set(size(b, 25) * 0.8, size(b, 25) * 0.45, size(b, 25) * 0.8);
      rest.visible = r > 0 && !blended;
      rest.scale.set(size(r, 40) * 1.0, size(r, 40) * 0.55, size(r, 40) * 1.0);
      mixed.visible = blended;
      mixed.scale.set(1.5, 0.6, 1.5);
      marks.forEach((m) => (m.halo.visible = i === 4));
    };
  });

// Job 19. Three tracks in still water, replayed second by second on an observation board.
const tracks = {
  A: Array.from({ length: 7 }, (_, t) => [0, -0.62 * t]),
  B: [
    [0, 0],
    [0.9, -0.3],
    [1.8, -0.5],
    [1.0, -1.2],
    [0.2, -1.5],
    [1.1, -2.3],
    [0.3, -2.9],
  ],
  C: Array.from({ length: 7 }, () => [0, -1.8]),
};
export const trackBench = (host, act, h) =>
  stage(host, act, { home: [[0.2, 3.1, 0], [0, 1.6, 15], 1.05] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    shadow(scene, 0, 0.004, 0, 13, 3);
    box(scene, mat(0x12303a, 0.1, 0.6), 0, 3.2, -0.4, 12.4, 6.2, 0.25, 0.12);
    const pane = box(scene, mat(0x6fc3e0, 0, 0.1, { transparent: true, opacity: 0.16, depthWrite: false }), 0, 3.1, 0.25, 12, 5.8, 0.05);
    pane.castShadow = false;
    const drift = group(scene, 0, 0, 0),
      dot = mat(0xffdc81, 0, 0.5, { emissive: 0x5a4300 }),
      colours = { A: 0xa5794a, B: 0xf06a4c, C: 0x8fa3a8 },
      sets = Object.entries(tracks).map(([k, pts], n) => {
        const x = -4.4 + n * 4.0,
          dots = pts.map(([dx, dy]) => mesh(drift, new T.SphereGeometry(0.09, 10, 8), dot, x + dx, 5.2 + dy, 0));
        const body = mesh(drift, new T.SphereGeometry(0.22, 16, 12), mat(colours[k], 0, 0.5), x, 5.2, 0.05);
        return { x, pts, dots, body };
      });
    const marks = ['A', 'B', 'C'].map((l, k) => kit.option(l, k, -4.0 + k * 4.0, 6.9, 0.2, 0.8));
    const arrow = group(scene, 0, 0.9, 0.3);
    cyl(arrow, mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 0, 0, 0, 0.07, 3, 10).rotation.z = Math.PI / 2;
    mesh(arrow, new T.ConeGeometry(0.22, 0.5, 14), mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 1.7, 0, 0).rotation.z = -Math.PI / 2;
    return (s) => {
      const i = h.at(s),
        t = i === 0 || h.free(s) ? h.val(s, 0) : i < 0 ? 0 : 6,
        moved = i >= 3 && !h.free(s);
      sets.forEach(({ x, pts, dots, body }) => {
        dots.forEach((d, n) => (d.visible = n <= t));
        body.position.set(x + pts[t][0], 5.2 + pts[t][1], 0.05);
      });
      drift.position.x = moved ? 1.1 : 0;
      arrow.visible = moved;
      marks.forEach((m) => (m.halo.visible = i === 1));
    };
  });

// Job 20. Three samples, bundles for two orders, and a padded box.
export const packBench = (host, act, h) =>
  stage(host, act, { home: [[0, 0.9, 0.5], [1.2, 7.4, 12], 0.98] }, (st, kit) => {
    const { scene, group, box, cyl, shadow, mat } = st;
    const green = mat(0x2f8f4a, 0, 0.6),
      yellow = mat(0xc9b84a, 0, 0.7),
      stemM = mat(0x4f7d3a, 0, 0.7),
      white = mat(0xf2f4f1, 0, 0.8),
      card = mat(0xb58a56, 0, 0.9);
    shadow(scene, 0, 0.004, 0.4, 16, 8);
    box(scene, mat(0xdfe7e6, 0.02, 0.4), -3.9, 0.05, -2.2, 5.6, 0.1, 2.2, 0.12);
    // A bunch of n stems. Its wrap and label are switched on later.
    function bunch(p, x, z, n, leafM = green, size = 1, broken = false) {
      const g = group(p, x, 0.1, z);
      for (let i = 0; i < n; i++) {
        const a = (i / n) * Math.PI * 2,
          lean = 0.14;
        const sC = cyl(g, stemM, Math.cos(a) * 0.09, 0.55 * size, Math.sin(a) * 0.09, 0.025, (broken ? 0.6 : 1.1) * size, 6);
        sC.rotation.set(Math.sin(a) * lean, 0, -Math.cos(a) * lean);
        if (broken) {
          const top = cyl(g, stemM, Math.cos(a) * 0.3, 0.95 * size, Math.sin(a) * 0.3, 0.025, 0.5 * size, 6);
          top.rotation.z = 1.2 + i;
        } else kit.leaf(g, leafM, Math.cos(a) * 0.26, (0.85 + (i % 2) * 0.22) * size, Math.sin(a) * 0.26, -a, 0.6 * size);
      }
      const wrap = cyl(g, white, 0, 0.2, 0, 0.17, 0.34, 14),
        label = box(g, white, 0.22, 0.5, 0.16, 0.3, 0.2, 0.02);
      return { g, wrap, label };
    }
    bunch(scene, -5.6, -2.2, 5, green, 1.25);
    bunch(scene, -3.9, -2.2, 5, yellow, 1.25);
    bunch(scene, -2.2, -2.2, 5, green, 1.25, true);
    const marks = ['A', 'B', 'C'].map((l, k) => kit.option(l, k, -5.6 + k * 1.7, 2.6, -2.6, 0.8));
    const first = Array.from({ length: 8 }, (_, n) => bunch(scene, -5.6 + n * 1.05, 0.4, 5)),
      second = Array.from({ length: 9 }, (_, n) => bunch(scene, -5.6 + n * 1.05, 2.4, 6));
    kit.tag(3.9, 0.4, 'ORDER 1 · 20', null, 2.6);
    const tag2 = kit.tag(5.0, 2.4, 'ORDER 2 · 42', null, 2.6);
    // Padded carton.
    box(scene, card, 3.6, 0.5, -2.2, 3.6, 1.0, 2.2, 0.04);
    box(scene, white, 3.6, 1.0, -2.2, 3.3, 0.06, 1.9, 0.04);
    return (s) => {
      const i = h.at(s),
        wrapped = h.ok(s, 2),
        labelled = h.ok(s, 4);
      first.forEach((b, n) => {
        b.g.visible = i >= 1 && n < h.val(s, 1);
        b.wrap.visible = wrapped;
        b.label.visible = labelled;
      });
      second.forEach((b, n) => {
        b.g.visible = i >= 3 && n < h.val(s, 3);
        b.wrap.visible = wrapped;
        b.label.visible = labelled;
      });
      tag2.visible = i >= 3;
      marks.forEach((m) => (m.halo.visible = i === 0));
    };
  });
