import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { pendantFactory, wallPlate, animatedLighting } from './lighting-fixtures.js';
import { reading } from './stairs-state.js';

function stairwell(st) {
  const { scene, group, mat, mesh, box, cyl, black, trim, brass, texture, film, shadow, keep } = st;
  const oakMap = texture(512, 128, (c) => {
    c.fillStyle = '#c18955';
    c.fillRect(0, 0, 512, 128);
    for (let i = 0; i < 280; i++) {
      const y = Math.random() * 128;
      c.strokeStyle = i % 2 ? '#39190316' : '#fff0de1b';
      c.beginPath();
      c.moveTo(0, y);
      c.bezierCurveTo(140, y + 4, 330, y - 3, 512, y);
      c.stroke();
    }
  });
  const oak = mat(0xffffff, 0.01, 0.54, { map: oakMap }),
    walnut = mat(0x865437, 0.02, 0.51, { map: oakMap });
  const plaster = mat(0xe7d8be),
    teal = mat(0x285657, 0.02, 0.7),
    ivory = mat(0xf5ead3);
  const wall = group(scene, 0, 0, -2.12);
  box(wall, plaster, 0, 4.34, -0.13, 13.04, 7.48, 0.26, 0.025);
  box(wall, walnut, 0, 8.11, -0.1, 13.22, 0.14, 0.41, 0.024);
  for (const x of [-6.48, 6.48]) box(wall, oak, x, 4.37, 0.04, 0.15, 7.49, 0.36, 0.025);
  const rise = 0.38,
    run = 0.69,
    n = 10,
    angle = Math.atan(rise / run);
  const floor = 0.7,
    upper = floor + n * rise;
  function slope(m, y, z, h, d, extra = 0) {
    box(scene, m, 0, y, z, Math.hypot(rise * n, run * n) + extra, h, d, 0.016).rotation.z = angle;
  }
  // Painted risers, timber nosings and a cut stringer.
  for (let i = 0; i < n; i++) {
    const x = (i - 4.5) * run,
      y = floor + rise * (i + 1);
    box(scene, teal, x, (y - 0.11 + 0.6) / 2, -0.58, run, y - 0.11 - 0.6, 2.98);
    box(scene, ivory, x - 0.35, y - 0.24, -0.57, 0.054, 0.31, 3.04, 0.012);
    box(scene, oak, x - 0.045, y - 0.054, -0.56, 0.78, 0.108, 3.18, 0.019);
    box(scene, brass, x - 0.37, y + 0.001, -0.55, 0.028, 0.006, 3.06);
  }
  slope(walnut, 2.43, 0.961, 0.34, 0.122, 0.18);
  slope(oak, 2.54, 1.032, 0.056, 0.027, 0.16);
  slope(teal, 2.806, -2.028, 0.41, 0.11, 0.07);
  for (const [x, y] of [
    [-4.98, floor],
    [4.98, upper],
  ]) {
    for (let i = 0; i < 6; i++)
      box(scene, oak, x, y - 0.054, -1.85 + i * 0.523, 3.06, 0.108, 0.517, 0.008);
    box(scene, teal, x, y + 0.103, -2.024, 3.06, 0.206, 0.084, 0.015);
  }
  // The display cabinet supports the upper landing.
  box(scene, walnut, 4.97, 2.52, -0.64, 3.04, 3.76, 2.93, 0.02);
  box(scene, teal, 4.97, 2.48, 0.845, 2.87, 3.53, 0.05);
  for (let i = 0; i < 2; i++) {
    const x = 4.26 + i * 1.43;
    box(scene, oak, x, 1.41, 0.924, 1.403, 1.35, 0.1, 0.036);
    box(scene, walnut, x, 1.41, 0.982, 1.208, 1.15, 0.036, 0.02);
    cyl(scene, brass, 4.84 + i * 0.264, 1.62, 1.047, 0.062, 0.11).rotation.x = Math.PI / 2;
  }
  const covers = [0x1d4b5a, 0x9f4431, 0xd69c4a, 0xe1d6b3, 0x324453, 0x5c806e].map((c) => mat(c));
  for (let j = 0; j < 2; j++) {
    const base = 2.14 + j * 1.08;
    box(scene, oak, 4.98, base, 0.97, 2.92, 0.081, 0.46, 0.015);
    for (let i = 0; i < 13; i++) {
      const x = 3.76 + i * 0.202,
        h = 0.55 + 0.082 * ((i * 7 + j * 2) % 5);
      box(scene, covers[(i + j) % 6], x, base + 0.047 + h / 2, 0.991, 0.192, h, 0.259, 0.011);
      box(scene, ivory, x, base + 0.165, 1.124, 0.145, 0.032, 0.007);
    }
  }
  for (const z of [-1.957, 0.82]) {
    for (let i = 0; i <= n; i++) {
      const x = run * (i - 5) + 0.027,
        y = floor + i * rise;
      cyl(scene, black, x, y + 0.84, z, 0.035, 1.63, 16);
      cyl(scene, brass, x, y + 1.49, z, 0.05, 0.123, 20);
    }
    slope(black, 4.2, z, 0.082, 0.105, 0.41);
    slope(oak, 4.284, z, 0.105, 0.181, 0.52);
  }
  // Recessed window with night skyline.
  const sky = texture(620, 510, (c) => {
    const g = c.createLinearGradient(0, 0, 0, 510);
    g.addColorStop(0, '#111e3c');
    g.addColorStop(0.56, '#527b9e');
    g.addColorStop(1, '#f6a795');
    c.fillStyle = g;
    c.fillRect(0, 0, 620, 510);
    c.fillStyle = '#fff2c7';
    c.beginPath();
    c.arc(444, 138, 42, 0, 2 * Math.PI);
    c.fill();
    for (let i = 0; i < 100; i++) c.fillRect(Math.random() * 620, Math.random() * 300, 2, 2);
    for (let layer = 0; layer < 2; layer++)
      for (let x = 0; x < 620; x += 59) {
        const y = 233 + layer * 94 + Math.random() * 120;
        c.fillStyle = layer ? '#14283a' : '#32445d';
        c.fillRect(x, y, 58, 510 - y);
        for (let a = x + 7; a < x + 57; a += 14)
          for (let b = y + 11; b < 510; b += 19) {
            c.fillStyle = Math.random() > 0.5 ? '#ffda8d' : '#567095';
            c.fillRect(a, b, 6, 9);
          }
      }
  });
  const window = group(wall, -4.13, 5.95, 0.102);
  box(window, walnut, 0, 0, 0, 3.96, 3.24, 0.16, 0.026);
  const glass = group(window, 0, 0, 0.089);
  glass.rotation.x = Math.PI / 2;
  film(glass, keep(new T.MeshBasicMaterial({ map: sky })), 0, 0, 0, 3.74, 3.02);
  for (const x of [-0.62, 0.62]) box(window, ivory, x, 0, 0.137, 0.065, 3.05, 0.078);
  box(window, ivory, 0, 0.398, 0.137, 3.82, 0.062, 0.078);
  box(window, oak, 0, -1.635, 0.101, 4.23, 0.128, 0.52, 0.015);
  for (let i = 0; i < 4; i++)
    box(window, ivory, 0, 1.526 - 0.116 * i, 0.185, 3.98, 0.082, 0.159, 0.012).rotation.x = 0.23;
  const pot = group(scene, -5.86, floor, 0.26);
  shadow(pot, 0, 0.004, 0, 1.65, 1.43);
  mesh(pot, new T.CylinderGeometry(0.403, 0.303, 0.63, 28), mat(0xb96841), 0, 0.32, 0);
  cyl(pot, trim, 0, 0.64, 0, 0.364, 0.024);
  const foliage = [mat(0x356352), mat(0x66874b), mat(0x1a4b39)];
  for (let i = 0; i < 14; i++) {
    const leaf = group(pot, 0, 0.65, 0);
    leaf.rotation.y = i * 2.4;
    const h = 1.38 - (i % 4) * 0.17;
    const blade = mesh(leaf, new T.SphereGeometry(1, 14, 10), foliage[i % 3], 0.27, h / 2, 0);
    blade.scale.set(0.143, h * 0.59, 0.057);
    blade.rotation.z = -0.27 - (i % 4) * 0.16;
  }
}
export function stairsView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    mat,
    print,
    screw,
    cyl,
    edge,
    graphite,
    rubber,
    chrome,
    brass,
    shadow,
    sun,
    controls,
  } = st;
  controls.minAzimuthAngle = -0.65;
  controls.maxAzimuthAngle = 0.65;
  sun.intensity = 0.72;
  scene.environmentIntensity = 0.19;
  for (const light of scene.children)
    if (light.isDirectionalLight && light !== sun) light.intensity = 0.34;
  shadow(scene, 0, 0.005, 0.47, 20, 11);
  box(scene, rubber, 0, 0.264, 0.47, 13.55, 0.484, 6.26, 0.109);
  box(scene, chrome, 0, 0.488, 0.47, 13.49, 0.074, 6.21, 0.021);
  box(scene, graphite, 0, 0.555, 0.47, 13.44, 0.114, 6.18, 0.033);
  stairwell(st);
  const lamp = pendantFactory(st)(scene, 0, 7.88, 0.714);
  const shell = mat(0xf9f8ed, 0.04, 0.35);
  const plates = ['A', 'B'].map((id, i) => {
    const p = group(scene, i ? 4.94 : -4.94, i ? 6.29 : 2.49, -2.097);
    p.rotation.x = Math.PI / 2;
    p.scale.setScalar(0.904);
    p.userData.pick = id;
    return wallPlate(st, p, id, shell);
  });
  // The front strip mirrors the two route selectors, with an illuminated complete path.
  const tray = group(scene, 0, 0.616, 2.32);
  box(tray, edge, 0, 0.013, 0, 12.97, 0.026, 2.043, 0.026);
  for (const x of [-6.18, 6.18]) for (const z of [-0.715, 0.715]) screw(tray, x, 0.034, z, 0.073);
  const rails = [0, 1].map((i) => {
    const z = i ? 0.486 : -0.486;
    const m = mat(0x506567, 0.08, 0.36, { emissive: 0xffab2a });
    box(tray, m, 0, 0.054, z, 6.17, 0.049, 0.109, 0.022);
    print(tray, 0, 0.066, z * 1.61, 0.65, 0.39, String(i), 0.355);
    for (const x of [-3.12, 3.12]) cyl(tray, brass, x, 0.081, z, 0.112, 0.095);
    return (v) => (m.emissiveIntensity = v * 1.7);
  });
  const levers = ['A', 'B'].map((id, i) => {
    const side = i ? 1 : -1;
    const p = group(tray, side * 4.41, 0.121, 0);
    p.userData.pick = id;
    box(p, brass, -side * 0.685, 0, 0, 1.458, 0.098, 0.133, 0.026);
    cyl(p, chrome, 0, 0, 0, 0.148, 0.156);
    const key = group(tray, side * 5.4, 0.06, 0);
    key.userData.pick = id;
    box(key, graphite, 0, 0, 0, 0.88, 0.092, 1.42, 0.045);
    print(key, 0, 0.054, 0, 0.78, 1.19, id, 0.725);
    return (v) => (p.rotation.y = (v * 2 - 1) * side * Math.atan(0.486 / 1.29));
  });
  const camera = benchCamera(host, st, [], pick, (k) =>
    k === 'panel'
      ? [[0, 1.7, 0.63], [0, 20, 0.01], 1.024]
      : k === 'front'
        ? [[0, 4, 0.5], [0, 7.2, 20], 0.925]
        : [[0, 3.92, 0.55], [2.4, 11, 20], 0.93],
  );
  return animatedLighting(camera, [lamp, ...plates, ...levers, ...rails], () => {
    const { a, b, on } = reading(s);
    return [on, a, b, a, b, on && !a, on && a];
  });
}
