import { meterBody, meterProbes } from './meter-fixture.js';
import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { face, angle } from './ohms-scale.js';
import { ranges, names } from './ohms-state.js';

const pi = Math.PI;
const angles = [-1.12, -0.38, 0.38, 1.12];
export function analogueMeter(studio) {
  const {
    group,
    box,
    cyl,
    ring,
    shadow,
    print,
    keep,
    film,
    mat,
    texture,
    screw,
    edge,
    black,
    graphite,
    chrome,
    trim,
    paper,
    amber,
    scarlet,
  } = studio;
  const meter = meterBody(studio);
  box(meter, black, 0, 1.39, -2.19, 4.91, 0.2, 3.25, 0.1);
  box(meter, trim, 0, 1.465, -2.19, 4.77, 0.11, 2.91, 0.05);
  const dial = group(meter, 0, 1.53, -2.19);
  dial.userData.pick = 'scale';
  film(
    dial,
    keep(new T.MeshBasicMaterial({ map: texture(1600, 896, (c) => face(c)) })),
    0,
    0,
    0,
    4.6,
    2.576,
  );
  const needle = group(dial, 0, 0.028, 1.058);
  box(needle, edge, 0, 0, -0.99, 0.021, 0.013, 1.98);
  box(needle, scarlet, 0, 0, -1.79, 0.028, 0.017, 0.32);
  cyl(needle, black, 0, 0.02, 0, 0.23, 0.04);
  cyl(needle, trim, 0, 0.05, 0, 0.16, 0.04);
  screw(needle, 0, 0.074, 0, 0.079);
  const glare = texture(1024, 512, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, w, h * 0.6);
    for (const [x, a] of [
      [0, 0.64],
      [0.12, 0.4],
      [0.121, 0.13],
      [0.21, 0.08],
      [0.22, 0.43],
      [0.23, 0.14],
      [0.73, 0.12],
      [0.74, 0.38],
      [0.85, 0.11],
      [1, 0.34],
    ])
      g.addColorStop(x, 'rgba(255,255,255,' + a + ')');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
  });
  const glass = film(
    dial,
    mat(0xedfaff, 0.18, 0.22, { map: glare, transparent: true, opacity: 0.26, depthWrite: false }),
    0,
    0.15,
    0,
    4.61,
    2.61,
  );
  glass.receiveShadow = false;
  print(
    meter,
    0,
    1.38,
    -0.36,
    4.5,
    0.31,
    'SISU    /    ANALOGUE   OHMMETER      •      MR-20',
    0.153,
  );
  // Range selector and knurled zero adjuster
  const selector = group(meter, -0.55, 1.392, 1.26);
  selector.userData.pick = 'range';
  shadow(selector, 0, 0.003, 0, 2.82, 2.82);
  cyl(selector, edge, 0, 0.035, 0, 1.11, 0.07, 72);
  ring(selector, trim, 0, 0.08, 0, 1.04, 0.035);
  function knob(p, r) {
    const k = group(p);
    cyl(k, black, 0, 0.2 * r, 0, r, 0.4 * r, 72);
    cyl(k, trim, 0, 0.4 * r, 0, r * 0.932, 0.06 * r, 72);
    for (let i = 0; i < 40; i++) {
      const a = (i * pi) / 20;
      box(
        k,
        graphite,
        Math.sin(a) * r,
        0.21 * r,
        Math.cos(a) * r,
        0.069 * r,
        0.32 * r,
        0.045 * r,
      ).rotation.y = a;
    }
    return k;
  }
  const rotary = knob(selector, 0.9);
  box(rotary, black, 0, 0.456, 0, 0.53, 0.39, 1.86, 0.115);
  box(rotary, amber, 0, 0.654, -0.54, 0.089, 0.018, 0.583, 0.008);
  for (let i = 0; i < 4; i++) {
    const a = angles[i];
    const label = print(
      selector,
      1.415 * Math.sin(a),
      0.024,
      -1.366 * Math.cos(a),
      0.56,
      0.23,
      '×' + (i === 3 ? '1k' : ranges[i]),
      0.166,
      '#ffc452',
    );
    label.userData.pick = 'r' + i;
    box(
      selector,
      paper,
      1.16 * Math.sin(a),
      0.01,
      -1.16 * Math.cos(a),
      0.024,
      0.02,
      0.108,
    ).rotation.y = -a;
  }
  const adjust = group(meter, 1.57, 1.43, 1.23);
  adjust.userData.pick = 'trim';
  cyl(adjust, edge, 0, 0, 0, 0.51, 0.107);
  ring(adjust, chrome, 0, 0.05, 0, 0.45, 0.025);
  const trimKnob = knob(adjust, 0.369);
  box(trimKnob, paper, 0, 0.17, -0.217, 0.05, 0.018, 0.211);
  print(adjust, 0, 0.01, -0.717, 1.2, 0.23, '0 Ω ADJ', 0.16);
  print(adjust, 0, 0.01, 0.7, 1.17, 0.23, '−    •    +', 0.2);
  print(meter, 0, 1.379, 3.28, 1.45, 0.24, 'Ω   ONLY', 0.154, '#ffc452');
  print(meter, 0, 1.379, 3.54, 1.73, 0.19, 'INTERNAL CELL', 0.127);
  return { meter, rotary, trimKnob, needle };
}

