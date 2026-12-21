// Workshop 9 · Pumps and irrigation, as realistic 3D scenes.
// Each scene works through the same figures as that station's practice question.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, room, bench, vessel, field, trees } from './real-kit.js';
import { makeBoard, rows } from './real-food.js';

const good = '#7dffd0',
  gold = '#ffd166',
  blue = '#49b4cf',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
const rnd = (k, s) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
function stretch(part, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  part.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  part.scale.y = length;
  part.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return part;
}
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 10), material, 0, 0, 0), from, to);
// A pipe through a list of points, with a ball at each bend.
function pipe(group, r, material, points) {
  points.forEach((point, k) => {
    group.add(ball(r, material, ...point));
    if (k) group.add(rod(r, material, points[k - 1], point));
  });
}
// A point a fraction u of the way along a list of points.
function along(points, u) {
  const spot = Math.min(points.length - 1.001, Math.max(0, u) * (points.length - 1)),
    i = Math.floor(spot);
  return points[i].map((v, k) => mix(v, points[i + 1][k], spot - i));
}
const flatRing = (r, material, x, y, z) => {
  const m = mesh(new T.TorusGeometry(r, 0.008, 8, 40), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};

/* ---------- Workshop overview and 35 · A drip irrigation system ---------- */
function drip(t, count) {
  const group = new T.Group(),
    rows2 = [-0.45, 0.25],
    ground = field(group, null, (x, z) => x > -1.05 && x < 1.3 && rows2.some((row) => Math.abs(z - row) < 0.22)),
    black = mat('#1d2125', { roughness: 0.6 }),
    soil = mat('#6b4a32', { roughness: 1 }),
    steel = mat('#8f979c', { metalness: 0.6, roughness: 0.4 }),
    green = mat('#4f9a3f', { roughness: 0.7 }),
    tank = vessel(0.24, 0.42, blue, 0.85, 0.4),
    tx = -1.55,
    tz = -0.1,
    spots = rows2.flatMap((z) => [-0.3, 0.3, 0.9].map((x) => [x, z])),
    wet = spots.map(([x, z]) => {
      const patch = mesh(new T.CircleGeometry(0.16, 28), mat('#3d2a1d', { roughness: 0.6 }), x, 0.034, z, false);
      patch.rotation.x = -Math.PI / 2;
      return patch;
    }),
    drops = spots.map(([x, z]) => ball(0.012, glow('#bfeaff'), x, 0.06, z + 0.05)),
    ticks = spots.map(([x, z]) => flatRing(0.14, glow(good), x, 0.05, z)),
    bead = ball(0.035, glow(gold), 0, 0, 0),
    // The route the water takes: tank outlet, main pipe, then along a lateral.
    main = [[tx + 0.26, 0.98, tz], [-1.2, 0.98, tz], [-1.2, 0.06, tz], [-0.9, 0.06, tz]],
    route = [...main, [-0.9, 0.06, rows2[0]], [1.05, 0.06, rows2[0]]],
    record = count ? makeBoard(group, 0, 1.75, -0.75, 0.56, 0.36, 1.0) : null;
  trees(group, ground);
  tank.position.set(tx, 0.94, tz);
  tank.children.forEach((part) => (part.material.depthWrite = false));
  for (const [dx, dz] of [[-0.2, -0.2], [0.2, -0.2], [-0.2, 0.2], [0.2, 0.2]]) group.add(box(0.04, 0.9, 0.04, steel, tx + dx, 0.45, tz + dz));
  group.add(tank, box(0.56, 0.04, 0.56, steel, tx, 0.92, tz), tube(0.25, 0.02, black, tx, 1.37, tz), ...wet, ...drops, ...ticks, bead);
  pipe(group, 0.022, black, main);
  pipe(group, 0.022, black, [[-0.9, 0.06, rows2[0]], [-0.9, 0.06, rows2[1]]]);
  for (const z of rows2) {
    group.add(box(2.35, 0.03, 0.4, soil, 0.12, 0.016, z));
    pipe(group, 0.014, black, [[-0.9, 0.06, z], [1.05, 0.06, z]]);
  }
  group.add(box(0.05, 0.07, 0.05, mat('#c8321f', { roughness: 0.5 }), -1.2, 0.5, tz));
  spots.forEach(([x, z], k) => {
    group.add(tube(0.02, 0.03, mat('#2f6fd0', { roughness: 0.4 }), x, 0.075, z), tube(0.008, 0.22, green, x, 0.14, z - 0.07));
    for (let j = 0; j < 5; j++) {
      const leaf = ball(0.05, green, x + Math.cos(j * 1.26 + k) * 0.06, 0.2 + j * 0.02, z - 0.07 + Math.sin(j * 1.26 + k) * 0.06);
      leaf.scale.set(1, 0.25, 0.55);
      leaf.rotation.y = -j * 1.26 - k;
      group.add(leaf);
    }
  });
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.7, 2.3, 4.5], at: [0.1, 0.45, -0.1] },
    update(f, time) {
      const { a, b, c } = phases(f),
        running = count ? c > 0 || b > 0 : c > 0,
        soak = count ? (c > 0 ? 1 : b) : c,
        n = count ? (c > 0 ? 6 : Math.round(6 * seg(b, 0.05, 0.9))) : 0;
      bead.visible = b === 0 && c === 0;
      bead.position.set(...along(count ? route : main, a));
      tank.fill(mix(0.85, 0.5, soak));
      wet.forEach((patch) => patch.scale.setScalar(Math.max(0.01, soak)));
      drops.forEach((drop, k) => {
        const fall = (time * 1.2 + k / 6) % 1;
        drop.visible = running;
        drop.position.y = mix(0.07, 0.035, fall);
      });
      ticks.forEach((tick, k) => (tick.visible = k < n));
      if (record)
        record(`d${n}${c > 0.3}`, (pen, w, h) =>
          rows(pen, w, h, t('Water demand', 'ජල අවශ්‍යතාව'), [
            [t('Emitters', 'විමෝචක'), n ? String(n) : '—'],
            [t('Each one', 'එකක්'), '2 L/h'],
            [t('Total flow', 'මුළු ගලනය'), c > 0.3 ? '12 L/h' : '—', good],
          ]),
        );
    },
    hud(f) {
      const { b, c } = phases(f);
      if (count)
        return c > 0.3
          ? say('6 × 2 = 12 L/h', t('Add the flow across all six emitters', 'විමෝචක හයේම ගලනය එකතු කරන්න'), good)
          : b > 0 || c > 0
            ? say(t('Count the emitters', 'විමෝචක ගණන් කරන්න'), t('Count every active emitter before working out the demand', 'අවශ්‍යතාව ගණනය කිරීමට පෙර සක්‍රිය සෑම විමෝචකයක්ම ගණන් කරන්න'))
            : say(t('Trace the pipes', 'නළ මාර්ගය බලන්න'), t('Follow each lateral from the main pipe', 'ප්‍රධාන නළයේ සිට එක් එක් අංශ නළය බලන්න'));
      return c > 0
        ? say(t('Water reaches the roots', 'ජලය මුල් වෙත ළඟා වේ'), t('The tank level falls as wetted areas expand at the six plants', 'පැළ හය අසල තෙත් ප්‍රදේශය වැඩි වන විට ටැංකියේ මට්ටම අඩු වේ'), good)
        : b > 0
          ? say(t('Two laterals', 'අංශ නළ දෙකක්'), t('The main splits into two laterals with three emitters each', 'ප්‍රධාන නළය විමෝචක තුන බැගින් ඇති අංශ දෙකකට බෙදේ'))
          : say(t('From the tank', 'ටැංකියේ සිට'), t('Follow the tank outlet to the main pipe', 'ටැංකියේ පිටවීමේ සිට ප්‍රධාන නළය බලන්න'));
    },
    labels(f) {
      const { a, b, c } = phases(f),
        parts = Math.min(1, b * 4 + c) * (count ? 1 - Math.min(1, c * 4) : 1 - c * 4);
      return [
        { at: [tx, 1.52, tz], text: t('Tank', 'ටැංකිය'), show: 1, tone: gold },
        { at: [-0.9, 0.22, -0.1], text: t('Main pipe', 'ප්‍රධාන නළය'), show: Math.min(1, seg(a, 0.5, 0.8) + b) * (1 - c * 4) },
        { at: [1.2, 0.2, rows2[0]], text: `${t('Lateral', 'අංශ නළය')} 1`, show: parts },
        { at: [1.2, 0.2, rows2[1]], text: `${t('Lateral', 'අංශ නළය')} 2`, show: parts },
        ...(count ? spots.map(([x, z], k) => ({ at: [x, 0.42, z], text: '2 L/h', show: c > 0 ? 1 : seg(b, 0.05 + k * 0.14, 0.15 + k * 0.14), tone: good })) : [{ at: [0.3, 0.42, rows2[1]], text: t('Emitter', 'විමෝචකය'), show: parts }]),
      ];
    },
  };
}

