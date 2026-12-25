import * as T from 'three';
import { stage } from './lesson-stage.js';
import { chartKit } from './chart-kit.js';
import { acidity, gravity, juice, cabbage, activity, heat, records } from './food-course.js';

const letters = ['A', 'B', 'C'],
  teal = 0x2fb6a6,
  gold = 0xe8b23c;

// Job 23. A burette on a stand, read at the meniscus, and three acidity reports.
export const acidityBench = (host, act, h) =>
  stage(host, act, { home: [[0.6, 3.2, 0], [1.2, 2.2, 15], 0.98], meters: [[-3.2, 4.4, 0], [0.5, 0.4, 8], 2.0] }, (st, kit) => {
    const { scene, box, cyl, shadow, chrome, graphite, mat } = st;
    const ch = chartKit(st, kit),
      x0 = -3.6,
      Y = (ml) => 6.5 - (ml - 1.0) * 2; // the scale increases downwards
    shadow(scene, x0 - 0.6, 0.004, 0, 4.5, 3.5);
    box(scene, graphite, x0 - 0.7, 0.1, 0, 3.0, 0.2, 2.2, 0.08);
    cyl(scene, chrome, x0 - 1.7, 3.7, -0.5, 0.07, 7.2, 12);
    box(scene, graphite, x0 - 0.85, 5.9, -0.25, 1.9, 0.14, 0.22, 0.04);
    const tube = cyl(scene, kit.glass, x0, 4.0, 0, 0.18, 5.6, 20);
    tube.castShadow = false;
    tube.renderOrder = 3;
    cyl(scene, graphite, x0, 1.15, 0, 0.09, 0.3, 10);
    box(scene, mat(0xd8452e, 0, 0.5), x0, 1.2, 0.16, 0.5, 0.1, 0.1, 0.03);
    const liquid = cyl(scene, mat(0x9fd9ee, 0, 0.2, { transparent: true, opacity: 0.85 }), x0, 2, 0, 0.13, 1, 16);
    liquid.castShadow = false;
    const white = mat(0xf2f4f1, 0, 0.5);
    for (let k = 0; k <= 24; k++) {
      const ml = 1 + k * 0.1,
        major = k % 5 === 0;
      box(scene, white, x0 + (major ? 0.36 : 0.3), Y(ml), 0, major ? 0.26 : 0.14, 0.022, 0.02);
      if (major) ch.label(scene, x0 + 0.86, Y(ml), 0, 0.6, 0.3, ml.toFixed(1), 0.22);
    }
    const pointer = box(scene, kit.glow, x0 - 0.42, 0, 0, 0.3, 0.04, 0.04);
    const flask = kit.vessel(x0, 0, null, 0.7, 0.95);
    flask.g.position.y = 0.2;
    const panel = ch.board(3.4, -0.6, 6.4, 5.4),
      bars = ch.bars(panel, acidity.map((v, i) => ({ value: v, colour: teal, label: letters[i], text: v.toFixed(2) + '%' })), { max: 0.2, height: 3.3, gap: 1.9 });
    const marks = letters.map((l, i) => kit.option(l, i, 3.4 + bars[i].x, 6.3, -0.4, 0.8));
    return (s) => {
      const i = h.at(s),
        m = h.val(s, 0),
        y = Y(m);
      liquid.scale.y = y - 1.3;
      liquid.position.y = (y + 1.3) / 2;
      pointer.position.y = y;
      flask.fill(0.3 + (m - 1.2) * 0.25, 0xfdf6ee, 1);
      panel.visible = i >= 2;
      bars.forEach((b) => (b.val.visible = h.ok(s, 2)));
      marks.forEach((k) => {
        k.g.visible = i >= 2;
        k.halo.visible = i === 2;
      });
    };
  });

