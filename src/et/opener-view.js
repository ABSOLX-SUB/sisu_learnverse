import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { contours, marks, layout } from './opener-state.js';

export function openerView(host, pick, s) {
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
  const enamel = mat(0x13575b, 0.34, 0.32),
    mint = mat(0x38ebc4, 0.17, 0.35, { emissive: 0x064836 }),
    red = mat(0xba291c, 0.38, 0.27);
  const brush = texture(1024, 512, (c, w, h) => {
    const gradient = c.createLinearGradient(0, 0, w, h);
    ['#a1aab1', '#f4f7ff', '#aab5bc', '#e6eaec', '#a9afb2'].forEach((a, i) =>
      gradient.addColorStop(i / 4, a),
    );
    c.fillStyle = gradient;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 7000; i++) {
      c.fillStyle = i % 2 ? '#ffffff20' : '#16243212';
      c.fillRect(Math.random() * 1200 - 200, Math.random() * h, Math.random() * 250, 0.7);
    }
  });
  const steel = mat(0xffffff, 0.52, 0.35, { map: brush, bumpMap: brush, bumpScale: 0.009 });
  const base = group(scene);
  shadow(base, 0, 0.01, 0, 19, 15);
  box(base, rubber, 0, 0.21, 0, 13.3, 0.38, 11, 0.18);
  box(base, enamel, 0, 0.48, 0, 13.4, 0.32, 11.1, 0.14);
  box(base, black, 0, 0.68, 0, 11.9, 0.12, 6.3, 0.06);
  box(base, graphite, 0, 0.715, 0, 11.7, 0.06, 6.08, 0.03);
  for (const x of [-6.26, 6.26]) {
    for (const z of [-5, 0, 5]) screw(base, x, 0.65, z, 0.15);
    for (const z of [-2.1, 2.1]) {
      box(base, brass, x, 0.72, z, 0.44, 0.21, 0.8, 0.05);
      screw(base, x, 0.83, z);
    }
  }
  box(base, trim, 0, 0.74, -4, 11.6, 0.19, 1.12, 0.06);
  const scale = texture(2320, 224, (c) => {
    c.drawImage(brush.image, 0, 0, 2320, 224);
    c.fillStyle = '#172029';
    c.font = 'bold 46px monospace';
    c.textAlign = 'center';
    for (let i = 0; i <= 100; i++) {
      const x = 160 + i * 20;
      c.fillRect(x - 1, 224, 3, i % 10 ? (i % 5 ? -46 : -76) : -101);
      if (!(i % 10)) c.fillText(i, x, 94);
    }
    c.fillText('mm', 2250, 120);
  });
  film(base, mat(0xffffff, 0.34, 0.47, { map: scale }), 0, 0.842, -4, 11.53, 1.08);
  print(
    base,
    0,
    0.655,
    -4.99,
    9,
    0.55,
    'S I S U    /    M E T A L W O R K      •      8.3.1',
    0.26,
  );
  const blank = group(base);
  box(blank, steel, 0, 0.875, 0, 10.2, 0.26, 5.2, 0.022);
  const rails = [
    [0, -2.78, 10.4, 0.32],
    [5.31, 0, 0.32, 5.28],
    [0, 2.78, 10.4, 0.32],
    [-5.31, 0, 0.32, 5.28],
  ].map(([x, z, w, d], i) => {
    const g = group(blank, x, 1, z);
    g.userData.pick = 'edge' + i;
    const bar = box(g, amber, 0, 0, 0, w, 0.13, d, 0.055);
    cyl(g, black, 0, 0.06, 0, 0.315, 0.09);
    print(g, 0, 0.116, 0, 0.42, 0.38, 'ABCD'[i], 0.31);
    const hit = box(
      g,
      mat(0, 0, 1, { transparent: true, opacity: 0, depthWrite: false }),
      0,
      0,
      0,
      Math.max(w, 1.1),
      0.5,
      Math.max(d, 1.1),
    );
    hit.castShadow = false;
    return { g, bar };
  });
  const stencil = group(blank);
  const drawing = texture(2040, 1040, (c) => {
    c.translate(1020, 520);
    c.scale(20, 20);
    function trace() {
      for (const path of contours) {
        c.moveTo(...path[0]);
        for (const p of path.slice(1)) c.lineTo(...p);
        c.closePath();
      }
    }
    c.save();
    c.beginPath();
    c.rect(-51, -26, 102, 52);
    trace();
    c.clip('evenodd');
    c.fillStyle = '#ba491330';
    c.fillRect(-51, -26, 102, 52);
    c.beginPath();
    for (let i = -80; i < 81; i += 2) {
      c.moveTo(i, -26);
      c.lineTo(i + 52, 26);
    }
    c.lineWidth = 0.23;
    c.strokeStyle = '#9f3814';
    c.stroke();
    c.restore();
    c.beginPath();
    trace();
    c.lineWidth = 0.52;
    c.strokeStyle = '#063846';
    c.stroke();
    c.setLineDash([2, 0.6, 0.4, 0.6]);
    c.lineWidth = 0.24;
    c.beginPath();
    c.moveTo(-51, 0);
    c.lineTo(51, 0);
    for (const x of marks) {
      c.moveTo(x, -26);
      c.lineTo(x, 26);
    }
    c.stroke();
  });
  film(
    stencil,
    mat(0xffffff, 0, 0.75, { map: drawing, transparent: true, depthWrite: false }),
    0,
    1.02,
    0,
    10.2,
    5.2,
  );
  const pins = marks.map((x, i) => {
    const g = group(blank, x / 10, 1.05, 0);
    g.userData.pick = 'pin' + i;
    cyl(g, black, 0, 0, 0, 0.47, 0.035);
    ring(g, amber, 0, 0.03, 0, 0.43, 0.05);
    const pin = group(g);
    cyl(pin, chrome, 0, 0.32, 0, 0.205, 0.65);
    cyl(pin, brass, 0, 0.64, 0, 0.32, 0.22);
    cyl(pin, mint, 0, 0.758, 0, 0.24, 0.025);
    print(g, 0, 0.028, 0, 0.6, 0.6, '+', 0.6);
    return { g, pin };
  });
  // Extrude the same closed contours used to mark the sheet.
  const tool = group(base);
  const [outline, ...holes] = contours.map((path) =>
    path.map(([x, z]) => new T.Vector2(x / 10, z / 10)),
  );
  const shape = new T.Shape(outline);
  shape.holes = holes.map((path) => new T.Path(path));
  const keeper = mesh(
    blank,
    new T.ShapeGeometry(shape),
    mat(0, 0, 1, { transparent: true, opacity: 0, side: T.DoubleSide, depthWrite: false }),
    0,
    1.04,
    0,
  );
  keeper.rotation.x = pi / 2;
  keeper.castShadow = false;
  keeper.userData.pick = 'handle';
  const body = new T.ExtrudeGeometry(shape, {
    depth: 0.23,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 4,
  });
  const uv = body.attributes.uv;
  for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 10 + 0.5, 0.5 - uv.getY(i) / 5);
  mesh(tool, body, steel, 0, 0.99, 0).rotation.x = pi / 2;
  box(tool, enamel, 1.67, 1.008, 0, 3.28, 0.06, 1.4, 0.03);
  print(tool, 1.34, 1.042, 0, 2.22, 0.58, 'S I S U', 0.45);
  for (let i = 0; i < 5; i++) box(tool, black, 2.48 + i * 0.145, 1.046, 0, 0.056, 0.025, 1.1, 0.01);
  print(tool, -0.44, 1.012, 0, 0.75, 0.42, 'ET', 0.29, '#18373c');
  const burr = group(tool, 2.83, 1, 1);
  for (let i = 0; i < 18; i++)
    mesh(
      burr,
      new T.ConeGeometry(0.082, 0.13 + 0.08 * Math.sin(i * 8), 4),
      i % 2 ? amber : brass,
      -i * 0.14,
      0.015,
      0.018,
    );
  const cap = group(base);
  cyl(cap, red, 0, 0.25, 0, 1.245, 0.48, 84);
  ring(cap, red, 0, 0.446, 0, 1.19, 0.074);
  for (let i = 0; i < 21; i++) {
    const r = group(cap);
    r.rotation.y = (i * 2 * pi) / 21;
    box(r, red, 1.233, 0.193, 0, 0.163, 0.41, 0.16, 0.071).rotation.z = 0.2;
  }
  ring(cap, brass, 0, 0.5, 0, 1.04, 0.024);
  ring(cap, brass, 0, 0.5, 0, 0.96, 0.012);
  print(cap, 0, 0.506, 0, 1.4, 1.42, 'S', 1.38, '#fff6d2');
  ring(base, rubber, -4, 0.68, 4.08, 1.33, 0.065);
  print(base, -4, 0.655, 4.08, 2.2, 0.52, 'Ø 26 mm', 0.31);
  const file = group(base);
  box(file, chrome, -1.59, 0, 0, 4.36, 0.2, 0.81, 0.055);
  const teeth = texture(1024, 192, (c) => {
    c.fillStyle = '#6c7379';
    c.fillRect(0, 0, 1024, 192);
    for (const a of [-1, 1])
      for (let i = -240; i < 1300; i += 12) {
        c.beginPath();
        c.moveTo(i, 0);
        c.lineTo(i + 192 * a, 192);
        c.lineWidth = 5;
        c.strokeStyle = '#343a42';
        c.stroke();
        c.lineWidth = 2;
        c.strokeStyle = '#dce2e5';
        c.stroke();
      }
  });
  film(
    file,
    mat(0xffffff, 0.47, 0.51, { map: teeth, bumpMap: teeth, bumpScale: 0.04 }),
    -1.62,
    0.105,
    0,
    4.09,
    0.73,
  );
  box(file, rubber, 2, 0, 0, 3.38, 0.6, 0.94, 0.28);
  box(file, amber, 2.32, 0, 0, 2.78, 0.65, 1.12, 0.32);
  for (let i = 0; i < 9; i++) box(file, rubber, 1.26 + i * 0.23, 0, 0, 0.105, 0.69, 1.15, 0.05);
  box(file, brass, 0.43, 0, 0, 0.32, 0.58, 0.94, 0.13);
  const lever = group(tool);
  for (const [x, id, label] of [
    [-1.1, '', 'P'],
    [0.9, 'near', '20'],
    [3.4, 'far', '45'],
  ]) {
    const g = group(lever, x, 1.16, 0);
    g.userData.pick = id;
    cyl(g, id ? amber : mint, 0, 0, 0, 0.47, 0.1);
    print(g, 0, 0.06, 0, 0.78, 0.5, label, 0.39, '#14232a');
  }
  controls.minAzimuthAngle = -0.8;
  controls.maxAzimuthAngle = 0.8;
  const cam = benchCamera(host, st, [], pick, (k) =>
    k === 'top'
      ? [[0, 1, 0], [0, 20, 0.005], 0.96]
      : k === 'detail'
        ? [[-2.35, 1, 0], [0, 17, 7], 1.84]
        : [[0, 0.75, 0], [3, 16, 14], 0.94],
  );
  let frame, previous;
  function positionCap(f) {
    cap.position.set(-4 + 1.5 * f, 0.66 + 0.09 * f + Math.sin(pi * f) * 2, 4.08 * (1 - f));
    cam.paint();
  }
  function update() {
    const k = s.stage,
      { tool: made, template, offset, fitted, burr: rough } = layout(s);
    keeper.visible = k === 'waste';
    blank.userData.pick = keeper.visible ? 'scrap' : null;
    blank.visible = !made;
    tool.visible = made;
    stencil.visible = template;
    stencil.position.z = offset / 10;
    rails.forEach(({ g, bar }, i) => {
      g.visible = k === 'datum' || (k === 'margin' && i % 2 === 0);
      bar.material = s.edges.includes('edge' + i) ? mint : amber;
    });
    pins.forEach(({ g, pin }, i) => {
      g.visible = k === 'pins';
      pin.visible = s.pins.includes('pin' + i);
    });
    lever.visible = k === 'lever';
    burr.visible = rough && s.travel < 100;
    burr.scale.x = 1 - s.travel / 100;
    file.position.set(1.75, 1.06, 4.12);
    file.rotation.y = 0;
    if (k === 'finish' && s.travel < 100) {
      file.position.set(-2.64 + (2.4 * s.travel) / 100, 1.08, 3.23);
      file.rotation.y = (-5 * pi) / 6;
    }
    cap.userData.pick = k === 'fit' ? 'cap' : null;
    if (previous !== k) {
      cancelAnimationFrame(frame);
      if (
        previous === 'fit' &&
        k === 'inspect' &&
        !matchMedia('(prefers-reduced-motion: reduce)').matches
      ) {
        const start = performance.now();
        const move = (now) => {
          const f = Math.max(0, Math.min(1, (now - start) / 660));
          positionCap(f * f * (3 - 2 * f));
          if (f < 1) frame = requestAnimationFrame(move);
        };
        frame = requestAnimationFrame(move);
      } else positionCap(fitted ? 1 : 0);
      previous = k;
    }
    // A quick tap can arrive before the next render after switching views.
    st.cam.updateMatrixWorld();
    scene.updateMatrixWorld();
    cam.paint();
  }
  return {
    ...cam,
    update,
    dispose() {
      cancelAnimationFrame(frame);
      cam.dispose();
    },
  };
}
