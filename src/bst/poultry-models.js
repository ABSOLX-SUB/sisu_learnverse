import * as T from 'three';
import { stage } from './lesson-stage.js';

// Job 21. A cutaway incubator chamber with a parts bench beside it.
export const incubatorBench = (host, act, h) =>
  stage(host, act, { home: [[0.8, 1.7, 0.3], [1.5, 3.4, 13], 1.08], meters: [[-2.4, 1.8, 0.3], [1.2, 2.6, 10], 1.6] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const u = 0.1, // scene units per centimetre
      x0 = -2.6,
      wood = mat(0xc49a62, 0, 0.8),
      steel = mat(0xb9c2c4, 0.8, 0.3),
      blue = mat(0x6fc3e0, 0, 0.2, { transparent: true, opacity: 0.8 }),
      trayM = mat(0x2d6f77, 0.1, 0.5),
      bulbOn = mat(0xffc66b, 0, 0.3, { emissive: 0xff8a1e }),
      bulbOff = mat(0x8a8f90, 0, 0.4);
    shadow(scene, x0, 0.004, 0, 6.5, 6);
    box(scene, wood, x0, 0.05, 0, 4.2, 0.1, 4.2);
    const walls = [
      box(scene, wood, x0, 0, -2.0, 4.2, 1, 0.14),
      box(scene, wood, x0 - 2.03, 0, 0, 0.14, 1, 4.2),
      box(scene, wood, x0 + 2.03, 0, 0, 0.14, 1, 4.2),
    ];
    kit.rule(x0 + 2.6, 0.1, 2.1, u, 40, 5, 0.75);
    const tray = (p, x, y, z) => {
      const g = group(p, x, y, z);
      box(g, trayM, 0, 0.07, 0, 2.2, 0.14, 1.4, 0.05);
      box(g, blue, 0, 0.14, 0, 2.0, 0.03, 1.2).castShadow = false;
      return g;
    };
    const grid = (p, x, y, z) => {
      const g = group(p, x, y, z);
      for (let n = -4; n <= 4; n++) {
        box(g, steel, n * 0.42, 0, 0, 0.04, 0.04, 3.4);
        box(g, steel, 0, 0, n * 0.42, 3.4, 0.04, 0.04);
      }
      return g;
    };
    const inTray = tray(scene, x0, 0.1, 0.2),
      inMesh = grid(scene, x0, 0, 0),
      eggs = group(inMesh, 0, 0, 0);
    for (let n = 0; n < 6; n++) {
      const e = mesh(eggs, new T.SphereGeometry(0.2, 16, 12), mat(0xf3e6cf, 0, 0.6), -0.9 + (n % 3) * 0.9, 0.24, -0.4 + Math.floor(n / 3) * 0.8);
      e.scale.y = 1.3;
    }
    const bulb = mesh(scene, new T.SphereGeometry(0.22, 16, 12), bulbOn, x0 - 1.3, 2.3, -1.5);
    const lid = group(scene, x0, 0, 0);
    box(lid, wood, 0, 0, -1.3, 4.3, 0.12, 1.7);
    box(lid, wood, -1.55, 0, 0.85, 1.2, 0.12, 2.6);
    box(lid, wood, 1.55, 0, 0.85, 1.2, 0.12, 2.6);
    box(lid, kit.glass, 0, 0, 0.85, 1.9, 0.06, 2.6).castShadow = false;
    // Parts bench.
    const parts = [tray(scene, 2.4, 0, 1.0), group(scene, 4.6, 0, 1.0), grid(scene, 6.4, 0.06, 1.0)];
    parts[2].scale.setScalar(0.48);
    box(parts[1], mat(0xf2f4f1, 0, 0.4), 0, 0.06, 0, 0.3, 0.08, 2.0, 0.04);
    box(parts[1], mat(0xd8452e, 0, 0.4), 0, 0.11, 0.3, 0.07, 0.02, 1.2);
    const marks = [kit.option('A', 0, 2.4, 1.5, -0.4), kit.option('B', 1, 4.6, 1.5, -0.4), kit.option('C', 2, 6.4, 1.5, -0.4)];
    const sensor = kit.tag(x0, 2.9, 'SENSOR +2 °C', null, 3.0);
    return (s) => {
      const i = h.at(s),
        H = h.val(s, 0) * u;
      walls.forEach((w) => {
        w.scale.y = H;
        w.position.y = 0.1 + H / 2;
      });
      inTray.visible = inMesh.visible = i >= 2;
      inMesh.position.y = 0.1 + (i >= 2 || h.free(s) ? h.val(s, 2) : 3) * u;
      eggs.visible = h.ok(s, 2);
      parts[0].visible = parts[2].visible = i < 2;
      lid.visible = i >= 3;
      lid.position.y = 0.16 + H;
      bulb.position.y = Math.max(0.6, H - 0.4);
      bulb.material = h.ok(s, 4) ? bulbOff : bulbOn;
      sensor.visible = i >= 4 && !h.done(s);
      parts[1].visible = i < 2;
      marks.forEach((m) => {
        m.g.visible = i < 2;
        m.halo.visible = i === 1;
      });
    };
  });