export function ohmsView(host, onPick) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    group,
    shadow,
    box,
    black,
    pcb,
    texture,
    film,
    mat,
    screw,
    mesh,
    cyl,
    chrome,
    ring,
    brass,
    scarlet,
  } = studio;
  const { meter, rotary, trimKnob, needle } = analogueMeter(studio);
  const jig = group(scene, 3.08, 0, -1.3);
  shadow(jig, 0, 0.01, 0, 6.84, 7.4);
  box(jig, black, 0, 0.122, 0, 4.45, 0.234, 5.22, 0.095);
  box(jig, pcb, 0, 0.28, 0, 4.34, 0.1, 5.11, 0.05);
  const silk = texture(1032, 1224, (c, w, h) => {
    c.scale(w / 4.3, h / 5.1);
    c.translate(2.15, 2.55);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.strokeStyle = '#d1e6dc';
    c.lineWidth = 0.012;
    function text(str, x, z, size = 0.13) {
      c.fillStyle = '#e7ece4';
      c.font = 'bold ' + size + 'px monospace';
      c.fillText(str, x, z);
    }
    text('SISU   •   R / 03', 0, -2.18, 0.195);
    text('ISOLATED     /     PASSIVE', 0, 2.21);
    c.strokeRect(-2.08, -2.48, 4.16, 4.96);
    for (const z of [-0.69, 0.69]) {
      c.fillStyle = '#afc4a969';
      c.fillRect(-1.77, z, 3.54, 0.008);
    }
    for (let i = 0; i < 3; i++) {
      const z = (i - 1) * 1.37;
      c.strokeStyle = '#bde9d899';
      c.strokeRect(-0.881, z - 0.252, 1.762, 0.504);
      text('R' + (i + 1) + '   /   ' + names[i], 0, z - 0.428, 0.177);
      for (const k of [-1, 1]) {
        c.fillStyle = '#517868';
        c.fillRect(k * 0.88, z - 0.075, k * 0.62, 0.15);
        c.beginPath();
        c.arc(k * 1.435, z, 0.305, 0, pi * 2);
        c.stroke();
        for (const side of [-1, 1]) {
          c.fillStyle = '#285e4d';
          c.beginPath();
          c.moveTo(k * 1.38, z);
          c.lineTo(k * 1.38, z + side * 0.38);
          c.lineTo(k * 1.28, z + side * 0.49);
          c.lineTo(k * 0.76, z + side * 0.49);
          c.strokeStyle = '#396955';
          c.lineWidth = 0.058;
          c.stroke();
          c.strokeStyle = '#d7aa57';
          c.lineWidth = 0.018;
          c.beginPath();
          c.arc(k * 0.76, z + side * 0.49, 0.042, 0, pi * 2);
          c.fillStyle = '#142423';
          c.fill();
          c.stroke();
        }
        c.strokeStyle = '#bde9d899';
        c.lineWidth = 0.012;
        c.fillStyle = '#a3bfb160';
        for (let j = -3; j < 4; j++) c.fillRect(k * 1.906 - 0.047, z + 0.12 * j, 0.094, 0.04);
      }
    }
  });
  film(jig, mat(0xffffff, 0.05, 0.48, { map: silk, transparent: true }), 0, 0.334, 0, 4.3, 5.1);
  for (const x of [-1.89, 1.89])
    for (const z of [-2.237, 2.237]) {
      cyl(jig, brass, x, 0.35, z, 0.165, 0.044);
      screw(jig, x, 0.384, z, 0.116);
    }
  const sample = mat(0xcaa77a, 0.04, 0.42),
    violet = mat(0x793476),
    yellow = mat(0xf7be05);
  for (let i = 0; i < 3; i++) {
    const z = (i - 1) * 1.37;
    const R = group(jig, 0, 0.564, z);
    R.userData.pick = 's' + i;
    shadow(R, 0, -0.222, 0, 2.917, 0.763);
    const shaft = (m, x, r, len) => {
      const obj = cyl(R, m, x, 0, 0, r, len);
      obj.rotation.z = pi / 2;
      return obj;
    };
    shaft(chrome, 0, 0.035, 2.87);
    shaft(sample, 0, 0.171, 1.31);
    for (const k of [-1, 1]) {
      shaft(sample, k * 0.568, 0.193, 0.218);
      mesh(R, new T.SphereGeometry(0.194, 36, 20), sample, k * 0.659, 0, 0).scale.x = 0.65;
      const contact = group(R, k * 1.435, -0.227, 0);
      contact.userData.pick = 'p' + (2 * i + (k === 1 ? 1 : 0));
      cyl(contact, brass, 0, 0.028, 0, 0.249, 0.04);
      cyl(contact, chrome, 0, 0.133, 0, 0.173, 0.202);
      ring(contact, brass, 0, 0.24, 0, 0.123, 0.042);
      cyl(contact, brass, 0, 0.253, 0, 0.099, 0.055);
    }
    [yellow, violet, [mat(0x774128), scarlet, mat(0xfa6317)][i], brass].forEach((m, j) =>
      shaft(m, [-0.577, -0.24, 0.075, 0.554][j], j === 0 || j === 3 ? 0.196 : 0.174, 0.108),
    );
  }
  return meterProbes(host, studio, meter, onPick, {
    canDrag: (s) => s.zero === 10 && ['probe', 'demo', 'won'].includes(s.stage),
    update(s) {
      rotary.rotation.y = -angles[ranges.indexOf(s.range)];
      trimKnob.rotation.y = 1.9 - 0.38 * s.zero;
    },
    paint(f) {
      needle.rotation.y = -angle(f);
    },
  });
}