/* ---------- 34 · Positioning a centrifugal pump: static head ---------- */
function head(t) {
  // 0.15 units stand for one metre: the pump is 4 m above the source and 9 m below the outlet.
  const m = 0.15,
    pumpY = 4 * m,
    outY = 13 * m,
    pad = pumpY - 0.1,
    shelf = outY - 0.4,
    slope = (x, x0, x1, y0, y1) => mix(y0, y1, ease(seg(x, x0, x1))),
    level = (x) => (x < -0.8 ? slope(x, -1.6, -0.9, -0.04, pad) : slope(x, 0, 1.1, pad, shelf)),
    group = new T.Group(),
    ground = field(group, level, (x, z) => Math.hypot(x + 2.1, z) < 0.62),
    grey = mat('#7d868c', { roughness: 0.5 }),
    orange = mat('#e07b2a', { roughness: 0.5, metalness: 0.2 }),
    hose = mat('#2f6fd0', { roughness: 0.5 }),
    pond = mesh(new T.CircleGeometry(0.6, 40), mat('#3f9fc0', { roughness: 0.08, metalness: 0.2 }), -2.1, 0.0, 0, false),
    suction = [[-2.0, -0.02, 0], [-1.6, 0.03, 0], [-0.9, pad + 0.05, 0], [-0.6, pumpY, 0]],
    delivery = [[-0.4, pumpY + 0.14, 0], [-0.1, pad + 0.06, 0], [0.1, pad + 0.07, 0], [1.1, shelf + 0.06, 0], [1.3, shelf + 0.06, 0], [1.3, outY, 0], [1.42, outY, 0]],
    tank = vessel(0.3, 0.34, blue, 0.2, 0.4),
    beads = Array.from({ length: 10 }, () => ball(0.022, glow('#bfeaff'), 0, 0, 0)),
    line = glow(gold),
    z0 = 0.7,
    px = -1.75,
    // A measuring pole by the source, with level lines across to the pump and the outlet.
    marks = [
      [rod(0.006, line, [-2.6, 0, z0], [px, 0, z0]), rod(0.006, line, [px, pumpY, z0], [-0.3, pumpY, z0]), rod(0.014, glow('#ffffff'), [px, 0, z0], [px, pumpY, z0])],
      [rod(0.006, line, [px, outY, z0], [1.7, outY, z0]), rod(0.014, glow('#8fd4f5'), [px, pumpY, z0], [px, outY, z0])],
      [rod(0.014, glow(good), [px - 0.22, 0, z0], [px - 0.22, outY, z0]), rod(0.006, glow(good), [px - 0.22, 0, z0], [px, 0, z0]), rod(0.006, glow(good), [px - 0.22, outY, z0], [px, outY, z0])],
    ];
  trees(group, ground);
  pond.rotation.x = -Math.PI / 2;
  tank.position.set(1.65, shelf, 0);
  tank.children.forEach((part) => (part.material.depthWrite = false));
  // The pump: motor, volute casing with suction eye and a delivery outlet on top.
  const motor = tube(0.09, 0.26, orange, -0.22, pumpY, 0),
    volute = tube(0.13, 0.09, grey, -0.44, pumpY, 0),
    eye = tube(0.045, 0.1, grey, -0.54, pumpY, 0);
  motor.rotation.z = volute.rotation.z = eye.rotation.z = Math.PI / 2;
  group.add(pond, tank, motor, volute, eye, ...beads, ...marks.flat(), box(0.6, 0.06, 0.34, mat('#9aa3a8', { roughness: 0.9 }), -0.35, pad + 0.03, 0), box(0.4, 0.05, 0.2, grey, -0.3, pumpY - 0.1, 0), tube(0.035, 0.08, grey, -0.4, pumpY + 0.14, 0), tube(0.05, 0.05, mat('#27313a'), -0.07, pumpY, 0));
  for (let k = 0; k < 8; k++) group.add(box(0.012, 0.2, 0.2, mat('#c96a20', { roughness: 0.5 }), -0.3 + k * 0.022, pumpY, 0));
  pipe(group, 0.03, hose, suction);
  pipe(group, 0.026, hose, delivery);
  group.add(tube(0.045, 0.06, mat('#59656b'), -2.0, -0.02, 0));
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [-1.7, 2.9, 6.8], at: [-0.1, 0.95, 0] },
    update(f, time) {
      const { a, b, c } = phases(f);
      marks.forEach((set, k) => set.forEach((part) => (part.visible = [a > 0.2 || b > 0 || c > 0, b > 0.2 || c > 0, c > 0.2][k])));
      beads.forEach((bead, k) => {
        const u = (time * 0.25 + k / 10) % 1;
        bead.position.set(...(u < 0.35 ? along(suction, u / 0.35) : along(delivery, (u - 0.35) / 0.65)));
      });
      tank.fill(mix(0.2, 0.8, c > 0 ? 0.5 + c * 0.5 : (a + b) * 0.25));
    },
    hud(f) {
      const { a, b, c } = phases(f);
      return c > 0.2
        ? say('4 + 9 = 13 m', t('Total static head, before friction losses', 'ඝර්ෂණ හානිවලට පෙර මුළු ස්ථිතික හිස'), good)
        : b > 0 || c > 0
          ? say(t('Delivery side: 9 m', 'බෙදාහැරීමේ පැත්ත: 9 m'), t('The outlet is 9 m above the pump', 'පිටවීම පොම්පයට 9 m ඉහළින් පිහිටයි'))
          : say(a > 0.2 ? t('Suction side: 4 m', 'චූෂණ පැත්ත: 4 m') : t('Centrifugal pump', 'කේන්ද්‍රාපසාරී පොම්පය'), t('The pump stands 4 m above the water source', 'පොම්පය ජල ප්‍රභවයට 4 m ඉහළින් පිහිටයි'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [-2.1, 0.25, 0], text: t('Source', 'ප්‍රභවය'), show: 1, tone: gold },
        { at: [-0.35, pumpY + 0.38, 0], text: t('Pump', 'පොම්පය'), show: 1, tone: gold },
        { at: [1.65, outY + 0.3, 0], text: t('Outlet', 'පිටවීම'), show: 1, tone: gold },
        { at: [px + 0.16, pumpY / 2, z0], text: '4 m', show: a > 0.2 || b > 0 || c > 0 ? 1 : 0 },
        { at: [px + 0.16, (pumpY + outY) / 2, z0], text: '9 m', show: b > 0.2 || c > 0 ? 1 : 0 },
        { at: [px - 0.4, outY / 2, z0], text: '13 m', show: c > 0.2 ? 1 : 0, tone: good },
      ];
    },
  };
}

