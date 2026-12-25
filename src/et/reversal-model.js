import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { motorRig } from './motor-rig.js';
import { signs, editable } from './reversal-state.js';

export function reversalBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    group,
    box,
    mat,
    cyl,
    ring,
    print,
    screw,
    chrome,
    graphite,
    brass,
    amber,
    scarlet,
    rubber,
    edge,
    shadow,
    texture,
    film,
    keep,
  } = st;
  const { base, wheel, wire, axial, steel, ivory } = motorRig(st, '02');
  const mint = mat(0x11bc9d, 0.14, 0.37),
    green = mat(0x00945a, 0.14, 0.3);
  const routes = [];
  // A separate insulated patch cassette for each winding, with raised crossover leads.
  for (const [i, name] of ['M', 'A'].entries()) {
    const p = group(base, -4.83 + 4.37 * i, 0, 2.23);
    p.userData.pick = name;
    const tint = i ? mint : amber;
    shadow(p, 0, 0.008, 0, 5.86, 4.05);
    box(p, rubber, 0, 0.13, 0, 4.14, 0.26, 3.12, 0.103);
    box(p, steel, 0, 0.265, 0, 4.11, 0.075, 3.05, 0.037);
    box(p, graphite, 0, 0.32, 0, 4.01, 0.074, 2.96, 0.035);
    for (const side of [-1, 1]) {
      for (const row of [-1, 1]) {
        const x = side * 1.02,
          z = row * 0.68;
        screw(p, side * 1.81, 0.36, row * 1.263, 0.062);
        cyl(p, edge, x, 0.42, z, 0.32, 0.15);
        cyl(p, brass, x, 0.51, z, 0.254, 0.117, 6);
        ring(p, chrome, x, 0.58, z, 0.185, 0.028);
        cyl(p, tint, x, 0.682, z, 0.148, 0.236);
        ring(p, tint, x, 0.763, z, 0.15, 0.026);
      }
      print(p, side * 1.02 + 0.39, 0.37, -1.168, 0.66, 0.4, name + (side === -1 ? 1 : 2), 0.32);
    }
    box(p, tint, 0, 0.366, 1.324, 3.08, 0.013, 0.053);
    print(
      p,
      0,
      0.37,
      1.101,
      2.72,
      0.36,
      i ? 'AUX    ─┤├─    A' : 'MAIN     /     M',
      0.233,
      i ? '#74ffdc' : '#ffca69',
    );
    const banks = [];
    for (const crossed of [false, true]) {
      const bank = group(p);
      for (const side of [-1, 1]) {
        const x = side * 1.02,
          end = crossed ? -x : x;
        wire(
          bank,
          tint,
          [
            [x, 0.78, -0.68],
            [x, 0.974, -0.57],
            [0.5 * (x + end), crossed && side === 1 ? 1.51 : 1.11, 0],
            [end, 0.974, 0.57],
            [end, 0.78, 0.68],
          ],
          0.097,
        );
      }
      banks.push(bank);
    }
    routes.push(banks);
  }
  // Rolled metal capacitor shell and strap above the operator panel.
  const can = group(base, 4.9, 0.828, -2.47);
  shadow(can, 0, -0.816, 0, 5.5, 2.96);
  axial(can, ivory, 0, 0, 0, 0.738, 2.95, 72);
  for (const side of [-1, 1]) {
    axial(can, chrome, side * 1.471, 0, 0, 0.755, 0.062, 72);
    axial(can, steel, side * 1.074, 0, 0, 0.774, 0.171, 72);
    box(can, steel, side * 1.074, -0.73, 0, 0.3, 0.135, 2.06, 0.032);
    for (const z of [-0.897, 0.897]) screw(can, side * 1.074, -0.66, z, 0.079);
  }
  axial(can, graphite, -1.528, 0, 0, 0.647, 0.083);
  for (const side of [-1, 1]) {
    axial(can, brass, -1.69, 0, side * 0.312, 0.111, 0.29, 6);
    wire(
      can,
      side === 1 ? mint : rubber,
      [
        [-1.8, 0, 0.312 * side],
        [-2.18, 0.016, 0.347 * side],
        [-2.58, -0.22, 0.56 + 0.23 * side],
        [-2.37, -0.56, 1.53],
        [-1.672 + 0.21 * side, -0.56, 1.75],
      ],
      0.068,
    );
  }
  const band = group(can);
  band.rotation.x = 0.392;
  box(band, ivory, 0, 0.72, 0, 1.71, 0.038, 0.49, 0.016);
  print(band, 0, 0.746, 0, 1.58, 0.45, 'C   /   AUX', 0.257, '#1f3641');
  const deck = group(base, 4.57, 0, 1.39);
  shadow(deck, 0, 0.01, 0, 6.44, 5.86);
  box(deck, rubber, 0, 0.25, 0, 4.52, 0.49, 4.63, 0.207);
  box(deck, steel, 0, 0.51, 0, 4.45, 0.17, 4.53, 0.08);
  box(deck, graphite, 0, 0.607, 0, 4.334, 0.12, 4.416, 0.054);
  for (const x of [-1.91, 1.91]) for (const z of [-1.942, 1.942]) screw(deck, x, 0.668, z, 0.082);
  box(deck, edge, 0, 0.719, -0.954, 3.8, 0.144, 1.596, 0.064);
  const display = texture(768, 300, () => {});
  film(
    deck,
    keep(new T.MeshBasicMaterial({ map: display })),
    0,
    0.796,
    -0.95,
    3.558,
    1.367,
  ).receiveShadow = false;
  const keys = [];
  for (const [i, key] of ['start', 'stop'].entries()) {
    const x = (i - 0.5) * 2;
    const p = group(deck, x, 0.674, 0.799);
    p.userData.pick = key;
    cyl(p, rubber, 0, 0.073, 0, 0.683, 0.15);
    cyl(p, chrome, 0, 0.163, 0, 0.61, 0.098);
    cyl(p, edge, 0, 0.25, 0, 0.54, 0.106);
    const button = group(p);
    keys.push(button);
    cyl(button, i ? scarlet : green, 0, 0.36, 0, 0.478, 0.245);
    ring(button, i ? scarlet : green, 0, 0.483, 0, 0.441, 0.03);
    print(button, 0, 0.489, 0, 0.51, 0.412, i ? '■' : '▶', 0.33);
    print(deck, x, 0.681, 1.746, 1.1, 0.395, i ? 'STOP' : 'RUN', 0.269);
  }
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 19, 0.01], 0.94]
      : id === 'shaft'
        ? [[1.1, 2.17, -1.58], [18, 6.5, 0], 2.68]
        : [[0, 1.09, 0], [5.7, 14, 15], 0.854];
  const camera = benchCamera(host, st, [], act, pose);
  function update(s) {
    const running = s.stage === 'run';
    routes.forEach((banks, i) =>
      banks.forEach((bank, j) => (bank.visible = j === ((s.bits >> i) & 1))),
    );
    keys[0].position.y = running ? -0.14 : 0;
    const c = display.image.getContext('2d');
    c.fillStyle = '#0c1d21';
    c.fillRect(0, 0, 768, 300);
    c.font = 'bold 54px monospace';
    c.fillStyle = running ? '#59ffbc' : '#d4e3e4';
    c.fillText(running ? '● RUN' : editable(s) ? '⇄ SELECT' : '■ STOP', 37, 71);
    c.textAlign = 'right';
    c.fillText('1 ~', 727, 71);
    c.textAlign = 'left';
    c.fillStyle = '#43595b';
    c.fillRect(36, 104, 696, 4);
    const [m, a] = signs(s.bits);
    c.font = 'bold 125px monospace';
    c.fillStyle = '#ffcb62';
    c.fillText('M ' + m, 50, 249);
    c.fillStyle = '#74ecd1';
    c.fillText('A ' + a, 465, 249);
    display.needsUpdate = true;
    camera.paint();
  }
  return {
    ...camera,
    update,
    view(id) {
      if (id !== 'in' && id !== 'out') st.controls.enabled = id !== 'shaft';
      camera.view(id);
    },
    turn(angle) {
      wheel.rotation.x = -angle;
      camera.paint();
    },
  };
}
