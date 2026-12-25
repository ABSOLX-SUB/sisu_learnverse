import { coilBoard } from './phase-l-board.js';
import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { generatorFixture } from './generator-fixture.js';
import { timeAt } from './phase-trace.js';

export function phaseView(host, screen, pick, state, config) {
  const cap = config.load === 'capacitor',
    coil = config.load === 'inductor';
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    canvas,
    cam,
    mat,
    mesh,
    group,
    shadow,
    box,
    ring,
    cyl,
    print,
    screw,
    brass,
    amber,
    chrome,
    black,
    graphite,
    trim,
    rubber,
    edge,
  } = studio;
  const { source, trace, glass, updateDial } = generatorFixture(studio, screen, pick, state, {
    field: 'hz',
    min: cap || coil ? 500 : 250,
    max: cap || coil ? 2000 : 1500,
    step: 250,
    title: 'DSO ' + config.code.replaceAll('.', '') + '    /    PHASE LAB',
    legend: '0.25 ms/div',
    unit: 'Hz',
    outputs: 'CH 1   V          CH 2   I',
  });
  const blue = mat(0x12bfd5, 0.1),
    board = mat(coil ? 0x124e52 : cap ? 0x114674 : 0x086558, 0.14, 0.41),
    track = mat(coil ? 0x298480 : cap ? 0x236499 : 0x1d9175, 0.25, 0.36);
  const block = group(scene, 4.28, 0, -0.58);
  shadow(block, 0, 0.015, 0, 7.35, 11.9);
  box(block, rubber, 0, 0.41, 0, 5.02, 0.75, 8.13, 0.23);
  box(block, trim, 0, 0.74, 0, 5.17, 0.73, 8.25, 0.24);
  box(block, graphite, 0, 1.077, 0, 5.06, 0.26, 8.16, 0.124);
  for (const k of [-1, 1]) {
    for (let j = -11; j <= 11; j++)
      box(block, edge, k * 2.582, 0.71, j * 0.26, 0.022, 0.327, 0.139);
    for (const end of [-1, 1]) screw(block, k * 2.24, 1.22, end * 3.78, 0.083);
  }
  print(
    block,
    0,
    1.224,
    -3.78,
    4.12,
    0.32,
    coil
      ? 'SISU    /    INDUCTOR TRAINER'
      : cap
        ? 'SISU    /    CAPACITOR TRAINER'
        : 'SISU     /     RESISTOR TRAINER',
    0.208,
  );
  const pcb = group(block, 0, 1.45, -1.27);
  box(pcb, board, 0, -0.083, 0, 4.54, 0.16, 4.24, 0.076);
  for (const k of [-1, 1])
    for (const j of [-1, 1]) {
      const a = 1.98 * k,
        b = 1.84 * j;
      cyl(pcb, brass, a, -0.144, b, 0.161, 0.41, 6);
      screw(pcb, a, 0.061, b, 0.118);
    }
  function copper(points, w = 0.06) {
    for (let n = 1; n < points.length; n++) {
      const [a, b] = points[n - 1],
        [x, z] = points[n];
      box(
        pcb,
        track,
        (a + x) / 2,
        0.005,
        (b + z) / 2,
        Math.hypot(x - a, z - b),
        0.012,
        w,
      ).rotation.y = Math.atan2(b - z, x - a);
    }
  }
  for (const side of [-1, 1]) {
    copper(
      [
        [1.73 * side, -0.73],
        [1.73 * side, -0.06],
        [1.47 * side, 0.2],
        [0.56 * side, 0.2],
      ],
      0.08,
    );
    copper([
      [1.73 * side, -0.73],
      [1.73 * side, -1.15],
      [1.38 * side, -1.5],
    ]);
    cyl(pcb, brass, 1.38 * side, 0.022, -1.5, 0.063, 0.023);
    for (let i = 0; i < 3; i++) {
      const z = 0.531 + i * 0.331;
      const x = (1.76 - i * 0.29) * side;
      copper([
        [0.53 * side, z],
        [x - 0.24 * side, z],
        [x, z + 0.24],
        [x, 1.57],
      ]);
      cyl(pcb, brass, x, 0.022, 1.57, 0.064, 0.023);
    }
  }
  print(
    pcb,
    0,
    0.022,
    cap || coil ? -1.73 : -1.56,
    2.74,
    0.33,
    coil ? 'L1     COIL     20 mH' : cap ? 'C1     FILM     1 µF' : 'R1     100 Ω    ±5%',
    0.211,
  );
  print(pcb, 0, 0.025, 1.7, 2.81, 0.28, 'CURRENT MONITOR', 0.197);
  box(pcb, black, 0, 0.167, 0.7, 1.09, 0.29, 1.36, 0.058);
  print(pcb, 0, 0.318, 0.69, 0.914, 0.28, 'IM 751', 0.185, '#b4b6ac');
  cyl(pcb, trim, -0.32, 0.314, 0.217, 0.066, 0.012);
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const z = 0.2 + i * 0.331;
      box(pcb, chrome, 0.647 * side, 0.109, z, 0.29, 0.091, 0.136, 0.023);
      box(pcb, chrome, 0.773 * side, 0.065, z, 0.114, 0.13, 0.136, 0.026);
    }
    const x = 1.73 * side;
    cyl(pcb, brass, x, 0.048, -0.73, 0.245, 0.092, 6);
    ring(pcb, chrome, x, 0.101, -0.73, 0.163, 0.024);
    cyl(pcb, chrome, x, 0.282, -0.73, 0.058, 0.408);
    for (let i = 0; i < 2; i++) {
      const part = group(pcb, side * (1.04 + 0.405 * i), 0.049, -0.031);
      box(part, mat(0xb08050), 0, 0, 0, 0.16, 0.116, 0.391, 0.031);
      for (const end of [-1, 1]) box(part, chrome, 0, 0, end * 0.179, 0.187, 0.114, 0.097, 0.02);
    }
  }
  const load = group(pcb, 0, 0.474, -0.73);
  let updateCharge, updateCoil, led, keyMat;
  if (coil) updateCoil = coilBoard(studio, load, block, state, config);
  else if (cap) {
    const casing = mat(0xb53016, 0.03, 0.28),
      resin = mat(0x5f2018, 0.08, 0.49);
    for (const end of [-1, 1])
      cyl(load, chrome, end * 1.426, 0, 0, 0.055, 0.66).rotation.z = Math.PI / 2;
    box(load, resin, 0, 0, 0, 2.46, 0.596, 0.817, 0.058);
    box(load, casing, 0, 0, 0, 2.31, 0.75, 0.972, 0.119);
    print(load, 0, 0.382, -0.1, 2.03, 0.287, '1µ0   J   63V', 0.23, '#fff6e6');
    print(load, 0, 0.382, 0.17, 1.9, 0.19, 'MKP    /    105', 0.153, '#ffedcf');
    box(block, edge, 0, 1.294, 1.68, 4.41, 0.188, 1.24, 0.089);
    const charge = studio.texture(840, 200, () => {});
    studio.film(
      block,
      studio.keep(new T.MeshBasicMaterial({ map: charge })),
      0,
      1.4,
      1.68,
      4.19,
      1,
    );
    updateCharge = (ms) => {
      const q = config.sample(state, ms).chargeUC;
      const c = charge.image.getContext('2d');
      c.fillStyle = '#07191e';
      c.fillRect(0, 0, 840, 200);
      c.font = 'bold 33px monospace';
      c.fillStyle = '#b5c9d0';
      c.fillText('CHARGE   Q = CV', 26, 59);
      c.font = 'bold 60px monospace';
      c.fillStyle = '#fff4b9';
      c.fillText((Math.abs(q) < 0.005 ? 0 : q).toFixed(2) + ' µC', 26, 151);
      const positive = '#ffb664',
        negative = '#63d4ff';
      for (const side of [-1, 1]) {
        const active = -side * q;
        c.fillStyle = Math.abs(active) < 0.005 ? '#87969c' : active > 0 ? positive : negative;
        c.fillRect(581 + side * 28, 24, 10, 152);
        const amount = Math.round(Math.abs(q) * 3);
        for (let i = 0; i < 12; i++) {
          const x = 586 + side * (59 + 39 * (i % 4)),
            y = 47 + Math.floor(i / 4) * 53;
          c.globalAlpha = i < amount ? 1 : 0.11;
          c.fillRect(x - 12, y - 3, 24, 6);
          if (active > 0) c.fillRect(x - 3, y - 12, 6, 24);
        }
        c.globalAlpha = 1;
      }
      charge.needsUpdate = true;
    };
  } else {
    const body = mat(0xe9cb92, 0.05, 0.36);
    function axial(m, x, r, h) {
      cyl(load, m, x, 0, 0, r, h).rotation.z = Math.PI / 2;
    }
    axial(chrome, 0, 0.056, 3.54);
    axial(body, 0, 0.286, 2.07);
    for (const end of [-1, 1]) {
      axial(body, end * 0.934, 0.327, 0.37);
      ring(load, body, end * 1.096, 0, 0, 0.247, 0.08).rotation.y = Math.PI / 2;
    }
    const brown = mat(0x71321e);
    for (const [x, m] of [
      [-0.66, brown],
      [-0.335, edge],
      [0, brown],
      [0.637, brass],
    ])
      axial(m, x, 0.293, 0.143);
    // Channel invert switch, pilot and monitor output terminals.
    const key = group(block, -0.83, 1.216, 1.65);
    key.userData.pick = 'invert';
    box(key, edge, 0, 0.05, 0, 2.11, 0.158, 0.89, 0.078);
    keyMat = mat(0x116475);
    box(key, keyMat, 0, 0.168, 0, 1.99, 0.222, 0.758, 0.104);
    print(key, 0, 0.284, 0, 1.79, 0.325, 'CH 2    INV', 0.219);
    led = mat(0x152827);
    cyl(block, black, 0.687, 1.26, 1.65, 0.222, 0.104);
    cyl(block, led, 0.687, 1.351, 1.65, 0.151, 0.103);
    print(block, 1.52, 1.224, 1.65, 1.06, 0.283, 'INV', 0.194);
  }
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
    const color = outer ? amber : blue;
    const X = outer ? 1.18 : 2.72,
      B = outer ? 1.16 : -1.16;
    print(
      block,
      B,
      1.223,
      2.543,
      1.777,
      0.299,
      outer ? 'V  MON' : 'I  MON',
      0.207,
      outer ? '#ffd471' : '#65efff',
    );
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
    mesh(
      scene,
      new T.TubeGeometry(path, 100, 0.09, 12),
      mat(outer ? 0xcf8d18 : 0x1385a1, 0.09, 0.45),
    );
  }
  const camera = benchCamera(host, studio, [], pick, (k) =>
    k === 'board'
      ? [[4.28, 1, -1.17], [0, 20, 3], 1.42]
      : k === 'top'
        ? [[0, 1, 0], [0, 20, 0.005], 0.96]
        : [[0, 1, 0], [1.16, 20, 8], 0.925],
  );
  const ray = new T.Raycaster();
  let held = false;
  function drag(e) {
    if (
      !e.isPrimary ||
      !['delay', 'winding'].includes(state.stage) ||
      (e.type === 'pointermove' && !held)
    )
      return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      { x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height },
      cam,
    );
    const hit = ray.intersectObject(glass)[0];
    if (hit) {
      held = true;
      canvas.setPointerCapture(e.pointerId);
      pick('cursor', timeAt(hit.uv.x, config.step, config.cursorMax));
    }
    if (held) e.stopImmediatePropagation();
  }
  for (const type of ['pointerdown', 'pointermove']) canvas.addEventListener(type, drag, true);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(
      type,
      (e) => {
        if (e.isPrimary && held) {
          e.stopImmediatePropagation();
          held = false;
        }
      },
      true,
    );
  return {
    ...camera,
    update() {
      updateDial();
      if (cap || coil) return;
      keyMat.color.set(state.inverted ? 0xab3b23 : 0x116475);
      led.emissive.set(state.inverted ? 0xff4e19 : 0x072e26);
    },
    refresh(ms) {
      if (coil)
        updateCoil(
          state.stage === 'demo'
            ? ms
            : ['delay', 'winding'].includes(state.stage)
              ? state.cursor
              : config.model(state).delay,
        );
      if (cap)
        updateCharge(
          state.stage === 'demo'
            ? ms
            : state.stage === 'peak'
              ? 500 / state.hz
              : state.stage === 'delay'
                ? state.cursor
                : 250 / state.hz,
        );
      trace.needsUpdate = true;
      camera.paint();
    },
  };
}
