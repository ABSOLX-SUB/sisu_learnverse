import * as T from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { connectDial } from './analogue-fixture.js';

const alloy = new Set('91a9ba c7d7df 8da8b6 9fbfc9 b9d6d7 d9e7e7 ccdce5'.split(' '));
const wood = new Set('d08442 efa45b a86030 cf7a36 d68741 f3b559'.split(' '));
const glow = new Set('55ffd2 19fcb2 e6fff2 59ffcf'.split(' '));

function surfaces(st) {
  const materials = new Map();
  const grain = st.texture(512, 256, (c, w, h) => {
    c.fillStyle = '#eee';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 2400; i++) {
      const x = Math.random() * w,
        y = Math.random() * h;
      c.fillStyle = i % 2 ? '#4a1b0733' : '#ffffff66';
      c.fillRect(x, y, Math.random() * 125, 0.6);
    }
  });
  return (color, opacity) => {
    const key = color + '-' + opacity;
    if (!materials.has(key)) {
      let m;
      if (opacity)
        m = st.mat(0x99dbef, 0.1, 0.13, {
          opacity,
          transparent: true,
          depthWrite: false,
          side: T.DoubleSide,
        });
      else if (alloy.has(color)) m = st.mat('#' + color, 0.72, 0.34);
      else if (color === '80b96b') {
        const turf = st.texture(512, 384, (c, w, h) => {
          c.fillStyle = '#749858';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 85000; i++) {
            c.fillStyle = i % 2 ? '#203d1c59' : '#d4ed863d';
            c.fillRect(Math.random() * w, Math.random() * h, 1.2, 2.6);
          }
        });
        m = st.mat(0xffffff, 0, 0.91, { map: turf, bumpMap: turf, bumpScale: 0.02 });
      } else if (
        [
          'eca852',
          '8c4f35',
          'c45131',
          'de683c',
          'e66c37',
          'e78a49',
          '8999a4',
          '8395a5',
          'a6bbc5',
          'becdd5',
          'd87546',
        ].includes(color)
      ) {
        const grit = st.texture(256, 256, (c, w, h) => {
          c.fillStyle = '#fff';
          c.fillRect(0, 0, w, h);
          for (let i = 0; i < 32000; i++) {
            c.fillStyle = i % 2 ? '#18100942' : '#30241627';
            c.fillRect(Math.random() * w, Math.random() * h, 1.5, 1.5);
          }
        });
        m = st.mat('#' + color, 0, 0.86, { map: grit, bumpMap: grit, bumpScale: 0.023 });
      } else if (wood.has(color))
        m = st.mat('#' + color, 0, 0.68, { map: grain, bumpMap: grain, bumpScale: 0.012 });
      else if (glow.has(color))
        m = st.mat('#' + color, 0.06, 0.22, { emissive: '#' + color, emissiveIntensity: 0.64 });
      else if (['cc692e', 'cb7843'].includes(color)) m = st.mat(0xeb8d55, 0.78, 0.29);
      else m = st.mat('#' + color, 0.11, 0.44, { bumpMap: st.graphite.bumpMap, bumpScale: 0.008 });
      materials.set(key, m);
    }
    return materials.get(key);
  };
}

// Reuse meshes as settings change. Only a small set of normalized profiles is needed.
function apparatus(st, root) {
  const material = surfaces(st),
    profiles = new Map(),
    objects = [];
  return (parts) => {
    parts.forEach(([x, y, z, w, h, d, color, top, yaw = 0, tilt = 0, opacity], i) => {
      const profile = opacity
        ? 'glass'
        : top < 0
          ? Math.min(w, h, d) < 0.045
            ? 'flat'
            : 'round'
          : Math.round(top * 100) / 100;
      if (!profiles.has(profile)) {
        const geo =
          profile === 'flat'
            ? new T.BoxGeometry()
            : profile === 'round'
              ? new RoundedBoxGeometry(1, 1, 1, 2, 0.036)
              : new T.CylinderGeometry(opacity ? 0.5 : profile / 2, 0.5, 1, 48, 1, !!opacity);
        profiles.set(profile, st.keep(geo));
      }
      const geo = profiles.get(profile),
        m = material(color, opacity);
      const obj = (objects[i] ??= st.mesh(root, geo, m));
      obj.geometry = geo;
      obj.material = m;
      obj.castShadow = !opacity;
      obj.visible = w > 0 && h > 0 && d > 0;
      obj.position.set(x, y, z);
      obj.scale.set(w, h, d);
      obj.rotation.set(0, yaw, tilt, 'YXZ');
    });
    for (let i = parts.length; i < objects.length; i++) objects[i].visible = false;
  };
}

