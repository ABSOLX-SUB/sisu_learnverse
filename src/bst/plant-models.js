import * as T from 'three';
import { stage } from './lesson-stage.js';

const brown = 0x5a4330;
// Job 15. A paper strip rolled into a pot, two measuring beakers and the planted seed.
export const potBench = (host, act, h) =>
  stage(host, act, { home: [[0.6, 1.3, 0.4], [2, 5.4, 14], 1.05], meters: [[-2.6, 1.1, 0], [1.2, 3.4, 7.5], 1.9] }, (st, kit) => {
    const { scene, box, cyl, mesh, shadow, mat } = st;
    const paper = mat(0xd9c9a3, 0, 0.9, { side: T.DoubleSide }),
      seam = mat(0xa98a52, 0, 0.9, { side: T.DoubleSide }),
      u = 0.25,
      x0 = -2.6;
    shadow(scene, x0, 0.006, 0, 5, 5);
    const tube = mesh(scene, new T.CylinderGeometry(1, 1, 2, 48, 1, true), paper, x0, 1, 0);
    const lap = mesh(scene, new T.CylinderGeometry(1, 1, 2, 4, 1, true), seam, x0, 1, 0);
    const base = cyl(scene, paper, x0, 0.03, 0, 1, 0.06, 48);
    const fill = cyl(scene, mat(brown, 0, 1), x0, 0.85, 0, 1, 1.6, 48);
    const hollow = cyl(scene, mat(0x2e2116, 0, 1), x0, 1.66, 0, 0.16, 0.02, 20);
    const seed = mesh(scene, new T.SphereGeometry(0.07, 12, 8), mat(0xe9d7a0, 0, 0.6), x0, 1.69, 0);
    const sprout = kit.seedling(scene, x0, 1.66, 0, 1.3);
    // The flat 24 cm strip the pot is rolled from.
    box(scene, paper, x0, 0.03, 2.7, 24 * u, 0.02, 0.9);
    kit.tag(x0, 3.6, '24 cm STRIP', null, 2.6);
    const compost = kit.vessel(1.6, 0, null, 1.0, 2.1),
      sand = kit.vessel(4.4, 0, null, 1.0, 2.1);
    compost.fill(0.9, 0x3d2c1c, 1);
    kit.tag(1.6, 1.9, 'COMPOST', null, 2.1);
    kit.tag(4.4, 1.9, 'SAND', null, 1.5);
    let last = -1;
    return (s) => {
      const c = h.val(s, 0),
        r = (c / (2 * Math.PI)) * u;
      tube.scale.set(r, 1, r);
      if (c !== last) {
        // The overlap is the part of the 24 cm strip that wraps past one full turn.
        const arc = Math.max(0.001, ((24 - c) * u) / r);
        lap.geometry.dispose();
        lap.geometry = new T.CylinderGeometry(1.015, 1.015, 2.002, 24, 1, true, -arc / 2, arc);
        last = c;
      }
      lap.scale.set(r, 1, r);
      lap.visible = c < 24;
      base.visible = h.ok(s, 1);
      base.scale.set(r, 1, r);
      fill.visible = h.ok(s, 2);
      fill.scale.set(r - 0.03, 1, r - 0.03);
      sand.fill((h.val(s, 2) / 300) * 1.8, 0xd9c28a, 1);
      hollow.visible = seed.visible = h.ok(s, 3);
      sprout.visible = h.g(s) > 0.05 && h.ok(s, 3);
      sprout.scale.setScalar(Math.max(0.05, h.g(s)));
    };
  });

