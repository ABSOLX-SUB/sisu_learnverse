import { dcRig } from './dc-rig.js';
import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { canRecord } from './dyno-state.js';

export function dynoBench(host, act) {
  const st = benchStudio();
  if (!st) return null;
  const { group, box, mat, texture, film, print, keep, graphite, edge, scarlet, rubber, chrome } =
    st;
  const { machine, rig, face, rotor, dial, led, steel, teal, axial, cable } = dcRig(st, '04');
  const blue = mat(0x2886ba, 0.26, 0.3),
    green = mat(0x08a16b, 0.24, 0.29),
    pi = Math.PI;
  machine(false, 'PMDC  /  12 V', 'SI    •    2400 rpm');
  // Dynamometer with recessed annular cooling fins and a reaction arm.
  const brake = group(rig, 3.66);
  axial(brake, graphite, 0, 0, 0, 1.055, 3.717);
  for (let j = 0; j < 13; j++) axial(brake, teal, -1.36 + j * 0.224, 0, 0, 1.239, 0.107);
  for (const side of [-1, 1]) {
    axial(brake, steel, side * 1.594, 0, 0, 1.229, 0.178);
    axial(brake, teal, side * 1.755, 0, 0, 1.175, 0.163);
    axial(brake, graphite, side * 1.935, 0, 0, 0.798, 0.24);
    axial(brake, chrome, side * 2.11, 0, 0, 0.399, 0.142);
    for (let j = 0; j < 6; j++) {
      const g = group(brake);
      g.rotation.x = (pi * j) / 3;
      axial(g, chrome, side * 1.877, 0.981, 0, 0.108, 0.123, 6);
    }
  }
  box(brake, teal, -0.02, 1.222, 0, 2.132, 0.29, 1.037, 0.085);
  box(brake, graphite, -0.02, 1.383, 0, 1.8, 0.042, 0.635, 0.018);
  print(brake, -0.02, 1.412, 0, 1.644, 0.52, 'LOAD BRAKE', 0.215, '#fbc870');
  box(brake, steel, 2.09, -0.62, 0, 0.224, 1.394, 0.455, 0.041);
  box(brake, edge, 2.09, -1.389, 0, 0.729, 0.308, 0.883, 0.06);
  cable(
    brake,
    rubber,
    [
      [2.09, -1.34, 0.34],
      [2.608, -1.35, 0.78],
      [2.779, -1.32, 1.57],
      [2.452, -1.31, 2.304],
    ],
    0.082,
  );
  const supply = dial(-5.029, 'volts', 'SUPPLY   /   V'),
    load = dial(5.063, 'brake', 'BRAKE');
  box(face, edge, -0.934, 0.349, 0, 5.07, 0.14, 2.415, 0.065);
  const display = texture(870, 390, () => {});
  film(
    face,
    keep(new T.MeshBasicMaterial({ map: display })),
    -0.934,
    0.427,
    0,
    4.82,
    2.16,
  ).receiveShadow = false;
  const keys = ['run', 'stop', 'record'].map((id, i) => {
    const p = group(face, 2.645, 0.301, (i - 1) * 0.927);
    p.userData.pick = id;
    box(p, rubber, 0, 0.075, 0, 1.646, 0.127, 0.793, 0.062);
    const key = group(p);
    box(key, [green, scarlet, blue][i], 0, 0.187, 0, 1.489, 0.204, 0.647, 0.081);
    print(key, 0, 0.296, 0, 1.344, 0.493, ['▶ RUN', '■ STOP', '● LOG'][i], 0.211);
    return key;
  });
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 18, 0.01], 0.957]
      : id === 'sensor'
        ? [[0, 2, -1.56], [3.5, 8, 15], 2.15]
        : [[0, 1.218, 0.01], [4.38, 14, 15], 0.868];
  const camera = benchCamera(host, st, [], act, pose);
  function update(s) {
    supply.rotation.y = (10 - s.volts) * 0.944;
    load.rotation.y = (3 - s.brake) * 0.944;
    keys[0].position.y = s.power !== 'off' ? -0.082 : 0;
    keys[2].position.y = canRecord(s) ? 0 : -0.075;
    led.emissive.setHex(s.power === 'off' ? 0 : 0xff3011);
    camera.paint();
  }
  function read(s, rpm, amps) {
    const c = display.image.getContext('2d');
    c.fillStyle = '#06161a';
    c.fillRect(0, 0, 870, 390);
    c.fillStyle = '#82afad';
    c.font = 'bold 43px monospace';
    c.fillText(
      'PMDC   /   ' + (s.power === 'off' ? 'STOP' : s.power === 'steady' ? 'STEADY' : 'RAMP'),
      32,
      57,
    );
    c.fillText('L' + s.brake, 771, 57);
    c.fillStyle = '#315159';
    c.fillRect(32, 84, 806, 4);
    c.fillRect(32, 217, 806, 4);
    c.fillStyle = '#ffd372';
    c.font = 'bold 82px monospace';
    c.fillText(s.volts.toFixed(1) + ' V', 32, 181);
    c.fillStyle = '#66e1ef';
    c.fillText(amps.toFixed(3) + ' A', 464, 181);
    c.fillStyle = '#62f0ba';
    c.font = 'bold 131px monospace';
    c.fillText(String(Math.round(rpm)).padStart(4, '0'), 41, 350);
    c.font = 'bold 62px monospace';
    c.fillText('RPM', 631, 350);
    display.needsUpdate = true;
    camera.paint();
  }
  return {
    ...camera,
    update,
    read,
    turn(angle) {
      rotor.rotation.x = angle;
      camera.paint();
    },
  };
}
