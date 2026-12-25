import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { interior } from './rooms-interior.js';
import { roomLights, powered } from './rooms-state.js';

export function roomsView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mat,
    mesh,
    box,
    cyl,
    ring,
    black,
    trim,
    edge,
    graphite,
    chrome,
    rubber,
    brass,
    print,
    shadow,
    screw,
    sun,
    controls,
    keep,
    texture,
  } = st;
  controls.minAzimuthAngle = -0.65;
  controls.maxAzimuthAngle = 0.65;
  sun.intensity = 0.58;
  for (const source of scene.children) {
    if (source.isHemisphereLight) source.intensity = 0.38;
    if (source.isDirectionalLight && source !== sun) source.intensity = 0.39;
  }
  scene.environmentIntensity = 0.18;
  const shell = mat(0xecece3, 0.04, 0.33);
  const base = group(scene);
  shadow(base, 0, 0.01, 0, 20, 13);
  box(base, rubber, 0, 0.32, 0, 13.46, 0.56, 8.64, 0.14);
  box(base, chrome, 0, 0.57, 0, 13.41, 0.11, 8.58, 0.04);
  box(base, graphite, 0, 0.684, 0, 13.37, 0.18, 8.55, 0.068);
  box(base, trim, 0, 0.778, 1.655, 13.2, 0.052, 0.109, 0.016);
  for (const x of [-6.42, 6.42]) for (const z of [1.92, 3.97]) screw(base, x, 0.785, z, 0.072);
  const halo = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, '#ffdda0cc');
    g.addColorStop(0.39, '#ffb05245');
    g.addColorStop(1, '#ffb05200');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const lamps = interior(st).map((room) => {
    const lamp = group(room, room.position.x < 0 ? 0.83 : 0, 4.42, -1.13);
    box(lamp, black, 0, -0.16, -2.78, 0.26, 0.48, 0.13, 0.035);
    box(lamp, brass, 0, 0, -1.39, 0.09, 0.085, 2.87, 0.02);
    cyl(lamp, black, 0, -0.204, 0, 0.029, 0.42);
    cyl(lamp, brass, 0, -0.454, 0, 0.129, 0.23);
    mesh(lamp, new T.CylinderGeometry(0.13, 0.285, 0.14, 40), brass, 0, -0.603, 0);
    ring(lamp, black, 0, -0.669, 0, 0.28, 0.018);
    const bulb = mat(0xf8f5de, 0.01, 0.2, { emissive: 0xffdd9f });
    mesh(lamp, new T.SphereGeometry(0.397, 36, 24), bulb, 0, -0.956, 0).castShadow = false;
    const light = new T.PointLight(0xffd092, 18, 5.14, 2);
    light.position.y = -1.41;
    const haze = new T.Sprite(
      keep(
        new T.SpriteMaterial({
          map: halo,
          transparent: true,
          blending: T.AdditiveBlending,
          depthWrite: false,
        }),
      ),
    );
    haze.scale.setScalar(2.9);
    haze.position.y = -0.98;
    lamp.add(light, haze);
    return (on) => {
      light.intensity = 20 * on;
      bulb.emissiveIntensity = 2 * on;
      haze.material.opacity = on;
    };
  });
  const plates = ['A', 'B', 'out'].map((id, i) => {
    const p = group(base, [-3.23, 3.23, 0][i], 0.78, 2.94);
    p.userData.pick = i === 2 ? 'socket' : id;
    shadow(p, 0, 0.001, 0, 3.54, 2.92);
    box(p, edge, 0, 0.065, 0, 2.174, 0.133, 1.973, 0.106);
    box(p, shell, 0, 0.152, 0, 2.121, 0.212, 1.928, 0.1);
    for (const side of [-1, 1]) screw(p, 0.853 * side, 0.26, 0, 0.071);
    const led = mat(0x173835, 0, 0.21, { emissive: i === 2 ? 0xffa219 : 0x28ffc6 });
    const pivot = group(p, 0, 0.359, 0);
    if (i === 2) {
      for (const [x, z, w, d] of [
        [0, -0.426, 0.17, 0.41],
        [-0.408, 0.198, 0.351, 0.152],
        [0.408, 0.198, 0.351, 0.152],
      ]) {
        box(p, trim, x, 0.259, z, w + 0.059, 0.012, d + 0.059, 0.006);
        box(p, edge, x, 0.266, z, w, 0.01, d);
      }
      print(p, 0, 0.264, 0.68, 1.82, 0.265, 'SIM  •  230 V', 0.173, '#283133');
      cyl(p, led, 0.7, 0.265, -0.65, 0.081, 0.029);
    } else {
      box(p, trim, 0, 0.279, 0, 0.984, 0.087, 1.45, 0.043);
      box(p, edge, 0, 0.315, 0, 0.922, 0.077, 1.394, 0.03);
      box(pivot, shell, 0, 0.104, 0, 0.824, 0.339, 1.29, 0.084);
      box(pivot, trim, 0, 0.275, -0.39, 0.432, 0.021, 0.124, 0.008);
      box(pivot, led, 0, 0.288, -0.39, 0.377, 0.012, 0.08, 0.004);
      print(pivot, 0, 0.279, 0.14, 0.76, 0.515, id, 0.475, '#1d313e');
    }
    return (on) => {
      pivot.rotation.x = 0.342 * on - 0.171;
      led.emissiveIntensity = 1.5 * on;
    };
  });
  for (const side of [-1, 1]) {
    const x = side * 5.37;
    print(base, x, 0.783, 2.68, 1.68, 0.45, side < 0 ? 'LT  /  01' : 'LT  /  02', 0.28);
    for (let j = 0; j < 9; j++)
      box(base, edge, x + (j - 4) * 0.146, 0.782, 3.269, 0.067, 0.027, 0.493, 0.012);
  }
  const camera = benchCamera(host, st, [], pick, (k) =>
    k === 'panel'
      ? [[0, 0.85, 2.84], [0, 20, 3], 1.52]
      : k === 'top'
        ? [[0, 1, 0], [0, 20, 0.005], 0.96]
        : [[0, 2.24, 0], [1.45, 14, 19], 0.925],
  );
  const outputs = [...lamps, ...plates];
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let levels, frame;
  return {
    ...camera,
    update() {
      const targets = [...roomLights(s), s.mask & 1, s.mask >> 1, powered(s)].map(Number);
      const start = performance.now();
      const from = levels;
      cancelAnimationFrame(frame);
      function draw(now) {
        const phase = from && !reduced.matches ? Math.min(1, Math.max(0, (now - start) / 145)) : 1;
        const ease = 1 - (1 - phase) ** 3;
        levels = targets.map((target, i) =>
          phase === 1 ? target : from[i] + (target - from[i]) * ease,
        );
        outputs.forEach((set, i) => set(levels[i]));
        camera.paint();
        if (phase < 1) frame = requestAnimationFrame(draw);
      }
      draw(from && targets.some((v, i) => v !== from[i]) ? start : start + 145);
    },
    dispose() {
      cancelAnimationFrame(frame);
      camera.dispose();
    },
  };
}
