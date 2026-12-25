import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { face, angle } from './ohms-scale.js';
import { ranges, names } from './ohms-state.js';

const pi = Math.PI,
  V = (...a) => new T.Vector3(...a);
const angles = [-1.12, -0.38, 0.38, 1.12];
export function ohmsView(host, onPick) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { antialias: true });
  if (!context) return null;
  const renderer = new T.WebGLRenderer({ canvas, context, antialias: true });
  renderer.setPixelRatio(Math.min(2, devicePixelRatio));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-7, 7, 6, -6, 0.1, 90);
  const env = new RoomEnvironment(),
    pmrem = new T.PMREMGenerator(renderer);
  const lighting = pmrem.fromScene(env, 0.04);
  env.dispose();
  pmrem.dispose();
  scene.environment = lighting.texture;
  scene.environmentIntensity = 0.34;
  scene.background = new T.Color('#293535');
  const controls = new OrbitControls(cam, canvas);
  controls.maxPolarAngle = 1.23;
  controls.enablePan = false;
  controls.minZoom = 0.7;
  controls.maxZoom = 3.6;
  const sun = new T.DirectionalLight(0xffefd9, 1.66);
  sun.position.set(-7, 12, -4);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, bottom: -9, top: 9, near: 0.1, far: 32 });
  sun.shadow.mapSize.set(2048, 2048);
  sun.shadow.bias = -0.00016;
  sun.shadow.normalBias = 0.013;
  sun.shadow.radius = 3;
  scene.add(sun, new T.HemisphereLight(0xf5faff, 0x7a96ac, 0.53));
  const bounce = new T.DirectionalLight(0xc6e6ff, 0.64);
  bounce.position.set(4, 4, 7);
  scene.add(bounce);
  const resources = new Set();
  function keep(a) {
    resources.add(a);
    return a;
  }
  const mat = (color, metalness = 0, roughness = 0.59, opts = {}) =>
    keep(new T.MeshStandardMaterial({ color, roughness, metalness, ...opts }));
  const black = mat(0x171b20),
    graphite = mat(0x282c2e, 0.1),
    trim = mat(0x383d40, 0.22),
    edge = mat(0x090b0c),
    amber = mat(0xf7a20e, 0, 0.58),
    ochre = mat(0xcc7006),
    chrome = mat(0xc2c9cf, 0.91, 0.28),
    brass = mat(0xe2a34d, 0.79, 0.26),
    paper = mat(0xf4f1d8),
    scarlet = mat(0xc42618, 0.04, 0.4),
    rubber = mat(0x131518, 0.02, 0.43),
    pcb = mat(0x065346, 0.19, 0.41);
  function add(p, obj, x = 0, y = 0, z = 0) {
    obj.position.set(x, y, z);
    p.add(obj);
    return obj;
  }
  function group(p, ...a) {
    return add(p, new T.Group(), ...a);
  }
  function mesh(p, geo, m, ...a) {
    const obj = add(p, new T.Mesh(keep(geo), m), ...a);
    obj.castShadow = obj.receiveShadow = true;
    return obj;
  }
  const box = (p, m, x, y, z, w, h, d, r = 0) =>
    mesh(p, r ? new RoundedBoxGeometry(w, h, d, 3, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
  const cyl = (p, m, x, y, z, r, h, n = 48) =>
    mesh(p, new T.CylinderGeometry(r, r, h, n), m, x, y, z);
  function ring(p, m, x, y, z, r, b) {
    const a = mesh(p, new T.TorusGeometry(r, b, 10, 64), m, x, y, z);
    a.rotation.x = pi / 2;
    return a;
  }
  function texture(w, h, draw) {
    const c = document.createElement('canvas');
    c.width = w;
    c.height = h;
    draw(c.getContext('2d'), w, h);
    const tex = keep(new T.CanvasTexture(c));
    tex.colorSpace = T.SRGBColorSpace;
    tex.anisotropy = 8;
    return tex;
  }
  function film(p, m, x, y, z, w, d) {
    const obj = mesh(p, new T.PlaneGeometry(w, d), m, x, y, z);
    obj.rotation.x = -pi / 2;
    obj.castShadow = false;
    return obj;
  }
  function print(p, x, y, z, w, d, label, size = 0.16, col = '#e5e6de') {
    const map = texture(640, Math.round((640 * d) / w), (c, ww, hh) => {
      c.fillStyle = col;
      c.font = 'bold ' + (size * ww) / w + 'px Arial';
      c.textAlign = 'center';
      c.textBaseline = 'middle';
      c.fillText(label, ww / 2, hh / 2, ww);
    });
    return film(
      p,
      mat(0xffffff, 0, 0.6, { map, transparent: true, depthWrite: false }),
      x,
      y,
      z,
      w,
      d,
    );
  }
  const ao = texture(128, 128, (c) => {
    const grad = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    grad.addColorStop(0, '#000b');
    grad.addColorStop(0.68, '#0007');
    grad.addColorStop(1, '#0000');
    c.fillStyle = grad;
    c.fillRect(0, 0, 128, 128);
  });
  function shadow(p, x, y, z, w, d) {
    const a = film(
      p,
      keep(new T.MeshBasicMaterial({ map: ao, transparent: true, depthWrite: false })),
      x,
      y,
      z,
      w,
      d,
    );
    a.receiveShadow = false;
  }
  function screw(p, x, y, z, r = 0.092) {
    cyl(p, edge, x, y, z, r * 1.23, 0.024);
    cyl(p, chrome, x, y + 0.024, z, r, 0.038);
    const cap = group(p, x, y + 0.045, z);
    cap.rotation.y = x * 7 + z;
    for (let i = 0; i < 2; i++)
      box(cap, black, 0, 0, 0, r * 1.42, 0.006, r * 0.28).rotation.y = (i * pi) / 2;
  }
  const grain = texture(512, 512, (c, w, h) => {
    const im = c.createImageData(w, h);
    for (let i = 0; i < im.data.length; i += 4) {
      const n = Math.random() * 37 + 212;
      im.data.set([n, n, n, 255], i);
    }
    c.putImageData(im, 0, 0);
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.repeat.set(2, 3);
  grain.colorSpace = T.NoColorSpace;
  for (const m of [amber, graphite, rubber, trim]) {
    m.bumpMap = grain;
    m.bumpScale = 0.025;
  }
  const matMap = texture(1024, 1024, (c, w, h) => {
    const im = c.createImageData(w, h);
    for (let i = 0; i < im.data.length; i += 4) {
      const v = Math.random() * 14;
      im.data.set([22 + v, 39 + v, 43 + v, 255], i);
    }
    c.putImageData(im, 0, 0);
    c.fillStyle = '#cedfd714';
    for (let i = 0; i < 1024; i += 64) {
      c.fillRect(i, 0, 1, h);
      c.fillRect(0, i, w, 1);
    }
    for (let i = 0; i < 1024; i += 256)
      for (let j = 0; j < 1024; j += 256) {
        c.fillRect(i - 6, j, 12, 1);
        c.fillRect(i, j - 6, 1, 12);
      }
  });
  matMap.wrapS = matMap.wrapT = T.RepeatWrapping;
  matMap.repeat.set(6, 6);
  film(
    scene,
    mat(0xffffff, 0.02, 0.86, { map: matMap, bumpMap: grain, bumpScale: 0.08 }),
    0,
    0,
    0,
    48,
    48,
  );
  const rule = texture(3000, 100, (c) => {
    c.fillStyle = '#adc3bd99';
    c.font = '22px monospace';
    for (let i = 0; i < 300; i++) {
      c.fillRect(i * 10, 0, 1.5, i % 10 ? (i % 5 ? 18 : 32) : 48);
      if (!(i % 10)) c.fillText(i / 10, i * 10 + 6, 70);
    }
  });
  film(scene, mat(0xffffff, 0, 1, { map: rule, transparent: true }), 0, 0.002, -4.82, 30, 1);
  // Meter housing and replaceable perimeter boot
  const meter = group(scene, -2.65, 0, -0.2);
  shadow(meter, 0, 0.01, 0, 8.4, 12);
  box(meter, ochre, 0, 0.41, 0, 5.5, 0.8, 8.44, 0.33);
  box(meter, amber, 0, 0.75, 0, 5.53, 0.86, 8.49, 0.32);
  box(meter, edge, 0, 1.04, 0, 5.16, 0.48, 8.07, 0.21);
  box(meter, graphite, 0, 1.2, 0, 5.01, 0.34, 7.93, 0.16);
  for (const x of [-1.432, 1.432]) shadow(meter, x, 1.373, 2.99, 1.15, 1.16);
  for (const sign of [-1, 1]) {
    for (let i = 0; i < 19; i++)
      box(meter, amber, sign * 2.754, 0.675, i * 0.205 - 1.84, 0.104, 0.75, 0.118, 0.048);
    for (const z of [-3.45, 3.45]) box(meter, amber, sign * 2.58, 0.66, z, 0.55, 1.2, 1.44, 0.19);
    for (const z of [2.31, 3.55]) screw(meter, sign * 2.18, 1.382, z, 0.074);
  }
  box(meter, black, 0, 1.39, -2.19, 4.91, 0.2, 3.25, 0.1);
  box(meter, trim, 0, 1.465, -2.19, 4.77, 0.11, 2.91, 0.05);
  const dial = group(meter, 0, 1.53, -2.19);
  dial.userData.pick = 'scale';
  film(
    dial,
    keep(new T.MeshBasicMaterial({ map: texture(1600, 896, (c) => face(c)) })),
    0,
    0,
    0,
    4.6,
    2.576,
  );
  const needle = group(dial, 0, 0.028, 1.058);
  box(needle, edge, 0, 0, -0.99, 0.021, 0.013, 1.98);
  box(needle, scarlet, 0, 0, -1.79, 0.028, 0.017, 0.32);
  cyl(needle, black, 0, 0.02, 0, 0.23, 0.04);
  cyl(needle, trim, 0, 0.05, 0, 0.16, 0.04);
  screw(needle, 0, 0.074, 0, 0.079);
  const glare = texture(1024, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h * 0.6);
    for (const [x, a] of [
      [0, 0.64],
      [0.12, 0.4],
      [0.121, 0.13],
      [0.21, 0.08],
      [0.22, 0.43],
      [0.23, 0.14],
      [0.73, 0.12],
      [0.74, 0.38],
      [0.85, 0.11],
      [1, 0.34],
    ])
      g.addColorStop(x, 'rgba(255,255,255,' + a + ')');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const glass = film(
    dial,
    mat(0xedfaff, 0.18, 0.22, { map: glare, transparent: true, opacity: 0.26, depthWrite: false }),
    0,
    0.15,
    0,
    4.61,
    2.61,
  );
  glass.receiveShadow = false;
  print(
    meter,
    0,
    1.38,
    -0.36,
    4.5,
    0.31,
    'SISU    /    ANALOGUE   OHMMETER      •      MR-20',
    0.153,
  );
  // Range selector and knurled zero adjuster
  const selector = group(meter, -0.55, 1.392, 1.26);
  selector.userData.pick = 'range';
  shadow(selector, 0, 0.003, 0, 2.82, 2.82);
  cyl(selector, edge, 0, 0.035, 0, 1.11, 0.07, 72);
  ring(selector, trim, 0, 0.08, 0, 1.04, 0.035);
  function knob(p, r) {
    const k = group(p);
    cyl(k, black, 0, 0.2 * r, 0, r, 0.4 * r, 72);
    cyl(k, trim, 0, 0.4 * r, 0, r * 0.932, 0.06 * r, 72);
    for (let i = 0; i < 40; i++) {
      const a = (i * pi) / 20;
      box(
        k,
        graphite,
        Math.sin(a) * r,
        0.21 * r,
        Math.cos(a) * r,
        0.069 * r,
        0.32 * r,
        0.045 * r,
      ).rotation.y = a;
    }
    return k;
  }
  const rotary = knob(selector, 0.9);
  box(rotary, black, 0, 0.456, 0, 0.53, 0.39, 1.86, 0.115);
  box(rotary, amber, 0, 0.654, -0.54, 0.089, 0.018, 0.583, 0.008);
  for (let i = 0; i < 4; i++) {
    const a = angles[i];
    const label = print(
      selector,
      1.415 * Math.sin(a),
      0.024,
      -1.366 * Math.cos(a),
      0.56,
      0.23,
      '×' + (i === 3 ? '1k' : ranges[i]),
      0.166,
      '#ffc452',
    );
    label.userData.pick = 'r' + i;
    box(
      selector,
      paper,
      1.16 * Math.sin(a),
      0.01,
      -1.16 * Math.cos(a),
      0.024,
      0.02,
      0.108,
    ).rotation.y = -a;
  }
  const adjust = group(meter, 1.57, 1.43, 1.23);
  adjust.userData.pick = 'trim';
  cyl(adjust, edge, 0, 0, 0, 0.51, 0.107);
  ring(adjust, chrome, 0, 0.05, 0, 0.45, 0.025);
  const trimKnob = knob(adjust, 0.369);
  box(trimKnob, paper, 0, 0.17, -0.217, 0.05, 0.018, 0.211);
  print(adjust, 0, 0.01, -0.717, 1.2, 0.23, '0 Ω ADJ', 0.16);
  print(adjust, 0, 0.01, 0.7, 1.17, 0.23, '−    •    +', 0.2);
  print(meter, 0, 1.379, 3.28, 1.45, 0.24, 'Ω   ONLY', 0.154, '#ffc452');
  print(meter, 0, 1.379, 3.54, 1.73, 0.19, 'INTERNAL CELL', 0.127);
  const jig = group(scene, 3.08, 0, -1.3);
  shadow(jig, 0, 0.01, 0, 6.84, 7.4);
  box(jig, black, 0, 0.122, 0, 4.45, 0.234, 5.22, 0.095);
  box(jig, pcb, 0, 0.28, 0, 4.34, 0.1, 5.11, 0.05);
  const silk = texture(1032, 1224, (c, w, h) => {
    c.scale(w / 4.3, h / 5.1);
    c.translate(2.15, 2.55);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.strokeStyle = '#d1e6dc';
    c.lineWidth = 0.012;
    function text(str, x, z, size = 0.13) {
      c.fillStyle = '#e7ece4';
      c.font = 'bold ' + size + 'px monospace';
      c.fillText(str, x, z);
    }
    text('SISU   •   R / 03', 0, -2.18, 0.195);
    text('ISOLATED     /     PASSIVE', 0, 2.21);
    c.strokeRect(-2.08, -2.48, 4.16, 4.96);
    for (const z of [-0.69, 0.69]) {
      c.fillStyle = '#afc4a969';
      c.fillRect(-1.77, z, 3.54, 0.008);
    }
    for (let i = 0; i < 3; i++) {
      const z = (i - 1) * 1.37;
      c.strokeStyle = '#bde9d899';
      c.strokeRect(-0.881, z - 0.252, 1.762, 0.504);
      text('R' + (i + 1) + '   /   ' + names[i], 0, z - 0.428, 0.177);
      for (const k of [-1, 1]) {
        c.fillStyle = '#517868';
        c.fillRect(k * 0.88, z - 0.075, k * 0.62, 0.15);
        c.beginPath();
        c.arc(k * 1.435, z, 0.305, 0, pi * 2);
        c.stroke();
        for (const side of [-1, 1]) {
          c.fillStyle = '#285e4d';
          c.beginPath();
          c.moveTo(k * 1.38, z);
          c.lineTo(k * 1.38, z + side * 0.38);
          c.lineTo(k * 1.28, z + side * 0.49);
          c.lineTo(k * 0.76, z + side * 0.49);
          c.strokeStyle = '#396955';
          c.lineWidth = 0.058;
          c.stroke();
          c.strokeStyle = '#d7aa57';
          c.lineWidth = 0.018;
          c.beginPath();
          c.arc(k * 0.76, z + side * 0.49, 0.042, 0, pi * 2);
          c.fillStyle = '#142423';
          c.fill();
          c.stroke();
        }
        c.strokeStyle = '#bde9d899';
        c.lineWidth = 0.012;
        c.fillStyle = '#a3bfb160';
        for (let j = -3; j < 4; j++) c.fillRect(k * 1.906 - 0.047, z + 0.12 * j, 0.094, 0.04);
      }
    }
  });
  film(jig, mat(0xffffff, 0.05, 0.48, { map: silk, transparent: true }), 0, 0.334, 0, 4.3, 5.1);
  for (const x of [-1.89, 1.89])
    for (const z of [-2.237, 2.237]) {
      cyl(jig, brass, x, 0.35, z, 0.165, 0.044);
      screw(jig, x, 0.384, z, 0.116);
    }
  const sample = mat(0xcaa77a, 0.04, 0.42),
    violet = mat(0x793476),
    yellow = mat(0xf7be05);
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 1.37;
    const R = group(jig, 0, 0.564, z);
    R.userData.pick = 's' + i;
    shadow(R, 0, -0.222, 0, 2.917, 0.763);
    const shaft = (m, x, r, len) => {
      const obj = cyl(R, m, x, 0, 0, r, len);
      obj.rotation.z = pi / 2;
      return obj;
    };
    shaft(chrome, 0, 0.035, 2.87);
    shaft(sample, 0, 0.171, 1.31);
    for (const k of [-1, 1]) {
      shaft(sample, k * 0.568, 0.193, 0.218);
      mesh(R, new T.SphereGeometry(0.194, 36, 20), sample, k * 0.659, 0, 0).scale.x = 0.65;
      const contact = group(R, k * 1.435, -0.227, 0);
      contact.userData.pick = 'p' + (2 * i + (k === 1 ? 1 : 0));
      cyl(contact, brass, 0, 0.028, 0, 0.249, 0.04);
      cyl(contact, chrome, 0, 0.133, 0, 0.173, 0.202);
      ring(contact, brass, 0, 0.24, 0, 0.123, 0.042);
      cyl(contact, brass, 0, 0.253, 0, 0.099, 0.055);
    }
    [yellow, violet, [mat(0x774128), scarlet, mat(0xfa6317)][i], brass].forEach((m, j) =>
      shaft(m, [-0.577, -0.24, 0.075, 0.554][j], j === 0 || j === 3 ? 0.196 : 0.174, 0.108),
    );
  }
  // Leads run from the front sockets, through strain reliefs, to the movable tips.
  const probes = [-1, 1].map((sign, i) => {
    const m = i ? scarlet : rubber,
      x = -2.65 + sign * 1.432;
    const jack = group(meter, sign * 1.432, 1.38, 2.966);
    print(jack, 0, 0.012, -0.528, 0.88, 0.2, i ? 'Ω +' : 'COM', 0.17);
    cyl(jack, edge, 0, 0.03, 0, 0.393, 0.058);
    cyl(jack, m, 0, 0.109, 0, 0.333, 0.115);
    ring(jack, chrome, 0, 0.163, 0, 0.222, 0.028);
    cyl(jack, m, 0, 0.336, 0, 0.194, 0.4);
    const plug = cyl(jack, m, 0, 0.421, 0.243, 0.164, 0.71);
    plug.rotation.x = pi / 2;
    for (let j = 0; j < 5; j++)
      ring(jack, m, 0, 0.421, 0.59 + j * 0.075, 0.117 - j * 0.009, 0.029).rotation.x = 0;
    const p = group(scene);
    p.userData.pick = 'probe' + i;
    const tip = mesh(p, new T.ConeGeometry(0.046, 0.32, 28), chrome, 0, 0.16, 0);
    tip.rotation.x = pi;
    cyl(p, chrome, 0, 0.55, 0, 0.045, 0.58);
    cyl(p, m, 0, 1.71, 0, 0.144, 1.98);
    cyl(p, m, 0, 1.03, 0, 0.247, 0.111);
    for (let j = 0; j < 12; j++) cyl(p, m, 0, 1.2 + j * 0.092, 0, 0.16, 0.046);
    cyl(p, m, 0, 2.67, 0, 0.118, 0.4);
    for (let j = 0; j < 6; j++) cyl(p, m, 0, 2.87 + j * 0.079, 0, 0.123 - j * 0.008, 0.045);
    const start = V(x, 1.803, 3.58),
      dir = V(sign * 0.192, 0.244, 1).normalize();
    p.quaternion.setFromUnitVectors(V(0, 1, 0), dir);
    const cable = mesh(scene, new T.BufferGeometry(), m);
    const current = V(),
      target = V(),
      origin = V();
    function wire() {
      const tail = p.position.clone().addScaledVector(dir, 3.28);
      const path = new T.CatmullRomCurve3([
        start,
        V(x, 1.65, 4.08),
        V(x + 0.1, 0.47, 4.93 + i * 0.73),
        V(x + 1, 0.113, 5.24 + i * 0.77),
        V(tail.x - 0.79, 0.106, Math.max(5.11, tail.z + 1.49) + i * 0.74),
        V(tail.x + 0.29, 0.291, Math.max(4.32, tail.z + 1) + i * 0.85),
        tail.clone().addScaledVector(dir, 0.45),
        tail,
      ]);
      cable.geometry.dispose();
      resources.delete(cable.geometry);
      cable.geometry = keep(new T.TubeGeometry(path, 80, 0.071, 10));
    }
    return {
      drag(z) {
        current.set(3.08 + sign * 1.435, 0.89, z);
        p.position.copy(current);
        wire();
      },
      move(row, initial) {
        origin.copy(current);
        target.set(
          3.08 + sign * (row === -1 ? 0 : 1.435),
          row === null ? 0.36 : row === -1 ? 1.19 : 0.625,
          row === null ? 1.68 : row === -1 ? 1.19 : -1.3 + (row - 1) * 1.37,
        );
        if (initial) origin.copy(target);
      },
      step(t) {
        if (drag?.index === i && drag.moving) return;
        if (!current.equals(target) || !cable.geometry.attributes.position) {
          current.lerpVectors(origin, target, t);
          p.position.copy(current);
          p.position.y += 0.76 * Math.sin(t * pi) * Math.min(1, origin.distanceTo(target));
          wire();
        }
      },
    };
  });

  const hit = new T.Raycaster();
  function aim(x, y) {
    const b = canvas.getBoundingClientRect();
    hit.setFromCamera(
      { x: ((x - b.left) * 2) / b.width - 1, y: 1 - (2 * (y - b.top)) / b.height },
      cam,
    );
  }
  function pick(x, y) {
    aim(x, y);
    for (const item of hit.intersectObjects(scene.children, true)) {
      for (let a = item.object; a; a = a.parent) if (a.userData.pick) return a.userData.pick;
    }
  }
  let down, drag, draggable;
  const targetRing = ring(
    scene,
    keep(new T.MeshBasicMaterial({ color: 0x80ffe0 })),
    0,
    0.64,
    0,
    0.307,
    0.037,
  );
  targetRing.visible = false;
  const plane = new T.Plane(V(0, 1, 0), -0.625);
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!e.isPrimary || e.button !== 0) {
        down = null;
        return;
      }
      down = [e.clientX, e.clientY];
      const id = pick(...down);
      if (draggable && id?.startsWith('probe')) {
        controls.enabled = false;
        canvas.setPointerCapture(e.pointerId);
        drag = { id: e.pointerId, index: Number(id.at(-1)) };
      }
    },
    true,
  );
  canvas.onpointermove = (e) => {
    if (!drag || e.pointerId !== drag.id || !down) return;
    if (!drag.moving) {
      if (Math.hypot(e.clientX - down[0], e.clientY - down[1]) < 5) return;
      drag.moving = true;
      onPick('detach' + drag.index);
    }
    aim(e.clientX, e.clientY);
    const pt = hit.ray.intersectPlane(plane, V());
    if (!pt) return;
    const row = Math.round((pt.z + 1.3) / 1.37) + 1;
    const x = 3.08 + (drag.index ? 1 : -1) * 1.435;
    drag.pad = row >= 0 && row <= 2 && Math.abs(pt.x - x) < 1.05 ? 2 * row + drag.index : null;
    targetRing.visible = drag.pad !== null;
    targetRing.position.set(x, 0.64, -1.3 + (row - 1) * 1.37);
    probes[drag.index].drag(Math.max(-3.3, Math.min(pt.z, 1.68)));
    render();
  };
  function release(e) {
    if (drag && drag.id !== e.pointerId) return;
    const moved = drag?.moving;
    const id = moved
      ? drag.pad === null || e.type === 'pointercancel'
        ? 'detach' + drag.index
        : 'p' + drag.pad
      : down && e.type === 'pointerup' && Math.hypot(e.clientX - down[0], e.clientY - down[1]) <= 6
        ? pick(e.clientX, e.clientY)
        : null;
    if (moved) last = 'drag';
    controls.enabled = true;
    down = drag = null;
    targetRing.visible = false;
    if (id) onPick(id);
  }
  canvas.onpointerup = canvas.onpointercancel = release;
  let pending = 0;
  const render = () => {
    if (!pending)
      pending = requestAnimationFrame(() => {
        pending = 0;
        renderer.render(scene, cam);
      });
  };
  controls.addEventListener('change', render);
  function view(mode) {
    if (mode === 'in' || mode === 'out')
      cam.zoom = Math.max(0.7, Math.min(3.6, cam.zoom * (mode === 'in' ? 1.23 : 0.813)));
    else {
      const scale = mode === 'scale',
        board = mode === 'board';
      controls.target.set(
        scale ? -2.65 : board ? 3.08 : 0,
        scale ? 1.55 : board ? 0.5 : 0.63,
        scale ? -2.39 : board ? -1.3 : 0.06,
      );
      cam.position.copy(controls.target).add(mode === 'home' ? V(3.1, 20, 9.7) : V(0, 20, 0.03));
      cam.zoom = scale ? 2.48 : board ? 1.8 : 0.97;
    }
    cam.updateProjectionMatrix();
    controls.update();
    render();
  }
  function resize() {
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const half = Math.max(5.99, (6.88 * h) / w);
    Object.assign(cam, { left: (-half * w) / h, right: (half * w) / h, top: half, bottom: -half });
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    render();
  }
  host.prepend(canvas);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  view('home');
  let last = '',
    initial = true;
  return {
    view,
    update(s) {
      draggable = s.zero === 10 && ['probe', 'demo', 'won'].includes(s.stage);
      const key = s.tips.join(',');
      if (initial || key !== last) probes.forEach((p, i) => p.move(s.tips[i], initial));
      last = key;
      initial = false;
      rotary.rotation.y = -angles[ranges.indexOf(s.range)];
      trimKnob.rotation.y = 1.9 - 0.38 * s.zero;
    },
    paint(f, t) {
      probes.forEach((p) => p.step(t));
      needle.rotation.y = -angle(f);
      render();
    },
    dispose() {
      observer.disconnect();
      controls.dispose();
      cancelAnimationFrame(pending);
      resources.forEach((r) => r.dispose());
      lighting.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