function consoleUnit(st, lab, act, adjust) {
  const {
    group,
    scene,
    box,
    graphite,
    trim,
    rubber,
    edge,
    chrome,
    amber,
    cyl,
    ring,
    print,
    screw,
    shadow,
    pcb,
    film,
    texture,
    keep,
  } = st;
  const p = group(scene, 5.04, 0, 0);
  shadow(p, 0, 0.01, 0.13, 5, 10);
  box(p, rubber, 0, 0.46, 0, 3.28, 0.9, 7.42, 0.21);
  box(p, chrome, 0, 0.86, 0, 3.15, 0.18, 7.29, 0.085);
  box(p, graphite, 0, 0.98, 0, 3.09, 0.2, 7.23, 0.094);
  for (const x of [-1.32, 1.32]) for (const z of [-3.36, 3.36]) screw(p, x, 1.082, z, 0.073);
  print(p, 0, 1.09, -3.22, 2.23, 0.31, 'SISU    /    ET   ' + lab.code, 0.2, '#ffc466');
  box(p, edge, 0, 1.11, -1.75, 2.88, 0.14, 2.42, 0.07);
  const screen = texture(576, 450, () => {});
  const lcd = film(p, keep(new T.MeshBasicMaterial({ map: screen })), 0, 1.19, -1.75, 2.67, 2.09);
  lcd.userData.pick = 'scope';
  const dial = group(p, 0, 1.1, 1);
  ring(p, chrome, 0, 1.11, 1, 0.764, 0.035);
  for (let i = 0; i <= 30; i++) {
    const a = -2.48 + (i * 4.96) / 30;
    const tick = box(
      p,
      i % 5 ? chrome : amber,
      0.93 * Math.sin(a),
      1.093,
      1 - 0.93 * Math.cos(a),
      0.029,
      0.018,
      i % 5 ? 0.085 : 0.19,
    );
    tick.rotation.y = -a;
  }
  cyl(dial, rubber, 0, 0.19, 0, 0.68, 0.37, 64);
  for (let i = 0; i < 44; i++) {
    const a = (i * Math.PI) / 22;
    box(dial, trim, 0.677 * Math.sin(a), 0.2, 0.677 * Math.cos(a), 0.044, 0.3, 0.052).rotation.y =
      a;
  }
  cyl(dial, chrome, 0, 0.39, 0, 0.61, 0.065, 64);
  cyl(dial, trim, 0, 0.43, 0, 0.555, 0.04, 64);
  box(dial, amber, 0, 0.46, -0.43, 0.07, 0.024, 0.34);
  print(p, 0, 1.09, 2.06, 1.85, 0.28, '−    ADJUST    +', 0.15);
  for (const [x, key, name, m] of [
    [-0.67, 'explore', 'TEST', amber],
    [0.67, 'scope', 'VIEW', pcb],
  ]) {
    const btn = group(p, x, 1.08, 2.78);
    btn.userData.pick = key;
    box(btn, edge, 0, 0.04, 0, 1.2, 0.12, 0.78, 0.05);
    box(btn, m, 0, 0.134, 0, 1.09, 0.18, 0.66, 0.078);
    print(btn, 0, 0.233, 0, 0.89, 0.39, name, 0.205, x < 0 ? '#191e1d' : '#fff');
  }
  const range = connectDial(st, dial, act, adjust);
  return (text, setting, index, total) => {
    range(setting);
    const f = setting ? (setting.value - setting.min) / (setting.max - setting.min) : index / total;
    dial.rotation.y = 2.48 - 4.96 * f;
    const c = screen.image.getContext('2d');
    c.fillStyle = '#082022';
    c.fillRect(0, 0, 576, 450);
    c.fillStyle = '#8ce7ce';
    c.font = 'bold 36px monospace';
    c.fillText(lab.mark, 34, 68, 508);
    c.fillStyle = '#284541';
    c.fillRect(34, 101, 508, 3);
    c.fillStyle = '#eefef5';
    c.font = 'bold 94px monospace';
    c.fillText(text, 30, 236, 515);
    c.fillStyle = '#ffca6d';
    c.font = 'bold 34px monospace';
    c.fillText('STEP   ' + index + ' / ' + total, 34, 330);
    for (let i = 0; i < 30; i++) {
      c.fillStyle = i / 30 < f ? '#68efbf' : '#264343';
      c.fillRect(34 + i * 17, 368, 12, 39);
    }
    screen.needsUpdate = true;
  };
}

