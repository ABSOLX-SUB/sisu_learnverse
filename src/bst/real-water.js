// Workshop 3 · Water quality, as realistic 3D scenes on a laboratory bench.
// The figures match the worked examples in water-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, bench, vessel, sign, screen } from './real-kit.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  muddy = new T.Color('#8b6a44'),
  clear = new T.Color('#bfe3ee'),
  place = new T.Object3D(),
  rnd = (k, s) => {
    const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
    return v - Math.floor(v);
  };
// A laboratory: reagent shelf and window on the back wall, a wash bottle and a clipboard on the bench.
function lab(group) {
  room(group, { wall: '#e4e7e4', band: '#6f93a3' });
  const top = bench(group, 2, 0.85),
    timber = mat('#8a6a48', { roughness: 0.7 }),
    frame = mat('#f2f2ee', { roughness: 0.6 }),
    tints = ['#8a4b2a', '#3d6f9e', '#d9dde0', '#5a8f58', '#8a4b2a', '#c9a23a', '#d9dde0', '#3d6f9e', '#7a4f8f', '#d9dde0'];
  for (const y of [1.25, 1.62]) {
    group.add(box(1.9, 0.03, 0.2, timber, 0.55, y, -2.48));
    tints.forEach((tint, k) => {
      const x = -0.3 + k * 0.19 + (y > 1.5 ? 0.05 : 0),
        tall = 0.12 + rnd(k, y) * 0.08,
        wide = 0.035 + rnd(k, y + 1) * 0.015;
      group.add(tube(wide, tall, mat(tint, { roughness: 0.15, transparent: true, opacity: 0.85 }), x, y + 0.015 + tall / 2, -2.48), tube(wide * 0.4, 0.03, mat(tint, { roughness: 0.15 }), x, y + 0.03 + tall, -2.48), tube(wide * 0.5, 0.015, mat('#20262b'), x, y + 0.05 + tall, -2.48), box(wide * 1.3, tall * 0.4, 0.002, mat('#f6f3e8', { roughness: 0.9 }), x, y + 0.015 + tall * 0.45, -2.48 + wide));
    });
  }
  // Window with daylight.
  group.add(mesh(new T.PlaneGeometry(1.1, 1), new T.MeshBasicMaterial({ color: '#d5ecff' }), -1.45, 1.75, -2.585, false), box(1.2, 0.05, 0.06, frame, -1.45, 2.27, -2.57), box(1.2, 0.05, 0.08, frame, -1.45, 1.23, -2.56), box(0.05, 1.05, 0.06, frame, -2.03, 1.75, -2.57), box(0.05, 1.05, 0.06, frame, -0.87, 1.75, -2.57), box(0.03, 1, 0.04, frame, -1.45, 1.75, -2.575), box(1.1, 0.03, 0.04, frame, -1.45, 1.75, -2.575));
  // Wash bottle and a clipboard with a record sheet.
  group.add(tube(0.035, 0.13, mat('#f4f7f8', { roughness: 0.35, transparent: true, opacity: 0.9 }), -0.88, top + 0.065, -0.27), tube(0.014, 0.03, mat('#d6402f', { roughness: 0.5 }), -0.88, top + 0.145, -0.27), tube(0.004, 0.07, mat('#d6402f', { roughness: 0.5 }), -0.86, top + 0.17, -0.27));
  group.children[group.children.length - 1].rotation.z = -1;
  const sheet = sign(0.19, 0.27, (pen, w, h) => {
    pen.fillStyle = '#fbfaf4';
    pen.fillRect(0, 0, w, h);
    pen.strokeStyle = '#9fb3bd';
    pen.lineWidth = 2;
    for (let y = h * 0.2; y < h * 0.95; y += h * 0.085) {
      pen.beginPath();
      pen.moveTo(w * 0.08, y);
      pen.lineTo(w * 0.92, y);
      pen.stroke();
    }
    for (const x of [0.36, 0.64]) {
      pen.beginPath();
      pen.moveTo(w * x, h * 0.2);
      pen.lineTo(w * x, h * 0.9);
      pen.stroke();
    }
    pen.fillStyle = '#27414d';
    pen.fillRect(w * 0.08, h * 0.08, w * 0.5, h * 0.035);
  }, 256);
  sheet.rotation.set(-Math.PI / 2, 0, 0.25);
  sheet.position.set(-0.8, top + 0.012, 0.24);
  const clip = box(0.21, 0.008, 0.3, mat('#6b4a2e', { roughness: 0.8 }), -0.8, top + 0.004, 0.24);
  clip.rotation.y = 0.25;
  group.add(clip, sheet);
  return top;
}
// Brown water that clears as the particles leave it: u runs from 0 (muddy) to 1 (clear).
function clearing(jar, u) {
  jar.liquid.material.color.copy(muddy).lerp(clear, u);
  jar.liquid.material.opacity = mix(0.93, 0.5, u);
}
// Glass and water that do not hide what is inside them.
const seeThrough = (jar) => (jar.children.forEach((part) => (part.material.depthWrite = false)), jar);
// A bench meter with a tilted screen.
function makeMeter(group, x, top, z = 0) {
  const face = screen(),
    panel = mesh(new T.PlaneGeometry(0.2, 0.1), new T.MeshBasicMaterial({ map: face }), x - 0.03, top + 0.118, z + 0.09, false);
  panel.rotation.x = -0.6;
  group.add(
    box(0.34, 0.09, 0.22, mat('#1f4f55', { roughness: 0.45 }), x, top + 0.045, z),
    box(0.24, 0.02, 0.13, mat('#10181d'), x - 0.03, top + 0.095, z + 0.085),
    panel,
    tube(0.016, 0.014, mat('#d7a437', { metalness: 0.5, roughness: 0.4 }), x + 0.13, top + 0.097, z - 0.04),
    tube(0.012, 0.012, mat('#c9453a', { roughness: 0.5 }), x + 0.13, top + 0.096, z + 0.02),
  );
  return face;
}
// A glass electrode with a cable to the meter. Call lead(x, y, z) after moving it.
function makeProbe(group, plug) {
  const probe = new T.Group(),
    cable = mesh(new T.BufferGeometry(), mat('#20262b', { roughness: 0.8 }));
  probe.add(tube(0.008, 0.2, mat('#e8f4f8', { roughness: 0.1, transparent: true, opacity: 0.75 }), 0, 0.1, 0), ball(0.012, mat('#9fd8ef', { roughness: 0.1 }), 0, 0, 0), tube(0.014, 0.05, mat('#232d34'), 0, 0.225, 0));
  group.add(probe, cable);
  let last = '';
  probe.lead = () => {
    cable.visible = probe.visible;
    const { x, y, z } = probe.position,
      key = `${x.toFixed(3)} ${y.toFixed(3)}`;
    if (key === last) return;
    last = key;
    cable.geometry.dispose();
    cable.geometry = new T.TubeGeometry(new T.CatmullRomCurve3([new T.Vector3(x, y + 0.25, z), new T.Vector3(mix(x, plug[0], 0.3), y + 0.42, z - 0.05), new T.Vector3(mix(x, plug[0], 0.75), plug[1] + 0.25, plug[2] - 0.1), new T.Vector3(...plug)]), 28, 0.004, 6);
  };
  return probe;
}
// Loose particles inside a jar. set(i, x, y, z, size) moves one of them.
function makeSilt(group, count) {
  const silt = new T.InstancedMesh(new T.IcosahedronGeometry(0.004, 1), mat('#4f3622', { roughness: 1, transparent: true }), count);
  silt.frustumCulled = false;
  // Drawn after the water, so the particles keep their own colour.
  silt.renderOrder = 3;
  group.add(silt);
  silt.set = (i, x, y, z, size = 1) => {
    place.position.set(x, y, z);
    place.scale.setScalar(size);
    place.updateMatrix();
    silt.setMatrixAt(i, place.matrix);
  };
  return silt;
}

