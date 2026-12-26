import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { capacity, operating, totals, fixed } from './batch-state.js';

// Sweep a rolled lip, sloping walls and an inset floor around four rounded corners.
function trayGeometry() {
  const points = [],
    faces = [],
    segments = 12,
    perimeter = 4 * (segments + 1);
  const sections = [
    [0.17, 0.006],
    [0.227, 0.009],
    [0.255, 0.036],
    [0.421, 0.38],
    [0.455, 0.399],
    [0.524, 0.401],
    [0.535, 0.42],
    [0.529, 0.45],
    [0.508, 0.462],
    [0.44, 0.459],
    [0.388, 0.424],
    [0.212, 0.085],
    [0.18, 0.068],
    [0.122, 0.068],
    [0.096, 0.084],
    [0.056, 0.086],
  ];
  for (const [radius, y] of sections) {
    for (let j = 0; j < 4; j++) {
      const x = [1.32, -1.32, -1.32, 1.32][j],
        z = [0.73, 0.73, -0.73, -0.73][j];
      for (let i = 0; i <= segments; i++) {
        const a = ((j + i / segments) * Math.PI) / 2;
        points.push(x + radius * Math.cos(a), y, z + radius * Math.sin(a));
      }
    }
  }
  for (let j = 1; j < sections.length; j++)
    for (let i = 0; i < perimeter; i++) {
      const a = (j - 1) * perimeter + i,
        b = (j - 1) * perimeter + ((i + 1) % perimeter);
      faces.push(a, a + perimeter, b, b, a + perimeter, b + perimeter);
    }
  const last = perimeter * (sections.length - 1);
  for (let i = 1; i < perimeter - 1; i++) faces.push(0, i, i + 1, last, last + i + 1, last + i);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  geo.setIndex(faces);
  geo.computeVertexNormals();
  return geo;
}
export function batchView(host, act, s) {
  const st = benchStudio();
  if (!st) return null;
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
    keep,
  } = st;
  const ink = mat(0x172831, 0.32, 0.46),
    teal = mat(0x007770, 0.35, 0.34),
    deep = mat(0x075552, 0.4, 0.37);
  const light = mat(0xb9c9cf, 0.68, 0.27),
    steel = mat(0x788b93, 0.75, 0.29);
  const led = (color) => keep(new T.MeshBasicMaterial({ color }));
  const deck = group(scene);
  shadow(deck, 0, 0.008, 0, 20, 13);
  for (const x of [-6.45, 6.45])
    for (const z of [-3.6, 3.6]) {
      cyl(deck, edge, x, 0.2, z, 0.43, 0.39);
      ring(deck, steel, x, 0.25, z, 0.423, 0.021);
    }
  box(deck, deep, 0, 0.485, 0, 15, 0.46, 8.96, 0.18);
  box(deck, teal, 0, 0.735, 0, 15.12, 0.44, 9, 0.14);
  box(deck, light, 0, 0.951, 0, 14.86, 0.068, 8.74, 0.033);
  box(deck, ink, 0, 0.978, 0, 14.66, 0.071, 8.55, 0.034);
  for (const x of [-7, 7]) for (const z of [-3.94, 3.94]) screw(deck, x, 1.015, z, 0.124);
  const hazard = texture(2048, 64, (c, w, h) => {
    c.fillStyle = '#192120';
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#ffab24';
    c.transform(1, 0, -0.6, 1, 0, 0);
    for (let i = 0; i < w + 128; i += 136) c.fillRect(i, 0, 68, h);
  });
  const stripe = mat(0xffffff, 0.1, 0.49, { map: hazard });
  const lathe = texture(512, 512, (c, w, h) => {
    c.fillStyle = '#e0e4e3';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      c.fillStyle = i % 2 ? '#1b374d17' : '#ffffff63';
      c.fillRect(Math.random() * w, Math.random() * h, Math.random() * 170, 0.8);
    }
  });
  const brushed = mat(0xffffff, 0.72, 0.32, { map: lathe, bumpMap: lathe, bumpScale: 0.009 });
  const z0 = 0.02;
  const conveyor = group(deck, 0, 1.018, z0);
  box(conveyor, rubber, 0, 0.1, 0, 13.58, 0.18, 3.26, 0.08);
  const rollers = [];
  for (let i = 0; i < 29; i++) {
    const x = (i - 14) * 0.459;
    const roller = cyl(conveyor, brushed, x, 0.59, 0, 0.213, 3.09, 36);
    roller.rotation.x = Math.PI / 2;
    rollers.push(roller);
    for (const dir of [-1, 1]) {
      const cap = cyl(conveyor, chrome, x, 0.59, dir * 1.798, 0.115, 0.076, 16);
      cap.rotation.x = Math.PI / 2;
      const bolt = cyl(conveyor, edge, x, 0.59, dir * 1.841, 0.054, 0.01, 6);
      bolt.rotation.x = Math.PI / 2;
    }
  }
  for (const dir of [-1, 1]) {
    const z = 1.611 * dir;
    box(conveyor, teal, 0, 0.46, z, 13.83, 0.763, 0.36, 0.056);
    box(conveyor, steel, 0, 0.852, z, 13.85, 0.067, 0.37, 0.022);
    film(conveyor, stripe, 0, 0.89, z, 13.65, 0.227);
    for (const x of [-6.69, -2.62, 2.62, 6.69]) screw(conveyor, x, 0.893, z, 0.085);
    box(conveyor, steel, 6.85, 0.58, dir * 0.86, 0.154, 0.92, 1.32, 0.05);
  }
  const trayMetal = mat(0xe0e6e8, 0.72, 0.235);
  const blank = trayGeometry();
  function tray() {
    const p = group(deck);
    mesh(p, blank, trayMetal);
    film(p, brushed, 0, 0.089, 0, 2.68, 1.49);
    return p;
  }
  const front = tray(),
    waiting = tray();
  front.userData.pick = waiting.userData.pick = 'sell';
  const stack = Array.from({ length: capacity }, () => tray());
  const pitch = 0.155,
    level = 1.821;
  for (let i = 0; i < stack.length; i++) stack[i].position.set(4.78, level + i * pitch, z0);
  // A pair of rail-mounted lifters carries each rim over the existing stack.
  const shuttle = group(deck, 0, 1.935, z0);
  const lifters = [-1, 1].map((side) => {
    const z = 1.62 * side;
    box(deck, steel, 2.4, 1.947, z + z0, 6.93, 0.093, 0.219, 0.03);
    box(deck, edge, 2.4, 1.994, z + z0, 6.88, 0.024, 0.055);
    const carriage = group(shuttle, 0, 0, z);
    box(carriage, graphite, 0, 0.14, 0, 1.82, 0.191, 0.38, 0.038);
    const rods = [-0.614, 0.614].map((x) => cyl(carriage, chrome, x, 0.22, 0, 0.085, 0.1));
    const clamp = group(carriage);
    box(clamp, amber, 0, 0, 0, 1.69, 0.196, 0.31, 0.043);
    for (const x of [-0.61, 0.61]) {
      screw(clamp, x, 0.1, 0, 0.057);
      box(clamp, steel, x, -0.087, -side * 0.241, 0.273, 0.054, 0.354, 0.016);
    }
    return { clamp, rods, side };
  });
  function transfer(x, height, release) {
    shuttle.position.x = x;
    for (const { clamp, rods, side } of lifters) {
      clamp.position.set(0, 0.349 + height, side * 0.254 * release);
      for (const rod of rods) {
        rod.position.y = 0.274 + height / 2;
        rod.scale.y = 1 + height * 10;
      }
    }
  }
  // Opposed photoelectric heads detect the leading edge of a passing tray.
  const scan = group(deck, -2.36, 1.91, z0);
  const beamMat = keep(
    new T.MeshBasicMaterial({
      color: 0xff3b25,
      transparent: true,
      opacity: 0.72,
      depthWrite: false,
    }),
  );
  const beam = box(scan, beamMat, 0, 0.186, 0, 0.026, 0.022, 3.08);
  beam.castShadow = false;
  const diode = led(0xff542e);
  for (const side of [-1, 1]) {
    const z = side * 1.62;
    box(scan, graphite, 0, 0.15, z, 0.62, 0.31, 0.435, 0.055);
    box(scan, amber, 0, 0.538, z, 0.41, 0.566, 0.434, 0.047);
    box(scan, edge, 0, 0.325, z - side * 0.216, 0.29, 0.45, 0.048, 0.023);
    const lens = cyl(scan, diode, 0, 0.186, z - side * 0.252, 0.077, 0.037);
    lens.rotation.x = Math.PI / 2;
    cyl(scan, diode, 0, 0.834, z, 0.061, 0.026);
  }
  const screen = group(deck, -1.09, 1.32, -3.02);
  for (const x of [-2.75, 2.75]) {
    box(screen, steel, x, 0.42, 0, 0.263, 1.65, 0.32, 0.036);
    box(screen, graphite, x, -0.216, 0, 0.92, 0.16, 1.08, 0.077);
    for (const z of [-0.37, 0.37]) screw(screen, x, -0.131, z, 0.092);
  }
  const panel = group(screen, 0, 1.78, 0.105);
  panel.rotation.x = 0.84;
  box(panel, graphite, 0, 0, 0, 7.85, 0.664, 2.83, 0.168);
  box(panel, steel, 0, 0.291, 0, 7.76, 0.145, 2.74, 0.065);
  box(panel, edge, 0, 0.352, 0, 7.66, 0.14, 2.66, 0.065);
  const display = texture(1536, 480, () => {});
  const lit = keep(new T.MeshBasicMaterial({ map: display }));
  const glass = film(panel, lit, 0, 0.426, 0, 7.14, 2.23);
  glass.receiveShadow = false;
  for (const x of [-3.674, 3.674])
    for (const z of [-1.092, 1.092]) screw(panel, x, 0.426, z, 0.068);
  const tower = group(deck, -6.22, 1.013, -2.99);
  cyl(tower, graphite, 0, 0.17, 0, 0.55, 0.33);
  for (const x of [-0.4, 0.4]) screw(tower, x, 0.337, 0, 0.068);
  cyl(tower, chrome, 0, 0.892, 0, 0.149, 1.37);
  cyl(tower, edge, 0, 2.31, 0, 0.352, 1.72);
  const lamps = [0xf75a37, 0xf9ab24, 0x34edaa].map((color, i) => {
    const m = mat(color, 0.16, 0.28, { emissive: color });
    cyl(tower, m, 0, 1.84 + i * 0.53, 0, 0.366, 0.456);
    for (let j = 0; j < 5; j++) ring(tower, m, 0, 1.7 + i * 0.53 + j * 0.07, 0, 0.365, 0.012);
    return m;
  });
  cyl(tower, rubber, 0, 3.23, 0, 0.385, 0.148);
  const vents = group(deck, 5.47, 1.016, -3.05);
  box(vents, deep, 0, 0.043, 0, 2.62, 0.078, 1.47, 0.037);
  for (let i = 0; i < 10; i++)
    box(vents, edge, (i - 4.5) * 0.224, 0.09, 0, 0.102, 0.07, 1.11, 0.032);
  const controls = group(deck, 0, 1.015, 3.01);
  box(controls, deep, 0, 0.108, 0, 13.02, 0.208, 1.835, 0.103);
  box(controls, graphite, 0, 0.207, 0, 12.84, 0.087, 1.689, 0.042);
  print(controls, -4.51, 0.258, -0.272, 3.06, 0.436, 'S I S U   /   M F G', 0.329);
  print(controls, -4.51, 0.258, 0.258, 3.04, 0.298, 'TRAY LINE    •    S10', 0.205, '#abd2cd');
  const rate = texture(1024, 238, () => {});
  const plaque = film(
    controls,
    keep(new T.MeshBasicMaterial({ map: rate })),
    0,
    0.264,
    0,
    5.24,
    1.216,
  );
  plaque.receiveShadow = false;
  const go = mat(0x17b89c, 0.18, 0.34, { emissive: 0x0a5d45 });
  function button(x, what, label, finish) {
    const p = group(controls, x, 0.27, 0);
    p.userData.pick = what;
    cyl(p, edge, 0, 0.068, 0, 0.72, 0.124);
    ring(p, chrome, 0, 0.151, 0, 0.575, 0.058);
    cyl(p, finish, 0, 0.188, 0, 0.498, 0.286);
    print(p, 0, 0.335, 0, 0.874, 0.522, label, 0.39, what === 'sell' ? '#ffffff' : '#15272c');
    return p;
  }
  const send = button(5.29, 'sell', '+1', go);
  button(3.574, 'undo', '−1', amber);
  const pose = (id) =>
    id === 'top'
      ? [[0, 1.42, 0], [0, 20, 0.01], 0.93]
      : id === 'line'
        ? [[0.89, 1.74, 0.14], [3.9, 7.45, 11.75], 1.47]
        : [[0, 1.24, 0.09], [4.4, 15, 14], 0.842];
  const driver = benchCamera(host, st, [], act, pose);
  let key = '';
  function refresh() {
    const k = [s.stage, s.sold, s.cost, s.price].join('/');
    if (k === key) return;
    key = k;
    const active = operating(s),
      sum = totals(s);
    const c = display.image.getContext('2d');
    const tone = sum.balance < 0 ? '#ff8362' : sum.balance > 0 ? '#57f2ba' : '#ffca51';
    c.fillStyle = '#081819';
    c.fillRect(0, 0, 1536, 480);
    c.fillStyle = '#a2bfbd';
    c.font = 'bold 62px monospace';
    c.fillText('SOLD / 20', 65, 96);
    c.fillText(active ? 'BALANCE   Rs' : 'PRICE   Rs', 637, 96);
    c.fillStyle = '#f2fff7';
    c.font = 'bold 212px monospace';
    c.fillText(String(s.sold).padStart(2, '0'), 65, 323);
    c.fillStyle = active ? tone : '#9de5fa';
    c.textAlign = 'right';
    c.fillText(active ? (sum.balance > 0 ? '+' : '') + sum.balance : String(s.price), 1390, 323);
    c.textAlign = 'left';
    for (let i = 0; i < capacity; i++) {
      c.fillStyle =
        i < s.sold ? (sum.needed && i >= sum.needed ? '#41e9b3' : '#ffbd5d') : '#253c40';
      c.fillRect(66 + 71 * i, 393, 60, 35);
    }
    display.needsUpdate = true;
    const ctx = rate.image.getContext('2d');
    ctx.fillStyle = '#132428';
    ctx.fillRect(0, 0, 1024, 238);
    for (const [i, [label, value]] of [
      ['SETUP', fixed],
      ['COST', s.cost],
      ['SALE', s.price],
    ].entries()) {
      ctx.fillStyle = '#9cbbbb';
      ctx.font = 'bold 50px monospace';
      ctx.fillText(label, 37 + i * 338, 77);
      ctx.fillStyle = '#f5f5db';
      ctx.font = 'bold 66px monospace';
      ctx.fillText('Rs ' + value, 37 + i * 338, 184);
    }
    rate.needsUpdate = true;
    lamps.forEach((lamp, i) => {
      const on = active && i === (sum.balance < 0 ? 0 : sum.balance > 0 ? 2 : 1);
      lamp.emissiveIntensity = on ? 0.87 : 0;
      lamp.color.copy(lamp.emissive).multiplyScalar(on ? 0.47 : 0.14);
    });
    go.emissiveIntensity = active && s.sold < capacity ? 1.3 : 0;
  }
  function update(t = 1) {
    refresh();
    const moving = t < 1;
    const done = moving ? s.sold - 1 : s.sold;
    stack.forEach((p, i) => (p.visible = i < done));
    const ease = (u) => {
      u = Math.min(1, Math.max(0, u));
      return u * u * (3 - 2 * u);
    };
    const f = ease(t);
    if (moving) {
      const height = done * pitch;
      const travel = ease((t - 0.22) / 0.36);
      const back = ease((t - 0.75) / 0.25);
      const lift = (height + 0.14) * ease((t - 0.05) / 0.17) - 0.14 * ease((t - 0.58) / 0.1);
      transfer(
        4.78 * (travel - back),
        lift * (1 - back),
        ease((t - 0.68) / 0.07) * (1 - ease((t - 0.93) / 0.07)),
      );
      front.position.set(4.78 * travel, level + lift, z0);
      waiting.position.set(-4.78 + 4.78 * travel, level, z0);
      for (const roller of rollers) roller.rotation.y = (-travel * 4.78) / 0.213;
      beam.visible = done === capacity - 1 || travel < 0.15 || travel > 0.86;
      send.position.y = 0.27 - 0.078 * Math.sin(f * Math.PI);
    } else {
      front.position.set(0, level, z0);
      waiting.position.set(-4.78, level, z0);
      beam.visible = true;
      transfer(0, 0, 0);
      send.position.y = 0.27;
    }
    shuttle.visible = true;
    front.visible = done < capacity;
    waiting.visible = done < capacity - 1;
    diode.color.setHex(moving ? 0x76ffbf : 0xff5029);
    driver.paint();
  }
  return { ...driver, update };
}
