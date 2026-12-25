import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { canSlide, diameter, opening, pitch, resolution, zeroError } from './vernier-state.js';
const pi = Math.PI;
export function vernierView(host, act, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mesh,
    texture,
    mat,
    box,
    cyl,
    ring,
    film,
    print,
    screw,
    shadow,
    edge,
    chrome,
    brass,
    amber,
    cam,
    canvas,
  } = st;
  const green = mat(0x11645f, 0.35, 0.34),
    dark = mat(0x16252c, 0.19, 0.5),
    rubber = mat(0x16212a, 0.06, 0.64);
  const steel = mat(0xdde4e8, 0.7, 0.25),
    grey = mat(0x66747d, 0.64, 0.29),
    ink = mat(0x1d2d33);
  const face = texture(1024, 512, (c, w, h) => {
    c.fillStyle = '#dae0e4';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 9500; i++) {
      c.fillStyle = i % 2 ? '#263f5020' : '#fff8';
      c.fillRect(Math.random() * (w + 200) - 200, Math.random() * h, Math.random() * 200, 0.7);
    }
  });
  const satin = mat(0xffffff, 0.46, 0.31, { map: face, bumpMap: face, bumpScale: 0.008 });
  const deck = group(scene);
  shadow(deck, 0, 0.008, 0, 20, 14);
  box(deck, rubber, 0, 0.14, 0, 16.18, 0.24, 10.26, 0.12);
  box(deck, green, 0, 0.283, 0, 16.22, 0.171, 10.3, 0.079);
  const grid = texture(2048, 1280, (c, w, h) => {
    c.fillStyle = '#23343c';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 120000; i++) {
      c.fillStyle = i % 2 ? '#0619202c' : '#cfedff10';
      c.fillRect(Math.random() * w, Math.random() * h, 2, 2);
    }
    for (let i = 0; i <= 32; i++) {
      c.fillStyle = i % 2 ? '#88b3c21a' : '#88b3c232';
      c.fillRect(i * 64, 0, 1.5, h);
      c.fillRect(0, i * 64, w, 1.5);
    }
    c.strokeStyle = '#91b7bb99';
    c.lineWidth = 2;
    c.strokeRect(40, 40, w - 80, h - 80);
    c.fillStyle = '#c8e4e5';
    for (let i = 128; i < w; i += 256)
      for (let j = 128; j < h; j += 256) {
        c.fillRect(i - 6, j, 13, 1);
        c.fillRect(i, j - 6, 1, 13);
      }
  });
  box(deck, dark, 0, 0.358, 0, 16, 0.084, 10, 0.04);
  film(deck, mat(0xffffff, 0, 0.77, { map: grid }), 0, 0.401, 0, 16, 10);
  for (const x of [-7.65, 7.65]) for (const z of [-4.64, 4.64]) screw(deck, x, 0.401, z, 0.106);
  print(
    deck,
    -5.48,
    0.408,
    -4.25,
    3.49,
    0.365,
    'S I S U    /    M E T R O L O G Y',
    0.198,
    '#cfddd9',
  );
  print(deck, 5.68, 0.408, -4.25, 2.85, 0.366, 'S3    •    0.02 mm', 0.222, '#ffc462');
  const cradle = group(deck, 4.86, 0.41, 2.77);
  cyl(cradle, edge, 0, 0.039, 0, 1.016, 0.072);
  cyl(cradle, dark, 0, 0.086, 0, 0.934, 0.055);
  ring(cradle, grey, 0, 0.118, 0, 0.916, 0.024);
  print(cradle, 0, 0.135, 0, 1.23, 0.28, 'A', 0.214);
  print(deck, 4.85, 0.41, 4.071, 2.28, 0.34, 'Ø    /    A', 0.196);
  // Coordinates of the instrument are in millimetres. X=0 is the fixed measuring face.
  const tool = group(deck, -5.05, 0.412, -0.75);
  tool.scale.setScalar(0.1);
  const carriage = group(tool);

  function plate(parent, poly, m, y, h) {
    const shape = new T.Shape(poly.map(([x, z]) => new T.Vector2(x, z)));
    const obj = mesh(
      parent,
      new T.ExtrudeGeometry(shape, {
        depth: h - 0.32,
        bevelEnabled: true,
        bevelSize: 0.14,
        bevelThickness: 0.16,
        bevelSegments: 3,
      }),
      m,
      0,
      y + h - 0.16,
      0,
    );
    obj.rotation.x = pi / 2;
    return obj;
  }
  box(tool, satin, 45.5, 4.9, 0, 109, 5.45, 15.98, 0.34);
  box(tool, grey, 48.6, 7.659, -5.07, 101.9, 0.09, 0.49, 0.043);
  box(tool, grey, 48.6, 7.659, 5.43, 101.9, 0.09, 0.26, 0.038);
  // The two outside faces share an exact plane when the jaws are closed.
  for (const [i, part] of [tool, carriage].entries()) {
    const dir = i ? 1 : -1;
    const jaw = plate(
      part,
      [
        [0.14, 7.9],
        [10.15, 7.9],
        [10.15, 20.5],
        [7.45, 30],
        [3.93, 44.35],
        [0.14, 44.35],
      ],
      satin,
      1.08,
      6.82,
    );
    jaw.scale.x = dir;
    const inside = plate(
      part,
      [
        [0.14, -7.9],
        [6.96, -7.9],
        [6.7, -17.15],
        [1.46, -26.3],
        [0.14, -26.3],
      ],
      satin,
      2.15,
      5.62,
    );
    inside.scale.x = dir;
    box(part, steel, dir * 0.32, 4.61, 33, 0.64, 6.39, 22.94, 0.06);
    box(part, chrome, dir * 0.176, 7.96, 33, 0.348, 0.104, 22.91);
    box(part, grey, dir * 1.06, 7.942, 32.4, 0.106, 0.11, 22.45);
    box(part, chrome, dir * 0.41, 7.79, -20, 0.767, 0.19, 12.56, 0.06);
  }
  box(tool, satin, -5.12, 5.33, 0, 10.23, 5.52, 17.12, 0.36);
  screw(tool, -5, 8.13, -2, 1.3);
  screw(tool, -5, 8.13, 4, 1.3);
  const rail = group(carriage);
  box(rail, steel, 66.7, 4.94, 0, 67.1, 1.84, 3.91, 0.21);
  box(rail, grey, 66.9, 5.88, 0, 66.6, 0.083, 1.32);
  box(carriage, green, 30.55, 4.13, 0, 61, 7.88, 24.75, 0.77);
  // The cutout in the slider leaves the engraved main scale visible.
  box(carriage, green, 30.51, 8.69, -8.9, 60.9, 2.01, 8.15, 0.61);
  box(carriage, green, 30.51, 8.69, 9.338, 60.9, 2.01, 10.49, 0.61);
  for (const x of [1.38, 59.65]) box(carriage, green, x, 8.6, 0, 2.667, 2.11, 14.24, 0.45);
  box(carriage, satin, 30.51, 8.626, 8.944, 55.02, 1.94, 9.41, 0.24);
  function scale(isMain) {
    const w = isMain ? 100 : 54,
      n = isMain ? 90 : 50;
    const map = texture(isMain ? 3072 : 2048, 320, (c, ww, hh) => {
      c.scale(ww / w, hh / 8);
      c.fillStyle = isMain ? '#ecf0f2' : '#dee5e5';
      c.fillRect(0, 0, w, 8);
      for (let j = 0; j < 1500; j++) {
        c.fillStyle = j % 2 ? '#0a172407' : '#ffffff25';
        c.fillRect(Math.random() * w, Math.random() * 8, Math.random() * 10, 0.03);
      }
      c.textAlign = 'center';
      c.font = 'bold 1.93px Arial';
      for (let i = 0; i <= n; i++) {
        const x = (isMain ? 8 : 3 + zeroError / 100) + i * (isMain ? 1 : pitch / 100);
        const ht = i % 10 ? (i % 5 ? 2.3 : 3.28) : 4.11;
        c.fillStyle = !isMain && i === 0 ? '#c04a11' : '#0a2029';
        const thick = i % 5 ? 0.123 : 0.22;
        c.fillRect(x - thick / 2, isMain ? 8 - ht : 0, thick, ht);
        if (i % 10 === 0) c.fillText(i, x, isMain ? 2.89 : 6.55);
      }
      if (isMain) {
        c.font = 'bold 1.67px Arial';
        c.fillText('mm', 3.5, 5.73);
      }
    });
    film(
      isMain ? tool : carriage,
      mat(0xffffff, 0.18, 0.53, { map }),
      isMain ? 49 : 31,
      isMain ? 8.113 : 9.817,
      isMain ? 0 : 8.09,
      w,
      8,
    );
  }
  scale(true);
  scale(false);
  print(carriage, 35, 9.731, -8.89, 35, 4.71, 'SISU   •   0.02 mm', 2.24);
  for (const x of [4.46, 56.84]) screw(carriage, x, 9.79, -8.84, 1.482);
  const lock = group(carriage, 15, 5.995, -14.32);
  lock.rotation.x = -pi / 2;
  lock.userData.pick = 'lock';
  cyl(lock, chrome, 0, 0, 0, 1.43, 4.81);
  const knob = group(lock, 0, 2.94, 0);
  cyl(knob, brass, 0, 0, 0, 3.26, 3.86);
  for (let i = 0; i < 36; i++) {
    const a = (i * pi) / 18;
    cyl(knob, amber, Math.sin(a) * 3.22, 0, Math.cos(a) * 3.22, 0.205, 3.53, 7);
  }
  cyl(knob, steel, 0, 2, 0, 2.89, 0.32);
  box(knob, edge, 0, 2.18, 0, 0.44, 0.06, 4.46);
  const wheel = group(carriage, 42, 5.9, 17.02);
  wheel.rotation.x = pi / 2;
  box(carriage, green, 42, 5.718, 14.81, 15.07, 6.68, 6, 0.9);
  const roller = group(wheel);
  cyl(roller, steel, 0, 1.68, 0, 5.28, 5.61);
  for (let i = 0; i < 44; i++) {
    const a = (i * 2 * pi) / 44;
    cyl(roller, grey, Math.sin(a) * 5.28, 1.68, Math.cos(a) * 5.28, 0.21, 5.42, 6);
  }
  cyl(roller, chrome, 0, 4.53, 0, 4.77, 0.24);
  screw(roller, 0, 4.69, 0, 1.91);
  const ringPart = group(deck);
  ringPart.userData.pick = 'ring';
  const r = diameter / 2000;
  const shape = new T.Shape();
  shape.absarc(0, 0, r - 0.014, 0, pi * 2);
  const hole = new T.Path();
  hole.absarc(0, 0, 0.331, 0, pi * 2, true);
  shape.holes.push(hole);
  const bush = mesh(
    ringPart,
    new T.ExtrudeGeometry(shape, {
      depth: 0.94,
      bevelSize: 0.014,
      bevelThickness: 0.015,
      bevelSegments: 4,
      curveSegments: 48,
    }),
    brass,
    0,
    0.955,
    0,
  );
  bush.rotation.x = pi / 2;
  for (const a of [0.36, 0.513, 0.595]) ring(ringPart, brass, 0, 0.97, 0, a, 0.006);
  for (const h of [0.113, 0.855]) ring(ringPart, brass, 0, h, 0, r - 0.006, 0.006);
  const pose = (mode) =>
    mode === 'top'
      ? [[0, 0.65, 0], [0, 18, 0.01], 0.864]
      : mode === 'jaws'
        ? [[-3.5, 1, 0.08], [0.01, 19, 4.2], 1.29]
        : [[0, 0.84, 0], [7, 21, 13], 0.838];
  const driver = benchCamera(host, st, [], act, pose);
  function update() {
    carriage.position.x = s.gap / 100;
    roller.rotation.y = -carriage.position.x / 5.28;
    knob.rotation.y = s.locked ? pi * 0.6 : 0;
    knob.position.y = s.locked ? 2.33 : 2.94;
    if (s.loaded) ringPart.position.set(tool.position.x + r, 0.41, 2.56);
    else ringPart.position.set(4.86, 0.528, 2.77);
    scene.updateMatrixWorld();
    driver.paint();
  }

  let drag;
  const ray = new T.Raycaster();
  function start(e) {
    if (!e.isPrimary || !canSlide(s)) return;
    const rect = canvas.getBoundingClientRect();
    const location = new T.Vector2(
      ((e.clientX - rect.left) * 2) / rect.width - 1,
      1 - ((e.clientY - rect.top) * 2) / rect.height,
    );
    ray.setFromCamera(location, cam);
    const hit = ray.intersectObjects([carriage, ringPart], true)[0];
    if (!hit) return;
    for (let p = hit.object; p; p = p.parent) if (p === ringPart) return;
    const project = (x) => {
      const p = new T.Vector3(x, 1, 0).project(cam);
      return new T.Vector2((p.x * rect.width) / 2, (-p.y * rect.height) / 2);
    };
    const axis = project(1).sub(project(0));
    if (axis.length() < 10) return;
    e.stopImmediatePropagation();
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, axis, point: new T.Vector2(e.clientX, e.clientY), gap: s.gap };
  }
  function move(e) {
    if (e.pointerId !== drag?.id || !canSlide(s)) return;
    const { axis, point, gap } = drag;
    const displacement = new T.Vector2(e.clientX, e.clientY).sub(point);
    const next = gap + (1000 * displacement.dot(axis)) / axis.lengthSq();
    act('gap', Math.min(opening, Math.max(0, resolution * Math.round(next / resolution))));
  }
  function stop(e) {
    if (e.pointerId === drag?.id) drag = null;
  }
  canvas.addEventListener('pointerdown', start, true);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', stop);
  return {
    ...driver,
    update,
    dispose() {
      canvas.removeEventListener('pointerdown', start, true);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', stop);
      driver.dispose();
    },
  };
}
