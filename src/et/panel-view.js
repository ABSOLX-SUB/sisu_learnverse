import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { animatedLighting } from './lighting-fixtures.js';
import { trippedDevice, branches, controls, tagIndex } from './panel-state.js';

export function panelView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    mat,
    group,
    box,
    cyl,
    ring,
    print,
    screw,
    shadow,
    black,
    trim,
    rubber,
    chrome,
    brass,
    edge,
    amber,
    controls: orbit,
  } = st;
  orbit.minAzimuthAngle = -0.9;
  orbit.maxAzimuthAngle = 0.9;
  const enamel = mat(0xc4cdd0, 0.19, 0.34),
    plastic = mat(0xf2f1ea, 0.035, 0.39),
    body = mat(0xb7b9b7, 0.08, 0.48),
    navy = mat(0x172838, 0.17, 0.42),
    ink = '#192b37';
  const red = mat(0xc83224, 0.09, 0.33),
    sea = mat(0x057d82, 0.085, 0.29),
    blue = mat(0x17669c),
    green = mat(0x157255);
  const base = group(scene);
  shadow(base, 0, 0.004, 0, 19, 14);
  box(base, rubber, 0, 0.19, 0, 13.22, 0.328, 9.34, 0.15);
  box(base, enamel, 0, 0.494, 0, 13.43, 0.68, 9.54, 0.194);
  box(base, navy, 0, 0.804, 0, 12.44, 0.106, 8.67, 0.05);
  for (const side of [-1, 1]) {
    box(base, plastic, 0, 0.869, side * 4.423, 12.75, 0.171, 0.265, 0.067);
    box(base, enamel, side * 6.292, 1.018, 0, 0.539, 0.57, 8.72, 0.089);
    for (const z of [-4.334, 4.334]) screw(base, side * 6.311, 0.964, z, 0.155);
    for (let i = 0; i < 11; i++)
      box(base, trim, side * 6.292, 1.308, -1.31 + i * 0.262, 0.29, 0.014, 0.097, 0.006);
  }
  print(base, -4.21, 0.868, -3.948, 3.19, 0.393, 'SISU    /    DB–03', 0.294);
  print(base, 3.98, 0.868, -3.946, 3.66, 0.345, 'TRAINING MODEL', 0.215, '#bcd3d4');
  for (let j = 0; j < 6; j++)
    box(base, amber, -0.68 + j * 0.27, 0.88, -3.95, 0.132, 0.017, 0.264).rotation.y = -0.43;
  function bar(id, side, color) {
    const p = group(base, side * 3, 0.9, -3.013);
    p.userData.pick = id;
    box(p, black, 0, 0.039, 0, 5.738, 0.134, 0.946, 0.057);
    box(p, color, 0, 0.121, 0, 5.667, 0.199, 0.895, 0.077);
    print(p, -2.31, 0.235, 0, 0.913, 0.54, id, 0.388);
    box(p, brass, 0.456, 0.248, 0, 4.46, 0.184, 0.518, 0.035);
    for (let j = 0; j < 8; j++) {
      const x = -1.424 + j * 0.538;
      cyl(p, trim, x, 0.342, 0, 0.194, 0.026);
      screw(p, x, 0.369, 0, 0.143);
    }
  }
  bar('N', -1, blue);
  bar('PE', 1, green);
  box(base, chrome, 0, 0.93, -0.13, 12.29, 0.165, 1.78, 0.04);
  for (const z of [-0.933, 0.658]) box(base, trim, 0, 1.038, z, 12.166, 0.097, 0.111, 0.017);
  const positions = [-4.55, -1.785, 0.635, 2.617, 4.599];
  const devices = controls.map((id, i) => {
    const p = group(base, positions[i], 0.881, -0.093);
    p.userData.pick = id;
    const w = [2.627, 2.83, 1.933, 1.933, 1.933][i],
      accent = [red, sea, navy, navy, navy][i];
    box(p, body, 0, 0.366, 0, w, 0.664, 4.21, 0.068);
    box(p, plastic, 0, 0.646, 0, w - 0.028, 0.245, 4.171, 0.058);
    for (const sign of [-1, 1]) {
      for (const x of i < 2 ? [-w * 0.25, w * 0.25] : [0]) {
        cyl(p, edge, x, 0.769, sign * 1.78, 0.232, 0.024);
        ring(p, body, x, 0.797, sign * 1.78, 0.233, 0.024);
        screw(p, x, 0.791, sign * 1.78, 0.151);
      }
      box(p, body, 0, 0.849, sign * 1.386, w - 0.054, 0.322, 0.229, 0.04);
    }
    box(p, plastic, 0, 1.05, 0, w - 0.061, 0.738, 2.806, 0.104);
    box(p, accent, 0, 1.421, -1.222, w - 0.204, 0.031, 0.112, 0.014);
    print(
      p,
      0,
      1.431,
      -0.939,
      w - 0.196,
      0.422,
      ['MAIN', 'RCD', 'MCB  01', 'MCB  02', 'MCB  03'][i],
      0.309,
      ink,
    );
    const left = i === 1 ? -0.446 : 0,
      span = i === 0 ? 1.625 : 1.058;
    box(p, body, left, 1.424, 0.054, span + 0.23, 0.082, 1.301, 0.039);
    box(p, rubber, left, 1.468, 0.054, span + 0.086, 0.076, 1.191, 0.029);
    const handle = group(p, left, 1.535, 0.054);
    box(handle, accent, 0, 0.102, 0, span, 0.32, 0.587, 0.075);
    for (const z of [-0.136, 0, 0.136])
      box(handle, accent, 0, 0.274, z, span - 0.136, 0.049, 0.043, 0.016);
    print(p, left - span / 2 - 0.236, 1.437, -0.358, 0.22, 0.289, 'I', 0.193, ink);
    print(p, left - span / 2 - 0.236, 1.437, 0.479, 0.22, 0.289, 'O', 0.188, ink);
    const led = mat(0x26353b, 0.03, 0.22);
    box(p, trim, left, 1.431, 0.879, 0.512, 0.041, 0.171, 0.017);
    box(p, led, left, 1.459, 0.879, 0.417, 0.025, 0.106, 0.01);
    print(
      p,
      0,
      1.427,
      1.146,
      w - 0.21,
      0.271,
      ['ISOLATOR', 'RESIDUAL', 'BRANCH  01', 'BRANCH  02', 'BRANCH  03'][i],
      0.155,
      ink,
    );
    if (i === 1) {
      const test = group(p, 0.835, 1.424, 0.036);
      test.userData.pick = 'test';
      cyl(test, edge, 0, 0.046, 0, 0.315, 0.083);
      cyl(test, amber, 0, 0.138, 0, 0.256, 0.174);
      print(test, 0, 0.232, 0, 0.426, 0.313, 'T', 0.25, ink);
    }
    return (v) => {
      handle.position.z = 0.054 + 0.286 * (1 - 2 * v);
      handle.rotation.x = (1 - 2 * v) * 0.31;
      const tripped = trippedDevice(s) === id;
      led.emissive.setHex(tripped ? 0xff7700 : 0x25f2bb);
      led.emissiveIntensity = tripped ? 1.8 : v;
    };
  });
  const labels = ['ROOMS', 'STAIRS', 'OUTLET'];
  const outputs = [-3.89, 0, 3.89].map((x, i) => {
    const p = group(base, x, 0.861, 3.197);
    p.userData.pick = controls[i + 2];
    box(p, black, 0, 0.059, 0, 3.651, 0.118, 1.549, 0.063);
    box(p, enamel, 0, 0.144, 0, 3.531, 0.091, 1.434, 0.041);
    box(p, plastic, 0, 0.207, 0, 3.41, 0.05, 1.307, 0.023);
    const led = mat(0x163b32, 0.04, 0.24, { emissive: 0x12ffac });
    cyl(p, rubber, -1.095, 0.251, 0, 0.384, 0.081);
    ring(p, chrome, -1.095, 0.31, 0, 0.312, 0.043);
    cyl(p, led, -1.095, 0.326, 0, 0.274, 0.099);
    print(p, 0.428, 0.24, -0.332, 2.06, 0.354, '0' + (i + 1), 0.306, '#506575');
    const tags = labels.map((text) => print(p, 0.428, 0.24, 0.203, 2.176, 0.566, text, 0.404, ink));
    return (v) => {
      led.emissiveIntensity = 1.66 * v;
      tags.forEach((tag, j) => (tag.visible = j === tagIndex(s, i)));
    };
  });
  const camera = benchCamera(host, st, [], pick, (k) =>
    k === 'top'
      ? [[0, 1, 0], [0, 20, 0.008], 0.963]
      : k === 'detail'
        ? [[0, 1.48, -0.84], [0, 20, 3], 1.17]
        : [[0, 1.12, 0], [1.65, 19, 10], 0.915],
  );
  return animatedLighting(camera, [...devices, ...outputs], () => [
    ...controls.map((id) => !s.open.includes(id)),
    ...branches(s),
  ]);
}
