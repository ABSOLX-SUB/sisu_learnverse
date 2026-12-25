import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { clarity, ntuA, ntuB, shown, poured, dosed } from './clear-state.js';
import { tint } from './clear-diagram.js';

const xJug = -6.3,
  xRaw = -3.3,
  xOut = -0.3,
  xB = 2.9,
  full = 1.25;
// Water clarification bench. A jug of cloudy water, a cloth filter over a beaker for
// portion A, a beaker with alum flocs for portion B, a balance and a turbidity meter.
export function clarifyBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, chrome, graphite, print, mat, texture, film, keep } = st;
  scene.background = new T.Color('#26343a');
  const white = mat(0xf2f4f1, 0.02, 0.32),
    teal = mat(0x0a7772, 0.3, 0.36),
    rubber = mat(0x20272b, 0, 0.8),
    clothMat = mat(0xe4d9b8, 0, 0.95),
    mud = mat(0x6b4a2c, 0, 0.95),
    alum = mat(0xf5f5f0, 0, 0.9);
  const glass = mat(0xd8eef2, 0.05, 0.06, { transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide });
  const floorGlass = mat(0xd8eef2, 0.05, 0.06, { transparent: true, opacity: 0.3, depthWrite: false });
  const floc = mat(0x4a321c, 0, 0.95);
  const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg);
  const tag = (x, z, label, pick, w = 1.5, plate = graphite, ink = '#ffdc81') => {
    const g = group(scene, x, 0.12, z);
    g.rotation.x = 0.5;
    g.userData.pick = pick;
    box(g, plate, 0, 0, 0, w, 0.1, 0.62, 0.04);
    print(g, 0, 0.06, 0, w - 0.1, 0.54, label, 0.3, ink);
  };
  // A beaker whose water level and colour can change.
  function beaker(x, z, pick, r = 1.05, h = 2.0) {
    const g = group(scene, x, 0, z);
    g.userData.pick = pick;
    shadow(g, 0, 0.006, 0, r * 3.2, r * 3.2);
    const shell = mesh(
      g,
      lathe([
        [r - 0.06, 0],
        [r, 0.08],
        [r, h - 0.1],
        [r + 0.08, h],
        [r - 0.05, h - 0.1],
        [r - 0.05, 0.12],
      ]),
      glass,
    );
    cyl(g, floorGlass, 0, 0.05, 0, r - 0.03, 0.1, 40).castShadow = false;
    shell.castShadow = false;
    shell.renderOrder = 3;
    const water = mat(0xa48052, 0, 0.14, { transparent: true, opacity: 0.86 });
    const liquid = cyl(g, water, 0, 0.11, 0, r - 0.07, 1, 40);
    liquid.castShadow = false;
    function fill(level, ntu) {
      liquid.visible = level > 0.01;
      liquid.scale.y = Math.max(level, 0.01);
      liquid.position.y = 0.11 + level / 2;
      water.color.set(tint(ntu));
      water.opacity = 0.62 + 0.3 * Math.min(1, ntu / clarity.start);
    }
    return { g, fill };
  }

  // One litre of cloudy water.
  const jug = beaker(xJug, -0.6, 'pour', 1.3, 2.9);
  box(jug.g, glass, 1.5, 1.9, 0, 0.16, 1.5, 0.3, 0.06).castShadow = false;
  tag(xJug, 1.25, '1 L', 'pour', 1.3);
  // Portion A: raw beaker, then a cloth filter over the receiving beaker.
  const raw = beaker(xRaw, 0, 'filter');
  tag(xRaw, 1.6, 'A', 'filter', 1.1);
  const out = beaker(xOut, 0, 'readA');
  const stand = group(scene, xOut, 0, 0);
  stand.userData.pick = 'filter';
  cyl(stand, chrome, 1.5, 1.9, -0.6, 0.07, 3.8, 16);
  box(stand, graphite, 1.5, 0.08, -0.6, 1.0, 0.16, 1.0, 0.05);
  box(stand, chrome, 0.75, 3.0, -0.3, 1.6, 0.08, 0.12, 0.03).rotation.y = 0.38;
  ring(stand, chrome, 0, 3.0, 0, 0.92, 0.04);
  const funnel = mesh(
    stand,
    lathe([
      [0.14, 2.3],
      [0.95, 3.05],
      [0.99, 3.05],
      [0.18, 2.28],
    ]),
    clothMat,
  );
  funnel.material.side = T.DoubleSide;
  cyl(stand, clothMat, 0, 3.07, 0, 1.06, 0.04, 40);
  const residue = cyl(stand, mud, 0, 3.1, 0, 0.8, 0.03, 32);
  const stream = cyl(stand, mat(0xa48052, 0, 0.2, { transparent: true, opacity: 0.8 }), 0, 1.3, 0, 0.045, 2.0, 12);
  stream.castShadow = false;
  tag(xOut, 1.6, 'CLOTH', 'readA', 1.9);
  // Portion B: alum flocs form, then settle to the bottom.
  const b = beaker(xB, 0, 'B');
  tag(xB, 1.6, 'B', 'B', 1.1);
  const flocs = group(b.g, 0, 0, 0);
  const spots = [];
  for (let i = 0; i < 46; i++) {
    const a = i * 2.4,
      r = 0.15 + ((i * 7) % 10) * 0.075,
      y = 0.3 + ((i * 13) % 17) * 0.055;
    const m = mesh(flocs, new T.SphereGeometry(0.05 + (i % 3) * 0.02, 8, 6), floc);
    m.castShadow = false;
    spots.push({ m, a, r, y });
  }
  const bed = cyl(b.g, floc, 0, 0.13, 0, 0.97, 1, 40);
  bed.castShadow = false;
  const rod = group(b.g, 0, 0, 0);
  cyl(rod, mat(0xdfeff2, 0.05, 0.1, { transparent: true, opacity: 0.7 }), 0.45, 1.5, 0, 0.05, 3.0, 12).rotation.z = -0.16;

  // Balance with a weighing boat of alum, and the alum jar behind it.
  const scale = group(scene, 6.3, 0, -0.2);
  scale.userData.pick = 'add';
  shadow(scale, 0, 0.006, 0, 4.6, 5);
  box(scale, white, 0, 0.3, 0, 3.0, 0.6, 3.6, 0.14);
  box(scale, graphite, 0, 0.62, 1.2, 2.5, 0.05, 0.8, 0.03);
  const readout = texture(520, 160, () => {});
  film(scale, keep(new T.MeshBasicMaterial({ map: readout })), 0, 0.655, 1.2, 2.4, 0.72);
  cyl(scale, chrome, 0, 0.66, -0.4, 1.15, 0.08, 48);
  cyl(scale, white, 0, 0.74, -0.4, 0.7, 0.06, 32);
  const heap = mesh(scale, new T.SphereGeometry(0.3, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), alum);
  heap.position.set(0, 0.77, -0.4);
  const jar = group(scene, 6.6, 0, -3.2);
  jar.userData.pick = 'add';
  shadow(jar, 0, 0.006, 0, 2.6, 2.6);
  cyl(jar, white, 0, 0.7, 0, 0.7, 1.4, 32);
  cyl(jar, teal, 0, 1.5, 0, 0.74, 0.24, 32);
  tag(6.6, -2.0, 'ALUM', 'add', 1.7);

  // Hand-held turbidity meter.
  const meter = group(scene, 0.9, 0.42, 4.5);
  meter.rotation.x = 0.4;
  meter.userData.pick = 'meter';
  shadow(scene, 0.9, 0.006, 4.5, 5.2, 4.4);
  box(meter, rubber, 0, -0.14, 0, 3.4, 0.6, 2.7, 0.18);
  box(meter, white, 0, 0.1, 0, 3.16, 0.3, 2.46, 0.12);
  const screen = texture(640, 360, () => {});
  film(meter, keep(new T.MeshBasicMaterial({ map: screen })), 0, 0.262, -0.1, 2.7, 1.5);
  print(meter, 0, 0.262, 0.95, 2.4, 0.34, 'TURBIDITY', 0.2, '#0a5f5a');

  const halo = ring(scene, mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 0, 0.02, 0, 1.35, 0.035);
  halo.castShadow = false;
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[xB - 1.4, 1.2, 0.4], [0, 7, 11], 1.75]
      : id === 'top'
        ? [[0, 0, 0.6], [0, 18, 0.01], 0.86]
        : [[0, 1.0, 0.6], [2.6, 10.6, 17], 0.92],
  );
  // Where the next action happens, by stage.
  const focus = { split: xJug, filter: xRaw, cloth: xOut, dose: 6.3, stir: xB, still: xB, settle: xB };
  function update(s) {
    const split = poured(s),
      a = ntuA(s),
      nb = ntuB(s);
    jug.fill(split ? 1.1 : 2.2, clarity.start);
    raw.fill(split ? full * (1 - s.f) : 0, clarity.start);
    out.fill(full * s.f * 0.98, a);
    b.fill(split ? full : 0, nb);
    residue.visible = s.f > 0;
    residue.scale.set(0.4 + 0.6 * s.f, 1, 0.4 + 0.6 * s.f);
    stream.visible = s.filtering && s.f < 1;
    stream.material.color.set(tint(a));
    // Flocs swirl while stirring, then sink as the water settles.
    const made = dosed(s),
      spin = s.m * 9,
      sink = s.p;
    flocs.visible = made && s.m > 0.15;
    for (const f of spots) {
      const y = f.y + (0.2 + (f.y % 0.08) - f.y) * Math.min(1, sink * 1.15);
      f.m.position.set(Math.cos(f.a + spin) * f.r, y, Math.sin(f.a + spin) * f.r);
    }
    bed.visible = sink > 0.02;
    bed.scale.y = Math.max(0.01, 0.26 * sink);
    bed.position.y = 0.11 + 0.13 * sink;
    rod.visible = s.stage === 'stir';
    rod.rotation.y = spin * 2.4;
    heap.visible = s.stage === 'dose';
    heap.scale.setScalar(0.35 + s.mass / 8);
    const x = focus[s.stage];
    halo.visible = x !== undefined;
    if (halo.visible) halo.position.set(x, 0.02, x === xJug ? -0.6 : x === 6.3 ? -0.6 : 0);
    let c = readout.image.getContext('2d');
    c.fillStyle = '#0a1d16';
    c.fillRect(0, 0, 520, 160);
    c.fillStyle = '#8df5b9';
    c.font = 'bold 112px monospace';
    c.textAlign = 'right';
    c.fillText((s.stage === 'dose' ? s.mass : 0).toFixed(1) + ' mg', 500, 120);
    readout.needsUpdate = true;
    c = screen.image.getContext('2d');
    c.fillStyle = '#071a1e';
    c.fillRect(0, 0, 640, 360);
    c.fillStyle = '#9fc2c0';
    c.font = 'bold 48px Arial';
    c.textAlign = 'left';
    c.fillText(s.read === 'start' ? 'START' : 'SAMPLE ' + s.read, 30, 70);
    c.textAlign = 'right';
    c.fillText('NTU', 610, 330);
    c.fillStyle = '#76f5d1';
    c.font = 'bold 210px monospace';
    c.fillText(String(shown(s)), 610, 262);
    screen.needsUpdate = true;
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
