import * as T from 'three';
import { stage } from './lesson-stage.js';
import { chartKit } from './chart-kit.js';
import { sheet } from './crop-models.js';
import { crankDepth } from './lesson-defs.js';
import { crankRadius, rodLength } from './farm-course.js';

const letters = ['A', 'B', 'C'];
// A round bar between two points.
function pipe(st, p, m, a, b, r = 0.14) {
  const from = new T.Vector3(...a),
    to = new T.Vector3(...b),
    len = from.distanceTo(to),
    c = st.mesh(p, new T.CylinderGeometry(r, r, len, 14), m, (a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2);
  c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), to.sub(from).normalize());
  return c;
}
const dots = (st, p, m, pts, r = 0.1) => pts.map(([x, y, z]) => st.mesh(p, new T.SphereGeometry(r, 10, 8), m, x, y, z));

// Job 34. Lower tank, pump on a base, raised outlet. One unit is 2 m.
export const pumpBench = (host, act, h) =>
  stage(host, act, { home: [[0, 3.9, 0.3], [1.2, 2.6, 16], 0.8] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, chrome, mat } = st;
    const ch = chartKit(st, kit),
      grey = mat(0x9aa7a8, 0.3, 0.5),
      blue = mat(0x2f86c8, 0, 0.4),
      water = mat(0x4aa3d8, 0, 0.2, { transparent: true, opacity: 0.75 });
    shadow(scene, 0, 0.004, 0.4, 14, 5);
    // Source tank, water surface at y 0.9. Pump centre at y 2.9 (4 m above).
    box(scene, mat(0x55707a, 0.1, 0.6), -4.6, 0.6, 0.4, 3.4, 1.2, 2.6, 0.1);
    box(scene, water, -4.6, 0.92, 0.4, 3.1, 0.6, 2.3).castShadow = false;
    box(scene, mat(0x6f7c80, 0, 0.8), 0, 1.15, 0.4, 3.4, 2.3, 2.6, 0.08);
    const casing = cyl(scene, blue, 0, 2.9, 0.9, 0.85, 0.7, 28);
    casing.rotation.x = Math.PI / 2;
    const motor = cyl(scene, mat(0x39474c, 0.3, 0.5), 0, 2.9, -0.3, 0.6, 1.5, 20);
    motor.rotation.x = Math.PI / 2;
    const impeller = group(scene, 0, 2.9, 1.3);
    for (let k = 0; k < 6; k++) {
      const blade = box(impeller, mat(0xf2c744, 0.3, 0.4), 0.32, 0, 0, 0.5, 0.1, 0.06);
      const arm = group(impeller, 0, 0, 0);
      arm.add(blade);
      arm.rotation.z = (k * Math.PI) / 3;
    }
    // Raised outlet tank, outlet at y 7.4 (9 m above the pump).
    pipe(st, scene, mat(0x55707a, 0, 0.7), [4.8, 0, 0.4], [4.8, 6.6, 0.4], 0.2);
    box(scene, mat(0x55707a, 0.1, 0.6), 4.8, 7.0, 0.4, 2.6, 0.9, 2.2, 0.1);
    // Pipes.
    const suction = group(scene, 0, 0, 0);
    pipe(st, suction, grey, [-3.6, 0.45, 0.9], [-3.6, 2.9, 0.9]);
    pipe(st, suction, grey, [-3.6, 2.9, 0.9], [-0.8, 2.9, 0.9]);
    const valve = cyl(suction, mat(0xd8452e, 0.1, 0.5), -3.6, 0.5, 0.9, 0.26, 0.4, 14);
    const delivery = group(scene, 0, 0, 0);
    pipe(st, delivery, grey, [0, 3.7, 0.9], [0, 8.0, 0.9]);
    pipe(st, delivery, grey, [0, 8.0, 0.9], [4.2, 8.0, 0.9]);
    pipe(st, delivery, grey, [4.2, 8.0, 0.9], [4.2, 7.5, 0.9]);
    const flow = dots(st, scene, mat(0x8fd3ff, 0, 0.2), [
      [-3.6, 1.3, 1.1], [-3.6, 2.2, 1.1], [-2.6, 2.9, 1.1], [-1.5, 2.9, 1.1], [0, 4.4, 1.1], [0, 5.6, 1.1], [0, 6.8, 1.1], [1.2, 8.0, 1.1], [2.8, 8.0, 1.1],
    ]);
    // Step 1 fittings and step 2 ports.
    const tray = group(scene, -4.6, 0, 3.0);
    box(tray, mat(0xdfe7e6, 0.02, 0.4), 0, 0.05, 0, 5.2, 0.1, 1.4, 0.1);
    pipe(st, tray, grey, [-1.9, 0.3, 0], [-1.4, 0.3, 0]);
    pipe(st, tray, grey, [-1.4, 0.3, 0], [-1.4, 0.3, -0.4]);
    cyl(tray, mat(0xd8452e, 0.1, 0.5), 0, 0.32, 0, 0.26, 0.44, 14);
    pipe(st, tray, grey, [1.2, 0.3, 0], [2.2, 0.3, 0]);
    pipe(st, tray, grey, [1.7, 0.3, 0], [1.7, 0.3, -0.45]);
    const fittings = letters.map((l, i) => kit.option(l, i, -6.3 + i * 1.7, 1.25, 3.0, 0.65));
    const ports = [kit.option('A', 0, -1.2, 3.75, 1.2, 0.6), kit.option('B', 1, 0.9, 2.9, -0.6, 0.6), kit.option('C', 2, 0.9, 4.1, 1.2, 0.6)];
    // Head markers.
    const heads = group(scene, 0, 0, 0);
    pipe(st, heads, mat(0xffdc81, 0, 0.5), [-6.9, 0.9, 0.9], [-6.9, 2.9, 0.9], 0.04);
    pipe(st, heads, mat(0xffdc81, 0, 0.5), [6.9, 2.9, 0.9], [6.9, 7.4, 0.9], 0.04);
    ch.label(heads, -6.9, 3.4, 0.9, 1.6, 0.6, '4 m', 0.42, '#ffdc81');
    ch.label(heads, 6.9, 7.9, 0.9, 1.6, 0.6, '9 m', 0.42, '#ffdc81');
    return (s) => {
      const i = h.at(s);
      tray.visible = i < 1;
      fittings.forEach((m) => {
        m.g.visible = i < 1;
        m.halo.visible = i === 0;
      });
      suction.visible = i >= 1;
      valve.visible = i >= 1;
      ports.forEach((m) => {
        m.g.visible = i === 1;
        m.halo.visible = i === 1;
      });
      delivery.visible = i >= 2;
      casing.material.color.set(i >= 3 ? 0x2f86c8 : 0x8a979a);
      flow.forEach((d) => (d.visible = i >= 3));
      heads.visible = i >= 4;
    };
  });