// Job 24. Three lactometers floating in milk at the same temperature.
export const densityBench = (host, act, h) =>
  stage(host, act, { home: [[0, 3.0, 0], [1.2, 2.4, 15], 1.0] }, (st, kit) => {
    const { scene, group, cyl, mesh, mat } = st;
    const ch = chartKit(st, kit),
      glassy = mat(0xeef3f4, 0.05, 0.1, { transparent: true, opacity: 0.6 }),
      red = mat(0xd8452e, 0, 0.5);
    const marks = [],
      tags = [];
    gravity.forEach((sg, i) => {
      const x = -4.2 + i * 4.2,
        reading = Math.round((sg - 1) * 1000),
        base = 1.0 + (reading - 26) * 0.14;
      const jar = kit.vessel(x, 0, null, 0.8, 4.3);
      jar.fill(3.6, 0xfbf7ef, 0.96);
      const f = group(scene, x, base, 0);
      cyl(f, glassy, 0, 0.6, 0, 0.24, 1.2, 16);
      mesh(f, new T.SphereGeometry(0.24, 14, 10), mat(0x3a4245, 0.6, 0.4), 0, 0.05, 0);
      cyl(f, glassy, 0, 2.5, 0, 0.08, 2.6, 10);
      for (let k = 0; k < 9; k++) cyl(f, k % 4 === 0 ? red : mat(0x22292c), 0, 1.5 + k * 0.26, 0, 0.085, 0.02, 10);
      kit.tag(x, 1.9, '20 °C', null, 1.4);
      tags.push(ch.label(scene, x, 6.0, 0, 2.2, 0.5, 'READS ' + reading, 0.3, '#ffdc81'));
      marks.push(kit.option(letters[i], i, x, 6.9, 0, 0.8));
    });
    return (s) => {
      tags.forEach((g) => (g.visible = h.ok(s, 1)));
      marks.forEach((m) => (m.halo.visible = h.at(s) === 1));
    };
  });

// Job 25. Three juice samples, each with its pH and Brix record.
export const juiceBench = (host, act, h) =>
  stage(host, act, { home: [[0, 2.5, 0.2], [1.2, 3.4, 15], 0.98] }, (st, kit) => {
    const ch = chartKit(st, kit),
      tint = [0xf2a03a, 0xf5b24e, 0xf6cf8a];
    const marks = juice.map((j, i) => {
      const x = -4.4 + i * 4.4;
      kit.vessel(x, 2.9, null, 0.85, 1.5).fill(1.05, tint[i], 0.92);
      const panel = ch.board(x, -1.0, 3.6, 4.9);
      ch.bars(
        panel,
        [
          { value: j.ph, colour: teal, label: 'pH', text: j.ph.toFixed(1) },
          { value: (j.brix / 15) * 7, colour: gold, label: '°Bx', text: String(j.brix) },
        ],
        { max: 7, height: 3.0, gap: 1.5 },
      );
      return kit.option(letters[i], i, x, 5.8, -0.8, 0.8);
    });
    return (s) => marks.forEach((m) => (m.halo.visible = h.at(s) === 0 || h.at(s) === 2));
  });

// A pH or temperature meter whose display is redrawn when its text changes.
function meter(st, kit, x, z) {
  const { scene, group, box, mat } = st;
  box(scene, mat(0xe6eaea, 0.1, 0.4), x, 0.35, z, 2.6, 0.7, 1.7, 0.1);
  const face = group(scene, x, 0.72, z + 0.1),
    show = kit.screen(face, 0, 0, 0, 2.2, 1.0, 640, 290);
  let last = null;
  return (text) => {
    if (text === last) return;
    last = text;
    show((c, w, ht) => {
      c.fillStyle = '#0c1c20';
      c.fillRect(0, 0, w, ht);
      c.fillStyle = '#5ff5cf';
      c.font = 'bold 170px monospace';
      c.textAlign = 'center';
      c.fillText(text, w / 2, ht * 0.72);
    });
  };
}

