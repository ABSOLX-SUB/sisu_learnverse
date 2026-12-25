import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { trainer, connectDial } from './analogue-fixture.js';
import { parts, adjustable } from './amplifier-state.js';
import { screen } from './amplifier-display.js';

export function amplifierBench(host, act, adjust) {
  const st = benchStudio();
  if (!st) return null;
  const {
    mat,
    group,
    box,
    mesh,
    cyl,
    ring,
    shadow,
    screw,
    film,
    texture,
    keep,
    print,
    graphite,
    edge,
    brass,
    chrome,
    scarlet,
    rubber,
    amber,
  } = st;
  const { base, caseMat, steel, green, board, can, lead, knob, basic, gold, mint } = trainer(st);
  const front = group(base, -1.62, 0.134, -1.66);
  const black = '#172e38';
  function lcd(p, x, y, z, w, h, map) {
    box(p, edge, x, y - 0.086, z, w + 0.21, 0.158, h + 0.21, 0.071);
    film(p, keep(new T.MeshBasicMaterial({ map })), x, y, z, w, h);
  }
  // Recessed scope face and trigger cursor.
  box(front, graphite, 0, 0.36, 0, 9.81, 0.719, 4.935, 0.132);
  box(front, caseMat, 0, 0.719, 0, 9.83, 0.186, 4.93, 0.091);
  const panel = texture(960, 500, () => {});
  lcd(front, 0, 0.901, 0, 8.605, 4.46, panel);
  const cursor = box(front, basic('#baf6ed'), 0, 0.912, 0, 0.014, 0.004, 3.14);
  cursor.castShadow = false;
  front.userData.pick = 'scope';
  for (const sign of [-1, 1]) {
    for (const z of [-2.15, 2.15]) screw(front, sign * 4.65, 0.823, z, 0.082);
    for (let j = -5; j <= 5; j++)
      box(front, graphite, sign * 4.658, 0.818, j * 0.211, 0.226, 0.028, 0.074, 0.012);
  }
  const deck = group(base, 4.955, 0.13, 0);
  box(deck, graphite, 0, 0.279, 0, 3.22, 0.549, 8.157, 0.117);
  box(deck, steel, 0, 0.55, 0, 3.2, 0.096, 8.103, 0.04);
  box(deck, graphite, 0, 0.6, 0, 3.079, 0.114, 7.99, 0.05);
  print(deck, 0, 0.67, -3.61, 2.41, 0.33, 'SISU    /    CE  351', 0.231);
  const generator = texture(524, 243, () => {});
  lcd(deck, 0, 0.765, -2.606, 2.516, 1.207, generator);
  const dial = knob(deck, 0, 0.683, -0.375, 0.78);
  for (let n = 0; n < 16; n++) {
    const angle = -2.29 + (4.58 * n) / 15;
    box(
      deck,
      caseMat,
      Math.sin(angle) * 1.064,
      0.679,
      -0.375 - Math.cos(angle) * 1.064,
      0.031,
      0.025,
      0.144,
    ).rotation.y = -angle;
  }
  print(deck, -1.071, 0.677, 0.655, 0.44, 0.237, '−', 0.22);
  print(deck, 1.071, 0.677, 0.655, 0.44, 0.237, '+', 0.22);
  const buttons = {};
  function cap(key, x, z, name, color) {
    const p = group(deck, x, 0.822, z);
    p.userData.pick = key;
    box(deck, edge, x, 0.7, z, 1.257, 0.114, 0.88, 0.05);
    box(p, color, 0, 0, 0, 1.17, 0.229, 0.772, 0.09);
    print(p, 0, 0.119, 0, 1.107, 0.307, name, 0.227, key === 'power' ? 'white' : black);
    buttons[key] = p;
  }
  cap('inCH', -0.679, 1.486, 'CH 1', amber);
  cap('outCH', 0.679, 1.486, 'CH 2', mat(0x4bcab7));
  cap('power', -0.679, 2.63, 'POWER', scarlet);
  cap('signal', 0.679, 2.63, 'SINE', caseMat);
  const pilot = cyl(deck, edge, -0.89, 0.695, 3.466, 0.113, 0.062);
  print(deck, 0.265, 0.674, 3.46, 1.55, 0.28, '5 V   /   DC', 0.188);
  for (const x of [-1.3, 1.3]) for (const z of [-3.71, 3.71]) screw(deck, x, 0.669, z, 0.075);

  // Signal board. Oversized packages make the leads and polarity marks visible.
  const pcb = group(base, -1.62, 0.35, 2.469);
  shadow(base, -1.62, 0.129, 2.47, 11.74, 4.61);
  box(pcb, rubber, 0, -0.119, 0, 9.75, 0.219, 3.078, 0.093);
  box(pcb, board, 0, 0.061, 0, 9.71, 0.153, 3.044, 0.07);
  const copper = mat(0x148570, 0.42, 0.35);
  for (const x of [-4.615, 4.615]) for (const z of [-1.287, 1.287]) screw(pcb, x, 0.152, z, 0.095);
  for (const z of [-1.277, 1.326]) box(pcb, copper, 0, 0.142, z, 8.453, 0.008, 0.068);

  function track(...points) {
    for (let i = 1; i < points.length; i++) {
      const [x, z] = points[i - 1],
        [u, v] = points[i];
      box(
        pcb,
        copper,
        (u + x) / 2,
        0.142,
        (v + z) / 2,
        Math.abs(u - x) + 0.046,
        0.007,
        Math.abs(v - z) + 0.046,
      );
    }
  }
  // Bias divider, coupling networks and test sockets. The collector crosses on the back layer.
  track([-4.16, 0], [-3.27, 0], [-3.27, -0.129]);
  track(
    [-2.798, -0.129],
    [-2.798, -0.32],
    [-0.774, -0.32],
    [-0.774, -0.758],
    [0, -0.758],
    [0, -0.457],
  );
  track([-0.774, -0.32], [-0.774, 0.462]);
  track([-2.268, -0.758], [-2.268, -1.277]);
  track([-2.268, 0.462], [-2.268, 1.326]);
  track([0.891, -0.706], [0.891, -1.277]);
  track([2.385, -0.706], [2.385, -0.129], [2.798, -0.129]);
  track([3.27, -0.129], [4.16, -0.129], [4.16, 0]);
  for (const x of [-0.456, 0, 0.456]) track([x, -0.457], [x, x === 0.456 ? 1.326 : 0.511]);

  const highlights = [];
  function block(id, x, z) {
    const p = group(pcb, x, 0.15, z);
    p.userData.pick = id;
    return p;
  }
  function tag(p, z, name, id, width) {
    const mark = box(p, green, 0, 0.016, z, width, 0.011, 0.036);
    mark.castShadow = false;
    highlights.push([mark, id]);
    print(p, 0, 0.021, z - 0.207, width + 0.22, 0.285, name, 0.199);
  }
  function solder(p, x, z) {
    cyl(p, brass, x, 0.014, z, 0.123, 0.028);
    cyl(p, steel, x, 0.079, z, 0.083, 0.119);
  }
  const shell = mat(0xe6bd85),
    brown = mat(0x562d1a),
    orange = mat(0xe6791d),
    violet = mat(0x6d3f9b);
  function resistor(x, z, id, label, colors) {
    const p = block(id, x, z);
    for (const k of [-1, 1]) {
      solder(p, k * 0.747, 0);
      lead(
        p,
        chrome,
        [
          [k * 0.41, 0.262, 0],
          [k * 0.675, 0.262, 0],
          [k * 0.747, 0.223, 0],
          [k * 0.747, 0.08, 0],
        ],
        0.034,
      );
    }
    cyl(p, shell, 0, 0.262, 0, 0.146, 1.011).rotation.z = Math.PI / 2;
    for (const k of [-1, 1])
      mesh(p, new T.SphereGeometry(0.175, 24, 16), shell, k * 0.403, 0.262, 0).scale.x = 0.87;
    for (const [i, x] of [-0.37, -0.153, 0.066, 0.398].entries())
      cyl(
        p,
        [...colors, brass][i],
        x,
        0.262,
        0,
        i === 0 || i === 3 ? 0.179 : 0.15,
        0.072,
      ).rotation.z = Math.PI / 2;
    tag(p, 0.659, label, id, 0.78);
  }
  resistor(-1.521, -0.758, 'divider', 'R1', [brown, edge, orange]);
  resistor(-1.521, 0.462, 'divider', 'R2', [scarlet, scarlet, scarlet]);
  resistor(1.638, -0.706, 'load', 'RC', [mat(0xf9c433), violet, scarlet]);
  for (const sign of [-1, 1]) {
    const p = block('coupling', sign * 3.034, -0.129);
    for (const k of [-1, 1]) solder(p, k * 0.236, 0);
    cyl(p, edge, 0, 0.133, 0, 0.43, 0.129);
    cyl(p, can, 0, 0.634, 0, 0.422, 1);
    ring(p, can, 0, 1.115, 0, 0.381, 0.036);
    cyl(p, steel, 0, 1.144, 0, 0.349, 0.032);
    for (const angle of [-0.785, 0.785])
      box(p, graphite, 0, 1.166, 0, 0.021, 0.011, 0.541).rotation.y = angle;
    const stripe = box(p, caseMat, sign * 0.411, 0.649, 0, 0.026, 0.898, 0.19);
    for (const y of [0.338, 0.632, 0.926])
      box(stripe, edge, sign * 0.015, y - 0.649, 0, 0.012, 0.035, 0.124);
    print(p, -sign * 0.559, 0.028, 0, 0.252, 0.264, '+', 0.232, gold);
    tag(p, 1.086, sign < 0 ? 'C1' : 'C2', 'coupling', 0.881);
  }
  const q = group(pcb, 0, 0.142, -0.397);
  const outline = new T.Shape();
  outline.moveTo(-0.701, 0);
  outline.lineTo(0.701, 0);
  outline.bezierCurveTo(0.7, 1, -0.7, 1, -0.701, 0);
  mesh(
    q,
    new T.ExtrudeGeometry(outline, { depth: 1.043, bevelSize: 0.031, bevelThickness: 0.028 }),
    graphite,
    0,
    0.53,
    0,
  ).rotation.x = -Math.PI / 2;
  print(q, 0, 1.135, 0.037, 1.315, 0.328, 'BC547B', 0.25).rotation.x = 0;
  print(q, 0, 0.791, 0.037, 1.315, 0.23, 'Q1', 0.169).rotation.x = 0;
  for (const [i, id] of ['collector', 'base', 'emitter'].entries()) {
    const p = block(id, (i - 1) * 0.456, -0.457);
    box(p, chrome, 0, 0.289, 0, 0.091, 0.54, 0.087, 0.018);
    solder(p, 0, 0);
    cyl(p, brass, 0, 0.073, 0.968, 0.179, 0.142);
    cyl(p, edge, 0, 0.15, 0.968, 0.098, 0.023);
    tag(p, 1.56, 'CBE'[i], 'emitter', 0.341);
  }
  print(pcb, 1.704, 0.168, 0.795, 1.727, 0.333, 'ET   3.5.1', 0.194);
  for (const k of [-1, 1]) {
    const x = 4.161 * k,
      m = k < 0 ? amber : mat(0x32cfb7);
    const p = block(k < 0 ? 'inCH' : 'outCH', x, 0);
    cyl(p, chrome, 0, 0.175, 0, 0.357, 0.35, 6);
    cyl(p, rubber, 0, 0.377, 0, 0.274, 0.175);
    cyl(p, m, 0, 0.591, 0, 0.18, 0.312);
    for (let i = 0; i < 4; i++) ring(p, m, 0, 0.727 + i * 0.079, 0, 0.12, 0.025);
    print(p, 0, 0.028, 0.834, 0.821, 0.295, k < 0 ? 'IN' : 'OUT', 0.212);
    lead(
      p,
      m,
      [
        [0, 0.92, 0],
        [k * 0.11, 1.365, -0.43],
        [k * 0.567, 1.42, -0.933],
        [k * 0.81, 1.311, -1.441],
        [k * 0.533, 1.084, -1.777],
        [k * 0.226, 0.752, -1.944],
      ],
      0.085,
    );
  }
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'top'
      ? [[0, 0.8, 0], [0, 18, 0.01], 0.98]
      : id === 'detail'
        ? [[-1.62, 0.88, 2.32], [0, 14, 6], 1.47]
        : [[0, 0.872, 0], [2.1, 17.75, 10], 0.914],
  );
  const setRange = connectDial(st, dial, act, adjust);
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame,
    last = 0;
  st.renderer.shadowMap.autoUpdate = false;
  function sweep(now) {
    if (!host.classList.contains('vnFlat') && now - last > 42) {
      cursor.position.x = 7.71 * ((now % 4000) / 4000 - 0.5);
      last = now;
      camera.paint();
    }
    frame = requestAnimationFrame(sweep);
  }
  function update(s) {
    cancelAnimationFrame(frame);
    st.renderer.shadowMap.needsUpdate = true;
    const index = parts.indexOf(s.stage);
    highlights.forEach(([mark, id]) => (mark.visible = index < 0 || parts.indexOf(id) < index));
    pilot.material = s.power ? green : edge;
    cursor.visible = !!s.input && !reduced.matches;
    if (cursor.visible) frame = requestAnimationFrame(sweep);
    setRange(adjustable(s) ? { min: 5, max: 80, step: 5, value: s.input } : null);
    dial.rotation.y = 2.29 - (4.58 * Math.max(0, s.input - 5)) / 75;
    for (const [id, button] of Object.entries(buttons)) {
      const down = id === 'power' ? s.power : id === 'signal' ? s.input : id === s.mode + 'CH';
      button.position.y = down ? 0.762 : 0.822;
    }
    const c = generator.image.getContext('2d');
    c.fillStyle = '#061a22';
    c.fillRect(0, 0, 524, 243);
    c.textAlign = 'center';
    c.fillStyle = gold;
    c.font = 'bold 83px monospace';
    c.fillText(s.input ? s.input + ' mVpp' : s.power ? '2.50 V' : 'OFF', 262, 108);
    c.fillStyle = mint;
    c.font = 'bold 47px monospace';
    c.fillText(
      s.input ? s.frequency.toFixed(1) + ' kHz' : s.power ? 'COLLECTOR DC' : 'GENERATOR',
      262,
      201,
    );
    generator.needsUpdate = true;
    screen(panel, s);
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