// Job 35. A lateral from a tee past three seedlings. One unit is 30 cm.
export const dripBench = (host, act, h) =>
  stage(host, act, { home: [[-0.4, 0.9, 0.6], [1.2, 5.2, 14], 1.12] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit),
      black = mat(0x22292c, 0.1, 0.6),
      x0 = -5.6,
      at = (cm) => x0 + cm / 30;
    box(scene, mat(0x6b4a2f, 0, 1), -0.4, 0.08, 0.2, 13, 0.16, 3.2, 0.1);
    pipe(st, scene, black, [x0, 0.4, -2.6], [x0, 0.4, 3.0], 0.2);
    const tee = cyl(scene, mat(0x39474c, 0.2, 0.5), x0, 0.4, 0.2, 0.3, 0.7, 14);
    const lateral = group(scene, 0, 0, 0);
    pipe(st, lateral, black, [x0, 0.4, 0.2], [at(315), 0.4, 0.2], 0.1);
    [45, 135, 225].forEach((cm) => kit.seedling(scene, at(cm), 0.16, -0.7, 0.9));
    for (let cm = 0; cm <= 315; cm += 45) {
      box(scene, mat(0xf7f9f6, 0, 0.6), at(cm), 0.17, 1.35, 0.05, 0.02, 0.5);
      ch.label(scene, at(cm), 0.5, 1.9, 1.3, 0.5, String(cm), 0.3, cm % 90 === 45 ? '#ffdc81' : '#cfd8d6');
    }
    const dripper = () => cyl(lateral, mat(0x4aa3d8, 0, 0.4), 0, 0.56, 0.2, 0.16, 0.22, 12);
    const d = [dripper(), dripper(), dripper()],
      cap = cyl(lateral, mat(0xd8452e, 0, 0.5), 0, 0.4, 0.2, 0.17, 0.3, 12);
    cap.rotation.z = Math.PI / 2;
    const drops = [0, 1, 2].map(() => dots(st, scene, mat(0x8fd3ff, 0, 0.2), [[0, 0.3, 0.55], [0, 0.22, 0.7]], 0.07));
    // Fittings for step 1.
    const tray = group(scene, 2.6, 0, 3.2);
    box(tray, mat(0xdfe7e6, 0.02, 0.4), 0, 0.05, 0, 5.6, 0.1, 1.4, 0.1);
    pipe(st, tray, black, [-2.4, 0.32, 0], [-1.4, 0.32, 0], 0.16);
    pipe(st, tray, black, [-1.9, 0.32, 0], [-1.9, 0.32, -0.5], 0.1);
    cyl(tray, mat(0xd8452e, 0, 0.5), 0, 0.3, 0, 0.2, 0.34, 12);
    pipe(st, tray, black, [1.5, 0.32, 0], [2.1, 0.32, 0], 0.13);
    pipe(st, tray, black, [2.1, 0.32, 0], [2.1, 0.32, -0.5], 0.13);
    const fittings = letters.map((l, i) => kit.option(l, i, 0.7 + i * 1.95, 1.3, 3.2, 0.65));
    return (s) => {
      const i = h.at(s),
        pos = [i >= 1 ? h.val(s, 1) : null, i >= 2 ? 135 : null, i >= 2 ? h.val(s, 2) : null],
        end = i >= 3 ? h.val(s, 3) : null;
      tray.visible = i < 1;
      fittings.forEach((m) => {
        m.g.visible = i < 1;
        m.halo.visible = i === 0;
      });
      tee.visible = lateral.visible = i >= 1;
      d.forEach((m, k) => {
        m.visible = pos[k] !== null;
        if (m.visible) m.position.x = at(pos[k]);
        drops[k].forEach((w) => {
          w.visible = i >= 4 && m.visible;
          w.position.x = m.position.x;
        });
      });
      cap.visible = end !== null;
      if (cap.visible) cap.position.x = at(end);
    };
  });