// Job 26. A fermenting cabbage jar, a pH meter and the record graph.
export const cabbageBench = (host, act, h) =>
  stage(host, act, { home: [[0.2, 2.8, 0.2], [1.2, 2.8, 15], 0.98] }, (st, kit) => {
    const { scene, mesh, cyl, mat } = st;
    const ch = chartKit(st, kit);
    const jar = kit.vessel(-5.6, 0.4, null, 1.15, 2.7);
    jar.fill(2.2, 0xd7e3a2, 0.85);
    for (let k = 0; k < 9; k++) kit.leaf(jar.g, mat(0xb9d27a, 0, 0.7), Math.cos(k * 2.3) * 0.5, 0.5 + k * 0.2, Math.sin(k * 2.3) * 0.5, k, 0.9).castShadow = false;
    cyl(scene, mat(0x22292c, 0.2, 0.5), -5.2, 2.9, 0.4, 0.07, 2.6, 10);
    const show = meter(st, kit, -5.4, 2.6);
    const panel = ch.board(1.9, -0.6, 9.4, 6.2),
      g = ch.graph(panel, cabbage, { min: 3.5, max: 7, width: 6.6, height: 4.2, ticks: [4, 5, 6, 7], guide: 5 });
    ch.label(panel, 0, 5.75, 0.06, 5, 0.42, 'pH · RECORD NUMBER', 0.26);
    return (s) => {
      const i = h.at(s),
        cur = i === 0 || h.free(s) ? h.val(s, 0) - 1 : -1;
      g.cursor(cur);
      g.mark(i === 3 ? [3] : []);
      show(cabbage[cur < 0 ? (i < 0 ? 0 : 4) : cur].toFixed(1));
    };
  });

// Job 27. A hot pot, a cold bath, a basket of even carrot pieces and the activity chart.
export const blanchBench = (host, act, h) =>
  stage(host, act, { home: [[-0.6, 2.2, 0.3], [1.2, 3.6, 15], 0.76] }, (st, kit) => {
    const { scene, group, box, cyl, mesh, shadow, mat } = st;
    const ch = chartKit(st, kit),
      steel = mat(0xb9c2c4, 0.8, 0.3, { side: T.DoubleSide }),
      xs = [-7.6, -4.6, -1.5];
    shadow(scene, -4.6, 0.004, 0.6, 10, 5);
    box(scene, mat(0xc9a36a, 0, 0.8), xs[0], 0.08, 0.6, 2.4, 0.16, 2.0, 0.08);
    box(scene, mat(0x22292c, 0.2, 0.5), xs[1], 0.12, 0.6, 3.0, 0.24, 3.0, 0.1);
    mesh(scene, new T.CylinderGeometry(1.3, 1.3, 1.6, 40, 1, true), steel, xs[1], 1.04, 0.6);
    cyl(scene, mat(0xd9b48a, 0, 0.2, { transparent: true, opacity: 0.8 }), xs[1], 1.5, 0.6, 1.26, 0.04, 40).castShadow = false;
    for (let k = 0; k < 7; k++) {
      const p = mesh(scene, new T.SphereGeometry(0.2 + (k % 3) * 0.08, 10, 8), mat(0xffffff, 0, 1, { transparent: true, opacity: 0.2, depthWrite: false }), xs[1] + Math.cos(k * 2) * 0.6, 2.2 + k * 0.28, 0.6 + Math.sin(k * 2) * 0.5);
      p.castShadow = false;
    }
    kit.vessel(xs[2], 0.6, null, 1.35, 1.5).fill(1.1, 0x9fd9ee, 0.7);
    for (let k = 0; k < 6; k++) box(scene, mat(0xffffff, 0, 0.1, { transparent: true, opacity: 0.6 }), xs[2] + Math.cos(k * 1.1) * 0.8, 1.2, 0.6 + Math.sin(k * 1.1) * 0.8, 0.26, 0.26, 0.26, 0.04).castShadow = false;
    kit.tag(xs[1], 2.6, 'HOT', null, 1.2);
    kit.tag(xs[2], 2.6, 'COLD', null, 1.3);
    const basket = group(scene, 0, 0, 0.6);
    mesh(basket, new T.CylinderGeometry(0.85, 0.7, 0.7, 20, 2, true), mat(0x8d9799, 0.8, 0.3, { wireframe: true }), 0, 0.35, 0);
    for (let k = 0; k < 6; k++) cyl(basket, mat(0xf08a2c, 0, 0.6), Math.cos(k * 1.05) * 0.38, 0.14 + (k % 2) * 0.13, Math.sin(k * 1.05) * 0.38, 0.22, 0.12, 16);
    cyl(basket, mat(0x8d9799, 0.8, 0.3), 0, 1.3, 0, 0.03, 1.4, 6);
    const panel = ch.board(4.6, -0.6, 6.4, 5.4),
      bars = ch.bars(panel, activity.map((v, i) => ({ value: v, colour: teal, label: letters[i], text: String(v) })), { max: 110, height: 3.3, gap: 1.9 });
    const marks = letters.map((l, i) => kit.option(l, i, 4.6 + bars[i].x, 6.3, -0.4, 0.8));
    return (s) => {
      const i = h.at(s),
        spot = i <= 0 ? 0 : i === 1 ? 1 : 2;
      basket.position.set(xs[spot], spot === 0 ? 0.16 : spot === 1 ? 1.15 : 0.8, 0.6);
      panel.visible = i >= 2;
      marks.forEach((m) => {
        m.g.visible = i >= 2;
        m.halo.visible = i === 2;
      });
    };
  });

