import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { probeRig, spots } from './probe-rig.js';
import { display, names } from './ph-ec-state.js';
import { tints } from './ph-ec-diagram.js';

// A soil testing bench. Three sample beakers on a tray, a rinse beaker, an electrode
// stand with a sliding arm and a combined pH / EC meter.
export function phEcBench(host, act, still = () => false) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, shadow, chrome, graphite, paper, print, mat, texture, film, keep } =
    st;
  const meterX = 5.5,
    meterZ = 3.4;
  const rig = probeRig(st, { meterX, meterZ });
  const board = mat(0x8a5b34, 0.05, 0.62);
  names.forEach((n, i) => {
    rig.beaker(spots[i], tints[i], 'dip' + i, 1.32 + 0.05 * (i % 2), 0.2);
    rig.tag(spots[i], n, 'dip' + i);
  });
  rig.beaker(spots[3], 0x9fd9ee, 'rinse', 1.5);
  rig.tag(spots[3], 'RINSE  H₂O', 'rinse', { w: 2.5, size: 0.34, plate: rig.teal, ink: '#ffffff' });
  // Two conductivity pins beside the glass pH bulb.
  for (const x of [-0.11, 0.11]) cyl(rig.probe, chrome, x, 0.2, 0.1, 0.022, 0.26, 8);
  print(rig.probe, 0, 2.96, 0, 0.44, 0.44, 'pH·EC', 0.13, '#ffffff');
  rig.lamp(-1.42);
  print(rig.meter, -0.62, 0.325, 1.12, 1.3, 0.34, 'STABLE', 0.2, '#26343a');
  const key = rig.key(1.05, 1.36, 'REC', 'record');

  // Clipboard that fills in as readings are recorded.
  const clip = group(scene, -4.3, 0, 3.9);
  clip.userData.pick = 'table';
  clip.rotation.y = 0.05;
  shadow(clip, 0, 0.006, 0, 6.6, 4.4);
  box(clip, board, 0, 0.06, 0, 5.3, 0.12, 3.3, 0.06);
  box(clip, paper, 0, 0.13, 0.06, 4.9, 0.02, 2.95);
  const sheet = texture(784, 472, () => {});
  film(clip, keep(new T.MeshBasicMaterial({ map: sheet })), 0, 0.146, 0.06, 4.9, 2.95);
  box(clip, chrome, 0, 0.2, -1.42, 1.5, 0.14, 0.4, 0.05);
  // Crop limits card standing on a small easel.
  const card = group(scene, 0.75, 0, 4.1);
  shadow(card, 0, 0.006, 0, 4.6, 3.2);
  box(card, graphite, 0, 0.08, 0.2, 3.4, 0.16, 1.0, 0.05);
  const face = group(card, 0, 0.9, 0);
  face.rotation.x = 1.02;
  box(face, mat(0xfff6dc, 0, 0.6), 0, 0, 0, 3.3, 0.05, 1.9, 0.02);
  const limitsMap = texture(660, 380, (c) => {
    c.fillStyle = '#fff6dc';
    c.fillRect(0, 0, 660, 380);
    c.fillStyle = '#7b4a12';
    c.textAlign = 'center';
    c.font = 'bold 46px Arial';
    c.fillText('CROP LIMITS', 330, 70);
    c.fillStyle = '#10343a';
    c.font = 'bold 76px Arial';
    c.fillText('pH  6 – 7', 330, 180);
    c.fillText('EC < 2', 330, 280);
    c.font = 'bold 40px Arial';
    c.fillText('mS/cm', 330, 340);
  });
  film(face, keep(new T.MeshBasicMaterial({ map: limitsMap })), 0, 0.03, 0, 3.2, 1.84);

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[meterX - 0.2, 1, meterZ - 0.2], [0, 15, 9], 2.05]
      : id === 'top'
        ? [[-0.6, 0, 0.6], [0, 18, 0.01], 0.86]
        : [[-0.6, 1.2, 1.1], [3.6, 11.4, 17], 0.9],
  );
  rig.paint = camera.paint;
  const fixed = (v) => v.toFixed(2);
  function update(s) {
    const r = display(s),
      at = s.at === 'rinse' ? 3 : s.at;
    rig.led.emissive.setHex(r.stable ? 0x39f6ac : 0xffa726);
    key.position.y = s.log[at] ? 0.3 : 0.34;
    const c = rig.screen.image.getContext('2d');
    c.fillStyle = '#071a1e';
    c.fillRect(0, 0, 640, 400);
    c.fillStyle = '#9fc2c0';
    c.font = 'bold 44px Arial';
    c.textAlign = 'left';
    c.fillText('pH', 34, 76);
    c.fillText('EC', 34, 250);
    c.font = 'bold 34px Arial';
    c.fillText('mS/cm', 34, 296);
    c.textAlign = 'right';
    c.fillStyle = r.stable ? '#76f5d1' : '#ffcd69';
    c.font = 'bold 150px monospace';
    c.fillText(fixed(r.ph), 610, 150);
    c.fillText(fixed(r.ec), 610, 322);
    c.font = 'bold 36px Arial';
    c.textAlign = 'center';
    c.fillText(
      (r.stable ? 'STABLE' : 'WAIT') + '   ·   ' + (at === 3 ? 'RINSE' : 'SAMPLE ' + names[at]),
      320,
      382,
    );
    rig.screen.needsUpdate = true;
    const p = sheet.image.getContext('2d');
    p.fillStyle = '#f7f3df';
    p.fillRect(0, 0, 784, 472);
    p.fillStyle = '#17323a';
    p.textAlign = 'center';
    p.font = 'bold 40px Arial';
    ['SAMPLE', 'pH', 'EC  mS/cm'].forEach((h, i) => p.fillText(h, [140, 390, 620][i], 70));
    p.fillRect(40, 92, 704, 4);
    names.forEach((n, i) => {
      const y = 180 + i * 110,
        row = s.log[i];
      p.fillStyle = '#17323a';
      p.font = 'bold 64px Arial';
      p.fillText(n, 140, y);
      p.fillStyle = row ? '#1d4fa3' : '#b9b39a';
      p.font = row ? 'italic bold 64px Georgia' : '48px Arial';
      p.fillText(row ? row.ph.toFixed(1) : '· · ·', 390, y);
      p.fillText(row ? row.ec.toFixed(1) : '· · ·', 620, y);
      p.fillStyle = '#d5cfb6';
      p.fillRect(40, y + 34, 704, 2);
    });
    sheet.needsUpdate = true;
    rig.goTo(at, still());
    camera.paint();
  }
  return {
    ...camera,
    update,
    moving: rig.moving,
    dispose() {
      rig.dispose();
      camera.dispose();
    },
  };
}
