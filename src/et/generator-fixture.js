import * as T from 'three';
export function generatorFixture(
  studio,
  screen,
  pick,
  state,
  { field, min, max, step, title, legend, unit, outputs, canAdjust, dialMax },
) {
  const {
    group,
    scene,
    mat,
    box,
    cyl,
    film,
    print,
    ring,
    shadow,
    keep,
    screw,
    black,
    edge,
    graphite,
    trim,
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
  print(source, -0.06, 1.65, -3.91, 4, 0.27, title, 0.193, ink);
  print(source, 2.84, 1.65, -3.91, 1.41, 0.28, legend, 0.185, ink);
  box(source, graphite, 0, 1.7, -0.77, 7.64, 0.23, 5.74, 0.11);
  box(source, edge, 0, 1.8, -0.77, 7.39, 0.11, 5.52, 0.053);
  const trace = keep(new T.CanvasTexture(screen));
  trace.colorSpace = T.SRGBColorSpace;
  trace.anisotropy = 8;
  const glass = film(source, basic(trace), 0, 1.86, -0.77, 7.18, 5.385);
  glass.userData.pick = 'screen';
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
  print(source, -1.12, 1.65, 2.62, 1.22, 0.33, unit, 0.25, ink);
  for (const sign of [-1, 1]) {
    const key = group(source, -1.1 + sign * 0.36, 1.65, 3.35);
    key.userData.pick = sign < 0 ? 'less' : 'more';
    box(key, graphite, 0, 0.065, 0, 0.65, 0.155, 0.705, 0.072);
    box(key, trim, 0, 0.152, 0, 0.56, 0.163, 0.616, 0.075);
    print(key, 0, 0.242, 0, 0.46, 0.45, sign < 0 ? '−' : '+', 0.38);
  }
  box(source, side, 1.95, 1.654, 3.16, 3.31, 0.047, 1.6, 0.023);
  box(source, graphite, 1.95, 1.69, 3.16, 3.25, 0.049, 1.54, 0.024);
  print(source, 1.95, 1.73, 2.63, 2.92, 0.23, outputs, 0.172);
  // Reserve drags starting on the generator for the dial. OrbitControls
  // continues to handle the rest of the bench.
  const { canvas, cam } = studio;
  const ray = new T.Raycaster();
  let drag;
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || !(canAdjust ? canAdjust(state) : ['demo', 'tune'].includes(state.stage)))
        return;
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
        start: state[field],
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
      const next = T.MathUtils.clamp(
        drag.start + step * change,
        min,
        dialMax ? dialMax(state) : max,
      );
      if (next !== state[field]) pick(field, next);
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
    source,
    shell,
    glass,
    trace,
    rotary,
    updateDial() {
      gen.rotation.y =
        1.83 - (3.66 * (state[field] - min)) / ((dialMax ? dialMax(state) : max) - min);
    },
  };
}
