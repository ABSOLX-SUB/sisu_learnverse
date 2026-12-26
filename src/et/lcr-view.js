import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { generatorFixture } from './generator-fixture.js';
import { woundCoil, testLeads } from './ac-hardware.js';
import { parts } from './lcr-state.js';

export function lcrView(host, screen, pick, s) {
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
  const { source, trace, glass, updateDial } = generatorFixture(studio, screen, pick, s, {
    field: 'hz',
    min: 500,
    max: 3000,
    step: 250,
    unit: 'kHz',
    title: 'LCR 761    /    ANALYSER',
    legend: '0.5 – 3 kHz',
    outputs: 'HI                  LO',
  });
  // Each bay is electrically isolated.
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
  print(block, 0, 1.23, -3.78, 4, 0.34, 'SISU   /   COMPONENT BANK', 0.213);
  const board = mat(0x084d48, 0.2, 0.42),
    copper = mat(0x309783, 0.35),
    beige = mat(0xe5bf88, 0.06, 0.37);
  const lamps = {},
    keys = {};
  for (const [i, k] of parts.entries()) {
    const pad = group(block, 0, 1.32, -2.71 + i * 1.5);
    pad.userData.pick = 'part' + k;
    box(pad, edge, 0, -0.06, 0, 4.68, 0.12, 1.43, 0.06);
    box(pad, board, 0, 0.021, 0, 4.55, 0.104, 1.35, 0.049);
    print(pad, -2, 0.08, -0.405, 0.44, 0.28, '0' + (i + 1), 0.205);
    for (const side of [-1, 1]) {
      const x = 1.57 * side;
      box(pad, copper, side * 1.83, 0.081, 0, 0.66, 0.014, 0.072);
      for (let j = 0; j < 3; j++)
        box(pad, copper, side * (1.4 + j * 0.15), 0.081, 0.45, 0.082, 0.014, 0.1);
      cyl(pad, brass, x, 0.113, 0, 0.238, 0.07, 6);
      ring(pad, chrome, x, 0.162, 0, 0.174, 0.023);
      cyl(pad, chrome, x, 0.302, 0, 0.073, 0.288);
      screw(pad, side * 2.08, 0.082, 0.48, 0.062);
    }
    const lamp = (lamps[k] = mat(0x103728));
    cyl(pad, edge, 2, 0.117, -0.32, 0.144, 0.068);
    cyl(pad, lamp, 2, 0.16, -0.32, 0.096, 0.045);
    const part = group(pad, 0, 0.454, 0);
    part.scale.setScalar(0.91);
    if (k === 'L') woundCoil(studio, part);
    else {
      const axial = (m, x, r, length) =>
        (cyl(part, m, x, 0, 0, r, length).rotation.z = Math.PI / 2);
      axial(chrome, 0, 0.052, 3.5);
      if (k === 'R') {
        axial(beige, 0, 0.287, 2.07);
        for (const side of [-1, 1]) {
          axial(beige, side * 0.946, 0.337, 0.36);
          ring(part, beige, side * 1.105, 0, 0, 0.257, 0.078).rotation.y = Math.PI / 2;
        }
        const brown = mat(0x60280f);
        for (const [x, m] of [
          [-0.68, brown],
          [-0.343, edge],
          [0, brown],
          [0.65, brass],
        ])
          axial(m, x, 0.295, 0.15);
      } else {
        box(part, mat(0xa52513, 0.11, 0.3), 0, 0, 0, 2.35, 0.674, 0.89, 0.124);
        print(part, 0, 0.344, -0.13, 2.04, 0.3, '1µ0   J   63V', 0.242);
        print(part, 0, 0.344, 0.146, 1.97, 0.22, 'MKP   /   105', 0.166);
      }
    }
  }
  for (const [i, k] of ['R', 'L', 'C', 'zero'].entries()) {
    const key = group(block, (i - 1.5) * 1.11, 1.235, 1.733);
    key.userData.pick = k === 'zero' ? k : 'mode' + k;
    box(key, edge, 0, 0.046, 0, 1.047, 0.13, 1.052, 0.065);
    const face = group(key, 0, 0.2, 0);
    const m = mat(k === 'zero' ? 0xd58212 : 0x425558, 0.12, 0.48);
    keys[k] = { m, face };
    box(face, m, 0, 0, 0, 0.924, 0.222, 0.909, 0.103);
    print(face, 0, 0.12, 0, 0.84, 0.39, k === 'zero' ? 'ZERO' : k, k === 'zero' ? 0.196 : 0.316);
  }
  testLeads(studio, source, block, [
    [scarlet, 0xbe2519, 'HI', '#ff9882'],
    [rubber, 0x121a22, 'LO', '#c4dadf'],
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
      updateDial();
      for (const k of parts) {
        lamps[k].emissive.set(s.part === k ? 0x4dffbc : 0x00110a);
        const pressed = s.mode === k;
        keys[k].face.position.y = pressed ? 0.13 : 0.2;
        keys[k].m.color.set(pressed ? 0x00866c : 0x425558);
      }
      keys.zero.m.emissive.set(s.stage === 'zero' ? 0x693609 : 0);
      glass.userData.pick = s.stage === 'zero' ? 'zero' : 'screen';
      trace.needsUpdate = true;
      camera.paint();
    },
  };
}