/* ---------- Workshop overview: muddy water settles, salts stay ---------- */
function cylinders(t) {
  const group = new T.Group(),
    top = lab(group),
    spots = [-0.5, -0.1, 0.3],
    tall = [0.22, 0.28, 0.34],
    r = 0.06,
    jars = spots.map((x, i) => {
      const jar = seeThrough(vessel(r, tall[i], '#8b6a44', 0.86, 0.93));
      jar.position.set(x, top, 0);
      group.add(jar);
      return jar;
    }),
    per = 34,
    silt = makeSilt(group, per * 3),
    face = makeMeter(group, 0.74, top, 0.05),
    probe = makeProbe(group, [0.62, top + 0.06, -0.06]),
    rings = spots.map((x, i) => {
      const ring = mesh(new T.TorusGeometry(r + 0.025, 0.006, 8, 48), new T.MeshBasicMaterial({ color: gold }), x, top + 0.004, 0, false);
      ring.rotation.x = Math.PI / 2;
      group.add(ring);
      return ring;
    }),
    beds = spots.map((x) => {
      const bed = tube(r * 0.94, 1, mat('#4f3622', { roughness: 1, transparent: true }), x, top + 0.007, 0);
      bed.castShadow = false;
      bed.renderOrder = 3;
      group.add(bed);
      return bed;
    });
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2);
    return { a, b, c, dip: ease(seg(c, 0, 0.35)), salts: ease(seg(c, 0.35, 0.8)) };
  };
  return {
    group,
    view: { from: [0.35, 1.42, 1.75], at: [0.1, 0.92, 0] },
    update(f) {
      const s = state(f);
      jars.forEach((jar, i) => {
        clearing(jar, ease(s.b));
        const depth = tall[i] * 0.86;
        beds[i].scale.y = Math.max(0.0005, 0.02 * ease(s.b));
        beds[i].position.y = top + 0.007 + beds[i].scale.y / 2;
        for (let k = 0; k < per; k++) {
          const id = i * per + k,
            angle = rnd(id, 1) * 6.283,
            reach = r * 0.8 * Math.sqrt(rnd(id, 2)),
            start = top + 0.02 + rnd(id, 3) * (depth - 0.02),
            rest = top + 0.012 + rnd(id, 4) * 0.014,
            fall = ease(seg(s.b, rnd(id, 5) * 0.3, 0.7 + rnd(id, 5) * 0.3));
          silt.set(id, spots[i] + Math.cos(angle) * reach, mix(start, rest, fall), Math.sin(angle) * reach);
        }
        rings[i].visible = s.b === 0 && s.c === 0 && Math.min(2, Math.floor(s.a * 3)) === i;
      });
      silt.instanceMatrix.needsUpdate = true;
      probe.visible = s.c > 0;
      probe.position.set(spots[1], top + mix(0.42, 0.1, s.dip), 0);
      probe.lead();
      face.show(s.c > 0.35 ? (1.8 * s.salts).toFixed(1) : '-.-', s.c > 0.8 ? good : '#cfe6ee', 'mS/cm · EC');
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.35
        ? `<b style="color:${good}">EC ${(1.8 * s.salts).toFixed(1)} mS/cm</b><span>${t('Clear water, yet dissolved salts still carry current', 'ජලය පැහැදිලියි, නමුත් දියවූ ලවණ තවමත් ධාරාව ගෙන යයි')}</span>`
        : s.b > 0
          ? `<b>${t('Settling', 'තැන්පත් වෙමින්')}</b><span>${t('Suspended particles sink. The water above clears.', 'අවලම්බිත අංශු පතුලට බසී. ඉහළ ජලය පැහැදිලි වේ.')}</span>`
          : `<b>${t('Samples A, B, C', 'නියැදි A, B, C')}</b><span>${t('Three sample cylinders of the same muddy water', 'එකම බොර ජලය ඇති නියැදි සිලින්ඩර තුනක්')}</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        ...spots.map((x, i) => ({ at: [x, top + tall[i] + 0.06, 0], text: 'ABC'[i], show: s.c > 0 && i === 1 ? 0 : 1 })),
        { at: [spots[2] + 0.12, top + 0.03, 0.05], text: t('Sediment', 'අවසාදිතය'), show: seg(s.b, 0.7, 0.9) * (1 - s.c * 3), tone: '#e6c79a' },
        { at: [0.74, top + 0.24, 0.05], text: t('Conductivity meter', 'සන්නායකතා මානය'), show: s.c * 4, tone: gold },
      ];
    },
  };
}

/* ---------- 8 · Compare water samples fairly ---------- */
const samples = [
  ['X', 28, '7.2', 6],
  ['Y', 28, '8.0', 15],
  ['Z', 34, '7.6', 20],
];
function compare(t) {
  const group = new T.Group(),
    top = lab(group),
    spots = [-0.55, 0, 0.55],
    cards = [],
    columns = [],
    rings = [];
  samples.forEach((_, k) => {
    const x = spots[k],
      jar = vessel(0.085, 0.15, '#9ed6ea', 0.7, 0.6);
    jar.position.set(x, top, 0.05);
    // Thermometer: 20 to 40 °C along 0.16 m of the stem.
    const stem = tube(0.008, 0.26, mat('#f4f8fa', { roughness: 0.1, transparent: true, opacity: 0.35, depthWrite: false }), x + 0.04, top + 0.15, 0.03),
      column = tube(0.005, 1, mat('#e0483a', { roughness: 0.4 }), x + 0.04, top + 0.03, 0.03),
      card = paint(256, 208, () => {}),
      board = mesh(new T.PlaneGeometry(0.24, 0.195), new T.MeshBasicMaterial({ map: card }), x, top + 0.34, -0.2, false),
      ring = mesh(new T.TorusGeometry(0.12, 0.007, 8, 56), new T.MeshBasicMaterial({ color: good }), x, top + 0.005, 0.05, false);
    board.rotation.x = -0.25;
    ring.rotation.x = Math.PI / 2;
    column.castShadow = false;
    group.add(jar, stem, column, ball(0.011, mat('#e0483a', { roughness: 0.4 }), x + 0.04, top + 0.022, 0.03), box(0.26, 0.21, 0.02, mat('#1b2a31', { roughness: 0.6 }), x, top + 0.335, -0.215), board, ring, box(0.02, 0.26, 0.02, mat('#59656b'), x, top + 0.13, -0.24), box(0.14, 0.012, 0.1, mat('#59656b'), x, top + 0.006, -0.24));
    group.children[group.children.length - 5].rotation.x = -0.25;
    card.key = '';
    cards.push(card);
    columns.push(column);
    rings.push(ring);
  });
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2);
    return { a, b, c, warm: samples.map((_, k) => ease(seg(a, k * 0.25, k * 0.25 + 0.5))), read: samples.map((_, k) => seg(b, k * 0.25, k * 0.25 + 0.4)) };
  };
  return {
    group,
    view: { from: [0.2, 1.5, 1.85], at: [0, 0.98, 0] },
    update(f) {
      const s = state(f);
      samples.forEach(([name, temp, pH, ppt], k) => {
        const rise = 0.03 + ((temp - 20) / 20) * 0.16 * s.warm[k];
        columns[k].scale.y = rise;
        columns[k].position.y = top + 0.02 + rise / 2;
        const rows = [
            ['°C', s.warm[k] >= 1 ? String(temp) : '—'],
            ['pH', s.read[k] > 0.5 ? pH : '—'],
            ['ppt', s.read[k] >= 1 ? String(ppt) : '—'],
          ],
          dim = s.c > 0 && k === 2,
          key = rows.map((row) => row[1]).join() + dim;
        if (cards[k].key !== key) {
          cards[k].key = key;
          cards[k].redraw((pen, w, h) => {
            pen.fillStyle = '#07161c';
            pen.fillRect(0, 0, w, h);
            pen.globalAlpha = dim ? 0.4 : 1;
            pen.fillStyle = gold;
            pen.font = '800 30px system-ui, sans-serif';
            pen.textAlign = 'center';
            pen.fillText(`${t('Sample', 'නියැදිය')} ${name}`, w / 2, 38);
            rows.forEach(([unit, value], i) => {
              pen.textAlign = 'left';
              pen.fillStyle = '#9fc3cf';
              pen.font = '700 28px system-ui, sans-serif';
              pen.fillText(unit, 26, 88 + i * 48);
              pen.textAlign = 'right';
              pen.fillStyle = '#ffffff';
              pen.font = '800 38px system-ui, sans-serif';
              pen.fillText(value, w - 26, 90 + i * 48);
            });
            pen.globalAlpha = 1;
          });
        }
        rings[k].visible = k < 2 ? seg(s.c, 0.1, 0.3) > 0 : seg(s.c, 0.3, 0.5) > 0;
        rings[k].material.color.set(k < 2 ? good : bad);
      });
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.55
        ? `<b style="color:${good}">15 ppt &gt; 6 ppt</b><span>${t('At 28 °C, sample Y is saltier than X', '28 °C දී Y නියැදිය X ට වඩා ලවණ සහිතයි')}</span>`
        : s.c > 0
          ? `<b>28 °C = 28 °C</b><span>${t('X and Y make a fair comparison', 'X හා Y සාධාරණ සැසඳීමකි')}</span>`
          : s.b > 0
            ? `<b>15 ppt ≈ 15 g</b><span>${t('of salt in 1 kg of the sample', 'ලවණ, නියැදි කිලෝග්‍රෑමයක')}</span>`
            : `<b>${t('Temperature first', 'මුලින්ම උෂ්ණත්වය')}</b><span>${t('Temperature affects the other readings', 'උෂ්ණත්වය අනෙක් පාඨාංකවලට බලපායි')}</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [(spots[0] + spots[1]) / 2, top + 0.52, -0.2], text: t('fair comparison', 'සාධාරණ සැසඳීමකි'), show: seg(s.c, 0.1, 0.3), tone: good },
        { at: [spots[2], top + 0.52, -0.2], text: `34 °C · ${t('set aside', 'වෙන් කරන්න')}`, show: seg(s.c, 0.3, 0.5), tone: bad },
      ];
    },
  };
}

