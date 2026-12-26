import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { meterBody, meterProbes } from './meter-fixture.js';
import { drawMeter } from './meter-display.js';
import { reading, testing } from './transistor-state.js';
export function transistorBench(host, pick) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    mat,
    mesh,
    group,
    box,
    cyl,
    ring,
    print,
    film,
    texture,
    keep,
    shadow,
    screw,
    black,
    graphite,
    trim,
    edge,
    chrome,
    brass,
    amber,
    pcb,
  } = studio;
  const meter = meterBody(studio);
  box(meter, black, 0, 1.39, -2.19, 4.91, 0.2, 3.25, 0.1);
  box(meter, trim, 0, 1.47, -2.19, 4.7, 0.09, 2.91, 0.04);
  const lcd = texture(1024, 520, () => {});
  film(
    meter,
    keep(new T.MeshBasicMaterial({ map: lcd })),
    0,
    1.52,
    -2.19,
    4.53,
    2.72,
  ).userData.pick = 'scale';
  print(meter, -1.51, 1.378, -0.34, 1.55, 0.24, 'SISU   82 B', 0.19, '#ffbd39');
  print(meter, 1.47, 1.378, -0.34, 1.8, 0.24, 'TRUE RMS', 0.15);
  const dial = group(meter, 0, 1.38, 1.27);
  cyl(dial, edge, 0, 0.04, 0, 1.09, 0.08);
  cyl(dial, trim, 0, 0.185, 0, 0.96, 0.28);
  ring(dial, graphite, 0, 0.32, 0, 0.89, 0.04);
  for (let i = 0; i < 60; i++) {
    const a = (i * Math.PI) / 30,
      x = Math.sin(a),
      z = -Math.cos(a);
    box(dial, black, 0.947 * x, 0.17, 0.947 * z, 0.05, 0.24, 0.05, 0.014).rotation.y = -a;
    if (i % 2 === 0)
      box(
        dial,
        i ? chrome : amber,
        x * 1.15,
        0.01,
        z * 1.15,
        0.024,
        0.01,
        i % 6 ? 0.06 : 0.135,
      ).rotation.y = -a;
  }
  box(dial, black, 0, 0.4, 0, 0.58, 0.38, 1.82, 0.13);
  box(dial, amber, 0, 0.598, -0.58, 0.115, 0.02, 0.48, 0.01);
  print(dial, 0, 0.01, -1.42, 1.2, 0.235, 'DIODE', 0.19, '#ffba32');
  for (const [x, z, label] of [
    [-1.4, -0.73, 'V ⎓'],
    [1.4, -0.73, 'Ω'],
    [-1.58, 0.06, 'V ~'],
    [1.58, 0.06, 'Hz'],
    [-1.4, 0.74, 'OFF'],
    [1.4, 0.74, 'mA'],
  ])
    print(dial, x, 0.01, z, 0.7, 0.22, label, 0.18);
  const jig = group(scene, 3.08, 0, -0.55);
  const pins = [-1.35, 0, 1.35];
  shadow(jig, 0, 0.007, 0, 8.2, 10);
  box(jig, black, 0, 0.126, 0, 5.37, 0.24, 7.07, 0.115);
  box(jig, chrome, 0, 0.234, 0, 5.29, 0.065, 6.99, 0.027);
  box(jig, pcb, 0, 0.285, 0, 5.19, 0.09, 6.89, 0.04);
  const silk = mat(0xbdd5c7),
    mask = mat(0x128269, 0.34, 0.39);
  for (const sign of [-1, 1]) {
    for (const k of [-1, 1]) screw(jig, sign * 2.27, 0.343, k * 3.11, 0.136);
    box(jig, silk, sign * 2.47, 0.334, 0, 0.018, 0.005, 5.68);
    box(jig, silk, 0, 0.334, sign * 3.31, 3.95, 0.005, 0.018);
    for (let i = 0; i < 7; i++)
      ring(jig, brass, sign * 1.81, 0.338, -2.4 + i * 0.225, 0.049, 0.016);
    for (let i = 0; i < 4; i++)
      box(jig, mask, sign * (1.82 + i * 0.07), 0.335, 0.72, 0.029, 0.006, 2.7);
  }
  print(jig, -1.69, 0.338, -2.83, 0.6, 0.31, 'Q1', 0.214);
  print(jig, 0, 0.338, 3, 3.96, 0.26, 'SISU     /     ET   3.4.1      REV. 01', 0.179);
  box(jig, silk, 0, 0.336, 2.68, 3.55, 0.007, 0.017);
  // Rounded back rests in the cradle. The flat, marked face is up.
  box(jig, edge, 0, 0.44, -1.64, 2.82, 0.21, 1.99, 0.08);
  const shape = new T.Shape();
  shape.moveTo(-1.21, 0);
  shape.lineTo(1.21, 0);
  shape.lineTo(1.21, -0.34);
  shape.bezierCurveTo(0.99, -1.57, -0.99, -1.57, -1.21, -0.34);
  shape.closePath();
  mesh(
    jig,
    new T.ExtrudeGeometry(shape, {
      depth: 1.67,
      bevelThickness: 0.046,
      bevelSize: 0.046,
      bevelSegments: 4,
    }),
    graphite,
    0,
    1.72,
    -2.48,
  );
  cyl(jig, black, -0.95, 1.768, -2.2, 0.083, 0.008);
  const labels = ['BC547B', 'PNP', 'QX'].map((text) =>
    print(jig, 0, 1.773, -1.78, 2.07, 0.46, text, 0.39),
  );
  print(jig, 0, 1.774, -1.26, 1.5, 0.25, 'H  4  2  8', 0.18, '#abb5ba');
  const markings = [],
    halos = [];
  for (const [i, x] of pins.entries()) {
    const lead = group(jig, x, 0, 1);
    lead.userData.pick = 'pin' + (i + 1);
    const start = x * 0.59;
    box(jig, chrome, start, 1.165, -0.514, 0.166, 0.09, 0.65, 0.019);
    const path = new T.CatmullRomCurve3([
      new T.Vector3(start, 1.165, -0.3),
      new T.Vector3(start, 1.15, -0.12),
      new T.Vector3(x, 0.69, 0.4),
      new T.Vector3(x, 0.54, 0.88),
    ]);
    mesh(jig, new T.TubeGeometry(path, 24, 0.065, 10), chrome);
    cyl(lead, edge, 0, 0.396, 0, 0.383, 0.125);
    cyl(lead, brass, 0, 0.504, 0, 0.316, 0.16);
    cyl(lead, chrome, 0, 0.59, 0, 0.224, 0.07);
    ring(lead, brass, 0, 0.605, 0, 0.254, 0.024);
    const halo = keep(new T.MeshBasicMaterial());
    ring(lead, halo, 0, 0.36, 0, 0.441, 0.033);
    halos.push(halo);
    print(lead, 0.53, 0.341, 0.53, 0.48, 0.49, String(i + 1), 0.38);
    markings.push(print(lead, 0.53, 0.34, 1.04, 0.49, 0.32, 'CBE'[i], 0.26, '#ffcf67'));
  }
  return meterProbes(host, studio, meter, pick, {
    pins,
    first: 0.45,
    park: -1.25,
    parkOffset: 2.19,
    boardZ: -0.55,
    boardZoom: 1.45,
    label: 'V +',
    canDrag: testing,
    update(s) {
      labels.forEach((o, i) => (o.visible = i === s.sample));
      markings.forEach((o, i) => {
        o.visible = ['verify', 'compare', 'fault', 'won', 'free'].includes(s.stage);
        halos[i].color.setHex(
          s.tips[1] === i + 1 ? 0xff594c : s.tips[0] === i + 1 ? 0x9cb1cc : 0x7bc6ac,
        );
      });
      drawMeter(lcd, s.moving ? null : reading(s), 'DIODE');
    },
  });
}
