import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { angle, canDrag, layout, playback, tau } from './gears-state.js';
import { profile, holes } from './gears-profile.js';

export function gearsView(host, act, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mesh,
    texture,
    mat,
    box,
    cyl,
    ring,
    film,
    print,
    shadow,
    screw,
    edge,
    chrome,
    brass,
    rubber,
    cam,
    canvas,
  } = st;
  const steel = mat(0xccd4dc, 0.76, 0.27),
    dark = mat(0x333e47, 0.52, 0.34),
    black = mat(0x141d23, 0.28, 0.46);
  const blue = mat(0x006f69, 0.25, 0.36),
    orange = mat(0xcc4318, 0.26, 0.4);
  const deck = group(scene);
  shadow(deck, 0, 0.01, 0, 20, 14);
  box(deck, rubber, 0, 0.17, 0, 15.72, 0.32, 10.03, 0.14);
  box(deck, steel, 0, 0.38, 0, 15.91, 0.23, 10.16, 0.11);
  box(deck, dark, 0, 0.56, 0, 15.84, 0.26, 10.09, 0.12);
  const plate = texture(2400, 1500, (c, w, h) => {
    c.fillStyle = '#304049';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 44000; i++) {
      c.fillStyle = i % 2 ? '#ffeac00d' : '#05151d19';
      c.fillRect(Math.random() * w, Math.random() * h, Math.random() * 55, 1);
    }
    c.strokeStyle = '#93a9b4aa';
    c.lineWidth = 2;
    c.strokeRect(38, 38, w - 76, h - 76);
    for (let i = 0; i <= 130; i++) {
      const x = 225 + 15 * i;
      c.fillStyle = '#c9dbe489';
      c.fillRect(x, 1414, 1.6, i % 10 ? (i % 5 ? 12 : 20) : 37);
    }
    c.font = '600 32px Arial';
    c.fillStyle = '#f3f6f4';
    c.fillText('S I S U    /    M E C H A N I C S', 168, 158);
    c.font = '25px monospace';
    c.fillStyle = '#a9c6cb';
    c.fillText('SPUR GEAR TRAIN     •     ET  /  S5', 169, 206);
    c.fillStyle = '#ffbe68';
    c.textAlign = 'right';
    c.fillText('GT – 05', 2225, 140);
  });
  film(deck, mat(0xffffff, 0.22, 0.55, { map: plate }), 0, 0.692, 0, 15.5, 9.79);
  for (const x of [-7.14, 7.14]) for (const z of [-4.38, 4.38]) screw(deck, x, 0.695, z, 0.163);
  // Drive console with a recessed start/stop switch and an input tachometer.
  const control = group(deck, -4.55, 0.694, 3.18);
  box(control, steel, 0, 0.054, 0, 4.85, 0.11, 1.82, 0.055);
  box(control, black, 0, 0.125, 0, 4.8, 0.11, 1.77, 0.052);
  const key = group(control, -1.49, 0.19, 0);
  key.userData.pick = 'play';
  cyl(key, edge, 0, 0.045, 0, 0.633, 0.082);
  ring(key, chrome, 0, 0.11, 0, 0.538, 0.067);
  const lamp = mat(0x119d87, 0.18, 0.29, { emissive: 0x00805c, emissiveIntensity: 0.55 });
  cyl(key, lamp, 0, 0.171, 0, 0.477, 0.22);
  const face = group(key, 0, 0.285, 0);
  const runIcon = print(face, 0, 0.006, 0, 0.57, 0.47, '▶', 0.38, '#ffffec');
  const stopIcon = print(face, 0, 0.008, 0, 0.57, 0.47, 'Ⅱ', 0.37, '#ffffec');
  const display = texture(640, 260, () => {});
  const lcd = film(
    control,
    st.keep(new T.MeshBasicMaterial({ map: display })),
    0.67,
    0.184,
    0,
    2.95,
    1.24,
  );
  lcd.receiveShadow = false;
  let last;
  function displaySpeed() {
    const changed = [s.rpm, s.running, playback(s)].join();
    if (last === changed) return;
    last = changed;
    const c = display.image.getContext('2d');
    c.fillStyle = '#06171a';
    c.fillRect(0, 0, 640, 260);
    c.fillStyle = '#8fbfba';
    c.font = 'bold 40px monospace';
    c.fillText('INPUT', 38, 61);
    c.fillStyle = '#72ffce';
    c.font = 'bold 144px monospace';
    c.fillText(String(s.rpm).padStart(3, '0'), 28, 211);
    c.fillStyle = '#bce2d9';
    c.font = 'bold 50px monospace';
    c.fillText('RPM', 390, 209);
    c.fillStyle = s.running ? '#65ecc3' : '#ffbc5a';
    c.fillRect(544, 35, 53, 25);
    display.needsUpdate = true;
    lamp.color.setHex(!playback(s) ? 0x3e5658 : s.running ? 0xc34b19 : 0x119d87);
    lamp.emissive.setHex(!playback(s) ? 0 : s.running ? 0xc44318 : 0x00805c);
    runIcon.visible = !s.running;
    stopIcon.visible = s.running;
  }
  function turnedFinish(color) {
    const map = texture(1024, 1024, (c, w, h) => {
      c.fillStyle = '#ebebeb';
      c.fillRect(0, 0, w, h);
      for (let i = 1; i < 512; i++) {
        c.beginPath();
        c.arc(512, 512, i, 0, tau);
        c.strokeStyle = i % 4 ? '#ffffff5c' : '#46576855';
        c.lineWidth = 0.8;
        c.stroke();
      }
      for (let i = 0; i < 3000; i++) {
        c.beginPath();
        const a = Math.random() * tau;
        c.arc(512, 512, Math.random() * 507, a, a + Math.random() * 0.33);
        c.strokeStyle = '#ffffff66';
        c.stroke();
      }
    });
    map.offset.set(0.5, 0.5);
    return { color, map };
  }
  const finishes = {
    input: turnedFinish(0xffb444),
    output: turnedFinish(0xe7eef1),
    idler: turnedFinish(0xa4c6cd),
  };
  const cache = new Map();
  function gear(g) {
    const { x, r, n, role, module: m } = g;
    const mount = group(deck, x, 0, 0);
    shadow(mount, 0, 0.696, 0, r * 2.85, r * 2.79);
    cyl(mount, edge, 0, 0.743, 0, r * 0.85, 0.087, 96);
    cyl(mount, dark, 0, 0.81, 0, r * 0.802, 0.105, 96);
    ring(mount, chrome, 0, 0.866, 0, r * 0.74, 0.022);
    cyl(mount, black, 0, 0.968, 0, r * 0.369, 0.245);
    const rotor = group(mount, 0, 1.08, 0);
    rotor.userData.pick = role;
    const shape = new T.Shape(profile(g).map((p) => new T.Vector2(...p)));
    for (const [u, v, radius] of holes(g)) {
      const hole = new T.Path();
      hole.absarc(u, v, radius, 0, tau, true);
      shape.holes.push(hole);
    }
    const finish = finishes[role];
    const map = st.keep(finish.map.clone());
    map.repeat.setScalar(1 / (2 * (r + m)));
    const satin = mat(finish.color, 0.62, 0.32, { map, bumpMap: map, bumpScale: 0.009 });
    const bevel = 0.125 * m;
    const body = mesh(
      rotor,
      new T.ExtrudeGeometry(shape, {
        depth: 0.555,
        curveSegments: 24,
        bevelSegments: 2,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelOffset: -bevel,
      }),
      satin,
      0,
      0.555,
      0,
    );
    body.rotation.x = tau / 4;
    for (const [u, v, radius] of holes(g)) ring(rotor, steel, u, 0.556, v, radius + 0.024, 0.022);
    const paint = role === 'input' ? orange : blue;
    const hub = r * 0.28;
    for (const rad of [r - 1.69 * m, r - 1.95 * m]) {
      ring(rotor, role === 'input' ? brass : dark, 0, 0.556 + bevel, 0, rad, 0.009);
    }
    const marker = group(rotor, 0, 0.556 + bevel, 0);
    marker.rotation.y = angle(g, 0);
    const stripeEnd = r - 2.1 * m;
    box(
      marker,
      paint,
      0,
      0.007,
      -(hub + stripeEnd) / 2,
      Math.max(0.075, 0.047 * r),
      0.022,
      stripeEnd - hub,
      0.009,
    );
    cyl(marker, paint, 0, 0.022, -stripeEnd, 0.063, 0.026);
    cyl(rotor, role === 'input' ? brass : steel, 0, 0.655, 0, hub, 0.207, 72);
    ring(rotor, chrome, 0, 0.756, 0, hub * 0.94, 0.019);
    cyl(rotor, dark, 0, 0.793, 0, hub * 0.71, 0.092);
    cyl(rotor, chrome, 0, 0.879, 0, hub * 0.59, 0.126);
    cyl(rotor, edge, 0, 0.948, 0, hub * 0.347, 0.014, 6);
    cyl(rotor, black, 0, 0.958, 0, hub * 0.275, 0.01, 6);
    if (role === 'output') {
      for (let i = 0; i < 6; i++) {
        const a = (i * tau) / 6 + tau / 12;
        screw(rotor, hub * 0.84 * Math.cos(a), 0.764, hub * 0.84 * Math.sin(a), 0.066);
      }
    }
    // Fixed index and tooth count stay on the plate as the wheel turns.
    const indexY = 0.709;
    const idx = group(mount, 0, indexY, 0);
    for (let i = 0; i < n; i++) {
      const a = (i * tau) / n;
      if (Math.abs(Math.sin(a)) > 0.77) continue;
      const rad = r + m + 0.237;
      box(
        idx,
        i === 0 ? paint : steel,
        rad * Math.sin(a),
        0,
        -rad * Math.cos(a),
        i === 0 ? 0.096 : 0.021,
        0.018,
        i === 0 ? 0.29 : 0.11,
      ).rotation.y = -a;
    }
    const label = group(mount, 0, 1.013, -r - m - 0.644);
    box(label, black, 0, -0.14, 0, 1.34, 0.322, 0.447, 0.04);
    print(
      label,
      0,
      0.024,
      0,
      1.17,
      0.366,
      n + ' T',
      0.29,
      role === 'input' ? '#ffbe64' : '#b7ffeb',
    );
    return { mount, rotor };
  }
  let active = [],
    layoutKey;
  function configure() {
    const key = s.pair + '-' + s.idler;
    if (layoutKey === key) return;
    layoutKey = key;
    for (const a of active) a.mount.visible = false;
    active = layout(s).map((g) => {
      const id = [g.role, g.n, g.x, g.module].join();
      if (!cache.has(id)) cache.set(id, gear(g));
      const a = cache.get(id);
      a.mount.visible = true;
      return { ...a, g };
    });
  }
  configure();
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 19, 0.01], 0.967]
      : id === 'mesh'
        ? [[active[0].g.x + active[0].g.r * 0.65, 1.5, 0], [0.15, 18, 6], 2.68]
        : [[0, 1.1, 0], [4.6, 18, 10], 0.908];
  const driver = benchCamera(host, st, [], act, pose);
  function update() {
    configure();
    for (const { rotor, g } of active) rotor.rotation.y = -angle(g, s.travel);
    displaySpeed();
    driver.paint();
  }
  // Project a pointer ray onto the plane of the driver, even after orbiting.
  const plane = new T.Plane(new T.Vector3(0, 1, 0), -1.65),
    ray = new T.Raycaster(),
    hit = new T.Vector3();
  let drag;
  function pointer(e) {
    const rect = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        (2 * (e.clientX - rect.left)) / rect.width - 1,
        1 - (2 * (e.clientY - rect.top)) / rect.height,
      ),
      cam,
    );
    if (!ray.ray.intersectPlane(plane, hit)) return;
    hit.x -= active[0].g.x;
    return Math.atan2(hit.z, hit.x);
  }
  function start(e) {
    if (!e.isPrimary || !canDrag(s)) return;
    const a = pointer(e);
    if (a === undefined || Math.hypot(hit.x, hit.z) > active[0].g.r + active[0].g.module) return;
    e.stopImmediatePropagation();
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, a };
    act('drag', s.travel);
  }
  function move(e) {
    if (drag?.id !== e.pointerId || !canDrag(s)) return;
    const a = pointer(e);
    if (a === undefined) return;
    const diff = a - drag.a;
    drag.a = a;
    act('drag', s.travel + (active[0].g.n * Math.atan2(Math.sin(diff), Math.cos(diff))) / tau);
  }
  function stop() {
    drag = null;
  }
  canvas.addEventListener('pointerdown', start, true);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', stop);
  return {
    ...driver,
    update,
    dispose() {
      canvas.removeEventListener('pointerdown', start, true);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', stop);
      driver.dispose();
    },
  };
}