// Job 16. A cutaway polythene bag beside a centimetre scale.
export const bagBench = (host, act, h) =>
  stage(host, act, { home: [[0.5, 2.0, 0], [1.6, 3.6, 12], 1.7] }, (st, kit) => {
    const { scene, group, cyl, mesh, shadow, mat } = st;
    const u = 0.3,
      R = 1.25,
      poly = mat(0x1b1d20, 0.1, 0.35, { side: T.DoubleSide });
    shadow(scene, 0, 0.006, 0, 6, 6);
    // The wall is left open towards the camera so the fill line can be read.
    const wall = mesh(scene, new T.CylinderGeometry(R, R, 1, 48, 1, true, 0.3 * Math.PI, 1.4 * Math.PI), poly, 0, 0, 0);
    cyl(scene, poly, 0, 0.02, 0, R, 0.04, 48);
    const holes = [0.36, 0.5, 1.5, 1.64].map((a) =>
      mesh(scene, new T.SphereGeometry(0.09, 12, 8), mat(0x9fd9ee, 0, 0.3), Math.sin(a * Math.PI) * (R + 0.01), 0.4, Math.cos(a * Math.PI) * (R + 0.01)),
    );
    const mix = cyl(scene, mat(brown, 0, 1), 0, 0, 0, R - 0.04, 1, 48),
      cover = cyl(scene, mat(0x7a5c40, 0, 1), 0, 0, 0, R - 0.04, 1, 48),
      seed = mesh(scene, new T.SphereGeometry(0.09, 12, 8), mat(0xe9d7a0, 0, 0.6), 0, 0, 0.9),
      sprout = kit.seedling(scene, 0, 0, 0.9, 1.4);
    kit.rule(2.3, 0, 0, u, 16, 2, 0.8);
    const drops = group(scene, 0, 0, 0);
    for (let i = 0; i < 14; i++)
      mesh(drops, new T.SphereGeometry(0.045, 8, 6), mat(0x9fd9ee, 0, 0.2), Math.cos(i * 2.4) * 0.8, (i % 5) * 0.28, Math.sin(i * 2.4) * 0.8).castShadow = false;
    const drain = [0.36, 1.64].map((a) => cyl(scene, mat(0x9fd9ee, 0, 0.2, { transparent: true, opacity: 0.6 }), Math.sin(a * Math.PI) * (R + 0.5), 0.012, Math.cos(a * Math.PI) * (R + 0.5), 0.45, 0.02, 24));
    return (s) => {
      const H = h.val(s, 0) * u,
        i = h.at(s),
        m = Math.min(h.val(s, 2) * u, H),
        c = i >= 3 ? Math.min(h.val(s, 3) * u, Math.max(0, H - m)) : 0,
        g = h.g(s);
      wall.scale.y = H;
      wall.position.y = H / 2;
      holes.forEach((o) => (o.visible = h.ok(s, 1)));
      mix.visible = i >= 2;
      mix.scale.y = m;
      mix.position.y = m / 2;
      cover.visible = c > 0.005;
      cover.scale.y = Math.max(c, 0.001);
      cover.position.y = m + c / 2;
      seed.visible = i >= 3;
      seed.position.y = m + 0.05;
      sprout.visible = g > 0.3 && h.ok(s, 4);
      sprout.position.y = m + c;
      sprout.scale.setScalar(Math.max(0.05, (g - 0.3) / 0.7));
      drops.visible = s.stage === 'run' && g < 0.7;
      drops.position.y = m + c + 1.6 - ((g * 6) % 1) * 1.2;
      drain.forEach((d) => (d.visible = g > 0.25 && h.ok(s, 4)));
    };
  });

// Job 33. A sponge-block tray, a cell tray with potting mix, and a larger 6 × 8 tray.
export const trayBench = (host, act, h) =>
  stage(host, act, { home: [[0.2, 0.6, 0.3], [1.2, 8, 12], 0.84] }, (st, kit) => {
    const { scene, group, box, mesh, shadow, mat } = st;
    const xA = -5.2,
      xB = -0.6,
      xC = 4.9,
      p = 0.62; // pitch between places
    const sponge = mat(0xf0d878, 0, 0.95),
      cell = mat(0x4a3622, 0, 1),
      black = mat(0x1b1d20, 0.1, 0.5),
      seedM = mat(0xe9d7a0, 0, 0.6),
      on = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae });
    shadow(scene, 0, 0.004, 0.2, 17, 6.5);
    box(scene, mat(0xbfe3ea, 0.05, 0.3), xA, 0.08, 0, 3.7, 0.16, 3.7, 0.12);
    box(scene, black, xB, 0.14, 0, 3.7, 0.28, 3.7, 0.12);
    box(scene, black, xC, 0.14, 0, 5.4, 0.28, 4.1, 0.12);
    // Places are laid out row by row, five per row, back to front.
    const place = (x, kind) =>
      Array.from({ length: 25 }, (_, n) => {
        const g = group(scene, x + ((n % 5) - 2) * p, 0, (Math.floor(n / 5) - 2) * p);
        if (kind === 'A') box(g, sponge, 0, 0.3, 0, 0.44, 0.34, 0.44, 0.04);
        else box(g, cell, 0, 0.285, 0, 0.46, 0.02, 0.46);
        const top = kind === 'A' ? 0.47 : 0.3;
        const seed = mesh(g, new T.SphereGeometry(0.06, 10, 8), seedM, 0, top + 0.03, 0);
        const sprout = kit.seedling(g, 0, top, 0, 0.9);
        return { g, seed, sprout };
      });
    const A = place(xA, 'A'),
      B = place(xB, 'B');
    const C = Array.from({ length: 48 }, (_, n) => box(scene, cell, xC + ((n % 8) - 3.5) * 0.6, 0.285, (Math.floor(n / 8) - 2.5) * 0.6, 0.44, 0.02, 0.44));
    const marks = [kit.option('A', 0, xA, 1.5, -2.4), kit.option('B', 1, xB, 1.5, -2.4)];
    kit.tag(xC, 2.7, '6 × 8 TRAY', null, 2.6);
    return (s) => {
      const i = h.at(s),
        rows = h.val(s, 1),
        seeds = i >= 2 ? h.val(s, 2) : 0,
        g = h.g(s),
        count = i >= 4 ? h.val(s, 4) : 0;
      [A, B].forEach((tray, k) =>
        tray.forEach((c, n) => {
          const shown = n < rows * 5,
            sown = shown && n + k * rows * 5 < seeds;
          c.g.visible = shown;
          c.seed.visible = sown && g < 0.3;
          c.sprout.visible = sown && g >= 0.3;
          c.sprout.scale.setScalar(Math.max(0.05, (g - 0.3) / 0.7));
        }),
      );
      C.forEach((c, n) => (c.material = n < count ? on : cell));
      marks.forEach((m) => (m.halo.visible = i === 0 || i === 3));
    };
  });
