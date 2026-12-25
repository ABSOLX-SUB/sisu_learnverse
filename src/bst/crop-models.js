import * as T from 'three';
import { stage } from './lesson-stage.js';
import { chartKit } from './chart-kit.js';
import { samples, mangoReadings, colourBatch } from './crop-course.js';

const letters = ['A', 'B', 'C'];
// A canvas panel standing upright. Returns a function that repaints it when `key` changes.
export function sheet(st, kit, x, y, z, w, tall, pw, ph) {
  const { scene, group, box, mat } = st;
  const g = group(scene, x, y, z);
  g.rotation.x = Math.PI / 2;
  box(g, mat(0x12303a, 0.1, 0.6), 0, -0.1, 0, w + 0.4, 0.14, tall + 0.4, 0.1);
  const show = kit.screen(g, 0, 0, 0, w, tall, pw, ph);
  let last = null;
  return (key, draw) => {
    if (key === last) return;
    last = key;
    show(draw);
  };
}
// A mango: a stretched sphere. `ripe` runs from 0 (green) to 1 (orange).
function mango(st, p, x, y, z, ripe, size = 1) {
  const c = new T.Color(0x4f9a3a).lerp(new T.Color(0xf2a22c), ripe);
  const m = st.mesh(p, new T.SphereGeometry(0.5 * size, 20, 14), st.mat(c.getHex(), 0, 0.5), x, y, z);
  m.scale.set(1.25, 0.95, 0.9);
  return m;
}

// Job 31. Three tools, three mangoes, a table of nine readings and a crate for the colour index.
export const maturityBench = (host, act, h) =>
  stage(host, act, { home: [[0, 2.4, 0.4], [1.2, 3.8, 15], 0.86] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, chrome, mat } = st;
    shadow(scene, -5.4, 0.004, 1.4, 7, 4);
    // Tools: pH meter, firmness meter, refractometer.
    box(scene, mat(0xe6eaea, 0.1, 0.4), -7.4, 0.3, 1.4, 1.3, 0.6, 1.6, 0.1);
    cyl(scene, mat(0x22292c, 0.2, 0.5), -7.0, 0.9, 1.0, 0.05, 1.4, 8);
    cyl(scene, mat(0xd8452e, 0, 0.5), -5.4, 0.7, 1.4, 0.34, 1.4, 20);
    cyl(scene, chrome, -5.4, 1.75, 1.4, 0.07, 0.7, 10);
    const scope = cyl(scene, mat(0x22292c, 0.2, 0.5), -3.4, 0.3, 1.4, 0.26, 2.0, 16);
    scope.rotation.z = Math.PI / 2;
    box(scene, mat(0x4aa3d8, 0, 0.3), -2.5, 0.42, 1.4, 0.5, 0.06, 0.4);
    const tools = letters.map((l, i) => kit.option(l, i, -7.4 + i * 2.0, 2.9, 1.2, 0.75));
    // Mangoes on a tray.
    box(scene, mat(0xdfe7e6, 0.02, 0.4), 0.6, 0.05, 2.0, 6.4, 0.1, 1.9, 0.12);
    samples.forEach((_, i) => mango(st, scene, -1.4 + i * 2.0, 0.55, 2.0, i / 2));
    const fruit = letters.map((l, i) => kit.option(l, i, -1.4 + i * 2.0, 1.9, 1.6, 0.7));
    // Results table.
    const paint = sheet(st, kit, 0.6, 4.5, -0.8, 6.2, 3.6, 930, 540);
    // Colour crate.
    const crate = group(scene, 6.4, 0, 1.6);
    box(crate, mat(0xb58a56, 0, 0.9), 0, 0.12, 0, 3.6, 0.24, 3.0, 0.06);
    colourBatch.forEach((yellow, n) => mango(st, crate, -1.3 + (n % 5) * 0.65, 0.48, -0.95 + Math.floor(n / 5) * 0.65, yellow ? 0.75 : 0.05, 0.5));
    box(crate, mat(0xf2c744, 0, 0.5), 0, 0.3, 1.75, 1.6, 0.04, 0.5);
    return (s) => {
      const i = h.at(s),
        have = i >= 1 ? h.got(s, 1) : [];
      tools.forEach((m) => {
        m.g.visible = i < 2;
        m.halo.visible = i === 0;
      });
      fruit.forEach((m) => {
        m.g.visible = i >= 1;
        m.halo.visible = i === 2 || i === 3;
      });
      crate.visible = i >= 4;
      paint(have.join(), (c, w, ht) => {
        c.fillStyle = '#f7f9f6';
        c.fillRect(0, 0, w, ht);
        c.fillStyle = '#17323a';
        c.textAlign = 'center';
        c.font = 'bold 54px sans-serif';
        ['pH', 'N', '°Brix'].forEach((t, k) => c.fillText(t, 330 + k * 220, 90));
        samples.forEach((m, r) => {
          c.fillStyle = '#17323a';
          c.font = 'bold 64px sans-serif';
          c.fillText(letters[r], 110, 215 + r * 130);
          [m.ph.toFixed(1), m.firmness, m.brix].forEach((v, k) => {
            const on = have.includes('t' + (r * 3 + k));
            c.fillStyle = on ? '#d9f5ee' : '#e7ecea';
            c.fillRect(230 + k * 220, 145 + r * 130, 200, 100);
            c.fillStyle = on ? '#0b6b5f' : '#9aa8a6';
            c.font = '60px sans-serif';
            c.fillText(on ? String(v) : '—', 330 + k * 220, 218 + r * 130);
          });
        });
      });
    };
  });

