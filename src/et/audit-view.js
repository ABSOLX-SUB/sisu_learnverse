import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
const pi = Math.PI,
  V = (...p) => new T.Vector3(...p);
const points = [
  [3.47, 2.42, -1],
  [-2.05, 5.1, -0.23],
  [-2.45, 3.67, 0.46],
  [0.62, 0.18, 3.45],
];
export function auditView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mat,
    mesh,
    box,
    cyl,
    ring,
    texture,
    film,
    print,
    shadow,
    screw,
    chrome,
    edge,
    trim,
    rubber,
    brass,
    amber,
    scarlet,
    cam,
    controls,
  } = st;
  const steel = mat(0xc7d1d6, 0.68, 0.25),
    teal = mat(0x086968, 0.32, 0.32),
    dark = mat(0x19363e, 0.23, 0.4),
    ivory = mat(0xf4eee2, 0.1, 0.42),
    copper = mat(0xe2611a, 0.08, 0.37),
    black = mat(0x111c24, 0.27, 0.36);
  const tube = (p, m, vs, r, n = 42) =>
    mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(vs.map((a) => V(...a))), n, r, 12), m);
  const ball = (p, m, x, y, z, r) => mesh(p, new T.SphereGeometry(r, 24, 16), m, x, y, z);
  function face(p, x, y, z) {
    const f = group(p, x, y, z);
    f.rotation.x = pi / 2;
    return f;
  }
  function badge(p, x, y, z, w, h, txt, color = '#f7fbf5') {
    const f = face(p, x, y, z);
    print(f, 0, 0, 0, w, h, txt, h * 0.66, color);
  }
  const swatch = (material, tint) => {
    const tex = texture(1024, 384, (c, w, h) => {
      c.fillStyle = tint;
      c.fillRect(0, 0, w, h);
      for (let j = 0; j < 6300; j++) {
        c.fillStyle = j % 2 ? '#1b0d061c' : '#fff2';
        c.fillRect(Math.random() * 1190 - 160, Math.random() * h, Math.random() * 240, 0.72);
      }
    });
    return mat(0xffffff, material, 0.39, { map: tex, bumpMap: tex, bumpScale: 0.008 });
  };
  const brushed = swatch(0.56, '#b9c6ce'),
    oak = swatch(0.02, '#cb9962');
  const floor = texture(1792, 1792, (c, w, h) => {
    c.fillStyle = '#66777d';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 70000; i++) {
      c.fillStyle = i % 2 ? '#2c414d32' : '#e4ffff24';
      c.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i < w; i += 112) {
      c.fillStyle = '#eff8fd32';
      c.fillRect(i, 0, 1.8, h);
      c.fillRect(0, i, w, 1.8);
      c.fillStyle = '#faffff77';
      for (let j = 0; j < h; j += 112) {
        c.fillRect(i - 6, j, 12, 2);
        c.fillRect(i, j - 6, 2, 12);
      }
    }
  });
  floor.wrapS = floor.wrapT = T.RepeatWrapping;
  floor.repeat.set(3, 3);
  film(scene, mat(0xffffff, 0, 0.83, { map: floor }), 0, 0.006, 0, 144, 144);
  const bench = group(scene),
    found = group(scene),
    plan = group(scene);
  shadow(bench, 0, 0.018, -1.5, 18, 12);
  const stripe = texture(1536, 48, (c, w, h) => {
    c.fillStyle = '#edb84c';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#253138';
    c.transform(1, 0, -0.75, 1, 0, 0);
    for (let x = 0; x < w + 96; x += 96) c.fillRect(x, 0, 46, h);
  });
  const tape = mat(0xffffff, 0, 0.78, { map: stripe });
  film(bench, tape, 0, 0.018, 1.44, 11.8, 0.26);
  for (const x of [-1, 1]) box(bench, amber, 4.4 * x, 0.021, 4.51, 3.05, 0.017, 0.052);
  print(bench, 0, 0.025, 4.51, 5, 0.38, '◀    W A L K W A Y    ▶', 0.25, '#ffdc7a');
  for (const x of [-5.26, 5.26])
    for (const z of [-3.86, 0.66]) {
      box(bench, rubber, x, 0.137, z, 0.56, 0.244, 0.56, 0.048);
      box(bench, dark, x, 1.04, z, 0.4, 1.72, 0.43, 0.042);
    }
  box(bench, dark, 0, 1.68, -1.58, 11.4, 0.36, 5.15, 0.074);
  box(bench, oak, 0, 2, -1.58, 11.76, 0.36, 5.57, 0.077);
  for (let i = 0; i < 3; i++) box(bench, oak, 0, 1.91 + i * 0.074, 1.21, 11.62, 0.039, 0.013);
  for (let j = 0; j < 2; j++) {
    const x = 2.5;
    box(bench, teal, x, 1.31 - j * 0.5, -1.27, 4.3, 0.47, 4.18, 0.047);
    box(bench, black, x, 1.32 - j * 0.5, 0.838, 2.82, 0.185, 0.06, 0.035);
    box(bench, brushed, x, 1.365 - j * 0.5, 0.89, 2.9, 0.075, 0.12, 0.024);
  }
  badge(bench, -2.39, 1.69, 1.004, 3.5, 0.242, 'M E T A L    /    S 2');
  const press = group(bench, -2.05, 2.18, -0.23);
  shadow(press, 0, 0.006, -1, 6.1, 5.9);
  box(press, black, 0, 0.11, -1, 3.43, 0.22, 4.1, 0.094);
  box(press, teal, 0, 0.253, -1, 3.38, 0.24, 4.02, 0.104);
  box(press, brushed, 0, 0.383, -0.46, 2.9, 0.075, 2.42, 0.036);
  for (const x of [-1, 1]) {
    box(press, edge, x, 0.42, -0.41, 0.151, 0.025, 1.76, 0.012);
    for (const z of [-2.69, 0.74]) screw(press, x * 1.44, 0.363, z, 0.142);
  }
  cyl(press, dark, 0, 0.53, -2.26, 0.75, 0.33);
  cyl(press, teal, 0, 0.78, -2.26, 0.51, 0.31);
  cyl(press, steel, 0, 2.83, -2.26, 0.352, 4.13);
  box(press, teal, 0, 1.03, -1.21, 0.85, 0.423, 2.68, 0.063);
  cyl(press, dark, 0, 1.11, -2.26, 0.49, 0.53);
  box(press, black, 0, 1.14, 0, 3.17, 0.18, 2.15, 0.071);
  box(press, brushed, 0, 1.266, 0, 3.26, 0.164, 2.22, 0.055);
  for (const x of [-1.24, -0.72, 0.72, 1.24])
    box(press, edge, x, 1.349, 0, 0.105, 0.013, 2.04, 0.006);
  const stock = group(press, 0, 1.359, 0);
  stock.userData.pick = 'stock';
  box(stock, swatch(0.53, '#dea456'), 0, 0.134, 0, 2.48, 0.268, 1.03, 0.023);
  for (const x of [-0.9, 0.9]) {
    cyl(stock, edge, x, 0.272, 0, 0.107, 0.005);
    ring(stock, steel, x, 0.273, 0, 0.108, 0.012);
  }
  for (const turn of [0, pi / 2])
    box(stock, trim, 0, 0.274, 0, 0.037, 0.006, 0.6).rotation.y = turn;
  const rule = texture(1600, 94, (c, w, h) => {
    c.fillStyle = '#cfd7d9';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#162e34';
    c.font = 'bold 38px monospace';
    for (let i = 0; i <= 100; i++) {
      c.fillRect(22 + i * 15, 0, 3, i % 10 ? (i % 5 ? 23 : 36) : 60);
      if (i % 10 === 0) c.fillText(i / 10, 30 + i * 15, 78);
    }
  });
  film(press, mat(0xffffff, 0.27, 0.48, { map: rule }), 0, 1.363, 0.956, 3.08, 0.183);
  badge(press, 0, 1.14, 1.078, 1.72, 0.153, 'S2   /   TABLE   01');
  for (let i = 0; i < 3; i++) ring(press, steel, 0, 0.71 + 0.067 * i, -2.26, 0.514, 0.017);
  const spindle = group(press);
  spindle.userData.pick = 'guard';
  cyl(spindle, chrome, 0, 3.598, 0, 0.43, 0.88);
  cyl(spindle, edge, 0, 3.305, 0, 0.465, 0.234);
  cyl(spindle, steel, 0, 3.105, 0, 0.341, 0.225);
  cyl(spindle, trim, 0, 2.909, 0, 0.357, 0.29);
  for (let i = 0; i < 28; i++) {
    const a = (i * pi) / 14;
    cyl(spindle, chrome, Math.cos(a) * 0.352, 2.909, Math.sin(a) * 0.352, 0.018, 0.242, 6);
  }
  mesh(spindle, new T.CylinderGeometry(0.32, 0.172, 0.293, 40), steel, 0, 2.62, 0);
  cyl(spindle, edge, 0, 2.44, 0, 0.153, 0.132);
  cyl(spindle, chrome, 0, 2.134, 0, 0.076, 0.506);
  for (let i = 0; i < 2; i++)
    tube(
      spindle,
      trim,
      Array.from({ length: 25 }, (_, j) => [
        0.07 * Math.cos(i * pi + 0.265 * j),
        1.91 + j * 0.017,
        0.07 * Math.sin(i * pi + 0.265 * j),
      ]),
      0.023,
      30,
    );
  mesh(spindle, new T.CylinderGeometry(0.089, 0, 0.098, 14), chrome, 0, 1.85, 0);
  // Cast housing, rear motor, belt cover and three stationary feed levers.
  box(press, teal, 0, 4.32, -1.14, 1.83, 1.23, 3.74, 0.27);
  cyl(press, dark, 0, 4.24, -3.16, 0.78, 1.54);
  for (let i = 0; i < 14; i++) {
    const a = (pi * i) / 7;
    cyl(press, teal, Math.cos(a) * 0.774, 4.26, -3.16 + 0.774 * Math.sin(a), 0.069, 1.27, 8);
  }
  box(press, black, 0, 5.02, -1.42, 2.37, 0.2, 4.73, 0.096);
  box(press, teal, 0, 5.31, -1.42, 2.41, 0.54, 4.77, 0.19);
  box(press, dark, 0, 5.584, -1.6, 1.53, 0.021, 2.85, 0.01);
  for (let i = 0; i < 11; i++)
    box(press, edge, 0, 5.6, -2.77 + i * 0.175, 1.29, 0.044, 0.077, 0.021);
  print(press, 0, 5.606, 0.268, 1.76, 0.386, 'SISU  •  DP 06', 0.213);
  for (const x of [-0.92, 0.92]) for (const z of [-3.41, 0.52]) screw(press, x, 5.57, z, 0.085);
  box(press, dark, 0, 4.29, 0.756, 1.49, 0.96, 0.224, 0.075);
  box(press, ivory, 0, 4.29, 0.884, 1.31, 0.805, 0.05, 0.024);
  const panel = face(press, 0, 4.3, 0.923);
  cyl(panel, amber, -0.27, 0.063, 0, 0.31, 0.107);
  cyl(panel, scarlet, -0.27, 0.193, 0, 0.235, 0.18);
  box(panel, edge, 0.335, 0.027, 0, 0.416, 0.06, 0.482, 0.023);
  print(panel, 0.336, 0.07, 0, 0.38, 0.21, 'OFF', 0.129, '#fcf5dd');
  for (const x of [-0.59, 0.59])
    for (const side of [-0.33, 0.33]) screw(panel, x, 0.001, side, 0.039);
  ring(panel, trim, -0.27, 0.132, 0, 0.254, 0.013);
  for (let i = 0; i < 4; i++) ring(spindle, chrome, 0, 3.213 + i * 0.053, 0, 0.466, 0.009);
  const arm = group(press, 0.94, 4.25, -0.83);
  cyl(arm, chrome, 0.14, 0, 0, 0.406, 0.37).rotation.z = pi / 2;
  cyl(arm, dark, 0.38, 0, 0, 0.31, 0.225).rotation.z = pi / 2;
  for (let i = 0; i < 3; i++) {
    const spoke = group(arm, 0.342, 0, 0);
    spoke.rotation.x = 0.46 + (2 * pi * i) / 3;
    cyl(spoke, chrome, 0, 0.916, 0, 0.058, 1.38);
    ball(spoke, black, 0, 1.622, 0, 0.184);
    cyl(spoke, amber, 0, 1.435, 0, 0.085, 0.067);
  }
  cyl(arm, steel, 0.503, 0, 0, 0.161, 0.061, 6).rotation.z = pi / 2;
  cyl(arm, edge, 0.541, 0, 0, 0.075, 0.012, 6).rotation.z = pi / 2;
  const plate = face(press, 0.931, 4.3, -2.1);
  plate.rotation.y = pi / 2;
  box(plate, chrome, 0, 0, 0, 1.03, 0.055, 0.62, 0.027);
  print(plate, 0, 0.038, -0.154, 0.81, 0.158, 'DP 06   /   S2', 0.125, '#153342');
  for (let i = 0; i < 3; i++) box(plate, trim, 0, 0.036, 0.035 + 0.067 * i, 0.84, 0.015, 0.023);

  const outlet = group(bench, 3.28, 2.18, -2.25);
  outlet.userData.pick = 'spill';
  shadow(outlet, 0, 0.009, 0, 4.4, 2);
  box(outlet, rubber, 0, 0.167, 0, 3.13, 0.329, 1.067, 0.137);
  box(outlet, ivory, 0, 0.334, 0, 3.1, 0.215, 1.04, 0.1);
  for (const x of [-0.99, 0, 0.99]) {
    cyl(outlet, steel, x, 0.437, 0, 0.414, 0.025);
    cyl(outlet, ivory, x, 0.453, 0, 0.377, 0.012);
    for (const j of [-1, 1]) box(outlet, black, x + j * 0.174, 0.464, 0.106, 0.107, 0.018, 0.08);
    box(outlet, black, x, 0.464, -0.137, 0.082, 0.018, 0.139);
  }
  tube(
    outlet,
    rubber,
    [
      [1.51, 0.245, 0],
      [1.96, 0.173, -0.04],
      [2.24, 0.09, -0.442],
      [2.23, 0.08, -1.52],
      [2.23, -0.08, -2.295],
      [2.23, -1.16, -2.34],
    ],
    0.063,
  );
  const spill = group(found, 3.32, 2.194, -0.72);
  spill.userData.pick = 'spill';
  const blue = mat(0x54bbd6, 0.22, 0.116, { transparent: true, opacity: 0.83 });
  const rim = mat(0xb0edff, 0.16, 0.13);
  const loop = Array.from({ length: 54 }, (_, i) => {
    const a = (i * 2 * pi) / 54,
      r = 1 + 0.103 * Math.sin(6 * a) + 0.168 * Math.sin(3 * a);
    return [r * Math.cos(a) * 1.426, 0.023, r * Math.sin(a) * 0.937];
  });
  const water = new T.Shape(loop.map(([x, , z]) => new T.Vector2(x, z)));
  mesh(
    spill,
    new T.ExtrudeGeometry(water, {
      depth: 0.018,
      bevelSize: 0.015,
      bevelThickness: 0.01,
      bevelSegments: 2,
    }),
    blue,
    0,
    0.024,
    0,
  ).rotation.x = pi / 2;
  tube(spill, rim, [...loop, loop[0]], 0.013, 88);
  for (let i = 0; i < 17; i++) {
    const a = i * 2.39;
    const drop = ball(
      spill,
      blue,
      1.74 * Math.cos(a),
      0.018,
      1.179 * Math.sin(a),
      0.047 + (0.062 * (i % 4)) / 3,
    );
    drop.scale.set(1, 0.32, 0.82);
  }
  for (const t of [-1, 1])
    tube(
      spill,
      rim,
      [
        [t * 0.47, 0.045, 0.25],
        [t * 0.68, 0.045, 0.171],
        [t * 0.707, 0.045, 0.087],
      ],
      0.022,
      12,
    );
  const lead = group(found);
  lead.userData.pick = 'cable';
  tube(
    lead,
    copper,
    [
      [-4.58, 1.51, -1],
      [-4.53, 0.15, -0.49],
      [-4.41, 0.114, 1.42],
      [-3.53, 0.114, 2.19],
      [-1.66, 0.114, 2.0],
      [-0.36, 0.114, 3.24],
      [1.03, 0.114, 3.5],
      [2.47, 0.114, 2.33],
      [3.47, 0.114, 2.45],
    ],
    0.105,
    92,
  );
  const plug = group(lead, 3.45, 0.226, 2.45);
  plug.rotation.y = -0.36;
  box(plug, black, 0.44, 0, 0, 0.887, 0.443, 0.616, 0.125);
  for (let i = 0; i < 5; i++)
    box(plug, rubber, -0.22 + i * 0.067, 0, 0, 0.048, 0.246 + i * 0.021, 0.29 + i * 0.022, 0.02);
  box(plug, amber, 0.772, 0, 0, 0.123, 0.448, 0.633, 0.046);
  for (const z of [-0.173, 0.173]) box(plug, brass, 1.05, 0, z, 0.398, 0.084, 0.085, 0.016);
  screw(plug, 0.44, 0.22, 0, 0.075);
  // Stowed measuring tools on the rear rack.
  const rack = group(bench, 2.416, 2.186, -3.79);
  box(rack, dark, 0, 0.38, 0, 3.59, 0.748, 0.46, 0.069);
  for (let i = 0; i < 5; i++) {
    const x = i * 0.395 - 1.47;
    cyl(rack, chrome, x, 0.96, 0, 0.056, 0.705);
    cyl(rack, i % 2 ? amber : teal, x, 1.472, 0, 0.153, 0.587);
    cyl(rack, rubber, x, 1.773, 0, 0.146, 0.068);
  }
  box(rack, brushed, 1.08, 1.362, 0, 0.667, 1.412, 0.098, 0.026);
  for (let j = 0; j < 16; j++)
    box(rack, edge, 1.31, 0.824 + 0.075 * j, 0.112 + (j % 5 === 0 ? 0.146 : 0), 0.014, 0.008);
  badge(rack, 0.03, 0.385, 0.234, 2.82, 0.32, 'T O O L S   /   0 6');
  // The proposed controls are a visual comparison, never a run state.
  const follow = group(plan, -2.05, 2.18, -0.23);
  const shield = mat(0xb3e9f5, 0.11, 0.12, {
    transparent: true,
    opacity: 0.39,
    side: T.DoubleSide,
    depthWrite: false,
  });
  const shieldGeo = new T.CylinderGeometry(0.716, 0.716, 1.802, 52, 1, true, -1.53, 3.06);
  mesh(follow, shieldGeo, shield, 0, 2.741, 0).castShadow = false;
  for (const y of [1.854, 3.616]) {
    const loop = Array.from({ length: 25 }, (_, i) => [
      0.72 * Math.sin(((i - 12) * pi) / 24),
      y,
      0.72 * Math.cos(((i - 12) * pi) / 24),
    ]);
    tube(follow, amber, loop, 0.051);
  }
  for (const side of [-1, 1]) {
    cyl(follow, amber, 0.716 * side, 2.76, 0, 0.037, 1.83);
    box(follow, dark, 0.701 * side, 3.716, 0, 0.208, 0.334, 0.227, 0.031);
    box(follow, teal, side * 1.295, 1.698, 0, 0.548, 0.124, 0.35, 0.04);
    cyl(follow, chrome, side * 1.472, 1.578, 0, 0.063, 0.561);
    cyl(follow, steel, side * 1.472, 1.816, 0, 0.116, 0.13, 6);
  }
  box(follow, scarlet, 0, 3.253, 0.737, 1.17, 0.352, 0.043, 0.02);
  badge(follow, 0, 3.253, 0.766, 1.08, 0.231, 'HOLD');
  const barrier = group(plan, 3.32, 2.212, -0.72);
  for (const x of [-1.92, 1.92])
    for (const z of [-1.88, 1.07]) {
      cyl(barrier, black, x, 0.038, z, 0.194, 0.094);
      cyl(barrier, amber, x, 0.474, z, 0.05, 0.89);
    }
  for (const x of [-1.92, 1.92]) box(barrier, amber, x, 0.842, -0.4, 0.055, 0.185, 3);
  box(barrier, amber, 0, 0.839, 1.07, 3.88, 0.223, 0.074);
  badge(barrier, 0, 0.842, 1.116, 2.64, 0.209, 'KEEP CLEAR', '#182a31');
  const coil = group(plan, -4.38, 2.289, -0.64);
  for (let i = 0; i < 4; i++) ring(coil, copper, 0, i * 0.181, 0, 0.53, 0.094);
  box(coil, trim, 0, 0.286, 0.517, 0.241, 0.814, 0.28, 0.053);
  const poses = {
    home: [[0, 3.47, 0], [8, 10.6, 20], 0.828],
    top: [[0, 2, 0], [0, 20, 0.018], 0.855],
    spill: [[3.37, 2.47, -1.24], [4, 17, 12], 2.03],
    guard: [[-2.05, 4.99, -0.23], [5, 8.1, 20], 2.19],
    stock: [[-2.05, 3.73, -0.23], [8, 10, 19], 2.48],
    cable: [[0, 0.34, 2.62], [1, 18, 10], 1.224],
  };
  const driver = benchCamera(host, st, points, pick, (mode) => poses[mode] || poses.home);
  let frame;
  function stop() {
    cancelAnimationFrame(frame);
  }
  controls.addEventListener('start', stop);
  function view(mode) {
    stop();
    if (!poses[mode] || matchMedia('(prefers-reduced-motion: reduce)').matches)
      return driver.view(mode);
    const [at, offset, z] = poses[mode];
    const old = controls.target.clone(),
      aim = V(...at),
      initial = cam.position.clone().sub(old);
    const a = new T.Spherical().setFromVector3(initial),
      b = new T.Spherical().setFromVector3(V(...offset));
    const turn = Math.atan2(Math.sin(b.theta - a.theta), Math.cos(b.theta - a.theta));
    const zoom = cam.zoom,
      begin = performance.now();
    function tween(now) {
      const t = Math.min(1, Math.max(0, (now - begin) / 490)),
        f = t * t * (3 - 2 * t);
      controls.target.lerpVectors(old, aim, f);
      cam.position
        .setFromSphericalCoords(
          a.radius + (b.radius - a.radius) * f,
          a.phi + (b.phi - a.phi) * f,
          a.theta + turn * f,
        )
        .add(controls.target);
      cam.zoom = zoom + (z - zoom) * f;
      cam.updateProjectionMatrix();
      controls.update();
      driver.paint();
      if (t < 1) frame = requestAnimationFrame(tween);
    }
    frame = requestAnimationFrame(tween);
  }
  function update() {
    found.visible = !s.after;
    plan.visible = s.after;
    stock.rotation.y = s.after ? 0 : -0.302;
    scene.updateMatrixWorld();
    driver.paint();
  }
  return {
    view,
    update,
    dispose() {
      stop();
      controls.removeEventListener('start', stop);
      driver.dispose();
    },
  };
}
