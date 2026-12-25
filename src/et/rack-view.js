import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { layout, width, depth, centres } from './rack-state.js';
export function rackView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    mesh,
    mat,
    cyl,
    ring,
    film,
    texture,
    print,
    shadow,
    screw,
    chrome,
    brass,
    graphite,
    black,
    rubber,
    amber,
    edge,
    controls,
  } = st;
  const pi = Math.PI,
    u = 0.021,
    W = width * u,
    D = depth * u;
  const teal = mat(0x0b5558, 0.28, 0.34),
    paint = mat(0x187277, 0.4, 0.26),
    slate = mat(0x384554, 0.5, 0.38),
    mint = mat(0x55ebbc, 0.16, 0.23, { emissive: 0x10694e }),
    orange = mat(0xff8c2c, 0.1, 0.27, { emissive: 0x902506 });
  const grain = texture(768, 256, (c, w, h) => {
    c.fillStyle = '#d9e1e6';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 4000; i++) {
      c.fillStyle = i % 2 ? '#ffffff55' : '#29384422';
      c.fillRect(Math.random() * 900 - 130, Math.random() * h, Math.random() * 180, 0.66);
    }
  });
  const steel = mat(0xffffff, 0.62, 0.31, { map: grain, bumpMap: grain, bumpScale: 0.008 }),
    polished = mat(0xe4eaf1, 0.82, 0.21);
  function front(parent, x, y, z) {
    const g = group(parent, x, y, z);
    g.rotation.x = pi / 2;
    return g;
  }
  function bolt(parent, x, y, z, r) {
    cyl(parent, black, x, y, z, r * 1.2, 0.04);
    cyl(parent, brass, x, y + 0.035, z, r, 0.066, 6);
    cyl(parent, edge, x, y + 0.069, z, r * 0.45, 0.012, 6);
  }
  const wall = group(scene);
  box(wall, slate, 0, 2, -3.69, 13.21, 6.19, 0.42, 0.14);
  const ceramic = mat(0xd9e6df, 0.06, 0.31);
  for (let i = 0; i < 4; i++)
    for (let j = 0; j < 5; j++) {
      box(wall, ceramic, (j - 2) * 2.54, -0.2 + i * 1.44, -3.48, 2.51, 1.413, 0.22, 0.055);
    }
  for (const y of [-0.96, 4.97]) box(wall, brass, 0, y, -3.46, 13.09, 0.085, 0.12, 0.03);
  const plaque = front(wall, 0, 4.07, -3.35);
  box(plaque, teal, 0, 0, 0, 4.68, 0.14, 0.75, 0.07);
  print(plaque, 0, 0.077, 0, 3.95, 0.55, 'S I S U    /    8.5.1', 0.295);
  for (const x of [-2.05, 2.05]) bolt(plaque, x, 0.069, 0, 0.099);
  const bench = group(scene);
  shadow(bench, 0, 0.008, 0, 17, 14);
  box(bench, rubber, 0, 0.19, 0, 13.1, 0.34, 10.12, 0.16);
  box(bench, teal, 0, 0.46, 0, 13.23, 0.39, 10.25, 0.16);
  box(bench, graphite, 0, 0.69, 0, 11.6, 0.12, 8.3, 0.06);
  const grid = texture(1440, 1024, (c, w, h) => {
    c.fillStyle = '#23343a';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i <= w; i += 36) {
      c.fillStyle = i % 180 ? '#8cb3bc1c' : '#a3b7c03d';
      c.fillRect(i, 0, 1, h);
      c.fillRect(0, i, w, 1);
    }
  });
  film(bench, mat(0xffffff, 0, 0.68, { map: grid }), 0, 0.757, 0, 11.5, 8.19);
  for (const x of [-6.14, 6.14]) for (const z of [-4.6, 0, 4.6]) screw(bench, x, 0.668, z, 0.13);
  print(
    bench,
    0,
    0.668,
    -4.61,
    7.8,
    0.45,
    'S I S U    •    M E T A L W O R K    /    8.5.1',
    0.247,
  );
  const rule = texture(2120, 120, (c) => {
    c.drawImage(grain.image, 0, 0, 2120, 120);
    c.fillStyle = '#192331';
    c.font = 'bold 36px monospace';
    c.textAlign = 'center';
    for (let i = 0; i <= 400; i += 2) {
      const x = 60 + 5 * i;
      c.fillRect(x, 0, 2, i % 50 ? (i % 10 ? 22 : 42) : 61);
      if (!(i % 50)) c.fillText(i, x, 103);
    }
  });
  box(bench, chrome, 0, 0.713, 4.56, 10.71, 0.11, 0.71, 0.041);
  film(bench, mat(0xffffff, 0.32, 0.42, { map: rule }), 0, 0.775, 4.56, 10.6, 0.6);
  // A slotted angle section with real apertures through the web.
  function web(parent, material, length, wide, holes, r) {
    const p = new T.Shape(),
      a = wide / 2,
      b = length / 2,
      c = 0.09;
    p.moveTo(-a, -b + c);
    p.quadraticCurveTo(-a, -b, -a + c, -b);
    p.lineTo(a - c, -b);
    p.quadraticCurveTo(a, -b, a, -b + c);
    p.lineTo(a, b - c);
    p.quadraticCurveTo(a, b, a - c, b);
    p.lineTo(-a + c, b);
    p.quadraticCurveTo(-a, b, -a, b - c);
    p.closePath();
    for (const y of holes) {
      const h = new T.Path();
      h.absarc(0, y, r, 0, 2 * pi, true);
      p.holes.push(h);
    }
    const piece = mesh(
      parent,
      new T.ExtrudeGeometry(p, {
        depth: 0.094,
        bevelSize: 0.016,
        bevelThickness: 0.016,
        bevelSegments: 3,
        curveSegments: 24,
      }),
      material,
      0,
      0,
      -0.047,
    );
    return piece;
  }
  const holes = centres.map((x) => x * u - D / 2);
  const pair = group(bench);
  const pieces = [-1, 1].map((side) => {
    const g = group(pair, side * 1.07, 1, 0);
    const plate = web(g, steel, D, 0.94, holes, 0.19);
    plate.rotation.x = pi / 2;
    box(g, slate, side * 0.495, 0.31, 0, 0.1, 0.72, D, 0.04);
    for (const z of holes) ring(g, brass, 0, 0.064, z, 0.217, 0.025);
    box(g, amber, 0, 0.1, -D / 2 + 0.044, 0.97, 0.04, 0.081);
    print(g, 0, 0.09, 1.38, 0.58, 0.5, side < 0 ? 'L' : 'R', 0.33, '#143446');
    return g;
  });
  box(pair, brass, 0, 0.91, -D / 2 - 0.175, 5.39, 0.21, 0.28, 0.04);
  for (const x of [-2.38, 2.38]) screw(pair, x, 1.034, -D / 2 - 0.175);
  for (const z of holes) {
    for (const x of [-3.6, 3.6]) box(pair, amber, x, 0.77, z, 3.66, 0.016, 0.045);
    box(pair, amber, 0, 0.77, z, 1.12, 0.016, 0.045);
  }
  const rack = group(scene);
  const faces = [-1, 1].map((side, i) => {
    const g = group(rack, (side * W) / 2, 0, -D / 2);
    const foot = group(g, 0, 2.41, 0);
    web(foot, paint, 3.21, 0.92, [-1.01, 1.01], 0.154);
    const screws = group(foot);
    for (const y of [-1.01, 1.01]) {
      const nut = front(screws, 0, y, 0.085);
      ring(nut, chrome, 0, 0, 0, 0.202, 0.032);
      bolt(nut, 0, 0.035, 0, 0.18);
    }
    const arm = group(g);
    const rail = group(arm, 0, 1.24, D / 2);
    const piece = web(rail, paint, D + 0.38, 0.96, holes, 0.203);
    piece.rotation.order = 'ZXY';
    piece.rotation.x = pi / 2;
    piece.rotation.z = pi / 2;
    box(rail, teal, -side * 0.358, -0.453, 0, 0.8, 0.116, D + 0.35, 0.048);
    box(rail, steel, -side * 0.702, -0.38, 0, 0.081, 0.093, D + 0.31, 0.036);
    const brace = new T.Shape();
    brace.moveTo(0, 0);
    brace.lineTo(1.55, 0);
    brace.lineTo(0, 1.42);
    brace.closePath();
    const gusset = mesh(
      arm,
      new T.ExtrudeGeometry(brace, {
        depth: 0.13,
        bevelSize: 0.034,
        bevelThickness: 0.024,
        bevelSegments: 3,
      }),
      teal,
      -side * 0.31,
      1.68,
      0.081,
    );
    gusset.rotation.y = -pi / 2;
    for (const y of [0, 0.39, 0.78]) {
      const nut = group(arm, -side * 0.304, 1.887 + y, 0.27);
      nut.rotation.z = (side * pi) / 2;
      cyl(nut, brass, 0, 0.11, 0, 0.072, 0.073);
    }
    const marker = group(g, 0, 4.21, 0);
    marker.userData.pick = 'face' + i;
    const lamp = cyl(marker, amber, 0, 0, 0, 0.431, 0.15);
    print(marker, 0, 0.09, 0, 0.57, 0.54, i ? 'R' : 'L', 0.37, '#12252d');
    return { g, foot, screws, arm, marker, lamp };
  });
  const hidden = mat(0, 0, 1, { transparent: true, opacity: 0, depthWrite: false });
  const spans = holes.map((z, i) => {
    const g = group(rack, 0, 1.24, z);
    g.userData.pick = 'rod' + i;
    const tube = group(g);
    cyl(tube, polished, 0, 0, 0, 0.173, W + 0.35, 64).rotation.z = pi / 2;
    for (const side of [-1, 1]) {
      const nut = group(tube, (side * W) / 2, 0, 0);
      nut.rotation.z = (-side * pi) / 2;
      cyl(nut, brass, 0, 0, 0, 0.267, 0.21);
      ring(nut, chrome, 0, 0.102, 0, 0.194, 0.03);
      cyl(nut, graphite, 0, 0.155, 0, 0.151, 0.104, 6);
      cyl(nut, edge, 0, 0.209, 0, 0.079, 0.012, 6);
      for (const p of [0.186, 0.245, 0.305]) ring(nut, slate, 0, -p, 0, 0.173, 0.013);
    }
    const target = group(g);
    for (let j = -8; j <= 8; j++) box(target, amber, j * 0.445, 0, 0, 0.26, 0.038, 0.051);
    const tag = group(g, 0, 0.297, 0);
    const light = cyl(tag, amber, 0, 0, 0, 0.393, 0.133);
    print(tag, 0, 0.084, 0, 0.5, 0.48, '' + (i + 1), 0.357, '#183134');
    const hit = box(tag, hidden, 0, 0, 0, W, 0.46, 1.19);
    hit.castShadow = false;
    return { g, tube, target, tag, light };
  });
  const tapes = group(rack);
  const strips = [orange, mint].map((m, i) => {
    const p = group(tapes, 0, 1.91 + i * 0.05, 0);
    box(p, m, 0, 0, 0, 1, 0.026, 0.071);
    return p;
  });
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      const label = x === z ? 1 : 0;
      const g = group(tapes, (x * W) / 2, z < 0 ? 4.1 : 2.04, (z * D) / 2);
      cyl(g, label ? mint : orange, 0, 0, 0, 0.253, 0.08);
      print(g, 0, 0.054, 0, 0.38, 0.38, label ? 'B' : 'A', 0.31, '#122a33');
    }
  print(tapes, 0, 0.79, 3.77, 3, 0.45, '400 mm', 0.32);
  print(tapes, -5.244, 0.78, 0, 2, 0.45, '300 mm', 0.31).rotation.z = pi / 2;
  const probe = group(bench);
  box(probe, steel, 0, 3.69, -D / 2 - 0.213, 10.5, 0.7, 0.29, 0.058);
  for (let i = -24; i <= 24; i++)
    box(probe, black, i * 0.2, 4.044, -D / 2 - 0.158, 0.017, 0.012, i % 5 ? 0.106 : 0.216);
  const gapLight = box(probe, orange, W / 2, 4.035, -D / 2 + 0.1, 0.78, 0.029, 0.3, 0.01);
  controls.minAzimuthAngle = -1.08;
  controls.maxAzimuthAngle = 1.08;
  const cam = benchCamera(host, st, [], pick, (k) => {
    if (k === 'top') return [[0, 1, 0], [0, 20, 0.001], 0.96];
    if (k === 'detail') {
      if (layout(s).gap) return [[2.43, 3.85, -2.8], [0, 20, 1], 1.84];
      return [[-3, 1.5, -1.28], [7, 15, 11], 1.72];
    }
    return layout(s).wall
      ? [[0, 1.94, -0.44], [7.4, 11, 19], 0.91]
      : [[0, 1.46, 0], [4, 18, 13], 0.94];
  });
  let raf,
    prior = s.stage;
  const starts = [0, 0, 0];
  function update() {
    const f = layout(s),
      k = s.stage,
      placing = k === 'rods';
    bench.visible = !f.wall;
    wall.visible = f.wall;
    rack.visible = !f.match;
    pair.visible = f.match;
    pieces[1].position.z = s.offset * u;
    probe.visible = f.gap;
    gapLight.visible = s.checked[1];
    tapes.visible = f.measure;
    const dx = f.shift * u,
      dz = f.run * u;
    faces.forEach(({ g, arm, foot, marker, lamp, screws }, i) => {
      g.position.x = (i ? 1 : -1) * (W / 2 + Math.min(1, f.spread * 3) * 0.95);
      arm.rotation.y = Math.atan2(dx, dz);
      screws.visible = f.wall && !f.spread;
      foot.rotation.x = i && f.gap ? 0.15 : 0;
      marker.visible = f.gap;
      marker.position.z = 1.1;
      lamp.material = s.checked[i] ? (i ? orange : mint) : amber;
    });
    strips.forEach((p, i) => {
      p.position.set(dx / 2, 1.93 + i * 0.044, (dz - D) / 2);
      const x = dx + (i ? W : -W);
      p.scale.x = Math.hypot(x, dz);
      p.rotation.y = -Math.atan2(dz, x);
    });
    tapes.children.slice(2, 6).forEach((g, i) => {
      const front = i % 2;
      g.position.x = ((i < 2 ? -1 : 1) * W) / 2 + front * dx;
      g.position.z = -D / 2 + front * dz;
    });
    let moving = false;
    spans.forEach(({ g, tube, target, tag, light }, i) => {
      const filled = s.rods[i],
        fraction = centres[i] / depth;
      g.position.set(dx * fraction, 1.24, -D / 2 + dz * fraction);
      tube.visible = !placing || filled;
      tag.visible = placing;
      target.visible = placing && !filled;
      light.material = filled ? mint : amber;
      if (
        placing &&
        filled &&
        !starts[i] &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        starts[i] = performance.now();
        moving = true;
      }
      if (!placing || !filled) starts[i] = 0;
      tube.position.y = Math.max(0, (f.spread - 0.33) / 0.67) * (1.8 + i * 0.3);
      if (!placing || !filled) tube.position.x = 0;
    });
    if (moving || prior !== k) {
      cancelAnimationFrame(raf);
      if (moving) {
        const tick = (now) => {
          let active = false;
          spans.forEach(({ tube }, i) => {
            const left = starts[i] ? Math.max(0, Math.min(1, 1 - (now - starts[i]) / 450)) : 0;
            tube.position.x = -W * left * left;
            active ||= left > 0;
          });
          cam.paint();
          if (active) raf = requestAnimationFrame(tick);
        };
        raf = requestAnimationFrame(tick);
      }
    }
    prior = k;
    st.cam.updateMatrixWorld();
    scene.updateMatrixWorld();
    cam.paint();
  }
  return {
    ...cam,
    update,
    dispose() {
      cancelAnimationFrame(raf);
      cam.dispose();
    },
  };
}