// Job 32. A hand refractometer, three samples and the enlarged eyepiece scale.
export const refractBench = (host, act, h) =>
  stage(host, act, { home: [[-0.8, 2.8, 0.3], [1.2, 3.0, 15], 0.98] }, (st, kit) => {
    const { scene, box, cyl, mesh, shadow, mat } = st;
    shadow(scene, -4.6, 0.004, 1.4, 7, 4);
    const body = cyl(scene, mat(0x22292c, 0.2, 0.5), -5.2, 0.5, -0.4, 0.3, 3.0, 20);
    body.rotation.z = Math.PI / 2;
    const eye = cyl(scene, mat(0x3a4245, 0.4, 0.4), -7.0, 0.5, -0.4, 0.38, 0.7, 20);
    eye.rotation.z = Math.PI / 2;
    box(scene, mat(0x4aa3d8, 0, 0.3), -3.9, 0.66, -0.4, 0.9, 0.08, 0.5);
    mangoReadings.forEach((_, i) => {
      const x = -6.4 + i * 1.9;
      cyl(scene, kit.glass, x, 0.12, 1.9, 0.7, 0.22, 32).castShadow = false;
      cyl(scene, mat(0xf2a22c, 0, 0.6), x, 0.14, 1.9, 0.55, 0.1, 24);
    });
    const marks = letters.map((l, i) => kit.option(l, i, -6.4 + i * 1.9, 1.3, 1.5, 0.65));
    const paint = sheet(st, kit, 2.6, 3.4, -0.6, 6.0, 6.0, 780, 780);
    return (s) => {
      const i = h.at(s),
        got = i >= 2 ? h.got(s, 2) : [],
        last = got.length ? mangoReadings[+got[got.length - 1].slice(1)] : 0,
        value = i < 2 || h.free(s) ? h.val(s, 1) : i === 2 ? last : mangoReadings[2];
      marks.forEach((m) => {
        m.g.visible = i >= 2;
        m.halo.visible = i === 2;
      });
      paint(String(value), (c, w) => {
        const top = 70,
          per = 20, // pixels per °Brix
          y = (b) => 730 - (b + 2) * per;
        c.fillStyle = '#12303a';
        c.fillRect(0, 0, w, w);
        c.save();
        c.beginPath();
        c.arc(w / 2, w / 2, 350, 0, Math.PI * 2);
        c.clip();
        c.fillStyle = '#f7f9f6';
        c.fillRect(0, 0, w, w);
        c.fillStyle = '#4aa3d8';
        c.fillRect(0, top - 60, w, y(value) - top + 60);
        c.fillStyle = '#17323a';
        c.textAlign = 'left';
        c.font = '34px sans-serif';
        for (let b = 0; b <= 32; b += 1) {
          const major = b % 5 === 0;
          c.fillRect(w / 2 - (major ? 60 : 30), y(b) - 2, major ? 120 : 60, 4);
          if (major) c.fillText(String(b), w / 2 + 80, y(b) + 12);
        }
        c.restore();
        c.fillStyle = '#ffdc81';
        c.textAlign = 'center';
        c.font = 'bold 40px sans-serif';
        c.fillText('°Brix', w / 2, 52);
      });
    };
  });

