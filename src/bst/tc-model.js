import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { sceneKit } from './scene-kit.js';
import { past } from './tc-state.js';

const xA = -5.6,
  xB = -1.6,
  xC = 1.9,
  xD = 5.4;
// Tissue culture display. A: the parent plant. B: an explant in a dish. C: a rooted plantlet
// in a culture jar. A fourth jar holds the student's own explant as it grows.
export function tissueBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, shadow, chrome, mat } = st;
  const kit = sceneKit(st);
  scene.background = new T.Color('#27353a');
  const green = mat(0x3f8f4a, 0, 0.6),
    pale = mat(0x8fd16a, 0, 0.6),
    stem = mat(0x5c8a3a, 0, 0.7),
    agar = mat(0xd8b45a, 0, 0.3, { transparent: true, opacity: 0.85 }),
    rootMat = mat(0xf5f1e4, 0, 0.6),
    white = mat(0xf2f4f1, 0.02, 0.32),
    lid = mat(0x0a7772, 0.3, 0.36);
  // White work tray.
  shadow(scene, 0.8, 0.004, 0.4, 17, 8);
  box(scene, white, 0.8, 0.06, 0.4, 15.4, 0.12, 6.4, 0.2);
  // A: parent plant.
  const a = kit.pot(xA, 0, 0.8);
  a.userData.pick = 'A';
  cyl(a, stem, 0, 3.4, 0, 0.12, 3.8, 14);
  for (let i = 0; i < 12; i++) {
    const turn = i * 2.4,
      y = 2.2 + i * 0.27;
    kit.leaf(a, green, Math.cos(turn) * 0.7, y, Math.sin(turn) * 0.7, turn, 1.15);
  }
  const gap = kit.leaf(a, green, 0.9, 2.6, 0.9, 0.8, 1.15);
  // B: explant in a Petri dish.
  const dish = group(scene, xB, 0.12, 0.3);
  dish.userData.pick = 'B';
  cyl(dish, kit.glass, 0, 0.1, 0, 1.3, 0.2, 48).castShadow = false;
  cyl(dish, agar, 0, 0.07, 0, 1.22, 0.08, 48).castShadow = false;
  box(dish, green, 0, 0.14, 0, 0.5, 0.05, 0.36, 0.03);
  // A culture jar with agar. Returns the group for its contents.
  function jar(x, pick) {
    const v = kit.vessel(x, 0.3, pick, 1.0, 2.6);
    v.g.position.y = 0.12;
    v.fill(0);
    cyl(v.g, agar, 0, 0.42, 0, 0.93, 0.6, 40).castShadow = false;
    cyl(v.g, lid, 0, 2.68, 0, 1.08, 0.16, 40);
    return group(v.g, 0, 0.72, 0);
  }
  // A small rooted plant standing on the agar surface.
  function plantlet(p) {
    const g = group(p, 0, 0, 0);
    cyl(g, stem, 0, 0.5, 0, 0.04, 1.0, 8);
    for (let i = 0; i < 5; i++) kit.leaf(g, i < 3 ? green : pale, i % 2 ? 0.22 : -0.22, 0.45 + i * 0.16, 0, i * 1.7, 0.45);
    for (let i = 0; i < 6; i++) {
      const r = cyl(g, rootMat, Math.cos(i * 1.1) * 0.16, -0.24, Math.sin(i * 1.1) * 0.16, 0.018, 0.5, 6);
      r.rotation.z = Math.cos(i * 1.1) * 0.5;
      r.rotation.x = Math.sin(i * 1.1) * 0.5;
      r.castShadow = false;
    }
    return g;
  }
  plantlet(jar(xC, 'C'));
  const mine = jar(xD, 'D'),
    piece = box(mine, green, 0, 0.03, 0, 0.5, 0.05, 0.36, 0.03),
    grown = plantlet(mine);
  // Scalpel and forceps.
  const tools = group(scene, xB, 0.14, 2.5);
  box(tools, chrome, 0.9, 0, 0, 1.0, 0.03, 0.14, 0.02);
  box(tools, lid, -0.3, 0.02, 0, 1.5, 0.12, 0.18, 0.05);
  box(tools, chrome, 0.2, 0, 0.5, 2.4, 0.04, 0.1, 0.02).rotation.y = 0.05;
  box(tools, chrome, 0.2, 0, 0.62, 2.4, 0.04, 0.1, 0.02).rotation.y = -0.05;
  const marks = {
    A: kit.marker('A', 'A', xA + 2.2, 4.6),
    B: kit.marker('B', 'B', xB, 1.7),
    C: kit.marker('C', 'C', xC, 3.9),
  };
  kit.tag(xD, 2.4, 'YOURS', 'D', 2.0, lid, '#ffffff');
  const spot = kit.spot(1.5);
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters' ? [[(xC + xD) / 2, 1.6, 0.3], [0.5, 3.4, 10], 1.75] : [[0, 2.0, 0.3], [2.4, 6.4, 17], 0.94],
  );
  function update(s) {
    const cut = past(s, 'excise');
    gap.visible = !cut;
    piece.visible = cut && s.g < 0.12;
    grown.visible = cut && s.g >= 0.12;
    grown.scale.setScalar(0.25 + 0.75 * s.g);
    const ask = ['parent', 'explant', 'plantlet'].includes(s.stage);
    for (const m of Object.values(marks)) m.halo.visible = ask;
    spot(s.stage === 'excise' ? xA : s.stage === 'culture' ? xD : null, s.stage === 'excise' ? 0 : 0.3);
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
