import { dcSupply, benchCamera } from './dc-fixture.js';
import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { current, resistors } from './led-state.js';

const pi = Math.PI,
  v = (...a) => new T.Vector3(...a);
const pitch = 0.425,
  x = (n) => 2 + (n - 9) * pitch,
  z = (n) => -0.82 + (n < 5 ? -1.59 : 1.59) + ((n % 5) - 2) * pitch;
const ports = [
  [-3.42, 1.53, -1.31],
  [-3.42, 1.53, 1.48],
  [x(3), 0.69, z(0)],
  [x(13), 0.69, z(9)],
];
export function ledView(host, pick) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    keep,
    mat,
    black,
    graphite,
    trim,
    edge,
    amber,
    chrome,
    brass,
    paper,
    scarlet,
    rubber,
    mesh,
    box,
    cyl,
    ring,
    texture,
    film,
    print,
    shadow,
    screw,
    group,
  } = studio;
  const basic = (color, opts = {}) => keep(new T.MeshBasicMaterial({ color, ...opts }));
  const tube = (p, m, points, r) =>
    mesh(p, new T.TubeGeometry(new T.CatmullRomCurve3(points.map((a) => v(...a))), 48, r, 12), m);
  const body = mat(0xdedfd9, 0.035, 0.49),
    white = mat(0xf6f5ea, 0.03, 0.53),
    silver = mat(0x919492, 0.61, 0.31);
  const ink = '#243231';
  const display = dcSupply(studio, ports, 5, 'mA', 1);

  // The five holes in each column on either side of the trench share a strip.
  const board = group(scene, 2, 0, -0.82);
  shadow(board, 0, 0.012, 0, 11.8, 8.5);
  box(board, rubber, 0, 0.122, 0, 8.48, 0.205, 6.21, 0.099);
  box(board, body, 0, 0.336, 0, 8.43, 0.316, 6.16, 0.08);
  const holes = texture(2112, 715, (c, w, h) => {
    c.scale(w / 8.42, h / 2.87);
    c.translate(4.21, 1.435);
    c.fillStyle = '#f5f3e9';
    c.fillRect(-4.21, -1.435, 8.42, 2.87);
    for (let i = 0; i < 17; i++)
      for (let j = 0; j < 5; j++) {
        c.save();
        c.translate((i - 8) * pitch, (j - 2) * pitch);
        const bevel = c.createLinearGradient(0, -0.145, 0, 0.145);
        ['#817f78', '#b6b4aa', '#fffdf1'].forEach((color, n) => bevel.addColorStop(n / 2, color));
        c.fillStyle = bevel;
        c.fillRect(-0.144, -0.144, 0.288, 0.288);
        c.fillStyle = '#3b3e3a';
        c.fillRect(-0.087, -0.087, 0.174, 0.174);
        c.fillStyle = '#181a19';
        c.fillRect(-0.077, -0.077, 0.154, 0.11);
        c.fillStyle = '#938b73';
        c.fillRect(-0.063, 0.053, 0.126, 0.014);
        c.restore();
      }
  });
  const face = mat(0xffffff, 0.016, 0.56, { map: holes });
  for (const i of [-1, 1]) {
    box(board, white, 0, 0.546, i * 1.59, 8.43, 0.238, 2.942, 0.054);
    film(board, face, 0, 0.669, i * 1.59, 8.42, 2.87);
    for (let n = 1; n <= 17; n++)
      print(board, x(n) - 2, 0.675, i * 2.846, 0.33, 0.221, String(n), 0.159, ink);
    for (let j = 0; j < 10; j++)
      print(board, 3.915 * i, 0.675, z(j) + 0.82, 0.26, 0.25, 'ABCDEFGHIJ'[j], 0.147, ink);
    for (let j = 0; j < 4; j++)
      box(board, body, i * 4.222, 0.34, -2 + j * 1.38, 0.14, 0.29, 0.259, 0.027);
  }
  for (let j = -8; j <= 8; j++) box(board, silver, j * pitch, 0.498, 0, 0.145, 0.018, 0.223, 0.01);
  // Working colour bands, including the gold tolerance band.
  const tan = mat(0xcdaa7c, 0.07, 0.37);
  const bands = [black, mat(0x733716), scarlet, mat(0xea660f), amber, mat(0x407855), mat(0x25519d)];
  function resistor(parent, value, a, y, b, length) {
    const part = group(parent, a, y, b);
    const rod = (m, cx, r, len) => {
      const obj = cyl(part, m, cx, 0, 0, r, len, 32);
      obj.rotation.z = pi / 2;
    };
    rod(chrome, 0, 0.032, length);
    rod(tan, 0, 0.157, 1.09);
    for (const sign of [-1, 1]) {
      rod(tan, sign * 0.5, 0.177, 0.245);
      mesh(part, new T.SphereGeometry(0.177, 32, 18), tan, sign * 0.604, 0, 0).scale.x = 0.57;
    }
    const digits = String(value);
    [bands[+digits[0]], bands[+digits[1]], bands[digits.length - 2], brass].forEach((m, i) =>
      rod(m, [-0.5, -0.206, 0.062, 0.49][i], i === 0 || i === 3 ? 0.18 : 0.16, 0.099),
    );
    return part;
  }
  const tray = group(scene, 2, 0, 3.494);
  shadow(tray, 0, 0.01, 0, 11.6, 2.66);
  box(tray, rubber, 0, 0.113, 0, 8.48, 0.218, 1.71, 0.108);
  const slots = [],
    installed = [];
  for (const [i, n] of resistors.entries()) {
    const slot = group(tray, (i - 1.5) * 2.075, 0.2, 0);
    slot.userData.pick = 'r' + i;
    box(slot, graphite, 0, 0.035, 0, 2.025, 0.128, 1.56, 0.058);
    shadow(slot, 0, 0.111, -0.19, 1.93, 0.49);
    resistor(slot, n, 0, 0.291, -0.205, 1.854);
    print(slot, 0, 0.105, 0.355, 1.61, 0.309, n + ' Ω', 0.212);
    slots.push(box(slot, amber, 0, 0.128, 0.628, 1.14, 0.035, 0.044));
    const r = resistor(scene, n, (x(3) + x(13)) / 2, 1.021, z(2), 10 * pitch - 0.204);
    r.userData.pick = 'resistor';
    installed.push(r);
  }
  const bends = [];
  for (const [i, n] of [3, 13].entries()) {
    const a = x(n),
      b = z(2),
      dir = i ? -1 : 1;
    bends.push(
      tube(
        scene,
        chrome,
        [
          [a, 0.584, b],
          [a, 0.93, b],
          [a + dir * 0.033, 0.993, b],
          [a + dir * 0.128, 1.021, b],
        ],
        0.033,
      ),
    );
  }

  const lamp = group(scene, x(13), 0.669, -0.82);
  lamp.userData.pick = 'lamp';
  for (const k of [-1, 1]) {
    tube(
      lamp,
      chrome,
      [
        [0, -0.05, k * (1.59 - 2 * pitch)],
        [0, 0.307, k * (1.59 - 2 * pitch)],
        [0, 0.48, k * 0.201],
        [0, 1.217, k * 0.168],
      ],
      0.037,
    );
    box(lamp, silver, 0, 1.018, k * 0.168, 0.132, 0.253, 0.097);
  }
  const die = basic(0xff9d67);
  cyl(lamp, chrome, 0, 1.2, 0.11, 0.138, 0.106);
  cyl(lamp, die, 0, 1.262, 0.11, 0.096, 0.028);
  const lens = mat(0xb10b06, 0.03, 0.19, { transparent: true, opacity: 0.68, depthWrite: false });
  const profile = [
    [0, 0.614],
    [0.531, 0.614],
    [0.531, 0.743],
    [0.47, 0.743],
    [0.47, 1.38],
  ];
  for (let j = 1; j <= 24; j++)
    profile.push([0.47 * Math.cos((j * pi) / 48), 1.38 + 0.47 * Math.sin((j * pi) / 48)]);
  const dome = mesh(
    lamp,
    new T.LatheGeometry(
      profile.map((p) => new T.Vector2(...p)),
      64,
    ),
    lens,
  );
  dome.castShadow = false;
  ring(lamp, mat(0x830605, 0.08, 0.29), 0, 0.671, 0, 0.5, 0.033);
  const glow = texture(256, 256, (c) => {
    const grad = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    ['#fffada', '#ffb275', '#ff351cba', '#ff2a0c45', '#ff190600'].forEach((col, i) =>
      grad.addColorStop([0, 0.064, 0.19, 0.37, 1][i], col),
    );
    c.fillStyle = grad;
    c.fillRect(0, 0, 256, 256);
  });
  const halo = new T.Sprite(
    keep(
      new T.SpriteMaterial({
        map: glow,
        transparent: true,
        depthWrite: false,
        blending: T.AdditiveBlending,
      }),
    ),
  );
  halo.position.y = 1.45;
  halo.renderOrder = 5;
  lamp.add(halo);
  const light = new T.PointLight(0xff1a06, 0, 3.28, 1.4);
  light.position.set(0, 1.021, 0);
  lamp.add(light);
  const pads = ports.map(([a, h, b], i) => {
    const target = group(scene, a, h + (i < 2 ? 0.114 : 0.021), b);
    target.userData.pick = 'p' + i;
    const circle = ring(target, basic(0xffbf42), 0, 0, 0, i < 2 ? 0.401 : 0.194, 0.023);
    const area = cyl(
      target,
      basic(0x000000, { transparent: true, opacity: 0, depthWrite: false }),
      0,
      0.014,
      0,
      i < 2 ? 0.411 : 0.252,
      0.084,
    );
    area.castShadow = false;
    return circle;
  });
  const wires = [];
  for (const source of [0, 1])
    for (const end of [2, 3]) {
      const path = group(scene),
        m = source ? rubber : scarlet;
      const [a, h, b] = ports[source],
        [u, y, w] = ports[end];
      const lift = source ? 2.49 : 2.87;
      tube(
        path,
        m,
        [
          [a, h + 0.27, b],
          [a, h + 0.714, b],
          [a + 0.53, lift - 0.05, b],
          [a + (u - a) * 0.41, lift, (b + w) / 2],
          [u - 0.23, 1.98, w],
          [u, 1.563, w],
          [u, 1.052, w],
        ],
        0.071,
      );
      cyl(path, m, a, h + 0.19, b, 0.161, 0.451);
      for (let j = 0; j < 4; j++) ring(path, m, a, h + 0.45 + j * 0.064, b, 0.099, 0.022);
      box(path, black, u, y + 0.219, w, 0.19, 0.413, 0.192, 0.031);
      cyl(path, m, u, y + 0.449, w, 0.082, 0.118);
      path.userData.pick = 'p' + source;
      wires.push({ source, end, path });
    }
  const camera = benchCamera(host, studio, ports, pick, (mode) =>
    mode === 'led'
      ? [[x(13), 1.18, -0.82], [7, 12, 16], 2.6]
      : [[0, 0.75, 0.06], mode === 'top' ? [0, 20, 0.002] : [3, 21, 11], 1],
  );
  return {
    ...camera,
    update(s) {
      const ma = current(s),
        ratio = ma / 20;
      const resistance = s.stage === 'place' ? null : s.resistance;
      slots.forEach((slot, i) => {
        const active = resistors[i] === resistance;
        slot.visible = active;
        installed[i].visible = active;
      });
      bends.forEach((b) => (b.visible = !!resistance));
      wires.forEach(({ path, source, end }) => (path.visible = s.leads[source] === end));
      pads.forEach((p, i) => {
        p.visible = !s.power && !s.leads.includes(i) && !(i < 2 && s.leads[i] !== null);
        p.material.color.setHex(s.selected === i ? 0x42edcc : 0xffbf42);
      });
      lens.emissive.setHex(0xff1304);
      lens.emissiveIntensity = ratio * 3;
      die.color.setHex(ma ? 0xffdda2 : 0x762522);
      light.intensity = ratio * 4.8;
      halo.visible = !!ma;
      halo.scale.setScalar(1.24 + ratio * 2.26);
      halo.material.opacity = 0.27 + 0.72 * ratio;
      display(s.power, ma);
      camera.paint();
    },
  };
}
