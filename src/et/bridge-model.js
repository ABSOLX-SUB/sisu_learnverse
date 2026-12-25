import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { sample, pairs } from './bridge-state.js';
import { screen } from './bridge-diagram.js';

export function bridgeBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    cyl,
    ring,
    shadow,
    screw,
    texture,
    film,
    print,
    mesh,
    keep,
    mat,
    edge,
    chrome,
    rubber,
    brass,
    amber,
    scarlet,
    paper,
    graphite,
  } = st;
  const steel = mat(0xaabac3, 0.73, 0.31),
    blue = mat(0x173046, 0.38, 0.37),
    board = mat(0x075950, 0.21, 0.47),
    caseMat = mat(0xcdd3cd, 0.21, 0.39),
    can = mat(0x124680, 0.52, 0.22),
    epoxy = mat(0x13171e, 0.16, 0.36);
  const gold = '#ffca65',
    mint = '#70ffdc';
  const basic = (color) => keep(new T.MeshBasicMaterial({ color }));
  const green = basic(mint),
    yellow = basic(gold);
  const base = group(scene, 0, 0.51, 0);
  shadow(scene, 0, 0.01, 0, 20, 13);
  box(base, rubber, 0, -0.28, 0, 13.73, 0.4, 8.68, 0.17);
  box(base, steel, 0, -0.095, 0, 13.99, 0.29, 8.88, 0.135);
  box(base, blue, 0, 0.041, 0, 13.81, 0.135, 8.72, 0.065);
  for (const x of [-6.64, 6.64]) for (const z of [-4.09, 4.09]) screw(base, x, 0.113, z, 0.105);
  function lead(p, m, pts, r = 0.048) {
    return mesh(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((pt) => new T.Vector3(...pt))), 32, r, 10),
      m,
    );
  }
  function knob(p, x, y, z, r) {
    const k = group(p, x, y, z);
    cyl(k, edge, 0, 0.04, 0, r * 1.14, 0.1);
    cyl(k, graphite, 0, 0.2, 0, r, 0.31);
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16;
      box(k, rubber, r * Math.sin(a), 0.21, r * Math.cos(a), r * 0.1, 0.26, 0.046).rotation.y = a;
    }
    cyl(k, steel, 0, 0.365, 0, r * 0.9, 0.032);
    box(k, edge, 0, 0.39, -r * 0.61, 0.047, 0.015, r * 0.57);
    return k;
  }
  // Recessed display with two independent channels.
  const scope = group(base, -2.27, 0.084, -2.05);
  scope.userData.pick = 'scope';
  shadow(scope, 0, 0.031, 0, 12, 5.8);
  box(scope, rubber, 0, 0.235, 0, 8.47, 0.43, 4.09, 0.17);
  box(scope, caseMat, 0, 0.59, 0, 8.48, 0.6, 4.08, 0.174);
  box(scope, graphite, -0.712, 0.88, 0, 6.64, 0.24, 3.67, 0.116);
  const trace = texture(960, 480, () => {});
  film(scope, keep(new T.MeshBasicMaterial({ map: trace })), -0.712, 1.006, 0, 6.32, 3.29);
  for (const z of [-1.83, 1.83]) for (const x of [-4, 4]) screw(scope, x, 0.896, z, 0.067);
  for (const [i, z] of [-0.9, 0.41].entries()) {
    ring(scope, i ? green : yellow, 3.36, 0.898, z, 0.477, 0.036);
    knob(scope, 3.36, 0.914, z, 0.371).rotation.y = i ? 0.44 : -0.62;
    print(scope, 3.36, 0.9, z - 0.595, 1.1, 0.207, i ? 'CH 2' : 'CH 1', 0.157, '#102834');
  }
  for (const x of [3.02, 3.7]) {
    cyl(scope, chrome, x, 1.02, 1.4, 0.217, 0.221);
    ring(scope, steel, x, 1.128, 1.4, 0.17, 0.035);
    cyl(scope, edge, x, 1.14, 1.4, 0.123, 0.046);
    cyl(scope, brass, x, 1.18, 1.4, 0.043, 0.047);
  }
  // Four axial diodes and gold test posts. The silver ring is at the destination.
  const pcb = group(base, -2.36, 0.202, 2.156);
  box(pcb, rubber, 0, -0.024, 0, 6.69, 0.099, 4.01, 0.047);
  box(pcb, board, 0, 0.073, 0, 6.63, 0.132, 3.96, 0.061);
  const nodes = [
    [-2.37, 0],
    [0, -1.47],
    [2.37, 0],
    [0, 1.47],
  ];
  const ends = [
    [0, 1],
    [3, 2],
    [2, 1],
    [3, 0],
  ];
  const artwork = texture(1320, 790, (c) => {
    c.scale(200, 200);
    c.translate(3.3, 1.975);
    c.strokeStyle = '#9ecbc1';
    c.lineWidth = 0.013;
    c.strokeRect(-3.18, -1.86, 6.36, 3.72);
    for (const [a, b] of ends) {
      const [x, z] = nodes[a],
        [u, v] = nodes[b];
      c.save();
      c.translate((x + u) / 2, (z + v) / 2);
      c.rotate(Math.atan2(v - z, u - x));
      c.strokeStyle = '#b9ded1';
      c.strokeRect(-0.77, -0.31, 1.54, 0.62);
      c.fillStyle = '#9fcbb9';
      c.fillRect(0.56, -0.31, 0.087, 0.62);
      c.fillStyle = '#398576';
      for (const k of [1, -1]) c.fillRect(k * 0.8, -0.082, k * 0.56, 0.164);
      c.restore();
    }
  });
  film(pcb, mat(0xffffff, 0, 0.6, { transparent: true, map: artwork }), 0, 0.142, 0, 6.6, 3.95);
  for (const x of [-3, 3]) for (const z of [-1.68, 1.68]) screw(pcb, x, 0.152, z);
  nodes.forEach(([x, z], i) => {
    cyl(pcb, brass, x, 0.183, z, 0.234, 0.075);
    cyl(pcb, steel, x, 0.27, z, 0.154, 0.116, 6);
    ring(pcb, chrome, x, 0.334, z, 0.092, 0.026);
    print(
      pcb,
      x ? x * 1.19 : -0.55,
      0.152,
      x ? -0.61 : z,
      0.438,
      0.43,
      ['A', '+', 'B', '−'][i],
      0.339,
      gold,
    );
  });
  const lights = ends.map(([a, b], i) => {
    const [x, z] = nodes[a],
      [u, v] = nodes[b],
      cx = (x + u) / 2,
      cz = (z + v) / 2;
    const p = group(pcb, cx, 0.526, cz);
    p.rotation.y = -Math.atan2(v - z, u - x);
    p.userData.pick = 'd' + (i + 1);
    shadow(p, 0, -0.376, 0, 2.9, 1.07);
    const shaft = (m, x, r, l) => (cyl(p, m, x, 0, 0, r, l).rotation.z = Math.PI / 2);
    shaft(epoxy, 0, 0.268, 1.34);
    shaft(paper, 0.432, 0.272, 0.163);
    for (const sign of [-1, 1]) {
      shaft(graphite, 0.682 * sign, 0.226, 0.043);
      lead(
        p,
        chrome,
        [
          [0.64 * sign, 0, 0],
          [1.04 * sign, 0, 0],
          [1.171 * sign, -0.046, 0],
          [1.171 * sign, -0.318, 0],
        ],
        0.044,
      );
      cyl(p, brass, 1.171 * sign, -0.344, 0, 0.111, 0.044);
    }
    print(pcb, cx * 1.74, 0.157, cz * 1.51, 0.79, 0.39, 'D' + (i + 1), 0.312);
    const strip = group(p);
    for (const k of [-1, 1]) box(strip, green, 0, -0.362, k * 0.351, 1.71, 0.031, 0.063);
    return strip;
  });
  print(pcb, 0, 0.153, -0.078, 1.6, 0.304, 'BR–04', 0.255, mint);
  print(pcb, 0, 0.153, 0.214, 1.43, 0.231, 'FULL WAVE', 0.138);
  for (const k of [-1, 1]) {
    const z = k * 1.47;
    lead(
      base,
      k < 0 ? scarlet : rubber,
      [
        [-2.36, 0.55, 2.156 + z],
        [-1.27, 0.461, 2.156 + z],
        [0.824, 0.394, 2.156 + z],
        [1.65, 0.393, 2.156 + z],
        [5.74, 0.397, 2.156 + z],
      ],
      0.058,
    );
  }
  const src = group(base, -6.12, 0.134, 1.95);
  for (const [i, z] of [-1.09, 1.09].entries()) {
    cyl(src, graphite, 0, 0.14, z, 0.317, 0.25);
    ring(src, amber, 0, 0.283, z, 0.237, 0.046);

    lead(
      src,
      i ? rubber : scarlet,
      i
        ? [
            [0, 0.31, z],
            [0.12, 0.67, 1.68],
            [0.59, 0.46, 2.28],
            [3.96, 0.377, 2.33],
            [6.78, 0.452, 2.265],
            [7.18, 0.65, 1.95],
            [7.16, 0.81, 0.44],
            [6.86, 0.72, 0.206],
            [6.13, 0.408, 0.206],
          ]
        : [
            [0, 0.31, z],
            [0.14, 0.73, -0.68],
            [0.495, 0.731, 0.14],
            [0.99, 0.59, 0.206],
            [1.39, 0.408, 0.206],
          ],
      0.053,
    );
  }
  print(src, 0, 0.029, 0, 0.724, 0.35, 'AC', 0.244, gold);
  // The capacitor dial selects a virtual bank, separate from the load selector.
  const controls = group(base, 4.21, 0.148, -2.061);
  box(controls, graphite, 0, 0.095, 0, 4.08, 0.241, 3.92, 0.127);
  print(controls, 0, 0.226, -1.56, 3.84, 0.327, 'SISU   /   AC–DC    •    3.3.1', 0.212);
  const dial = knob(controls, 0.947, 0.229, -0.353, 0.514);
  dial.userData.pick = 'dial';
  for (let i = -10; i <= 10; i++) {
    const a = i * 0.225;
    box(
      controls,
      i % 5 === 0 ? amber : steel,
      0.947 + 0.786 * Math.sin(a),
      0.226,
      -0.353 - 0.786 * Math.cos(a),
      0.032,
      0.02,
      i % 5 === 0 ? 0.18 : 0.087,
    ).rotation.y = -a;
  }
  const lcd = texture(512, 266, () => {});
  box(controls, edge, -0.948, 0.23, -0.365, 1.79, 0.107, 1.39, 0.049);
  film(controls, keep(new T.MeshBasicMaterial({ map: lcd })), -0.948, 0.289, -0.365, 1.662, 1.241);
  const switches = ['power', 'load'].map((id, i) => {
    const x = i ? 0.963 : -0.963;
    box(controls, edge, x, 0.257, 1.209, 1.71, 0.14, 0.91, 0.069);
    const key = group(controls, x, 0.417, 1.209);
    key.userData.pick = id;
    box(key, i ? amber : scarlet, 0, 0, 0, 1.531, 0.264, 0.735, 0.108);
    print(key, 0, 0.14, 0, 1.41, 0.333, i ? 'LOAD' : 'I   /   O', 0.246, i ? '#162531' : '#fff');
    return key;
  });
  const lamp = cyl(controls, rubber, -0.94, 0.289, 0.505, 0.09, 0.094);
  print(base, -6.121, 0.128, 3.664, 0.855, 0.34, '6 V', 0.21);
  const tray = group(base, 3.849, 0.194, 2.156);
  box(tray, blue, 0, 0.008, 0, 5.42, 0.071, 2.688, 0.033);
  const cap = group(tray, -1.165, 0.066, 0);
  cap.userData.pick = 'socket';
  const body = group(cap);
  shadow(cap, 0, 0.01, 0, 2.77, 2.77);
  for (const k of [-1, 1]) {
    lead(
      tray,
      chrome,
      [
        [-1.165, 0.216, k * 1.463],
        [-1.165, 0.217, k * 0.733],
        [-1.165, 0.179, k * 0.464],
      ],
      0.045,
    );
    cyl(cap, brass, 0, 0.112, k * 0.453, 0.19, 0.128);
    cyl(cap, edge, 0, 0.19, k * 0.453, 0.124, 0.058);
    print(cap, -0.944, 0.02, k * 0.63, 0.47, 0.39, k === 1 ? '−' : '+', 0.31, gold);
  }
  ring(cap, steel, 0, 0.035, 0, 0.771, 0.024);
  print(tray, -0.28, 0.069, 1.092, 1.51, 0.3, 'C1   /   16 V', 0.194);
  cyl(body, can, 0, 1.076, 0, 0.706, 1.872);
  for (const h of [0.209, 0.339, 1.887, 1.982]) ring(body, can, 0, h, 0, 0.692, 0.034);
  cyl(body, steel, 0, 2.012, 0, 0.632, 0.041);
  for (const k of [-1, 1])
    box(body, graphite, 0, 2.038, 0, 0.921, 0.014, 0.023).rotation.y = k * 0.785;
  mesh(
    body,
    new T.CylinderGeometry(0.711, 0.711, 1.684, 40, 1, true, -0.286, 0.572),
    caseMat,
    0,
    1.11,
    0,
  );
  for (const h of [0.65, 1.1, 1.55]) box(body, edge, 0, h, 0.716, 0.238, 0.053, 0.011);
  const load = group(tray, 1.494, 0.061, 0);
  load.userData.pick = 'load';
  box(load, steel, 0, 0.196, 0, 1.399, 0.305, 2.369, 0.064);
  for (let i = -4; i <= 4; i++) box(load, graphite, i * 0.146, 0.44, 0, 0.081, 0.234, 2.219, 0.016);
  box(load, paper, 0, 0.61, 0, 0.899, 0.268, 1.65, 0.067);
  print(load, 0, 0.75, 0, 0.847, 0.294, 'LOAD', 0.205, '#192c37');
  for (const k of [-1, 1]) {
    lead(
      load,
      chrome,
      [
        [0.395, 0.136, k * 1.464],
        [0.05, 0.203, k * 1.304],
        [0, 0.626, k * 1.125],
        [0, 0.649, k * 0.792],
      ],
      0.046,
    );
    screw(load, 0, 0.751, k * 0.565, 0.081);
  }
  const cursor = box(scope, basic(0xc3e1de), 0, 1.013, 0.065, 0.014, 0.006, 2.54);
  cursor.castShadow = false;
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'top'
      ? [[0, 0.44, 0], [0, 18, 0.01], 0.991]
      : id === 'detail'
        ? [[-2.36, 0.678, 2.156], [0, 17, 0.01], 1.97]
        : [[0, 0.842, 0], [3.6, 16, 12.6], 0.9],
  );
  // Slow the 40 ms sweep down so the conducting pairs are visible.
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0,
    last = 0;
  st.renderer.shadowMap.autoUpdate = false;
  function sweep(s, now) {
    if (!s.power) return;
    if (!host.classList.contains('vnFlat') && now - last >= 50) {
      const ms = (now % 4800) / 120;
      const v = sample(s, ms);
      const path = v.raw > 0 && v.raw >= v.out ? pairs[Number(v.ac < 0)] : [];
      lights.forEach((m, i) => (m.visible = path.includes('d' + (i + 1))));
      cursor.position.x = -0.712 + 6.32 * (ms / 40 - 0.5);
      last = now;
      camera.paint();
    }
    frame = requestAnimationFrame((next) => sweep(s, next));
  }
  function update(s) {
    cancelAnimationFrame(frame);
    st.renderer.shadowMap.needsUpdate = true;
    cursor.visible = s.power && !reduced.matches;
    if (cursor.visible) frame = requestAnimationFrame((now) => sweep(s, now));
    lights.forEach((m, i) => {
      m.visible = s.path.includes('d' + (i + 1));
    });
    switches[0].position.y = s.power ? 0.34 : 0.417;
    switches[1].position.y = s.load === 100 ? 0.34 : 0.417;
    lamp.material = s.power ? green : rubber;
    body.visible = !!s.cap;
    dial.rotation.y = 2.25 - (4.5 * s.cap) / 2000;
    const c = lcd.image.getContext('2d');
    c.fillStyle = '#051a20';
    c.fillRect(0, 0, 512, 266);
    c.font = 'bold 97px monospace';
    c.textAlign = 'center';
    c.fillStyle = mint;
    c.fillText(s.cap ? s.cap + ' µF' : 'C OFF', 256, 108);
    c.fillStyle = gold;
    c.fillText(s.load + ' mA', 256, 228);
    lcd.needsUpdate = true;
    screen(trace.image.getContext('2d'), s);
    trace.needsUpdate = true;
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
