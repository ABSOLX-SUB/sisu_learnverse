import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { meterBody, meterProbes } from './meter-fixture.js';
import { canProbe, circuit, rows } from './fault-state.js';
const pi = Math.PI,
  first = -1.65,
  pitch = 1.25;

// Seven-segment glass, including the unlit segments and the scale below the digits.
function drawMeter(tex, volts, ohms = false) {
  const c = tex.image.getContext('2d');
  const grad = c.createLinearGradient(0, 0, 300, 520);
  grad.addColorStop(0, '#89988a');
  grad.addColorStop(0.17, '#becbb4');
  grad.addColorStop(1, '#aab9a0');
  c.fillStyle = grad;
  c.fillRect(0, 0, 1024, 520);
  const ink = '#1c2924';
  c.fillStyle = ink;
  c.font = 'bold 42px monospace';
  c.fillText(ohms ? 'RES    AUTO' : 'DC     AUTO', 55, 71);
  c.fillText(ohms ? '20 Ω' : '20 V', 815, 71);
  c.font = 'bold 98px Arial';
  c.fillText(ohms ? 'Ω' : 'V', 842, 336);
  const digits =
    volts === Infinity
      ? ' OL'
      : volts === null
        ? '---'
        : Math.abs(volts).toFixed(2).replace('.', '');
  c.save();
  c.transform(1, 0, -0.075, 1, 0, 0);
  if (volts < 0) c.fillRect(76, 218, 109, 32);
  for (let i = 0; i < 3; i++) {
    const x = 222 + i * 203;
    const on =
      digits[i] === 'O'
        ? 63
        : digits[i] === 'L'
          ? 56
          : digits[i] === ' '
            ? 0
            : digits[i] === '-'
              ? 64
              : [63, 6, 91, 79, 102, 109, 125, 7, 127, 111][Number(digits[i])];
    function segment(n, u, v, a = 0) {
      c.save();
      c.translate(x + u, 234 + v);
      c.rotate(a);
      c.fillStyle = on & (1 << n) ? ink : '#33463114';
      c.beginPath();
      for (const [dx, dy] of [
        [-63, 0],
        [-47, -16],
        [47, -16],
        [63, 0],
        [47, 16],
        [-47, 16],
      ])
        c.lineTo(dx, dy);
      c.closePath();
      c.fill();
      c.restore();
    }
    segment(0, 0, -130);
    segment(1, 66, -65, pi / 2);
    segment(2, 66, 65, pi / 2);
    segment(3, 0, 130);
    segment(4, -66, 65, pi / 2);
    segment(5, -66, -65, pi / 2);
    segment(6, 0, 0);
  }
  c.restore();
  c.fillStyle = ink;
  if (Number.isFinite(volts)) c.fillRect(302, 342, 33, 33);
  c.font = 'bold 30px monospace';
  for (let i = 0; i <= 40; i++) {
    const x = 60 + i * 22;
    c.fillStyle = i <= Math.abs(volts) * 2 && Number.isFinite(volts) ? ink : '#33463119';
    c.fillRect(x, 408, 14, 24);
    c.fillStyle = ink;
    c.fillRect(x, 438, 3, i % 10 ? 7 : 16);
    if (i % 10 === 0) c.fillText(i / 2, x - 7, 492);
  }
  c.fillStyle = '#fff1';
  c.beginPath();
  c.moveTo(0, 0);
  c.lineTo(580, 0);
  c.lineTo(95, 520);
  c.lineTo(0, 520);
  c.fill();
  tex.needsUpdate = true;
}
export function faultView(host, onPick, exam = false) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    mat,
    group,
    keep,
    mesh,
    box,
    cyl,
    ring,
    film,
    print,
    texture,
    shadow,
    screw,
    black,
    graphite,
    trim,
    edge,
    amber,
    paper,
    brass,
    chrome,
  } = studio;
  const meter = exam
    ? meterBody(studio, mat(0xf2b22e), mat(0x8f5511))
    : meterBody(studio, mat(0xe75d29), mat(0x7a291a));
  box(meter, black, 0, 1.39, -2.19, 4.91, 0.2, 3.25, 0.1);
  box(meter, trim, 0, 1.47, -2.19, 4.7, 0.09, 2.91, 0.04);
  function display(parent, x, y, z, w, h, width, height) {
    const tex = texture(width, height, () => {});
    film(parent, keep(new T.MeshBasicMaterial({ map: tex })), x, y, z, w, h).userData.pick =
      parent === meter ? 'scale' : 'board';
    return tex;
  }
  const lcd = display(meter, 0, 1.52, -2.19, 4.53, 2.72, 1024, 520);
  print(
    meter,
    0,
    1.38,
    -0.36,
    4.55,
    0.31,
    exam
      ? 'SISU    /    DIGITAL   MULTIMETER     •     DM-20'
      : 'SISU    /    DIGITAL   VOLTMETER     •     DV-20',
    0.153,
  );
  // Range selector
  const selector = group(meter, -0.55, 1.392, 1.26);
  selector.userData.pick = 'scale';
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
  rotary.rotation.y = 0.38;
  box(rotary, black, 0, 0.456, 0, 0.53, 0.39, 1.86, 0.115);
  box(rotary, amber, 0, 0.654, -0.54, 0.089, 0.018, 0.583, 0.008);
  for (let i = 0; i < 4; i++) {
    const a = [-1.12, -0.38, 0.38, 1.12][i];
    print(
      selector,
      1.415 * Math.sin(a),
      0.024,
      -1.366 * Math.cos(a),
      0.56,
      0.23,
      ['OFF', 'V DC', 'V AC', 'Ω'][i],
      0.166,
      '#ffc452',
    );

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

  for (let i = 0; i < 8; i++)
    box(meter, edge, 1.61, 1.376, 0.65 + i * 0.129, 0.82, 0.04, 0.06, 0.02);
  print(meter, 1.61, 1.38, 1.84, 1.26, 0.24, '20 V  MAX', 0.16, '#ffbc6a');
  print(meter, 0, 1.38, 3.33, 1.55, 0.25, exam ? 'V    /    Ω' : 'DC   VOLTS', 0.16);
  const jig = group(scene, 3.08, 0, 0);
  shadow(jig, 0, 0.01, 0, 7.7, 10.8);
  box(jig, black, 0, 0.122, 0, 5.33, 0.234, 8.02, 0.12);
  box(jig, mat(exam ? 0x144569 : 0x12574f), 0, 0.28, 0, 5.21, 0.1, 7.91, 0.05);
  const traces = [];
  const silk = texture(1040, 1580, (c) => {
    c.scale(200, 200);
    c.translate(2.6, 3.95);
    c.strokeStyle = '#c9ebe3';
    c.lineWidth = 0.012;
    c.strokeRect(-2.51, -3.85, 5.02, 7.7);
    function trace(...pts) {
      traces.push(pts);
      c.lineJoin = 'round';
      c.beginPath();
      for (const pt of pts) c.lineTo(...pt);
      c.lineWidth = 0.103;
      c.strokeStyle = '#09352e';
      c.stroke();
      c.lineWidth = 0.068;
      c.strokeStyle = '#81b791';
      c.stroke();
    }
    trace([1.435, -3], [1.435, first]);
    for (const i of rows) {
      const z = first + i * pitch;
      if (i < 3)
        trace(
          [-1.435, z],
          [-1.97, z],
          [-1.97, z + 0.36],
          [-1.75, z + 0.56],
          [1.76, z + 0.56],
          [1.98, z + 0.77],
          [1.98, z + pitch],
          [1.435, z + pitch],
        );
      c.strokeStyle = '#c9ebe3';
      c.lineWidth = 0.012;
      c.strokeRect(-0.88, z - 0.245, 1.76, 0.49);
      for (const k of [-1, 1]) {
        c.beginPath();
        c.arc(k * 1.435, z, 0.31, 0, 2 * pi);
        c.stroke();
        c.fillStyle = '#d9c580';
        c.fillRect(k * 0.88, z - 0.04, k * 0.36, 0.08);
      }
    }
    trace([-1.435, first + 3 * pitch], [-2.28, first + 3 * pitch], [-2.28, -3.05], [-1.55, -3.05]);
  });
  film(jig, mat(0xffffff, 0, 0.48, { map: silk, transparent: true }), 0, 0.334, 0, 5.2, 7.9);
  for (const x of [-2.24, 2.24])
    for (const z of [-3.56, 3.56]) {
      cyl(jig, brass, x, 0.35, z, 0.166, 0.044);
      screw(jig, x, 0.384, z, 0.116);
    }
  for (const i of rows) {
    const z = first + i * pitch;
    print(jig, 0, 0.345, z - 0.405, 1.99, 0.25, 'R' + (i + 1) + '     100 Ω', 0.205);
    print(jig, 1.91, 0.345, z - 0.27, 0.28, 0.26, '+', 0.23, '#ffc37c');
  }
  const bay = first + 4 * pitch;
  if (exam) {
    const tray = group(jig, 0, 0, bay);
    tray.userData.pick = 'ohms';
    box(tray, black, 0, 0.382, 0, 3.87, 0.082, 0.92, 0.04);
    box(tray, trim, 0, 0.429, 0, 3.68, 0.028, 0.77, 0.012);
    print(jig, 0, 0.346, 2.675, 3.85, 0.245, 'ISOLATED TEST   /   Ω', 0.164, '#ffc767');
    for (const side of [-1, 1]) {
      const x = side * 1.435;
      cyl(tray, black, x, 0.486, 0, 0.264, 0.096);
      cyl(tray, chrome, x, 0.549, 0, 0.202, 0.07);
      ring(tray, brass, x, 0.586, 0, 0.151, 0.029);
      cyl(tray, brass, x, 0.602, 0, 0.097, 0.042);
      for (let i = 0; i < 4; i++)
        box(tray, amber, side * (0.88 + i * 0.114), 0.454, 0, 0.048, 0.01, 0.22).rotation.y = 0.38;
    }
  } else {
    print(jig, 0, 0.345, 3.29, 3.92, 0.34, 'SISU     /     SERIES    •    DC 04', 0.205);
    print(jig, 0, 0.345, 3.62, 2.76, 0.2, '6 V      •      4 × 100 Ω', 0.154);
  }
  const sw = group(jig, -1.53, 0.35, -3.03);
  sw.userData.pick = 'power';
  box(sw, black, 0, 0.1, 0, 1.06, 0.24, 1.18, 0.08);
  const rocker = group(sw, 0, 0.26, 0);
  box(rocker, mat(0xbc3627), 0, 0, 0, 0.81, 0.284, 1.01, 0.083);
  print(rocker, 0, 0.145, -0.22, 0.46, 0.29, 'I', 0.25);
  print(rocker, 0, 0.145, 0.22, 0.46, 0.29, 'O', 0.21);
  const pilot = keep(new T.MeshBasicMaterial());
  cyl(jig, edge, -0.68, 0.391, -3.23, 0.145, 0.099);
  cyl(jig, pilot, -0.68, 0.446, -3.23, 0.11, 0.026);
  print(jig, -0.68, 0.35, -2.85, 0.6, 0.21, '6 V', 0.176);
  box(jig, edge, 0.91, 0.486, -3.05, 2.34, 0.305, 1.14, 0.06);
  const amps = display(jig, 0.91, 0.644, -3.05, 2.12, 0.9, 480, 202);
  const sample = mat(0xcaa77a, 0.04, 0.42),
    brown = mat(0x763419);
  const parts = [];
  for (let i = 0; i < 4; i++) {
    const z = first + i * pitch;
    const R = group(jig, 0, 0.564, z);
    parts.push(R);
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
      const contact = group(jig, k * 1.435, 0.337, z);
      contact.userData.pick = 'p' + (2 * i + (k === 1 ? 1 : 0));
      cyl(contact, brass, 0, 0.028, 0, 0.249, 0.04);
      cyl(contact, chrome, 0, 0.133, 0, 0.173, 0.202);
      ring(contact, brass, 0, 0.24, 0, 0.123, 0.042);
      cyl(contact, brass, 0, 0.253, 0, 0.099, 0.055);
    }
    [brown, black, brown, brass].forEach((m, j) =>
      shaft(m, [-0.577, -0.24, 0.075, 0.554][j], j === 0 || j === 3 ? 0.196 : 0.174, 0.108),
    );
  }
  // Use the same copper paths as the board artwork. Arrows indicate conventional current.
  const arrows = group(jig);
  const arrowMaterial = keep(new T.MeshBasicMaterial({ color: 0x6cfff1 }));
  const up = new T.Vector3(0, 1, 0);
  const markers = Array.from({ length: 30 }, () => {
    const arrow = mesh(arrows, new T.ConeGeometry(0.085, 0.21, 8), arrowMaterial, 0, 0, 0);
    arrow.castShadow = false;
    arrow.raycast = () => {};
    return arrow;
  });
  const shunt = mesh(
    jig,
    new T.TubeGeometry(
      new T.CatmullRomCurve3([
        new T.Vector3(1.435, 0.59, 0),
        new T.Vector3(1.08, 0.74, 0.34),
        new T.Vector3(-1.08, 0.74, 0.34),
        new T.Vector3(-1.435, 0.59, 0),
      ]),
      36,
      0.045,
      10,
    ),
    amber,
    0,
    0,
    0,
  );
  let path, rate, transfer;
  function flow(s, current) {
    shunt.position.z = s.isolated ? bay : first + s.index * pitch;
    shunt.visible =
      s.fault === 'short' &&
      ['demo', 'review', 'isolate', 'remove', 'test', 'confirm'].includes(s.stage);
    arrows.visible = Boolean(s.flow && current);
    if (!arrows.visible) return;
    rate = current / 15;
    path = new T.CurvePath();
    let prev;
    function point(x, y, z) {
      const p = new T.Vector3(x, y, z);
      if (prev) path.add(new T.LineCurve3(prev, p));
      prev = p;
    }
    traces.forEach((trace, i) => {
      for (const [x, z] of trace) point(x, Math.abs(x) === 1.435 ? 0.72 : 0.425, z);
      if (i === 4) return;
      const z = first + i * pitch;
      const offset = shunt.visible && i === s.index ? 0.34 : 0;
      point(1.08, 0.85, z + offset);
      point(-1.08, 0.85, z + offset);
    });
  }
  return meterProbes(host, studio, meter, onPick, {
    rows: 4,
    first,
    pitch,
    park: exam ? 4.45 : 2.8,
    boardZ: 0,
    boardZoom: 1.25,
    label: exam ? 'V Ω' : 'V +',
    canDrag: exam ? (s) => ['scan', 'verify'].includes(s.stage) : canProbe,
    update(s) {
      const { current, volts } = circuit(s);
      flow(s, current);
      const module = parts[s.index];
      transfer = {
        module,
        from: module.position.z,
        to: s.isolated ? bay : first + s.index * pitch,
        dial: rotary.rotation.y,
        setting: s.ohms ? -1.12 : 0.38,
      };
      drawMeter(lcd, s.ohms ? (s.fault === 'open' ? Infinity : 0) : volts, s.ohms);
      const c = amps.image.getContext('2d');
      c.fillStyle = '#111919';
      c.fillRect(0, 0, 480, 202);
      c.fillStyle = s.power ? '#ffb74b' : '#86928d';
      c.font = 'bold 110px monospace';
      c.fillText(s.power ? current.toFixed(1) : ' OFF', 28, 136);
      c.font = 'bold 62px monospace';
      c.fillText('mA', 337, 134);
      amps.needsUpdate = true;
      rocker.rotation.x = s.power ? -0.24 : 0.24;
      pilot.color.set(s.power ? 0x68ffae : 0x203834);
      parts.forEach((r, i) => {
        r.visible = s.stage !== 'fit' || s.index !== i;
        if (i !== s.index) r.position.set(0, 0.564, first + i * pitch);
      });
    },
    paint(seconds, t) {
      const { module, from, to, dial, setting } = transfer;
      rotary.rotation.y = T.MathUtils.lerp(dial, setting, t);
      const lift = Math.sin(pi * t) * Math.min(1, Math.abs(to - from));
      module.position.y = 0.564 + lift;
      module.position.z = T.MathUtils.lerp(from, to, t);
      shunt.position.z = module.position.z;
      shunt.position.y = lift;
      if (!arrows.visible) return;
      markers.forEach((arrow, i) => {
        const u = ((i + seconds * rate * 1.45) % markers.length) / markers.length;
        arrow.position.copy(path.getPoint(u));
        arrow.quaternion.setFromUnitVectors(up, path.getTangent(u));
      });
    },
  });
}
