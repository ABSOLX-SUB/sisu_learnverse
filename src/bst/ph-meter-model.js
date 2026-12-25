import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { probeRig, spots } from './probe-rig.js';
import { display, calibrated, inBeaker } from './ph-meter-state.js';
import { tints } from './ph-meter-diagram.js';

const order = ['b4', 'b7', 'soil', 'rinse'];
// pH meter bench. Two buffers, a sample beaker and a rinse beaker under the electrode
// stand, with a balance and a measuring cylinder in front for preparing the suspension.
export function phMeterBench(host, act, still = () => false) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, mesh, ring, shadow, chrome, graphite, edge, print, mat } = st;
  const { texture, film, keep } = st;
  const meterX = 5.5,
    meterZ = 3.4;
  const rig = probeRig(st, { meterX, meterZ });
  const soilMat = mat(0x5a4029, 0, 0.95),
    clear = mat(0xd8eef2, 0.05, 0.06, {
      transparent: true,
      opacity: 0.26,
      depthWrite: false,
      side: T.DoubleSide,
    }),
    water = mat(0x9fd9ee, 0, 0.12, { transparent: true, opacity: 0.8 });
  rig.beaker(spots[0], tints.b4, 'b4', 1.4);
  rig.beaker(spots[1], tints.b7, 'b7', 1.4);
  const sample = rig.beaker(spots[2], tints.water, 'soil', 0);
  rig.beaker(spots[3], tints.water, 'rinse', 1.5);
  rig.tag(spots[0], 'pH 4.00', 'b4', { w: 2.1, size: 0.36, ink: '#ff9aa2' });
  rig.tag(spots[1], 'pH 7.00', 'b7', { w: 2.1, size: 0.36 });
  rig.tag(spots[2], 'SOIL', 'soil', { w: 1.9, size: 0.38, ink: '#ffffff' });
  rig.tag(spots[3], 'RINSE  H₂O', 'rinse', { w: 2.5, size: 0.34, plate: rig.teal, ink: '#ffffff' });
  print(rig.probe, 0, 2.96, 0, 0.44, 0.44, 'pH', 0.2, '#ffffff');
  // Glass stirring rod that stands in the sample beaker once the water is in.
  const rod = cyl(scene, clear, spots[2] + 0.55, rig.floor + 1.5, rig.zCup + 0.2, 0.05, 3.1, 12);
  rod.rotation.z = -0.28;
  rod.castShadow = false;
  rig.lamp(-1.52);
  rig.key(-0.82, 0.52, '▼', 'down');
  rig.key(-0.22, 0.52, '▲', 'up');
  rig.key(0.5, 0.78, 'CAL', 'cal', mat(0xd98a1c, 0, 0.5), '#1d1405', 0.26);
  rig.key(1.38, 0.78, 'REC', 'record', rig.teal, '#ffffff', 0.26);

  // Top-pan balance with a weighing dish. The soil heap grows with each scoop.
  const scale = group(scene, -5.3, 0, 4.5);
  scale.userData.pick = 'scoop';
  shadow(scale, 0, 0.006, 0, 5, 5.4);
  box(scale, rig.white, 0, 0.3, 0, 3.0, 0.6, 3.4, 0.14);
  box(scale, graphite, 0, 0.62, 1.12, 2.5, 0.06, 0.86, 0.03);
  const readout = texture(500, 160, () => {});
  film(scale, keep(new T.MeshBasicMaterial({ map: readout })), 0, 0.66, 1.12, 2.3, 0.7);
  cyl(scale, chrome, 0, 0.66, -0.45, 1.15, 0.1, 48);
  cyl(scale, rig.enamel, 0, 0.76, -0.45, 0.9, 0.1, 48);
  ring(scale, rig.enamel, 0, 0.84, -0.45, 0.86, 0.05);
  const heap = mesh(scale, new T.SphereGeometry(0.72, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), soilMat);
  heap.position.set(0, 0.8, -0.45);
  // Tub of sieved soil with a scoop resting in it.
  const tub = group(scene, -2.6, 0, 4.9);
  tub.userData.pick = 'scoop';
  cyl(tub, mat(0x3f6f8c, 0, 0.5), 0, 0.5, 0, 0.85, 1.0, 40);
  cyl(tub, soilMat, 0, 0.98, 0, 0.78, 0.08, 40);
  const scoop = cyl(tub, chrome, 0.35, 1.35, 0, 0.05, 1.3, 10);
  scoop.rotation.z = -0.6;
  // Measuring cylinder of distilled water.
  const jar = group(scene, 0.9, 0, 4.7);
  jar.userData.pick = 'fill';
  shadow(jar, 0, 0.006, 0, 3.2, 3.2);
  cyl(jar, clear, 0, 0.06, 0, 0.8, 0.12, 6).castShadow = false;
  const tube = cyl(jar, clear, 0, 1.5, 0, 0.47, 2.8, 40);
  tube.castShadow = false;
  tube.renderOrder = 2;
  const column = cyl(jar, water, 0, 0, 0, 0.42, 1, 40);
  column.castShadow = false;
  for (let i = 1; i <= 6; i++) ring(jar, rig.white, 0, 0.15 + i * 0.4, 0, 0.475, 0.008).castShadow = false;
  const tagJar = group(scene, 0.9, 0.05, 5.8);
  box(tagJar, edge, 0, 0, 0, 1.9, 0.08, 0.6, 0.03);
  print(tagJar, 0, 0.05, 0, 1.8, 0.5, 'H₂O  mL', 0.3, '#bfe9f7');

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[meterX - 0.2, 1, meterZ - 0.2], [0, 15, 9], 2.05]
      : id === 'top'
        ? [[-0.6, 0, 0.6], [0, 18, 0.01], 0.86]
        : [[-0.6, 1.2, 1.5], [3.6, 11.4, 17], 0.88],
  );
  rig.paint = camera.paint;
  const turbid = new T.Color(tints.mix),
    plain = new T.Color(tints.water);
  function update(s) {
    const r = display(s),
      cal = calibrated(s),
      held = inBeaker(s);
    rig.led.emissive.setHex(r.stable ? 0x39f6ac : 0xffa726);
    const c = rig.screen.image.getContext('2d');
    c.fillStyle = '#071a1e';
    c.fillRect(0, 0, 640, 400);
    c.fillStyle = '#9fc2c0';
    c.font = 'bold 60px Arial';
    c.textAlign = 'left';
    c.fillText('pH', 34, 96);
    c.font = 'bold 36px Arial';
    c.fillText('25.0 °C', 34, 380);
    c.textAlign = 'right';
    c.fillStyle = cal.b4 && cal.b7 ? '#76f5d1' : '#7fa5a3';
    c.fillText('CAL  4 ' + (cal.b4 ? '■' : '□') + '   7 ' + (cal.b7 ? '■' : '□'), 610, 380);
    c.fillStyle = r.stable ? '#76f5d1' : '#ffcd69';
    c.font = 'bold 210px monospace';
    c.fillText(r.ph.toFixed(2), 610, 270);
    c.font = 'bold 38px Arial';
    c.fillText(r.stable ? 'STABLE' : 'WAIT', 610, 70);
    rig.screen.needsUpdate = true;
    // Balance. The dish empties into the beaker once 20 g is accepted.
    const grams = held.soil ? 0 : s.mass;
    heap.visible = grams > 0;
    heap.scale.set(0.45 + grams / 55, 0.2 + grams / 50, 0.45 + grams / 55);
    const b = readout.image.getContext('2d');
    b.fillStyle = '#0a1d16';
    b.fillRect(0, 0, 500, 160);
    b.fillStyle = '#8df5b9';
    b.font = 'bold 120px monospace';
    b.textAlign = 'right';
    b.fillText(grams.toFixed(1) + ' g', 480, 122);
    readout.needsUpdate = true;
    const ml = held.water ? 0 : s.water,
      depth = (ml / 150) * 2.4;
    column.visible = ml > 0;
    column.scale.y = Math.max(depth, 0.001);
    column.position.y = 0.15 + depth / 2;
    // Sample beaker. Stirring clouds the water, then the soil settles back as it rests.
    const mix = s.stirred ? 1 - 0.35 * s.rest : 0;
    sample.fluid.color.copy(plain).lerp(turbid, mix);
    sample.fluid.opacity = 0.8 + 0.15 * mix;
    sample.fill(
      held.water ? 1.5 : 0,
      held.soil ? (s.stirred ? 0.06 + 0.1 * s.rest : 0.2) : 0,
    );
    rod.visible = held.water;
    rod.rotation.z = s.stirred && s.rest < 1 ? -0.28 + 0.2 * Math.sin(s.rest * 25) : -0.28;
    rig.goTo(order.indexOf(s.at), still());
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
