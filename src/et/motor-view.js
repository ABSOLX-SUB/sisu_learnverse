import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { polarity } from './motor-state.js';

const pi = Math.PI,
  v = (x, y, z) => new T.Vector3(x, y, z);
const pins = [
  [-1.48, -1.62],
  [-1.48, 1.62],
  [1.48, -1.62],
  [1.48, 1.62],
];
function texture(w, h, draw) {
  const canvas = document.createElement('canvas');
  canvas.width = w;
  canvas.height = h;
  draw(canvas.getContext('2d'), w, h);
  const tx = new T.CanvasTexture(canvas);
  tx.colorSpace = T.SRGBColorSpace;
  tx.anisotropy = 4;
  return tx;
}
function pcb(ctx, w, h) {
  ctx.fillStyle = '#086260';
  ctx.fillRect(0, 0, w, h);
  ctx.scale(w / 11.4, h / 6.2);
  ctx.translate(5.7, 3.1);
  const text = (s, x, z, size = 0.18, color = '#e0ffed') => {
    ctx.fillStyle = color;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.font = 'bold ' + size * 100 + 'px Arial';
    ctx.save();
    ctx.scale(0.01, 0.01);
    ctx.fillText(s, x * 100, z * 100);
    ctx.restore();
  };
  const via = (x, z) => {
    for (const [r, col] of [
      [0.049, '#bac996'],
      [0.027, '#124341'],
    ]) {
      ctx.fillStyle = col;
      ctx.beginPath();
      ctx.arc(x, z, r, 0, pi * 2);
      ctx.fill();
    }
  };
  for (const side of [-1, 1]) {
    ctx.save();
    ctx.scale(1, side);
    for (let i = 0; i < 6; i++) {
      const off = i * 0.085;
      ctx.strokeStyle = i % 2 ? '#126e66' : '#16736d';
      ctx.lineWidth = 0.046;
      ctx.beginPath();
      ctx.moveTo(-4 + off, 0.18);
      ctx.lineTo(-4 + off, 1.28);
      ctx.lineTo(-2.83 + off, 2.45 - off);
      ctx.lineTo(-1.64 + off, 2.45 - off);
      ctx.lineTo(-0.8 + off, 1.61 - off);
      ctx.lineTo(-0.8 + off, 0.66);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(0.27 + off, 0.8);
      ctx.lineTo(0.27 + off, 1.27);
      ctx.lineTo(1.44 + off, 2.44 - off);
      ctx.lineTo(3.94 - off, 2.44 - off);
      ctx.lineTo(4.57 - off, 1.81 - off);
      ctx.lineTo(4.57 - off, 0.35);
      ctx.stroke();
      via(0.27 + off, 0.8);
      via(-0.8 + off, 0.66);
    }
    ctx.strokeStyle = '#379486';
    ctx.lineWidth = 0.13;
    ctx.beginPath();
    ctx.moveTo(-3, 1.62);
    ctx.lineTo(-1.48, 1.62);
    ctx.moveTo(1.48, 1.62);
    ctx.lineTo(2.25, 1.62);
    ctx.lineTo(3.74, 0.13);
    ctx.stroke();
    for (let i = 0; i < 13; i++) via(2 + i * 0.22, 2.85);
    ctx.restore();
  }
  ctx.strokeStyle = '#d3f4de';
  ctx.lineWidth = 0.017;
  ctx.beginPath();
  ctx.roundRect(-5.55, -2.95, 11.1, 5.9, 0.17);
  ctx.stroke();
  for (const [x, z] of pins) {
    ctx.beginPath();
    ctx.arc(x, z, 0.48, 0, pi * 2);
    ctx.stroke();
    text(
      x > 0 ? (z < 0 ? 'M1' : 'M2') : z < 0 ? '+' : '−',
      x,
      z + Math.sign(z) * 0.72,
      x > 0 ? 0.31 : 0.46,
    );
  }
  text('SISU', 0, -2.49, 0.41);
  text('DC  /  03', 0, -2.09, 0.16);
  text('MOTOR LAB', 0, 2.34, 0.24);
  text('REV   1.0', 0, 2.66, 0.13);
  text('B1    /    2 × 1.5 V', -3.73, 2.62, 0.18);
  text('S1', -0.84, 0.52, 0.16);
  text('POWER', 0, 1.31, 0.16);
  text('M   /   03', 3.68, 2.24, 0.2);
  text('DC MOTOR', 3.68, -2.47, 0.22);
  text('D1', 0.87, -0.92, 0.14);
  for (const x of [-2.55, 2.55]) for (let j = 0; j < 9; j++) via(x, -0.78 + j * 0.195);
  ctx.lineWidth = 0.029;
  ctx.beginPath();
  ctx.arc(3.68, 0, 1.84, 0, 2 * pi);
  ctx.stroke();
  for (let i = 0; i < 48; i++) {
    ctx.save();
    ctx.translate(3.68, 0);
    ctx.rotate((i * pi) / 24);
    ctx.fillStyle = '#bee7d6';
    ctx.fillRect(1.7, 0, i % 4 ? 0.07 : 0.14, 0.025);
    ctx.restore();
  }
}
function batteryPaint(c, w, h) {
  const grad = c.createLinearGradient(0, 0, 0, h);
  for (const [at, col] of [
    [0, '#ffca6c'],
    [0.215, '#e58936'],
    [0.216, '#fff1c4'],
    [0.23, '#fff1c4'],
    [0.231, '#19273b'],
    [0.93, '#19273b'],
    [0.931, '#a0afa9'],
    [1, '#374559'],
  ])
    grad.addColorStop(at, col);
  c.fillStyle = grad;
  c.fillRect(0, 0, w, h);
  for (let i = 0; i < 2; i++) {
    c.save();
    c.translate((i * w) / 2 + w / 4, 0);
    c.fillStyle = '#fff';
    c.textAlign = 'center';
    c.font = 'bold 95px Arial';
    c.fillText('+', 0, 132);
    c.fillText('−', 0, 927);
    c.translate(0, 552);
    c.rotate(-pi / 2);
    c.font = '900 93px Arial';
    c.fillText('SISU', 0, 5);
    c.font = '600 38px Arial';
    c.fillText('AA    •    1.5 V', 0, 65);
    c.restore();
  }
}
function matPaint(c, w, h) {
  c.fillStyle = '#657886';
  c.fillRect(0, 0, w, h);
  for (let i = 0; i <= 32; i++) {
    c.strokeStyle = i % 4 ? '#8395a0' : '#a3afb4';
    c.lineWidth = i % 4 ? 1.3 : 2;
    c.beginPath();
    c.moveTo(0, i * 32);
    c.lineTo(w, i * 32);
    c.moveTo(i * 32, 0);
    c.lineTo(i * 32, h);
    c.stroke();
    if (i % 4 === 0)
      for (let j = 0; j < 32; j += 4) {
        c.fillStyle = '#c3cdd1';
        c.fillRect(i * 32 - 9, j * 32 - 1, 18, 2);
        c.fillRect(i * 32 - 1, j * 32 - 9, 2, 18);
      }
  }
}
export function motorView(host, onPart) {
  const canvas = document.createElement('canvas');
  const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
  if (!gl) return null;
  const renderer = new T.WebGLRenderer({ canvas, context: gl, antialias: true });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = T.PCFShadowMap;
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(27, 1, 0.1, 150);
  scene.background = new T.Color('#c7d3db');
  const controls = new OrbitControls(camera, canvas);
  controls.enablePan = false;
  controls.minPolarAngle = 0.001;
  controls.maxPolarAngle = 1.23;
  controls.target.set(0, 0.74, 0);
  controls.rotateSpeed = 0.68;
  const env = texture(512, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    ['#f2f4ff', '#dae5f0', '#596578', '#bcc5d0', '#333a43'].forEach((s, i) =>
      g.addColorStop(i / 4, s),
    );
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = '#fff';
    c.fillRect(12, 30, 145, 90);
    c.fillRect(270, 54, 40, 100);
    c.fillRect(375, 20, 70, 106);
    c.fillStyle = '#172132';
    c.fillRect(159, 90, 60, 100);
  });
  env.mapping = T.EquirectangularReflectionMapping;
  scene.environment = env;
  scene.environmentIntensity = 0.72;
  scene.add(new T.HemisphereLight(0xfff8ee, 0xc3defe, 1.12));
  const sun = new T.DirectionalLight(0xfff4dc, 2.25);
  sun.position.set(-6, 12, -5);
  sun.castShadow = true;
  Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 9, bottom: -9, near: 0.2, far: 32 });
  sun.shadow.mapSize.set(1536, 1536);
  sun.shadow.bias = -0.00024;
  sun.shadow.normalBias = 0.016;
  sun.shadow.radius = 3;
  scene.add(sun);
  const fill = new T.DirectionalLight(0xdbeeff, 1.15);
  fill.position.set(5, 6, 7);
  scene.add(fill);
  const material = (color, metalness = 0, roughness = 0.42, opts = {}) =>
    new T.MeshStandardMaterial({ color, metalness, roughness, ...opts });
  const steel = material(0xd2dbe2, 0.83, 0.27),
    chrome = material(0xfcfcff, 0.94, 0.15),
    brass = material(0xf9b952, 0.74, 0.26),
    ink = material(0x152030, 0.05),
    rubber = material(0x10161e, 0.03, 0.65),
    white = material(0xf1f3e9),
    red = material(0xe32829),
    orange = material(0xff7722, 0.08, 0.28),
    teal = material(0x087875, 0.18);
  const group = (parent = scene, x = 0, y = 0, z = 0) => {
    const a = new T.Group();
    a.position.set(x, y, z);
    parent.add(a);
    return a;
  };
  const mesh = (parent, geo, mat, x, y, z) => {
    const a = new T.Mesh(geo, mat);
    a.position.set(x, y, z);
    a.castShadow = a.receiveShadow = true;
    parent.add(a);
    return a;
  };
  const box = (p, m, x, y, z, w, h, d, r = 0) =>
    mesh(p, r ? new RoundedBoxGeometry(w, h, d, 2, r) : new T.BoxGeometry(w, h, d), m, x, y, z);
  const cyl = (p, m, x, y, z, r, h, n = 48) =>
    mesh(p, new T.CylinderGeometry(r, r, h, n), m, x, y, z);
  const ring = (p, m, x, y, z, r, t) => {
    const a = mesh(p, new T.TorusGeometry(r, t, 8, 64), m, x, y, z);
    a.rotation.x = pi / 2;
    return a;
  };
  const plane = (p, m, x, y, z, w, h) => {
    const a = mesh(p, new T.PlaneGeometry(w, h), m, x, y, z);
    a.rotation.x = -pi / 2;
    a.castShadow = false;
    return a;
  };
  const screw = (p, x, y, z) => {
    cyl(p, brass, x, y, z, 0.175, 0.047);
    cyl(p, steel, x, y + 0.044, z, 0.14, 0.067);
    for (const a of [0.42, 1.991]) box(p, ink, x, y + 0.08, z, 0.18, 0.008, 0.035).rotation.y = a;
  };
  const shadowMap = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    g.addColorStop(0, '#000c');
    g.addColorStop(0.68, '#0006');
    g.addColorStop(1, '#0000');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const shade = new T.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false });
  const grid = texture(1024, 1024, matPaint);
  grid.wrapS = grid.wrapT = T.RepeatWrapping;
  grid.repeat.set(8, 8);
  plane(scene, material(0xffffff, 0, 0.94, { map: grid }), 0, -0.4, 0, 128, 128);
  const board = group();
  box(board, material(0x075352, 0.1), 0, -0.11, 0, 11.5, 0.22, 6.3, 0.09);
  plane(
    board,
    material(0xffffff, 0.08, 0.46, { map: texture(2280, 1240, pcb) }),
    0,
    0.002,
    0,
    11.4,
    6.2,
  );
  for (const x of [-5.32, 5.32])
    for (const z of [-2.72, 2.72]) {
      screw(board, x, 0.03, z);
      cyl(board, rubber, x, -0.3, z, 0.22, 0.2);
      plane(board, shade, x, -0.397, z, 1.3, 1.3);
    }
  plane(board, shade, 0, -0.398, 0, 15, 8.6);
  const pack = group(board, -3.78, 0, 0);
  pack.userData.part = 'battery';
  plane(pack, shade, 0, 0.007, 0, 4.3, 6);
  box(pack, rubber, 0, 0.13, 0, 2.47, 0.24, 4.68, 0.085);
  for (const x of [-1.16, 0, 1.16]) box(pack, ink, x, 0.41, 0, 0.12, 0.65, 4.68, 0.045);
  for (const z of [-2.24, 2.24]) box(pack, ink, 0, 0.58, z, 2.48, 1.1, 0.17, 0.065);
  const wrap = material(0xffffff, 0.22, 0.31, { map: texture(768, 1024, batteryPaint) });
  for (const sign of [-1, 1]) {
    const cell = group(pack, sign * 0.578, 0.75, 0);
    cell.rotation.x = (-sign * pi) / 2;
    cyl(cell, wrap, 0, 0, 0, 0.507, 3.68, 64).rotation.y = pi / 2;
    for (const k of [-1, 1]) {
      cyl(cell, steel, 0, k * 1.85, 0, 0.48, 0.05);
      ring(cell, chrome, 0, k * 1.87, 0, 0.445, 0.024);
    }
    cyl(cell, chrome, 0, 1.952, 0, 0.174, 0.18);
    box(cell, steel, 0, 2.09, 0, 0.56, 0.113, 0.57, 0.04);
    const spring = Array.from({ length: 71 }, (_, i) =>
      v(0.26 * Math.cos(i * 0.27), -1.88 - i * 0.004, 0.26 * Math.sin(i * 0.27)),
    );
    mesh(cell, new T.TubeGeometry(new T.CatmullRomCurve3(spring), 70, 0.027, 6), chrome, 0, 0, 0);
  }

  const motor = group(board, 3.68, 0, 0);
  motor.userData.part = 'motor';
  plane(motor, shade, 0, 0.006, 0, 3.8, 3.8);
  box(motor, ink, 0, 0.116, 0, 2.36, 0.21, 2.36, 0.1);
  for (const x of [-0.94, 0.94]) for (const z of [-0.94, 0.94]) screw(motor, x, 0.23, z);
  cyl(motor, rubber, 0, 0.31, 0, 1.08, 0.24);
  cyl(motor, steel, 0, 0.99, 0, 0.99, 1.29, 72);
  for (const y of [0.43, 1.57]) ring(motor, chrome, 0, y, 0, 0.969, 0.047);
  cyl(motor, brass, 0, 1.64, 0, 0.43, 0.14);
  cyl(motor, ink, 0, 1.73, 0, 0.29, 0.045);
  cyl(motor, chrome, 0, 1.89, 0, 0.14, 0.48);
  const copper = material(0xc4753c, 0.72, 0.4);
  for (let i = 0; i < 10; i++) {
    const a = group(motor);
    a.rotation.y = (i * pi) / 5;
    box(a, ink, 0, 1.638, 0.706, 0.26, 0.028, 0.223, 0.012);
    for (const x of [-0.08, 0, 0.08]) box(a, copper, x, 1.654, 0.71, 0.03, 0.01, 0.144);
    box(a, rubber, 0, 0.77, 0.982, 0.21, 0.34, 0.024, 0.01);
    for (const x of [-0.055, 0.04]) box(a, copper, x, 0.77, 0.998, 0.04, 0.27, 0.01);
  }
  const rotor = group(motor, 0, 2.04, 0);
  const blade = new T.Shape();
  blade.moveTo(0.2, -0.14);
  blade.bezierCurveTo(0.8, -0.39, 1.59, -0.18, 1.66, 0.31);
  blade.bezierCurveTo(1.73, 0.74, 1.45, 0.84, 1.2, 0.67);
  blade.bezierCurveTo(0.92, 0.43, 0.58, 0.21, 0.2, 0.16);
  blade.closePath();
  const bladeGeometry = new T.ExtrudeGeometry(blade, {
    depth: 0.065,
    bevelThickness: 0.032,
    bevelSize: 0.035,
    bevelSegments: 3,
    curveSegments: 18,
  });
  bladeGeometry.rotateX(-pi / 2);
  for (let i = 0; i < 3; i++) {
    const bladeHolder = group(rotor);
    bladeHolder.rotation.y = (i * 2 * pi) / 3;
    bladeHolder.rotation.order = 'YXZ';
    bladeHolder.rotation.x = 0.23;
    mesh(bladeHolder, bladeGeometry, orange, 0, 0, 0);
    if (!i)
      box(bladeHolder, white, 1.335, 0.103, -0.201, 0.099, 0.018, 0.702, 0.009).rotation.y = 0.22;
  }
  cyl(rotor, orange, 0, 0.08, 0, 0.452, 0.31);
  ring(rotor, orange, 0, 0.227, 0, 0.407, 0.044);
  cyl(rotor, rubber, 0, 0.244, 0, 0.254, 0.044);
  cyl(rotor, brass, 0, 0.305, 0, 0.181, 0.091, 6);
  cyl(rotor, chrome, 0, 0.365, 0, 0.083, 0.047);
  const power = group(board, 0, 0, 0.53);
  power.userData.part = 'power';
  box(power, rubber, 0, 0.19, 0, 1.15, 0.35, 0.98, 0.08);
  box(power, steel, 0, 0.39, 0, 1.11, 0.101, 0.943, 0.055);
  const lamp = material(0x35e3ae, 0.1, 0.25);
  const cap = cyl(power, lamp, 0, 0.51, 0, 0.35, 0.21);
  ring(power, chrome, 0, 0.463, 0, 0.375, 0.023);
  const symbol = texture(128, 128, (c) => {
    c.strokeStyle = '#102831';
    c.lineWidth = 11;
    c.lineCap = 'round';
    c.beginPath();
    c.arc(64, 65, 39, -1, 4.14);
    c.moveTo(64, 14);
    c.lineTo(64, 55);
    c.stroke();
  });
  plane(
    power,
    new T.MeshBasicMaterial({ map: symbol, transparent: true }),
    0,
    0.621,
    0,
    0.46,
    0.46,
  );
  const display = group(board, 0, 0, -0.89);
  display.userData.part = 'display';
  box(display, ink, 0, 0.159, 0, 1.33, 0.31, 0.7, 0.05);
  const screen = texture(384, 164, () => {});
  plane(display, new T.MeshBasicMaterial({ map: screen }), 0, 0.318, 0, 1.2, 0.56);
  function showVolts(volts) {
    const c = screen.image.getContext('2d');
    c.fillStyle = '#09191d';
    c.fillRect(0, 0, 384, 164);
    c.textAlign = 'center';
    c.font = 'bold 96px monospace';
    c.fillStyle = '#6bffce';
    c.fillText((volts > 0 ? '+' : '') + volts + '.0V', 192, 115);
    screen.needsUpdate = true;
  }
  cyl(board, lamp, 0.86, 0.17, -0.61, 0.083, 0.29);
  ring(board, steel, 0.86, 0.055, -0.61, 0.1, 0.026);
  const leds = new T.PointLight(0x1cffaa, 0, 1.44);
  leds.position.set(0.86, 0.39, -0.61);
  board.add(leds);
  for (const x of [-1.91, 1.91]) {
    box(board, rubber, x, 0.145, 0, 0.63, 0.254, 1.15, 0.048);
    cyl(board, steel, x - 0.15, 0.279, -0.406, 0.041, 0.014);
    for (let k = 0; k < 6; k++)
      for (const s of [-1, 1]) {
        box(board, steel, x + s * 0.354, 0.088, k * 0.185 - 0.46, 0.111, 0.164, 0.079, 0.018);
        box(board, brass, x + s * 0.421, 0.022, k * 0.185 - 0.46, 0.109, 0.042, 0.102);
      }
  }
  for (const x of [-0.99, 0.99])
    for (let i = 0; i < 3; i++) {
      box(board, steel, x, 0.07, i * 0.265 + 0.01, 0.3, 0.115, 0.133, 0.021);
      box(
        board,
        i === 2 ? ink : material(0xc3a378),
        x,
        0.075,
        i * 0.265 + 0.01,
        0.2,
        0.122,
        0.14,
        0.016,
      );
    }
  pins.forEach(([x, z], i) => {
    const a = group(board, x, 0, z);
    a.userData.part = i;
    const m = i === 0 ? red : i === 1 ? rubber : material(0xeeb33c, 0.16);
    cyl(a, steel, 0, 0.08, 0, 0.375, 0.134, 6);
    cyl(a, m, 0, 0.254, 0, 0.315, 0.28);
    ring(a, m, 0, 0.404, 0, 0.274, 0.056);
    cyl(a, brass, 0, 0.433, 0, 0.196, 0.05);
    ring(a, chrome, 0, 0.457, 0, 0.164, 0.024);
    cyl(a, ink, 0, 0.462, 0, 0.128, 0.02);
  });
  const leads = [];
  const dotMat = new T.MeshBasicMaterial({ color: 0xfff1a0 });
  for (const source of [0, 1])
    for (const end of [2, 3]) {
      const m = source ? ink : red;
      const cable = group(board);
      const [x1, z1] = pins[source],
        [x2, z2] = pins[end];
      const lift = z1 === z2 ? 1.48 : source ? 1.64 : 2.47;
      const route = new T.CubicBezierCurve3(
        v(x1, 0.85, z1),
        v(x1 + 0.15, lift + 0.27, z1 * 1.1),
        v(x2 - 0.15, lift + 0.27, z2 * 1.1),
        v(x2, 0.85, z2),
      );
      const wire = mesh(cable, new T.TubeGeometry(route, 60, 0.074, 12), m, 0, 0, 0);
      wire.userData.part = source;
      for (const i of [source, end]) {
        const plug = group(cable, pins[i][0], 0, pins[i][1]);
        plug.userData.part = i;
        cyl(plug, m, 0, 0.644, 0, 0.184, 0.42);
        cyl(plug, m, 0, 0.88, 0, 0.113, 0.18);
        for (let k = 0; k < 4; k++) ring(plug, m, 0, 0.583 + k * 0.06, 0, 0.182, 0.012);
        ring(plug, white, 0, 0.777, 0, 0.185, 0.016);
      }
      const dots = Array.from({ length: 5 }, () =>
        mesh(cable, new T.SphereGeometry(0.092, 10, 8), dotMat, 0, 0, 0),
      );
      leads.push({ source, end, cable, route, dots });
    }
  // Loose bench parts at the edges of the cutting mat.
  for (const [x, z, ang] of [
    [-4.86, -4.14, 0.15],
    [-4.57, -4.8, 0.26],
    [4, 4.65, -0.16],
  ]) {
    const r = group(scene, x, -0.23, z);
    r.rotation.z = pi / 2;
    r.rotation.order = 'YZX';
    r.rotation.y = ang;
    cyl(r, chrome, 0, 0, 0, 0.027, 3.75, 12);
    cyl(r, material(0xeac796), 0, 0, 0, 0.148, 1);
    for (const [i, m] of [red, red, ink, brass].entries())
      cyl(r, m, 0, i * 0.208 - 0.331, 0, 0.153, 0.082);
  }
  const tool = group(scene, 4.25, 0.06, -5.2);
  tool.rotation.y = -1.32;
  tool.rotation.order = 'YXZ';
  tool.rotation.x = pi / 2;
  cyl(tool, chrome, 0, 2.2, 0, 0.102, 4.1);
  cyl(tool, ink, 0, -1.2, 0, 0.4, 3.6);
  cyl(tool, teal, 0, 0.51, 0, 0.45, 0.39);
  for (let j = 0; j < 12; j++) {
    const a = group(tool);
    a.rotation.y = (j * pi) / 6;
    box(a, teal, 0, -1.34, 0.382, 0.119, 2.8, 0.063, 0.03);
  }
  const hit = new T.Raycaster();
  function pick(x, y) {
    const bounds = canvas.getBoundingClientRect();
    hit.setFromCamera(
      {
        x: (2 * (x - bounds.left)) / bounds.width - 1,
        y: 1 - (2 * (y - bounds.top)) / bounds.height,
      },
      camera,
    );
    for (const entry of hit.intersectObject(board, true)) {
      let part;
      for (let a = entry.object; a; a = a.parent) {
        if (!a.visible) {
          part = undefined;
          break;
        }
        part ??= a.userData.part;
      }
      if (part !== undefined) return part;
    }
  }
  let down = null;
  canvas.addEventListener('pointerdown', (e) => {
    down = e.isPrimary ? [e.clientX, e.clientY] : null;
  });
  canvas.addEventListener('pointerup', (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    const id = pick(e.clientX, e.clientY);
    if (id !== undefined) onPart(id);
    down = null;
  });
  host.prepend(canvas);
  const labels = Array.from(host.querySelectorAll('[data-pin]'));
  let turn = 0,
    speed = 0,
    dir = 0,
    phase = 0,
    dirty = true,
    last = 0,
    frame,
    dist,
    wireKey = '';
  function paint() {
    dirty = false;
    if (host.classList.contains('mtFlat')) return;
    renderer.render(scene, camera);
    labels.forEach((label, i) => {
      const [x, z] = pins[i];
      const pt = v(x, wireKey.includes(String(i)) ? 0.93 : 0.49, z).project(camera);
      label.style.left = 50 * (pt.x + 1) + '%';
      label.style.top = 50 * (1 - pt.y) + '%';
    });
  }
  function invalidate() {
    dirty = true;
    if (!frame) frame = requestAnimationFrame(step);
  }
  function step(ms) {
    frame = 0;
    const dt = Math.min(0.08, (ms - last) / 1000);
    last = ms;
    if (dir || speed) {
      speed = dir
        ? speed + (dir - speed) * Math.min(1, dt * 5)
        : Math.max(0, Math.abs(speed) - dt * 1.5) * Math.sign(speed);
      turn -= speed * dt * 3.8;
      rotor.rotation.y = turn;
      phase = (phase + dt * 0.4) % 1;
      for (const l of leads)
        if (l.cable.visible && dir)
          l.dots.forEach((dot, k) => {
            const f = (k / 5 + phase) % 1;
            dot.position.copy(l.route.getPointAt(l.source ? 1 - f : f));
          });
      dirty = true;
    }
    if (dirty) paint();
    if (dir || speed) invalidate();
  }
  controls.addEventListener('change', invalidate);
  function view(mode) {
    if (mode === 'in' || mode === 'out') {
      const a = camera.position.clone().sub(controls.target);
      camera.position.copy(controls.target).add(a.multiplyScalar(mode === 'in' ? 0.8 : 1.25));
    } else {
      controls.target.set(0, 0.74, 0);
      const vector =
        mode === 'top' ? v(0, 1, 0.002) : mode === 'front' ? v(0, 0.52, 1) : v(3.1, 15.6, 11);
      camera.position.copy(controls.target).add(vector.normalize().multiplyScalar(dist));
    }
    controls.update();
    invalidate();
  }
  function resize() {
    if (host.classList.contains('mtFlat')) return;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
    const previous = dist;
    dist = Math.max(22, 30 / camera.aspect);
    controls.minDistance = dist * 0.46;
    controls.maxDistance = dist * 1.5;
    if (!previous) view('home');
    else {
      camera.position
        .sub(controls.target)
        .multiplyScalar(dist / previous)
        .add(controls.target);
      controls.update();
      invalidate();
    }
  }
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  return {
    view,
    update(s, animate) {
      wireKey = s.wires.flat().join('');
      const value = s.power ? polarity(s) : 0;
      dir = animate ? value : 0;
      if (!animate || (!s.power && !s.coast)) speed = 0;
      showVolts(3 * value);
      lamp.emissive.setHex(value ? 0x099667 : 0);
      leds.intensity = value ? 0.15 : 0;
      cap.position.y = value ? 0.49 : 0.51;
      for (const l of leads) {
        l.cable.visible = s.wires.some((w) => w[0] === l.source && w[1] === l.end);
        for (const dot of l.dots) dot.visible = !!dir;
      }
      invalidate();
    },
    dispose() {
      observer.disconnect();
      controls.dispose();
      cancelAnimationFrame(frame);
      const resources = new Set([env, sun.shadow]);
      scene.traverse((a) => {
        if (a.geometry) {
          resources.add(a.geometry);
          resources.add(a.material);
          if (a.material.map) resources.add(a.material.map);
        }
      });
      resources.forEach((r) => r.dispose());
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
