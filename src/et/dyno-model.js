import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { canRecord } from './dyno-state.js';

export function dynoBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mesh,
    box,
    cyl,
    ring,
    shadow,
    screw,
    mat,
    texture,
    film,
    print,
    keep,
    chrome,
    amber,
    graphite,
    edge,
    scarlet,
    brass,
    rubber,
    paper,
    trim,
  } = st;
  const pi = Math.PI;
  const steel = mat(0x96a6ac, 0.77, 0.32),
    navy = mat(0x294050, 0.36, 0.38),
    teal = mat(0x10716f, 0.43, 0.32),
    copper = mat(0xbf6531, 0.76, 0.3),
    blue = mat(0x2886ba, 0.26, 0.3),
    green = mat(0x08a16b, 0.24, 0.29);
  const axial = (p, m, x, y, z, r, len, n = 64) => {
    const part = cyl(p, m, x, y, z, r, len, n);
    part.rotation.z = pi / 2;
    return part;
  };
  const cable = (p, m, pts, r = 0.071) =>
    mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))),
        36,
        r,
        12,
        false,
      ),
      m,
    );
  const base = group(scene, 0, 0.5, 0);
  shadow(scene, 0, 0.008, 0, 21, 13);
  box(base, rubber, 0, -0.3, 0, 14.38, 0.32, 8.22, 0.147);
  box(base, steel, 0, -0.16, 0, 14.63, 0.23, 8.38, 0.11);
  box(base, navy, 0, -0.069, 0, 14.54, 0.138, 8.27, 0.065);
  for (const x of [-6.96, 6.96]) for (const z of [-3.82, 3.82]) screw(base, x, 0, z, 0.11);
  print(
    base,
    -2.72,
    0.015,
    -3.78,
    7.81,
    0.39,
    'SISU    /    ELECTRICAL MACHINES      •      EM  04',
    0.225,
  );
  const rig = group(base, 0, 1.58, -1.665);
  shadow(base, 0, 0.015, -1.65, 16.8, 4.92);
  for (const z of [-1.055, 1.055]) {
    box(rig, steel, 0, -1.47, z, 12.29, 0.217, 0.44, 0.04);
    box(rig, edge, 0, -1.353, z, 12.21, 0.019, 0.13);
    for (const x of [-4.91, -2.18, 2.31, 5.01]) {
      box(rig, graphite, x, -1.26, z, 0.632, 0.18, 0.617, 0.058);
      cyl(rig, chrome, x, -1.149, z, 0.165, 0.059);
      cyl(rig, steel, x, -1.071, z, 0.12, 0.11, 6);
      box(rig, steel, x, -1.09, z * 0.68, 0.48, 0.62, 0.35, 0.064).rotation.x =
        -Math.sign(z) * 0.42;
    }
  }
  // Brushed DC motor and its two insulated leads.
  const motor = group(rig, -3.56);
  axial(motor, steel, 0, 0, 0, 1.187, 3.33, 84);
  for (const side of [-1, 1]) {
    for (const [x, r, w, m] of [
      [1.49, 1.213, 0.085, chrome],
      [1.685, 1.226, 0.26, teal],
      [1.875, 1.09, 0.13, teal],
      [1.985, 0.845, 0.106, steel],
      [2.086, 0.514, 0.149, chrome],
      [2.18, 0.325, 0.076, edge],
    ]) {
      axial(motor, m, x * side, 0, 0, r, w);
    }
    for (let j = 0; j < 8; j++) {
      const g = group(motor);
      g.rotation.x = (pi * (j + 0.5)) / 4;
      axial(g, chrome, 1.969 * side, 0.961, 0, 0.084, 0.08, 6);
      box(g, edge, side * 1.173, 1.172, 0, 0.388, 0.053, 0.346, 0.024);
      for (let i = -1; i <= 1; i++)
        box(g, copper, side * 1.173, 1.195, i * 0.079, 0.34, 0.02, 0.028);
    }
  }
  const plate = group(motor);
  plate.rotation.x = 0.55;
  box(plate, graphite, 0, 1.168, 0, 1.772, 0.069, 0.778, 0.022);
  print(plate, 0, 1.21, -0.143, 1.686, 0.319, 'PMDC  /  12 V', 0.204);
  print(plate, 0, 1.21, 0.158, 1.541, 0.232, 'SI    •    2400 rpm', 0.144, '#8df0d6');
  for (const sign of [-1, 1]) {
    const m = sign === 1 ? scarlet : rubber;
    axial(motor, brass, -2.133, 0.22, 0.572 * sign, 0.137, 0.29, 6);
    axial(motor, m, -2.32, 0.22, 0.572 * sign, 0.16, 0.207);
    cable(
      motor,
      m,
      [
        [-2.41, 0.22, 0.572 * sign],
        [-2.78, 0.166, 0.634 * sign],
        [-3.01, -0.584, 0.724 * sign],
        [-2.93, -1.274, 1.152],
        [-2.46 + 0.26 * sign, -1.261, 2.45],
      ],
      0.092,
    );
  }
  // Dynamometer with recessed annular cooling fins and a reaction arm.
  const brake = group(rig, 3.66);
  axial(brake, graphite, 0, 0, 0, 1.055, 3.717);
  for (let j = 0; j < 13; j++) axial(brake, teal, -1.36 + j * 0.224, 0, 0, 1.239, 0.107);
  for (const side of [-1, 1]) {
    axial(brake, steel, side * 1.594, 0, 0, 1.229, 0.178);
    axial(brake, teal, side * 1.755, 0, 0, 1.175, 0.163);
    axial(brake, graphite, side * 1.935, 0, 0, 0.798, 0.24);
    axial(brake, chrome, side * 2.11, 0, 0, 0.399, 0.142);
    for (let j = 0; j < 6; j++) {
      const g = group(brake);
      g.rotation.x = (pi * j) / 3;
      axial(g, chrome, side * 1.877, 0.981, 0, 0.108, 0.123, 6);
    }
  }
  box(brake, teal, -0.02, 1.222, 0, 2.132, 0.29, 1.037, 0.085);
  box(brake, graphite, -0.02, 1.383, 0, 1.8, 0.042, 0.635, 0.018);
  print(brake, -0.02, 1.412, 0, 1.644, 0.52, 'LOAD BRAKE', 0.215, '#fbc870');
  box(brake, steel, 2.09, -0.62, 0, 0.224, 1.394, 0.455, 0.041);
  box(brake, edge, 2.09, -1.389, 0, 0.729, 0.308, 0.883, 0.06);
  cable(
    brake,
    rubber,
    [
      [2.09, -1.34, 0.34],
      [2.608, -1.35, 0.78],
      [2.779, -1.32, 1.57],
      [2.452, -1.31, 2.304],
    ],
    0.082,
  );
  const rotor = group(rig);
  axial(rotor, chrome, 0, 0, 0, 0.197, 3.33);
  for (const x of [-1.03, 0.987]) {
    axial(rotor, graphite, x, 0, 0, 0.39, 0.5);
    for (const dx of [-0.2, 0.2]) axial(rotor, steel, x + dx, 0, 0, 0.42, 0.086);
  }
  axial(rotor, steel, -0.056, 0, 0, 0.96, 0.9, 80);
  axial(rotor, edge, -0.056, 0, 0, 0.98, 0.782, 80);
  for (let i = 0; i < 16; i++) {
    const f = group(rotor);
    f.rotation.x = (i * pi) / 8;
    box(
      f,
      i === 0 ? amber : paper,
      0,
      0.983,
      0,
      i === 0 ? 0.752 : 0.42,
      0.021,
      i === 0 ? 0.213 : 0.047,
    );
  }
  // Optical pickup and polycarbonate guard.
  box(rig, steel, 0, -0.34, -1.403, 0.393, 2.443, 0.302, 0.046);
  box(rig, graphite, 0, 0.31, -1.288, 0.54, 0.52, 0.48, 0.077);
  const led = mat(0xef3818, 0.05, 0.31);
  cyl(rig, led, 0, 0.6, -1.284, 0.095, 0.106);
  const guard = mat(0x9adbe5, 0.04, 0.18, {
    transparent: true,
    opacity: 0.15,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const cover = mesh(
    rig,
    new T.CylinderGeometry(1.34, 1.34, 2.85, 60, 1, true, -pi / 2, pi),
    guard,
    0,
    0,
    0,
  );
  cover.rotation.z = pi / 2;
  cover.rotation.y = pi / 2;
  cover.rotation.order = 'ZXY';
  cover.castShadow = false;
  for (const side of [-1, 1]) {
    const arc = mesh(rig, new T.TorusGeometry(1.346, 0.058, 10, 56, pi), amber, side * 1.388, 0, 0);
    arc.rotation.y = pi / 2;
    box(rig, guard, 0, -0.711, side * 1.339, 2.827, 1.423, 0.032).castShadow = false;
    box(rig, amber, 0, -1.344, side * 1.339, 2.907, 0.121, 0.1);
    for (const x of [-1.389, 1.389])
      box(rig, amber, x, -0.691, side * 1.345, 0.105, 1.395, 0.107, 0.018);
  }
  // Sloped operator panel with tactile dials and an emissive three-channel display.
  const desk = group(base, 0, 0.472, 2.011);
  shadow(base, 0, 0.025, 2.016, 17.4, 4.28);
  box(desk, rubber, 0, -0.213, 0, 13.592, 0.484, 3.471, 0.155);
  const face = group(desk);
  face.rotation.x = 0.121;
  box(face, steel, 0, 0, 0, 13.583, 0.461, 3.474, 0.127);
  box(face, graphite, 0, 0.244, 0, 13.414, 0.102, 3.29, 0.045);
  for (const x of [-6.46, 6.46]) for (const z of [-1.384, 1.384]) screw(face, x, 0.302, z);
  function dial(x, name, label) {
    const p = group(face, x, 0.301, 0);
    p.userData.pick = name;
    print(p, 0, 0.018, 1.262, 2.517, 0.358, label, 0.232);
    cyl(p, edge, 0, 0.047, 0, 0.91, 0.089);
    for (let i = -8; i <= 8; i++) {
      const g = group(p);
      g.rotation.y = i * 0.236;
      box(
        g,
        i % 4 === 0 ? amber : paper,
        0,
        0.022,
        -1.056,
        0.041,
        0.023,
        i % 4 === 0 ? 0.224 : 0.105,
      );
    }
    print(p, -1.02, 0.022, 0.704, 0.45, 0.39, '−', 0.319);
    print(p, 1.02, 0.022, 0.704, 0.45, 0.39, '+', 0.319);
    const handle = group(p);
    cyl(handle, chrome, 0, 0.18, 0, 0.778, 0.188);
    cyl(handle, rubber, 0, 0.417, 0, 0.681, 0.35);
    for (let i = 0; i < 32; i++) {
      const f = group(handle);
      f.rotation.y = (i * pi) / 16;
      box(f, trim, 0, 0.407, -0.684, 0.078, 0.309, 0.058);
    }
    cyl(handle, steel, 0, 0.633, 0, 0.634, 0.095);
    cyl(handle, trim, 0, 0.693, 0, 0.536, 0.035);
    box(handle, amber, 0, 0.718, -0.41, 0.083, 0.014, 0.401);
    return handle;
  }
  const supply = dial(-5.029, 'volts', 'SUPPLY   /   V'),
    load = dial(5.063, 'brake', 'BRAKE');
  box(face, edge, -0.934, 0.349, 0, 5.07, 0.14, 2.415, 0.065);
  const display = texture(870, 390, () => {});
  film(
    face,
    keep(new T.MeshBasicMaterial({ map: display })),
    -0.934,
    0.427,
    0,
    4.82,
    2.16,
  ).receiveShadow = false;
  const keys = ['run', 'stop', 'record'].map((id, i) => {
    const p = group(face, 2.645, 0.301, (i - 1) * 0.927);
    p.userData.pick = id;
    box(p, rubber, 0, 0.075, 0, 1.646, 0.127, 0.793, 0.062);
    const key = group(p);
    box(key, [green, scarlet, blue][i], 0, 0.187, 0, 1.489, 0.204, 0.647, 0.081);
    print(key, 0, 0.296, 0, 1.344, 0.493, ['▶ RUN', '■ STOP', '● LOG'][i], 0.211);
    return key;
  });
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 18, 0.01], 0.957]
      : id === 'sensor'
        ? [[0, 2, -1.56], [3.5, 8, 15], 2.15]
        : [[0, 1.218, 0.01], [4.38, 14, 15], 0.868];
  const camera = benchCamera(host, st, [], act, pose);
  function update(s) {
    supply.rotation.y = (10 - s.volts) * 0.944;
    load.rotation.y = (3 - s.brake) * 0.944;
    keys[0].position.y = s.power !== 'off' ? -0.082 : 0;
    keys[2].position.y = canRecord(s) ? 0 : -0.075;
    led.emissive.setHex(s.power === 'off' ? 0 : 0xff3011);
    camera.paint();
  }
  function read(s, rpm, amps) {
    const c = display.image.getContext('2d');
    c.fillStyle = '#06161a';
    c.fillRect(0, 0, 870, 390);
    c.fillStyle = '#82afad';
    c.font = 'bold 43px monospace';
    c.fillText(
      'PMDC   /   ' + (s.power === 'off' ? 'STOP' : s.power === 'steady' ? 'STEADY' : 'RAMP'),
      32,
      57,
    );
    c.fillText('L' + s.brake, 771, 57);
    c.fillStyle = '#315159';
    c.fillRect(32, 84, 806, 4);
    c.fillRect(32, 217, 806, 4);
    c.fillStyle = '#ffd372';
    c.font = 'bold 82px monospace';
    c.fillText(s.volts.toFixed(1) + ' V', 32, 181);
    c.fillStyle = '#66e1ef';
    c.fillText(amps.toFixed(3) + ' A', 464, 181);
    c.fillStyle = '#62f0ba';
    c.font = 'bold 131px monospace';
    c.fillText(String(Math.round(rpm)).padStart(4, '0'), 41, 350);
    c.font = 'bold 62px monospace';
    c.fillText('RPM', 631, 350);
    display.needsUpdate = true;
    camera.paint();
  }
  return {
    ...camera,
    update,
    read,
    turn(angle) {
      rotor.rotation.x = angle;
      camera.paint();
    },
  };
}
