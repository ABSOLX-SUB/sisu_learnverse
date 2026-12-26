import * as T from 'three';
// Shared motor, shaft index and deck for the induction motor experiments.
export function motorRig(studio, number, phases = 1) {
  const {
    scene,
    group,
    mesh,
    box,
    cyl,
    ring,
    mat,
    print,
    shadow,
    screw,
    chrome,
    edge,
    amber,
    rubber,
    graphite,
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
    'SISU     /     ELECTRICAL MACHINES     •     EM  ' + number,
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
  print(motor, -0.38, 1.923, -0.17, 1.24, 0.34, phases + '~   IM  /  04', 0.185, '#16242c');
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

  return { base, wheel, wire, axial, steel, ivory, teal };
}