// Job 22. A circular floor brooder with a lamp, a feeder, a drinker and 20 chicks.
export const brooderBench = (host, act, h) =>
  stage(host, act, { home: [[0, 0.9, 0.2], [0, 8, 10], 1.55] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const u = 0.04, // scene units per centimetre
      inner = 1.25,
      card = mat(0xc9a36a, 0, 0.9, { side: T.DoubleSide }),
      yellow = mat(0xf4d84a, 0, 0.7),
      dash = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }),
      glowOn = mat(0xffc66b, 0, 0.3, { emissive: 0xff8a1e });
    shadow(scene, 0, 0.004, 0, 8, 8);
    const litter = cyl(scene, mat(0xd8c38a, 0, 1), 0, 0.03, 0, 1, 0.06, 64),
      guard = mesh(scene, new T.CylinderGeometry(1, 1, 0.9, 64, 1, true), card, 0, 0.5, 0);
    // Target circle for the guard, from the 57 cm radius in the guide.
    for (let n = 0; n < 40; n++) {
      const a = (n / 40) * Math.PI * 2;
      box(scene, mat(0xffffff, 0, 0.6), Math.cos(a) * 57 * u, 0.07, Math.sin(a) * 57 * u, 0.16, 0.02, 0.05).rotation.y = -a + Math.PI / 2;
    }
    const ringIn = group(scene, 0, 0.08, 0);
    for (let n = 0; n < 26; n++) {
      const a = (n / 26) * Math.PI * 2;
      box(ringIn, dash, Math.cos(a) * inner, 0, Math.sin(a) * inner, 0.16, 0.02, 0.05).rotation.y = -a + Math.PI / 2;
    }
    // Lamp over the centre.
    cyl(scene, mat(0x22292c, 0.2, 0.5), 0, 3.4, 0, 0.03, 2.0, 6);
    mesh(scene, new T.ConeGeometry(0.6, 0.5, 24, 1, true), mat(0xb9c2c4, 0.8, 0.3, { side: T.DoubleSide }), 0, 2.3, 0);
    const bulb = mesh(scene, new T.SphereGeometry(0.2, 16, 12), glowOn, 0, 2.1, 0);
    const pool = cyl(scene, mat(0xffb44a, 0, 0.5, { transparent: true, opacity: 0.25, depthWrite: false }), 0, 0.075, 0, 1, 0.01, 40);
    pool.castShadow = false;
    // Feeder and drinker.
    cyl(scene, mat(0xd8452e, 0, 0.5), 1.55, 0.14, 0.9, 0.36, 0.16, 24);
    mesh(scene, new T.ConeGeometry(0.26, 0.5, 20), mat(0xd8452e, 0, 0.5), 1.55, 0.46, 0.9);
    cyl(scene, mat(0x4aa3d8, 0, 0.2), -1.55, 0.1, 0.9, 0.38, 0.08, 24);
    mesh(scene, new T.SphereGeometry(0.27, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), mat(0xf2f4f1, 0, 0.4), -1.55, 0.12, 0.9).scale.y = 1.6;
    const marks = [kit.option('A', 0, 1.55, 1.5, 0.9, 0.7), kit.option('B', 1, 0, 3.4, 0.4, 0.7), kit.option('C', 2, -1.55, 1.5, 0.9, 0.7)];
    const chicks = Array.from({ length: 20 }, () => {
      const g = group(scene, 0, 0.06, 0);
      mesh(g, new T.SphereGeometry(0.13, 12, 10), yellow, 0, 0.13, 0);
      mesh(g, new T.SphereGeometry(0.08, 10, 8), yellow, 0.1, 0.25, 0);
      mesh(g, new T.ConeGeometry(0.03, 0.08, 6), mat(0xe88a2c, 0, 0.5), 0.2, 0.25, 0).rotation.z = -Math.PI / 2;
      return g;
    });
    return (s) => {
      const i = h.at(s),
        R = (h.val(s, 0) / 2) * u,
        level = h.free(s) || i >= 4 ? h.val(s, 4) : i === 2 ? 0 : i === 3 ? 4 : 2,
        inside = 20 - 5 * level;
      guard.scale.set(R, 1, R);
      litter.scale.set(R, 1, R);
      ringIn.visible = i >= 2;
      pool.scale.set(0.5 + level * 0.3, 1, 0.5 + level * 0.3);
      chicks.forEach((c, n) => {
        // Chicks are dealt alternately so both groups stay spread around the lamp.
        const k = (n * 7) % 20,
          a = n * 2.399,
          r = Math.min(k < inside ? 0.28 + (n % 5) * 0.19 : 1.5 + (n % 4) * 0.19, Math.max(0.2, R - 0.2));
        c.position.set(Math.cos(a) * r, 0.06, Math.sin(a) * r);
        c.rotation.y = -a + (k < inside ? Math.PI : 0);
      });
      marks.forEach((m) => (m.halo.visible = i === 1));
    };
  });
