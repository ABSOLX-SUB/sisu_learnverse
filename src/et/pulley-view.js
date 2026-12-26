import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { layout, radius, stroke, wheel, washer } from './pulley-state.js';

const pi = Math.PI,
  mm = 0.08,
  R = radius * mm,
  Z = -1.42,
  L = 3.5;
export function pulleyView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    cyl,
    mesh,
    mat,
    texture,
    film,
    ring,
    shadow,
    print,
    screw,
    chrome,
    graphite,
    amber,
    brass,
    edge,
    rubber,
    controls,
    canvas,
    keep,
  } = st;
  const enamel = mat(0x126268, 0.36, 0.29),
    slate = mat(0x3a4652, 0.38, 0.42),
    gold = mat(0xe89937, 0.66, 0.31),
    steel = mat(0xe9f2fb, 0.8, 0.227),
    mint = mat(0x32e9b3, 0.1, 0.32, { emissive: 0x0b624b }),
    orange = mat(0xff6023, 0.1, 0.38),
    black = mat(0x12242b, 0.12, 0.58);
  const grain = texture(768, 192, (c, w, h) => {
    c.fillStyle = '#dbe3e6';
    c.fillRect(0, 0, w, h);
    for (let j = 0; j < 3600; j++) {
      c.fillStyle = j % 2 ? '#ffffff60' : '#12233620';
      c.fillRect(Math.random() * 930 - 160, Math.random() * h, Math.random() * 190, 0.7);
    }
  });
  const satin = mat(0xffffff, 0.52, 0.32, { map: grain, bumpMap: grain, bumpScale: 0.01 });
  function solid(p, shape, m, y, depth, bevel = 0.025) {
    const obj = mesh(
      p,
      new T.ExtrudeGeometry(shape, {
        depth: depth - 2 * bevel,
        bevelThickness: bevel,
        bevelSize: bevel,
        bevelSegments: 3,
        curveSegments: 48,
      }),
      m,
      0,
      y + depth / 2 - bevel,
      0,
    );
    obj.rotation.x = pi / 2;
    return obj;
  }
  function hole(shape, x, z, r) {
    const h = new T.Path();
    h.absarc(x, z, r, 0, pi * 2, true);
    shape.holes.push(h);
  }
  function disc(p, m, r, inside, y, h, bevel = 0.01) {
    const sh = new T.Shape();
    sh.absarc(0, 0, r, 0, 2 * pi, false);
    hole(sh, 0, 0, inside);
    return solid(p, sh, m, y, h, bevel);
  }
  function bolt(p, x, y, z, size) {
    cyl(p, graphite, x, y, z, size * 1.2, 0.04);
    cyl(p, steel, x, y + 0.057, z, size, 0.1, 6);
    cyl(p, edge, x, y + 0.11, z, size * 0.51, 0.01, 6);
  }
  const deck = group(scene);
  shadow(deck, 0, 0.008, 0, 17, 14);
  box(deck, rubber, 0, 0.19, 0, 12.73, 0.35, 10.83, 0.158);
  box(deck, enamel, 0, 0.465, 0, 12.83, 0.41, 10.93, 0.16);
  box(deck, edge, 0, 0.67, 0, 11.18, 0.17, 9.72, 0.085);
  box(deck, graphite, 0, 0.732, 0, 11.02, 0.12, 9.57, 0.05);
  for (const x of [-5.97, 5.97]) for (const z of [-4.98, 0, 4.98]) screw(deck, x, 0.68, z, 0.149);
  const plateText = group(deck, 0, 0.69, 5.103);
  print(plateText, 0, 0.012, 0, 6, 0.36, 'S I S U    /    P U L L E Y     •     8.5.2', 0.23);
  const machine = group(deck, 0, 0, Z);
  const dial = texture(1024, 1024, (c) => {
    c.translate(512, 512);
    for (let i = 0; i < 120; i++) {
      c.fillStyle = i % 10 ? '#adbfbd' : '#ffc567';
      c.fillRect(-1.8, -491, 3.6, i % 10 ? (i % 5 ? 12 : 25) : 39);
      c.rotate(pi / 60);
    }
  });
  film(
    machine,
    mat(0xffffff, 0, 0.58, { transparent: true, map: dial, depthWrite: false }),
    0,
    0.803,
    0,
    6.85,
    6.85,
  );
  const scale = (side) =>
    texture(220, 1800, (c, w, h) => {
      c.save();
      c.translate(w, 0);
      c.rotate(pi / 2);
      c.drawImage(grain.image, 0, 0, h, w);
      c.restore();
      c.fillStyle = '#13262f';
      c.font = 'bold 42px monospace';
      for (let i = -30; i <= 30; i++) {
        const y = 900 + i * 25,
          wid = i % 10 ? (i % 5 ? 33 : 55) : 81;
        c.fillRect(side < 0 ? 220 - wid : 0, y - 1.6, wid, 3.2);
        if (!(i % 10)) c.fillText(String(Math.abs(i)), side < 0 ? 33 : 103, y + 15);
      }
    });
  for (const side of [-1, 1]) {
    const g = group(deck, side * 4.42, 0, 1.34);
    box(g, slate, 0, 1.193, 0.18, 0.98, 0.82, 7.38, 0.06);
    const rule = film(g, mat(0xffffff, 0.29, 0.39, { map: scale(side) }), 0, 1.61, 0, 0.88, 5.76);
    rule.position.z = Z + L - 1.34;
    for (const z of [-3.18, 3.73]) screw(g, 0, 1.61, z, 0.1);
    box(g, rubber, 0, 1.18, -4.21, 1.13, 0.805, 0.79, 0.071);
    print(
      g,
      0,
      1.598,
      -4.21,
      0.98,
      0.6,
      side < 0 ? 'A' : 'B',
      0.415,
      side < 0 ? '#65f2c5' : '#ff9867',
    );
    print(g, 0, 0.81, -5.09, 1.17, 0.42, 'mm', 0.241);
  }
  // Two drilled plates share one bore and a separate spacing post.
  const shape = new T.Shape();
  shape.moveTo(-0.77, 0);
  shape.absarc(0, 0, 0.77, pi, 2 * pi, false);
  shape.lineTo(0.55, 3.56);
  shape.absarc(0, 3.56, 0.55, 0, pi, false);
  shape.closePath();
  hole(shape, 0, 0, 0.34);
  hole(shape, 0, 3.56, 0.221);
  const plates = [0, 1].map((i) => {
    const p = group(machine);
    solid(p, shape, enamel, 0, 0.24, 0.036);
    disc(p, slate, 0.56, 0.33, 0.135, 0.064);
    ring(p, brass, 0, 0.17, 0, 0.443, 0.035);
    print(p, 0, 0.13, 1.85, 1.83, 0.52, 'S I S U', 0.302).rotation.z = pi / 2;
    const holeEnd = group(p, 0, 0, 3.56);
    disc(holeEnd, brass, 0.34, 0.233, 0.138, 0.06);
    return p;
  });
  plates[0].position.y = 1.075;
  cyl(machine, slate, 0, 0.866, 3.56, 0.538, 0.13);
  const spacer = cyl(machine, steel, 0, 1.715, 3.56, 0.29, 1);
  const post = group(machine, 0, 0, 3.56);
  cyl(post, steel, 0, -0.78, 0, 0.173, 1.56);
  bolt(post, 0, 0, 0, 0.271);
  const rotor = group(machine);
  const web = new T.Shape();
  web.absarc(0, 0, 1.99, 0, pi * 2, false);
  hole(web, 0, 0, 0.359);
  for (let i = 0; i < 6; i++) {
    const a = (pi * i) / 3;
    hole(web, Math.sin(a) * 1.355, Math.cos(a) * 1.355, 0.39);
  }
  solid(rotor, web, gold, 0, 0.53, 0.033);
  const profile = [
    [1.86, -0.45],
    [1.94, -0.48],
    [2.48, -0.48],
    [2.57, -0.41],
    [2.57, -0.25],
    [2.34, -0.16],
    [2.265, -0.075],
    [2.25, 0],
    [2.265, 0.075],
    [2.34, 0.16],
    [2.57, 0.25],
    [2.57, 0.41],
    [2.48, 0.48],
    [1.94, 0.48],
    [1.86, 0.45],
    [1.86, -0.45],
  ];
  mesh(
    rotor,
    new T.LatheGeometry(
      profile.map(([r, y]) => new T.Vector2(r, y)),
      128,
    ),
    gold,
  );
  for (const sign of [-1, 1]) {
    ring(rotor, brass, 0, 0.467 * sign, 0, 2.441, 0.024);
    ring(rotor, slate, 0, 0.481 * sign, 0, 2.054, 0.012);
    ring(rotor, brass, 0, 0.259 * sign, 0, 0.973, 0.032);
  }
  disc(rotor, brass, 0.824, 0.355, 0, 0.803, 0.036);
  disc(rotor, steel, 0.63, 0.339, 0, wheel * mm, 0.019);
  ring(rotor, graphite, 0, 0.473, 0, 0.515, 0.019);
  const index = group(rotor, 0, 0.49, -2.244);
  box(index, orange, 0, 0, 0, 0.23, 0.031, 0.405, 0.015);
  box(index, edge, 0, 0.016, 0, 0.045, 0.01, 0.29);
  const washers = [0, 1].map((i) => {
    const g = group(machine);
    g.userData.pick = 'washer' + i;
    const part = disc(g, satin, 0.758, 0.348, 0, washer * mm, 0.007);
    const halo = ring(g, amber, 0, 0, 0, 0.845, 0.043);
    const target = mesh(
      g,
      new T.CylinderGeometry(0.879, 0.879, 0.38, 36),
      mat(0, 0, 1, { transparent: true, opacity: 0, depthWrite: false }),
    );
    target.castShadow = false;
    return { g, part, halo, target };
  });
  const axle = group(machine);
  cyl(axle, steel, 0, -0.867, 0, 0.274, 1.737);
  cyl(axle, brass, 0, 0.08, 0, 0.467, 0.181, 6);
  cyl(axle, slate, 0, 0.172, 0, 0.233, 0.018, 6);
  cyl(axle, edge, 0, 0.184, 0, 0.179, 0.01, 6);
  for (let i = 0; i < 5; i++) ring(axle, slate, 0, -1.483 - 0.052 * i, 0, 0.274, 0.013);
  const lock = group(machine, 0, 0.876, 0);
  cyl(lock, brass, 0, 0, 0, 0.44, 0.13, 6);
  ring(lock, chrome, 0, 0.079, 0, 0.329, 0.023);
  const guide = cyl(machine, mint, 0, 0, 0, 0.024, 1);
  // Arc-length coordinates keep each braid mark attached to the moving cord.
  const braid = texture(128, 128, (c, w, h) => {
    c.fillStyle = '#e3d4ae';
    c.fillRect(0, 0, w, h);
    for (const d of [-1, 1])
      for (let i = -8; i < 16; i++) {
        c.strokeStyle = i % 4 === 0 ? '#163f5b' : i % 2 ? '#ae935b' : '#fff8df';
        c.lineWidth = i % 4 === 0 ? 9 : 5;
        c.beginPath();
        c.moveTo(0, i * 16);
        c.lineTo(w, i * 16 + d * h);
        c.stroke();
      }
  });
  braid.wrapS = braid.wrapT = T.RepeatWrapping;
  const cord = group(machine);
  const length = 2 * L + pi * R,
    n = 136,
    m = 12;
  const geo = new T.BufferGeometry(),
    indices = [];
  const pos = new T.Float32BufferAttribute(new Float32Array((n + 1) * (m + 1) * 3), 3),
    uv = new T.Float32BufferAttribute(new Float32Array((n + 1) * (m + 1) * 2), 2);
  for (let i = 0; i <= n; i++)
    for (let j = 0; j <= m; j++) {
      const a = i * (m + 1) + j,
        b = a + m + 1;
      uv.setXY(a, j / m, (i * length) / n / 0.681);
      if (i < n && j < m) indices.push(a, b, a + 1, b, b + 1, a + 1);
    }
  geo.setAttribute('position', pos);
  geo.setAttribute('uv', uv);
  geo.setIndex(indices);
  mesh(
    cord,
    geo,
    mat(0xffffff, 0.03, 0.84, { map: braid, bumpMap: braid, bumpScale: 0.035, side: T.DoubleSide }),
  );
  const grips = [-1, 1].map((side) => {
    const g = group(cord, side * R, 0, 0);
    const color = side < 0 ? mint : orange;
    cyl(g, steel, 0, 0, -0.183, 0.189, 0.33).rotation.x = pi / 2;
    const grip = group(g, side * 0.43, 0, 0);
    box(grip, rubber, 0, 0, 0.12, 1.29, 0.56, 0.624, 0.18);
    box(grip, color, 0, 0.04, 0.12, 0.89, 0.59, 0.639, 0.125);
    print(grip, 0, 0.348, 0.123, 0.68, 0.429, side < 0 ? 'A' : 'B', 0.34, '#0c282a');
    for (const x of [-0.536, 0.536]) box(grip, slate, x, 0, 0.12, 0.053, 0.568, 0.634, 0.026);
    box(g, color, side * 1.45, -0.034, 0, 0.87, 0.082, 0.078, 0.02);
    return g;
  });
  let distance = -1;
  function feed(d) {
    if (d === distance) return;
    distance = d;
    grips[0].position.z = L - d;
    grips[1].position.z = L + d;
    for (let i = 0; i <= n; i++) {
      const t = (i * length) / n - (L - d);
      const a = Math.max(0, Math.min(pi, t / R));
      const x = -R * Math.cos(a),
        z = -R * Math.sin(a) + (t < 0 ? -t : Math.max(0, t - pi * R));
      for (let j = 0; j <= m; j++) {
        const b = (j * 2 * pi) / m,
          r = 0.141 * Math.cos(b);
        pos.setXYZ(i * (m + 1) + j, x - r * Math.cos(a), 0.141 * Math.sin(b), z - r * Math.sin(a));
      }
    }
    pos.needsUpdate = true;
    geo.computeVertexNormals();
    geo.computeBoundingSphere();
  }
  controls.minAzimuthAngle = -1.14;
  controls.maxAzimuthAngle = 1.14;
  const cam = benchCamera(host, st, [], pick, (k) => {
    const open = layout(s).open;
    if (k === 'top') return [[0, 1, 0], [0, 20, 0.001], 0.944];
    if (k === 'detail')
      return open ? [[0, 4, Z], [7, 8, 17], 1.37] : [[0, 1.8, Z], [8, 12, 13], 1.65];
    if (open) return [[0, 3.59, -0.56], [7, 8, 18], 0.927];
    if (s.stage === 'axle') return [[0, 2.57, -0.31], [8, 9, 16], 0.93];
    return [[0, 1.25, 0], [4, 19, 13], 0.934];
  });
  let frame, prev;
  function update() {
    const f = layout(s),
      k = s.stage;
    const base = 1.195,
      mid = base + (f.gap * mm) / 2,
      top = base + f.gap * mm + 0.12;
    rotor.rotation.z = 0;
    rotor.position.y = f.open ? 3.76 : mid;
    plates[1].position.y = f.open ? 6.32 : top;
    spacer.visible = post.visible = !f.open;
    spacer.scale.y = f.gap * mm;
    spacer.position.y = mid;
    post.position.y = top + 0.206;
    axle.userData.pick = k === 'bore' ? 'ans0' : null;
    axle.position.y = f.open ? 8.51 : top + 0.18 + (100 - f.insert) * 0.021;
    lock.visible = f.secured;
    guide.visible = f.open || k === 'axle';
    guide.position.y = axle.position.y / 2;
    guide.scale.y = axle.position.y;
    washers.forEach(({ g, part, halo, target }, i) => {
      const fitted = (k !== 'washers' && k !== 'bore') || s.washers[i];
      g.position.y = f.open ? (i ? 5.29 : 2.18) : mid + ((i ? 1 : -1) * (wheel + washer) * mm) / 2;
      part.visible = fitted;
      halo.visible = target.visible = k === 'washers';
      halo.material = fitted ? mint : amber;
    });
    plates.forEach((p) => (p.userData.pick = k === 'bore' ? 'ans2' : null));
    rotor.userData.pick = k === 'spin' ? 'turn' : null;
    cord.visible = f.cord;
    cord.position.y = mid;
    if (f.cord) feed(s.pull * mm);
    cancelAnimationFrame(frame);
    if (
      k === 'spin' &&
      s.note === 'loose' &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const start = performance.now();
      const wobble = (now) => {
        const fraction = Math.min(1, Math.max(0, (now - start) / 980));
        rotor.rotation.z =
          (((s.gap - 12.8) * mm) / 0.65) * Math.sin(fraction * 6 * pi) * Math.sin(fraction * pi);
        rotor.rotation.y = -2 * pi * fraction;
        cam.paint();
        if (fraction < 1) frame = requestAnimationFrame(wobble);
      };
      frame = requestAnimationFrame(wobble);
    } else if (
      k === 'spin' &&
      s.turned &&
      !prev?.turned &&
      !matchMedia('(prefers-reduced-motion: reduce)').matches
    ) {
      const start = performance.now();
      function animate(now) {
        const t = Math.max(0, Math.min(1, (now - start) / 710));
        rotor.rotation.y = -f.angle * (1 - (1 - t) ** 3);
        cam.paint();
        if (t < 1) frame = requestAnimationFrame(animate);
      }
      frame = requestAnimationFrame(animate);
    } else rotor.rotation.y = -f.angle;
    prev = { turned: s.turned };
    st.cam.updateMatrixWorld();
    scene.updateMatrixWorld();
    cam.paint();
  }
  // Constrain the handle to its projected track, even after orbit and zoom.
  let drag;
  function down(e) {
    if (!e.isPrimary || !(s.stage === 'pull' || s.stage === 'demo') || !cord.visible) return;
    const rect = canvas.getBoundingClientRect();
    const project = (z) => {
      const p = new T.Vector3(R + 0.43, cord.position.y + 0.34, Z + z).project(st.cam);
      return new T.Vector2(
        rect.left + ((1 + p.x) * rect.width) / 2,
        rect.top + ((1 - p.y) * rect.height) / 2,
      );
    };
    const axis = project(L + stroke * mm).sub(project(L));
    if (
      axis.length() < 10 ||
      project(L + s.pull * mm + 0.12).distanceTo(new T.Vector2(e.clientX, e.clientY)) >
        Math.max(21, axis.length() * 0.29)
    )
      return;
    e.stopImmediatePropagation();
    canvas.setPointerCapture(e.pointerId);
    drag = { axis, start: new T.Vector2(e.clientX, e.clientY), value: s.pull, id: e.pointerId };
  }
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const { start, value, axis } = drag;
    const v =
      value + (stroke * new T.Vector2(e.clientX, e.clientY).sub(start).dot(axis)) / axis.lengthSq();
    pick('pull', Math.min(stroke, Math.max(0, Math.round(v))));
  }
  function end(e) {
    if (drag?.id === e.pointerId) drag = null;
  }
  canvas.addEventListener('pointerdown', down, true);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', end);
  return {
    ...cam,
    update,
    dispose() {
      cancelAnimationFrame(frame);
      canvas.removeEventListener('pointerdown', down, true);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', end);
      cam.dispose();
    },
  };
}
