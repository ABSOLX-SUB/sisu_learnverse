import { generatorFixture } from './generator-fixture.js';
import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { meterBody } from './meter-fixture.js';
import { drawMeter } from './meter-display.js';
import { rmsValues } from './rms-state.js';

export function rmsView(host, screen, pick, state) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    group,
    scene,
    mesh,
    mat,
    box,
    cyl,
    film,
    texture,
    print,
    ring,
    keep,
    black,
    edge,
    trim,
    chrome,
    amber,
    scarlet,
    rubber,
  } = studio;
  const basic = (map) => keep(new T.MeshBasicMaterial({ map }));
  const ink = '#17323b';
  const { source, shell, trace, rotary, updateDial } = generatorFixture(
    studio,
    screen,
    pick,
    state,
    {
      field: 'vpp',
      min: 2,
      max: 12,
      step: 1,
      title: 'SG 742    /    SINE GENERATOR',
      legend: '100 Ω LOAD',
      unit: 'Vpp',
      outputs: 'OUT     +                 COM',
    },
  );
  const boot = mat(0xffb119),
    base = mat(0x914909);
  const meter = meterBody(studio, boot, base);
  meter.position.set(4.23, 0, -0.56);
  meter.scale.setScalar(0.92);
  box(meter, black, 0, 1.392, -2.05, 4.79, 0.21, 2.84, 0.1);
  box(meter, trim, 0, 1.48, -2.05, 4.61, 0.096, 2.59, 0.045);
  const lcd = texture(1024, 520, () => {});
  film(meter, basic(lcd), 0, 1.533, -2.05, 4.4, 2.38).userData.pick = 'meter';
  print(
    meter,
    0,
    1.382,
    -3.655,
    4.45,
    0.254,
    'SISU    /    TRUE RMS     •     DV–20',
    0.2,
    '#ffe3a3',
  );
  const dial = rotary(meter, -0.41, 1.397, 1.082, 0.895, 'mode', amber);
  for (const k of [-1, 1]) {
    print(
      meter,
      -0.41 + k * 0.94,
      1.396,
      -0.083,
      0.88,
      0.337,
      k === 1 ? 'V AC' : 'V DC',
      0.247,
      '#ffca60',
    );
    box(meter, shell, -0.41 + k * 0.76, 1.396, 0.23, 0.043, 0.02, 0.122).rotation.y = -k * 0.73;
  }
  const swap = group(meter, 1.63, 1.393, 0.84);
  swap.userData.pick = 'swap';
  box(swap, edge, 0, 0.047, 0, 1.15, 0.12, 0.72, 0.06);
  box(swap, boot, 0, 0.139, 0, 1.03, 0.17, 0.614, 0.08);
  print(swap, 0, 0.232, 0, 0.97, 0.4, 'A / B', 0.247, ink);
  print(meter, 1.63, 1.39, 1.47, 1.35, 0.27, 'METER', 0.182);
  for (let i = 0; i < 6; i++) box(meter, edge, 1.63, 1.389, 1.83 + i * 0.098, 1.02, 0.028, 0.055);
  function plug(parent, x, y, z, color) {
    const part = group(parent, x, y, z);
    cyl(part, edge, 0, 0.06, 0, 0.449, 0.139, 6);
    cyl(part, color, 0, 0.205, 0, 0.365, 0.203);
    ring(part, chrome, 0, 0.305, 0, 0.289, 0.029);
    cyl(part, color, 0, 0.535, 0, 0.262, 0.474);
    for (let j = 0; j < 5; j++) cyl(part, color, 0, 0.795 + j * 0.075, 0, 0.217 - j * 0.017, 0.06);
  }
  for (const red of [false, true]) {
    const color = red ? scarlet : rubber;
    const mx = red ? 1.43 : -1.43,
      sx = red ? 1.18 : 2.72;
    print(meter, mx, 1.39, 2.436, 1.19, 0.289, red ? 'V' : 'COM', 0.208);
    plug(meter, mx, 1.38, 3.09, color);
    plug(source, sx, 1.73, 3.36, color);
    const x = -2.78 + sx,
      X = 4.23 + 0.92 * mx,
      drop = red ? 5.27 : 4.45;
    const path = new T.CatmullRomCurve3(
      [
        [x, 2.74, 2.78],
        [x, 3.03, 2.8],
        [x, 3.08, 3.36],
        [x, 1.79, 3.98],
        [x + 0.38, 0.3, drop - 0.22],
        [(X + x) / 2, 0.116, drop],
        [X - 0.3, 0.24, drop - 0.24],
        [X, 1.39, 3.77],
        [X, 2.54, 2.97],
        [X, 2.48, 2.29],
        [X, 2.21, 2.28],
      ].map((p) => new T.Vector3(...p)),
    );
    mesh(scene, new T.TubeGeometry(path, 120, 0.094, 12), color);
  }
  const camera = benchCamera(host, studio, [], pick, (k) =>
    k === 'meter'
      ? [[4.23, 1, -0.57], [0, 20, 0.005], 1.27]
      : k === 'top'
        ? [[0, 1, 0], [0, 20, 0.005], 0.96]
        : [[0, 1, 0], [1.45, 20, 8], 0.927],
  );
  return {
    ...camera,
    refresh() {
      trace.needsUpdate = true;
      camera.paint();
    },
    update(s) {
      updateDial();
      dial.rotation.y = s.ac ? -0.73 : 0.73;
      boot.color.set(s.meter === 'A' ? 0xffb119 : 0x15caa8);
      base.color.set(s.meter === 'A' ? 0x914909 : 0x006353);
      drawMeter(lcd, rmsValues(s).reading, s.ac ? 'AC' : 'DC');
    },
  };
}
