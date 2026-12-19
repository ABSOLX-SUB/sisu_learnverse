import { posterOrigin } from './doorway.js';
import { notices } from './notices.js';
import { walkway } from './walkway.js';
import * as T from 'three';
import { box, group, mesh, ball, cyl, rod, material, texture, consolidate, pi } from './studio.js';

const cream = 0xf2dfc9,
  teal = 0x455047,
  trim = 0x825638;
function finish(base, strength, scale = 0) {
  const map = texture(512, 256, (c, w, h) => {
    c.fillStyle = base;
    c.fillRect(0, 0, w, h);
    const pixels = c.getImageData(0, 0, w, h);
    for (let i = 0; i < pixels.data.length; i += 4) {
      const v = (Math.random() - 0.5) * strength;
      for (let j = 0; j < 3; j++) pixels.data[i + j] += v;
    }
    c.putImageData(pixels, 0, 0);
    if (scale) {
      for (let i = 0; i < 550; i++) {
        c.fillStyle = i % 2 ? '#62270510' : '#ffe7ac17';
        c.fillRect(
          Math.random() * w - w / 3,
          Math.random() * h,
          Math.random() * w,
          1 + scale * Math.random(),
        );
      }
    }
  });
  return material(0xffffff, { map, roughness: 0.9 });
}

function garden(p, side) {
  // Courtyard beyond the covered walkway.
  for (let j = 0; j < 4; j++) {
    const x = side * (3.1 + j * 2.5),
      z = -4.3 - (j % 2) * 2;
    cyl(p, 0x85543a, x, -1.12, z, 0.115, 5.45, 0.25);
    for (const dir of [-1, 1]) {
      rod(p, 0x85543a, [x, 0.38, z], [x + 0.66 * dir, 1.25, z - 0.23], 0.102, 0.056);
      rod(
        p,
        0x85543a,
        [x + 0.66 * dir, 1.25, z - 0.23],
        [x + 1.11 * dir, 1.72, z - 0.16],
        0.056,
        0.019,
      );
    }
    for (let i = 0; i < 25; i++) {
      const a = i * 2.4,
        r = Math.sqrt(i) * 0.42;
      const m = [0x475337, 0x737f55, 0xa2a277, 0x67724e][i % 4];
      const o = mesh(
        p,
        new T.DodecahedronGeometry(0.48 + 0.3 * Math.random(), 1),
        m,
        x + r * Math.sin(a),
        1.8 - r * 0.35 + Math.random() * 1.35,
        z + r * Math.cos(a),
      );
      o.rotation.y = a;
    }
  }
  for (let j = 0; j < 10; j++) {
    ball(
      p,
      j % 2 ? 0x79855d : 0x59674a,
      side * (2 + j * 0.8),
      -2.64,
      -3.2,
      1.1,
      0.6 + Math.random(),
      0.87,
      9,
    );
  }
  for (let j = 0; j < 3; j++) {
    const x = side * (3.08 + j * 3.55);
    box(p, cream, x, -0.28, -1.03, 0.34, 6.3, 0.46, 0.018);
    for (const [y, w, h] of [
      [2.29, 0.57, 0.13],
      [2.15, 0.45, 0.15],
      [-1.38, 0.42, 0.09],
      [-2.49, 0.4, 2.13],
    ])
      box(p, y < 0 ? teal : cream, x, y, -1.03, w, h, w + 0.08, 0.016);
    box(p, teal, x + side * 1.77, -2.7, -1.06, 3.5, 1.58, 0.24);
    box(p, cream, x + side * 1.77, -1.89, -1.06, 3.52, 0.12, 0.36, 0.017);
    box(p, cream, x + side * 1.77, 2.94, -1.1, 3.6, 1.43, 0.48);
    box(p, trim, x + side * 1.77, 2.23, -1.12, 3.62, 0.15, 0.49);
    for (let i = 0; i < 7; i++)
      box(p, cream, x + side * (0.36 + i * 0.47), -1.72, -1.06, 0.09, 0.4, 0.11);
    for (const s of [-1, 1]) {
      const a = x + s * 0.17;
      rod(p, trim, [a, 1.66, -0.9], [a + s * 0.61, 2.18, -0.9], 0.067);
    }
  }
  const pot = group(p, side * 4.61, -2.32, -0.29);
  pot.scale.setScalar(0.7);
  cyl(pot, 0xb45b34, 0, 0.51, 0, 0.52, 1, 0.34);
  cyl(pot, 0xe4884e, 0, 0.99, 0, 0.565, 0.15);
  cyl(pot, 0x452d22, 0, 1.08, 0, 0.49, 0.02);
  for (let i = 0; i < 30; i++) {
    const a = i * 2.4,
      r = 0.45 + Math.random() * 0.5,
      h = 2.71 - r * 1.18 + Math.random() * 0.47;
    const x = Math.cos(a) * r,
      z = Math.sin(a) * r;
    rod(pot, 0x578445, [0, 1, 0], [x, h, z], 0.013);
    const blade = ball(pot, [0x334334, 0x77804b, 0x515f3f][i % 3], x, h, z, 0.16, 0.44, 0.044, 10);
    blade.rotation.order = 'YXZ';
    blade.rotation.y = pi / 2 - a;
    blade.rotation.x = 0.4 + r * 0.93;
  }
}