// Job 37. A knapsack sprayer in section: tank, piston pump, hose, trigger, lance and nozzle.
export const sprayBench = (host, act, h) =>
  stage(host, act, { home: [[0.2, 2.6, 0.3], [1.2, 3.0, 15], 0.9] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, chrome, mat } = st;
    const ch = chartKit(st, kit),
      black = mat(0x22292c, 0.1, 0.6);
    shadow(scene, -1, 0.004, 0.4, 12, 5);
    const tank = box(scene, mat(0xf2c744, 0, 0.4, { transparent: true, opacity: 0.55 }), -3.6, 2.4, 0, 3.0, 4.4, 1.8, 0.4);
    tank.castShadow = false;
    box(scene, mat(0x4aa3d8, 0, 0.2, { transparent: true, opacity: 0.7 }), -3.6, 1.6, 0, 2.6, 2.6, 1.4, 0.3).castShadow = false;
    cyl(scene, mat(0x39474c, 0.2, 0.5), -3.6, 4.75, 0, 0.6, 0.3, 20);
    // Pump cylinder with piston and handle.
    cyl(scene, mat(0xcfd8d6, 0.4, 0.3, { transparent: true, opacity: 0.6 }), -3.6, 1.7, 0.95, 0.36, 2.4, 18).castShadow = false;
    const piston = group(scene, -3.6, 1.5, 0.95);
    cyl(piston, mat(0xd8452e, 0.1, 0.5), 0, 0, 0, 0.3, 0.36, 16);
    cyl(piston, chrome, 0, 1.2, 0, 0.06, 2.2, 8);
    const handle = pipe(st, scene, black, [-3.6, 3.6, 0.95], [-1.4, 3.1, 0.95], 0.09);
    // Hose, trigger, lance and nozzle.
    const lance = group(scene, 0, 0, 0);
    pipe(st, lance, black, [-2.4, 0.6, 0.6], [-0.6, 0.4, 1.2], 0.09);
    pipe(st, lance, black, [-0.6, 0.4, 1.2], [0.6, 1.6, 1.2], 0.09);
    box(lance, mat(0x39474c, 0.2, 0.5), 0.8, 1.7, 1.2, 0.7, 0.5, 0.3, 0.08);
    pipe(st, lance, chrome, [1.1, 1.8, 1.2], [4.4, 2.6, 1.2], 0.06);
    const nozzle = mesh(lance, new T.ConeGeometry(0.2, 0.4, 14), mat(0xf2c744, 0.2, 0.4), 4.55, 2.64, 1.2);
    nozzle.rotation.z = 1.33;
    const spray = dots(st, scene, mat(0x8fd3ff, 0, 0.2), [
      [5.0, 2.75, 1.2], [5.4, 2.95, 1.0], [5.4, 2.6, 1.4], [5.9, 3.1, 1.3], [5.9, 2.75, 0.9], [5.9, 2.4, 1.3], [6.4, 3.2, 1.0], [6.4, 2.8, 1.5], [6.4, 2.3, 1.1],
    ], 0.07);
    // Parts for step 1 and names for step 3.
    const tray = group(scene, 2.4, 0, 3.0);
    box(tray, mat(0xdfe7e6, 0.02, 0.4), 0, 0.05, 0, 5.6, 0.1, 1.4, 0.1);
    mesh(tray, new T.ConeGeometry(0.34, 0.5, 14, 1, true), mat(0x9aa7a8, 0.3, 0.5), -1.9, 0.36, 0);
    cyl(tray, mat(0xd8452e, 0.1, 0.5), 0, 0.3, 0, 0.3, 0.36, 16);
    cyl(tray, mat(0x39474c, 0.2, 0.5), 1.9, 0.25, 0, 0.5, 0.26, 20);
    const parts = letters.map((l, i) => kit.option(l, i, 0.5 + i * 1.9, 1.3, 3.0, 0.65));
    const names = [kit.option('A', 0, -3.6, 5.7, 0.4, 0.65), kit.option('B', 1, 0.8, 2.7, 1.4, 0.65), kit.option('C', 2, 4.6, 3.6, 1.4, 0.65)];
    // Collection test.
    const jug = kit.vessel(6.6, 1.2, null, 0.6, 1.6);
    const note = group(scene, 6.6, 0, 1.2);
    ch.label(note, 0, 2.3, 0, 3.2, 0.5, '300 mL · 30 s', 0.32, '#ffdc81');
    return (s) => {
      const i = h.at(s);
      tray.visible = i < 1;
      parts.forEach((m) => {
        m.g.visible = i < 1;
        m.halo.visible = i === 0;
      });
      piston.visible = handle.visible = i >= 1;
      piston.position.y = i === 1 ? 2.1 : 1.5;
      lance.visible = i >= 2;
      names.forEach((m) => {
        m.g.visible = i === 2;
        m.halo.visible = i === 2;
      });
      spray.forEach((d) => (d.visible = i === 3));
      jug.g.visible = note.visible = i >= 4;
      jug.fill(i >= 4 ? 0.6 : 0, 0x4aa3d8, 0.7);
    };
  });