/* ---------- 9 · Water pH on the scale ---------- */
function scale(t) {
  const group = new T.Group(),
    top = lab(group),
    wide = 1.3,
    X = (pH) => -0.6 + (pH / 14) * 1.2,
    chart = sign(wide, 0.26, (pen, w, h) => {
      pen.fillStyle = '#12232b';
      pen.fillRect(0, 0, w, h);
      const left = (0.05 / wide) * w,
        span = (1.2 / wide) * w;
      for (let k = 0; k < 56; k++) {
        const pH = k / 4 + 0.125;
        pen.fillStyle = `hsl(${Math.round(pH * 20)}, 70%, ${Math.round(46 + 6 * Math.cos(pH))}%)`;
        pen.fillRect(left + (k / 56) * span, h * 0.14, span / 56 + 1, h * 0.46);
      }
      pen.fillStyle = '#ffffff';
      pen.fillRect(left + span / 2 - 2, h * 0.08, 4, h * 0.58);
      pen.font = `700 ${Math.round(h * 0.17)}px system-ui, sans-serif`;
      pen.textAlign = 'center';
      for (let k = 0; k <= 14; k += 2) pen.fillText(String(k), left + (k / 14) * span, h * 0.86);
    }, 1024),
    yChart = top + 0.5,
    pointer = mesh(new T.ConeGeometry(0.022, 0.05, 4), new T.MeshBasicMaterial({ color: gold }), 0, yChart + 0.105, -0.27, false),
    pins = [6.2, 8.4].map((pH) => box(0.008, 0.09, 0.006, new T.MeshBasicMaterial({ color: gold }), X(pH), yChart + 0.03, -0.27)),
    spots = [-0.55, -0.2, 0.15],
    liquids = ['#9fd6ee', '#e3f3f8', '#a8dcc4'];
  pointer.rotation.z = Math.PI;
  chart.position.set(0, yChart, -0.28);
  group.add(chart, box(wide + 0.04, 0.3, 0.02, mat('#2a3a42', { roughness: 0.6 }), 0, yChart, -0.295), box(0.03, 0.4, 0.03, mat('#59656b'), -0.5, top + 0.2, -0.31), box(0.03, 0.4, 0.03, mat('#59656b'), 0.5, top + 0.2, -0.31), pointer, ...pins);
  spots.forEach((x, i) => {
    const jar = vessel(i === 1 ? 0.06 : 0.08, i === 1 ? 0.11 : 0.15, liquids[i], 0.7, i === 1 ? 0.35 : 0.65);
    jar.position.set(x, top, 0.08);
    group.add(jar);
  });
  const face = makeMeter(group, 0.68, top, 0.08),
    probe = makeProbe(group, [0.56, top + 0.06, -0.03]),
    first = 6.2,
    second = 8.4,
    steady = (u, value) => value + 0.6 * (1 - u) * Math.cos(u * 13);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      // The electrode reads sample A, is rinsed, then reads sample B.
      x = c > 0 ? mix(mix(spots[0], spots[1], ease(seg(c, 0.1, 0.2))), spots[2], ease(seg(c, 0.4, 0.5))) : spots[0],
      dip = c > 0 ? 1 - seg(c, 0, 0.1) + seg(c, 0.2, 0.27) - seg(c, 0.33, 0.4) + seg(c, 0.5, 0.6) : ease(seg(b, 0, 0.3)),
      value = c > 0.6 ? steady(seg(c, 0.6, 0.9), second) : c > 0 ? (c < 0.05 ? first : null) : b > 0.3 ? steady(seg(b, 0.3, 0.8), first) : null,
      sweep = value ?? (b > 0 || c > 0 ? null : 14 * (a < 0.6 ? ease(seg(a, 0, 0.6)) : 1 - 0.5 * ease(seg(a, 0.6, 1))));
    return { a, b, c, x, dip: Math.min(1, Math.max(0, dip)), value, sweep, rinse: c > 0.2 && c < 0.4 };
  };
  return {
    group,
    view: { from: [0.3, 1.5, 1.9], at: [0.05, 0.98, 0] },
    update(f) {
      const s = state(f);
      probe.visible = s.b > 0 || s.c > 0;
      probe.position.set(s.x, top + mix(0.32, 0.05, ease(s.dip)), 0.08);
      probe.lead();
      pointer.visible = s.sweep !== null;
      if (pointer.visible) pointer.position.x = X(s.sweep);
      pins[0].visible = s.b >= 0.8 || s.c > 0;
      pins[1].visible = s.c >= 0.9;
      face.show(s.value === null ? '-.--' : s.value.toFixed(2), s.value === null ? '#cfe6ee' : good, 'pH · 25 °C');
    },
    hud(f) {
      const s = state(f);
      return s.c >= 0.9
        ? `<b style="color:${good}">B · pH 8.4</b><span>${t('above 7 · alkaline', '7 ට වැඩියි · භාෂ්මිකයි')}</span>`
        : s.c > 0
          ? `<b>${s.rinse ? t('Rinse', 'සෝදන්න') : t('Sample B', 'නියැදිය B')}</b><span>${t('Rinse between samples so one does not change the next', 'එක් නියැදියක් අනෙකට බල නොපාන ලෙස අතරමැද සෝදන්න')}</span>`
          : s.b >= 0.8
            ? `<b style="color:${good}">A · pH 6.2</b><span>${t('below 7 · slightly acidic', '7 ට අඩුයි · මදක් ආම්ලිකයි')}</span>`
            : s.b > 0
              ? `<b>${s.value === null ? '–.––' : s.value.toFixed(2)}</b><span>${t('Wait until the number stops drifting', 'අංකය වෙනස් වීම නවතින තෙක් රැඳෙන්න')}</span>`
              : `<b>pH 0 – 14</b><span>${t('Each whole step is ten times more acidic or alkaline', 'එක් පූර්ණ ඒකකයක් යනු දස ගුණයක වෙනසකි')}</span>`;
    },
    labels(f) {
      const s = state(f),
        hold = s.b + s.c > 0 ? 1 : 0;
      return [
        { at: [spots[0], top + 0.22, 0.14], text: t('Sample A', 'නියැදිය A'), show: 1 },
        { at: [spots[1], top + 0.18, 0.14], text: t('Rinse water', 'සේදුම් ජලය'), show: 1, tone: '#bfe9f5' },
        { at: [spots[2], top + 0.22, 0.14], text: t('Sample B', 'නියැදිය B'), show: 1 },
        { at: [X(3), yChart + 0.19, -0.27], text: `← ${t('more acidic', 'වඩා ආම්ලික')}`, show: Math.max(seg(s.a, 0.2, 0.5), hold), tone: bad },
        { at: [X(7), yChart + 0.19, -0.27], text: t('neutral', 'උදාසීන'), show: Math.max(seg(s.a, 0.6, 0.9), hold) },
        { at: [X(11), yChart + 0.19, -0.27], text: `${t('more alkaline', 'වඩා භාෂ්මික')} →`, show: Math.max(seg(s.a, 0.4, 0.7), hold), tone: '#c9b8ff' },
        { at: [X(first), yChart - 0.19, -0.27], text: 'A · 6.2', show: s.b >= 0.8 || s.c > 0 ? 1 : 0, tone: gold },
        { at: [X(second), yChart - 0.19, -0.27], text: 'B · 8.4', show: s.c >= 0.9 ? 1 : 0, tone: gold },
      ];
    },
  };
}

