import * as T from 'three';
import { benchCamera } from './dc-fixture.js';
import { benchStudio } from './bench-studio.js';
import { live, ratio } from './transformer-state.js';

export function transformerBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    box,
    cyl,
    mesh,
    ring,
    shadow,
    screw,
    chrome,
    brass,
    graphite,
    edge,
    rubber,
    amber,
    scarlet,
    print,
    mat,
    texture,
    film,
    keep,
  } = st;
  const steel = mat(0x96a6ab, 0.76, 0.32),
    iron = mat(0x52616c, 0.72, 0.32),
    blue = mat(0x193847, 0.42, 0.38),
    teal = mat(0x0a7772, 0.39, 0.32),
    copper = mat(0xf18236, 0.7, 0.24),
    enamel = mat(0xba481c, 0.55, 0.26),
    ceramic = mat(0xf0e7d2, 0.08, 0.33);
  const base = group(scene, 0, 0.54, 0);
  shadow(scene, 0, 0.005, 0, 21, 14);
  box(base, rubber, 0, -0.322, 0, 14, 0.34, 8.43, 0.16);
  box(base, steel, 0, -0.11, 0, 14.28, 0.29, 8.64, 0.134);
  box(base, blue, 0, 0.046, 0, 14.01, 0.09, 8.38, 0.048);
  for (const x of [-6.78, 6.78]) for (const z of [-3.98, 3.98]) screw(base, x, 0.091, z);
  const wire = (p, m, pts, r = 0.064) =>
    mesh(
      p,
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((v) => new T.Vector3(...v))),
        32,
        r,
        10,
        false,
      ),
      m,
    );
  const units = [];
  const zCore = -1.69;
  for (const sign of [-1, 1]) {
    const u = group(base, sign * 2.06, 0, zCore);
    u.userData.pick = sign === -1 ? 't1' : 't2';
    shadow(u, 0, 0.095, 0, 5.52, 5.47);
    box(u, rubber, 0, 0.203, 0, 3.82, 0.227, 3.47, 0.08);
    box(u, steel, 0, 0.339, 0, 3.76, 0.134, 3.42, 0.055);
    for (const x of [-1.66, 1.66]) for (const z of [-1.455, 1.455]) screw(u, x, 0.41, z);
    // Thin stacked steel plates form a closed rectangular magnetic path.
    for (let i = 0; i < 17; i++) {
      const z = (i - 8) * 0.066;
      const m = i % 3 ? iron : steel;
      for (const y of [0.79, 3.92]) box(u, m, 0, y, z, 3.096, 0.677, 0.061);
    }
    for (const y of [0.79, 3.92]) {
      for (const z of [-0.61, 0.61]) {
        box(u, teal, 0, y, z, 3.19, 0.679, 0.141, 0.045);
        for (const x of [-1.173, 1.173]) {
          cyl(u, chrome, x, y, z * 1.16, 0.124, 0.087, 6).rotation.x = Math.PI / 2;
        }
      }
    }
    const label = group(u, 0, 3.91, 0.696);
    label.rotation.x = Math.PI / 2;
    box(label, graphite, 0, 0, 0, 1.722, 0.034, 0.477, 0.025);
    print(label, 0, 0.02, 0, 1.547, 0.372, sign < 0 ? 'T1   /   AC' : 'T2   /   AC', 0.236);
    const spools = [];
    for (const side of [-1, 1]) {
      const x = side * 1.151;
      box(u, iron, x, 2.35, 0, 0.73, 2.46, 0.99);
      for (const y of [1.21, 3.52]) cyl(u, rubber, x, y, 0, 0.766, 0.132);
      cyl(u, enamel, x, 2.365, 0, 0.63, 2.177);
      // One visible turn per turn in the simplified lesson model.
      const turns = [];
      for (const count of [12, 3]) {
        const spool = group(u, x, 2.36, 0);
        for (let j = 0; j < count; j++) {
          const y = (j - (count - 1) / 2) * (count === 12 ? 0.176 : 0.71);
          ring(spool, copper, 0, y, 0, 0.662, count === 12 ? 0.082 : 0.108);
        }
        turns.push(spool);
      }
      spools.push(turns);
      for (const lead of [-1, 1]) {
        const px = x + lead * 0.275;
        const z = 1.162;
        cyl(u, chrome, px, 0.455, z, 0.185, 0.09);
        cyl(u, lead === 1 ? rubber : scarlet, px, 0.6, z, 0.153, 0.252);
        cyl(u, brass, px, 0.742, z, 0.089, 0.067);
        wire(
          u,
          copper,
          [
            [px, 0.749, z],
            [px, 0.935, 0.894],
            [x + 0.29 * lead, 1.061, 0.62],
            [x + 0.31 * lead, 1.45, 0.55],
          ],
          0.037,
        );
      }
    }
    const plate = group(u, 0, 0.476, 1.295);
    plate.rotation.x = 0.23;
    box(plate, graphite, 0, 0, 0, 1.49, 0.13, 0.691, 0.056);
    const tags = [4, 0.25].map((n) =>
      print(plate, 0, 0.077, 0, 1.37, 0.5, ratio(n), 0.276, '#ffdc81'),
    );
    units.push({ tags, spools });
  }
  // The two intermediate conductors have a distinct loop and return.
  for (const k of [-1, 1]) {
    const m = k === 1 ? rubber : scarlet,
      z = zCore + 1.162;
    for (const sign of [-1, 1]) {
      const x = 3.211 * sign + 0.275 * k;
      wire(
        base,
        m,
        [
          [x, 0.77, z],
          [x, 0.977, z + 0.27],
          [sign * 4.134, 0.68, 0.31 + 0.22 * k],
          [sign * 4.565, 0.61, -0.53 + 0.28 * k],
          [sign * 5.08, 0.62, -1.33 + 0.36 * k],
        ],
        0.075,
      );
    }
    wire(
      base,
      m,
      [
        [-0.909 + 0.275 * k, 0.77, z],
        [-0.75 + 0.33 * k, 0.99, z + 0.4],
        [0.25 * k, 0.588, 0.507 + 0.23 * k],
        [0.75 + 0.33 * k, 0.99, z + 0.4],
        [0.909 + 0.275 * k, 0.77, z],
      ],
      0.073,
    );
  }
  // AC supply with a live trace and an optical power indicator.
  const source = group(base, -5.555, 0.1, -1.65);
  source.userData.pick = 'source';
  shadow(source, 0, 0.002, 0, 3.4, 4.75);
  box(source, teal, 0, 0.931, 0, 2.164, 1.84, 3.196, 0.146);
  box(source, iron, 0, 0.994, 0, 2.205, 1.472, 3.214, 0.093);
  for (let i = 0; i < 8; i++)
    box(source, edge, -1.108, 1.031, -1.036 + i * 0.279, 0.035, 0.768, 0.09);
  const scope = group(source, 0, 1.855, 0);
  box(scope, rubber, 0, 0, 0, 2.015, 0.132, 2.956, 0.074);
  print(scope, 0, 0.08, -1.151, 1.87, 0.338, 'AC   /   RMS', 0.217);
  const trace = texture(480, 480, () => {});
  film(scope, keep(new T.MeshBasicMaterial({ map: trace })), 0, 0.075, 0.121, 1.784, 1.839);
  const pilot = mat(0x155650);
  cyl(scope, chrome, 0, 0.101, 1.262, 0.159, 0.071);
  cyl(scope, pilot, 0, 0.16, 1.262, 0.118, 0.071);
  const lamp = group(base, 5.47, 0.098, -1.62);
  lamp.userData.pick = 'load';
  shadow(lamp, 0, 0.002, 0, 4.2, 4.7);
  for (const [y, r, h, m] of [
    [0.151, 1.038, 0.3, graphite],
    [0.322, 0.967, 0.101, steel],
    [0.47, 0.825, 0.243, ceramic],
    [0.718, 0.674, 0.274, ceramic],
    [0.935, 0.616, 0.185, brass],
    [1.139, 0.509, 0.26, chrome],
  ])
    cyl(lamp, m, 0, y, 0, r, h, 64);
  for (let i = 0; i < 4; i++) ring(lamp, brass, 0, 0.99 + i * 0.087, 0, 0.512, 0.035);
  const glass = mat(0xcce3eb, 0.12, 0.135, { transparent: true, opacity: 0.21, depthWrite: false });
  const outline = [
    [0.473, 1.21],
    [0.479, 1.48],
    [0.53, 1.735],
    [0.715, 2.03],
    [0.922, 2.296],
    [1.021, 2.61],
    [1, 2.947],
    [0.908, 3.204],
    [0.722, 3.433],
    [0.469, 3.584],
    [0.236, 3.665],
    [0, 3.686],
  ];
  const bulb = mesh(
    lamp,
    new T.LatheGeometry(
      outline.map(([x, y]) => new T.Vector2(x, y)),
      64,
    ),
    glass,
  );
  bulb.castShadow = false;
  for (const side of [-1, 1])
    wire(
      lamp,
      chrome,
      [
        [0.15 * side, 1.24, 0],
        [0.239 * side, 2.003, 0],
        [0.526 * side, 2.681, 0],
      ],
      0.034,
    );
  const filament = mat(0x67351d);
  wire(
    lamp,
    filament,
    Array.from({ length: 13 }, (_, i) => [(i - 6) * 0.088, 2.68 - (i % 2) * 0.213, 0]),
    0.032,
  );
  const light = new T.PointLight(0xffaa46, 0, 6);
  light.position.set(0, 2.625, 0.02);
  lamp.add(light);
  const glow = texture(128, 128, (c) => {
    const g = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    for (const [offset, color] of [
      [0, '#ffffdced'],
      [0.21, '#ffb13494'],
      [0.53, '#ff74154a'],
      [1, '#ff9a0700'],
    ])
      g.addColorStop(offset, color);
    c.fillStyle = g;
    c.fillRect(0, 0, 128, 128);
  });
  const halo = new T.Sprite(
    keep(
      new T.SpriteMaterial({
        map: glow,
        transparent: true,
        blending: T.AdditiveBlending,
        depthWrite: false,
      }),
    ),
  );
  halo.position.set(0, 2.644, 0);
  halo.scale.setScalar(4.768);
  lamp.add(halo);
  // Sloped meter fascia, with two physical switch caps.
  const deck = group(base, 0, 0.52, 2.31);
  deck.rotation.x = 0.167;
  shadow(base, 0, 0.1, 2.31, 17, 5.2);
  box(deck, steel, 0, -0.162, 0, 13.437, 0.936, 3.024, 0.152);
  box(deck, graphite, 0, 0.306, 0, 13.262, 0.094, 2.859, 0.068);
  const keys = [];
  for (const sign of [-1, 1]) {
    const x = 5.39 * sign;
    for (const z of [-1.142, 1.142]) screw(deck, sign * 6.32, 0.36, z);
    print(deck, x, 0.362, -0.936, 1.995, 0.334, sign < 0 ? 'AC POWER' : 'LAMP', 0.217);
    box(deck, rubber, x, 0.409, 0, 1.783, 0.153, 1.181, 0.082);
    const cap = group(deck, x, 0.5, 0);
    cap.userData.pick = sign < 0 ? 'power' : 'load';
    box(cap, sign < 0 ? teal : amber, 0, 0.129, 0, 1.546, 0.326, 0.977, 0.092);
    print(
      cap,
      0,
      0.303,
      0,
      1.377,
      0.432,
      sign < 0 ? 'I   /   O' : 'LOAD',
      0.277,
      sign < 0 ? '#ffffff' : '#261a0e',
    );
    keys.push(cap);
  }
  const screens = [-3.02, 0, 3.02].map((x, i) => {
    box(deck, edge, x, 0.438, 0, 2.924, 0.205, 2.334, 0.114);
    print(
      deck,
      x,
      0.553,
      -0.846,
      2.715,
      0.411,
      ['W1   /   INPUT', 'T1   /   LINK', 'W2   /   LAMP'][i],
      0.238,
    );
    const map = texture(576, 300, () => {});
    film(deck, keep(new T.MeshBasicMaterial({ map })), x, 0.551, 0.256, 2.721, 1.47);
    return map;
  });
  const camera = benchCamera(host, st, [], act, (id) =>
    id === 'meters'
      ? [[0, 1, 2.31], [0, 17, 6], 1.015]
      : id === 'top'
        ? [[0, 0, 0], [0, 18, 0.01], 0.954]
        : [[0, 1.677, 0], [4.29, 12.1, 17], 0.875],
  );
  function update(s) {
    const v = live(s);
    units.forEach(({ tags, spools }, i) => {
      const down = s.ratios[i] === 4;
      tags[0].visible = down;
      tags[1].visible = !down;
      spools.forEach(([many, few], j) => {
        many.visible = down === (j === 0);
        few.visible = !many.visible;
      });
    });
    keys[0].position.y = s.power ? 0.39 : 0.5;
    keys[1].position.y = s.load ? 0.39 : 0.5;
    const intensity = v.watts / 8.1;
    pilot.emissive.setHex(s.power ? 0x39f6ac : 0);
    light.intensity = 6 * intensity;
    halo.material.opacity = Math.sqrt(intensity);
    filament.emissive.setHex(intensity ? 0xffdb76 : 0);
    glass.color.setHex(intensity ? 0xffbd5c : 0xcce3eb);
    const c = trace.image.getContext('2d');
    c.fillStyle = '#061a1f';
    c.fillRect(0, 0, 480, 480);
    c.lineWidth = 2;
    c.strokeStyle = '#214549';
    c.beginPath();
    for (let i = 0; i < 480; i += 60) {
      c.moveTo(i, 0);
      c.lineTo(i, 480);
      c.moveTo(0, i);
      c.lineTo(480, i);
    }
    c.stroke();
    c.beginPath();
    c.lineWidth = 9;
    c.strokeStyle = '#57f5ce';
    for (let x = 0; x <= 480; x++) c.lineTo(x, 158 - 10 * v.volts * Math.sin((Math.PI * x) / 120));
    c.stroke();
    c.fillStyle = '#e2faf6';
    c.font = 'bold 97px monospace';
    c.textAlign = 'center';
    c.fillText(s.volts + ' V', 240, 418);
    trace.needsUpdate = true;
    screens.forEach((screen, i) => {
      const a = screen.image.getContext('2d');
      a.fillStyle = '#081c20';
      a.fillRect(0, 0, 576, 300);
      a.textAlign = 'center';
      a.fillStyle = i === 1 ? '#ffcd69' : '#76f5d1';
      a.font = 'bold 112px monospace';
      a.fillText([v.volts, v.middle, v.output][i].toFixed(2) + ' V', 288, 127);
      a.fillStyle = '#f5f4df';
      a.font = 'bold 84px monospace';
      a.fillText(
        [v.input.toFixed(2) + ' W', s.load ? s.load + ' Ω' : 'OPEN', v.watts.toFixed(2) + ' W'][i],
        288,
        255,
      );
      screen.needsUpdate = true;
    });
    camera.paint();
  }
  return { ...camera, update };
}
