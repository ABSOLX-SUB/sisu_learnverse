import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { generatorFixture } from './generator-fixture.js';
import { testLeads } from './ac-hardware.js';
import { active, adjustable, maxDial, ports, meter, rcValues } from './rc-state.js';

export function rcView(host, screen, pick, s) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    group,
    scene,
    box,
    cyl,
    ring,
    print,
    mat,
    screw,
    chrome,
    brass,
    black,
    edge,
    graphite,
    rubber,
    trim,
    scarlet,
    shadow,
  } = studio;
  const { source, trace, updateDial } = generatorFixture(studio, screen, pick, s, {
    field: 'dial',
    min: 0,
    max: 6,
    step: 0.5,
    unit: 'V',
    title: 'RC 762    /    VECTOR LAB',
    legend: '1 kHz',
    outputs: 'OUT             COM',
    canAdjust: adjustable,
    dialMax: maxDial,
  });
  const block = group(scene, 4.28, 0, -0.58);
  shadow(block, 0, 0.014, 0, 7.56, 11.69);
  box(block, rubber, 0, 0.45, 0, 5.01, 0.86, 8.14, 0.22);
  box(block, trim, 0, 0.85, 0, 5.18, 0.54, 8.26, 0.23);
  box(block, graphite, 0, 1.096, 0, 5.07, 0.24, 8.15, 0.115);
  for (const side of [-1, 1]) {
    for (const end of [-1, 1]) screw(block, side * 2.25, 1.224, end * 3.78);
    for (let j = -10; j <= 10; j++)
      box(block, edge, side * 2.59, 0.82, j * 0.27, 0.018, 0.29, 0.124);
  }

  print(block, 0, 1.23, -3.78, 4.2, 0.34, 'SISU    /    SERIES RC', 0.224);
  const board = group(block, 0, 1.34, -1.12);
  box(board, mat(0x11485a, 0.16, 0.45), 0, -0.04, 0, 4.56, 0.18, 4.6, 0.075);
  for (const side of [-1, 1])
    for (const end of [-1, 1]) screw(board, side * 2.02, 0.057, end * 2.02, 0.077);
  const tracks = mat(0x299093, 0.31);
  for (const z of [-1, 1]) {
    box(board, tracks, 0, 0.058, z, 3.63, 0.014, 0.11);
    cyl(board, chrome, 0, 0.44, z, 0.047, 3.43).rotation.z = Math.PI / 2;
  }
  const enamel = mat(0xe2c898, 0.11, 0.34);
  const axial = (m, x, r, l) => (cyl(board, m, x, 0.44, -1, r, l).rotation.z = Math.PI / 2);
  axial(enamel, 0, 0.277, 1.9);
  for (const n of [-1, 1]) {
    axial(enamel, n * 0.866, 0.318, 0.332);
    ring(board, enamel, n * 1.012, 0.44, -1, 0.238, 0.08).rotation.y = Math.PI / 2;
  }
  for (const [x, m] of [
    [-0.65, mat(0xf37714)],
    [-0.34, black],
    [0, mat(0x602613)],
    [0.62, brass],
  ])
    axial(m, x, 0.283, 0.13);
  print(board, 0, 0.067, -1.81, 2.77, 0.34, 'R1     300 Ω', 0.224, '#ffe19d');
  box(board, mat(0xc03c19, 0.09, 0.32), 0, 0.478, 1, 2.15, 0.775, 0.894, 0.106);
  print(board, 0, 0.877, 0.9, 1.98, 0.234, 'C1    /    VAR', 0.206);
  print(board, 0, 0.877, 1.157, 1.93, 0.212, 'FILM    63 V', 0.157);
  print(board, 0, 0.073, 1.85, 2.64, 0.343, 'AC    /    RMS', 0.183);
  const terminals = {},
    green = mat(0x139060, 0.1);
  for (const [i, id] of ports.entries()) {
    const x = i === 0 || i === 3 ? -1.7 : 1.7,
      z = i < 2 ? -1 : 1;
    const pad = group(board, x, 0.066, z);
    pad.userData.pick = 'pin' + id;
    const rim = mat(0x1a2630);
    cyl(pad, brass, 0, 0.089, 0, 0.368, 0.173, 6);
    cyl(pad, rim, 0, 0.266, 0, 0.34, 0.262);
    ring(pad, chrome, 0, 0.41, 0, 0.212, 0.044);
    cyl(pad, edge, 0, 0.4, 0, 0.178, 0.05);
    print(pad, 0, 0.017, z * 0.721, 0.64, 0.384, id, 0.284);
    terminals[id] = rim;
  }
  const link = group(board, 1.7, 0.49, 0);
  for (const end of [-1, 1]) {
    const jack = group(link, 0, 0, end);
    jack.userData.pick = 'pin' + (end === -1 ? 'B1' : 'B2');
    cyl(jack, green, 0, 0.085, 0, 0.185, 0.22);
    ring(jack, chrome, 0, 0.2, 0, 0.128, 0.02);
  }
  box(link, green, 0, 0.224, 0, 0.178, 0.151, 2.16, 0.066);
  box(block, edge, 0, 1.282, 1.86, 4.43, 0.12, 1.036, 0.057);
  const lcd = studio.texture(900, 190, () => {});
  studio.film(
    block,
    studio.keep(new T.MeshBasicMaterial({ map: lcd })),
    0,
    1.356,
    1.86,
    4.248,
    0.898,
  );
  const ctx = lcd.image.getContext('2d');
  testLeads(studio, source, block, [
    [scarlet, 0xbe2519, 'OUT', '#ff9882'],
    [rubber, 0x121a22, 'COM', '#c4dadf'],
  ]);
  const camera = benchCamera(host, studio, [], pick, (k) =>
    k === 'top'
      ? [[0, 1, 0], [0, 20, 0.005], 0.96]
      : k === 'board'
        ? [[4.28, 1, -1.15], [0, 20, 3], 1.42]
        : [[0, 1, 0], [1.22, 20, 7.8], 0.925],
  );

  return {
    ...camera,
    update() {
      for (const id of ports)
        terminals[id].emissive.set(
          s.pins.includes(id) ? 0xffaa18 : id.startsWith('B') && s.stage !== 'link' ? 0x006135 : 0,
        );
      link.visible = s.stage !== 'link';
      updateDial();
      const reading = meter(s),
        cap = rcValues(s).capUF;
      ctx.fillStyle = '#061718';
      ctx.fillRect(0, 0, 900, 190);
      ctx.fillStyle = '#92d1c5';
      ctx.font = 'bold 36px monospace';
      ctx.fillText(active(s) ? 'V   /   RMS' : 'OUTPUT OFF', 31, 56);
      ctx.fillText('C   /   µF', 546, 56);
      ctx.fillStyle = '#ffdc88';
      ctx.font = 'bold 77px monospace';
      ctx.fillText(reading == null ? '— —' : reading.toFixed(2) + ' V', 26, 149);
      ctx.fillStyle = '#73f4ff';
      ctx.font = 'bold 66px monospace';
      ctx.fillText(cap ? cap.toFixed(3) : 'BYPASS', 545, 145);
      lcd.needsUpdate = trace.needsUpdate = true;
      camera.paint();
    },
  };
}
