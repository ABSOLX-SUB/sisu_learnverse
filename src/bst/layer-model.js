import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { width, past } from './layer-state.js';

const cm = 0.5, // scene units per centimetre along the branch
  yB = 3.0,
  xTrunk = -4.5;
// Air layering bench. A potted shrub with three candidate branches. Branch B carries the
// bark ring, the coir ball, the polythene wrap with its ties, and the roots that grow in it.
export function layerBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, chrome, graphite, print, mat } = st;
  scene.background = new T.Color('#27353a');
  const bark = mat(0x6b4a2c, 0, 0.9),
    dry = mat(0x8d8478, 0, 0.95),
    shoot = mat(0x8fc25a, 0, 0.7),
    wood = mat(0xe8d9a8, 0, 0.7),
    leafMat = mat(0x3f8f4a, 0, 0.6),
    young = mat(0x9bd670, 0, 0.6),
    coir = mat(0x7a4e2a, 0, 1),
    soil = mat(0x4a3622, 0, 1),
    clay = mat(0xb5613a, 0, 0.8),
    gold = mat(0xe8b23c, 0.2, 0.5, { emissive: 0x6b4a00 }),
    twine = mat(0xd9c38a, 0, 0.9),
    rootMat = mat(0xf5f1e4, 0, 0.6),
    film0 = mat(0xdff3f7, 0.05, 0.05, { transparent: true, opacity: 0.3, depthWrite: false }),
    glow = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae });
  const along = (m) => ((m.rotation.z = Math.PI / 2), m);
  const leaf = (p, m, x, y, z, turn, size = 1) => {
    const l = mesh(p, new T.SphereGeometry(0.5, 16, 10), m, x, y, z);
    l.scale.set(1.2 * size, 0.07, 0.5 * size);
    l.rotation.set(0.3, turn, 0.35);
    return l;
  };
  // Pot, soil and trunk.
  const pot = group(scene, xTrunk, 0, 0);
  shadow(pot, 0, 0.006, 0, 6, 6);
  mesh(pot, new T.CylinderGeometry(1.7, 1.25, 1.9, 40), clay, 0, 0.95, 0);
  cyl(pot, clay, 0, 1.9, 0, 1.8, 0.2, 40);
  cyl(pot, soil, 0, 1.96, 0, 1.6, 0.1, 40);
  cyl(pot, bark, 0, 3.9, 0, 0.3, 3.9, 20);
  // Leafy crown above the three branches.
  for (let i = 0; i < 12; i++) {
    const turn = i * 1.9;
    leaf(pot, leafMat, Math.cos(turn) * (0.5 + (i % 3) * 0.25), 5.6 + (i % 4) * 0.22, Math.sin(turn) * (0.5 + (i % 3) * 0.25), turn, 0.9);
  }
  // Branch A: dry and leafless.
  const a = group(scene, xTrunk, 4.3, 0);
  a.rotation.z = 0.85;
  a.userData.pick = 'brA';
  cyl(a, dry, 0, 1.5, 0, 0.14, 3.0, 12);
  cyl(a, dry, 0.25, 2.4, 0, 0.07, 1.0, 8).rotation.z = -0.7;
  // Branch C: tender new shoot.
  const c = group(scene, xTrunk, 5.3, 0);
  c.rotation.z = -0.55;
  c.userData.pick = 'brC';
  cyl(c, shoot, 0, 1.3, 0, 0.07, 2.6, 10);
  for (let i = 0; i < 4; i++) leaf(c, young, i % 2 ? 0.3 : -0.3, 0.8 + i * 0.5, 0, i, 0.5);
  // Branch B: firm, with healthy leaves. The middle segment is the rooting site.
  const bx = group(scene, 0, yB, 0);
  bx.userData.pick = 'brB';
  const half = (width * cm) / 2;
  along(cyl(bx, bark, (xTrunk - half) / 2, 0, 0, 0.22, -half - xTrunk, 20));
  along(cyl(bx, bark, (4.2 + half) / 2, 0, 0, 0.2, 4.2 - half, 20));
  const skin = along(cyl(bx, bark, 0, 0, 0, 0.21, width * cm, 20));
  const core = along(cyl(bx, wood, 0, 0, 0, 0.165, width * cm, 20));
  [-3.2, -2.2, 2.0, 2.9, 3.7].forEach((x, i) => leaf(bx, leafMat, x, i % 2 ? 0.3 : -0.25, i % 2 ? 0.35 : -0.3, i * 1.3));
  const sprout = leaf(bx, young, 4.3, 0.35, 0.1, 0.4, 0.6);
  // Guide rings that show the width the student has set.
  const guides = [0, 1].map(() => {
    const r = ring(bx, gold, 0, 0, 0, 0.27, 0.03);
    r.rotation.set(0, Math.PI / 2, 0);
    r.castShadow = false;
    return r;
  });
  // Coir ball, roots, polythene wrap and ties.
  const ball = mesh(bx, new T.SphereGeometry(1, 32, 20), coir);
  ball.scale.set(1.35, 0.82, 0.82);
  const roots = [];
  for (let i = 0; i < 18; i++) {
    const x = -1.0 + ((i * 7) % 18) * 0.118,
      y = -0.45 + ((i * 5) % 9) * 0.1,
      z = 0.82 * Math.sqrt(Math.max(0.05, 1 - (x / 1.35) ** 2 - (y / 0.82) ** 2)) + 0.02;
    const g = group(bx, x, y, z);
    g.rotation.z = (i * 2.1) % Math.PI;
    const m = cyl(g, rootMat, 0, 0, 0, 0.022, 0.55, 6);
    m.castShadow = false;
    roots.push(g);
  }
  const wrap = mesh(bx, new T.SphereGeometry(1, 32, 20), film0);
  wrap.scale.set(1.55, 0.92, 0.92);
  wrap.castShadow = false;
  wrap.renderOrder = 3;
  const ties = [-1.5, 1.5].map((x) => {
    const r = ring(bx, twine, x, 0, 0, 0.3, 0.06);
    r.rotation.set(0, Math.PI / 2, 0);
    return r;
  });
  // Markers for the three branches.
  const marks = {};
  const marker = (label, pick, x, y) => {
    const g = group(scene, x, y, 0.5);
    g.rotation.x = Math.PI / 2;
    g.userData.pick = pick;
    box(g, graphite, 0, 0, 0, 0.9, 0.08, 0.9, 0.12);
    print(g, 0, 0.05, 0, 0.8, 0.8, label, 0.5, '#ffdc81');
    const halo = ring(g, glow, 0, 0.02, 0, 0.62, 0.035);
    halo.castShadow = false;
    marks[pick] = { g, halo };
  };
  marker('A', 'brA', -7.2, 6.4);
  marker('B', 'brB', 4.9, 3.9);
  marker('C', 'brC', -2.6, 7.6);
  // Tools on the bench: budding knife, bowl of damp coir, polythene and twine.
  const knife = group(scene, 2.2, 0.08, 3.6);
  knife.rotation.y = 0.4;
  shadow(knife, 0, 0.006, 0, 3.2, 1.2);
  box(knife, chrome, 0.7, 0, 0, 1.3, 0.04, 0.26, 0.02);
  box(knife, mat(0x7a3b22, 0, 0.6), -0.7, 0.03, 0, 1.5, 0.16, 0.3, 0.07);
  const bowl = group(scene, 5.6, 0, 2.6);
  shadow(bowl, 0, 0.006, 0, 3.4, 3.4);
  mesh(bowl, new T.CylinderGeometry(1.2, 0.8, 0.8, 32), mat(0xe9ece6, 0.05, 0.4), 0, 0.4, 0);
  cyl(bowl, coir, 0, 0.78, 0, 1.1, 0.1, 32);
  const spool = group(scene, -0.6, 0, 4.2);
  shadow(spool, 0, 0.006, 0, 2, 2);
  cyl(spool, twine, 0, 0.35, 0, 0.45, 0.7, 24);
  box(scene, film0, 3.4, 0.03, 5.2, 2.4, 0.03, 1.6, 0.02).castShadow = false;

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters' ? [[0.2, yB - 0.1, 0], [0.6, 2.2, 9], 1.9] : [[-0.6, 3.0, 0], [2.2, 4.6, 17], 0.98],
  );
  function update(s) {
    const cut = past(s, 'band'),
      packed = past(s, 'medium'),
      tied = past(s, 'wrap'),
      w = (cut ? width : s.band) * cm;
    skin.visible = !cut;
    core.visible = cut;
    guides.forEach((r, i) => {
      r.visible = s.stage === 'band';
      r.position.x = (i ? 1 : -1) * (w / 2);
    });
    ball.visible = wrap.visible = packed;
    ties.forEach((r) => (r.visible = tied));
    roots.forEach((g, i) => {
      const k = Math.max(0, Math.min(1, s.g * 1.4 - (i % 5) * 0.08));
      g.visible = packed && k > 0.02;
      g.scale.set(1, k, 1);
    });
    sprout.visible = s.g > 0.6;
    for (const key of Object.keys(marks)) {
      marks[key].g.visible = s.stage === 'intro' || s.stage === 'branch' || key === 'brB';
      marks[key].halo.visible = s.stage === 'branch';
    }
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
