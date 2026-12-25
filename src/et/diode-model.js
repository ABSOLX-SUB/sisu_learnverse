import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { meterProbes } from './meter-fixture.js';
import { analogueMeter } from './ohms-view.js';
import { angle } from './ohms-scale.js';
import { ids, operating } from './diode-state.js';

export function diodeBench(host, onPick) {
  const studio = benchStudio();
  if (!studio) return null;
  const {
    scene,
    group,
    mesh,
    mat,
    keep,
    box,
    cyl,
    shadow,
    screw,
    ring,
    texture,
    film,
    print,
    pcb,
    chrome,
    brass,
    black,
    trim,
  } = studio;
  const { meter, needle, rotary, trimKnob } = analogueMeter(studio);
  rotary.rotation.y = 0.38;
  trimKnob.rotation.y = -1.9;
  const pitch = 1.51,
    boardZ = -0.565,
    first = boardZ - 1.5 * pitch;
  const board = group(scene, 3.08, 0, boardZ);
  shadow(board, 0, 0.01, 0, 7.7, 10);
  box(board, black, 0, 0.125, 0, 5.05, 0.245, 7.07, 0.11);
  box(board, trim, 0, 0.237, 0, 4.98, 0.08, 6.99, 0.038);
  box(board, pcb, 0, 0.295, 0, 4.91, 0.08, 6.92, 0.036);
  const silk = texture(1225, 1725, (c) => {
    c.scale(250, 250);
    c.translate(2.45, 3.45);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    function text(str, x, z, size, col = '#e0f3e9') {
      c.fillStyle = col;
      c.font = 'bold ' + size + 'px Arial';
      c.fillText(str, x, z);
    }
    text('SISU    /    DIODE TEST    •    3.2.1', 0, -3.19, 0.176);
    text('ISOLATED SAMPLES        //        DT–04', 0, 3.18, 0.146);
    ids.forEach((id, i) => {
      const z = (i - 1.5) * pitch;
      c.strokeStyle = '#9accb8';
      c.lineWidth = 0.012;
      c.strokeRect(-2.29, z - 0.677, 4.58, 1.354);
      text(id, 0, z - 0.455, 0.22, '#ffd37d');
      for (const k of [-1, 1]) {
        text(k === -1 ? 'X' : 'Y', 1.435 * k, z - 0.47, 0.222);
        for (const l of [-1, 1]) {
          c.fillStyle = '#2b7667';
          c.fillRect(k * 0.87, z + l * 0.387, 0.38 * k, 0.033);
          c.fillStyle = '#cfb879';
          c.beginPath();
          c.arc(k * 0.87, z + l * 0.401, 0.043, 0, 2 * Math.PI);
          c.fill();
          c.fillStyle = '#102529';
          c.beginPath();
          c.arc(k * 0.87, z + l * 0.401, 0.024, 0, 2 * Math.PI);
          c.fill();
        }
        for (let n = -2; n <= 2; n++) {
          c.fillStyle = '#69ab97';
          c.fillRect(k * 1.88, z + n * 0.096, 0.15 * k, 0.035);
        }
      }
    });
  });
  film(board, mat(0xffffff, 0.08, 0.55, { map: silk, transparent: true }), 0, 0.339, 0, 4.9, 6.9);
  for (const x of [-2.15, 2.15])
    for (const z of [-3.15, 3.15]) {
      cyl(board, brass, x, 0.355, z, 0.172, 0.036);
      screw(board, x, 0.385, z, 0.117);
    }
  const body = mat(0x191c21, 0.15, 0.32),
    band = mat(0xe2e0cb, 0.31, 0.3),
    highlight = keep(new T.MeshBasicMaterial({ color: 0x64ffd5 }));
  let hiddenBand;
  const markers = ids.map((_, i) => {
    const row = group(board, 0, 0, (i - 1.5) * pitch);
    row.userData.pick = 's' + i;
    const active = group(row);
    for (const k of [-1, 1]) {
      box(active, highlight, 2.29 * k, 0.346, 0, 0.044, 0.011, 1.38);
      box(active, highlight, 0, 0.346, 0.676 * k, 4.6, 0.011, 0.042);
      const post = group(row, k * 1.435, 0.336, 0);
      post.userData.pick = 'p' + (i * 2 + (k > 0 ? 1 : 0));
      cyl(post, brass, 0, 0.03, 0, 0.29, 0.054);
      cyl(post, chrome, 0, 0.126, 0, 0.209, 0.161, 6);
      cyl(post, brass, 0, 0.222, 0, 0.185, 0.044);
      ring(post, chrome, 0, 0.241, 0, 0.132, 0.039);
      cyl(post, brass, 0, 0.259, 0, 0.103, 0.059);
      ring(active, highlight, k * 1.435, 0.358, 0, 0.32, 0.018);
    }
    shadow(row, 0, 0.348, 0, 3.26, 0.82);
    const axial = (m, x, r, len) => {
      const part = cyl(row, m, x, 0.61, 0, r, len);
      part.rotation.z = Math.PI / 2;
      return part;
    };
    if (i < 3) {
      axial(chrome, 0, 0.042, 2.88);
      axial(body, 0, 0.228, 1.39);
      for (const k of [-1, 1]) {
        axial(body, 0.69 * k, 0.216, 0.058);
        axial(trim, 0.722 * k, 0.09, 0.034);
      }
      const stripe = axial(band, 0.46, 0.232, 0.158);
      if (i === 1) hiddenBand = stripe;
      else print(row, -0.131, 0.841, 0, 0.67, 0.175, '1N4007', 0.138, '#d1d1c3');
    } else {
      const lens = mat(0x228bff, 0.1, 0.14, {
        transparent: true,
        opacity: 0.58,
        depthWrite: false,
      });
      for (const k of [-1, 1]) {
        axial(chrome, k * 0.772, 0.041, 1.32);
        box(row, chrome, 0.116 * k, 0.759, 0, 0.091, 0.38, 0.116);
      }
      cyl(row, chrome, 0.109, 0.932, 0, 0.11, 0.08);
      cyl(row, brass, 0.109, 0.98, 0, 0.041, 0.024);
      cyl(row, lens, 0, 0.601, 0, 0.327, 0.114);
      cyl(row, lens, 0, 0.84, 0, 0.278, 0.414);
      mesh(
        row,
        new T.SphereGeometry(0.278, 40, 20, 0, 2 * Math.PI, 0, Math.PI / 2),
        lens,
        0,
        1.047,
        0,
      );
    }
    return active;
  });
  return meterProbes(host, studio, meter, onPick, {
    rows: 4,
    first,
    pitch,
    park: 0.12,
    parkOffset: 2.1,
    label: 'Ω',
    boardZ,
    boardZoom: 1.46,
    canDrag: operating,
    update(s) {
      markers.forEach((m, i) => (m.visible = s.row === i));
      hiddenBand.visible = s.row > 1 || s.stage === 'free';
    },
    paint(f) {
      needle.rotation.y = -angle(f);
    },
  });
}
