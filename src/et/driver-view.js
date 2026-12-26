import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { dimensions, rod } from './driver-state.js';

export function driverView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    cyl,
    ring,
    mesh,
    mat,
    texture,
    film,
    shadow,
    screw,
    print,
    brass,
    graphite,
    rubber,
    chrome,
    edge,
    trim,
    black,
    amber,
    controls,
  } = st;
  const pi = Math.PI;
  const enamel = mat(0x14505a, 0.32, 0.33),
    mint = mat(0x4df9bc, 0.2, 0.4, { emissive: 0x0c5839 }),
    red = mat(0xe34c24, 0.32, 0.27);
  const grain = texture(768, 384, (c, w, h) => {
    c.fillStyle = '#d7e0e5';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4800; i++) {
      c.fillStyle = i % 2 ? '#ffffff47' : '#12273918';
      c.fillRect(Math.random() * 900 - 130, Math.random() * h, Math.random() * 170, 0.75);
    }
  });
  const satin = mat(0xffffff, 0.63, 0.34, { map: grain, bumpMap: grain, bumpScale: 0.012 }),
    steel = mat(0xd4dae1, 0.78, 0.235),
    gun = mat(0x56616a, 0.53, 0.34);
  const deck = group(scene);
  function plate(p, w, d) {
    shadow(p, 0, 0.01, 0, w * 1.42, d * 1.42);
    box(p, rubber, 0, 0.17, 0, w - 0.12, 0.32, d - 0.1, 0.13);
    box(p, enamel, 0, 0.48, 0, w, 0.46, d, 0.17);
    for (const x of [-1, 1])
      for (const z of [-1, 1]) screw(p, x * (w / 2 - 0.45), 0.72, z * (d / 2 - 0.45), 0.145);
  }
  plate(deck, 13.35, 9.7);
  print(deck, -3.65, 0.72, -4.28, 4.1, 0.41, 'S I S U    /    M E T A L W O R K', 0.234);
  print(deck, 4.03, 0.72, -4.28, 3.45, 0.41, 'ET    •    8.4.1', 0.24);
  box(deck, edge, 0, 0.74, -1.35, 12.28, 0.12, 5.25, 0.06);
  box(deck, graphite, 0, 0.81, -1.35, 12.15, 0.09, 5.12, 0.04);
  const ruler = group(deck, 0, 0.897, -3.31);
  box(ruler, chrome, 0, 0, 0, 11.93, 0.124, 0.95, 0.04);
  const scale = (stock) =>
    texture(2380, 190, (c) => {
      c.drawImage(grain.image, 0, 0, 2380, 190);
      c.fillStyle = '#18232c';
      c.font = 'bold 40px monospace';
      c.textAlign = 'center';
      for (let i = 0; i <= (stock ? 320 : 250); i++) {
        const x = stock ? 70 + i * 7 : 78 + i * 9;
        c.fillRect(x - 1, 190, 2, i % 10 ? (i % 5 ? -38 : -60) : -90);
        if (!(i % 20)) c.fillText(i, x, 73);
      }
      if (!stock) c.fillText('mm', 2325, 73);
    });
  const scales = [false, true].map((stock) => mat(0xffffff, 0.29, 0.48, { map: scale(stock) }));
  const ticks = film(ruler, scales[0], 0, 0.067, 0, 11.9, 0.95);
  const jig = group(deck, -1.96, 0.865, -1);
  const template = texture(1800, 560, (c, w, h) => {
    c.fillStyle = '#28353b';
    c.fillRect(0, 0, w, h);
    c.translate(606, h / 2);
    c.scale(6.75, 6.75);
    c.lineWidth = 0.21;
    c.strokeStyle = '#ccefff48';
    c.beginPath();
    for (let i = -85; i <= 160; i += 5) {
      c.moveTo(i, -40);
      c.lineTo(i, 40);
    }
    for (let j = -40; j <= 40; j += 5) {
      c.moveTo(-90, j);
      c.lineTo(165, j);
    }
    c.stroke();
    c.strokeStyle = '#f6b53e';
    c.setLineDash([3, 1.5]);
    c.lineWidth = 0.55;
    c.strokeRect(-80, -20, 80, 40);
    c.beginPath();
    c.moveTo(-86, 0);
    c.lineTo(160, 0);
    c.stroke();
    c.textAlign = 'center';
    c.font = 'bold 5px monospace';
    c.fillStyle = '#ffd575';
    c.fillText('80 × 40 mm', -40, 28);
    c.fillStyle = '#d0dee3';
    c.fillText('Ø 6', 75, 16);
  });
  const grid = film(jig, mat(0xffffff, 0.08, 0.69, { map: template }), 1.96, 0, 0, 12, 560 / 150);
  const stock = group(deck);
  box(stock, brass, 5.78, 1.04, -1.67, 0.22, 0.35, 1.19, 0.05);
  screw(stock, 5.78, 1.226, -1.67, 0.067);
  box(stock, amber, 0, 0.89, -1.67, 0.05, 0.034, 1.58);
  print(stock, 2.76, 0.88, -0.48, 4.77, 0.46, 'Ø 6    /    320 mm', 0.28);
  for (const x of [1, 4]) box(stock, gun, x, 1, -1.67, 0.54, 0.26, 0.72, 0.055);
  const fixtures = group(jig);
  for (const x of [1.4, 5.6]) {
    box(fixtures, gun, x, 0.12, 0, 0.88, 0.22, 1.38, 0.065);
    box(fixtures, brass, x, 0.295, 0, 0.7, 0.34, 0.55, 0.05);
    for (const z of [-0.459, 0.459]) screw(fixtures, x, 0.233, z, 0.119);
  }
  for (const x of [-2.68, -1.67]) {
    cyl(fixtures, black, x, 0.035, 0, 0.455, 0.07);
    cyl(fixtures, chrome, x, 0.26, 0, 0.38, 0.45);
    ring(fixtures, brass, x, 0.455, 0, 0.35, 0.043);
    screw(fixtures, x, 0.49, 0, 0.154);
  }
  const work = group(jig);
  // Reuse the buffer during scrubbing. Each ring is perpendicular to the local tangent.
  const sides = 24,
    n = rod(80, 40, 0).path.length + 1;
  const geom = new T.BufferGeometry(),
    pos = new T.Float32BufferAttribute(new Float32Array(n * sides * 3), 3),
    indices = [];
  geom.setAttribute('position', pos);
  for (let i = 0; i < n - 1; i++)
    for (let j = 0; j < sides; j++) {
      const a = i * sides + j,
        b = i * sides + ((j + 1) % sides);
      indices.push(a, b, a + sides, b, b + sides, a + sides);
    }
  geom.setIndex(indices);
  const tube = mesh(work, geom, steel, 0, 0, 0);
  tube.material.side = T.DoubleSide;
  const endCap = mesh(work, new T.SphereGeometry(2.985, 20, 12), steel);
  const nose = group(work);
  const blankTip = cyl(nose, steel, 7, 0, 0, 3, 14);
  blankTip.rotation.z = pi / 2;
  function blade(parent, type) {
    const p = group(parent),
      profile = new T.Shape();
    // Local Y runs from the cutting edge towards the shank.
    const t = type === 2 ? 0.48 : 0.265;
    profile.moveTo(-0.35, 1.32);
    profile.lineTo(-t, 0.54);
    if (type === 0) {
      profile.lineTo(-t, t);
      profile.absarc(0, t, t, pi, 2 * pi, false);
    } else {
      profile.lineTo(-t, 0);
      profile.lineTo(t, 0);
    }
    profile.lineTo(t, 0.54);
    profile.lineTo(0.35, 1.32);
    profile.closePath();
    mesh(
      p,
      new T.ExtrudeGeometry(profile, {
        depth: 1.27,
        bevelSegments: 3,
        bevelSize: 0.018,
        bevelThickness: 0.018,
      }),
      satin,
      0,
      0,
      -0.635,
    );
    mesh(p, new T.CylinderGeometry(0.46, 0.58, 0.46, 48), steel, 0, 1.51, 0);
    return p;
  }
  const tip = blade(nose, 1);
  const neck = cyl(nose, steel, 2.25, 0, 0, 3, 4.6);
  neck.rotation.z = pi / 2;
  tip.rotation.z = pi / 2;
  tip.position.x = 14;
  tip.scale.setScalar(6.55);
  let last = '';
  function shape() {
    const dims = dimensions(s),
      signature = dims.join('/') + s.stage;
    if (last === signature) return;
    last = signature;
    const { path, shaft } = rod(...dims);
    const straight = ['form', 'datum'].includes(s.stage);
    const points = [[shaft - 14, 0], ...path];
    points.forEach(([x, z], i) => {
      const [ax, az] = points[Math.max(i - 1, 0)],
        [bx, bz] = points[Math.min(i + 1, n - 1)];
      const theta = Math.atan2(bz - az, bx - ax);
      for (let j = 0; j < sides; j++) {
        const a = (2 * pi * j) / sides,
          h = 3 * Math.sin(a);
        pos.setXYZ(
          i * sides + j,
          x - h * Math.sin(theta),
          3 * Math.cos(a),
          z + h * Math.cos(theta),
        );
      }
    });
    pos.needsUpdate = true;
    geom.computeVertexNormals();
    geom.computeBoundingSphere();
    endCap.position.set(path.at(-1)[0], 0, path.at(-1)[1]);
    nose.position.x = shaft - 14;
    neck.visible = tip.visible = !straight;
    blankTip.visible = straight;
    const unit = straight ? 0.035 : 0.045;
    work.scale.setScalar(unit);
    work.position.set(straight ? 1.96 : -0.135, straight ? 0.32 : 0.39, straight ? -0.67 : 0);
    fixtures.visible = !straight && s.stage !== 'size' && s.stage !== 'compare';
    ticks.material = scales[Number(straight)];
    stock.visible = straight;
    grid.visible = !straight;
  }
  const rack = group(deck, 0, 0.71, 2.83);
  const sockets = [-4.86, -1.85, 1.16].map((x, i) => {
    const g = group(rack, x, 0, 0);
    g.userData.pick = 'tip' + i;
    const border = box(g, trim, 0, 0.08, 0, 2.68, 0.16, 2.83, 0.075);
    box(g, rubber, 0, 0.149, 0, 2.56, 0.135, 2.71, 0.063);
    const sample = blade(g, i);
    sample.rotation.x = pi / 2;
    sample.scale.setScalar(0.89);
    sample.position.set(0, 0.69, -1.09);
    box(g, enamel, 0, 0.617, 0.79, 1.8, 0.71, 0.74, 0.13);
    print(g, 0, 0.982, 0.79, 1.4, 0.5, '0' + (i + 1), 0.338);
    for (const x of [-0.684, 0.684]) screw(g, x, 0.98, 0.8, 0.079);
    return border;
  });
  const witness = group(deck, 0, 0.714, 2.83);
  [-2.89, 2.89].forEach((x, i) => {
    const g = group(witness, x, 0, 0);
    g.userData.pick = 'steel' + i;
    box(g, black, 0, 0.09, 0, 5.48, 0.17, 2.8, 0.083);
    box(g, satin, 0, 0.38, 0, 5.15, 0.49, 2.48, 0.091);
    for (let j = 0; j < 3; j++) {
      const r = i ? 0.25 : 0.51;
      cyl(g, gun, -1.55 + j * 1.55, 0.63, -0.29, r, 0.023);
      ring(g, chrome, -1.55 + j * 1.55, 0.646, -0.29, r, 0.033);
    }
    print(g, 0, 0.641, 0.67, 4, 0.44, i ? 'B    /    0.4 mm' : 'A    /    0.8 mm', 0.32, '#142331');
  });
  function socket(parent) {
    cyl(parent, rubber, 0, 0.1, 0, 1.64, 0.2, 96);
    cyl(parent, gun, 0, 0.26, 0, 1.55, 0.25, 96);
    ring(parent, chrome, 0, 0.39, 0, 1.51, 0.035);
    const head = group(parent, 0, 0.4, 0);
    cyl(head, black, 0, 0, 0, 1.16, 0.12, 96);
    for (const sign of [-1, 1]) {
      const sh = new T.Shape(),
        a = Math.acos(0.31 / 1.16);
      sh.absarc(0, 0, 1.16, -a, a, false);
      sh.closePath();
      const half = mesh(
        head,
        new T.ExtrudeGeometry(sh, {
          depth: 0.48,
          bevelSize: 0.025,
          bevelThickness: 0.025,
          bevelSegments: 4,
          curveSegments: 48,
        }),
        brass,
        0,
        0.545,
        0,
      );
      half.rotation.x = pi / 2;
      half.rotation.z = sign === 1 ? 0 : pi;
    }
    for (let i = 0; i < 40; i++) {
      const mark = group(parent);
      mark.rotation.y = (-i * pi) / 20;
      box(
        mark,
        i === 10 ? mint : i === 0 ? amber : chrome,
        0,
        0.4,
        -1.352,
        i % 10 ? 0.028 : 0.091,
        0.021,
        i % 5 ? 0.135 : 0.233,
      );
    }
    box(head, red, 0, 0.08, -1.082, 0.136, 0.028, 0.14, 0.01);
    return head;
  }
  socket(group(rack, 4.51, 0, 0));
  const test = group(scene);
  plate(test, 8.35, 7.81);
  const turntable = group(test, 0, 0.71, 0);
  turntable.scale.setScalar(1.87);
  const head = socket(turntable);
  print(test, 0, 0.72, -3.43, 1.1, 0.5, '0°', 0.35, '#ffd36a');
  print(test, 3.58, 0.72, 0, 0.99, 0.56, '90°', 0.35, '#5df4c9');
  const spindle = group(turntable);
  blade(spindle, 1);
  cyl(spindle, steel, 0, 2.43, 0, 0.444, 1.58);
  cyl(spindle, gun, 0, 3.16, 0, 0.51, 0.31);
  ring(spindle, brass, 0, 3.07, 0, 0.5, 0.024);
  box(spindle, red, 0, 3.33, -0.36, 0.095, 0.05, 0.36, 0.018);
  controls.minAzimuthAngle = -0.86;
  controls.maxAzimuthAngle = 0.86;
  const cam = benchCamera(host, st, [], pick, (k) => {
    if (test.visible)
      return k === 'top'
        ? [[0, 1, 0], [0, 20, 0.001], 1.27]
        : k === 'detail'
          ? [[0, 2, 0], [6, 8, 14], 1.62]
          : [[0, 2.95, 0], [6, 15, 14], 0.91];
    return k === 'top'
      ? [[0, 1, 0], [0, 20, 0.001], 0.96]
      : k === 'detail'
        ? [[0, 1, 2.78], [1, 16, 10], 1.05]
        : [[0, 0.8, 0], [3, 17, 14], 0.935];
  });
  function update() {
    test.visible = ['seat', 'turn', 'won'].includes(s.stage);
    deck.visible = !test.visible;
    if (test.visible) {
      head.rotation.y = (-s.turn * pi) / 180;
      spindle.rotation.y = head.rotation.y - (s.angle * pi) / 180;
      spindle.position.y = 1.6 - s.depth * 0.011;
    } else {
      shape();
      witness.visible = s.stage === 'sample';
      rack.visible = !witness.visible;
      sockets.forEach((obj, i) => (obj.material = i === s.tip ? mint : trim));
    }
    st.cam.updateMatrixWorld();
    scene.updateMatrixWorld();
    cam.paint();
  }
  return { ...cam, update };
}
