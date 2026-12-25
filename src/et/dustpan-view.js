import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { layout } from './dustpan-state.js';

export function dustpanView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    cyl,
    mat,
    film,
    texture,
    print,
    shadow,
    screw,
    chrome,
    graphite,
    edge,
    amber,
    rubber,
    brass,
    ring,
  } = st;
  const rad = Math.PI / 180,
    mm = 0.035,
    half = 100 * mm,
    wall = 40 * mm,
    back = -1.65,
    front = 3.55;
  const enamel = mat(0x087171, 0.33, 0.36),
    dark = mat(0x153c41, 0.24, 0.44),
    orange = mat(0xfe632a, 0.11, 0.39),
    mint = mat(0x38efbf, 0.2, 0.42, { emissive: 0x097452 }),
    steel = mat(0xe6eff5, 0.66, 0.24);
  const grain = texture(1024, 512, (c, w, h) => {
    c.fillStyle = '#c1cfd6';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 14000; i++) {
      c.fillStyle = i % 2 ? '#ffffff64' : '#2e485a26';
      c.fillRect(Math.random() * (w + 200) - 200, Math.random() * h, Math.random() * 215, 0.7);
    }
  });
  const metal = mat(0xffffff, 0.48, 0.34, { map: grain, bumpMap: grain, bumpScale: 0.005 });
  const flat = mat(0xffebbd, 0.02, 0.73);
  const deck = group(scene);
  shadow(deck, 0, 0.005, 0, 17, 16);
  box(deck, rubber, 0, 0.17, 0, 12.86, 0.31, 11.95, 0.15);
  box(deck, enamel, 0, 0.36, 0, 12.95, 0.27, 12.02, 0.125);
  box(deck, edge, 0, 0.5, 0, 12.1, 0.07, 11.4, 0.03);
  const grid = texture(2048, 1900, (c, w, h) => {
    c.fillStyle = '#203338';
    c.fillRect(0, 0, w, h);
    c.translate(w / 2, h / 2);
    const pitch = (w / 12) * 10 * mm;
    for (let i = -17; i <= 17; i++) {
      c.fillStyle = i === 0 ? '#96c4be88' : i % 5 ? '#46616666' : '#60898e77';
      c.fillRect(i * pitch, -h / 2, 1.5, h);
      c.fillRect(-w / 2, i * pitch, w, 1.5);
    }
  });
  film(deck, mat(0xffffff, 0, 0.87, { map: grid }), 0, 0.54, 0, 12, 11.3);
  for (const x of [-6.22, 6.22]) for (const z of [-5.53, 0, 5.53]) screw(deck, x, 0.5, z, 0.125);
  print(deck, -3.59, 0.555, -5.15, 4, 0.34, 'S I S U    /    M E T A L W O R K', 0.212);
  print(deck, 4.44, 0.555, -5.15, 2.4, 0.34, 'ET   •   8.5.3', 0.22, '#ffca64');
  const ruler = texture(3200, 165, (c, w, h) => {
    c.fillStyle = '#c9d3d5';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#152831';
    c.textAlign = 'center';
    c.font = 'bold 51px monospace';
    for (let i = 0; i <= 300; i++) {
      const x = 100 + i * 10;
      c.fillRect(x, 0, i % 10 ? 2 : 4, i % 10 ? (i % 5 ? 27 : 49) : 76);
      if (i % 20 === 10) c.fillText(i - 10, x, 140);
    }
  });
  film(deck, mat(0xffffff, 0.32, 0.47, { map: ruler }), 0, 0.55, 5.14, 320 * mm, 0.58);
  const pan = group(deck, 0, 0.575, 0);
  const surfaces = [];
  function sheet(p, x, z, w, d) {
    const a = box(p, metal, x, 0, z, w, 0.052, d, 0.019);
    surfaces.push(a);
    return a;
  }
  const lip = group(pan, 0, 0, front - 0.7);
  sheet(pan, 0, (front - 0.7 + back) / 2, 2 * half, front - 0.7 - back);
  sheet(lip, 0, 0.35, 2 * half, 0.7);
  box(lip, steel, 0, 0.004, 0.676, 7.01, 0.057, 0.063, 0.022);
  const ribs = group(pan);
  for (const x of [-2.51, 2.51]) {
    box(ribs, steel, x, 0.03, 0.55, 0.17, 0.073, 3.45, 0.036);
    box(ribs, chrome, x, 0.039, 0.55, 0.092, 0.074, 3.41, 0.036);
  }
  const rear = group(pan, 0, 0, back);
  sheet(rear, 0, -wall / 2, 7.14, wall);
  const rearHem = box(rear, steel, 0, 0.018, -wall, 7.15, 0.085, 0.09, 0.04);
  const hatching = texture(128, 256, (c, w, h) => {
    c.fillStyle = '#bf3825';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ff9b66';
    c.rotate(0.52);
    for (let i = -10; i < 10; i++) c.fillRect(i * 40, -130, 16, 520);
  });
  const wasteMat = mat(0xffffff, 0, 0.65, { map: hatching });
  const marks = group(pan);
  const dimension = group(pan, 0, 0.04, 4.01);
  const arrow = box(dimension, amber, 0, 0, 0, 1, 0.03, 0.044);
  const bead = [];
  const wings = [-1, 1].map((dir, i) => {
    const side = group(pan, dir * half, 0, back);
    sheet(side, (dir * wall) / 2, 2.25, wall, 4.5);
    const hem = box(side, steel, dir * wall, 0.016, 2.25, 0.096, 0.086, 4.5, 0.04);
    const tab = group(rear, dir * 3.57, 0, 0);
    const flap = box(tab, brass, dir * 0.39, 0, -0.7, 0.78, 0.056, 1.4, 0.026);
    const waste = box(pan, wasteMat, dir * 4.625, 0, back - 0.7, 0.55, 0.053, 1.4);
    waste.userData.pick = 'waste' + i;
    const pin = group(pan, dir * 3.612, 0.7, back + 0.39);
    pin.rotation.z = (-dir * Math.PI) / 2;
    cyl(pin, chrome, 0, 0, 0, 0.182, 0.054);
    cyl(pin, steel, 0, 0.04, 0, 0.131, 0.07);
    cyl(pin, graphite, 0, 0.077, 0, 0.044, 0.009);
    const port = group(pan, dir * 3.5, 0.7, back + 0.39);
    // A screen-facing target stays round even when the wall is edge-on.
    const badge = texture(128, 128, (c) => {
      c.translate(64, 64);
      c.beginPath();
      c.arc(0, 0, 58, 0, 2 * Math.PI);
      c.fillStyle = '#08634f';
      c.fill();
      c.strokeStyle = '#69ffd2';
      c.lineWidth = 9;
      c.stroke();
      c.fillStyle = '#ffffff';
      c.fillRect(-26, -5, 52, 10);
      c.fillRect(-5, -26, 10, 52);
    });
    const sprite = new T.Sprite(
      st.keep(new T.SpriteMaterial({ map: badge, depthTest: false, depthWrite: false })),
    );
    sprite.scale.setScalar(0.84);
    sprite.renderOrder = 4;
    port.add(sprite);
    port.userData.pick = 'rivet' + i;
    const head = group(pan, dir * 3.46, 0.7, back + 0.39);
    head.rotation.z = (dir * Math.PI) / 2;
    cyl(head, chrome, 0, 0, 0, 0.147, 0.06);
    cyl(head, steel, 0, 0.042, 0, 0.099, 0.065);
    for (let j = 0; j < 14; j++)
      box(marks, enamel, dir * half, 0.035, back + 0.12 + j * 0.323, 0.038, 0.012, 0.188);
    print(marks, dir * 4.18, 0.038, 0.45, 1.1, 0.5, '40', 0.33, '#1a4146');
    const tick = box(dimension, orange, 0, 0, 0, 0.078, 0.06, 0.42, 0.025);
    bead.push(tick);
    return { side, hem, tab, flap, waste, pin, port, head };
  });
  for (let i = 0; i < 21; i++)
    box(marks, enamel, -3.33 + i * 0.333, 0.035, back, 0.195, 0.012, 0.038);
  print(marks, 0, 0.038, 0.45, 4, 0.55, '200 mm', 0.4, '#1a4146');
  print(marks, 0, 0.038, back - 0.71, 4, 0.47, '40 mm', 0.28, '#1a4146');
  const handle = group(pan, 0, 0.84, back - 0.082);
  box(handle, enamel, 0, 0, 0, 1.84, 0.79, 0.14, 0.069);
  for (const x of [-0.68, 0.68]) {
    const fixing = group(handle, x, 0, 0);
    fixing.rotation.x = Math.PI / 2;
    screw(fixing, 0, 0.14, 0, 0.116);
  }
  const shaft = group(handle, 0, 0, 0);
  shaft.rotation.x = -1.27;
  cyl(shaft, steel, 0, 0.5, 0, 0.218, 1.13);
  cyl(shaft, chrome, 0, 0.23, 0, 0.323, 0.28);
  cyl(shaft, orange, 0, 0.93, 0, 0.34, 0.13);
  cyl(shaft, enamel, 0, 2.02, 0, 0.332, 2.1);
  for (let i = 0; i < 12; i++) ring(shaft, dark, 0, 1.23 + 0.138 * i, 0, 0.326, 0.022);
  cyl(shaft, orange, 0, 3.05, 0, 0.335, 0.085);
  cyl(shaft, rubber, 0, 3.17, 0, 0.343, 0.167);
  ring(shaft, steel, 0, 3.456, 0, 0.272, 0.058).rotation.set(0, 0, 0);
  const axis = group(pan);
  for (let j = 0; j < 17; j++) box(axis, mint, 0, 0.055, -1.48 + j * 0.26, 0.045, 0.026, 0.15);
  const dust = group(deck);
  const specks = Array.from({ length: 45 }, (_, i) => {
    const x = 2 * Math.sin(i * 39.1),
      z = 3.95 + 0.29 * Math.cos(i * 9.2);
    const dot = cyl(dust, i % 3 ? amber : orange, x, 0.57, z, 0.037 + (i % 4) * 0.009, 0.021, 7);
    return { dot, z };
  });
  const brush = group(dust);
  box(brush, dark, 0, 1.05, 0, 4.5, 0.36, 0.42, 0.063);
  box(brush, orange, 0, 1.23, 0, 4.54, 0.12, 0.46, 0.055);
  for (let i = 0; i < 52; i++)
    box(brush, i % 3 ? graphite : rubber, -2.18 + i * 0.085, 0.742, 0, 0.076, 0.39, 0.24);

  function pose(mode) {
    if (mode === 'top') return [[0, 0.68, 0], [0, 18, 0.01], 0.898];
    if (mode === 'detail') {
      if (s.stage === 'sweep') return [[0, 0.72, 3.47], [8, 5, 14], 1.64];
      if (s.stage === 'handle') return [[0, 1.57, -2.57], [0, 13, 8], 1.62];
      return [[0, 1.1, -1.48], [0, 11, 15], 1.46];
    }
    if (s.stage === 'join') return [[0, 1.08, -0.68], [0, 13, 15], 1.31];
    if (s.stage === 'sweep') return [[0, 0.71, 1.2], [10, 12, 16], 1.03];
    return [[0, 0.88, 0], [8, 15, 14], 0.875];
  }
  const cam = benchCamera(host, st, [], pick, pose);
  let frame,
    lastSweep = 0;
  function drawSweep(t, f) {
    // The bristles push loose particles until they reach the lip. A raised
    // edge intercepts the brush but lets fine grains travel underneath.
    const reach = 5.12 - (f.gap ? 1.39 : 3.06) * Math.min(1, t / 0.86);
    brush.position.z = reach;
    brush.position.y = (!f.gap && reach < 3.72 ? 0.063 : 0) + Math.max(0, t - 0.86) * 3.8;
    for (const { dot, z } of specks) {
      const scatter = (z - 3.66) * 0.28;
      const drift = f.gap ? Math.max(0, t - 0.77) * 1.53 : 0;
      dot.position.z = Math.min(z, reach - 0.195 - scatter - drift);
      dot.position.y = dot.position.z < 3.56 && !f.gap ? 0.615 : 0.554;
    }
    brush.visible = t < 1;
    cam.paint();
  }
  function update() {
    const f = layout(s);
    for (const obj of surfaces) obj.material = f.pattern ? flat : metal;
    ribs.visible = rearHem.visible = !f.pattern;
    marks.visible = f.pattern;
    dimension.visible = s.stage === 'width';
    arrow.scale.x = s.width * mm;
    bead.forEach((obj, i) => (obj.position.x = ((i ? 1 : -1) * s.width * mm) / 2));
    rear.rotation.x = f.rear * rad;
    lip.rotation.x = -Math.asin((f.gap * mm) / 0.7);
    for (const [i, w] of wings.entries()) {
      const dir = i ? 1 : -1;
      w.side.rotation.z = dir * f.side * rad;
      w.tab.rotation.z = dir * f.tab * rad;
      w.hem.visible = !f.pattern;
      w.waste.visible = f.pattern && !s.cut[i];
      w.flap.userData.pick = s.stage === 'trim' ? 'tab' + i : null;
      w.port.visible = s.stage === 'join' && !s.rivets[i];
      w.head.visible = w.pin.visible = f.rivets[i];
    }
    handle.visible = f.handle;
    handle.position.x = f.offset * mm;
    axis.visible = s.stage === 'handle';
    dust.visible = s.stage === 'sweep';
    if (!s.swept || !dust.visible) {
      cancelAnimationFrame(frame);
      drawSweep(0, f);
    } else if (s.sweepCount !== lastSweep) {
      cancelAnimationFrame(frame);
      const start = performance.now();
      const run = (now) => {
        const t = Math.min(1, (now - start) / 820);
        drawSweep(t, f);
        if (t < 1) frame = requestAnimationFrame(run);
      };
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) drawSweep(1, f);
      else frame = requestAnimationFrame(run);
    }
    lastSweep = s.sweepCount;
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
