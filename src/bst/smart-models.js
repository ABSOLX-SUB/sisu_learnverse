import * as T from 'three';
import { stage } from './lesson-stage.js';
import { chartKit } from './chart-kit.js';
import { sheet } from './crop-models.js';
import { readings, watering } from './smart-course.js';

const letters = ['A', 'B', 'C'];
function wire(st, p, m, pts, r = 0.07) {
  for (let k = 1; k < pts.length; k++) {
    const a = new T.Vector3(...pts[k - 1]),
      b = new T.Vector3(...pts[k]),
      c = st.mesh(p, new T.CylinderGeometry(r, r, a.distanceTo(b), 10), m, (a.x + b.x) / 2, (a.y + b.y) / 2, (a.z + b.z) / 2);
    c.quaternion.setFromUnitVectors(new T.Vector3(0, 1, 0), b.clone().sub(a).normalize());
  }
}
const beads = (st, m, pts) => pts.map(([x, z]) => st.mesh(st.scene, new T.SphereGeometry(0.11, 10, 8), m, x, 0.5, z));
function resistor(st, p, x, z, bands) {
  const g = st.group(p, x, 0.34, z),
    body = st.cyl(g, st.mat(0xd9c39a, 0, 0.6), 0, 0, 0, 0.2, 1.1, 14);
  body.rotation.z = Math.PI / 2;
  bands.forEach((c, k) => (st.cyl(g, st.mat(c, 0, 0.5), -0.3 + k * 0.22, 0, 0, 0.21, 0.09, 14).rotation.z = Math.PI / 2));
  return g;
}
function led(st, p, x, z) {
  const m = st.mat(0xd8452e, 0, 0.3, { emissive: 0xff3b1f, emissiveIntensity: 0 });
  st.cyl(p, st.mat(0x8a979a, 0.4, 0.4), x, 0.3, z, 0.26, 0.1, 16);
  st.mesh(p, new T.SphereGeometry(0.24, 16, 12), m, x, 0.62, z);
  st.cyl(p, m, x, 0.47, z, 0.24, 0.3, 16);
  return (on) => (m.emissiveIntensity = on ? 1.6 : 0);
}
function battery(st, p, x, z) {
  st.box(p, st.mat(0x22292c, 0.1, 0.5), x, 0.5, z, 1.3, 1.0, 2.0, 0.08);
  st.box(p, st.mat(0xf2c744, 0.2, 0.4), x, 0.5, z + 0.6, 1.32, 1.02, 0.7, 0.08);
}
// Meter table: rows A, B and C, columns volts and milliamps. `have` lists saved cells.
const table = (rows, have) => (c, w, ht) => {
  c.fillStyle = '#f7f9f6';
  c.fillRect(0, 0, w, ht);
  c.textAlign = 'center';
  c.fillStyle = '#17323a';
  c.font = 'bold 54px sans-serif';
  ['V', 'mA'].forEach((t, k) => c.fillText(t, 380 + k * 270, 90));
  rows.forEach((row, r) => {
    c.fillStyle = '#17323a';
    c.font = 'bold 64px sans-serif';
    c.fillText(letters[r], 120, 215 + r * 130);
    row.forEach((v, k) => {
      const on = have.includes('t' + (r * 2 + k));
      c.fillStyle = on ? '#d9f5ee' : '#e7ecea';
      c.fillRect(260 + k * 270, 145 + r * 130, 240, 100);
      c.fillStyle = on ? '#0b6b5f' : '#9aa8a6';
      c.font = '60px sans-serif';
      c.fillText(on ? String(v) : '—', 380 + k * 270, 218 + r * 130);
    });
  });
};

function circuit(job, tallyStep, build) {
  return (host, act, h) =>
    stage(host, act, { home: [[0.9, 1.8, 0.6], [1.2, 5.0, 14], 0.86] }, (st, kit) => {
      const { scene, box, mat, shadow } = st;
      shadow(scene, -2.6, 0.004, 0.8, 9, 6);
      box(scene, mat(0xf2efe6, 0, 0.7), -2.6, 0.08, 0.8, 8.4, 0.16, 5.2, 0.12);
      const parts = build(st, kit),
        paint = sheet(st, kit, 5.0, 3.0, -1.2, 5.4, 3.4, 810, 540);
      return (s) => {
        const i = h.at(s),
          have = i >= tallyStep ? h.got(s, tallyStep) : [];
        parts.marks.forEach((m) => {
          m.g.visible = i < 1 || i >= tallyStep;
          m.halo.visible = i === 0 || i === tallyStep;
        });
        parts.flow.forEach((d) => (d.visible = i >= 1));
        parts.light(i >= 1);
        paint(have.join(), table(readings[job], have));
      };
    });
}

