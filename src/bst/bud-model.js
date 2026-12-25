import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { sceneKit } from './scene-kit.js';
import { right, wide, past } from './bud-state.js';

const u = 0.2, // scene units per centimetre up the stock
  xS = -3.4,
  y0 = 1.57; // soil surface
// Bud grafting bench. A rooted stock with a height scale, a tray of three candidate
// pieces, and the bark patch that is sized to the opening and tied in place.
export function budBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, print, mat } = st;
  const kit = sceneKit(st);
  scene.background = new T.Color('#27353a');
  const bark = mat(0x6b4a2c, 0, 0.9),
    patchMat = mat(0x8a6238, 0, 0.9),
    wood = mat(0xe8d9a8, 0, 0.7),
    green = mat(0x3f8f4a, 0, 0.6),
    young = mat(0x9bd670, 0, 0.6),
    white = mat(0xf2f4f1, 0.02, 0.32),
    gold = mat(0xe8b23c, 0.2, 0.5, { emissive: 0x6b4a00 }),
    tape = mat(0xefe3c0, 0, 0.8);
  // Stock in its pot.
  const pot = kit.pot(xS, 0, 0.8);
  cyl(pot, bark, 0, y0 + 2.9, 0, 0.22, 5.8, 20);
  for (let i = 0; i < 7; i++) kit.leaf(pot, green, Math.cos(i * 2.2) * 0.6, y0 + 5.2 + (i % 3) * 0.3, Math.sin(i * 2.2) * 0.6, i * 2.2, 1);
  // Height scale standing beside the stem. Local z runs down the board.
  const rule = group(scene, xS + 1.0, y0, 0);
  rule.rotation.x = Math.PI / 2;
  box(rule, white, 0, 0, -2.6, 0.7, 0.06, 5.4, 0.04);
  box(rule, gold, -0.27, 0.035, -17.5 * u, 0.12, 0.02, 5 * u);
  for (let c = 0; c <= 25; c += 5) {
    box(rule, mat(0x17323a), -0.2, 0.035, -c * u, 0.26, 0.02, 0.03);
    if (c) print(rule, 0.12, 0.04, -c * u, 0.4, 0.3, String(c), 0.2, '#17323a');
  }
  const mark = ring(scene, kit.glow, xS, y0, 0, 0.3, 0.03);
  mark.castShadow = false;
  // Opening cut in the bark, the patch, the ties and the new shoot.
  const yCut = y0 + right.height * u,
    k = 0.02; // scene units per millimetre on the patch
  box(scene, wood, xS, yCut, 0.215, wide * k, right.tall * k, 0.02);
  const cut = scene.children[scene.children.length - 1];
  const patch = group(scene, xS, yCut, 0.24);
  const face = box(patch, patchMat, 0, 0, 0, wide * k, 1, 0.04);
  mesh(patch, new T.SphereGeometry(0.05, 12, 8), young, 0, 0, 0.04);
  const ties = [0.2, -0.2].map((dy) => cyl(scene, tape, xS, yCut + dy, 0, 0.245, 0.1, 24));
  const shoot = group(scene, xS, yCut, 0.26);
  shoot.rotation.x = 0.9;
  cyl(shoot, young, 0, 0.5, 0, 0.035, 1.0, 8);
  kit.leaf(shoot, young, 0.2, 0.6, 0, 0.3, 0.5);
  kit.leaf(shoot, young, -0.2, 0.9, 0, 2.6, 0.5);
  // Tray of three pieces.
  shadow(scene, 3.9, 0.004, 1.2, 9.4, 4.6);
  box(scene, white, 3.9, 0.06, 1.2, 8.4, 0.12, 3.6, 0.2);
  const item = (x, pick) => {
    const g = group(scene, x, 0.14, 1.2);
    g.userData.pick = pick;
    return g;
  };
  const a = item(1.3, 'A');
  kit.leaf(a, green, 0, 0.05, 0, 0.4, 2.2, 0);
  const b = item(3.9, 'B');
  box(b, patchMat, 0, 0.06, 0, 0.9, 0.12, 1.5, 0.08);
  mesh(b, new T.SphereGeometry(0.2, 16, 10), young, 0, 0.16, 0);
  const c = item(6.5, 'C');
  cyl(c, bark, 0, 0.1, 0, 0.1, 2.4, 10).rotation.z = Math.PI / 2;
  cyl(c, bark, 0.5, 0.1, 0.3, 0.05, 0.8, 8).rotation.set(Math.PI / 2, 0, 0.5);
  const marks = [kit.marker('A', 'A', 1.3, 1.6, 0.2), kit.marker('B', 'B', 3.9, 1.6, 0.2), kit.marker('C', 'C', 6.5, 1.6, 0.2)];
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters' ? [[xS + 0.2, yCut, 0], [0.9, 0.9, 6], 3.3] : [[0.6, 2.6, 0.4], [2, 4.4, 17], 0.95],
  );
  function update(s) {
    const marked = past(s, 'height'),
      fitted = past(s, 'size'),
      asking = s.stage === 'patch';
    mark.visible = s.stage === 'height';
    mark.position.y = y0 + s.height * u;
    cut.visible = marked;
    patch.visible = marked;
    patch.position.x = xS + (fitted ? 0 : 0.5);
    face.scale.y = (fitted ? right.tall : s.tall) * k;
    ties.forEach((m) => (m.visible = past(s, 'secure')));
    shoot.visible = s.g > 0.05;
    shoot.scale.setScalar(Math.max(0.05, s.g));
    marks.forEach((m) => (m.halo.visible = asking));
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
