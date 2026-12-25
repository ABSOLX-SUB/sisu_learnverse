import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { field, armature, energized } from './shunt-state.js';

export function shuntBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mat,
    box,
    cyl,
    mesh,
    ring,
    shadow,
    screw,
    chrome,
    brass,
    graphite,
    edge,
    rubber,
    amber,
    paper,
    print,
    trim,
  } = st;
  const pi = Math.PI,
    steel = mat(0x97a7ab, 0.73, 0.31),
    teal = mat(0x08736e, 0.39, 0.31),
    midnight = mat(0x243a47, 0.38, 0.33),
    copper = mat(0xdd722c, 0.78, 0.24),
    enamel = mat(0xa94018, 0.54, 0.29),
    mint = mat(0x52e7c1, 0.21, 0.28),
    red = mat(0xb22b21),
    green = mat(0x098466);
  const axial = (p, m, x, y, z, r, w, n = 64) => {
    const o = cyl(p, m, x, y, z, r, w, n);
    o.rotation.x = pi / 2;
    return o;
  };
  function lead(p, m, pts, r = 0.074) {
    return mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((pt) => new T.Vector3(...pt))),
        36,
        r,
        10,
        false,
      ),
      m,
    );
  }
  shadow(scene, 0, 0.004, 0, 21, 14);
  const base = group(scene, 0, 0.52, 0);
  box(base, rubber, 0, -0.3, 0, 14.1, 0.4, 8.72, 0.17);
  box(base, steel, 0, -0.12, 0, 14.36, 0.27, 8.94, 0.11);
  box(base, midnight, 0, 0.04, 0, 14.09, 0.12, 8.7, 0.06);
  for (const x of [-6.8, 6.8]) for (const z of [-4.12, 4.12]) screw(base, x, 0.1, z);
  const h = 2.18;
  const motor = group(base, 0, h, -1.48);
  shadow(base, 0, 0.103, -1, 16, 9);
  box(motor, graphite, 0, -1.88, 0, 9.18, 0.36, 3.84, 0.12);
  box(motor, steel, 0, -1.66, 0, 8.98, 0.14, 3.74, 0.055);
  // Laminated rotor, distributed copper conductors and split commutator.
  const rotor = group(motor);
  axial(rotor, chrome, 0, 0, 0.65, 0.223, 6.53);
  axial(rotor, trim, 0, 0, 0, 1.06, 2.8);
  for (let i = 0; i < 24; i++) {
    const r = group(rotor);
    r.rotation.z = (i * pi) / 12;
    box(r, steel, 0, 1.084, 0, 0.19, 0.15, 2.59, 0.02);
    box(r, copper, 0.139, 1.096, 0, 0.081, 0.084, 2.79, 0.026);
    for (const side of [-1, 1]) {
      const cap = group(r, 0, 0.76, side * 1.46);
      cap.rotation.z = -0.34;
      box(cap, i % 2 ? enamel : copper, 0, 0, 0, 0.149, 0.786, 0.245, 0.069);
    }
    box(r, copper, 0, 0.569, 2.054, 0.134, 0.08, 0.756, 0.012);
  }
  axial(rotor, edge, 0, 0, 2.054, 0.539, 0.8);
  for (const z of [-1.25, 1.25]) axial(rotor, brass, 0, 0, z, 1.172, 0.064);
  // Rear bearing pedestal and front brush holders.
  for (const z of [-2, 2.83]) {
    box(motor, teal, 0, -1.03, z, 1.24, 1.64, 0.45, 0.114);
    axial(motor, teal, 0, 0, z, 0.725, 0.46);
    axial(motor, chrome, 0, 0, z + 0.23, 0.505, 0.1);
    axial(motor, graphite, 0, 0, z + 0.303, 0.388, 0.11);
  }
  for (const side of [-1, 1]) {
    const right = side === 1;
    const stator = group(motor);
    stator.scale.x = side;
    stator.userData.pick = 'field';
    box(stator, teal, 3.89, -0.02, 0, 0.64, 3.25, 3.31, 0.125);
    box(stator, teal, 3.94, -1.421, 0, 1.055, 0.35, 3.56, 0.06);
    for (const z of [-1.45, 1.45]) screw(stator, 4.26, -1.228, z);
    box(stator, steel, 2.62, 0, 0, 2.18, 1.54, 1.6, 0.16);
    box(stator, graphite, 1.424, 0, 0, 0.341, 2.031, 2.964, 0.126);
    // Insulated bobbins with individual turns of varnished wire.
    for (const x of [1.72, 3.44]) cyl(stator, rubber, x, 0, 0, 1.409, 0.17).rotation.z = pi / 2;
    cyl(stator, enamel, 2.58, 0, 0, 1.24, 1.62).rotation.z = pi / 2;
    for (let i = 0; i < 15; i++) {
      const turn = ring(
        stator,
        i % 3 === 0 ? enamel : copper,
        1.847 + i * 0.105,
        0,
        0,
        1.265,
        0.064,
      );
      turn.rotation.set(0, pi / 2, 0);
    }
    const brush = group(motor);
    brush.userData.pick = 'armature';
    box(brush, edge, side * 0.847, 0, 2.06, 0.48, 0.37, 0.46, 0.028);
    box(brush, brass, side * 1.298, 0, 2.06, 0.7, 0.643, 0.65, 0.055);
    box(brush, trim, side * 1.339, -0.93, 2.06, 0.45, 1.32, 0.484, 0.045);
    screw(brush, side * 1.29, 0.323, 2.06);

    // The two armature leads terminate at opposite brushes. The return runs
    // through a recessed channel under the front bearing.
    const stem = [
      [side * 1.61, 0, 2.06],
      [side * 1.99, 0.072, 2.11],
    ];
    const arm = right
      ? [
          [2.8, -0.52, 2.036],
          [4.46, -0.538, 1.964],
          [5.56, -0.609, 2.35],
          [5.566, -1.104, 2.856],
        ]
      : [
          [-2.45, -1.67, 2.37],
          [-2.34, -2.06, 2.565],
          [2.7, -2.18, 2.568],
          [3.48, -1.313, 2.63],
          [4.094, -1.104, 2.856],
        ];
    lead(motor, right ? amber : rubber, [...stem, ...arm], 0.083);
  }

  cyl(base, chrome, -2.34, 0.13, 1.085, 0.208, 0.057);
  cyl(base, rubber, -2.34, 0.183, 1.085, 0.157, 0.078);
  // Field return via the far stator.
  lead(base, rubber, [
    [-4.329, 1.84, -2.21],
    [-4.84, 1.774, -3.433],
    [-3.621, 1.69, -3.728],
    [3.54, 1.69, -3.728],
    [4.81, 1.77, -3.44],
    [4.329, 1.84, -2.21],
  ]);
  box(base, graphite, 4.329, 1.84, -2.21, 0.37, 0.53, 0.52, 0.062);
  // A face-on index wheel makes direction visible from the shaft end.
  const disk = group(rotor, 0, 0, 3.425);
  axial(disk, chrome, 0, 0, 0, 1.22, 0.285, 84);
  axial(disk, graphite, 0, 0, 0.148, 1.161, 0.048, 84);
  for (let i = 0; i < 24; i++) {
    const g = group(disk);
    g.rotation.z = (i * pi) / 12;
    if (i % 4 === 0) axial(g, edge, 0, 0.737, 0.176, 0.167, 0.02);
    box(
      g,
      i === 0 ? amber : paper,
      0,
      1.04,
      0.179,
      i === 0 ? 0.164 : 0.036,
      i % 3 === 0 ? 0.192 : 0.096,
      0.017,
    );
  }
  box(disk, amber, 0, 0.729, 0.201, 0.19, 0.681, 0.048, 0.02);
  axial(disk, steel, 0, 0, 0.231, 0.45, 0.145);
  axial(disk, brass, 0, 0, 0.326, 0.322, 0.119, 6);
  axial(disk, chrome, 0, 0, 0.409, 0.181, 0.078);
  // Selector banks and insulated terminals.
  const switches = [];
  for (const side of [-1, 1]) {
    const f = side === -1,
      x = side * 4.83,
      color = f ? mint : amber;
    const panel = group(base, x, 0.484, 2.39);
    panel.userData.pick = f ? 'field' : 'armature';
    box(panel, rubber, 0, -0.149, 0, 3.6, 0.501, 3.26, 0.118);
    box(panel, steel, 0, 0.092, 0, 3.58, 0.19, 3.254, 0.083);
    box(panel, graphite, 0, 0.194, 0, 3.44, 0.06, 3.11, 0.035);
    box(panel, color, 0, 0.234, -1.443, 3.26, 0.018, 0.067);
    print(
      panel,
      0,
      0.239,
      1.222,
      3.04,
      0.386,
      f ? 'F   /   FIELD' : 'A   /   ARMATURE',
      0.249,
      f ? '#80ffda' : '#ffcf75',
    );
    for (const sign of [-1, 1]) {
      const m = sign < 0 ? rubber : color;
      cyl(panel, chrome, sign * 0.736, 0.272, -1.014, 0.25, 0.096);
      cyl(panel, m, sign * 0.736, 0.412, -1.014, 0.185, 0.27);
      cyl(panel, brass, sign * 0.736, 0.56, -1.014, 0.113, 0.08);
      const px = x + sign * 0.736;
      if (f) {
        const tx = side * 4.329;
        const tz = sign * 0.73 - 1.48;
        box(base, graphite, tx, 1.84, tz, 0.37, 0.53, 0.52, 0.062);
        lead(
          base,
          m,
          [
            [px, 1.076, 1.376],
            [px, 0.98 + 0.31, 0.759],
            [side * (6.162 + 0.37 * sign), 0.727, -0.317],
            [side * (6.02 + 0.29 * sign), 1.38, tz],
            [tx, 1.84, tz],
          ],
          0.086,
        );
      }
      print(panel, sign * 1.24, 0.232, 0, 0.516, 0.6, sign < 0 ? '+' : '−', 0.452);
    }
    cyl(panel, edge, 0, 0.26, 0.14, 0.937, 0.085);
    cyl(panel, chrome, 0, 0.341, 0.14, 0.845, 0.127);
    const knob = group(panel, 0, 0.405, 0.14);
    cyl(knob, rubber, 0, 0.217, 0, 0.71, 0.434);
    for (let i = 0; i < 32; i++) {
      const rib = group(knob);
      rib.rotation.y = (i * pi) / 16;
      box(rib, trim, 0, 0.222, -0.72, 0.069, 0.352, 0.045);
    }
    cyl(knob, trim, 0, 0.447, 0, 0.636, 0.058);
    box(knob, color, 0, 0.488, -0.459, 0.115, 0.046, 0.344, 0.016);
    switches.push(knob);
  }

  // Engraved nameplate and power indicator beside the armature controls.
  const tag = group(base, 5.56, 0.177, -1.24);
  box(tag, steel, 0, 0, 0, 2.02, 0.112, 2.53, 0.074);
  box(tag, graphite, 0, 0.061, 0, 1.92, 0.03, 2.428, 0.03);
  print(tag, 0, 0.085, -0.83, 1.75, 0.31, 'DC   /   SHUNT', 0.209);
  print(tag, 0, 0.085, -0.42, 1.75, 0.29, 'ET   2.5.3', 0.19, '#ffce80');
  box(tag, brass, 0, 0.087, -0.12, 1.54, 0.013, 0.025);
  const lamp = mat(0x175c45, 0.11, 0.23);
  cyl(tag, chrome, 0, 0.114, 0.446, 0.296, 0.11);
  cyl(tag, lamp, 0, 0.204, 0.446, 0.229, 0.095);
  print(tag, 0, 0.085, 0.936, 1.47, 0.255, 'POWER', 0.165);
  const deck = group(base, 0, 0.506, 3.33);
  box(deck, steel, 0, -0.125, 0, 5.51, 0.518, 1.5, 0.109);
  box(deck, graphite, 0, 0.139, 0, 5.39, 0.093, 1.388, 0.05);
  const buttons = [];
  for (const side of [-1, 1]) {
    const key = group(deck, side * 1.293, 0.201, 0);
    key.userData.pick = side < 0 ? 'run' : 'stop';
    box(key, edge, 0, 0, 0, 2.357, 0.162, 1.024, 0.096);
    const cap = group(key);
    box(cap, side < 0 ? green : red, 0, 0.149, 0, 2.13, 0.235, 0.843, 0.097);
    print(cap, 0, 0.273, 0, 1.91, 0.478, side < 0 ? '▶  RUN' : '■  STOP', 0.292);
    buttons.push(cap);
  }
  const camera = benchCamera(host, st, [], act, (mode) =>
    mode === 'shaft'
      ? [[0, 2.56, 1], [0, 5.56, 15], 1.51]
      : mode === 'top'
        ? [[0, 0, 0], [0, 18, 0.01], 0.95]
        : [[0, 1.41, 0], [5, 11, 16], 0.86],
  );
  return {
    ...camera,
    update(s) {
      switches[0].rotation.y = field(s.bits) * 1.42;
      switches[1].rotation.y = armature(s.bits) * 1.42;
      lamp.emissive.setHex(energized(s) ? 0x32fa9b : 0);
      buttons[0].position.y = energized(s) ? -0.089 : 0;
      buttons[1].position.y = s.power === 'coast' ? -0.089 : 0;
      camera.paint();
    },
    turn(angle) {
      rotor.rotation.z = -angle;
      camera.paint();
    },
  };
}
