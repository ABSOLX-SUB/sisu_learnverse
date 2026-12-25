import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { dcSupply, benchCamera } from './dc-fixture.js';
import { lampReadings } from './lamps-state.js';

const v = (...xyz) => new T.Vector3(...xyz),
  pi = Math.PI;
const ports = [
  [-1.62, 0.96, -0.42],
  [1.12, 0.96, -0.42],
  [2.68, 0.96, -0.42],
  [5.42, 0.96, -0.42],
  [-1.62, 0.96, 2.58],
  [5.42, 0.96, 2.58],
];
const supplyPorts = [
  [-3.42, 1.53, -1.31],
  [-3.42, 1.53, 1.48],
];

export function lampsView(host, pick) {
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
    scarlet,
    rubber,
    group,
    mesh,
    box,
    cyl,
    ring,
    texture,
    print,
    shadow,
    screw,
  } = studio;
  const display = dcSupply(studio, supplyPorts, 12, 'A', 2);
  const ceramic = mat(0xece6d6, 0.02, 0.27),
    panel = mat(0xb6bcb6, 0.38, 0.42),
    enamel = mat(0x164f52, 0.13, 0.36),
    copper = mat(0xd48953, 0.72, 0.26);
  const basic = (color) => keep(new T.MeshBasicMaterial({ color }));
  const ink = '#142928';
  function tube(parent, m, points, r, segments = 48) {
    return mesh(
      parent,
      new T.TubeGeometry(new T.CatmullRomCurve3(points.map((a) => v(...a))), segments, r, 10),
      m,
    );
  }
  shadow(scene, 1.9, 0.012, 0, 11.46, 11.5);
  box(scene, rubber, 1.9, 0.15, 0, 8.46, 0.28, 8.46, 0.15);
  box(scene, graphite, 1.9, 0.284, 0, 8.49, 0.27, 8.49, 0.13);
  box(scene, trim, 1.9, 0.412, 0, 8.33, 0.06, 8.33, 0.03);
  const lightTex = texture(256, 256, (c) => {
    const g = c.createRadialGradient(128, 128, 0, 128, 128, 128);
    for (const [pos, opacity] of [
      [0, 1],
      [0.12, 0.76],
      [0.38, 0.28],
      [0.63, 0.09],
      [1, 0],
    ])
      g.addColorStop(pos, 'rgba(255,255,255,' + opacity + ')');
    c.fillStyle = g;
    c.fillRect(0, 0, 256, 256);
  });
  function bulb(x, watts) {
    const lamp = group(scene, x, 0, -2);
    lamp.userData.pick = 'lamps';
    box(lamp, panel, 0, 0.47, -0.05, 4, 0.104, 4.03, 0.095);
    for (const a of [-1, 1])
      for (const b of [-1, 1]) screw(lamp, a * 1.76, 0.532, b * 1.78 - 0.05, 0.073);
    print(
      lamp,
      0,
      0.533,
      -1.66,
      2.75,
      0.35,
      watts === 6 ? 'L1    /    6 V    6 W' : 'L2    /    6 V    3 W',
      0.237,
      ink,
    );
    shadow(lamp, 0, 0.534, -0.06, 3.55, 3.55);
    for (const [y, r, h, m] of [
      [0.61, 1.12, 0.15, ceramic],
      [0.71, 1.01, 0.12, ceramic],
      [0.86, 0.84, 0.23, ceramic],
      [1.1, 0.74, 0.28, ceramic],
      [1.31, 0.78, 0.14, ceramic],
      [1.38, 0.63, 0.055, black],
      [1.51, 0.5, 0.26, brass],
      [1.64, 0.46, 0.05, chrome],
    ]) {
      cyl(lamp, m, 0, y, 0, r, h, 64);
      ring(lamp, m, 0, y + h / 2, 0, r - 0.029, 0.032);
    }
    for (const sign of [-1, 1]) screw(lamp, sign * 0.93, 0.79, 0, 0.075);
    for (let j = 0; j < 3; j++) ring(lamp, brass, 0, 1.44 + j * 0.082, 0, 0.51, 0.036);
    const glass = mat(0xaac4c5, 0.18, 0.11, {
      transparent: true,
      opacity: 0.14,
      depthWrite: false,
      side: T.DoubleSide,
      envMapIntensity: 1.52,
    });
    const profile = new T.SplineCurve(
      [
        [0.44, 1.61],
        [0.485, 1.77],
        [0.52, 2.03],
        [0.73, 2.39],
        [1, 2.76],
        [1.084, 3.14],
        [1.04, 3.52],
        [0.82, 3.86],
        [0.49, 4.09],
        [0, 4.2],
      ].map((p) => new T.Vector2(...p)),
    );
    const shell = mesh(lamp, new T.LatheGeometry(profile.getPoints(56), 72), glass);
    shell.castShadow = false;
    shell.receiveShadow = false;
    // Grazing reflections and highlights from the rectangular softboxes.
    const rim = mesh(
      lamp,
      shell.geometry,
      keep(
        new T.ShaderMaterial({
          transparent: true,
          depthWrite: false,
          vertexShader: `varying vec3 n;
      void main(){n=normalize(normalMatrix*normal);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}`,
          fragmentShader: `varying vec3 n;
      void main(){
        vec3 unitN=normalize(n);
        float rim=pow(1.0-abs(unitN.z),3.4);
        vec2 uv=unitN.xy;
        float left=length((uv-vec2(-.51,.52))*vec2(1.0,.5));
        float right=length((uv-vec2(.75,.18))*vec2(1.0,.22));
        float shine=.55*(1.0-smoothstep(.062,.113,left))+.31*(1.0-smoothstep(.022,.046,right));
        gl_FragColor=vec4(.94,.97,1.0,.62*rim+shine);
      }`,
        }),
      ),
    );
    rim.castShadow = false;
    rim.receiveShadow = false;
    const stem = mat(0xc1d2cd, 0.35, 0.23, { transparent: true, opacity: 0.55, depthWrite: false });
    cyl(lamp, stem, 0, 2.02, 0, 0.19, 0.79);
    mesh(lamp, new T.SphereGeometry(0.22, 24, 16), stem, 0, 2.4, 0);
    for (const side of [-1, 1]) {
      tube(
        lamp,
        chrome,
        [
          [side * 0.09, 1.67, 0],
          [side * 0.115, 2.35, 0],
          [side * 0.48, 2.77, 0],
          [side * 0.58, 3.18, 0],
        ],
        0.021,
      );
    }
    const hot = basic(0xffe0a1);
    const coil = Array.from({ length: 161 }, (_, i) => {
      const u = i / 160;
      return [
        (u - 0.5) * 1.16,
        3.18 - 0.16 * Math.sin(pi * u) + 0.054 * Math.sin(32 * pi * u),
        0.054 * Math.cos(32 * pi * u),
      ];
    });
    tube(lamp, hot, coil, 0.022, 256);
    const glow = new T.Sprite(
      keep(
        new T.SpriteMaterial({
          map: lightTex,
          transparent: true,
          depthWrite: false,
          blending: T.AdditiveBlending,
        }),
      ),
    );
    lamp.add(glow);
    glow.position.set(0, 3.1, 0);
    const source = new T.PointLight(0xffb448, 0, 5.3, 1.65);
    lamp.add(source);
    source.position.set(0, 3.1, 0);
    const lcd = group(lamp, 0, 0.56, 1.56);
    box(lcd, black, 0, 0, 0, 1.81, 0.136, 0.62, 0.052);
    const screen = texture(416, 116, () => {});
    const screenMat = basic(0xffffff);
    screenMat.map = screen;
    studio.film(lcd, screenMat, 0, 0.072, 0, 1.65, 0.465);
    return (voltage) => {
      const ratio = voltage / 6;
      const intensity = Math.min(2, ratio ** 3) * (watts / 6);
      const over = voltage > 6.001;
      source.intensity = intensity * 5.4;
      glow.scale.setScalar(2.4 + intensity * 2.05);
      glow.material.color.setHex(over ? 0xffedbb : 0xffbd61);
      glow.material.opacity = Math.min(0.9, 0.78 * intensity);
      hot.color.setHex(!ratio ? 0x433b31 : ratio < 0.85 ? 0xff8a35 : 0xfff4d9);
      glass.emissive.setHex(0xffaf40);
      glass.emissiveIntensity = intensity * 0.6;
      const c = screen.image.getContext('2d');
      c.fillStyle = '#101918';
      c.fillRect(0, 0, 416, 116);
      c.fillStyle = over ? '#ff8169' : ratio === 1 ? '#80ffd2' : '#ffcc71';
      c.textAlign = 'center';
      c.font = 'bold 91px monospace';
      c.fillText(voltage.toFixed(2) + ' V', 208, 91);
      screen.needsUpdate = true;
    };
  }
  const lamps = [bulb(-0.25, 6), bulb(4.05, 3)];
  // Wire-wound variable shunt, graduated in two-ohm increments.
  const shunt = group(scene, 1.9, 0, 2.57);
  box(shunt, enamel, 0, 0.47, 0, 8.27, 0.11, 3, 0.075);
  for (const side of [-1, 1]) {
    for (const z of [-1.24, 1.24]) screw(shunt, side * 3.88, 0.545, z, 0.078);
    box(shunt, ceramic, side * 2.53, 0.882, 0, 0.37, 0.73, 1.04, 0.069);
    box(shunt, brass, side * 2.53, 1.296, 0, 0.23, 0.21, 0.39, 0.037);
  }
  cyl(shunt, ceramic, 0, 0.951, 0, 0.352, 4.9, 64).rotation.z = pi / 2;
  for (let i = 0; i < 78; i++)
    ring(shunt, copper, i * 0.059 - 2.27, 0.952, 0, 0.361, 0.026).rotation.set(0, pi / 2, 0);
  cyl(shunt, chrome, 0, 1.45, 0, 0.068, 5.18).rotation.z = pi / 2;
  const slider = group(shunt);
  box(slider, brass, 0, 1.404, 0, 0.28, 0.26, 0.53, 0.025);
  box(slider, black, 0, 1.601, 0, 0.46, 0.21, 0.6, 0.057);
  box(slider, amber, 0, 1.709, 0, 0.074, 0.019, 0.56);
  for (let i = 0; i <= 10; i++) {
    const tick = group(shunt, -2.18 + i * 0.436, 0, 0);
    tick.userData.pick = 'r' + i;
    box(tick, ceramic, 0, 0.538, 0.712, 0.022, 0.018, 0.149);
    print(tick, 0, 0.541, 0.97, 0.41, 0.278, String(4 + 2 * i), 0.195);
  }
  print(shunt, 0, 0.535, 1.286, 4.97, 0.21, 'R   /   4 – 24 Ω      •      VARIABLE SHUNT', 0.159);
  const plug = (p, m, [x, y, z], size) => {
    cyl(p, m, x, y + 0.23, z, size, 0.54);
    for (let i = 0; i < 4; i++) ring(p, m, x, y + 0.48 + i * 0.046, z, size * 0.66, 0.019);
  };
  const teal = mat(0x059d9a),
    blue = mat(0x386dcf);
  function wire(m, points) {
    const p = group(scene);
    tube(p, m, points, 0.074);
    for (const a of [points[0], points.at(-1)]) plug(p, m, [a[0], a[1] - 0.5, a[2]], 0.145);
    return p;
  }
  // Rear terminals carry the fixed series loop. The front jacks accept the shunt leads.
  for (const [x, y, z] of ports.slice(0, 4)) {
    cyl(scene, black, x, 0.62, z - 0.78, 0.21, 0.2);
    ring(scene, brass, x, 0.72, z - 0.78, 0.139, 0.04);
  }
  wire(scarlet, [
    [-3.42, 2.03, -1.31],
    [-3.35, 2.45, -1.31],
    [-2.6, 2.72, -1.56],
    [-1.84, 2.29, -1.45],
    [-1.62, 1.22, -1.2],
  ]);
  wire(teal, [
    [1.12, 1.22, -1.2],
    [1.2, 1.71, -1.2],
    [1.92, 2, -1.4],
    [2.6, 1.71, -1.2],
    [2.68, 1.22, -1.2],
  ]);
  wire(rubber, [
    [-3.42, 2.03, 1.48],
    [-3.42, 2.41, 1.54],
    [-2.69, 2.47, 2.77],
    [-2.5, 0.68, 4.54],
    [-0.66, 0.102, 4.96],
    [4.6, 0.105, 4.82],
    [6.43, 0.132, 4],
    [6.69, 0.136, 0.64],
    [6.5, 0.561, -1.15],
    [5.62, 1.913, -1.21],
    [5.42, 1.22, -1.2],
  ]);
  ports.forEach(([x, y, z], i) => {
    const p = group(scene, x, y, z);
    p.userData.pick = 'p' + i;
    cyl(p, black, 0, -0.342, 0, 0.278, 0.171, 6);
    cyl(p, brass, 0, -0.167, 0, 0.211, 0.246);
    ring(p, brass, 0, -0.03, 0, 0.175, 0.038);
    cyl(p, edge, 0, -0.033, 0, 0.124, 0.015);
    print(
      p,
      0,
      -0.415,
      i < 4 ? 0.32 : 0.445,
      0.32,
      0.278,
      'ABCDEF'[i],
      0.226,
      i < 4 ? ink : '#fff',
    );
  });
  const leads = [];
  for (const source of [4, 5])
    for (const end of [2, 3]) {
      const x = ports[source][0],
        u = ports[end][0];
      const peak = source === 4 ? 1.83 : 2.08;
      const path = wire(source === 4 ? amber : blue, [
        [x, 1.46, 2.58],
        [x, peak, 2.23],
        [(x + u) * 0.5, peak, source === 4 ? 1.86 : 1.49],
        [u, peak, 0.01],
        [u, 1.46, -0.42],
      ]);
      path.userData.pick = 'p' + source;
      leads.push({ path, source, end });
    }
  const camera = benchCamera(host, studio, ports, pick, (mode) =>
    mode === 'lamps'
      ? [[1.9, 2, -1.84], [2, 6, 19], 1.53]
      : [[0, 1, 0], mode === 'top' ? [0, 20, 0.002] : [2.9, 16, 14], 1],
  );
  // A drag along the rail controls the same detents as the keyboard slider.
  const { canvas, cam } = studio;
  const pointer = new T.Raycaster();
  const rail = new T.Plane(v(0, 1, 0), -1.6);
  let drag = null,
    enabled = false;
  function aim(e) {
    const b = canvas.getBoundingClientRect();
    pointer.setFromCamera(
      { x: (2 * (e.clientX - b.left)) / b.width - 1, y: 1 - (2 * (e.clientY - b.top)) / b.height },
      cam,
    );
  }
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!enabled || !e.isPrimary || e.button !== 0) return;
      aim(e);
      if (!pointer.intersectObject(slider, true).length) return;
      drag = e.pointerId;
      canvas.setPointerCapture(drag);
      e.stopImmediatePropagation();
    },
    true,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (e.pointerId !== drag) return;
      e.stopImmediatePropagation();
      aim(e);
      const pt = pointer.ray.intersectPlane(rail, v());
      if (pt) pick('r' + T.MathUtils.clamp(Math.round((pt.x - 1.9 + 2.18) / 0.436), 0, 10));
    },
    true,
  );
  for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(
      name,
      (e) => {
        if (e.pointerId === drag) {
          drag = null;
          e.stopImmediatePropagation();
        }
      },
      true,
    );
  return {
    ...camera,
    update(s) {
      const { v1, v2, current } = lampReadings(s);
      enabled = s.stage === 'tune' || (s.stage === 'demo' && s.leads.includes(2));
      display(s.power, current);
      lamps[0](v1);
      lamps[1](v2);
      slider.position.x = -2.18 + (s.resistance - 4) * 0.218;
      leads.forEach(({ path, source, end }) => (path.visible = s.leads[source - 4] === end));
      camera.paint();
    },
  };
}
