import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { trainer } from './analogue-fixture.js';
import { reading, loads, range } from './regulator-state.js';
import { screen, voltage } from './regulator-diagram.js';

export function regulatorBench(host, act, adjust) {
  const st = benchStudio();
  if (!st) return null;
  const {
    group,
    box,
    cyl,
    mesh,
    ring,
    print,
    texture,
    film,
    screw,
    shadow,
    keep,
    mat,
    rubber,
    edge,
    brass,
    chrome,
    amber,
    scarlet,
    graphite,
    paper,
  } = st;
  const { base, steel, board, caseMat, can, epoxy, gold, mint, basic, green, yellow, lead, knob } =
    trainer(st);
  const aluminum = mat(0x596977, 0.78, 0.31),
    copper = mat(0xc78242, 0.71, 0.33);
  function display(p, x, y, z, w, h, pixels, height) {
    const map = texture(pixels, height, () => {});
    box(p, edge, x, y - 0.08, z, w + 0.18, 0.14, h + 0.18, 0.063);
    film(p, keep(new T.MeshBasicMaterial({ map })), x, y, z, w, h);
    return map;
  }
  function button(p, x, z, w, label, key, m, color = '#fff') {
    box(p, rubber, x, 0.65, z, w + 0.09, 0.12, 0.806, 0.064);
    const cap = group(p, x, 0.782, z);
    cap.userData.pick = key;
    box(cap, m, 0, 0, 0, w, 0.231, 0.695, 0.077);
    print(cap, 0, 0.12, 0, w - 0.08, 0.36, label, 0.257, color);
    return cap;
  }
  // Three independent readouts mounted in a powder-coated chassis.
  const scope = group(base, 0, 0.11, -2.42);
  scope.userData.pick = 'scope';
  shadow(scope, 0, 0.012, 0, 8.6, 5.36);
  box(scope, graphite, 0, 0.272, 0, 6.37, 0.55, 3.44, 0.108);
  box(scope, caseMat, 0, 0.638, 0, 6.39, 0.35, 3.45, 0.124);
  const trace = display(scope, 0, 0.924, -0.077, 5.796, 2.66, 960, 400);
  print(
    scope,
    0,
    0.823,
    1.512,
    4.56,
    0.22,
    'SISU     /     7809    •    DC TRAINER     /     3.3.2',
    0.169,
    '#203748',
  );
  for (const x of [-2.942, 2.942]) screw(scope, x, 0.816, 1.481, 0.076);
  const cursor = box(scope, basic('#d7fff7'), 0, 0.931, 0.048, 0.014, 0.005, 2.114);
  cursor.castShadow = false;
  const meters = [],
    keys = [];
  let dial, power, pilot;
  for (const k of [-1, 1]) {
    const p = group(base, k * 4.96, 0.132, 0);
    box(p, graphite, 0, 0.245, 0, 3.246, 0.493, 7.89, 0.131);
    box(p, aluminum, 0, 0.505, 0, 3.204, 0.104, 7.77, 0.057);
    box(p, graphite, 0, 0.581, 0, 3.091, 0.083, 7.647, 0.056);
    print(p, 0, 0.635, -3.52, 2.79, 0.335, k < 0 ? 'DC   /   SOURCE' : 'DC   /   LOAD', 0.229);
    meters.push(display(p, 0, 0.74, -2.493, 2.716, 1.219, 560, 252));
    if (k < 0) {
      dial = knob(p, 0, 0.636, -0.338, 0.737);
      dial.userData.pick = 'more';
      for (let i = -12; i <= 12; i++) {
        const a = i * 0.196;
        box(
          p,
          i % 4 ? steel : amber,
          Math.sin(a) * 1.059,
          0.637,
          -0.338 - Math.cos(a) * 1.059,
          0.046,
          0.023,
          i % 4 ? 0.105 : 0.207,
        ).rotation.y = -a;
      }
      print(p, 0, 0.641, 0.744, 1.52, 0.297, '−     V     +', 0.212, gold);
      power = button(p, 0, 1.513, 2.07, 'I    /    O', 'power', scarlet);
      pilot = cyl(p, rubber, 1.279, 0.68, 1.513, 0.102, 0.091);
    } else {
      box(p, edge, 0, 0.657, -0.609, 2.59, 0.09, 1.81, 0.05);
      for (let i = -6; i <= 6; i++)
        box(p, aluminum, i * 0.191, 0.824, -0.609, 0.091, 0.276, 1.691, 0.019);
      for (const z of [-0.98, -0.218]) {
        box(p, paper, 0, 1.016, z, 1.98, 0.243, 0.531, 0.041);
        print(p, 0, 1.142, z, 1.361, 0.257, '5W    J', 0.187, '#323330');
        for (const x of [-0.806, 0.806]) screw(p, x, 1.139, z, 0.064);
      }
      print(p, 0, 0.637, 0.693, 2.52, 0.303, 'LOAD    /    mA', 0.207, mint);
      loads.forEach((v, i) =>
        keys.push(
          button(p, (i - 1) * 0.947, 1.513, 0.803, String(v), 'ma' + v, caseMat, '#152c34'),
        ),
      );
    }
    for (const sign of [-1, 1]) {
      const positive = sign < 0,
        z = positive ? 2.524 : 3.38;
      const x = -0.718 * k,
        material = positive ? scarlet : rubber;
      print(p, 0.204 * k, 0.636, z, 0.442, 0.4, positive ? '+' : '−', 0.35);
      cyl(p, edge, x, 0.677, z, 0.362, 0.103);
      ring(p, chrome, x, 0.766, z, 0.278, 0.045);
      cyl(p, material, x, 0.843, z, 0.227, 0.238);
      lead(
        base,
        material,
        [
          [k * 4.242, 1.066, z],
          [k * 4.04, 1.29, z],
          [k * 3.51, 1.078, z],
          [k * 2.68, 0.658, z],
        ],
        0.075,
      );
    }
  }
  const pcb = group(base, 0, 0.226, 1.748);
  shadow(pcb, 0, -0.104, 0, 7.42, 5.116);
  box(pcb, edge, 0, -0.026, 0, 6.345, 0.113, 4.638, 0.056);
  box(pcb, board, 0, 0.088, 0, 6.292, 0.143, 4.573, 0.046);
  // Silkscreen, plated tracks, test pads and mounting screws.
  const artwork = texture(1256, 912, (c) => {
    c.scale(200, 200);
    c.translate(3.14, 2.28);
    c.strokeStyle = '#cce8df';
    c.lineWidth = 0.012;
    c.strokeRect(-3.039, -2.178, 6.078, 4.356);
    for (const k of [-1, 1]) {
      c.strokeStyle = '#4b9881';
      c.lineWidth = 0.11;
      c.beginPath();
      c.moveTo(0, 1.247);
      c.lineTo(0, 1.623);
      c.lineTo(k * 2.703, 1.623);
      c.moveTo(k * 0.713, 1.247);
      c.lineTo(k * 1.081, 1.247);
      c.lineTo(k * 1.56, 0.773);
      c.lineTo(k * 2.68, 0.773);
      c.moveTo(k * 1.78, 0.773);
      c.lineTo(k * 1.78, -0.617);
      c.lineTo(k * 2.243, -0.617);
      c.moveTo(k * 2.24, 0.076);
      c.lineTo(k * 2.992, 0.076);
      c.lineTo(k * 2.992, 1.623);
      c.lineTo(k * 2.683, 1.623);
      c.moveTo(k * 1.928, 0.773);
      c.lineTo(k * 1.928, 0.963);
      c.moveTo(k * 1.928, 1.623);
      c.lineTo(k * 1.928, 1.41);
      c.stroke();
      c.strokeStyle = '#caeade';
      c.lineWidth = 0.016;
      c.beginPath();
      c.arc(k * 2.264, -0.264, 0.61, 0, Math.PI * 2);
      c.stroke();
      for (let i = 0; i < 6; i++) {
        c.fillStyle = '#d9b85d';
        c.fillRect(k * 2.46 + i * 0.061, -1.552, 0.039, 0.209);
      }
    }
  });
  film(pcb, mat(0xffffff, 0, 0.6, { map: artwork, transparent: true }), 0, 0.165, 0, 6.28, 4.56);
  for (const k of [-1, 1]) {
    for (const z of [-1.94, 1.948]) screw(pcb, k * 2.839, 0.174, z);
    for (const z of [0.776, 1.632]) {
      cyl(pcb, brass, k * 2.68, 0.254, z, 0.244, 0.171);
      cyl(pcb, chrome, k * 2.68, 0.372, z, 0.151, 0.131);
    }
    const cap = group(pcb, k * 2.264, 0.191, -0.264);
    shadow(cap, 0, 0, 0, 1.941, 1.73);
    cyl(cap, can, 0, 0.747, 0, 0.482, 1.443);
    for (const y of [0.083, 0.149, 1.392]) ring(cap, can, 0, y, 0, 0.47, 0.033);
    cyl(cap, steel, 0, 1.475, 0, 0.412, 0.033);
    for (const sign of [-1, 1])
      box(cap, graphite, 0, 1.499, 0, 0.64, 0.011, 0.023).rotation.y = sign * 0.785;
    mesh(
      cap,
      new T.CylinderGeometry(0.486, 0.486, 1.237, 40, 1, true, -0.29, 0.58),
      caseMat,
      0,
      0.797,
      0,
    );
    for (const h of [0.45, 0.795, 1.146]) box(cap, edge, 0, h, 0.49, 0.158, 0.043, 0.009);
    print(pcb, k * 2.23, 0.18, -1.099, 0.705, 0.285, k < 0 ? 'C1 +' : 'C2 +', 0.198);
    print(pcb, k * 2.171, 0.181, 0.52, 0.48, 0.3, '−', 0.283);
    // Small non-polar bypass components beside the two reservoirs.
    for (const z of [0.963, 1.41]) cyl(pcb, chrome, k * 1.928, 0.271, z, 0.064, 0.239);
    box(pcb, copper, k * 1.928, 0.489, 1.192, 0.246, 0.501, 0.591, 0.107);
  }
  // Labelled face up, leads towards the student.
  const sink = group(pcb, 0, 0.192, -0.908);
  box(sink, aluminum, 0, 0.141, 0, 3.09, 0.278, 2.147, 0.045);
  for (const k of [-1, 1])
    for (let n = 0; n < 3; n++)
      box(sink, steel, k * (1.09 + n * 0.208), 0.43, 0, 0.089, 0.488, 2.114, 0.024);
  const ic = group(pcb, 0, 0.52, -0.457);
  box(ic, steel, 0, 0.047, -0.601, 1.764, 0.123, 1.703, 0.042);
  screw(ic, 0, 0.111, -1.089, 0.214);
  box(ic, epoxy, 0, 0.314, 0.078, 1.925, 0.574, 1.544, 0.068);
  print(ic, 0, 0.607, -0.124, 1.748, 0.391, 'MC7809', 0.302);
  print(ic, 0, 0.607, 0.297, 1.431, 0.272, 'CT    /    09', 0.185, '#c6bfad');
  const pins = [-1, 0, 1].map((k, i) => {
    const x = k * 0.713;
    const p = group(pcb, x, 0, 0);
    p.userData.pick = 'pin' + (i + 1);
    const terminal = box(p, chrome, 0, 0.36, 1.24, 0.142, 0.29, 0.123, 0.021);
    cyl(p, brass, 0, 0.212, 1.247, 0.202, 0.08);
    const leg = group(ic, x, 0.231, 1.001);
    leg.userData.pick = 'pin' + (i + 1);
    box(leg, steel, 0, 0, 0, 0.185, 0.096, 0.669, 0.016);
    box(leg, steel, 0, -0.137, 0.451, 0.143, 0.091, 0.429, 0.013).rotation.x = 0.798;
    box(leg, steel, 0, -0.26, 0.659, 0.145, 0.091, 0.216, 0.013);
    const pad = cyl(p, edge, 0, 0.243, 1.247, 0.12, 0.076);
    print(p, 0, 0.177, 1.922, 0.511, 0.384, String(i + 1), 0.289, gold);
    const indicator = ring(p, green, 0, 0.281, 1.247, 0.22, 0.028);
    return { indicator, pad, terminal };
  });
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'top'
      ? [[0, 0.44, 0], [0, 18, 0.01], 0.997]
      : id === 'detail'
        ? [[0, 0.721, 1.76], [0, 18, 0.01], 2.04]
        : [[0, 0.823, 0], [2.9, 16.4, 12.7], 0.904],
  );
  // Capture a one-finger turn before OrbitControls starts rotating the bench.
  const { canvas, cam } = st;
  const ray = new T.Raycaster();
  let adjustment, drag;
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!adjustment || !e.isPrimary || e.button !== 0) return;
      const r = canvas.getBoundingClientRect();
      cam.updateMatrixWorld();
      dial.updateWorldMatrix(true, true);
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - r.left)) / r.width - 1,
          y: 1 - (2 * (e.clientY - r.top)) / r.height,
        },
        cam,
      );
      if (!ray.intersectObject(dial, true).length) return;
      e.stopImmediatePropagation();
      canvas.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ...adjustment, moved: false };
    },
    true,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      e.stopImmediatePropagation();
      const offset = e.clientX - drag.x + drag.y - e.clientY;
      if (Math.abs(offset) < 6 && !drag.moved) return;
      drag.moved = true;
      const next = Math.max(
        drag.min,
        Math.min(drag.max, drag.value + Math.round(offset / 16) * drag.step),
      );
      if (adjustment && next !== adjustment.value) adjust(next);
    },
    true,
  );
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    e.stopImmediatePropagation();
    const click = e.type === 'pointerup' && !drag.moved;
    drag = null;
    if (click) act('more');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(type, release, true);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');
  let frame = 0,
    last = 0;
  st.renderer.shadowMap.autoUpdate = false;
  function sweep(now) {
    if (!host.classList.contains('vnFlat') && now - last > 50) {
      cursor.position.x = 5.796 * ((now % 4000) / 4000 - 0.5);
      last = now;
      camera.paint();
    }
    frame = requestAnimationFrame(sweep);
  }
  function update(s) {
    cancelAnimationFrame(frame);
    st.renderer.shadowMap.needsUpdate = true;
    cursor.visible = !!(s.power && s.amplitude && !reduce.matches);
    if (cursor.visible) frame = requestAnimationFrame(sweep);
    const v = reading(s),
      r = range(s);
    adjustment = ['minimum', 'free', 'fix'].includes(s.stage) ? r : null;
    dial.rotation.y = 2.3 - (4.6 * (r.value - r.min)) / (r.max - r.min);
    power.position.y = s.power ? 0.708 : 0.782;
    pilot.material = s.power ? (v.dropout ? yellow : green) : rubber;
    keys.forEach((key, i) => {
      key.position.y = loads[i] === s.load ? 0.703 : 0.782;
      key.children[0].material = loads[i] === s.load ? amber : caseMat;
    });
    ic.position.y = s.installed ? 0.52 : 0.804;
    pins.forEach(({ indicator, pad, terminal }, i) => {
      indicator.visible = s.pins > [0, 2, 1][i];
      terminal.visible = s.installed;
      pad.material = s.installed ? steel : edge;
    });
    meters.forEach((map, i) => {
      const c = map.image.getContext('2d');
      c.fillStyle = '#021b22';
      c.fillRect(0, 0, 560, 252);
      c.textAlign = 'center';
      c.fillStyle = i ? mint : gold;
      c.font = 'bold 122px monospace';
      c.fillText(s.power ? voltage(i ? v.output : v.input) : '— —', 280, 121, 536);
      c.fillStyle = paper.color.getStyle();
      c.font = 'bold 55px monospace';
      c.fillText(
        i ? (s.amplitude ? 'MIN   ' : '') + s.load + ' mA' : s.amplitude ? 'IN MIN' : 'IN DC',
        280,
        216,
      );
      map.needsUpdate = true;
    });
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
