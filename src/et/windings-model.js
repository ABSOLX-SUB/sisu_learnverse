import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { reading, testing, fitted } from './windings-state.js';

export function windingBench(host, pick) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    group,
    mesh,
    box,
    cyl,
    ring,
    texture,
    mat,
    film,
    print,
    shadow,
    screw,
    chrome,
    edge,
    amber,
    rubber,
    graphite,
    brass,
    scarlet,
    keep,
    trim,
    paper,
  } = studio;
  const pi = Math.PI;
  const teal = mat(0x087878, 0.44, 0.36),
    enamel = mat(0x0d9594, 0.41, 0.33),
    steel = mat(0x84929b, 0.69, 0.38),
    deck = mat(0x35434b, 0.53, 0.51),
    ivory = mat(0xd4dace, 0.19, 0.42);
  const wire = (p, m, points, r = 0.063) =>
    mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((q) => new T.Vector3(...q))),
        48,
        r,
        10,
        false,
      ),
      m,
    );
  const axial = (p, m, x, y, z, r, w, n) => {
    const a = cyl(p, m, x, y, z, r, w, n);
    a.rotation.z = pi / 2;
    return a;
  };
  shadow(scene, 0, 0.006, 0, 21, 13);
  const base = group(scene, 0, 0.53, 0);
  box(base, rubber, 0, -0.32, 0, 14.66, 0.34, 8.26, 0.16);
  box(base, steel, 0, -0.17, 0, 14.84, 0.25, 8.41, 0.11);
  box(base, deck, 0, -0.074, 0, 14.75, 0.146, 8.32, 0.07);
  for (const x of [-7.04, 7.04]) for (const z of [-3.87, 3.87]) screw(base, x, 0, z, 0.111);
  print(
    base,
    -2.56,
    0.007,
    -3.78,
    7,
    0.36,
    'SISU     /     ELECTRICAL MACHINES     •     EM  01',
    0.22,
  );
  // Foot-mounted motor. Cooling ribs run lengthwise between the end shields.
  const motor = group(base, -2.88, 1.62, -1.58);
  shadow(base, -2.87, 0.014, -1.58, 8, 4.55);
  for (const sign of [-1, 1]) {
    box(motor, teal, 0, -1.48, sign * 1.03, 4.22, 0.27, 0.69, 0.08);
    box(motor, teal, 0, -1.11, sign * 0.78, 3.15, 0.56, 0.43, 0.04).rotation.x = -sign * 0.42;
    for (const x of [-1.83, 1.83]) {
      cyl(motor, chrome, x, -1.34, sign * 1.07, 0.18, 0.04);
      cyl(motor, steel, x, -1.27, sign * 1.07, 0.129, 0.12, 6);
    }
  }
  axial(motor, teal, 0, 0, 0, 1.22, 3.65, 72);
  for (let i = 0; i < 36; i++) {
    const f = group(motor);
    f.rotation.x = (i * pi) / 18;
    box(f, enamel, 0, 1.285, 0, 3.54, 0.2, 0.065, 0.026);
  }
  for (const side of [-1, 1]) {
    for (const [x, r, w, m] of [
      [1.86, 1.39, 0.16, teal],
      [1.975, 1.35, 0.07, steel],
      [2.08, 1.31, 0.16, enamel],
      [2.22, 1.125, 0.18, teal],
      [2.34, 0.86, 0.105, teal],
      [2.43, 0.54, 0.12, steel],
      [2.5, 0.39, 0.05, edge],
    ])
      axial(motor, m, x * side, 0, 0, r, w, 72);
    for (let i = 0; i < 8; i++) {
      const f = group(motor);
      f.rotation.x = ((i + 0.5) * pi) / 4;
      axial(f, chrome, 2.18 * side, 1.21, 0, 0.087, 0.106, 6);
      box(f, enamel, 2.34 * side, 0.8, 0, 0.15, 0.56, 0.074, 0.028);
    }
  }
  axial(motor, graphite, -2.57, 0, 0, 1.17, 0.6, 72);
  for (let i = 0; i < 32; i++) {
    const f = group(motor);
    f.rotation.x = (i * pi) / 16;
    box(f, teal, -2.56, 1.18, 0, 0.66, 0.1, 0.145, 0.036);
  }
  axial(motor, teal, -2.91, 0, 0, 1.235, 0.09);
  for (let i = 1; i <= 6; i++)
    ring(motor, rubber, -2.96, 0, 0, 0.16 * i, 0.047).rotation.y = pi / 2;
  box(motor, teal, -0.38, 1.43, 0, 1.86, 0.54, 1.5, 0.1);
  box(motor, rubber, -0.38, 1.71, 0, 1.95, 0.065, 1.56, 0.025);
  box(motor, enamel, -0.38, 1.8, 0, 1.96, 0.14, 1.58, 0.06);
  for (const x of [-1.2, 0.44]) for (const z of [-0.62, 0.62]) screw(motor, x, 1.874, z, 0.067);
  box(motor, steel, -0.38, 1.89, 0, 1.37, 0.046, 0.94, 0.02);
  print(motor, -0.38, 1.923, -0.17, 1.24, 0.34, '1~   IM  /  04', 0.185, '#16242c');
  print(motor, -0.38, 1.923, 0.15, 1.18, 0.27, '50 Hz    IP 54', 0.14, '#16242c');
  // Flexible conduit from the terminal cover to the insulated breakout.
  axial(motor, chrome, -1.46, 1.46, 0, 0.2, 0.31, 6);
  wire(
    motor,
    rubber,
    [
      [-1.6, 1.46, 0],
      [-2.57, 1.57, 0.12],
      [-3.52, 0.9, 0.37],
      [-3.63, -0.52, 1.04],
      [-3.54, -1.43, 2.87],
    ],
    0.118,
  );
  const wheel = group(motor, 3.73);
  axial(motor, chrome, 3.22, 0, 0, 0.225, 1.56);
  axial(wheel, graphite, 0, 0, 0, 1.05, 0.31, 80);
  axial(wheel, steel, 0.162, 0, 0, 1.02, 0.034, 80);
  axial(wheel, edge, 0.191, 0, 0, 0.918, 0.03, 80);
  for (let i = 0; i < 12; i++) {
    const f = group(wheel);
    f.rotation.x = (i * pi) / 6;
    box(
      f,
      i === 0 ? amber : steel,
      0.22,
      0.685,
      0,
      0.055,
      i === 0 ? 0.455 : 0.22,
      i === 0 ? 0.19 : 0.045,
      0.015,
    );
  }
  axial(wheel, chrome, 0.229, 0, 0, 0.385, 0.12);
  axial(wheel, graphite, 0.315, 0, 0, 0.246, 0.106, 6);
  box(wheel, amber, 0, 1.047, 0, 0.32, 0.025, 0.19);
  box(wheel, amber, -0.165, 0.69, 0, 0.04, 0.72, 0.16);
  const board = group(base, -2.64, 0.16, 2.28);
  shadow(base, -2.64, 0.009, 2.28, 10.7, 3.36);
  box(board, rubber, 0, -0.055, 0, 8.44, 0.2, 2.66, 0.08);
  box(board, ivory, 0, 0.053, 0, 8.38, 0.09, 2.6, 0.044);
  for (const x of [-3.96, 3.96]) for (const z of [-1.09, 1.09]) screw(board, x, 0.1, z, 0.074);
  const sockets = {};
  for (const [i, k] of [...'ABCD'].entries()) {
    const x = (i - 1.5) * 1.96;
    const port = group(board, x, 0.11, 0);
    port.userData.pick = k;
    box(port, graphite, 0, 0.02, 0, 1.77, 0.032, 2.24, 0.03);
    print(port, 0, 0.05, -0.78, 1, 0.55, k, 0.48);
    cyl(port, rubber, 0, 0.11, 0.15, 0.557, 0.14);
    cyl(port, steel, 0, 0.19, 0.15, 0.448, 0.07);
    cyl(port, brass, 0, 0.25, 0.15, 0.319, 0.115);
    cyl(port, edge, 0, 0.312, 0.15, 0.187, 0.012);
    sockets[k] = { x: x - 2.64, light: ring(port, amber, 0, 0.189, 0.15, 0.502, 0.038) };
  }
  // Rubber overmould, recessed LCD and knurled resistance selector.
  const meter = group(base, 4.59, 0, 0);
  shadow(base, 4.59, 0.01, 0, 6.6, 10.6);
  box(meter, amber, 0, 0.47, 0, 4.28, 0.93, 7.56, 0.35);
  box(meter, graphite, 0, 0.89, 0, 3.92, 0.3, 7.1, 0.15);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 8; i++)
      box(meter, rubber, side * 2.09, 0.48, -0.54 + i * 0.238, 0.16, 0.59, 0.103, 0.043);
    for (const z of [-3.16, 3.16]) screw(meter, side * 1.696, 1.05, z);
  }
  print(meter, 0, 1.053, -3.17, 3, 0.33, 'SISU   •   DM 420', 0.223, '#ffcb5b');
  box(meter, edge, 0, 1.11, -2, 3.51, 0.24, 1.84, 0.105);
  const lcd = texture(768, 366, () => {});
  film(meter, keep(new T.MeshBasicMaterial({ map: lcd })), 0, 1.237, -2, 3.22, 1.54).receiveShadow =
    false;
  const dial = group(meter, 0, 1.075, 0.697);
  dial.userData.pick = 'ohm';
  cyl(dial, trim, 0, 0.019, 0, 1.36, 0.08, 80);
  for (const [label, x] of [
    ['OFF', -1],
    ['Ω', 1],
  ])
    print(dial, x, 0.081, -1.144, 0.78, 0.46, label, 0.295, x > 0 ? '#ffcb5b' : undefined);
  const knob = group(dial);
  cyl(knob, rubber, 0, 0.177, 0, 1.03, 0.33, 64);
  for (let i = 0; i < 36; i++) {
    const g = group(knob);
    g.rotation.y = (i * pi) / 18;
    box(g, graphite, 0, 0.2, 1.015, 0.087, 0.26, 0.086);
  }
  cyl(knob, trim, 0, 0.36, 0, 0.97, 0.087);
  box(knob, edge, 0, 0.494, 0, 0.58, 0.343, 1.92, 0.132);
  box(knob, amber, 0, 0.672, -0.651, 0.147, 0.024, 0.44, 0.009);
  const plugs = group(base);
  for (const [i, m] of [rubber, scarlet].entries()) {
    const x = i ? 1 : -1;
    print(meter, x, 1.056, 2.37, 1, 0.362, i ? 'V Ω' : 'COM', 0.225);
    cyl(meter, m, x, 1.103, 2.976, 0.375, 0.116);
    ring(meter, chrome, x, 1.176, 2.976, 0.22, 0.026);
    cyl(meter, edge, x, 1.176, 2.976, 0.196, 0.025);
    cyl(plugs, m, 4.59 + x, 1.415, 2.976, 0.203, 0.45);
  }
  // Build a fixed set of lead routes once so probing never allocates new GPU buffers.
  const routes = [rubber, scarlet].map((m, i) =>
    Object.fromEntries(
      ['', ...'ABCD'].map((k) => {
        const lead = group(plugs);
        const x = k ? sockets[k].x : 1.974,
          z = k ? 2.43 : 1.22 - i * 1.58;
        const y = k ? 0.61 : 0.05;
        cyl(lead, chrome, x, y + 0.143, z, 0.073, 0.286);
        cyl(lead, m, x, y + 0.655, z, 0.19, 0.827);
        for (let j = 0; j < 4; j++) ring(lead, m, x, y + 0.819 + 0.067 * j, z, 0.19, 0.021);
        cyl(lead, m, x, y + 0.391, z, 0.268, 0.083);
        const mx = i ? 5.59 : 3.59;
        wire(
          lead,
          m,
          [
            [mx, 1.61, 2.976],
            [mx, 1.55, 3.54],
            [mx - 0.55, 0.287, 4.36 + i * 0.3],
            [(mx + x) / 2, 0.16, 4.376 + i * 0.422],
            [x + 0.327, 0.575, 4.04 + i * 0.19],
            [x, y + 1.22, z + 0.42],
            [x, y + 1.048, z],
          ],
          0.073,
        );
        return [k, lead];
      }),
    ),
  );
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 19, 0.01], 0.948]
      : id === 'shaft'
        ? [[0.9, 2.16, -1.58], [18, 6.5, 0], 2.67]
        : [[0, 1.17, 0.28], [4.7, 15, 15], 0.85];
  const driver = benchCamera(host, studio, [], pick, pose);
  function update(s) {
    const on = testing(s);
    plugs.visible = on || s.stage === 'meter';
    routes.forEach((row, i) =>
      Object.entries(row).forEach(([k, obj]) => (obj.visible = k === (s.leads[i] || ''))),
    );
    for (const [k, { light }] of Object.entries(sockets)) light.visible = s.leads.includes(k);
    knob.rotation.y = on ? -0.716 : 0.716;
    const c = lcd.image.getContext('2d');
    c.fillStyle = on ? '#d2e6bb' : '#8b9987';
    c.fillRect(0, 0, 768, 366);
    c.fillStyle = '#182b27';
    c.textAlign = 'left';
    c.font = 'bold 48px monospace';
    c.fillText(on ? 'AUTO   ' + s.leads : 'OFF', 38, 72);
    c.textAlign = 'right';
    c.font = 'bold 171px monospace';
    c.fillText(on ? (s.leads.length === 2 ? reading(s.leads) : 'OL') : '', 731, 272);
    if (on) for (let i = 0; i < 51; i++) c.fillRect(41 + i * 13.6, 323, 6, i % 5 ? -11 : -24);
    lcd.needsUpdate = true;
    if (!fitted(s)) wheel.rotation.x = 0;
    driver.paint();
  }
  return {
    ...driver,
    update,
    turn(a) {
      wheel.rotation.x = -a;
      driver.paint();
    },
  };
}