/* ---------- 10 · Turbidity and clarifying water ---------- */
function clarify(t) {
  const group = new T.Group(),
    top = lab(group),
    jarAt = [-0.5, 0.05],
    r = 0.15,
    jar = seeThrough(vessel(r, 0.32, '#8b6a44', 0.85, 0.93)),
    count = 70,
    silt = makeSilt(group, count),
    alum = ball(0.014, mat('#f6f8f9', { roughness: 0.6 }), jarAt[0], top + 0.6, jarAt[1]),
    stirrer = tube(0.006, 0.42, mat('#eaf6fa', { roughness: 0.1, transparent: true, opacity: 0.7 }), 0, 0, 0),
    // Turbidity meter: lamp, sample vial and a detector at a right angle to the beam.
    mx = 0.42,
    mz = 0.02,
    deck = top + 0.08,
    vial = vessel(0.032, 0.11, '#8b6a44', 0.8, 0.9),
    glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 }),
    beam = mesh(new T.CylinderGeometry(0.008, 0.008, 0.2, 12), glow('#fff3b0', 0.85), mx - 0.1, deck + 0.05, mz, false),
    through = mesh(new T.CylinderGeometry(0.006, 0.006, 0.14, 12), glow('#fff3b0', 0.3), mx + 0.1, deck + 0.05, mz, false),
    rays = Array.from({ length: 10 }, (_, k) => {
      // The first ray reaches the detector; the rest scatter around it.
      const angle = k === 0 ? Math.PI / 2 : Math.PI / 2 + (k % 2 ? 1 : -1) * (0.25 + Math.ceil(k / 2) * 0.22),
        long = k === 0 ? 0.13 : 0.07 + rnd(k, 3) * 0.04,
        ray = mesh(new T.CylinderGeometry(0.003, 0.003, long, 6), glow('#ffe27a', 0.8), mx + Math.cos(angle) * (0.03 + long / 2), deck + 0.05, mz + Math.sin(angle) * (0.03 + long / 2), false);
      ray.rotation.order = 'YXZ';
      ray.rotation.set(Math.PI / 2, -(angle - Math.PI / 2), 0);
      return ray;
    }),
    face = screen(),
    panel = mesh(new T.PlaneGeometry(0.18, 0.09), new T.MeshBasicMaterial({ map: face }), mx - 0.15, deck + 0.04, mz + 0.185, false);
  panel.rotation.x = -0.6;
  jar.position.set(jarAt[0], top, jarAt[1]);
  vial.position.set(mx, deck, mz);
  beam.rotation.z = through.rotation.z = Math.PI / 2;
  group.add(
    jar,
    alum,
    stirrer,
    box(0.56, 0.08, 0.5, mat('#1f4f55', { roughness: 0.45 }), mx, top + 0.04, mz + 0.01),
    box(0.21, 0.03, 0.12, mat('#10181d'), mx - 0.15, deck + 0.015, mz + 0.18),
    panel,
    vial,
    box(0.06, 0.07, 0.06, mat('#2b3338', { roughness: 0.5 }), mx - 0.22, deck + 0.035, mz),
    ball(0.014, glow('#fff6c4'), mx - 0.19, deck + 0.05, mz),
    box(0.06, 0.07, 0.03, mat('#2b3338', { roughness: 0.5 }), mx, deck + 0.035, mz + 0.18),
    box(0.03, 0.03, 0.004, mat('#3b74c9', { roughness: 0.3 }), mx, deck + 0.05, mz + 0.163),
    beam,
    through,
    ...rays,
  );
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      ntu = c > 0 ? mix(100, 40, ease(seg(c, 0.1, 0.5))) : b > 0 ? 100 : 100 * ease(seg(a, 0.2, 0.8));
    return { a, b, c, ntu, stir: seg(b, 0.2, 0.55), sink: ease(seg(b, 0.5, 1)), join: ease(seg(b, 0.35, 0.7)), measuring: (a > 0.1 && b === 0) || c > 0.05 };
  };
  return {
    group,
    view: { from: [0.25, 1.5, 1.85], at: [0, 0.92, 0] },
    update(f, time) {
      const s = state(f);
      clearing(jar, s.sink * 0.9);
      const depth = 0.32 * 0.85,
        whirl = Math.sin(s.stir * Math.PI);
      for (let k = 0; k < count; k++) {
        const angle = rnd(k, 1) * 6.283 + whirl * 5 * s.stir + s.stir * 9,
          reach = r * 0.82 * Math.sqrt(rnd(k, 2)),
          y0 = top + 0.02 + rnd(k, 3) * (depth - 0.02),
          cluster = (k % 7) * 0.898,
          fx = Math.cos(cluster) * r * 0.5 + (rnd(k, 4) - 0.5) * 0.03,
          fz = Math.sin(cluster) * r * 0.5 + (rnd(k, 5) - 0.5) * 0.03,
          fy = top + 0.012 + rnd(k, 6) * 0.02,
          x = mix(Math.cos(angle) * reach, fx, s.join),
          z = mix(Math.sin(angle) * reach, fz, s.join);
        silt.set(k, jarAt[0] + x, mix(mix(y0, mix(y0, fy, 0.25), s.join), fy, s.sink), jarAt[1] + z, mix(1, 1.9, s.join));
      }
      silt.instanceMatrix.needsUpdate = true;
      alum.visible = s.b > 0 && s.b < 0.25;
      alum.position.y = top + mix(0.62, depth, ease(s.b * 4));
      stirrer.visible = s.b > 0.15 && s.b < 0.62;
      const turn = s.stir * 14;
      stirrer.position.set(jarAt[0] + Math.cos(turn) * 0.07, top + 0.24, jarAt[1] + Math.sin(turn) * 0.07);
      stirrer.rotation.set(Math.sin(turn) * 0.25, 0, -Math.cos(turn) * 0.25);
      clearing(vial, 1 - s.ntu / 100);
      beam.visible = through.visible = s.measuring;
      const lit = Math.round(s.ntu / 10);
      rays.forEach((ray, k) => {
        ray.visible = s.measuring && k < lit;
        ray.material.opacity = 0.55 + 0.25 * Math.sin(time * 5 + k);
      });
      through.material.opacity = mix(0.75, 0.2, s.ntu / 100);
      face.show(s.measuring || s.b > 0 ? String(Math.round(s.ntu)) : '--', s.c >= 0.5 ? good : '#ffd9a0', 'NTU');
    },
    hud(f) {
      const s = state(f),
        before = s.a >= 0.8 || s.b > 0 || s.c > 0 ? '100' : '—',
        after = s.c >= 0.5 ? '40' : '—';
      return s.c >= 0.7
        ? `<b style="color:${good}">60 % ${t('removed', 'ඉවත් විය')}</b><span>(100 − 40) ÷ 100 × 100 · ${t('Clear water is not proof that it is safe to drink', 'ජලය පැහැදිලි වීම එය පානයට සුදුසු බවට සාක්ෂියක් නොවේ')}</span>`
        : `<b>${t('Before', 'පෙර')} ${before} · ${t('After', 'පසු')} ${after} NTU</b><span>${
            s.c > 0
              ? t('Test the clear layer on top, not the flocs', 'කැටි නොව ඉහළ පැහැදිලි ස්තරය මනින්න')
              : s.b > 0
                ? t('Stir gently, then leave it still to settle', 'සෙමින් කලවා, පසුව තැන්පත් වීමට නිශ්චලව තබන්න')
                : t('More scattered light means a higher NTU', 'විසිරෙන ආලෝකය වැඩි නම් NTU අගය ඉහළයි')
          }</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [mx, top + 0.3, mz], text: t('Turbidity meter', 'බොර බව මානය'), show: 1, tone: gold },
        { at: [mx - 0.22, deck + 0.13, mz], text: t('Lamp', 'පහන'), show: s.measuring ? 1 : 0 },
        { at: [mx + 0.02, deck + 0.02, mz + 0.24], text: t('Detector at 90°', '90° හි අනාවරකය'), show: s.measuring ? 1 : 0 },
        { at: [jarAt[0] + 0.12, top + 0.62, jarAt[1]], text: t('Alum', 'ඇලම්'), show: s.b > 0 && s.b < 0.25 ? 1 : 0 },
        { at: [jarAt[0] + 0.2, top + 0.04, jarAt[1] + 0.1], text: t('Flocs', 'කැටි'), show: s.sink * (1 - s.c * 0.4), tone: gold },
      ];
    },
  };
}

export const waterWorld = (job, t) => ({ 8: compare, 9: scale, 10: clarify })[job]?.(t) || cylinders(t);
