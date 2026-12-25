import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { reading } from './density-state.js';

const pan = [-2.2, 1.0, 0.0],
  rest = [1.9, 0.14, 2.3];
// Particle density bench. A top-pan balance, a stoppered density bottle, dry soil,
// a wash bottle, a vacuum jar for removing trapped air, a cloth and a waste beaker.
export function densityBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, chrome, graphite, paper, print, mat } = st;
  const { texture, film, keep } = st;
  scene.background = new T.Color('#26343a');
  const white = mat(0xf2f4f1, 0.02, 0.32),
    enamel = mat(0xe9ece6, 0.05, 0.34),
    teal = mat(0x0a7772, 0.3, 0.36),
    board = mat(0x8a5b34, 0.05, 0.62),
    cork = mat(0xa9824f, 0, 0.9),
    soilMat = mat(0x6b4a2c, 0, 0.95),
    cloth = mat(0xe4d9b8, 0, 0.95),
    water = mat(0x9fd9ee, 0, 0.12, { transparent: true, opacity: 0.78 }),
    drop = mat(0xbfe9f7, 0.1, 0.05, { transparent: true, opacity: 0.85 }),
    bubble = mat(0xffffff, 0, 0.1, { transparent: true, opacity: 0.8 });
  const glass = mat(0xd8eef2, 0.05, 0.06, {
    transparent: true,
    opacity: 0.26,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg);
  const tag = (x, z, label, pick, plate = graphite, ink = '#ffdc81', w = 1.9) => {
    const g = group(scene, x, 0.12, z);
    g.rotation.x = 0.5;
    g.userData.pick = pick;
    box(g, plate, 0, 0, 0, w, 0.1, 0.62, 0.04);
    print(g, 0, 0.06, 0, w - 0.1, 0.54, label, 0.3, ink);
  };

  // Top-pan balance.
  const scale = group(scene, pan[0], 0, pan[2] + 0.5);
  scale.userData.pick = 'bottle';
  shadow(scale, 0, 0.006, 0, 6.6, 7);
  box(scale, white, 0, 0.4, 0, 4.4, 0.8, 5.0, 0.18);
  box(scale, graphite, 0, 0.82, 1.7, 3.6, 0.06, 1.1, 0.03);
  const readout = texture(640, 190, () => {});
  film(scale, keep(new T.MeshBasicMaterial({ map: readout })), 0, 0.86, 1.7, 3.4, 0.95);
  cyl(scale, chrome, 0, 0.86, -0.5, 1.75, 0.1, 56);
  cyl(scale, enamel, 0, 0.95, -0.5, 1.6, 0.08, 56);
  // Cork mat where the bottle rests while it is handled.
  const mat0 = group(scene, rest[0], 0, rest[2]);
  mat0.userData.pick = 'bottle';
  shadow(mat0, 0, 0.006, 0, 3.6, 3.6);
  cyl(mat0, cork, 0, 0.07, 0, 1.35, 0.14, 48);

  // Density bottle with a ground-glass stopper.
  const flask = group(scene, ...rest);
  flask.userData.pick = 'bottle';
  const shell = mesh(
    flask,
    lathe([
      [0, 0],
      [0.82, 0],
      [0.9, 0.08],
      [0.9, 1.35],
      [0.62, 1.82],
      [0.32, 2.0],
      [0.32, 2.42],
      [0.4, 2.48],
      [0.36, 2.48],
      [0.27, 2.4],
      [0.27, 2.02],
      [0.56, 1.84],
      [0.84, 1.36],
      [0.84, 0.1],
      [0, 0.08],
    ]),
    glass,
  );
  shell.castShadow = false;
  shell.renderOrder = 3;
  const fill = (top) =>
    mesh(
      flask,
      lathe([
        [0, 0.09],
        [0.83, 0.09],
        [0.83, 1.35],
        [0.56, 1.82],
        [0.26, 2.0],
        [0.26, top],
        [0, top],
      ]),
      water,
    );
  const full = fill(2.38),
    low = fill(2.06);
  full.castShadow = low.castShadow = false;
  const bed = cyl(flask, soilMat, 0, 0.37, 0, 0.865, 0.56, 48);
  bed.castShadow = false;
  const bubbles = group(flask, 0, 0, 0);
  for (let i = 0; i < 9; i++) {
    const a = i * 2.3;
    mesh(bubbles, new T.SphereGeometry(0.05 + (i % 3) * 0.02, 12, 8), bubble).position.set(
      Math.cos(a) * (0.2 + (i % 4) * 0.15),
      0.72 + (i % 5) * 0.18,
      Math.sin(a) * (0.2 + (i % 4) * 0.15),
    );
  }
  const drops = group(flask, 0, 0, 0);
  for (let i = 0; i < 8; i++) {
    const a = i * 0.8 + 0.3;
    mesh(drops, new T.SphereGeometry(0.055, 12, 8), drop).position.set(
      Math.cos(a) * 0.93,
      0.35 + (i % 4) * 0.28,
      Math.sin(a) * 0.93,
    );
  }
  cyl(flask, mat(0xeef3f4, 0.02, 0.5, { transparent: true, opacity: 0.9 }), 0, 2.56, 0, 0.27, 0.56, 24);
  cyl(flask, white, 0, 2.9, 0, 0.36, 0.12, 24);
  const halo = ring(scene, mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 0, 0, 0, 1.2, 0.035);
  halo.castShadow = false;

  // Tin of oven-dry soil with a scoop.
  const tin = group(scene, -6.4, 0, -0.6);
  tin.userData.pick = 'soil';
  shadow(tin, 0, 0.006, 0, 3.4, 3.4);
  cyl(tin, mat(0x8f9aa0, 0.7, 0.35), 0, 0.5, 0, 1.15, 1.0, 48);
  cyl(tin, soilMat, 0, 0.98, 0, 1.08, 0.08, 48);
  cyl(tin, chrome, 0.5, 1.45, 0.1, 0.05, 1.5, 10).rotation.z = -0.6;
  tag(-6.4, 1.2, 'DRY SOIL', 'soil');
  // Wash bottle of distilled water.
  const wash = group(scene, 5.3, 0, 1.2);
  wash.userData.pick = 'water';
  shadow(wash, 0, 0.006, 0, 2.8, 2.8);
  cyl(wash, mat(0xe8f3f5, 0, 0.3, { transparent: true, opacity: 0.8 }), 0, 1.0, 0, 0.6, 2.0, 32);
  cyl(wash, water, 0, 0.7, 0, 0.55, 1.3, 32);
  cyl(wash, teal, 0, 2.15, 0, 0.32, 0.32, 32);
  cyl(wash, teal, -0.45, 2.5, 0, 0.045, 1.2, 12).rotation.z = 0.95;
  tag(5.3, 2.6, 'H₂O', 'water', teal, '#ffffff', 1.4);
  // Vacuum jar that draws trapped air out of the wet soil.
  const jar = group(scene, 2.4, 0, -2.6);
  jar.userData.pick = 'degas';
  shadow(jar, 0, 0.006, 0, 4.4, 4.4);
  cyl(jar, graphite, 0, 0.15, 0, 1.75, 0.3, 56);
  const dome = mesh(jar, new T.SphereGeometry(1.6, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2), glass);
  dome.position.y = 0.3;
  dome.scale.y = 1.25;
  dome.castShadow = false;
  cyl(jar, chrome, 0, 2.42, 0, 0.16, 0.3, 20);
  cyl(jar, graphite, 1.9, 0.5, 0, 0.09, 1.0, 12);
  tag(2.4, -0.55, 'VACUUM', 'degas');
  // Waste beaker for emptying and rinsing the bottle.
  const waste = group(scene, 6.2, 0, -2.2);
  waste.userData.pick = 'empty';
  shadow(waste, 0, 0.006, 0, 3.4, 3.4);
  const cup = mesh(
    waste,
    lathe([
      [0, 0],
      [1.0, 0],
      [1.08, 0.08],
      [1.08, 1.9],
      [1.16, 1.98],
      [1.02, 1.9],
      [1.02, 0.12],
      [0, 0.1],
    ]),
    glass,
  );
  cup.castShadow = false;
  cyl(waste, mat(0x8c7a5c, 0, 0.3, { transparent: true, opacity: 0.8 }), 0, 0.4, 0, 1.0, 0.6, 40).castShadow = false;
  tag(6.2, -0.4, 'WASTE', 'empty');
  // Folded lint-free cloth.
  const rag = group(scene, 5.6, 0, 4.2);
  rag.userData.pick = 'wipe';
  rag.rotation.y = 0.2;
  shadow(rag, 0, 0.006, 0, 3.2, 2.6);
  box(rag, cloth, 0, 0.08, 0, 2.2, 0.16, 1.6, 0.07);
  box(rag, cloth, 0.08, 0.22, 0.04, 2.0, 0.14, 1.4, 0.07);

  // Clipboard that fills in as masses are recorded.
  const clip = group(scene, -4.9, 0, 4.9);
  clip.userData.pick = 'table';
  clip.rotation.y = 0.06;
  shadow(clip, 0, 0.006, 0, 5.2, 4.6);
  box(clip, board, 0, 0.06, 0, 4.2, 0.12, 3.5, 0.06);
  box(clip, paper, 0, 0.13, 0.06, 3.9, 0.02, 3.1);
  const sheet = texture(780, 620, () => {});
  film(clip, keep(new T.MeshBasicMaterial({ map: sheet })), 0, 0.146, 0.06, 3.9, 3.1);
  box(clip, chrome, 0, 0.2, -1.52, 1.4, 0.14, 0.4, 0.05);

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[pan[0], 1.2, pan[2] + 0.6], [0, 13, 10], 1.75]
      : id === 'top'
        ? [[-0.2, 0, 0.6], [0, 18, 0.01], 0.86]
        : [[-0.2, 1.0, 0.8], [3.2, 11.6, 17], 0.9],
  );
  function update(s) {
    const at = s.on ? pan : rest;
    flask.position.set(...at);
    halo.position.set(at[0], at[1] + 0.02, at[2]);
    bed.visible = s.soil;
    full.visible = s.water && s.topped && !s.air;
    low.visible = s.water && !full.visible;
    bubbles.visible = s.air;
    drops.visible = s.wet;
    const c = readout.image.getContext('2d');
    c.fillStyle = '#0a1d16';
    c.fillRect(0, 0, 640, 190);
    c.fillStyle = '#8df5b9';
    c.font = 'bold 140px monospace';
    c.textAlign = 'right';
    c.fillText(reading(s).toFixed(2) + ' g', 616, 142);
    readout.needsUpdate = true;
    const p = sheet.image.getContext('2d');
    p.fillStyle = '#f7f3df';
    p.fillRect(0, 0, 780, 620);
    p.fillStyle = '#17323a';
    p.textAlign = 'center';
    p.font = 'bold 46px Arial';
    p.fillText('DENSITY BOTTLE', 390, 86);
    p.fillRect(40, 112, 700, 4);
    s.log.forEach((m, i) => {
      const y = 214 + i * 110;
      p.fillStyle = '#17323a';
      p.font = 'bold 64px Arial';
      p.fillText('W' + (i + 1), 150, y);
      p.fillStyle = m === null ? '#b9b39a' : '#1d4fa3';
      p.font = m === null ? '52px Arial' : 'italic bold 64px Georgia';
      p.fillText(m === null ? '· · ·' : m.toFixed(2) + ' g', 500, y);
      p.fillStyle = '#d5cfb6';
      p.fillRect(40, y + 36, 700, 2);
    });
    sheet.needsUpdate = true;
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
