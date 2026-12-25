import * as T from 'three';
import { benchCamera } from '../et/dc-fixture.js';
import { benchStudio } from '../et/bench-studio.js';
import { probeRig, spots } from './probe-rig.js';
import { names, refs, value, scale, display, calibrated, sampling } from './wp-state.js';
import { chart, blank, tints, pad } from './wp-diagram.js';

// Water pH bench. Three buffers stand under the electrode during calibration, then the
// two samples take their place. A colour chart and two indicator strips sit in front.
export function waterPhBench(host, act, still = () => false) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, cyl, shadow, graphite, paper, print, mat, texture, film, keep } = st;
  const meterX = 5.5,
    meterZ = 3.4;
  const rig = probeRig(st, { meterX, meterZ });
  // Beakers are created in halo order: the three buffers, the rinse beaker, then the samples.
  const sets = { cal: [], live: [] };
  refs.forEach((b, i) => {
    sets.cal.push(rig.beaker(spots[i], tints[b], b, 1.4).g);
    sets.cal.push(rig.tag(spots[i], 'pH ' + value[b], b, { w: 2.0, size: 0.36 }));
  });
  rig.beaker(spots[3], tints.water, 'rinse', 1.5);
  rig.tag(spots[3], 'H₂O', 'rinse', { w: 1.5, size: 0.44, plate: rig.teal, ink: '#ffffff' });
  names.forEach((n, i) => {
    sets.live.push(rig.beaker(spots[i], tints.water, n, 1.45).g);
    sets.live.push(rig.tag(spots[i], n, n, { w: 1.3 }));
  });
  const halo = { ...Object.fromEntries(refs.map((b, i) => [b, i])), rinse: 3, A: 4, B: 5 },
    rail = { ...Object.fromEntries(refs.map((b, i) => [b, i])), rinse: 3, A: 0, B: 1 };
  print(rig.probe, 0, 2.96, 0, 0.44, 0.44, 'pH', 0.2, '#ffffff');
  rig.lamp(-1.52);
  rig.key(-0.82, 0.52, '▼', 'down');
  rig.key(-0.22, 0.52, '▲', 'up');
  rig.key(0.5, 0.78, 'CAL', 'cal', mat(0xd98a1c, 0, 0.5), '#1d1405', 0.26);
  rig.key(1.38, 0.78, 'REC', 'record', rig.teal, '#ffffff', 0.26);

  // Paper station: a numbered colour chart with one strip for each sample beside it.
  const station = group(scene, -3.4, 0, 4.7);
  shadow(station, 0, 0.006, 0, 6.8, 4.6);
  box(station, graphite, 0, 0.06, 0, 5.7, 0.12, 3.7, 0.08);
  box(station, paper, 0.9, 0.13, 0, 3.6, 0.03, 3.2, 0.02);
  const card = texture(720, 640, (c) => {
    c.fillStyle = '#f6f3ea';
    c.fillRect(0, 0, 720, 640);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = '#0a5f5a';
    c.font = 'bold 54px Arial';
    c.fillText('pH', 360, 60);
    scale.forEach((n, i) => {
      const x = 22 + i * 97;
      c.fillStyle = chart[n];
      c.fillRect(x, 120, 90, 340);
      c.fillStyle = '#1b2a30';
      c.font = 'bold 76px Arial';
      c.fillText(n, x + 45, 540);
    });
  });
  film(station, keep(new T.MeshBasicMaterial({ map: card })), 0.9, 0.15, 0, 3.5, 3.1);
  const strips = {};
  names.forEach((n, i) => {
    const g = group(station, -2.3 + i * 0.75, 0.13, 0);
    g.userData.pick = 'dip' + n;
    box(g, mat(0xf4f1e6, 0, 0.6), 0, 0.03, -0.1, 0.34, 0.05, 2.5, 0.02);
    const tip = mat(0xf4f1e6, 0, 0.6);
    box(g, tip, 0, 0.045, 0.82, 0.34, 0.06, 0.66, 0.02);
    print(g, 0, 0.07, -1.0, 0.34, 0.5, n, 0.3, '#b3541e');
    const mark = box(g, mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 0, 0.005, -0.1, 0.56, 0.02, 2.8, 0.03);
    mark.castShadow = false;
    strips[n] = { g, tip, mark };
  });
  // Tube of fresh strips.
  const tube = group(scene, -6.9, 0, 4.2);
  cyl(tube, mat(0xe9ece6, 0.05, 0.34), 0, 0.75, 0, 0.42, 1.5, 32);
  cyl(tube, rig.teal, 0, 1.6, 0, 0.45, 0.24, 32);
  print(tube, 0, 1.73, 0, 0.7, 0.4, 'pH', 0.26, '#ffffff');

  // Buffers and samples share rail positions, and hidden beakers can still be picked.
  // A pick is read as whichever vessel is standing there now.
  let live = false;
  const swap = { b7: 'A', b4: 'B', A: 'b7', B: 'b4' };
  const pick = (key) => {
    const here = live ? names.includes(key) : refs.includes(key);
    if (key in value || names.includes(key)) {
      if (!here) key = swap[key];
      if (!key || (live ? !names.includes(key) : !refs.includes(key))) return;
    }
    act(key);
  };
  const camera = benchCamera(host, st, [], pick, (id) =>
    id === 'meters'
      ? [[meterX - 0.2, 1, meterZ - 0.2], [0, 15, 9], 2.05]
      : id === 'chart'
        ? [[-3.2, 0.2, 4.6], [0, 15, 7], 2.0]
        : id === 'top'
          ? [[-0.6, 0, 0.6], [0, 18, 0.01], 0.86]
          : [[-0.6, 1.2, 1.5], [3.6, 11.4, 17], 0.88],
  );
  rig.paint = camera.paint;
  const white = new T.Color(blank);
  function update(s) {
    const r = display(s),
      cal = calibrated(s);
    live = sampling(s);
    sets.cal.forEach((g) => (g.visible = !live));
    sets.live.forEach((g) => (g.visible = live));
    station.visible = tube.visible = live;
    for (const n of names) {
      strips[n].tip.color.set(live ? pad(s, n) : white);
      strips[n].mark.visible = s.strip === n;
    }
    rig.led.emissive.setHex(r.stable ? 0x39f6ac : 0xffa726);
    const c = rig.screen.image.getContext('2d');
    c.fillStyle = '#071a1e';
    c.fillRect(0, 0, 640, 400);
    c.fillStyle = '#9fc2c0';
    c.font = 'bold 60px Arial';
    c.textAlign = 'left';
    c.fillText('pH', 34, 96);
    c.font = 'bold 34px Arial';
    c.fillText('25.0 °C', 34, 380);
    c.textAlign = 'right';
    c.fillStyle = refs.every((b) => cal[b]) ? '#76f5d1' : '#7fa5a3';
    c.fillText('CAL ' + refs.map((b) => value[b] + (cal[b] ? '■' : '□')).join(' '), 610, 380);
    c.fillStyle = r.stable ? '#76f5d1' : '#ffcd69';
    c.font = 'bold 210px monospace';
    c.fillText(r.ph.toFixed(2), 610, 270);
    c.font = 'bold 38px Arial';
    c.fillText(r.stable ? 'STABLE' : 'WAIT', 610, 70);
    rig.screen.needsUpdate = true;
    rig.goTo(rail[s.at], still(), halo[s.at]);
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
