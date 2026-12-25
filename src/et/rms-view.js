import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { meterBody } from './meter-fixture.js';
import { drawMeter } from './meter-display.js';
import { rmsValues } from './rms-state.js';

export function rmsView(host, screen, pick, state) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    group,
    scene,
    mesh,
    mat,
    box,
    cyl,
    film,
    texture,
    print,
    ring,
    shadow,
    keep,
    screw,
    black,
    edge,
    graphite,
    trim,
    chrome,
    amber,
    scarlet,
    rubber,
  } = studio;
  const shell = mat(0xd4d7d1, 0.09),
    side = mat(0x7a8688, 0.14),
    aqua = mat(0x10bca7, 0.07);
  const basic = (map) => keep(new T.MeshBasicMaterial({ map }));
  const ink = '#17323b';
  function rotary(p, x, y, z, r, key, color) {
    const g = group(p, x, y, z);
    g.scale.setScalar(r);
    g.userData.pick = key;
    shadow(g, 0, 0.003, 0, 3.1, 3.1);
    cyl(g, edge, 0, 0.04, 0, 1.19, 0.08);
    ring(g, color, 0, 0.09, 0, 1.102, 0.052);
    const knob = group(g);
    cyl(knob, rubber, 0, 0.31, 0, 1, 0.51, 64);
    for (let i = 0; i < 40; i++) {
      const a = (i * Math.PI) / 20;
      box(knob, graphite, Math.sin(a), 0.31, Math.cos(a), 0.075, 0.44, 0.038).rotation.y = a;
    }
    cyl(knob, trim, 0, 0.57, 0, 0.96, 0.066);
    cyl(knob, graphite, 0, 0.608, 0, 0.83, 0.018);
    box(knob, black, 0, 0.7, 0, 0.52, 0.26, 1.89, 0.098);
    box(knob, color, 0, 0.837, -0.51, 0.095, 0.025, 0.67, 0.01);
    return knob;
  }
  const source = group(scene, -2.78, 0, -0.58);
  shadow(source, 0, 0.01, 0, 12, 12);
  box(source, side, 0, 0.78, 0, 8, 1.38, 8.38, 0.28);
  box(source, trim, 0, 1.19, 0, 8.09, 0.28, 8.48, 0.135);
  box(source, shell, 0, 1.424, 0, 8.12, 0.43, 8.54, 0.21);
  for (const sign of [-1, 1]) {
    box(source, graphite, sign * 4, 1, 0, 0.27, 1.34, 6.99, 0.13);
    for (const end of [-1, 1]) screw(source, sign * 3.71, 1.649, end * 3.88, 0.074);
    for (let j = 0; j < 14; j++)
      box(source, graphite, sign * (0.59 + 0.207 * j), 0.71, 4.19, 0.095, 0.62, 0.03);
  }
  print(source, -2.88, 1.65, -3.91, 1.22, 0.32, 'SISU', 0.29, '#00746f');
  print(source, -0.06, 1.65, -3.91, 4, 0.27, 'SG 742    /    SINE GENERATOR', 0.193, ink);
  print(source, 2.84, 1.65, -3.91, 1.41, 0.28, '100 Ω LOAD', 0.185, ink);
  box(source, graphite, 0, 1.7, -0.77, 7.64, 0.23, 5.74, 0.11);
  box(source, edge, 0, 1.8, -0.77, 7.39, 0.11, 5.52, 0.053);
  const trace = keep(new T.CanvasTexture(screen));
  trace.colorSpace = T.SRGBColorSpace;
  trace.anisotropy = 8;
  film(source, basic(trace), 0, 1.86, -0.77, 7.18, 5.385).userData.pick = 'screen';
  const gen = rotary(source, -2.67, 1.65, 3.19, 0.59, 'more', aqua);
  for (let i = 0; i <= 10; i++) {
    const a = -1.83 + i * 0.366;
    box(
      source,
      trim,
      -2.67 + 0.83 * Math.sin(a),
      1.65,
      3.19 - 0.83 * Math.cos(a),
      0.033,
      0.015,
      0.123,
    ).rotation.y = -a;
  }
  print(source, -1.12, 1.65, 2.62, 1.22, 0.33, 'Vpp', 0.25, ink);
  for (const sign of [-1, 1]) {
    const key = group(source, -1.1 + sign * 0.36, 1.65, 3.35);
    key.userData.pick = sign < 0 ? 'less' : 'more';
    box(key, graphite, 0, 0.065, 0, 0.65, 0.155, 0.705, 0.072);
    box(key, trim, 0, 0.152, 0, 0.56, 0.163, 0.616, 0.075);
    print(key, 0, 0.242, 0, 0.46, 0.45, sign < 0 ? '−' : '+', 0.38);
  }
  box(source, side, 1.95, 1.654, 3.16, 3.31, 0.047, 1.6, 0.023);
  box(source, graphite, 1.95, 1.69, 3.16, 3.25, 0.049, 1.54, 0.024);
  print(source, 1.95, 1.73, 2.63, 2.92, 0.23, 'OUT     +                 COM', 0.172);
  const boot = mat(0xffb119),
    base = mat(0x914909);
  const meter = meterBody(studio, boot, base);
  meter.position.set(4.23, 0, -0.56);
  meter.scale.setScalar(0.92);
  box(meter, black, 0, 1.392, -2.05, 4.79, 0.21, 2.84, 0.1);
  box(meter, trim, 0, 1.48, -2.05, 4.61, 0.096, 2.59, 0.045);
  const lcd = texture(1024, 520, () => {});
  film(meter, basic(lcd), 0, 1.533, -2.05, 4.4, 2.38).userData.pick = 'meter';
  print(
    meter,
    0,
    1.382,
    -3.655,
    4.45,
    0.254,
    'SISU    /    TRUE RMS     •     DV–20',
    0.2,
    '#ffe3a3',
  );
  const dial = rotary(meter, -0.41, 1.397, 1.082, 0.895, 'mode', amber);
  for (const k of [-1, 1]) {
    print(
      meter,
      -0.41 + k * 0.94,
      1.396,
      -0.083,
      0.88,
      0.337,
      k === 1 ? 'V AC' : 'V DC',
      0.247,
      '#ffca60',
    );
    box(meter, shell, -0.41 + k * 0.76, 1.396, 0.23, 0.043, 0.02, 0.122).rotation.y = -k * 0.73;
  }
  const swap = group(meter, 1.63, 1.393, 0.84);
  swap.userData.pick = 'swap';
  box(swap, edge, 0, 0.047, 0, 1.15, 0.12, 0.72, 0.06);
  box(swap, boot, 0, 0.139, 0, 1.03, 0.17, 0.614, 0.08);
  print(swap, 0, 0.232, 0, 0.97, 0.4, 'A / B', 0.247, ink);
  print(meter, 1.63, 1.39, 1.47, 1.35, 0.27, 'METER', 0.182);
  for (let i = 0; i < 6; i++) box(meter, edge, 1.63, 1.389, 1.83 + i * 0.098, 1.02, 0.028, 0.055);
  function plug(parent, x, y, z, color) {
    const part = group(parent, x, y, z);
    cyl(part, edge, 0, 0.06, 0, 0.449, 0.139, 6);
    cyl(part, color, 0, 0.205, 0, 0.365, 0.203);
    ring(part, chrome, 0, 0.305, 0, 0.289, 0.029);
    cyl(part, color, 0, 0.535, 0, 0.262, 0.474);
    for (let j = 0; j < 5; j++) cyl(part, color, 0, 0.795 + j * 0.075, 0, 0.217 - j * 0.017, 0.06);
  }
  for (const red of [false, true]) {
    const color = red ? scarlet : rubber;
    const mx = red ? 1.43 : -1.43,
      sx = red ? 1.18 : 2.72;
    print(meter, mx, 1.39, 2.436, 1.19, 0.289, red ? 'V' : 'COM', 0.208);
    plug(meter, mx, 1.38, 3.09, color);
    plug(source, sx, 1.73, 3.36, color);
    const x = -2.78 + sx,
      X = 4.23 + 0.92 * mx,
      drop = red ? 5.27 : 4.45;
    const path = new T.CatmullRomCurve3(
      [
        [x, 2.74, 2.78],
        [x, 3.03, 2.8],
        [x, 3.08, 3.36],
        [x, 1.79, 3.98],
        [x + 0.38, 0.3, drop - 0.22],
        [(X + x) / 2, 0.116, drop],
        [X - 0.3, 0.24, drop - 0.24],
        [X, 1.39, 3.77],
        [X, 2.54, 2.97],
        [X, 2.48, 2.29],
        [X, 2.21, 2.28],
      ].map((p) => new T.Vector3(...p)),
    );
    mesh(scene, new T.TubeGeometry(path, 120, 0.094, 12), color);
  }
  const camera = benchCamera(host, studio, [], pick, (k) =>
    k === 'meter'
      ? [[4.23, 1, -0.57], [0, 20, 0.005], 1.27]
      : k === 'top'
        ? [[0, 1, 0], [0, 20, 0.005], 0.96]
        : [[0, 1, 0], [1.45, 20, 8], 0.927],
  );
  // Reserve drags starting on the generator for the dial. OrbitControls
  // continues to handle the rest of the bench.
  const { canvas, cam } = studio;
  const ray = new T.Raycaster();
  let drag;
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || !['demo', 'tune'].includes(state.stage)) return;
      const r = canvas.getBoundingClientRect();
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - r.left)) / r.width - 1,
          y: 1 - (2 * (e.clientY - r.top)) / r.height,
        },
        cam,
      );
      if (!ray.intersectObject(gen, true).length) return;
      drag = {
        x: e.clientX,
        y: e.clientY,
        start: state.vpp,
        step: Math.max(9, r.width / 66),
        moved: false,
      };
      canvas.setPointerCapture(e.pointerId);
      e.stopImmediatePropagation();
    },
    true,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || !e.isPrimary) return;
      e.stopImmediatePropagation();
      const change = Math.round((e.clientX - drag.x + (drag.y - e.clientY)) / drag.step);
      if (change) drag.moved = true;
      const vpp = T.MathUtils.clamp(drag.start + change, 2, 12);
      if (vpp !== state.vpp) pick('vpp', vpp);
    },
    true,
  );
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(
      type,
      (e) => {
        if (!drag || !e.isPrimary) return;
        e.stopImmediatePropagation();
        if (type === 'pointerup' && !drag.moved) pick('more');
        drag = null;
      },
      true,
    );
  return {
    ...camera,
    refresh() {
      trace.needsUpdate = true;
      camera.paint();
    },
    update(s) {
      gen.rotation.y = 1.83 - (s.vpp - 2) * 0.366;
      dial.rotation.y = s.ac ? -0.73 : 0.73;
      boot.color.set(s.meter === 'A' ? 0xffb119 : 0x15caa8);
      base.color.set(s.meter === 'A' ? 0x914909 : 0x006353);
      drawMeter(lcd, rmsValues(s).reading, s.ac ? 'AC' : 'DC');
    },
  };
}