// Job 28. A milk bottle in a water bath and the heating, holding and cooling curve.
export const pasteurBench = (host, act, h) =>
  stage(host, act, { home: [[0.2, 2.8, 0.2], [1.2, 2.8, 15], 0.98] }, (st, kit) => {
    const { scene, box, cyl, mat } = st;
    const ch = chartKit(st, kit);
    box(scene, mat(0x22292c, 0.2, 0.5), -5.4, 0.12, 0.4, 3.4, 0.24, 3.0, 0.1);
    kit.vessel(-5.4, 0.4, null, 1.4, 2.2).fill(1.7, 0x9fd9ee, 0.5);
    cyl(scene, mat(0xfbf7ef, 0, 0.4), -5.4, 1.35, 0.4, 0.5, 2.2, 24);
    cyl(scene, mat(0xfbf7ef, 0, 0.4), -5.4, 2.7, 0.4, 0.26, 0.6, 20);
    cyl(scene, mat(0x2d6f77, 0.2, 0.5), -5.4, 3.06, 0.4, 0.3, 0.16, 20);
    cyl(scene, mat(0xd8452e, 0, 0.4), -4.5, 2.2, 0.9, 0.05, 3.0, 8);
    const panel = ch.board(1.9, -0.6, 9.4, 6.2),
      g = ch.graph(panel, heat, { min: 0, max: 6, width: 7.2, height: 4.0 });
    ch.label(panel, 0, 5.75, 0.06, 7, 0.42, 'RELATIVE TEMPERATURE · OBSERVATION', 0.26);
    return (s) => {
      const i = h.at(s);
      g.cursor(i === 1 || h.free(s) ? h.val(s, 1) - 1 : -1);
      g.mark(i === 0 ? [0, 1] : i === 2 ? [2, 3] : i === 3 ? [4, 5] : []);
    };
  });

