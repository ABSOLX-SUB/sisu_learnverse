import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { settings } from './scope-state.js';
import { cursorAt } from './scope-trace.js';

export function scopeView(host, screen, state, adjust) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    mat,
    black,
    graphite,
    trim,
    edge,
    amber,
    chrome,
    rubber,
    group,
    mesh,
    box,
    cyl,
    ring,
    texture,
    film,
    print,
    shadow,
    screw,
    cam,
    canvas,
    keep,
  } = studio;
  const shell = mat(0xd6d7d0, 0.04),
    side = mat(0x727c81, 0.13),
    teal = mat(0x13b4aa, 0.07),
    ivory = mat(0xf0eee2);
  const ink = '#203140';
  shadow(scene, 0, 0.01, 0, 19, 13);
  const body = group(scene, 0, 0, -0.48);
  for (const x of [-5.8, 5.8])
    for (const z of [-3.6, 3.6]) box(body, rubber, x, 0.2, z, 1, 0.34, 0.8, 0.12);
  box(body, side, 0, 0.87, 0, 13, 1.24, 8.64, 0.27);
  box(body, graphite, 0, 1.21, 0, 13.06, 0.26, 8.7, 0.12);
  box(body, shell, 0, 1.49, 0, 13.14, 0.55, 8.8, 0.21);
  for (const sign of [-1, 1]) {
    for (let i = -11; i <= 11; i++)
      box(body, graphite, sign * 6.5, 0.78, i * 0.277, 0.012, 0.51, 0.105);
    for (const z of [-4, 4]) screw(body, sign * 6.18, 1.77, z, 0.083);
    box(body, trim, sign * 6.52, 1.08, 0, 0.26, 1.52, 6.45, 0.12);
  }
  for (let i = 0; i < 18; i++) box(body, trim, -5.8 + i * 0.19, 0.8, 4.32, 0.082, 0.51, 0.016);
  print(body, -5.29, 1.777, -4, 1.45, 0.39, 'SISU', 0.32, '#007574');
  print(body, -2.36, 1.777, -3.99, 3.9, 0.3, 'DSO  741    /    DIGITAL OSCILLOSCOPE', 0.177, ink);
  print(body, 1.04, 1.777, -3.99, 1.86, 0.29, 'EDU SERIES', 0.163, ink);
  box(body, side, -2, 1.8, -0.38, 8.66, 0.2, 6.61, 0.099);
  box(body, graphite, -2, 1.86, -0.38, 8.58, 0.23, 6.54, 0.11);
  box(body, edge, -2, 1.973, -0.38, 8.2, 0.035, 6.18, 0.017);
  const map = keep(new T.CanvasTexture(screen));
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 8;
  const glass = film(body, keep(new T.MeshBasicMaterial({ map })), -2, 1.995, -0.38, 8, 6);
  const dials = {};
  function dial(x, z, key, label, accent) {
    const mount = group(body, x, 1.78, z);
    mount.userData.pick = key;
    const scale = texture(400, 400, (c) => {
      c.translate(200, 200);
      c.fillStyle = ink;
      for (let i = -10; i <= 10; i++) {
        c.save();
        c.rotate(i * 0.224);
        c.fillRect(-2, -186, 4, i % 5 ? 14 : 27);
        c.restore();
      }
    });
    film(
      mount,
      mat(0xffffff, 0, 0.5, { map: scale, transparent: true, depthWrite: false }),
      0,
      0.006,
      0,
      1.91,
      1.91,
    );
    print(mount, 0, 0.01, 0.93, 1.68, 0.27, label, 0.203, ink);
    cyl(mount, side, 0, 0.03, 0, 0.704, 0.08);
    ring(mount, accent, 0, 0.093, 0, 0.64, 0.057);
    const wheel = (dials[key] = group(mount));
    cyl(wheel, rubber, 0, 0.3, 0, 0.55, 0.49);
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16;
      box(
        wheel,
        graphite,
        0.546 * Math.sin(a),
        0.3,
        0.546 * Math.cos(a),
        0.056,
        0.4,
        0.045,
      ).rotation.y = a;
    }
    cyl(wheel, trim, 0, 0.55, 0, 0.515, 0.057);
    ring(wheel, black, 0, 0.57, 0, 0.435, 0.023);
    cyl(wheel, graphite, 0, 0.577, 0, 0.412, 0.013);
    box(wheel, accent, 0, 0.594, -0.345, 0.076, 0.028, 0.36, 0.01);
  }
  dial(3.35, -2.5, 'volts', 'VOLTS / DIV', amber);
  dial(5.31, -2.5, 'time', 'TIME / DIV', teal);
  dial(3.35, 0.08, 'hz', 'GEN  ·  Hz', ivory);
  for (const [z, label] of [
    [-3.91, 'ACQUISITION'],
    [-1.18, 'SOURCE    /    TRIGGER'],
  ]) {
    box(body, side, 4.32, 1.781, z, 3.68, 0.02, 0.024);
    box(body, shell, 4.32, 1.797, z, 2.62, 0.026, 0.26);
    print(body, 4.32, 1.82, z, 2.5, 0.25, label, 0.166, ink);
  }
  const key = group(body, 5.31, 1.8, 0.15);
  key.userData.pick = 'trigger';
  box(key, black, 0, 0, 0, 1.33, 0.13, 0.85, 0.06);
  const light = mat(0x35dda2);
  box(key, light, 0, 0.136, 0, 1.23, 0.23, 0.76, 0.105);
  print(key, 0, 0.256, 0, 1.09, 0.4, 'TRIG', 0.25, ink);
  print(key, 0, 0.008, 0.86, 1.57, 0.3, 'RISING  ↑', 0.183, ink);
  box(body, trim, 4.26, 1.797, 2.14, 3.39, 0.09, 1.15, 0.044);
  for (let i = 0; i < 17; i++) box(body, edge, 2.83 + 0.18 * i, 1.849, 2.14, 0.088, 0.018, 0.75);
  for (const [x, label, color] of [
    [0.53, 'CH 1', amber],
    [4.28, 'GEN OUT', teal],
  ]) {
    const jack = group(body, x, 1.77, 3.59);
    box(jack, color, 0, 0.021, 0, 1, 0.055, 1, 0.027);
    print(jack, -1.21, 0.01, 0, 1.25, 0.33, label, 0.21, ink);
    cyl(jack, chrome, 0, 0.12, 0, 0.45, 0.175, 6);
    cyl(jack, graphite, 0, 0.25, 0, 0.323, 0.17);
    cyl(jack, chrome, 0, 0.46, 0, 0.355, 0.285, 32);
    for (const y of [0.35, 0.44, 0.54]) ring(jack, trim, 0, y, 0, 0.352, 0.012);
    cyl(jack, rubber, 0, 0.76, 0, 0.216, 0.4);
    for (let i = 0; i < 4; i++) cyl(jack, rubber, 0, 1 + i * 0.07, 0, 0.193 - 0.018 * i, 0.047);
  }
  print(body, -4.47, 1.79, 3.42, 2.68, 0.28, 'SIGNAL LAB     /     AC', 0.217, ink);
  print(body, -4.47, 1.79, 3.75, 2.68, 0.26, '1×     •     DC COUPLED', 0.159, ink);
  const cord = new T.CatmullRomCurve3(
    [
      [0.53, 2.69, 3.59],
      [0.53, 3.2, 3.61],
      [0.42, 3.22, 4.25],
      [0.24, 1.44, 5.07],
      [0.77, 0.14, 5.68],
      [2.7, 0.1, 5.89],
      [4.24, 0.26, 5.38],
      [4.55, 1.5, 4.97],
      [4.35, 3.22, 4.2],
      [4.28, 3.2, 3.61],
      [4.28, 2.69, 3.59],
    ].map((p) => new T.Vector3(...p)),
  );
  mesh(body, new T.TubeGeometry(cord, 128, 0.091, 12), rubber);
  const camera = benchCamera(host, studio, [], adjust, (mode) =>
    mode === 'top' ? [[0, 1, 0], [0, 20, 0.002], 0.94] : [[0, 1, 0.06], [1.75, 19, 8], 0.91],
  );
  const ray = new T.Raycaster();
  let held;
  function drag(e) {
    if (!e.isPrimary || (!held && e.type === 'pointermove')) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      { x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height },
      cam,
    );
    const uv = ray.intersectObject(glass)[0]?.uv;
    const point = uv && cursorAt(state, uv.x, 1 - uv.y, held);
    if (point) {
      held = point[0];
      canvas.setPointerCapture(e.pointerId);
      adjust(...point);
    }
    if (held) e.stopImmediatePropagation();
  }
  for (const type of ['pointerdown', 'pointermove']) canvas.addEventListener(type, drag, true);
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(
      type,
      (e) => {
        if (e.isPrimary && held) {
          held = null;
          e.stopImmediatePropagation();
        }
      },
      true,
    );
  return {
    ...camera,
    update() {
      for (const [name, wheel] of Object.entries(dials)) {
        const arr = settings[name];
        wheel.rotation.y = 2.24 - (4.48 * arr.indexOf(state[name])) / (arr.length - 1);
      }
      light.color.set(state.trigger ? 0x38e4ac : 0xff9f39);
      map.needsUpdate = true;
      camera.paint();
    },
  };
}
