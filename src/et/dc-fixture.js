import * as T from 'three';
const v = (...a) => new T.Vector3(...a);
export function dcSupply(studio, ports, voltage, unit, decimals) {
  const {
    group,
    scene,
    box,
    cyl,
    ring,
    screw,
    shadow,
    print,
    texture,
    film,
    keep,
    rubber,
    trim,
    graphite,
    edge,
    black,
    brass,
    scarlet,
  } = studio;
  const basic = (color, opts = {}) => keep(new T.MeshBasicMaterial({ color, ...opts }));
  const supply = group(scene, -4.39, 0, 0);
  shadow(supply, 0, 0.01, 0, 5.8, 11.2);
  box(supply, rubber, 0, 0.43, 0, 3.43, 0.81, 8.6, 0.22);
  box(supply, trim, 0, 0.75, 0, 3.36, 0.9, 8.55, 0.23);
  box(supply, edge, 0, 1.14, 0, 3.26, 0.21, 8.29, 0.12);
  box(supply, graphite, 0, 1.206, 0, 3.12, 0.15, 8.17, 0.075);
  for (const i of [-1, 1]) {
    for (const j of [-1, 1]) screw(supply, 1.31 * i, 1.29, j * 3.8, 0.075);
    for (let k = 0; k < 23; k++)
      box(supply, rubber, i * 1.681, 0.835, -2.33 + k * 0.207, 0.017, 0.35, 0.094);
  }
  print(
    supply,
    0,
    1.293,
    -3.757,
    2.15,
    0.255,
    'SISU    /    PS–' + String(voltage).padStart(2, '0'),
    0.182,
  );
  box(supply, edge, 0, 1.308, -2.654, 2.69, 0.154, 1.52, 0.077);
  const screen = texture(768, 410, () => {});
  film(supply, basic(0xffffff, { map: screen }), 0, 1.391, -2.654, 2.48, 1.319);
  function display(power, current) {
    const c = screen.image.getContext('2d');
    c.fillStyle = '#0b1416';
    c.fillRect(0, 0, 768, 410);
    c.textAlign = 'right';
    for (const [i, value] of [
      power ? voltage.toFixed(2) : '0.00',
      current.toFixed(decimals),
    ].entries()) {
      const y = i * 185 + 159;
      c.shadowColor = c.fillStyle = i ? '#ffc349' : '#73ffcb';
      c.shadowBlur = 12;
      c.font = 'bold ' + (value.length > 4 ? 145 : 164) + 'px monospace';
      c.fillText(value, 547, y);
      c.font = 'bold 62px Arial';
      c.fillText(i ? unit : 'V', 702, y);
    }
    c.shadowBlur = 0;
    screen.needsUpdate = true;
  }
  for (const k of [0, 1]) {
    const m = k ? rubber : scarlet;
    const [a, h, b] = ports[k],
      socket = group(scene, a, h, b);
    socket.userData.pick = 'p' + k;
    cyl(socket, black, 0, -0.17, 0, 0.4, 0.2, 6);
    cyl(socket, m, 0, -0.04, 0, 0.327, 0.22);
    ring(socket, m, 0, 0.076, 0, 0.269, 0.05);
    ring(socket, brass, 0, 0.076, 0, 0.161, 0.033);
    cyl(socket, edge, 0, 0.075, 0, 0.14, 0.013);
    print(supply, -0.45, 1.29, b, 1.28, 0.3, k ? 'COM  −' : '+  ' + voltage + ' V', 0.239);
  }
  const switcher = group(supply, 0, 1.292, 0);
  switcher.userData.pick = 'power';
  box(switcher, edge, 0, 0.08, 0, 2.32, 0.18, 1.05, 0.09);
  const key = group(switcher);
  box(key, trim, 0, 0.2, 0, 2.12, 0.2, 0.858, 0.096);
  print(key, 0, 0.306, 0, 1.39, 0.27, 'OUTPUT', 0.188);
  const status = basic(0x40f7a1);
  cyl(key, status, -0.816, 0.309, 0, 0.071, 0.024);
  for (let i = 0; i < 7; i++)
    box(supply, edge, 0, 1.29, 2.16 + i * 0.145, 2.1, 0.034, 0.069, 0.015);
  print(supply, 0, 1.296, 3.52, 2.43, 0.275, 'REGULATED   •   DC', 0.14, '#c9c9be');
  return (power, current) => {
    key.position.y = power ? -0.046 : 0;
    status.color.setHex(power ? 0x52ffb1 : 0x596564);
    display(power, current);
  };
}

export function benchCamera(host, studio, ports, pick, pose) {
  const { cam, scene, canvas, renderer, controls, lighting, sun, resources } = studio;
  let dirty = 0;
  function paint() {
    if (dirty) return;
    dirty = requestAnimationFrame(() => {
      dirty = 0;
      if (host.classList.contains('ldFlat')) return;
      renderer.render(scene, cam);
      host.querySelectorAll('[data-port]').forEach((btn, i) => {
        const pt = v(...ports[i]).project(cam);
        btn.style.left = 50 * (1 + pt.x) + '%';
        btn.style.top = 50 * (1 - pt.y) + '%';
      });
    });
  }
  controls.addEventListener('change', paint);
  function view(mode) {
    if (mode === 'in' || mode === 'out')
      cam.zoom = T.MathUtils.clamp(cam.zoom * (mode === 'in' ? 1.28 : 1 / 1.28), 0.67, 3.6);
    else {
      const [target, offset, zoom] = pose(mode);
      cam.position.copy(controls.target.copy(v(...target))).add(v(...offset));
      cam.zoom = zoom;
    }
    cam.updateProjectionMatrix();
    controls.update();
    paint();
  }
  function resize() {
    if (host.classList.contains('ldFlat')) return;
    const w = host.clientWidth,
      h = host.clientHeight;
    if (!w || !h) return;
    const half = Math.max(6, (7.43 * h) / w);
    Object.assign(cam, { left: (-half * w) / h, right: (half * w) / h, top: half, bottom: -half });
    cam.updateProjectionMatrix();
    renderer.setSize(w, h, false);
    paint();
  }
  let down;
  const ray = new T.Raycaster();
  canvas.onpointerdown = (e) => (down = e.isPrimary ? [e.clientX, e.clientY] : null);
  canvas.onpointerup = (e) => {
    if (!down || Math.hypot(e.clientX - down[0], e.clientY - down[1]) > 6) return;
    down = null;
    const r = canvas.getBoundingClientRect();
    // A preset may have moved the camera before the next animation frame.
    cam.updateMatrixWorld();
    ray.setFromCamera(
      { x: (2 * (e.clientX - r.left)) / r.width - 1, y: 1 - (2 * (e.clientY - r.top)) / r.height },
      cam,
    );
    for (const hit of ray.intersectObjects(scene.children, true)) {
      let id;
      for (let obj = hit.object; obj; obj = obj.parent) {
        if (!obj.visible) {
          id = null;
          break;
        }
        id ??= obj.userData.pick;
      }
      if (id) return pick(id);
    }
  };
  host.prepend(canvas);
  const observer = new ResizeObserver(resize);
  observer.observe(host);
  resize();
  view('home');
  return {
    view,
    paint,
    dispose() {
      observer.disconnect();
      controls.dispose();
      cancelAnimationFrame(dirty);
      resources.forEach((r) => r.dispose());
      lighting.dispose();
      sun.shadow.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
      canvas.remove();
    },
  };
}