// Job 39. Battery, 1 kΩ resistor and LED in one loop.
export const seriesBench = circuit(39, 4, (st, kit) => {
  const { scene, mat } = st,
    red = mat(0xd8452e, 0, 0.5),
    black = mat(0x22292c, 0, 0.5);
  battery(st, scene, -5.6, 0.8);
  resistor(st, scene, -2.6, -0.9, [0x6b4a2f, 0x22292c, 0xd8452e]);
  const light = led(st, scene, 0.4, 0.8);
  wire(st, scene, red, [[-5.6, 0.34, -0.2], [-5.6, 0.34, -0.9], [-3.15, 0.34, -0.9]]);
  wire(st, scene, red, [[-2.05, 0.34, -0.9], [0.4, 0.34, -0.9], [0.4, 0.34, 0.55]]);
  wire(st, scene, black, [[0.4, 0.34, 1.05], [0.4, 0.34, 2.6], [-5.6, 0.34, 2.6], [-5.6, 0.34, 1.8]]);
  return {
    light,
    flow: beads(st, mat(0x8fd3ff, 0, 0.2), [[-4.6, -0.9], [-3.6, -0.9], [-1.4, -0.9], [-0.4, -0.9], [0.4, -0.1], [0.4, 1.9], [-1.4, 2.6], [-3.4, 2.6], [-5.0, 2.6]]),
    marks: [kit.option('A', 0, -5.6, 1.9, 0.8, 0.7), kit.option('B', 1, -2.6, 1.4, -0.9, 0.7), kit.option('C', 2, 0.4, 1.7, 0.8, 0.7)],
  };
});

// Job 40. The 1 kΩ resistor feeds a junction with a 10 kΩ branch and an LED branch.
export const parallelBench = circuit(40, 4, (st, kit) => {
  const { scene, mat } = st,
    red = mat(0xd8452e, 0, 0.5),
    black = mat(0x22292c, 0, 0.5);
  battery(st, scene, -5.8, 0.8);
  resistor(st, scene, -3.6, -0.9, [0x6b4a2f, 0x22292c, 0xd8452e]);
  const shunt = resistor(st, scene, -0.9, 0.8, [0x6b4a2f, 0x22292c, 0xf29a2c]);
  shunt.rotation.y = Math.PI / 2;
  const light = led(st, scene, 0.9, 0.8);
  wire(st, scene, red, [[-5.8, 0.34, -0.2], [-5.8, 0.34, -0.9], [-4.15, 0.34, -0.9]]);
  wire(st, scene, red, [[-3.05, 0.34, -0.9], [0.9, 0.34, -0.9], [0.9, 0.34, 0.55]]);
  wire(st, scene, red, [[-0.9, 0.34, -0.9], [-0.9, 0.34, 0.25]]);
  wire(st, scene, black, [[-0.9, 0.34, 1.35], [-0.9, 0.34, 2.6]]);
  wire(st, scene, black, [[0.9, 0.34, 1.05], [0.9, 0.34, 2.6], [-5.8, 0.34, 2.6], [-5.8, 0.34, 1.8]]);
  [-0.9].forEach((x) => [-0.9, 2.6].forEach((z) => st.mesh(scene, new T.SphereGeometry(0.16, 12, 10), mat(0xf2c744, 0.3, 0.4), x, 0.34, z)));
  return {
    light,
    flow: beads(st, mat(0x8fd3ff, 0, 0.2), [[-5.0, -0.9], [-2.4, -0.9], [-1.6, -0.9], [-0.9, -0.3], [0, -0.9], [0.9, -0.2], [0.9, 1.9], [-0.9, 2.0], [0, 2.6], [-2.4, 2.6], [-4.4, 2.6]]),
    marks: [kit.option('A', 0, -3.6, 1.4, -0.9, 0.7), kit.option('B', 1, -0.9, 1.5, 0.8, 0.7), kit.option('C', 2, 0.9, 1.9, 0.8, 0.7)],
  };
});

