import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { reading, height } from './rl-state.js';

// Field scale. V is scene units per metre of height. Staff positions are compressed.
const V = 0.8,
  at = { A: -6, X: 0.4, B: 6 },
  staffZ = -1.2,
  xI = -2.8,
  zI = -0.3, // just in front of the staff line, so the sight line reads as level on screen
  baseY = 0.9;
// Level book scene. One dumpy level sights three staffs standing on ground of
// different heights. The sight line stays at one height for all three readings.
export function levelRoute(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, graphite, brass, print, mat, texture, keep } = st;
  scene.background = new T.Color('#a9d3e6');
  const wood = mat(0xc9a15a, 0, 0.7),
    teal = mat(0x0a7772, 0.3, 0.36),
    white = mat(0xf2f4f1, 0.05, 0.4),
    leaf = mat(0x3c7a3a, 0, 0.95),
    bark = mat(0x6b4a2c, 0, 0.9),
    line = mat(0xffc24a, 0, 0.4, { emissive: 0xff9d1e, emissiveIntensity: 0.9 }),
    glow = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae });
  const turf = texture(512, 512, (c, w, h) => {
    const im = c.createImageData(w, h);
    for (let i = 0; i < im.data.length; i += 4) {
      const n = Math.random() * 34;
      im.data.set([70 + n, 118 + n, 58 + n * 0.6, 255], i);
    }
    c.putImageData(im, 0, 0);
  });
  turf.wrapS = turf.wrapT = T.RepeatWrapping;
  turf.repeat.set(18, 18);
  const land = new T.PlaneGeometry(90, 90, 180, 1);
  land.rotateX(-Math.PI / 2);
  const field = mesh(scene, keep(land), mat(0xffffff, 0, 0.95, { map: turf }));
  field.castShadow = false;
  // Ground profile along the route. Flat beyond A and B, eased between stations.
  let hA = 0,
    hX = 0,
    hB = 0;
  const ease = (u) => u * u * (3 - 2 * u);
  const ground = (x) => {
    const y =
      x <= at.A
        ? hA
        : x >= at.B
          ? hB
          : x < at.X
            ? hA + (hX - hA) * ease((x - at.A) / (at.X - at.A))
            : hX + (hB - hX) * ease((x - at.X) / (at.B - at.X));
    return baseY + y;
  };
  const bands = texture(64, 1024, (c) => {
    c.fillStyle = '#f6f2e1';
    c.fillRect(0, 0, 64, 1024);
    for (let i = 0; i < 40; i++) {
      c.fillStyle = Math.floor(i / 10) % 2 ? '#15191c' : '#c42618';
      if (i % 2 === 0) c.fillRect(0, 1024 - (i + 1) * 25.6, 34, 25.6);
      if (i % 10 === 0) c.fillRect(0, 1024 - i * 25.6 - 3, 64, 6);
    }
  });
  const staffMat = mat(0xffffff, 0, 0.6, { map: bands });
  function staff(name) {
    const g = group(scene, at[name], 0, staffZ);
    g.userData.pick = 'aim' + name;
    box(g, staffMat, 0, 2 * V, 0, 0.26, 4 * V, 0.1);
    box(g, graphite, 0, 0.04, 0, 0.5, 0.08, 0.5, 0.03);
    const mark = box(g, glow, 0, 0, 0.06, 0.5, 0.05, 0.2, 0.02);
    mark.castShadow = false;
    const tag = group(g, 0, 0.1, 1.1);
    tag.rotation.x = 0.5;
    box(tag, graphite, 0, 0, 0, 1.0, 0.1, 0.7, 0.04);
    print(tag, 0, 0.06, 0, 0.9, 0.62, name, 0.46, '#ffdc81');
    return { g, mark };
  }
  const staffs = { A: staff('A'), X: staff('X'), B: staff('B') };
  // Dumpy level. The head stays at the sight height and the legs reach the ground.
  const eye = baseY + reading({ lift: 0 }, 'A') * 0.01 * V;
  const stand = group(scene, xI, 0, zI);
  stand.userData.pick = 'meters';
  const legs = group(stand, 0, 0, 0);
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3 + 0.5,
      leg = cyl(legs, wood, Math.cos(a) * 0.42, -0.5, Math.sin(a) * 0.42, 0.05, 1.1, 10);
    leg.rotation.set(Math.sin(a) * 0.72, 0, -Math.cos(a) * 0.72);
  }
  const head = group(stand, 0, eye, 0);
  cyl(head, graphite, 0, -0.34, 0, 0.3, 0.08, 24);
  for (let i = 0; i < 3; i++) {
    const a = (i * 2 * Math.PI) / 3;
    cyl(head, brass, Math.cos(a) * 0.2, -0.25, Math.sin(a) * 0.2, 0.05, 0.12, 12);
  }
  cyl(head, graphite, 0, -0.17, 0, 0.26, 0.06, 24);
  const scope = group(head, 0, 0, 0);
  cyl(scope, teal, 0, -0.08, 0, 0.14, 0.14, 20);
  const tube = group(scope, 0, 0, 0);
  cyl(tube, white, 0, 0, 0, 0.1, 0.95, 24).rotation.z = Math.PI / 2;
  cyl(tube, graphite, 0.5, 0, 0, 0.13, 0.16, 24).rotation.z = Math.PI / 2;
  cyl(tube, graphite, -0.52, 0, 0, 0.075, 0.14, 20).rotation.z = Math.PI / 2;
  cyl(tube, brass, -0.1, 0, 0.13, 0.06, 0.08, 16).rotation.x = Math.PI / 2;
  cyl(tube, mat(0xcfe9a8, 0, 0.1, { transparent: true, opacity: 0.85 }), 0, 0.15, 0, 0.045, 0.5, 14).rotation.z =
    Math.PI / 2;
  const bubble = mesh(tube, new T.SphereGeometry(0.05, 14, 10), mat(0xffffff, 0, 0.1));
  bubble.scale.set(1.6, 0.7, 0.8);
  bubble.position.y = 0.17;
  // Horizontal line of sight from the telescope to the staff in view.
  const ray = box(scene, line, 0, eye, 0, 1, 0.035, 0.035);
  ray.castShadow = false;
  const trees = [];
  [-8.5, -3.2, 2.4, 7.6].forEach((x, i) => {
    const tree = group(scene, x, 0, -6.6 - (i % 2));
    cyl(tree, bark, 0, 1.2, 0, 0.18, 2.4, 10);
    const top = mesh(tree, new T.SphereGeometry(1.25, 18, 12), leaf);
    top.position.y = 3.0;
    top.scale.y = 1.15;
    trees.push(tree);
  });

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[xI, eye - 0.5, zI], [0, 3.2, 12], 2.8]
      : id === 'top'
        ? [[0, 0, 0], [0, 18, 0.01], 0.8]
        : [[0, 1.7, 0], [0, 8, 25.5], 0.98],
  );
  let drawn;
  function update(s) {
    if (drawn !== s.lift) {
      drawn = s.lift;
      [hA, hX, hB] = ['A', 'X', 'B'].map((n) => height(s, n) * 0.01 * V);
      const p = land.attributes.position;
      for (let i = 0; i < p.count; i++) p.setY(i, ground(p.getX(i)));
      p.needsUpdate = true;
      land.computeVertexNormals();
      for (const n of ['A', 'X', 'B']) staffs[n].g.position.y = ground(at[n]);
      legs.position.y = eye - 0.36;
      legs.scale.y = (eye - 0.36 - ground(xI)) / 0.86;
      trees.forEach((tree) => (tree.position.y = ground(tree.position.x) - 0.05));
    }
    for (const n of ['A', 'X', 'B']) {
      staffs[n].mark.visible = s.aim === n;
      staffs[n].mark.position.y = eye - staffs[n].g.position.y;
    }
    // Turn the telescope towards the staff in view. With none it faces the field.
    const dx = s.aim ? at[s.aim] - xI : 0,
      dz = staffZ - zI,
      turn = Math.atan2(-dz, dx);
    scope.rotation.y = turn;
    tube.rotation.z = s.tilt * 0.03;
    bubble.position.x = s.tilt * 0.035;
    ray.visible = !!s.aim;
    if (s.aim) {
      const far = Math.hypot(dx, dz),
        near = 0.6;
      ray.scale.x = far - near;
      ray.rotation.y = turn;
      ray.position.set(xI + (dx / far) * (far + near) * 0.5, eye, zI + (dz / far) * (far + near) * 0.5);
    }
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
