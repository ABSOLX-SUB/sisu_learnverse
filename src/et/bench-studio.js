import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { OrbitControls } from 'three/addons/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
const pi = Math.PI,
  V = (...a) => new T.Vector3(...a);
export function benchStudio() {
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
  return {
    scene,
    cam,
    renderer,
    canvas,
    controls,
    keep,
    resources,
    lighting,
    sun,
    mat,
    black,
    graphite,
    trim,
    edge,
    amber,
    ochre,
    chrome,
    brass,
    paper,
    scarlet,
    rubber,
    pcb,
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
  };
}