// Job 38. Papaya latex collected in a cup, and a separated aloe leaf with its clear gel.
export const latexBench = (host, act, h) =>
  stage(host, act, { home: [[-0.3, 2.0, 0.4], [1.2, 4.0, 15], 0.96] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit),
      green = mat(0x3f8f4a, 0, 0.6);
    shadow(scene, -5.4, 0.004, 0.6, 7, 4);
    box(scene, mat(0xdfe7e6, 0.02, 0.4), -5.4, 0.05, 0.6, 6.6, 0.1, 2.6, 0.12);
    const papaya = (x, colour) => {
      const m = mesh(scene, new T.SphereGeometry(0.62, 22, 16), mat(colour, 0, 0.5), x, 0.9, 0.6);
      m.scale.set(0.95, 1.35, 0.95);
      return m;
    };
    papaya(-7.6, 0xf29a2c);
    const leaf = mesh(scene, new T.ConeGeometry(0.42, 2.6, 5), green, -5.4, 0.4, 0.6);
    leaf.rotation.z = Math.PI / 2 - 0.25;
    leaf.scale.z = 0.5;
    papaya(-3.2, 0x4f9a3a);
    const specimens = letters.map((l, i) => kit.option(l, i, -7.6 + i * 2.2, 2.6, 0.2, 0.75));
    // Latex cup under the green fruit.
    const cup = kit.vessel(-2.1, 1.9, null, 0.5, 0.8);
    const drops = [0, 1, 2].map((k) => mesh(scene, new T.SphereGeometry(0.06, 10, 8), mat(0xf7f5ec, 0, 0.4), -2.6 + k * 0.2, 1.3 - k * 0.3, 1.2 + k * 0.25));
    // Separated aloe leaf: upper skin, clear gel, lower skin.
    const stack = group(scene, 1.6, 0, 0.6);
    const layer = (y, m, tall) => box(stack, m, 0, y, 0, 3.2, tall, 1.3, 0.12);
    layer(2.3, green, 0.22);
    layer(1.45, mat(0xdff2e4, 0, 0.1, { transparent: true, opacity: 0.55 }), 0.7).castShadow = false;
    layer(0.6, green, 0.22);
    const layers = [2.3, 1.45, 0.6].map((y, i) => kit.option(letters[i], i, 1.6 + 2.3, y + 0.1, 0.9, 0.6));
    // Gel jar on a balance.
    const scale = group(scene, 6.2, 0, 0.8);
    box(scale, mat(0xe6eaea, 0.1, 0.4), 0, 0.3, 0, 2.4, 0.6, 2.4, 0.1);
    const jar = kit.vessel(0, 0, null, 0.7, 1.3, scale);
    jar.g.position.y = 0.62;
    jar.fill(0.95, 0xdff2e4, 0.6);
    ch.label(scale, 0, 3.1, 0, 3.6, 0.5, 'WITH GEL 125 g', 0.3, '#ffdc81');
    ch.label(scale, 0, 2.5, 0, 3.6, 0.5, 'EMPTY JAR 45 g', 0.3);
    const names = [kit.tag(-2.1, 3.0, 'A · PAPAYA LATEX', null, 3.2), kit.tag(6.2, 2.7, 'B · ALOE GEL', null, 2.6)];
    return (s) => {
      const i = h.at(s);
      specimens.forEach((m) => {
        m.g.visible = i < 2;
        m.halo.visible = i === 0;
      });
      cup.g.visible = i >= 1;
      cup.fill(i >= 1 ? 0.35 : 0, 0xf7f5ec, 0.95);
      drops.forEach((d) => (d.visible = i === 1));
      stack.visible = i >= 2;
      layers.forEach((m) => {
        m.g.visible = i >= 2 && i < 4;
        m.halo.visible = i === 2;
      });
      scale.visible = i >= 3;
      names.forEach((g) => (g.visible = h.ok(s, 4)));
    };
  });