// Job 36. Piston, connecting rod and crank in a sectioned cylinder. One unit is 20 mm.
export const crankBench = (host, act, h) =>
  stage(host, act, { home: [[1.4, 4.6, 0.3], [1.2, 2.2, 16], 0.76] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, chrome, mat } = st;
    const r = crankRadius / 20,
      len = rodLength / 20,
      cy = 2.2,
      steel = mat(0xb9c4c6, 0.6, 0.35),
      gold = mat(0xf2c744, 0.4, 0.35),
      top = cy + r + len + 0.8 + 0.25; // fixed top edge: crown at TDC plus the 5 mm clearance
    shadow(scene, 0, 0.004, 0.4, 10, 5);
    [-1.25, 1.25].forEach((x) => box(scene, mat(0x55707a, 0.2, 0.5), x, cy + 5.2, 0, 0.3, top - cy - 5.2 + 5.2 - 2.2, 1.6, 0.04).position.setY((top + cy + 2.2) / 2));
    box(scene, mat(0x39474c, 0.2, 0.6), 0, 0.5, -0.6, 4.6, 1.0, 0.5, 0.06);
    const disc = group(scene, 0, cy, 0);
    const wheel = cyl(disc, steel, 0, 0, -0.25, r + 0.45, 0.3, 36);
    wheel.rotation.x = Math.PI / 2;
    const shaft = cyl(disc, mat(0x39474c, 0.4, 0.4), 0, 0, 0, 0.3, 0.9, 16);
    shaft.rotation.x = Math.PI / 2;
    const pin = cyl(disc, gold, 0, r, 0.1, 0.22, 0.7, 14);
    pin.rotation.x = Math.PI / 2;
    const piston = group(scene, 0, 0, 0);
    cyl(piston, steel, 0, 0, 0, 1.08, 1.6, 30);
    const comp = [0.55, 0.3].map((y) => cyl(piston, mat(0x22292c, 0.5, 0.4), 0, y, 0, 1.11, 0.1, 30)),
      oil = cyl(piston, mat(0xd8452e, 0.3, 0.4), 0, -0.05, 0, 1.11, 0.12, 30),
      wrist = cyl(piston, gold, 0, -0.35, 0.2, 0.2, 1.4, 14);
    wrist.rotation.x = Math.PI / 2;
    const rod = group(scene, 0, 0, 0.35),
      bar = box(rod, mat(0x8a979a, 0.5, 0.4), 0, len / 2, 0, 0.34, len, 0.24, 0.05);
    // Parts tray for the first three steps.
    const tray = group(scene, 5.2, 0, 2.2);
    box(tray, mat(0xdfe7e6, 0.02, 0.4), 0, 0.05, 0, 5.4, 0.1, 1.6, 0.1);
    const lie = (m) => ((m.rotation.x = Math.PI / 2), m);
    cyl(tray, gold, -1.8, 0.3, 0, 0.2, 1.2, 14).rotation.z = Math.PI / 2;
    lie(mesh(tray, new T.TorusGeometry(0.5, 0.05, 8, 30), mat(0x22292c, 0.5, 0.4), -0.15, 0.2, 0));
    lie(mesh(tray, new T.TorusGeometry(0.5, 0.05, 8, 30), mat(0x22292c, 0.5, 0.4), 0.15, 0.32, 0));
    lie(mesh(tray, new T.TorusGeometry(0.5, 0.07, 8, 30), mat(0xd8452e, 0.3, 0.4), 1.8, 0.2, 0));
    const parts = letters.map((l, i) => kit.option(l, i, 3.4 + i * 1.8, 1.4, 2.2, 0.65));
    // Depth gauge readout beside the top edge.
    box(scene, mat(0xffdc81, 0, 0.5), 0, top, 0.9, 2.9, 0.06, 0.1);
    const paint = sheet(st, kit, 4.6, top - 0.6, 0, 3.6, 1.5, 540, 225);
    return (s) => {
      const i = h.at(s),
        deg = h.free(s) ? h.val(s, 6) : i === 5 ? h.val(s, 5) : i >= 6 ? h.val(s, 6) : i >= 3 ? 35 : 0,
        a = (deg * Math.PI) / 180,
        px = r * Math.sin(a),
        py = cy + r * Math.cos(a),
        wy = py + Math.sqrt(len * len - px * px);
      tray.visible = i < 3;
      parts.forEach((m) => {
        m.g.visible = i < 3;
        m.halo.visible = i >= 0 && i < 3;
      });
      comp.forEach((m) => (m.visible = i >= 1));
      oil.visible = i >= 2;
      wrist.visible = i >= 3;
      rod.visible = i >= 3;
      disc.rotation.z = -a;
      piston.position.y = wy + 0.35;
      rod.position.set(px, py, 0.35);
      rod.rotation.z = Math.atan2(px, wy - py);
      bar.visible = true;
      paint(i >= 5 ? String(deg) : '', (c, w, ht) => {
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, ht);
        if (i < 5) return;
        c.fillStyle = '#ffdc81';
        c.textAlign = 'center';
        c.font = 'bold 84px sans-serif';
        c.fillText(crankDepth(deg).toFixed(0) + ' mm', w / 2, 110);
        c.fillStyle = '#cfd8d6';
        c.font = '50px sans-serif';
        c.fillText(deg + '°', w / 2, 185);
      });
    };
  });
