import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { dcRig } from './dc-rig.js';
import { recordable, bank } from './generator-state.js';

export function generatorBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const {
    group,
    box,
    cyl,
    ring,
    mat,
    texture,
    film,
    print,
    keep,
    chrome,
    brass,
    amber,
    graphite,
    edge,
    rubber,
    scarlet,
    trim,
    screw,
  } = st;
  const { machine, face, rotor, dial, led, steel, rig } = dcRig(st, '05');
  const green = mat(0x0d986d, 0.18, 0.27),
    blue = mat(0x256faa, 0.15, 0.24),
    bronze = mat(0xc17822, 0.61, 0.34);
  const drive = machine(false, 'M   /   DRIVE', 'PMDC   •   12 V');
  const output = machine(true, 'G   /   OUT', 'PMDC    •    +  −', bronze);
  drive.userData.pick = 'drive';
  output.userData.pick = 'generator';
  // Insulated output posts and a mechanically coupled pair of PM machines.
  for (const sign of [-1, 1]) {
    const p = group(rig, 3.56 + sign * 0.635, 1.166, -0.41);
    p.userData.pick = 'generator';
    cyl(p, rubber, 0, 0.02, 0, 0.245, 0.21);
    cyl(p, brass, 0, 0.19, 0, 0.154, 0.226, 6);
    cyl(p, sign < 0 ? scarlet : edge, 0, 0.358, 0, 0.211, 0.228);
    ring(p, chrome, 0, 0.479, 0, 0.115, 0.024);
    cyl(p, edge, 0, 0.48, 0, 0.092, 0.012);
    print(p, -0.335, 0.045, 0, 0.271, 0.32, sign < 0 ? '+' : '−', 0.219, '#091f26');
  }
  const speedKnob = dial(-5.05, 'rpm', 'SPEED   /   rpm');
  const buttons = ['run', 'stop', 'record'].map((id, i) => {
    const p = group(face, -2.627, 0.302, (i - 1) * 0.922);
    p.userData.pick = id;
    box(p, rubber, 0, 0.067, 0, 1.61, 0.128, 0.787, 0.061);
    const key = group(p);
    box(key, [green, scarlet, blue][i], 0, 0.187, 0, 1.473, 0.2, 0.643, 0.08);
    print(key, 0, 0.296, 0, 1.351, 0.467, ['▶ RUN', '■ STOP', '● LOG'][i], 0.225);
    return key;
  });
  // Moving-coil meter, with a separately driven pointer above the printed scale.
  const gauge = group(face, 0.226, 0.303, 0);
  box(gauge, edge, 0, 0.116, 0, 3.74, 0.238, 2.967, 0.096);
  const scale = texture(920, 500, (c) => {
    c.fillStyle = '#f5eed7';
    c.fillRect(0, 0, 920, 500);
    c.translate(460, 454);
    c.textAlign = 'center';
    c.fillStyle = '#162b35';
    c.font = 'bold 75px Arial';
    c.fillText('V', 0, -141);
    c.font = 'bold 47px Arial';
    for (let i = 0; i <= 30; i++) {
      const a = (i - 15) * 0.06;
      c.save();
      c.rotate(a);
      c.fillRect(-2.5, -344, 5, i % 5 ? 22 : 44);
      c.restore();
      if (i % 5 === 0) c.fillText(i / 5, 391 * Math.sin(a), -391 * Math.cos(a) + 13);
    }
    c.strokeStyle = '#43535a';
    c.lineWidth = 4;
    c.beginPath();
    c.arc(0, 0, 344, -Math.PI / 2 - 0.9, -Math.PI / 2 + 0.9);
    c.stroke();
  });
  film(
    gauge,
    keep(new T.MeshBasicMaterial({ map: scale })),
    0,
    0.243,
    -0.401,
    3.456,
    1.879,
  ).receiveShadow = false;
  const needle = group(gauge, 0, 0.27, 0.366);
  box(needle, scarlet, 0, 0, -0.66, 0.024, 0.022, 1.32);
  cyl(gauge, graphite, 0, 0.319, 0.366, 0.123, 0.081);
  const screen = texture(864, 168, () => {});
  film(
    gauge,
    keep(new T.MeshBasicMaterial({ map: screen })),
    0,
    0.243,
    0.962,
    3.456,
    0.675,
  ).receiveShadow = false;
  // Two finned aluminium load resistors with selectable indicator lamps.
  const rack = group(face, 4.282, 0.305, 0);
  box(rack, trim, 0, 0.044, 0, 4.045, 0.079, 2.947, 0.039);
  box(rack, graphite, 0, 0.347, -1.202, 3.49, 0.53, 0.411, 0.039);
  print(rack, 0, 0.626, -1.202, 3.463, 0.322, 'RESISTIVE   LOAD   /   Ω', 0.202);
  for (const sign of [-1, 1]) {
    const block = group(rack, sign * 0.976, 0.099, -0.378);
    block.userData.pick = sign < 0 ? 'load100' : 'load50';
    box(block, bronze, 0, 0.083, 0, 1.518, 0.156, 1.061, 0.063);
    box(block, bronze, 0, 0.248, 0, 1.172, 0.302, 0.984, 0.039);
    for (let i = -4; i <= 4; i++)
      box(block, brass, i * 0.123, 0.448, 0, 0.059, 0.139, 0.937, 0.018);
    for (const side of [-1, 1]) screw(block, 0.674 * side, 0.176, 0, 0.069);
  }
  const lamps = bank.map((ohms, i) => {
    const p = group(rack, (i - 1) * 1.261, 0.108, 0.906);
    p.userData.pick = 'load' + ohms;
    box(p, edge, 0, 0.042, 0, 1.192, 0.104, 0.816, 0.05);
    const lamp = mat(0x497267, 0.17, 0.35);
    box(p, lamp, 0, 0.159, 0, 1.082, 0.172, 0.705, 0.07);
    print(p, 0, 0.253, 0, 0.997, 0.373, ohms ? ohms + ' Ω' : 'OPEN', 0.235);
    return lamp;
  });
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 18, 0.01], 0.957]
      : id === 'meter'
        ? [[0.357, 1.3, 2.03], [0.1, 18, 3], 2.72]
        : [[0, 1.218, 0.01], [4.38, 14, 15], 0.87];
  const camera = benchCamera(host, st, [], act, pose);
  function update(s) {
    speedKnob.rotation.y = (900 - s.rpm) * 0.005;
    buttons[0].position.y = s.power === 'off' ? 0 : -0.075;
    buttons[2].position.y = recordable(s) ? 0 : -0.078;
    led.emissive.setHex(s.power === 'off' ? 0 : 0xff3517);
    lamps.forEach((lamp, i) => {
      lamp.color.setHex(s.load === bank[i] ? 0x08725c : 0x303d41);
      lamp.emissive.setHex(s.load === bank[i] ? 0x00352a : 0);
    });
    camera.paint();
  }
  function read(row) {
    needle.rotation.y = 0.9 - row.volts * 0.3;
    const c = screen.image.getContext('2d');
    c.fillStyle = '#07181e';
    c.fillRect(0, 0, 864, 168);
    c.font = 'bold 78px monospace';
    c.fillStyle = '#7ef3cb';
    c.fillText(Math.round(row.rpm) + ' rpm', 22, 111);
    c.fillStyle = '#ffd371';
    c.fillText(row.volts.toFixed(2) + ' V', 528, 111);
    screen.needsUpdate = true;
    camera.paint();
  }
  return {
    ...camera,
    update,
    read,
    turn(a) {
      rotor.rotation.x = a;
      camera.paint();
    },
  };
}
