import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { names, chips, code, hex, parse, shown } from './munsell-state.js';

const pages = ['10YR', '2.5YR'];
const chromas = [1, 2, 3, 4, 6, 8];
const dishX = [-5.6, -1.6, 2.4];
// Soil colour bench. An open Munsell book on a reading stand, three soil samples in
// porcelain dishes, a wash bottle for moistening and a record clipboard.
export function munsellBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, chrome, graphite, paper, print, mat } = st;
  const { texture, film, keep } = st;
  scene.background = new T.Color('#26343a');
  const porcelain = mat(0xf3f3ee, 0.02, 0.3),
    board = mat(0x8a5b34, 0.05, 0.62),
    card = mat(0x8d9191, 0, 0.85),
    teal = mat(0x0a7772, 0.3, 0.36),
    glow = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }),
    drop = mat(0xbfe9f7, 0.1, 0.05, { transparent: true, opacity: 0.8 });
  const tone = (i) => new T.Color(hex(i)),
    num = (i) => parseInt(chips[i][1], 16);

  // Open book on a sloped stand. Each page is one hue. Value runs down and chroma runs across.
  const tilt = 0.5,
    bookX = -1.7,
    bookZ = -2.3;
  shadow(scene, bookX, 0.006, bookZ + 0.4, 12.6, 7.4);
  box(scene, graphite, bookX, 0.6, bookZ - 1.5, 8.6, 1.2, 0.5, 0.08);
  box(scene, graphite, bookX, 0.12, bookZ + 2.45, 10.2, 0.24, 0.5, 0.08);
  const book = group(scene, bookX, 1.5, bookZ);
  book.rotation.x = tilt;
  book.userData.pick = 'chart';
  box(book, board, 0, -0.14, 0, 10.2, 0.16, 5.7, 0.08);
  box(book, mat(0x1f2c33, 0, 0.7), 0, -0.03, 0, 9.8, 0.08, 5.4, 0.05);
  const slot = (v) => -1.42 + (8 - v) * 0.6,
    column = (c) => -1.2 + chromas.indexOf(c) * 0.6;
  pages.forEach((hue, p) => {
    const px = p ? 2.42 : -2.42;
    box(book, paper, px, 0.03, 0, 4.6, 0.05, 5.1, 0.03);
    const map = texture(920, 1020, (c) => {
      const X = (x) => (x + 2.3) * 200,
        Z = (z) => (z + 2.55) * 200;
      c.fillStyle = '#f1eedc';
      c.fillRect(0, 0, 920, 1020);
      c.fillStyle = '#20343b';
      c.textAlign = 'center';
      c.font = 'bold 74px Arial';
      c.fillText(hue, 460, 86);
      c.font = 'bold 26px Arial';
      c.fillStyle = '#6c7b7c';
      c.fillText('MUNSELL SOIL COLOUR CHART', 460, 126);
      c.font = 'bold 34px Arial';
      c.fillStyle = '#20343b';
      for (let v = 8; v >= 2; v--) c.fillText(v + '/', X(-1.82), Z(slot(v)) + 12);
      for (const k of chromas) c.fillText('/' + k, X(column(k)), Z(2.28));
      c.font = 'bold 24px Arial';
      c.fillStyle = '#6c7b7c';
      c.fillText('CHROMA  →', X(0.3), Z(2.5) - 4);
      c.save();
      c.translate(X(-2.12), Z(0.3));
      c.rotate(-Math.PI / 2);
      c.fillText('VALUE  →', 0, 0);
      c.restore();
      c.strokeStyle = '#cfcab2';
      c.lineWidth = 3;
      for (let v = 8; v >= 2; v--)
        for (const k of chromas) c.strokeRect(X(column(k)) - 52, Z(slot(v)) - 48, 104, 96);
    });
    film(book, keep(new T.MeshBasicMaterial({ map })), px, 0.058, 0, 4.6, 5.1);
  });
  for (let i = 0; i < 9; i++) ring(book, chrome, 0, 0.06, -2.2 + i * 0.55, 0.16, 0.03).rotation.y = Math.PI / 2;
  const frames = chips.map(([label], i) => {
    const { hue, value, chroma } = parse(label);
    const g = group(book, (hue === pages[0] ? -2.42 : 2.42) + column(chroma), 0.06, slot(value));
    g.userData.pick = 'c' + i;
    box(g, mat(num(i), 0, 0.9), 0, 0.04, 0, 0.54, 0.06, 0.5, 0.02);
    const frame = box(g, glow, 0, 0.0, 0, 0.7, 0.05, 0.66, 0.03);
    frame.castShadow = false;
    return { g, frame };
  });

  // Soil samples in porcelain dishes.
  const rim = [
    [0, 0],
    [0.9, 0],
    [1.28, 0.3],
    [1.32, 0.34],
    [1.25, 0.34],
    [0.86, 0.09],
    [0, 0.09],
  ].map(([x, y]) => new T.Vector2(x, y));
  const zDish = 2.7;
  const dishes = names.map((n, i) => {
    const g = group(scene, dishX[i], 0, zDish);
    g.userData.pick = 's' + i;
    shadow(g, 0, 0.006, 0, 4.2, 4.2);
    mesh(g, new T.LatheGeometry(rim, 56), porcelain);
    const soil = mat(num(shown({ wet: [] }, i)), 0, 0.9);
    const heap = mesh(g, new T.SphereGeometry(0.95, 40, 16, 0, Math.PI * 2, 0, Math.PI / 2), soil);
    heap.position.y = 0.08;
    heap.scale.y = 0.3;
    // A few clods so the heap reads as crumbled soil.
    for (let k = 0; k < 9; k++) {
      const a = k * 2.4 + i,
        r = 0.2 + ((k * 37) % 50) / 100;
      const clod = mesh(g, new T.IcosahedronGeometry(0.09 + (k % 3) * 0.03, 0), soil);
      clod.position.set(Math.cos(a) * r, 0.3 - r * 0.2, Math.sin(a) * r);
    }
    const drops = group(g, 0, 0, 0);
    for (let k = 0; k < 5; k++) {
      const a = k * 1.3 + 0.4;
      mesh(drops, new T.SphereGeometry(0.05, 12, 8), drop).position.set(Math.cos(a) * 1.08, 0.24, Math.sin(a) * 1.08);
    }
    const halo = ring(g, glow, 0, 0.02, 0, 1.55, 0.035);
    halo.castShadow = false;
    const tag = group(scene, dishX[i], 0.12, zDish + 1.95);
    tag.rotation.x = 0.5;
    tag.userData.pick = 's' + i;
    box(tag, graphite, 0, 0, 0, 1.3, 0.1, 0.7, 0.04);
    print(tag, 0, 0.06, 0, 1.2, 0.62, n, 0.46, '#ffdc81');
    return { soil, drops, halo };
  });
  // Neutral grey card that carries the chip held beside the sample.
  const hold = group(scene, 0, 0.04, zDish);
  hold.userData.pick = 'chart';
  box(hold, card, 0, 0, 0, 1.36, 0.06, 2.1, 0.04);
  const swatch = mat(0xffffff, 0, 0.9);
  box(hold, swatch, 0, 0.05, -0.3, 1.06, 0.05, 1.06, 0.02);
  const label = texture(360, 120, () => {});
  film(hold, keep(new T.MeshBasicMaterial({ map: label, transparent: true })), 0, 0.04, 0.68, 1.2, 0.4);

  // Wash bottle of distilled water.
  const bottle = group(scene, 6.7, 0, 3.0);
  bottle.userData.pick = 'wet';
  shadow(bottle, 0, 0.006, 0, 2.8, 2.8);
  cyl(bottle, mat(0xe8f3f5, 0, 0.3, { transparent: true, opacity: 0.8 }), 0, 1.0, 0, 0.6, 2.0, 32);
  cyl(bottle, mat(0x9fd9ee, 0, 0.2, { transparent: true, opacity: 0.7 }), 0, 0.7, 0, 0.55, 1.3, 32);
  cyl(bottle, teal, 0, 2.15, 0, 0.32, 0.32, 32);
  cyl(bottle, teal, -0.45, 2.5, 0, 0.045, 1.2, 12).rotation.z = 0.95;
  const plate = group(scene, 6.7, 0.12, 4.5);
  plate.rotation.x = 0.5;
  plate.userData.pick = 'wet';
  box(plate, teal, 0, 0, 0, 1.5, 0.1, 0.6, 0.04);
  print(plate, 0, 0.06, 0, 1.4, 0.52, 'H₂O', 0.34, '#ffffff');

  // Clipboard that fills in as matches are recorded.
  const clip = group(scene, 6.1, 0, -3.0);
  clip.userData.pick = 'table';
  clip.rotation.y = -0.08;
  shadow(clip, 0, 0.006, 0, 4.6, 5.4);
  box(clip, board, 0, 0.06, 0, 3.5, 0.12, 4.4, 0.06);
  box(clip, paper, 0, 0.13, 0.08, 3.2, 0.02, 3.9);
  const sheet = texture(640, 780, () => {});
  film(clip, keep(new T.MeshBasicMaterial({ map: sheet })), 0, 0.146, 0.08, 3.2, 3.9);
  box(clip, chrome, 0, 0.2, -1.95, 1.3, 0.14, 0.4, 0.05);

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'chart'
      ? [[bookX, 1.4, bookZ + 0.1], [0, 12, 8], 1.22]
      : id === 'top'
        ? [[-0.2, 0, 0.4], [0, 18, 0.01], 0.86]
        : [[-0.2, 1.0, 0.7], [3.2, 11.6, 17], 0.9],
  );
  function update(s) {
    dishes.forEach((d, i) => {
      d.soil.color.copy(tone(shown(s, i)));
      d.soil.roughness = s.wet[i] ? 0.62 : 0.9;
      d.drops.visible = s.wet[i];
      d.halo.visible = s.sample === i;
    });
    frames.forEach((f, i) => {
      f.frame.visible = s.chip === i;
      f.g.position.y = s.chip === i ? 0.12 : 0.06;
    });
    hold.visible = s.chip !== null;
    if (s.chip !== null) {
      hold.position.x = dishX[s.sample] + 2.0;
      swatch.color.copy(tone(s.chip));
      const c = label.image.getContext('2d');
      c.clearRect(0, 0, 360, 120);
      c.fillStyle = '#ffffff';
      c.textAlign = 'center';
      c.font = 'bold 62px Arial';
      c.fillText(code(s.chip), 180, 84);
      label.needsUpdate = true;
    }
    const p = sheet.image.getContext('2d');
    p.fillStyle = '#f7f3df';
    p.fillRect(0, 0, 640, 780);
    p.fillStyle = '#17323a';
    p.textAlign = 'center';
    p.font = 'bold 44px Arial';
    p.fillText('SOIL COLOUR', 320, 100);
    p.font = 'bold 34px Arial';
    p.fillText('DRY', 250, 180);
    p.fillText('MOIST', 490, 180);
    p.fillRect(40, 200, 560, 4);
    names.forEach((n, i) => {
      const y = 330 + i * 170;
      p.fillStyle = '#17323a';
      p.font = 'bold 70px Arial';
      p.fillText(n, 80, y);
      s.log[i].forEach((chip, k) => {
        const x = 250 + k * 240;
        if (chip === null) {
          p.fillStyle = '#b9b39a';
          p.font = '48px Arial';
          p.fillText('· · ·', x, y - 10);
          return;
        }
        p.fillStyle = hex(chip);
        p.fillRect(x - 60, y - 90, 120, 62);
        p.fillStyle = '#1d4fa3';
        p.font = 'italic bold 36px Georgia';
        p.fillText(code(chip), x, y + 18);
      });
      p.fillStyle = '#d5cfb6';
      p.fillRect(40, y + 50, 560, 2);
    });
    sheet.needsUpdate = true;
    camera.paint();
  }
  return { ...camera, update, moving: () => false };
}
