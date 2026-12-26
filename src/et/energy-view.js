import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { readings, job } from './energy-state.js';

// Each LCD has a fixed texture. Updating its pixels avoids new allocations as time advances.
function display(st, parent, w, d, color, title) {
  const { box, film, texture, keep, edge, trim } = st;
  box(parent, trim, 0, 0, 0, w + 0.18, 0.18, d + 0.18, 0.075);
  box(parent, edge, 0, 0.08, 0, w + 0.054, 0.088, d + 0.053, 0.042);
  const map = texture(640, Math.round((640 * d) / w), () => {});
  const c = map.image.getContext('2d'),
    height = map.image.height;
  film(parent, keep(new T.MeshBasicMaterial({ map })), 0, 0.127, 0, w, d);
  const segments = [
    'abcdef',
    'bc',
    'abdeg',
    'abcdg',
    'bcfg',
    'acdfg',
    'acdefg',
    'abc',
    'abcdefg',
    'abcdfg',
  ];
  let previous;
  return (value, unit, pct) => {
    const key = value + unit + pct;
    if (key === previous) return;
    previous = key;
    c.fillStyle = '#071718';
    c.fillRect(0, 0, 640, height);
    c.fillStyle = color;
    c.font = 'bold 43px Arial';
    c.fillText(title, 26, 54);
    c.fillStyle = '#e2ece9';
    c.font = 'bold 51px Arial';
    c.textAlign = 'right';
    c.fillText(unit, 613, 56);
    c.textAlign = 'left';
    c.save();
    c.translate(30, 79);
    c.scale(0.858, (height - 135) / 162);
    let x = 0;
    for (const char of value.padStart(value.includes('.') ? 6 : 5, ' ')) {
      if (char === '.') {
        c.fillStyle = color;
        c.fillRect(x - 4, 139, 18, 18);
        x += 28;
        continue;
      }
      const mask = char === '-' ? 'g' : segments[char] || '';
      const lines = [
        [13, 6, 91, 6],
        [96, 12, 96, 74],
        [96, 86, 96, 147],
        [91, 154, 13, 154],
        [7, 147, 7, 86],
        [7, 74, 7, 12],
        [13, 80, 91, 80],
      ];
      lines.forEach(([a, b, u, v], i) => {
        c.beginPath();
        c.moveTo(a + x, b);
        c.lineTo(u + x, v);
        c.lineWidth = 12;
        c.strokeStyle = mask.includes('abcdefg'[i]) ? color : '#132c2e';
        c.stroke();
      });
      x += 132;
    }
    c.restore();
    for (let i = 0; i < 40; i++) {
      c.fillStyle = i < Math.round(pct * 40) ? color : '#1a3434';
      c.fillRect(26 + 14.75 * i, height - 34, 11, 16);
    }
    map.needsUpdate = true;
  };
}
function lamp(st, base, i, halo) {
  const { mat, mesh, group, box, cyl, ring, shadow, screw, chrome, edge, brass, print, keep } = st;
  const ivory = mat(0xf0efe9, 0.01, 0.26),
    metal = mat(0x899498, 0.78, 0.24);
  const p = group(base, i ? 3.92 : -3.92, 0.85, -1.48);
  p.userData.pick = i ? 'b' : 'a';
  shadow(p, 0, 0.003, 0, 5.5, 5.5);
  cyl(p, edge, 0, 0.08, 0, 1.845, 0.157, 72);
  cyl(p, metal, 0, 0.2, 0, 1.79, 0.123, 72);
  cyl(p, ivory, 0, 0.303, 0, 1.694, 0.162, 72);
  for (const x of [-1.435, 1.435]) screw(p, x, 0.39, 0, 0.099);
  function spun(m, points) {
    const profile = points.map(([x, y]) => new T.Vector2(x, y));
    return mesh(p, new T.LatheGeometry(profile, 72), m);
  }
  spun(ivory, [
    [1.31, 0.37],
    [1.29, 0.45],
    [1.17, 0.54],
    [0.963, 0.59],
    [0.859, 0.7],
    [0.817, 1.117],
    [0.89, 1.174],
    [0.89, 1.29],
    [0.84, 1.34],
    [0.613, 1.34],
  ]);
  for (let j = 0; j < 4; j++) ring(p, ivory, 0, 0.73 + j * 0.103, 0, 0.827, 0.038);
  cyl(p, edge, 0, 1.32, 0, 0.713, 0.101);
  cyl(p, chrome, 0, 1.563, 0, 0.608, 0.454);
  for (let j = 0; j < 4; j++) ring(p, metal, 0, 1.378 + j * 0.113, 0, 0.616, 0.049);
  const light = new T.PointLight(i ? 0xfff5d6 : 0xffc473, 0, 6.8, 2);
  light.position.set(0, 3.2, 0.07);
  p.add(light);
  const haze = new T.Sprite(
    keep(
      new T.SpriteMaterial({
        map: halo,
        blending: T.AdditiveBlending,
        transparent: true,
        depthWrite: false,
        color: i ? 0xfff3ce : 0xffb44b,
      }),
    ),
  );
  haze.position.set(0, 3.87, 0);
  haze.scale.setScalar(5.67);
  p.add(haze);
  const lit = mat(i ? 0xd3d8d7 : 0xa05625, 0.015, 0.38, { emissive: i ? 0xfff5dd : 0xffb136 });
  if (i) {
    spun(ivory, [
      [0.584, 1.72],
      [0.699, 1.83],
      [0.763, 2.204],
      [1.12, 2.74],
      [1.343, 3.04],
      [1.416, 3.23],
      [1.42, 3.47],
      [0, 3.47],
    ]);
    ring(p, metal, 0, 3.441, 0, 1.41, 0.028);
    for (let j = 0; j < 32; j++) {
      const fin = group(p);
      fin.rotation.y = (j * Math.PI) / 16;
      box(fin, ivory, 0, 2.61, 1.042, 0.062, 1.047, 0.124, 0.029).rotation.x = 0.565;
    }
    const dome = mesh(
      p,
      new T.SphereGeometry(1.412, 64, 32, 0, Math.PI * 2, 0, Math.PI / 2),
      lit,
      0,
      3.462,
      0,
    );
    dome.scale.y = 1.245;
    dome.castShadow = false;
  } else {
    const glass = mat(0xfcebd4, 0.24, 0.111, {
      transparent: true,
      opacity: 0.204,
      depthWrite: false,
      side: T.DoubleSide,
    });
    const shape = [
      [0.56, 1.72],
      [0.591, 2.07],
      [0.705, 2.35],
      [1.17, 2.969],
      [1.399, 3.45],
      [1.431, 3.886],
      [1.327, 4.32],
      [1.055, 4.704],
      [0.693, 4.97],
      [0.34, 5.102],
      [0, 5.142],
    ];
    const curve = new T.SplineCurve(shape.map(([x, y]) => new T.Vector2(x, y)));
    mesh(p, new T.LatheGeometry(curve.getPoints(64), 72), glass).castShadow = false;
    cyl(p, glass, 0, 2.31, 0, 0.203, 1.27);
    for (const side of [-1, 1]) {
      cyl(p, metal, side * 0.251, 2.969, 0, 0.028, 2.54, 12).rotation.z = -side * 0.183;
      cyl(p, brass, side * 0.477, 4.205, 0, 0.04, 0.125, 12);
    }
    const wire = [];
    for (let j = 0; j <= 256; j++) {
      const u = j / 256;
      wire.push(
        new T.Vector3(
          (u - 0.5) * 0.96,
          4.2 - 0.315 * Math.sin(Math.PI * u) + 0.064 * Math.cos(32 * Math.PI * u),
          0.063 * Math.sin(32 * Math.PI * u),
        ),
      );
    }
    mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(wire), 256, 0.027, 8, false), lit);
    const core = new T.Sprite(
      keep(
        new T.SpriteMaterial({
          map: halo,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
          color: 0xffd985,
        }),
      ),
    );
    core.scale.set(2.49, 1.83, 1);
    core.position.set(0, 4.01, 0.12);
    p.add(core);
    core.material.opacity = 0;
    haze.userData.core = core;
  }
  const control = group(base, i ? 1.06 : -1.06, 0.873, 2.378);
  control.userData.pick = p.userData.pick;
  cyl(control, edge, 0, 0.074, 0, 0.645, 0.136);
  ring(control, chrome, 0, 0.149, 0, 0.535, 0.068);
  const cap = mat(i ? 0x167e74 : 0xc16e12, 0.06, 0.284, { emissive: i ? 0x04e3ac : 0xff9916 });
  const key = group(control);
  cyl(key, cap, 0, 0.232, 0, 0.47, 0.221);
  print(key, 0, 0.348, 0, 0.665, 0.509, i ? 'B' : 'A', 0.452, '#101b21');
  return (on) => {
    key.position.y = on ? -0.058 : 0;
    cap.emissiveIntensity = on ? 0.57 : 0;
    light.intensity = on ? 8 : 0;
    lit.emissiveIntensity = on ? (i ? 0.62 : 2.1) : 0;
    haze.material.opacity = on ? (i ? 0.45 : 0.56) : 0;
    if (haze.userData.core) haze.userData.core.material.opacity = on ? 0.68 : 0;
  };
}

