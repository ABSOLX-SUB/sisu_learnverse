import * as T from 'three';

export function coilBoard(studio, load, block, state, config) {
  const { mesh, box, ring, mat, print, cyl, black, chrome, edge, trim } = studio;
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
  // Schematic return paths outside the core. Positive current runs left to right.
  const field = studio.group(load, 0, 0, 0);
  const lines = studio.keep(new T.MeshBasicMaterial({ transparent: true, depthWrite: false }));
  const arrows = [];
  for (const side of [-1, 1]) {
    for (const radius of [0.56, 0.73]) {
      const bend = radius * side;
      const width = 1.39 + (radius - 0.56);
      const path = new T.CatmullRomCurve3(
        [
          [-1.18, 0, 0],
          [-width, 0, bend * 0.15],
          [-width + 0.08, 0, bend * 0.63],
          [-0.89, 0, bend * 0.93],
          [0, 0, bend],
          [0.89, 0, bend * 0.93],
          [width - 0.08, 0, bend * 0.63],
          [width, 0, bend * 0.15],
          [1.18, 0, 0],
        ].map((p) => new T.Vector3(...p)),
        true,
      );
      const loop = mesh(field, new T.TubeGeometry(path, 96, 0.013, 6, true), lines);
      loop.castShadow = loop.receiveShadow = false;
      if (radius > 0.6) {
        const arrow = mesh(field, new T.ConeGeometry(0.074, 0.185, 12), lines, 0, 0, bend);
        arrow.castShadow = arrow.receiveShadow = false;
        arrows.push(arrow);
      }
    }
  }
  const key = studio.group(block, -1.55, 1.22, 1.67);
  key.userData.pick = 'coil';
  box(key, edge, 0, 0.048, 0, 1.24, 0.17, 1.2, 0.085);
  const rocker = studio.group(key, 0, 0.19, 0);
  const cap = mat(0x30404b, 0.18, 0.36);
  box(rocker, cap, 0, 0, 0, 1.065, 0.224, 1.024, 0.072);
  print(rocker, 0, 0.123, 0.145, 0.94, 0.42, '+ R', 0.305);
  const lamp = mat(0x201807);
  box(rocker, lamp, 0, 0.119, -0.256, 0.59, 0.021, 0.102, 0.01);
  box(block, edge, 0.73, 1.294, 1.68, 2.95, 0.188, 1.24, 0.089);
  const meter = studio.texture(570, 200, () => {});
  studio.film(
    block,
    studio.keep(new T.MeshBasicMaterial({ map: meter })),
    0.73,
    1.4,
    1.68,
    2.85,
    1,
  );
  const c = meter.image.getContext('2d');
  return (ms) => {
    rocker.rotation.x = state.winding ? 0.18 : -0.18;
    lamp.emissive.set(state.winding ? 0xff8a16 : 0x093732);
    const { channel, energyUJ } = config.sample(state, ms);
    field.visible = state.stage === 'demo' && Math.abs(channel) > 0.05;
    lines.color.set(channel >= 0 ? 0x5ceaf9 : 0xffae65);
    lines.opacity = Math.min(1, Math.sqrt(Math.abs(channel) / 32));
    for (const arrow of arrows) arrow.rotation.z = (Math.sign(channel) * Math.PI) / 2;
    c.fillStyle = '#07191e';
    c.fillRect(0, 0, 570, 200);
    c.fillStyle = '#b1cfd7';
    c.font = 'bold 32px monospace';
    c.fillText('FIELD   ½LI²', 22, 49);
    c.fillStyle = '#ffdf9a';
    c.font = 'bold 54px monospace';
    c.fillText(energyUJ.toFixed(2) + ' µJ', 22, 118);
    c.fillStyle = state.winding ? '#ffb069' : '#78e6f7';
    c.font = 'bold 32px monospace';
    c.fillText(state.winding ? 'R ON' : 'R OFF', 420, 49);
    c.fillStyle = '#35525d';
    c.fillRect(22, 148, 526, 24);
    c.fillStyle = channel >= 0 ? '#5ceaf9' : '#ffae65';
    c.fillRect(285, 148, (258 * channel) / config.model(state).peak, 24);
    c.fillStyle = '#edf9ff';
    c.fillRect(282, 140, 6, 40);
    c.font = 'bold 34px monospace';
    c.fillText('− I +', 420, 115);
    meter.needsUpdate = true;
  };
}
