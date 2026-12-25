import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { sceneKit } from './scene-kit.js';
import { rings, shift, past } from './cleft-state.js';

const mm = 0.06, // scene units per millimetre on the real stems
  big = 0.3, // scene units per millimetre on the enlarged cut ends
  xS = -3.6,
  top = 4.4,
  xM = 3.4;
// Cleft grafting bench. A cut stock with a cleft, a scion that is shaped and seated in it,
// and an enlarged model of the two cut ends showing their cambium rings.
export function cleftBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, graphite, print, mat } = st;
  const kit = sceneKit(st);
  scene.background = new T.Color('#27353a');
  const bark = mat(0x6b4a2c, 0, 0.9),
    scionBark = mat(0x7d5936, 0, 0.9),
    wood = mat(0xe8d9a8, 0, 0.7),
    light = mat(0xf3e9c4, 0, 0.7),
    slit = mat(0x3a2a18, 0, 1),
    cambium = mat(0x4fbf5f, 0, 0.5, { emissive: 0x0f3f18 }),
    green = mat(0x3f8f4a, 0, 0.6),
    tape = mat(0xefe3c0, 0, 0.8);
  const rS = (rings.stock / 2) * mm,
    rC = (rings.scion / 2) * mm;
  // Stock in its pot, cut square with a cleft down the middle.
  const pot = kit.pot(xS, 0, 0.8);
  cyl(pot, bark, 0, (top + 1.57) / 2, 0, rS, top - 1.57, 20);
  cyl(pot, wood, 0, top + 0.005, 0, rS - 0.03, 0.01, 20);
  box(pot, slit, 0, top - 0.44, 0, 0.04, 0.9, rS * 2 + 0.02);
  // Scion with three buds. Its origin is the bottom of the bark.
  const scion = group(scene, xS, top, 0);
  cyl(scion, scionBark, 0, 1.2, 0, rC, 2.4, 16);
  const wedge = mesh(scion, new T.CylinderGeometry(rC, 0.015, 0.9, 4), light, 0, -0.45, 0);
  wedge.scale.z = 0.45;
  wedge.rotation.y = Math.PI / 4;
  const buds = [0.6, 1.3, 2.0].map((y, i) => kit.leaf(scion, green, i % 2 ? 0.3 : -0.3, y, 0, i * 3.1, 0.5));
  const wrap = cyl(scene, tape, xS, top - 0.3, 0, rS + 0.06, 1.0, 24);
  // Enlarged cut ends on a tilted board.
  const board = group(scene, xM, 2.3, 0.4);
  board.rotation.x = 1.0;
  board.userData.pick = 'model';
  shadow(scene, xM, 0.006, 1.6, 7, 5);
  box(board, graphite, 0, 0, 0, 5.4, 0.12, 5.0, 0.12);
  const R = (rings.stock / 2) * big,
    r = (rings.scion / 2) * big;
  cyl(board, bark, 0, 0.12, 0, R + 0.24, 0.12, 48);
  cyl(board, wood, 0, 0.14, 0, R, 0.12, 48);
  ring(board, cambium, 0, 0.21, 0, R, 0.05).castShadow = false;
  box(board, slit, 0, 0.21, 0, 0.08, 0.02, R * 2);
  const end = group(board, 0, 0.26, 0);
  cyl(end, scionBark, 0, 0, 0, r + 0.15, 0.1, 40);
  cyl(end, light, 0, 0.02, 0, r, 0.1, 40);
  ring(end, cambium, 0, 0.08, 0, r, 0.05).castShadow = false;
  print(board, -1.6, 0.07, 2.2, 1.8, 0.4, rings.stock + ' mm', 0.26, '#ffdc81');
  print(board, 1.6, 0.07, 2.2, 1.8, 0.4, rings.scion + ' mm', 0.26, '#ffdc81');
  kit.tag(xM, 4.4, 'CUT ENDS', 'model', 2.6);
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters' ? [[xM, 2.5, 0.6], [0, 5.2, 7.4], 1.95] : [[-0.2, 2.6, 0.4], [2, 4.4, 17], 0.95],
  );
  function update(s) {
    const shaped = past(s, 'shape'),
      seated = past(s, 'align'),
      sh = seated ? shift : s.shift;
    wedge.visible = shaped;
    scion.position.set(xS + (shaped ? sh * mm : 0), top + (seated ? 0 : shaped ? 0.5 : 1.3), 0);
    end.visible = shaped;
    end.position.x = sh * big;
    wrap.visible = past(s, 'bind');
    buds.forEach((b) => b.scale.set(1.2 * (0.25 + 0.75 * s.g), 0.07, 0.5 * (0.25 + 0.75 * s.g)));
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
