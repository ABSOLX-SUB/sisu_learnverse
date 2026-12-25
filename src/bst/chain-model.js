import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { chain, diagonal, target, tape, done } from './chain-state.js';

// Field scale in scene units per metre. AC runs along x and offsets go away from the camera.
const U = 0.8,
  x0 = (-diagonal * U) / 2,
  X = (along) => x0 + along * U,
  y0 = 0.06;
// Chain survey scene. Ranging rods mark the five corners, a chain lies along the
// baseline AC and a tape runs from a corner rod to a peg that slides along the chain.
export function chainField(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, chrome, graphite, brass, print, mat, texture, keep } = st;
  scene.background = new T.Color('#a9d3e6');
  const white = mat(0xf2f4f1, 0.05, 0.4),
    leaf = mat(0x3c7a3a, 0, 0.95),
    bark = mat(0x6b4a2c, 0, 0.9),
    orange = mat(0xff8a3d, 0, 0.5),
    string = mat(0xf4f1d8, 0, 0.6),
    yellow = mat(0xffe37a, 0, 0.45, { emissive: 0x5a4a00 }),
    green = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }),
    soil = mat(0x7a5a3c, 0, 0.95),
    lit = mat(0xa9824f, 0, 0.9, { emissive: 0x3a2a10 });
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
  const land = new T.PlaneGeometry(90, 90);
  land.rotateX(-Math.PI / 2);
  const field = mesh(scene, keep(land), mat(0xffffff, 0, 0.95, { map: turf }));
  field.position.y = 0.03;
  field.castShadow = false;

  const half = (diagonal / 2) * U,
    A = [x0, 0],
    C = [-x0, 0],
    B = [0, half];
  // Flat patch of tilled soil between corner points given as [x, z].
  function patch(points) {
    const shape = new T.Shape(points.map(([x, z]) => new T.Vector2(x, -z)));
    const geo = new T.ShapeGeometry(shape);
    geo.rotateX(-Math.PI / 2);
    return geo;
  }
  const lower = mesh(scene, keep(patch([A, B, C])), soil);
  const upper = mesh(scene, patch([A, C, C, A]), soil);
  lower.position.y = upper.position.y = y0;
  lower.castShadow = upper.castShadow = false;
  // A thin bar stretched between two ground points.
  function span(bar, [ax, az], [bx, bz]) {
    const dx = bx - ax,
      dz = bz - az;
    bar.position.set((ax + bx) / 2, bar.position.y, (az + bz) / 2);
    bar.scale.x = Math.max(0.001, Math.hypot(dx, dz));
    bar.rotation.y = -Math.atan2(dz, dx);
  }
  const bar = (material, y, thick) => {
    const b = box(scene, material, 0, y, 0, 1, thick, thick);
    b.castShadow = false;
    return b;
  };
  // Ranging rod with red and white bands and a lettered tag.
  const bands = texture(32, 256, (c) => {
    for (let i = 0; i < 8; i++) {
      c.fillStyle = i % 2 ? '#f4f1e6' : '#c42618';
      c.fillRect(0, i * 32, 32, 32);
    }
  });
  const pole = mat(0xffffff, 0, 0.6, { map: bands });
  function rod(name, tagX, tagZ) {
    const g = group(scene, 0, 0, 0);
    cyl(g, pole, 0, 0.95, 0, 0.055, 1.8, 14);
    cyl(g, graphite, 0, 0.06, 0, 0.14, 0.08, 14);
    const tag = group(g, tagX, 0.1, tagZ);
    tag.rotation.x = 0.5;
    box(tag, graphite, 0, 0, 0, 0.8, 0.08, 0.56, 0.03);
    print(tag, 0, 0.05, 0, 0.72, 0.5, name, 0.38, '#ffdc81');
    return g;
  }
  const rods = { A: rod('A', -0.5, 0.75), B: rod('B', 0, 0.8), C: rod('C', 0.5, 0.75), D: rod('D', 0.95, -0.35), E: rod('E', -0.95, -0.35) };
  rods.A.position.set(A[0], 0, A[1]);
  rods.B.position.set(B[0], 0, B[1]);
  rods.C.position.set(C[0], 0, C[1]);
  const sides = [0, 1, 2, 3, 4].map(() => bar(string, 0.14, 0.04));
  span(sides[0], A, B);
  span(sides[1], B, C);
  // Chain along AC with a tally at every metre.
  const links = group(scene, 0, 0, 0);
  const steel = box(links, chrome, 0, 0.12, 0, diagonal * U, 0.05, 0.07);
  steel.castShadow = false;
  for (let i = 0; i <= 14; i++) {
    box(links, i % 5 ? chrome : brass, X(i), 0.13, 0, 0.05, 0.07, i % 5 ? 0.2 : 0.34).castShadow = false;
    if (i % 2 === 0) print(links, X(i), 0.075, 0.42, 0.5, 0.34, String(i), 0.24, '#fff3c4');
  }
  const guide = bar(string, 0.1, 0.03);
  span(guide, A, C);
  // Peg, tape and the right-angle mark.
  const peg = group(scene, 0, 0, 0);
  peg.userData.pick = 'inc';
  cyl(peg, orange, 0, 0.3, 0.16, 0.07, 0.6, 12);
  const cone = mesh(peg, new T.ConeGeometry(0.16, 0.3, 14), orange);
  cone.position.set(0, 0.75, 0.16);
  cone.rotation.x = Math.PI;
  const line = bar(yellow, 0.17, 0.06);
  const corner = group(scene, 0, 0.16, 0);
  box(corner, green, 0.18, 0, -0.36, 0.36, 0.04, 0.05).castShadow = false;
  box(corner, green, 0.36, 0, -0.18, 0.05, 0.04, 0.36).castShadow = false;
  const feet = ['E', 'D'].map(() => bar(green, 0.15, 0.05));
  [-9, -4.5, 1.5, 7.5].forEach((x, i) => {
    const tree = group(scene, x, 0, -8.6 - (i % 2));
    cyl(tree, bark, 0, 1.2, 0, 0.18, 2.4, 10);
    const top = mesh(tree, new T.SphereGeometry(1.25, 18, 12), leaf);
    top.position.y = 3.0;
    top.scale.y = 1.15;
  });

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'top'
      ? [[0, 0, 1.0], [0, 24, 0.01], 0.74]
      : [[0, 0.4, 0.9], [0, 12, 19], 0.9],
  );
  let drawn;
  function update(s) {
    if (drawn !== s.offset) {
      drawn = s.offset;
      const z = -s.offset * U,
        E = [X(chain.e), z],
        D = [X(chain.d), z];
      rods.E.position.set(E[0], 0, z);
      rods.D.position.set(D[0], 0, z);
      span(sides[2], C, D);
      span(sides[3], D, E);
      span(sides[4], E, A);
      upper.geometry.dispose();
      upper.geometry = patch([A, C, D, E]);
    }
    const glow = (stage) => s.stage === stage || s.stage === 'total' || done(s);
    lower.material = glow('tri') ? lit : soil;
    upper.material = glow('top') ? lit : soil;
    links.visible = s.laid;
    guide.visible = !s.laid;
    const to = target(s.stage),
      z = -s.offset * U;
    peg.visible = line.visible = !!to;
    corner.visible = false;
    if (to) {
      const px = X(s.guess),
        r = tape(s, to);
      peg.position.x = px;
      span(line, [X(chain[to.toLowerCase()]), z], [px, 0]);
      line.material = r.angle === 90 ? green : yellow;
      corner.visible = r.angle === 90;
      corner.position.x = px;
    }
    feet.forEach((f, i) => {
      const n = i ? 'D' : 'E',
        at = s.stage === 'free' ? chain[n.toLowerCase()] : s.log[n]?.at;
      f.visible = at !== undefined && n !== to;
      if (f.visible) span(f, [X(at), 0], [X(at), z]);
    });
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
