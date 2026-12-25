import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { trainer } from './analogue-fixture.js';
import { links, modes, reading, voltage } from './npn-state.js';

export function npnBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    box,
    cyl,
    group,
    mesh,
    mat,
    keep,
    texture,
    film,
    shadow,
    screw,
    ring,
    print,
    graphite,
    edge,
    amber,
    brass,
    chrome,
    scarlet,
    rubber,
  } = st;
  const { base, steel, board, caseMat, epoxy, green, yellow, mint, gold, basic, lead } =
    trainer(st);
  const dark = '#152731',
    white = '#fcfff5';
  const displays = [];
  function cap(p, x, z, w, name, id, color) {
    const cap = group(p, x, 0.68, z);
    cap.userData.pick = id;
    box(p, rubber, x, 0.56, z, w + 0.135, 0.135, 0.865, 0.063);
    box(cap, color, 0, 0, 0, w, 0.24, 0.75, 0.069);
    print(cap, 0, 0.126, 0, w - 0.1, 0.33, name, 0.254, color === scarlet ? white : dark);
    return cap;
  }
  const keys = {};
  let pilot;
  // Separate input and measurement modules, each with a recessed LCD.
  for (const side of [-1, 1]) {
    const p = group(base, 5.1 * side, 0.135, 0);
    box(p, graphite, 0, 0.24, 0, 3.02, 0.47, 7.95, 0.13);
    box(p, steel, 0, 0.452, 0, 3, 0.086, 7.83, 0.038);
    box(p, graphite, 0, 0.489, 0, 2.89, 0.108, 7.74, 0.047);
    for (const x of [-1.23, 1.23]) for (const z of [-3.63, 3.63]) screw(p, x, 0.55, z, 0.074);
    print(p, 0, 0.55, -3.43, 2.22, 0.38, side < 0 ? 'DC  /  SOURCE' : 'DC  /  METER', 0.254);
    box(p, edge, 0, 0.58, -2.1, 2.734, 0.125, 1.817, 0.063);
    const lcd = texture(600, 370, () => {});
    displays.push(lcd);
    film(p, keep(new T.MeshBasicMaterial({ map: lcd })), 0, 0.65, -2.1, 2.51, 1.61);
    if (side < 0) {
      keys.power = cap(p, 0, -0.39, 2.24, 'POWER', 'power', scarlet);
      print(p, 0, 0.55, 0.6, 2.42, 0.31, 'BASE   INPUT', 0.205);
      keys.low = cap(p, -0.6, 1.318, 1.04, '0 V', 'low', caseMat);
      keys.high = cap(p, 0.6, 1.318, 1.04, '5 V', 'high', caseMat);
      cyl(p, edge, -0.756, 0.571, 2.5, 0.196, 0.087);
      pilot = cyl(p, rubber, -0.756, 0.63, 2.5, 0.134, 0.054);
      print(p, 0.29, 0.55, 2.5, 1.38, 0.26, 'OUTPUT', 0.185);
    } else {
      for (const [i, id] of modes.entries()) {
        keys[id] = cap(p, 0, -0.357 + i * 1.168, 2.19, ['V BE', 'V CE', 'V R'][i], id, caseMat);
      }
    }
    print(
      p,
      0,
      0.55,
      3.236,
      2.24,
      0.272,
      side < 0 ? '5 V    •    LIMIT' : 'AUTO    /    V',
      0.159,
      '#b3c5c9',
    );
  }
  const pcb = group(base, 0, 0.34, 0);
  shadow(base, 0, 0.122, 0, 8.42, 10.3);
  box(pcb, epoxy, 0, -0.109, 0, 6.807, 0.211, 8.1, 0.08);
  box(pcb, board, 0, 0.01, 0, 6.77, 0.109, 8.054, 0.049);
  for (const x of [-3.095, 3.095]) for (const z of [-3.72, 3.72]) screw(pcb, x, 0.071, z, 0.118);
  const silk = mat(0xc4e0d6),
    trace = mat(0x18816c, 0.31, 0.4);
  for (const x of [-3.23, 3.23]) box(pcb, silk, x, 0.071, 0, 0.022, 0.005, 6.7);
  for (const z of [-3.82, 3.82, 0.01]) box(pcb, silk, 0, 0.071, z, 5.53, 0.005, 0.021);
  print(pcb, 0, 0.078, -3.51, 5.76, 0.32, 'SISU    /    NPN SWITCH     •     ET  3.4.2', 0.211);
  function track(points) {
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [u, v] = points[i];
      box(
        pcb,
        trace,
        (u + x) / 2,
        0.071,
        (v + z) / 2,
        Math.abs(u - x) + 0.068,
        0.007,
        Math.abs(v - z) + 0.068,
      );
    }
  }
  track([
    [-3.35, -2.29],
    [-3, -2.29],
  ]);
  track([
    [-0.92, -2.29],
    [-0.54, -2.29],
  ]);
  track([
    [0.065, -2.29],
    [0.065, -1.53],
    [-1.48, -1.53],
    [-1.48, 1.12],
    [-2.16, 1.12],
  ]);
  track([
    [-1.042, -0.38],
    [-1.042, -0.76],
  ]);
  track([
    [1.1, -0.76],
    [1.1, 0.25],
    [0, 0.25],
    [0, 1.12],
  ]);
  track([
    [2.16, 0.54],
    [2.16, 1.12],
  ]);
  // Vias to the input and common planes below the signal traces.
  for (const [x, z] of [
    [-1.2, -0.76],
    [2.16, 0.54],
  ]) {
    ring(pcb, brass, x, 0.09, z, 0.079, 0.023);
    cyl(pcb, edge, x, 0.083, z, 0.057, 0.02);
  }
  for (const [i, x] of [-2.16, 0, 2.16].entries()) {
    const xPin = 1.93 + (i - 1) * 0.47;
    track([
      [x, 3.01],
      [x, 3.58 - i * 0.125],
      [3.102 - i * 0.138, 3.58 - i * 0.125],
      [3.102 - i * 0.138, -1.37 + i * 0.12],
      [xPin, -1.37 + i * 0.12],
      [xPin, -1.65],
    ]);
  }
  function pad(x, z) {
    cyl(pcb, brass, x, 0.079, z, 0.141, 0.019);
    cyl(pcb, steel, x, 0.11, z, 0.093, 0.074);
  }
  const tan = mat(0xe6ca99),
    paint = [0x42291f, 0xee7222, 0xf7c336, 0x8638a8, 0x347cdb, 0x99999b, 0x16151b, 0xd12618].map(
      (c) => mat(c),
    );
  function resistor(x, z, color) {
    const part = group(pcb, x, 0.306, z);
    for (const d of [-1, 1]) {
      pad(x + d * 1.042, z);
      lead(
        part,
        chrome,
        [
          [d * 0.52, 0, 0],
          [d * 0.93, 0, 0],
          [d * 1.042, -0.045, 0],
          [d * 1.042, -0.186, 0],
        ],
        0.038,
      );
    }
    const core = cyl(part, tan, 0, 0, 0, 0.176, 1.34);
    core.rotation.z = Math.PI / 2;
    for (const sign of [-1, 1]) {
      cyl(part, tan, sign * 0.52, 0, 0, 0.202, 0.277).rotation.z = Math.PI / 2;
      mesh(part, new T.SphereGeometry(0.2, 32, 20), tan, sign * 0.62, 0, 0).scale.x = 0.51;
    }
    return [-0.47, -0.19, 0.091, 0.52].map((dx, i) => {
      const band = cyl(
        part,
        i === 3 ? brass : paint[color[i]],
        dx,
        0,
        0,
        Math.abs(dx) > 0.35 ? 0.206 : 0.18,
        0.096,
      );
      band.rotation.z = Math.PI / 2;
      return band;
    });
  }
  const bands = resistor(-1.962, -2.29, [1, 1, 0]);
  resistor(0, -0.76, [2, 3, 1]);
  const ratings = [330, 680, 1000].map((r) =>
    print(pcb, -1.962, 0.091, -2.91, 2.25, 0.28, `R1   ${r} Ω`, 0.206),
  );
  print(pcb, 0, 0.087, -0.288, 2.33, 0.29, 'RB   4.7 kΩ', 0.213);
  // Lens, reflector cup, die and moulded flange.
  const led = group(pcb, -0.235, 0.085, -2.29);
  const glass = mat(0xcf0d0b, 0.05, 0.18, {
    transparent: true,
    opacity: 0.79,
    emissive: 0xff1705,
    emissiveIntensity: 0,
  });
  for (const x of [-0.3, 0.3]) {
    pad(x - 0.235, -2.29);
    cyl(led, chrome, x, 0.31, 0, 0.041, 0.59);
  }
  cyl(led, glass, 0, 0.42, 0, 0.591, 0.119);
  cyl(led, glass, 0, 0.735, 0, 0.519, 0.583);
  mesh(led, new T.SphereGeometry(0.52, 48, 28, 0, 2 * Math.PI, 0, Math.PI / 2), glass, 0, 1.023, 0);
  mesh(led, new T.CylinderGeometry(0.28, 0.095, 0.28, 32), steel, 0, 0.747, 0);
  const die = cyl(led, scarlet, 0, 0.89, 0, 0.14, 0.05);
  const glow = new T.PointLight(0xff341b, 0, 3.8);
  led.add(glow);
  glow.position.y = 1.48;
  const halo = texture(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    g.addColorStop(0, '#fffde9');
    g.addColorStop(0.14, '#ffab66c2');
    g.addColorStop(0.36, '#ff30237d');
    g.addColorStop(1, '#ff0b0000');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  const flare = new T.Sprite(
    keep(
      new T.SpriteMaterial({
        map: halo,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
        depthTest: false,
      }),
    ),
  );
  led.add(flare);
  flare.position.y = 1.24;
  flare.scale.setScalar(2.9);
  print(pcb, -0.24, 0.091, -3, 1.4, 0.21, 'A    D1    K', 0.177);
  // Flat-front TO-92 with straight leads.
  const shape = new T.Shape();
  shape.moveTo(-0.824, 0);
  shape.lineTo(0.824, 0);
  shape.bezierCurveTo(0.83, 1.19, -0.83, 1.19, -0.824, 0);
  const body = mesh(
    pcb,
    new T.ExtrudeGeometry(shape, { depth: 1.315, bevelSize: 0.03, bevelThickness: 0.028 }),
    graphite,
    1.93,
    0.713,
    -1.6,
  );
  body.rotation.x = -Math.PI / 2;
  const face = print(pcb, 1.93, 1.51, -1.564, 1.47, 0.38, 'BC547B', 0.29);
  face.rotation.x = 0;
  const lot = print(pcb, 1.93, 1.111, -1.564, 1.24, 0.29, 'H   428', 0.192);
  lot.rotation.x = 0;
  for (const x of [1.46, 1.93, 2.4]) {
    box(pcb, chrome, x, 0.397, -1.65, 0.088, 0.6, 0.086, 0.01);
    pad(x, -1.65);
  }
  print(pcb, 1.93, 0.084, -1.023, 1.64, 0.296, 'C    B    E', 0.207);
  const plugs = [],
    dots = [];
  const cablePaint = [mat(0x2c3444), scarlet, mat(0xf5ac1d)];
  for (const [i, pair] of links.entries()) {
    const x = [2.16, -2.16, 0][i];
    const cable = group(pcb);
    const ports = [];
    for (const [j, id] of pair.entries()) {
      const z = j ? 1.12 : 3.01;
      const socket = group(pcb, x, 0.08, z);
      socket.userData.pick = id;
      cyl(socket, edge, 0, 0.093, 0, 0.374, 0.18);
      cyl(socket, brass, 0, 0.219, 0, 0.309, 0.109);
      cyl(socket, rubber, 0, 0.277, 0, 0.214, 0.023);
      const light = ring(socket, steel, 0, 0.107, 0, 0.426, 0.034);
      ports.push(light);
      print(socket, 0.621, 0.009, 0, 0.48, 0.31, id, 0.261);
      const plug = group(cable, x, 0.34, z);
      cyl(plug, cablePaint[i], 0, 0.181, 0, 0.217, 0.36);
      for (let n = 0; n < 3; n++) ring(plug, cablePaint[i], 0, 0.36 + n * 0.083, 0, 0.139, 0.033);
    }
    const ends = [
      [x, 0.77, 1.12],
      [x, 1.32, 1.17],
      [x - 0.17, 1.665, 1.64],
      [x - 0.18, 1.686, 2.54],
      [x, 1.32, 2.96],
      [x, 0.77, 3.01],
    ];
    if (i === 0) ends.reverse();
    const wire = lead(cable, cablePaint[i], ends, 0.094);
    const path = wire.geometry.parameters.path;
    for (let n = 0; n < (i === 2 ? 1 : 3); n++) {
      const ball = mesh(
        cable,
        new T.SphereGeometry(0.116, 12, 10),
        i === 2 ? yellow : green,
        0,
        0,
        0,
      );
      ball.castShadow = false;
      dots.push({ ball, path, phase: n / 3 });
    }
    plugs.push({ ports, cable, pair });
  }
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'top'
      ? [[0, 0.8, 0], [0, 18, 0.01], 0.983]
      : id === 'detail'
        ? [[0, 1.07, -0.07], [0.15, 17, 7], 1.35]
        : [[0, 0.88, 0], [2.87, 16.9, 11.45], 0.89],
  );
  let frame = 0,
    last = 0;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  st.renderer.shadowMap.autoUpdate = false;
  function animate(now) {
    if (!host.classList.contains('vnFlat') && now - last > 35) {
      for (const { path, ball, phase } of dots)
        ball.position.copy(path.getPointAt((now / 1500 + phase) % 1));
      camera.paint();
      last = now;
    }
    frame = requestAnimationFrame(animate);
  }
  function update(s) {
    cancelAnimationFrame(frame);
    const v = reading(s);
    st.renderer.shadowMap.needsUpdate = true;
    plugs.forEach(({ ports, pair, cable }, i) => {
      cable.visible = i < s.wired;
      ports.forEach(
        (ring, j) =>
          (ring.material = s.selected === pair[j] ? yellow : i < s.wired ? green : steel),
      );
    });
    for (const { ball } of dots) ball.visible = v.on && !reduce.matches;
    if (v.on && !reduce.matches) frame = requestAnimationFrame(animate);
    const strength = v.current / 8.5;
    glow.intensity = strength * 4.2;
    glass.emissiveIntensity = strength * 2.6;
    flare.visible = v.on;
    flare.material.opacity = Math.sqrt(strength);
    die.material = v.on ? yellow : scarlet;
    pilot.material = s.power ? green : rubber;
    for (const [id, key] of Object.entries(keys)) {
      const active =
        id === 'power' ? s.power : id === 'high' ? s.high : id === 'low' ? !s.high : s.mode === id;
      key.position.y = active ? 0.613 : 0.68;
      if (id !== 'power') key.children[0].material = active ? amber : caseMat;
    }
    const colors = s.resistance === 330 ? [1, 1, 0] : s.resistance === 680 ? [4, 5, 0] : [0, 6, 7];
    colors.forEach((color, i) => (bands[i].material = paint[color]));
    ratings.forEach((label, i) => (label.visible = s.resistance === [330, 680, 1000][i]));
    displays.forEach((map, i) => {
      const c = map.image.getContext('2d');
      c.fillStyle = '#061d23';
      c.fillRect(0, 0, 600, 370);
      c.textAlign = 'center';
      c.fillStyle = i ? mint : gold;
      c.font = 'bold 53px monospace';
      c.fillText(i ? 'V ' + s.mode : 'SUPPLY', 300, 77);
      c.font = 'bold 124px monospace';
      c.fillText(i ? voltage(v[s.mode]) : s.power ? '5.00 V' : 'OFF', 300, 222, 545);
      c.font = 'bold 48px monospace';
      c.fillStyle = '#d2e6e2';
      c.fillText(i ? (v.on ? 'LED  ON' : 'LED  OFF') : s.high ? 'IN   5 V' : 'IN   0 V', 300, 323);
      map.needsUpdate = true;
    });
    camera.paint();
  }
  return {
    ...camera,
    update,
    dispose() {
      cancelAnimationFrame(frame);
      camera.dispose();
    },
  };
}