/* ---------- 37 · A knapsack sprayer ---------- */
function sprayer(t) {
  const group = new T.Group();
  room(group, { wall: '#e9ece4', band: '#4f7f95' });
  const top = bench(group, 2.2, 0.9),
    record = makeBoard(group, top, 0.2, -0.3, 0.5, 0.36, 0.62),
    dark = mat('#1d2125', { roughness: 0.6 }),
    red = mat('#c8321f', { roughness: 0.5 }),
    brass = mat('#d7b23a', { metalness: 0.7, roughness: 0.35 }),
    tx = -0.62,
    shell = mesh(new T.BoxGeometry(0.32, 0.44, 0.17), mat('#f1f3ee', { roughness: 0.3, transparent: true, opacity: 0.5, depthWrite: false }), tx, top + 0.26, 0, false),
    liquid = box(0.3, 0.3, 0.15, mat('#5fc3a8', { roughness: 0.2, transparent: true, opacity: 0.75 }), tx, top + 0.2, 0),
    lever = new T.Group(),
    handle = [0, top + 0.16, 0.16],
    tip = [0.62, top + 0.34, 0.16],
    path = [[tx, top + 0.3, 0], [tx + 0.1, top + 0.09, 0.02], [tx + 0.2, top + 0.07, 0.1], [-0.22, top + 0.04, 0.2], handle, tip],
    bead = ball(0.022, glow(gold), 0, 0, 0),
    mist = Array.from({ length: 70 }, (_, k) => {
      const dot = ball(0.006 + rnd(k, 1) * 0.004, glow('#d9f3ff', 0.85), 0, 0, 0);
      dot.userData = { u: rnd(k, 2), turn: rnd(k, 3) * 6.283, wide: Math.sqrt(rnd(k, 4)) };
      return dot;
    });
  shell.renderOrder = 4;
  lever.add(box(0.016, 0.34, 0.016, dark, 0, 0.17, 0), ball(0.022, red, 0, 0.34, 0));
  lever.position.set(tx - 0.19, top + 0.12, 0.02);
  // Tank, lid, straps on the back face, pump barrel, hose, lance and nozzle.
  group.add(shell, liquid, lever, bead, ...mist, box(0.34, 0.03, 0.19, dark, tx, top + 0.035, 0), tube(0.07, 0.035, red, tx, top + 0.5, 0), tube(0.03, 0.2, mat('#8f979c', { metalness: 0.6, roughness: 0.4 }), tx + 0.1, top + 0.15, 0.02), box(0.05, 0.06, 0.04, dark, handle[0], handle[1], handle[2]), box(0.012, 0.05, 0.012, red, handle[0] + 0.02, handle[1] - 0.04, handle[2]), box(0.06, 0.2, 0.06, mat('#8a6a48', { roughness: 0.7 }), 0.36, top + 0.1, 0.16));
  for (const dx of [-0.09, 0.09]) group.add(box(0.035, 0.4, 0.012, dark, tx + dx, top + 0.26, 0.1), box(0.035, 0.012, 0.03, dark, tx + dx, top + 0.46, 0.09), box(0.035, 0.012, 0.03, dark, tx + dx, top + 0.07, 0.09));
  pipe(group, 0.012, dark, path.slice(1, 5));
  group.add(rod(0.008, mat('#c5cbd0', { metalness: 0.8, roughness: 0.3 }), handle, tip));
  const nozzle = mesh(new T.ConeGeometry(0.022, 0.05, 16), brass, 0, 0, 0);
  stretch(nozzle, [tip[0] - 0.02, tip[1] - 0.006, tip[2]], [tip[0] + 0.03, tip[1] + 0.009, tip[2]]);
  nozzle.scale.y = 1;
  group.add(nozzle);
  const aimX = tip[0] - handle[0],
    aimY = tip[1] - handle[1],
    far = Math.hypot(aimX, aimY);
  return {
    group,
    view: { from: [0.25, 1.55, 2.05], at: [0.05, 1.02, 0] },
    update(f, time) {
      const { a, b, c } = phases(f);
      lever.rotation.z = b > 0 || c > 0 ? 0.35 * Math.sin(time * 4) : 0;
      bead.visible = b > 0 && c === 0;
      bead.position.set(...along(path, b));
      liquid.scale.y = mix(1, 0.8, c);
      liquid.position.y = top + 0.05 + 0.15 * liquid.scale.y;
      mist.forEach((dot) => {
        const u = (dot.userData.u + time * 0.6) % 1,
          wide = dot.userData.wide * 0.22 * u;
        dot.visible = c > 0.05;
        dot.position.set(tip[0] + 0.03 + (aimX / far) * u * 0.5, tip[1] + 0.01 + (aimY / far) * u * 0.5 + Math.cos(dot.userData.turn) * wide - u * u * 0.12, tip[2] + Math.sin(dot.userData.turn) * wide);
        dot.material.opacity = 0.85 * (1 - u);
      });
      const step = c > 0.05 ? 4 : b > 0.75 ? 3 : b > 0.3 ? 2 : b > 0 ? 1 : 0;
      record(`k${step}`, (pen, w, h) =>
        rows(pen, w, h, t('Flow path', 'ගලන මාර්ගය'), [
          ['1', step > 0 ? t('Tank', 'ටැංකිය') : '—'],
          ['2', step > 1 ? t('Pump', 'පොම්පය') : '—'],
          ['3', step > 2 ? t('Hose and lance', 'බටය හා ලාන්සය') : '—'],
          ['4', step > 3 ? t('Nozzle', 'තුණ්ඩය') : '—', good],
        ]),
      );
      void a;
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.05
        ? say(t('Nozzle', 'තුණ්ඩය'), t('The nozzle shapes the outflow into a spray of droplets', 'තුණ්ඩය පිටවන දියර බිංදු විසිරුමක් බවට හරවයි'), good)
        : b > 0
          ? say(t('Follow the liquid', 'දියරය අනුගමනය කරන්න'), t('From the tank to the pump, then along the hose and lance', 'ටැංකියේ සිට පොම්පයට, ඉන්පසු බටය හා ලාන්සය දිගේ'))
          : say(t('Knapsack sprayer', 'උරහිස් ඉසින යන්ත්‍රය'), t('Some parts carry liquid. Others, like the straps, only support the tank.', 'සමහර කොටස් දියර ගෙන යයි. පටි වැනි අනෙක් කොටස් ටැංකියට ආධාර පමණි.'));
    },
    labels(f) {
      const { a, b, c } = phases(f),
        first = 1 - Math.min(1, b * 4 + c),
        second = Math.min(1, b * 4) * (1 - Math.min(1, c * 4));
      return [
        { at: [tx, top + 0.62, 0], text: t('Lid', 'පියන'), show: seg(a, 0.1, 0.3) * first },
        { at: [tx - 0.02, top + 0.3, 0.02], text: t('Tank', 'ටැංකිය'), show: seg(a, 0.3, 0.5) * first, tone: gold },
        { at: [tx + 0.24, top + 0.4, 0.1], text: t('Strap: support only', 'පටිය: ආධාරකයක් පමණි'), show: seg(a, 0.5, 0.7) * first },
        { at: [tx - 0.3, top + 0.5, 0.02], text: t('Pump lever', 'පොම්ප ලීවරය'), show: second },
        { at: [-0.22, top + 0.14, 0.2], text: t('Hose', 'බටය'), show: second * seg(b, 0.3, 0.5) },
        { at: [0.3, top + 0.36, 0.16], text: t('Lance', 'ලාන්සය'), show: second * seg(b, 0.6, 0.8) },
        { at: [tip[0], tip[1] + 0.12, tip[2]], text: t('Nozzle', 'තුණ්ඩය'), show: Math.min(1, seg(b, 0.85, 1) + c), tone: good },
      ];
    },
  };
}

