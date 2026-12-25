import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { probeRig, spots } from './probe-rig.js';
import { names, modes, units, display, zeroed } from './wq-state.js';
import { show, logged } from './wq-diagram.js';

const order = [...names, 'rinse'];
const label = { ph: 'pH', salt: 'SALINITY', temp: 'TEMP' };
// Water comparison bench. Three sample beakers and a distilled-water beaker under the
// probe stand, one multi-parameter meter and a record sheet that fills in as cells are logged.
export function waterBench(host, act, still = () => false) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, shadow, graphite, paper, print, mat, texture, film, keep } = st;
  const meterX = 5.5,
    meterZ = 3.4,
    water = '#9fd9ee';
  const rig = probeRig(st, { meterX, meterZ });
  for (const [i, n] of names.entries()) {
    rig.beaker(spots[i], water, n, 1.45);
    rig.tag(spots[i], n, n, { w: 1.3 });
  }
  rig.beaker(spots[3], water, 'rinse', 1.5);
  rig.tag(spots[3], 'H₂O', 'rinse', { w: 1.5, size: 0.44, plate: rig.teal, ink: '#ffffff' });
  rig.key(-1.3, 0.86, 'MODE', 'mode', mat(0x2f5f8a, 0, 0.5), '#ffffff', 0.24);
  rig.key(-0.55, 0.46, '▼', 'down');
  rig.key(-0.03, 0.46, '▲', 'up');
  rig.key(0.62, 0.7, 'ZERO', 'cal', mat(0xd98a1c, 0, 0.5), '#1d1405', 0.22);
  rig.key(1.4, 0.7, 'REC', 'record', rig.teal, '#ffffff', 0.26);

  // Record sheet on a clipboard in front of the tray.
  const board = group(scene, -3.4, 0, 4.7);
  shadow(board, 0, 0.006, 0, 6.6, 4.8);
  box(board, graphite, 0, 0.06, 0, 5.5, 0.12, 3.9, 0.08);
  box(board, paper, 0, 0.13, 0.05, 5.1, 0.03, 3.5, 0.02);
  box(board, mat(0x9aa9ad, 0.78, 0.3), 0, 0.2, -1.75, 1.5, 0.14, 0.34, 0.05);
  const page = texture(720, 480, () => {});
  film(board, keep(new T.MeshBasicMaterial({ map: page })), 0, 0.15, 0.08, 5.0, 3.3);

  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[meterX - 0.2, 1, meterZ - 0.2], [0, 15, 9], 2.05]
      : id === 'top'
        ? [[-0.6, 0, 0.6], [0, 18, 0.01], 0.86]
        : [[-0.6, 1.2, 1.5], [3.6, 11.4, 17], 0.88],
  );
  rig.paint = camera.paint;
  let sheet = '';
  function update(s) {
    const r = display(s);
    rig.led.emissive.setHex(r.stable ? 0x39f6ac : 0xffa726);
    const c = rig.screen.image.getContext('2d');
    c.fillStyle = '#071a1e';
    c.fillRect(0, 0, 640, 400);
    c.fillStyle = '#9fc2c0';
    c.font = 'bold 50px Arial';
    c.textAlign = 'left';
    c.fillText(label[s.mode], 34, 84);
    c.font = 'bold 36px Arial';
    c.fillText(s.at === 'rinse' ? 'H₂O' : 'SAMPLE ' + s.at, 34, 380);
    c.textAlign = 'right';
    c.fillStyle = zeroed(s) ? '#76f5d1' : '#7fa5a3';
    c.fillText('ZERO ' + (zeroed(s) ? '■' : '□'), 610, 380);
    c.fillStyle = r.stable ? '#76f5d1' : '#ffcd69';
    c.font = 'bold 38px Arial';
    c.fillText(r.stable ? 'STABLE' : 'WAIT', 610, 70);
    c.font = 'bold 190px monospace';
    c.fillText(show(s.mode, r.value, r.stable), units[s.mode] ? 470 : 610, 266);
    if (units[s.mode]) {
      c.font = 'bold 54px Arial';
      c.fillText(units[s.mode], 610, 262);
    }
    rig.screen.needsUpdate = true;
    // Redraw the record sheet only when a cell changes.
    const cells = names.map((n) => modes.map((m) => logged(s, n, m)));
    const now = cells.join('|');
    if (now !== sheet) {
      sheet = now;
      const p = page.image.getContext('2d');
      p.fillStyle = '#f6f3ea';
      p.fillRect(0, 0, 720, 480);
      p.strokeStyle = '#8a9296';
      p.lineWidth = 3;
      const xs = [20, 150, 330, 520, 700],
        ys = [20, 120, 240, 360, 470];
      for (const x of xs) {
        p.beginPath();
        p.moveTo(x, ys[0]);
        p.lineTo(x, ys[4]);
        p.stroke();
      }
      for (const y of ys) {
        p.beginPath();
        p.moveTo(xs[0], y);
        p.lineTo(xs[4], y);
        p.stroke();
      }
      p.textAlign = 'center';
      p.textBaseline = 'middle';
      p.fillStyle = '#0a5f5a';
      p.font = 'bold 44px Arial';
      ['', 'pH', 'ppm', '°C'].forEach((h, i) => p.fillText(h, (xs[i] + xs[i + 1]) / 2, 72));
      names.forEach((n, row) => {
        const y = (ys[row + 1] + ys[row + 2]) / 2;
        p.fillStyle = '#b3541e';
        p.font = 'bold 60px Arial';
        p.fillText(n, 85, y);
        p.fillStyle = '#1b2a30';
        p.font = 'bold 52px Arial';
        cells[row].forEach((v, i) => p.fillText(v.split(' ')[0], (xs[i + 1] + xs[i + 2]) / 2, y));
      });
      page.needsUpdate = true;
    }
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
