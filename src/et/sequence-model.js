import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { motorRig } from './motor-rig.js';
import { colors, editable } from './sequence-state.js';

export function sequenceBench(host, act) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    group,
    box,
    mat,
    cyl,
    ring,
    print,
    shadow,
    screw,
    edge,
    graphite,
    chrome,
    rubber,
    scarlet,
    keep,
    texture,
    film,
  } = studio;
  const { base, wheel, steel, wire } = motorRig(studio, '03', 3);
  const green = mat(0x0e9e63, 0.18, 0.26);
  const panel = group(base, -2.62, 0, 2.22);
  shadow(panel, 0, 0.012, 0, 10.6, 4.32);
  box(panel, rubber, 0, 0.21, 0, 8.6, 0.4, 3.12, 0.14);
  box(panel, steel, 0, 0.436, 0, 8.54, 0.145, 3.04, 0.071);
  box(panel, graphite, 0, 0.532, 0, 8.42, 0.09, 2.94, 0.044);
  for (const side of [-1, 1])
    for (const z of [-1.24, 1.24]) screw(panel, side * 3.99, 0.58, z, 0.081);
  const keys = [-2.58, 0, 2.58].map((x, i) => {
    const key = group(panel, x, 0.58, 0);
    print(key, 0, 0.013, 1.25, 1.64, 0.32, 'CH   0' + (i + 1), 0.212);
    box(key, edge, 0, 0.078, 0.04, 1.91, 0.151, 1.82, 0.074);
    box(key, steel, 0, 0.16, 0.04, 1.756, 0.066, 1.675, 0.032);
    box(key, rubber, 0, 0.205, 0.04, 1.651, 0.06, 1.565, 0.03);
    const cap = group(key, 0, 0.234, 0.04);
    const plastic = mat(0xffffff, 0.16, 0.274);
    box(cap, plastic, 0, 0.148, 0, 1.476, 0.312, 1.407, 0.125);
    const active = box(key, plastic, 0, 0.023, -1.17, 1.42, 0.038, 0.085, 0.015);
    const letters = Object.keys(colors).map((letter) =>
      print(cap, 0, 0.313, 0, 1.064, 1.03, letter, 0.85, '#081b24'),
    );
    return (s) => {
      const letter = s.order[i];
      key.userData.pick = letter;
      plastic.color.set(colors[letter]);
      plastic.emissive.set(colors[letter]);
      plastic.emissiveIntensity = s.selected === letter ? 0.66 : 0.1;
      active.visible = s.selected === letter || (s.marked.includes(letter) && s.stage === 'peaks');
      cap.position.y = s.selected === letter ? 0.163 : 0.234;
      letters.forEach((l, j) => (l.visible = 'ABC'[j] === letter));
    };
  });
  // Rubber-booted signal cable to the scope.
  wire(
    base,
    rubber,
    [
      [1.55, 0.295, 2.43],
      [1.956, 0.272, 2.25],
      [1.98, 0.25, 1.66],
      [2.64, 0.29, 1.454],
    ],
    0.102,
  );
  const bench = group(base, 4.63, 0, 0);
  shadow(bench, 0, 0.004, 0, 6.6, 10.7);
  box(bench, rubber, 0, 0.325, 0, 4.54, 0.62, 7.37, 0.231);
  const instrument = group(bench, 0, 0.684, 0);
  instrument.rotation.x = 0.105;
  box(instrument, steel, 0, 0.001, 0, 4.535, 0.567, 7.4, 0.211);
  box(instrument, graphite, 0, 0.316, 0, 4.386, 0.194, 7.23, 0.088);
  for (const side of [-1, 1]) {
    for (const z of [-3.34, 3.34]) screw(instrument, side * 1.92, 0.419, z, 0.083);
    for (let j = 0; j < 14; j++)
      box(instrument, edge, side * 2.261, 0, -2.81 + j * 0.207, 0.04, 0.28, 0.082, 0.017);
  }
  print(instrument, 0, 0.425, -3.253, 3.21, 0.42, 'SISU    /    PHASE   03', 0.257);
  box(instrument, edge, 0, 0.468, -1.077, 4.038, 0.169, 3.714, 0.081);
  const lcd = texture(820, 720, () => {});
  film(
    instrument,
    keep(new T.MeshBasicMaterial({ map: lcd })),
    0,
    0.564,
    -1.077,
    3.816,
    3.405,
  ).receiveShadow = false;
  const controls = ['start', 'stop'].map((id, i) => {
    const p = group(instrument, i ? 1 : -1, 0.419, 1.985);
    p.userData.pick = id;
    const color = i ? scarlet : green;
    cyl(p, rubber, 0, 0.049, 0, 0.699, 0.108);
    cyl(p, chrome, 0, 0.172, 0, 0.625, 0.124);
    cyl(p, edge, 0, 0.26, 0, 0.565, 0.091);
    const button = group(p);
    cyl(button, color, 0, 0.389, 0, 0.507, 0.248);
    ring(button, color, 0, 0.512, 0, 0.467, 0.032);
    print(button, 0, 0.526, 0, 0.56, 0.47, i ? '■' : '▶', 0.368);
    print(p, 0, 0.014, 1.11, 1.355, 0.442, i ? 'STOP' : 'RUN', 0.296);
    return button;
  });
  function update(s) {
    keys.forEach((updateKey) => updateKey(s));
    const running = s.stage === 'run';
    controls[0].position.y = running ? -0.152 : 0;
    const c = lcd.image.getContext('2d');
    c.fillStyle = '#061920';
    c.fillRect(0, 0, 820, 720);
    c.fillStyle = '#c8e1dd';
    c.font = 'bold 47px monospace';
    c.fillText('3 ~    ' + s.hz + ' Hz', 41, 73);
    c.fillStyle = running ? '#63ffd2' : '#ffd076';
    c.fillText(running ? '● RUN' : editable(s) ? 'SWAP' : 'HOLD', 600, 73);
    c.fillStyle = '#245059';
    for (let i = 0; i <= 12; i++) c.fillRect(38 + i * 62, 104, 2, 390);
    for (let i = 0; i <= 6; i++) c.fillRect(38, 104 + i * 65, 744, 2);
    [...s.order].forEach((letter, i) => {
      c.fillStyle = c.strokeStyle = colors[letter];
      c.lineWidth = 9;
      c.beginPath();
      for (let j = 0; j <= 300; j++)
        c.lineTo(
          38 + (j * 744) / 300,
          299 - 151 * Math.cos(2 * Math.PI * (j / 300 - (i + 0.5) / 3)),
        );
      c.stroke();
      c.beginPath();
      c.arc(162 + i * 248, 148, 14, 0, Math.PI * 2);
      c.fill();
      c.font = 'bold 128px monospace';
      c.fillText(letter, 123 + i * 248, 656);
    });
    lcd.needsUpdate = true;
    camera.paint();
  }
  const pose = (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 19, 0.01], 0.94]
      : id === 'shaft'
        ? [[1.08, 2.18, -1.58], [18, 6.5, 0], 2.74]
        : [[0, 1.09, 0], [5.1, 14.6, 15], 0.859];
  const camera = benchCamera(host, studio, [], act, pose);
  return {
    ...camera,
    update,
    view(id) {
      if (id !== 'in' && id !== 'out') studio.controls.enabled = id !== 'shaft';
      camera.view(id);
    },
    turn(degrees) {
      wheel.rotation.x = (-degrees * Math.PI) / 180;
      camera.paint();
    },
  };
}