// Job 41. Soil probe, controller and an LED that stands for the watering command.
export const irrigationBench = (host, act, h) =>
  stage(host, act, { home: [[0, 2.2, 0.5], [1.2, 3.8, 15], 0.94] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    shadow(scene, 0, 0.004, 0.8, 13, 5);
    // Pot with plant and probe.
    kit.pot(-5.0, 0.6, 0.9);
    kit.seedling(scene, -5.5, 1.78, 0.4, 1.3);
    box(scene, mat(0x22292c, 0.1, 0.5), -4.4, 2.3, 0.9, 0.5, 1.5, 0.1, 0.03);
    box(scene, mat(0xd9b24a, 0.6, 0.3), -4.4, 1.95, 0.96, 0.36, 0.7, 0.03);
    // Controller board.
    box(scene, mat(0x1f6f8f, 0.1, 0.5), 0, 0.14, 0.8, 4.0, 0.2, 2.8, 0.1);
    box(scene, mat(0x22292c, 0.1, 0.5), 0.2, 0.36, 0.9, 2.0, 0.26, 0.7, 0.03);
    box(scene, mat(0x9aa7a8, 0.6, 0.3), -1.5, 0.45, 0.2, 0.8, 0.5, 0.9, 0.04);
    [-0.3, 2.2].forEach((z) => box(scene, mat(0x22292c, 0.1, 0.5), 0.2, 0.36, z - 0.35, 3.2, 0.3, 0.26));
    // Indicator LED and outlet.
    const light = led(st, scene, 5.0, 0.8);
    box(scene, mat(0xf2efe6, 0, 0.7), 5.0, 0.12, 0.8, 1.6, 0.24, 1.6, 0.08);
    wire(st, scene, mat(0x3fa46a, 0, 0.5), [[-4.4, 3.05, 0.9], [-4.4, 3.5, 0.9], [-1.2, 3.5, 0.3], [-1.2, 0.5, -0.65]]);
    wire(st, scene, mat(0xf29a2c, 0, 0.5), [[1.2, 0.5, -0.65], [1.2, 1.8, -0.2], [5.0, 1.8, 0.4], [5.0, 0.9, 0.8]]);
    wire(st, scene, mat(0x22292c, 0, 0.5), [[5.3, 0.3, 0.8], [5.3, 0.3, 2.6], [1.4, 0.3, 2.6], [1.4, 0.5, 1.85]]);
    const ch = chartKit(st, kit);
    ch.label(scene, -1.2, 4.0, 0.3, 1.4, 0.5, 'A5', 0.36, '#9be0b4');
    ch.label(scene, 3.0, 2.4, 0.2, 1.4, 0.5, 'D6', 0.36, '#ffc27a');
    ch.label(scene, 3.4, 0.9, 2.6, 1.6, 0.5, 'GND', 0.32, '#cfd8d6');
    const marks = [kit.option('A', 0, -4.4, 4.4, 0.9, 0.7), kit.option('B', 1, 0, 1.6, 1.4, 0.7), kit.option('C', 2, 5.0, 2.7, 1.0, 0.7)];
    // Drip pipe over the pot.
    wire(st, scene, mat(0x55707a, 0.2, 0.5), [[-7.2, 0, -0.4], [-7.2, 3.6, -0.4], [-5.6, 3.6, 0.3]], 0.1);
    const drops = [3.2, 2.7, 2.2].map((y) => mesh(scene, new T.SphereGeometry(0.09, 10, 8), mat(0x8fd3ff, 0, 0.2), -5.6, y, 0.35));
    const paint = sheet(st, kit, 1.6, 5.0, -1.4, 4.2, 1.7, 630, 255);
    return (s) => {
      const i = h.at(s),
        raw = h.free(s) || i >= 4 ? h.val(s, 4) : i === 3 ? h.val(s, 3) : 740,
        on = i >= 3 && watering(raw);
      marks.forEach((m) => {
        m.g.visible = i < 1;
        m.halo.visible = i === 0;
      });
      light(on);
      drops.forEach((d) => (d.visible = on));
      paint(i >= 3 ? raw + (on ? 'H' : 'L') : '', (c, w, ht) => {
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, ht);
        if (i < 3) return;
        c.textAlign = 'center';
        c.fillStyle = '#9be0b4';
        c.font = 'bold 92px sans-serif';
        c.fillText('A5 = ' + raw, w / 2, 115);
        c.fillStyle = on ? '#ffc27a' : '#cfd8d6';
        c.font = '56px sans-serif';
        c.fillText('D6 ' + (on ? 'HIGH' : 'LOW'), w / 2, 205);
      });
    };
  });