export function energyView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    mat,
    chrome,
    rubber,
    graphite,
    edge,
    print,
    screw,
    shadow,
    texture,
    controls,
  } = st;
  controls.minAzimuthAngle = -0.9;
  controls.maxAzimuthAngle = 0.9;
  st.sun.intensity = 0.94;
  scene.environmentIntensity = 0.255;
  const base = group(scene),
    face = mat(0x2e4048, 0.34, 0.381);
  shadow(base, 0, 0.01, 0, 20, 13);
  box(base, rubber, 0, 0.217, 0, 13.539, 0.37, 8.464, 0.163);
  box(base, chrome, 0, 0.435, 0, 13.48, 0.14, 8.39, 0.054);
  box(base, face, 0, 0.649, 0, 13.444, 0.396, 8.372, 0.126);
  for (const x of [-6.321, 6.321]) for (const z of [-3.787, 3.787]) screw(base, x, 0.853, z, 0.102);
  for (const side of [-1, 1])
    for (let j = 0; j < 13; j++)
      box(base, edge, side * 6.241, 0.85, -3 + j * 0.243, 0.363, 0.02, 0.093, 0.008);
  const halo = texture(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 127);
    g.addColorStop(0, '#fff');
    g.addColorStop(0.29, '#ffffff88');
    g.addColorStop(0.59, '#ffffff23');
    g.addColorStop(1, '#ffffff00');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  const lamps = [0, 1].map((i) => lamp(st, base, i, halo));
  const meters = [0, 1].map((i) => {
    const x = i ? 4.04 : -4.04;
    box(base, rubber, x, 1.04, 1.81, 3.973, 0.38, 1.46, 0.068);
    const mount = group(base, x, 1.345, 2.27);
    mount.rotation.x = 0.293;
    box(mount, graphite, 0, -0.144, 0, 4.094, 0.331, 2.56, 0.092);
    return display(
      st,
      mount,
      3.759,
      2.132,
      i ? '#68ffda' : '#ffce62',
      i ? 'B   /   9 W LED' : 'A   /   60 W',
    );
  });
  box(base, edge, 0, 1.345, -1.887, 3.454, 0.988, 1.208, 0.136);
  const timer = group(base, 0, 2.097, -1.25);
  timer.rotation.x = 0.792;
  box(timer, face, 0, -0.15, 0, 3.593, 0.446, 2.695, 0.145);
  const clock = display(st, timer, 3.17, 2.124, '#dcf6ff', 'TIME');
  print(base, 0, 0.855, 0.823, 3.44, 0.568, 'SISU    /    EM–02', 0.292);
  print(base, 0, 0.855, 3.582, 3.207, 0.44, 'LAMP   SELECT', 0.213);
  const cam = benchCamera(host, st, [], pick, (k) =>
    k === 'front'
      ? [[0, 2.75, 0], [0, 8, 20], 0.97]
      : k === 'meters'
        ? [[0, 1, 1.494], [0, 20, 3.42], 1.06]
        : [[0, 2.37, 0.39], [2.81, 13, 20], 0.944],
  );
  return {
    ...cam,
    update() {
      const { lit, energy, time } = readings(s);
      clock(
        String(time),
        'h',
        time / (s.stage === 'demo' || s.stage === 'budget' ? 720 : job.actions[1].target),
      );
      const scale = Math.max(9, 0.06 * time);
      lamps.forEach((set, i) => {
        set(lit[i]);
        const v = energy[i];
        meters[i](v === null ? '--.--' : v.toFixed(2), 'kWh', (v || 0) / scale);
      });
      if (s.running) st.renderer.render(st.scene, st.cam);
      else cam.paint();
    },
  };
}