export const pumpWorld = (job, t) => ({ 34: head, 35: (t) => drip(t, true), 37: sprayer })[job]?.(t) || drip(t, false);
// Step captions for each practical, in English and Sinhala.
pumpWorld.steps = {
  34: [
    'Suction side: the pump stands 4 m above the water source.~චූෂණ පැත්ත: පොම්පය ජල ප්‍රභවයට 4 m ඉහළින් පිහිටයි.',
    'Delivery side: the outlet is 9 m above the pump.~බෙදාහැරීමේ පැත්ත: පිටවීම පොම්පයට 9 m ඉහළින් පිහිටයි.',
    'Static head is the height from source to outlet. Add the two vertical spans.~ස්ථිතික හිස යනු ප්‍රභවයේ සිට පිටවීම දක්වා උසයි. සිරස් දුර දෙක එකතු කරන්න.',
  ],
  35: [
    'Trace the water from the tank along the main pipe to each lateral.~ටැංකියේ සිට ප්‍රධාන නළය දිගේ එක් එක් අංශ නළය දක්වා ජලය ගමන් කරන මාර්ගය බලන්න.',
    'Count every active emitter. Each one delivers 2 L/h.~සක්‍රිය සෑම විමෝචකයක්ම ගණන් කරන්න. එකක් 2 L/h සපයයි.',
    'Total flow = number of emitters × flow of each.~මුළු ගලනය = විමෝචක ගණන × එකක ගලනය.',
  ],
  37: [
    'Identify the parts. The tank holds the liquid. The straps only support it.~කොටස් හඳුනාගන්න. ටැංකියේ දියරය රැඳේ. පටි එයට ආධාර පමණි.',
    'Follow the liquid from the tank to the pump, then along the hose and lance.~දියරය ටැංකියේ සිට පොම්පයට, ඉන්පසු බටය හා ලාන්සය දිගේ ගමන් කරන මාර්ගය බලන්න.',
    'At the end of the flow path the nozzle forms the droplets.~ගලන මාර්ගයේ අවසානයේ තුණ්ඩය බිංදු සාදයි.',
  ],
};
