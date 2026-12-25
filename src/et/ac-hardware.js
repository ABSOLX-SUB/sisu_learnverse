import * as T from 'three';
export function woundCoil(studio, load) {
  const { mesh, ring, mat, cyl, black, chrome, trim } = studio;
  const enamel = mat(0xc25722, 0.63, 0.25),
    ferrite = mat(0x393334, 0.25, 0.42);
  const axial = (m, x, r, length) =>
    (cyl(load, m, x, 0, 0, r, length, 48).rotation.z = Math.PI / 2);
  axial(ferrite, 0, 0.31, 2.69);
  for (const end of [-1, 1]) {
    axial(black, end * 1.108, 0.45, 0.112);
    axial(chrome, end * 1.48, 0.054, 0.51);
    axial(trim, end * 1.236, 0.333, 0.113);
    ring(load, black, end * 1.3, 0, 0, 0.26, 0.021).rotation.y = Math.PI / 2;
  }
  // A single continuous enamelled winding with leads returning to the two pins.
  const points = [
    new T.Vector3(-1.73, 0, 0),
    new T.Vector3(-1.48, 0.26, 0),
    new T.Vector3(-1.22, 0.47, 0),
  ];
  const turns = 23;
  for (let i = 0; i <= turns * 20; i++) {
    const a = (i * Math.PI) / 10;
    points.push(
      new T.Vector3(-1.01 + (2.02 * i) / (turns * 20), 0.392 * Math.cos(a), 0.392 * Math.sin(a)),
    );
  }
  points.push(
    new T.Vector3(1.22, 0.47, 0),
    new T.Vector3(1.48, 0.26, 0),
    new T.Vector3(1.73, 0, 0),
  );
  mesh(load, new T.TubeGeometry(new T.CatmullRomCurve3(points), turns * 32, 0.043, 10), enamel);
}
export function testLeads(studio, source, block, pair) {
  const { scene, group, cyl, chrome, edge, ring, trim, rubber, print, mesh, mat } = studio;
  function plug(p, x, y, z, color) {
    const g = group(p, x, y, z);
    cyl(g, chrome, 0, 0.102, 0, 0.377, 0.193, 6);
    cyl(g, edge, 0, 0.214, 0, 0.307, 0.152);
    cyl(g, chrome, 0, 0.396, 0, 0.32, 0.267, 40);
    for (const h of [0.31, 0.38, 0.46]) ring(g, trim, 0, h, 0, 0.32, 0.009);
    cyl(g, color, 0, 0.657, 0, 0.228, 0.293);
    for (let i = 0; i < 5; i++) cyl(g, rubber, 0, 0.825 + i * 0.068, 0, 0.193 - i * 0.014, 0.054);
  }
  for (const outer of [true, false]) {
    const [color, jacket, label, ink] = pair[outer ? 0 : 1];
    const X = outer ? 1.18 : 2.72,
      B = outer ? 1.16 : -1.16;
    print(block, B, 1.223, 2.543, 1.777, 0.299, label, 0.207, ink);
    plug(source, X, 1.73, 3.36, color);
    plug(block, B, 1.23, 3.223, color);
    const x = X - 2.78,
      b = B + 4.28,
      z = outer ? 5.27 : 4.39;
    const path = new T.CatmullRomCurve3(
      [
        [x, 2.806, 2.78],
        [x, 3.066, 2.79],
        [x, 3.108, 3.37],
        [x, 1.653, 4.04],
        [x + 0.3, 0.28, z - 0.18],
        [(x + b) / 2, 0.12, z],
        [b - 0.3, 0.239, z - 0.17],
        [b, 1.412, 3.87],
        [b, 2.68, 3.29],
        [b, 2.625, 2.65],
        [b, 2.306, 2.643],
      ].map((p) => new T.Vector3(...p)),
    );
    mesh(scene, new T.TubeGeometry(path, 100, 0.09, 12), mat(jacket, 0.09, 0.45));
  }
}
