import * as T from 'three';
export function pendantFactory(st) {
  const { texture, group, box, black, brass, cyl, mesh, ring, mat, keep } = st;
  const halo = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 2, 64, 64, 64);
    g.addColorStop(0, '#ffdda0cc');
    g.addColorStop(0.39, '#ffb05245');
    g.addColorStop(1, '#ffb05200');
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  return (room, x, y, z) => {
    const lamp = group(room, x, y, z);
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
  };
}
export function wallPlate(st, p, id, shell) {
  const { shadow, box, edge, screw, mat, group, trim, print, cyl } = st;
  shadow(p, 0, 0.001, 0, 3.54, 2.92);
  box(p, edge, 0, 0.065, 0, 2.174, 0.133, 1.973, 0.106);
  box(p, shell, 0, 0.152, 0, 2.121, 0.212, 1.928, 0.1);
  for (const side of [-1, 1]) screw(p, 0.853 * side, 0.26, 0, 0.071);
  const led = mat(0x173835, 0, 0.21, { emissive: id === 'out' ? 0xffa219 : 0x28ffc6 });
  const pivot = group(p, 0, 0.359, 0);
  if (id === 'out') {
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
}

export function animatedLighting(camera, outputs, read) {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let levels, frame;
  return {
    ...camera,
    update() {
      const targets = read().map(Number);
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