export function campus(invalidate) {
  const scene = new T.Scene();
  const camera = new T.PerspectiveCamera(36, 1, 0.06, 65);
  const depth = 9,
    height = 2 * depth * Math.tan(pi / 10);
  scene.background = new T.Color(0xfffaf0);
  scene.fog = new T.Fog(0xfff3e4, 10.6, 25);
  scene.add(new T.HemisphereLight(0xfff7ea, 0xe1c7ae, 1.17));
  const sun = new T.DirectionalLight(0xffebd4, 2.45);
  sun.position.set(-6, 8, 5);
  sun.castShadow = true;
  sun.shadow.mapSize.set(1536, 1536);
  Object.assign(sun.shadow.camera, { left: -7, right: 7, bottom: -6, top: 6, near: 0.2, far: 25 });
  sun.shadow.normalBias = 0.009;
  sun.shadow.bias = -0.00026;
  sun.shadow.radius = 3;
  scene.add(sun);
  const rim = new T.DirectionalLight(0xffefd8, 2.05);
  rim.position.set(5, 3, -5);
  scene.add(rim);
  const wood = finish('#a78463', 38, 1.6);
  const environment = group(scene);
  const school = group(scene);
  const plaster = finish('#d7be9f', 15);
  box(school, plaster, 0, 0.215, -0.239, 6.78, 7.7, 0.44);
  box(school, teal, 0, -2.1, -0.052, 6.8, 1.39, 0.12);
  box(school, trim, 0, -2.24, 0.017, 6.84, 0.19, 0.17);
  box(school, wood, 0, -1.403, 0.01, 6.87, 0.077, 0.22);
  for (const s of [-1, 1]) {
    garden(environment, s);
    box(school, cream, 3.346 * s, -0.14, -0.043, 0.21, 7.23, 0.35, 0.021);
  }
  // Across the garden, a second school wing with a tiled roof and deep windows.
  box(environment, cream, 0, -1.68, -10.93, 45, 3.9, 1.05);
  box(environment, 0xbd5731, 0, 0.336, -10.4, 45, 0.29, 1.84);
  box(environment, trim, 0, 0.17, -9.53, 45, 0.128, 0.16);
  for (let i = -10; i <= 10; i++) {
    const x = i * 2.3;
    box(environment, 0x346060, x, -1.31, -10.32, 1.5, 1.84, 0.16);
    box(environment, cream, x, -1.31, -10.21, 0.067, 1.86, 0.13);
    box(environment, cream, x, -1.08, -10.21, 1.52, 0.065, 0.13);
    box(environment, trim, x, -2.23, -10.25, 1.67, 0.083, 0.36);
    box(environment, cream, x + 1.15, -1.6, -9.68, 0.21, 3.7, 0.23);
  }
  box(environment, 0x939368, 0, -3.67, -9, 50, 0.14, 25);
  box(environment, cream, 0, 3.41, -0.67, 42, 0.33, 2.64);
  box(environment, wood, 0, 3.187, -0.05, 42, 0.184, 0.35);
  for (let i = -12; i <= 12; i++)
    for (let j = 0; j < 9; j++)
      box(
        environment,
        (i + j) % 2 ? 0xa57f62 : 0xd3b898,
        i * 1.13,
        -2.36,
        j * 1.13 - 1.28,
        1.122,
        0.08,
        1.122,
      );
  consolidate(environment);
  consolidate(school);
  const layoutNotices = notices(scene, invalidate);
  const walk = walkway(scene);
  let portrait, span;
  function resize() {
    const width = innerWidth,
      h = innerHeight;
    camera.aspect = width / h;
    camera.updateProjectionMatrix();
    portrait = camera.aspect < 0.8;
    const px = h / height;
    const bw = Math.min(width * (portrait ? 0.9 : 0.81), h * 1.205);
    span = bw / px;
    school.scale.x = span / 5.93;
    layoutNotices(bw, h, px, portrait);
  }
  const passage = new T.PerspectiveCamera();
  const corner = new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), pi / 2);
  function draw(renderer, t, ease, roomCamera, travel) {
    walk(t, span, camera.aspect);
    // Off-axis camera keeps the print registered as foreground and courtyard move.
    const dx = (ease.x * 0.29 + 0.045 * Math.sin(0.48 * t)) * (portrait ? 0.32 : 1);
    const dy = ease.y * 0.13 + 0.035 * Math.sin(0.61 * t);
    if (roomCamera) {
      // Retain the classroom depth buffer so the doorway naturally occludes the courtyard.
      // Match both projection matrices all the way to the final, off-axis poster shot.
      const settle = T.MathUtils.smoothstep(travel, 1.8, 2);
      passage.copy(roomCamera);
      passage.position.sub(posterOrigin).applyQuaternion(corner);
      passage.quaternion.premultiply(corner);
      passage.position.x += dx * settle;
      passage.position.y += dy * settle;
      passage.projectionMatrix.elements[8] = (-dx * 2 * settle) / (height * camera.aspect);
      passage.projectionMatrix.elements[9] = (-dy * 2 * settle) / height;
      passage.projectionMatrixInverse.copy(passage.projectionMatrix).invert();
      const bg = scene.background;
      const clear = renderer.autoClear;
      try {
        scene.background = null;
        renderer.autoClear = false;
        renderer.render(scene, passage);
      } finally {
        renderer.autoClear = clear;
        scene.background = bg;
      }
      return;
    }
    camera.position.set(dx, dy, depth);
    camera.projectionMatrix.elements[8] = (-dx * 2) / (height * camera.aspect);
    camera.projectionMatrix.elements[9] = (-dy * 2) / height;
    camera.projectionMatrixInverse.copy(camera.projectionMatrix).invert();
    renderer.render(scene, camera);
  }
  return { draw, resize };
}
