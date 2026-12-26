import { pendantFactory, wallPlate, animatedLighting } from './lighting-fixtures.js';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { interior } from './rooms-interior.js';
import { roomLights, powered } from './rooms-state.js';

export function roomsView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mat,
    box,
    trim,
    edge,
    graphite,
    chrome,
    rubber,
    print,
    shadow,
    screw,
    sun,
    controls,
  } = st;
  controls.minAzimuthAngle = -0.65;
  controls.maxAzimuthAngle = 0.65;
  sun.intensity = 0.58;
  for (const source of scene.children) {
    if (source.isHemisphereLight) source.intensity = 0.38;
    if (source.isDirectionalLight && source !== sun) source.intensity = 0.39;
  }
  scene.environmentIntensity = 0.18;
  const shell = mat(0xecece3, 0.04, 0.33);
  const base = group(scene);
  shadow(base, 0, 0.01, 0, 20, 13);
  box(base, rubber, 0, 0.32, 0, 13.46, 0.56, 8.64, 0.14);
  box(base, chrome, 0, 0.57, 0, 13.41, 0.11, 8.58, 0.04);
  box(base, graphite, 0, 0.684, 0, 13.37, 0.18, 8.55, 0.068);
  box(base, trim, 0, 0.778, 1.655, 13.2, 0.052, 0.109, 0.016);
  for (const x of [-6.42, 6.42]) for (const z of [1.92, 3.97]) screw(base, x, 0.785, z, 0.072);
  const pendant = pendantFactory(st);
  const lamps = interior(st).map((room) =>
    pendant(room, room.position.x < 0 ? 0.83 : 0, 4.42, -1.13),
  );
  const plates = ['A', 'B', 'out'].map((id, i) => {
    const p = group(base, [-3.23, 3.23, 0][i], 0.78, 2.94);
    p.userData.pick = i === 2 ? 'socket' : id;
    return wallPlate(st, p, id, shell);
  });
  for (const side of [-1, 1]) {
    const x = side * 5.37;
    print(base, x, 0.783, 2.68, 1.68, 0.45, side < 0 ? 'LT  /  01' : 'LT  /  02', 0.28);
    for (let j = 0; j < 9; j++)
      box(base, edge, x + (j - 4) * 0.146, 0.782, 3.269, 0.067, 0.027, 0.493, 0.012);
  }
  const camera = benchCamera(host, st, [], pick, (k) =>
    k === 'panel'
      ? [[0, 0.85, 2.84], [0, 20, 3], 1.52]
      : k === 'top'
        ? [[0, 1, 0], [0, 20, 0.005], 0.96]
        : [[0, 2.24, 0], [1.45, 14, 19], 0.925],
  );
  const outputs = [...lamps, ...plates];
  return animatedLighting(camera, outputs, () => [
    ...roomLights(s),
    s.mask & 1,
    s.mask >> 1,
    powered(s),
  ]);
}