export function fieldModel(host, lab, act, adjust) {
  const st = benchStudio();
  if (!st) return null;
  const { scene, group, box, graphite, print, shadow } = st;
  const root = group(scene, -1.76, 1, 0);
  root.scale.setScalar(1.62);
  shadow(scene, -1.7, 0.016, 0, 15, 10);
  box(root, graphite, 0, -0.556, 0, 6.12, 0.1, 4.28, 0.04);
  box(root, graphite, 0, 0.039, 1.962, 4.14, 0.035, 0.249, 0.01);
  print(root, 0, 0.06, 1.962, 3.95, 0.205, 'ET   ' + lab.code + '     |     ' + lab.mark, 0.127);
  if ([0, 1, 78].includes(lab.job.id)) {
    for (const x of [-1.35, 1.1]) {
      st.ring(root, st.chrome, x, 3.4, 0, 0.63, 0.044);
      st.ring(root, st.chrome, x, 0.225, 0, 0.64, 0.037);
      for (let i = 0; i <= 16; i++) {
        const k = i % 5 === 0;
        box(root, graphite, x, 0.23 + i * 0.18, 0.639, k ? 0.24 : 0.12, 0.013, 0.015);
        if (k)
          print(
            root,
            x + 0.22,
            0.23 + i * 0.18,
            0.625,
            0.19,
            0.083,
            i * 10,
            0.08,
            '#152736',
          ).rotation.x = 0;
      }
    }
  }
  if (lab.slug === 'analogue') {
    const sensor = lab.job.id === 49;
    print(
      root,
      sensor ? 0.01 : -0.5,
      0.729,
      sensor ? -0.45 : 0.6,
      1.31,
      0.47,
      sensor ? 'COMP   01' : 'OP    01',
      0.18,
    );
    if (sensor) {
      print(root, -1.9, 0.064, 0.005, 1.14, 0.3, 'LDR   /   R1', 0.15);
      print(root, 1.91, 0.064, -0.09, 1, 0.3, 'D1', 0.16);
    }
  }
  const update = apparatus(st, root),
    instrument = consoleUnit(st, lab, act, adjust);
  const ports = [];
  const drops = group(root);
  const water = st.mat(0xc7f8ff, 0.15, 0.14, { emissive: 0x208da8 });
  let raf,
    last = 0;
  function animate(ms) {
    if (ms - last > 55) {
      last = ms;
      for (const bead of drops.children) {
        const { h, y, delay } = bead.userData;
        bead.position.y = y + h * (0.5 - ((ms / 830 + delay) % 1) ** 2);
      }
      camera.paint();
    }
    raf = requestAnimationFrame(animate);
  }
  function flow(parts) {
    cancelAnimationFrame(raf);
    const streams = parts.filter((p) => ['3acbff', '58d9ff'].includes(p[6]) && p[4] > 0.7);
    drops.children.forEach((obj) => (obj.visible = false));
    if (!streams.length || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    streams.forEach(([x, y, z, w, h], i) => {
      const bead = drops.children[i] || st.cyl(drops, water, 0, 0, 0, 0.5, 1, 12);
      bead.visible = true;
      bead.position.set(x, y, z);
      bead.scale.set(w * 1.2, 0.09, w * 1.2);
      bead.userData = { h: h - 0.1, y, delay: i * 0.173 };
    });
    raf = requestAnimationFrame(animate);
  }
  const camera = benchCamera(host, st, ports, act, (id) =>
    id === 'top'
      ? [[0, 1, 0], [0, 18, 0.01], 0.98]
      : id === 'detail'
        ? lab.job.id === 10
          ? [[-1.76, 3.94, 0], [0.01, 4, 17], 1.32]
          : [[-1.76, 1.85, 0], [2, 10, 9], 1.24]
        : [[0, 1.28, 0], [4, 15, 12], 0.92],
  );
  return {
    ...camera,
    stop: () => cancelAnimationFrame(raf),
    dispose() {
      cancelAnimationFrame(raf);
      camera.dispose();
    },
    draw(frame, text, setting, index, total) {
      update(frame.parts);
      if (lab.job.id === 65) flow(frame.parts);
      instrument(text, setting, index, total);
      ports.length = 0;
      for (const pt of frame.anchors) ports.push(root.localToWorld(new T.Vector3(...pt)).toArray());
      camera.paint();
    },
  };
}