// Job 29. A bottle, its label artwork, and a jar on a balance for net mass.
export const labelBench = (host, act, h) =>
  stage(host, act, { home: [[0.6, 2.8, 0.2], [1.2, 2.6, 15], 1.0] }, (st, kit) => {
    const { scene, group, box, cyl, mat } = st;
    const ch = chartKit(st, kit);
    cyl(scene, mat(0xe9c9a8, 0, 0.3), -4.6, 1.9, 0.3, 1.0, 3.6, 32);
    cyl(scene, mat(0xe9c9a8, 0, 0.3), -4.6, 4.05, 0.3, 0.5, 0.8, 24);
    cyl(scene, mat(0x2d6f77, 0.2, 0.5), -4.6, 4.55, 0.3, 0.55, 0.3, 24);
    cyl(scene, mat(0xfdfbf4, 0, 0.6), -4.6, 2.0, 0.3, 1.02, 1.8, 32);
    const card = group(scene, 0.4, 3.1, -0.4);
    card.rotation.x = Math.PI / 2;
    box(card, mat(0x12303a, 0.1, 0.6), 0, -0.1, 0, 5.0, 0.14, 6.0, 0.1);
    const show = kit.screen(card, 0, 0, 0, 4.6, 5.6, 690, 840);
    const scale = group(scene, 5.4, 0, 0.6);
    box(scale, mat(0xe6eaea, 0.1, 0.4), 0, 0.3, 0, 2.6, 0.6, 2.6, 0.1);
    const jam = kit.vessel(0, 0, null, 0.75, 1.3, scale);
    jam.fill(1.0, 0xa82c3a, 0.95);
    jam.g.position.y = 0.62;
    ch.label(scale, 0, 3.0, 0, 3.4, 0.5, 'WITH JAR 420 g', 0.3, '#ffdc81');
    ch.label(scale, 0, 2.4, 0, 3.4, 0.5, 'EMPTY JAR 120 g', 0.3);
    let last = '';
    return (s) => {
      const i = h.at(s),
        named = h.ok(s, 0),
        vol = i >= 1 || h.free(s) ? h.val(s, 1) : null,
        dated = h.ok(s, 2),
        key = [named, vol, dated].join();
      scale.visible = i >= 3;
      if (key === last) return;
      last = key;
      show((c, w, ht) => {
        c.fillStyle = '#fdfbf4';
        c.fillRect(0, 0, w, ht);
        c.fillStyle = '#2d6f77';
        c.fillRect(0, 0, w, 150);
        c.textAlign = 'center';
        c.fillStyle = '#ffffff';
        c.font = 'bold 76px sans-serif';
        c.fillText('Sisu Dairy', w / 2, 100);
        if (named) {
          c.fillStyle = '#d9f5ee';
          c.fillRect(40, 190, w - 80, 130);
        }
        c.fillStyle = '#17323a';
        c.font = 'bold 84px sans-serif';
        c.fillText('Flavoured milk', w / 2, 285);
        c.font = '54px sans-serif';
        c.fillText('Lot M07', w / 2, 420);
        c.font = 'bold 70px sans-serif';
        c.fillText(vol === null ? 'NET  — — —' : 'NET  ' + vol + ' mL', w / 2, 560);
        c.font = '46px sans-serif';
        c.fillText(dated ? 'MFD 05 JAN 2026' : 'MFD  — — —', w / 2, 690);
        c.fillText(dated ? 'EXP 19 JAN 2026' : 'EXP  — — —', w / 2, 760);
      });
    };
  });

// Job 30. Three coded powders with split bars for the declared and other ingredient.
export const powderBench = (host, act, h) =>
  stage(host, act, { home: [[0, 2.4, 0.3], [1.2, 3.6, 15], 0.98] }, (st, kit) => {
    const { scene, box, cyl, mesh, mat } = st;
    const ch = chartKit(st, kit);
    const marks = records.map((pct, i) => {
      const x = -4.4 + i * 4.4;
      cyl(scene, kit.glass, x, 0.14, 1.7, 1.2, 0.26, 40).castShadow = false;
      const mound = mesh(scene, new T.SphereGeometry(0.95, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2), mat(gold, 0, 1), x, 0.1, 1.7);
      mound.scale.y = 0.38;
      if (pct < 100) for (let k = 0; k < 26; k++) mesh(scene, new T.SphereGeometry(0.035, 6, 5), mat(0x4aa3d8, 0, 0.8), x + Math.cos(k * 2.4) * (0.15 + ((k * 0.13) % 0.6)), 0.4 - ((k * 0.13) % 0.6) * 0.25, 1.7 + Math.sin(k * 2.4) * (0.15 + ((k * 0.13) % 0.6)));
      const panel = ch.board(x, -1.0, 3.2, 4.9),
        tall = 3.2;
      box(panel, mat(gold, 0, 0.5), 0, 0.7 + (tall * pct) / 200, 0.14, 1.2, (tall * pct) / 100, 0.28, 0.04);
      if (pct < 100) box(panel, mat(0x4aa3d8, 0, 0.5), 0, 0.7 + (tall * pct) / 100 + (tall * (100 - pct)) / 200, 0.14, 1.2, (tall * (100 - pct)) / 100, 0.28, 0.04);
      ch.label(panel, 0, 0.36, 0.06, 2.6, 0.42, pct + '% DECLARED', 0.24, '#ffdc81');
      return kit.option(letters[i], i, x, 5.8, -0.8, 0.8);
    });
    const bag = kit.tag(4.4, 3.3, '250 g SAMPLE', null, 2.8);
    return (s) => {
      marks.forEach((m) => (m.halo.visible = h.at(s) === 0));
      bag.visible = h.at(s) >= 2;
    };
  });
