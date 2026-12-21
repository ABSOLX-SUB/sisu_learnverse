// Workshop 6 · Poultry, as realistic 3D scenes: a floor brooder and a table-top egg incubator.
// The figures match the worked examples in poultry-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, wood, shavings, screen } from './real-kit.js';

const rnd = (k, s = 1) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const turnTo = (from, to, u) => from + (((((to - from) % 6.2832) + 9.4248) % 6.2832) - 3.1416) * u;

/* ---------- Floor brooder ---------- */
function makeChick(parts) {
  const chick = new T.Group(),
    head = new T.Group(),
    add = (to, geometry, material, scale, at3) => {
      const m = mesh(geometry, material, ...at3);
      m.scale.set(...scale);
      to.add(m);
      return m;
    };
  add(chick, parts.round, parts.down, [0.045, 0.04, 0.056], [0, 0.047, 0]);
  add(chick, parts.round, parts.down, [0.02, 0.02, 0.022], [0, 0.06, -0.05]);
  for (const side of [-1, 1]) {
    add(chick, parts.round, parts.wing, [0.012, 0.024, 0.036], [side * 0.042, 0.05, -0.004]);
    add(chick, parts.leg, parts.beak, [0.004, 0.022, 0.004], [side * 0.016, 0.011, 0.004]);
    add(head, parts.round, parts.eye, [0.0045, 0.0045, 0.0045], [side * 0.016, 0.02, 0.02]);
  }
  add(head, parts.round, parts.down, [0.028, 0.027, 0.028], [0, 0.014, 0.006]);
  const beak = add(head, parts.cone, parts.beak, [0.008, 0.018, 0.008], [0, 0.01, 0.038]);
  beak.rotation.x = Math.PI / 2;
  head.position.set(0, 0.07, 0.034);
  chick.add(head);
  chick.userData.head = head;
  return chick;
}

function brooder(job, t) {
  const group = new T.Group(),
    overview = job !== 22,
    count = overview ? 12 : 16;
  room(group);
  // Litter floor inside a cardboard guard ring.
  const litter = mesh(new T.CircleGeometry(0.76, 64), mat('#ffffff', { map: shavings(), roughness: 1 }), 0, 0.012, 0);
  litter.rotation.x = -Math.PI / 2;
  litter.castShadow = false;
  group.add(litter);
  const card = mat('#b98a55', { roughness: 0.95, side: T.DoubleSide }),
    guard = tube(0.77, 0.32, card, 0, 0.16, 0, 0.77, true);
  group.add(guard);
  const rim = mesh(new T.TorusGeometry(0.77, 0.008, 8, 80), mat('#8f6a3e'), 0, 0.32, 0);
  rim.rotation.x = Math.PI / 2;
  group.add(rim);
  // A loose scatter of shavings so the floor is not flat.
  const curls = new T.InstancedMesh(new T.BoxGeometry(0.03, 0.004, 0.012), mat('#e3c488', { roughness: 1 }), 500),
    place = new T.Object3D();
  for (let i = 0; i < 500; i++) {
    const r = Math.sqrt(rnd(i, 11)) * 0.73,
      a = rnd(i, 12) * 6.2832;
    place.position.set(Math.cos(a) * r, 0.016 + rnd(i, 13) * 0.006, Math.sin(a) * r);
    place.rotation.set(rnd(i, 14) * 0.5, rnd(i, 15) * 6.28, rnd(i, 16) * 0.5);
    place.updateMatrix();
    curls.setMatrixAt(i, place.matrix);
  }
  curls.receiveShadow = true;
  group.add(curls);

  // Infrared heat lamp on a chain.
  const lamp = new T.Group(),
    metal = mat('#c9ced2', { metalness: 0.9, roughness: 0.3, side: T.DoubleSide }),
    bulb = ball(0.05, new T.MeshStandardMaterial({ color: '#ff4a22', emissive: '#ff3a12', emissiveIntensity: 2.4, roughness: 0.3 }), 0, -0.02, 0);
  bulb.castShadow = false;
  lamp.add(tube(0.17, 0.14, metal, 0, 0.05, 0, 0.05, true), tube(0.03, 0.06, mat('#2b2f33'), 0, 0.14, 0), bulb, tube(0.004, 2, mat('#555b60'), 0, 1.17, 0));
  const heat = new T.SpotLight('#ff6a30', 6, 1.5, 0.62, 0.9, 1.4);
  heat.castShadow = true;
  heat.shadow.mapSize.set(1024, 1024);
  heat.shadow.bias = -0.002;
  heat.target.position.set(0, -1, 0);
  lamp.add(heat, heat.target);
  group.add(lamp);
  const glow = mesh(
    new T.CircleGeometry(0.6, 48),
    new T.MeshBasicMaterial({
      map: paint(256, 256, (pen, w, h) => {
        const shade = pen.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w / 2);
        shade.addColorStop(0, '#ff6a30ff');
        shade.addColorStop(1, '#ff6a3000');
        pen.fillStyle = shade;
        pen.fillRect(0, 0, w, h);
      }),
      transparent: true,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    0,
    0.024,
    0,
    false,
  );
  glow.rotation.x = -Math.PI / 2;
  group.add(glow);

  // Tube feeder and bell drinker.
  const red = mat('#d6402f', { roughness: 0.45 }),
    feederAngle = (8.5 / count) * 6.2832,
    feeder = new T.Group(),
    drinker = new T.Group();
  feeder.add(tube(0.1, 0.03, red, 0, 0.03, 0, 0.11), tube(0.06, 0.2, mat('#f3efe6', { roughness: 0.4 }), 0, 0.14, 0), tube(0.065, 0.04, red, 0, 0.26, 0, 0.02));
  feeder.position.set(Math.cos(feederAngle) * 0.42, 0, Math.sin(feederAngle) * 0.42);
  const dome = mesh(new T.SphereGeometry(0.075, 32, 16, 0, 6.2832, 0, Math.PI / 2), mat('#f6f3ec', { roughness: 0.35 }), 0, 0.05, 0);
  drinker.add(tube(0.1, 0.03, red, 0, 0.03, 0, 0.11), tube(0.092, 0.006, mat('#4bb6e8', { roughness: 0.05, metalness: 0.2 }), 0, 0.046, 0), dome, tube(0.012, 0.02, red, 0, 0.13, 0));
  drinker.position.set(Math.cos(feederAngle + Math.PI) * 0.42, 0, Math.sin(feederAngle + Math.PI) * 0.42);
  group.add(feeder, drinker);

  // Thermometer: a probe at chick height and a screen on the guard.
  const reading = screen(),
    panel = new T.Group(),
    probe = new T.Group();
  panel.add(box(0.22, 0.13, 0.03, mat('#1d2a31', { roughness: 0.5 }), 0, 0, 0), mesh(new T.PlaneGeometry(0.19, 0.095), new T.MeshBasicMaterial({ map: reading }), 0, 0, 0.0155, false));
  panel.position.set(0.56, 0.42, -0.56);
  panel.rotation.y = 0.75;
  probe.add(tube(0.004, 0.5, mat('#aab4ba', { metalness: 0.8, roughness: 0.3 }), 0, 0.31, 0), ball(0.012, mat('#3da5e0', { roughness: 0.3 }), 0, 0.06, 0));
  probe.position.set(0.3, 0, -0.3);
  group.add(panel, probe);

  // Distance rings for the overview.
  const rings = [0.2, 0.4, 0.6].map((r) => {
    const ring = mesh(new T.RingGeometry(r - 0.004, r + 0.004, 96), new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, depthWrite: false }), 0, 0.03, 0, false);
    ring.rotation.x = -Math.PI / 2;
    group.add(ring);
    return ring;
  });

  // The flock.
  const parts = {
    round: new T.SphereGeometry(1, 24, 16),
    cone: new T.ConeGeometry(1, 1, 12),
    leg: new T.CylinderGeometry(1, 1, 1, 8),
    down: mat('#ffd75a', { roughness: 1 }),
    wing: mat('#f6c443', { roughness: 1 }),
    beak: mat('#f08a2c', { roughness: 0.6 }),
    eye: mat('#111111', { roughness: 0.2 }),
  };
  const flock = Array.from({ length: count }, (_, k) => {
    const chick = makeChick(parts),
      angle = (k / count) * 6.2832 + rnd(k, 3) * 0.14;
    group.add(chick);
    return {
      chick,
      angle,
      look: rnd(k, 8) * 6.2832,
      near: 0.1 + rnd(k, 4) * 0.13,
      far: 0.61 + rnd(k, 5) * 0.06,
      even: k % 2 ? 0.27 + rnd(k, 6) * 0.08 : 0.5 + rnd(k, 7) * 0.08,
      wide: 0.22 + rnd(k, 2) * 0.36,
    };
  });

  // Where the scene stands at demo position f.
  function state(f) {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2);
    if (overview) return { a, b, c, temp: 32, lamp: 0.72, mood: 2, spread: b > 0 || c > 0 ? mix(0.45, 1, ease(b)) : 0.45 };
    const temp = c > 0 ? mix(38, 33, ease(c)) : b > 0 ? mix(27, 38, ease(b)) : 27;
    return { a, b, c, temp, lamp: mix(1.05, 0.5, (temp - 27) / 11), mood: c > 0.7 ? 2 : c > 0 ? 3 : b > 0.7 ? 1 : b > 0 ? 3 : 0 };
  }
  // Radius and heading of one chick at f.
  function stand(bird, s) {
    const inward = bird.angle + Math.PI;
    if (overview) return [bird.wide * s.spread, turnTo(inward, bird.look, ease(s.b))];
    if (s.c > 0) return [mix(bird.far, bird.even, ease(s.c)), turnTo(bird.angle, bird.look, ease(s.c))];
    if (s.b > 0) return [mix(bird.near, bird.far, ease(s.b)), turnTo(inward, bird.angle, ease(s.b))];
    return [mix(bird.even, bird.near, 0.4 + 0.6 * ease(s.a)), turnTo(bird.look, inward, 0.4 + 0.6 * ease(s.a))];
  }
  const words = [
    [t('Too cool', 'සිසිල් වැඩියි'), t('lower the lamp', 'ලාම්පුව පහත් කරන්න'), '#ff8f73'],
    [t('Too hot', 'උණුසුම වැඩියි'), t('raise the lamp', 'ලාම්පුව ඔසවන්න'), '#ff8f73'],
    [t('Comfortable', 'සුවපහසුයි'), t('leave it as it is', 'එලෙසම තබන්න'), '#7dffd0'],
    [t('Changing…', 'වෙනස් වෙමින්…'), '', '#ffffff'],
  ];
  return {
    group,
    view: { from: [1.55, 1.5, 1.95], at: [0, 0.16, 0] },
    update(f, time) {
      const s = state(f),
        next = state(Math.min(1, f + 0.004));
      lamp.position.y = s.lamp;
      heat.intensity = 5 + 5 * ((1.05 - s.lamp) / 0.55);
      glow.material.opacity = 0.1 + 0.25 * ((1.05 - s.lamp) / 0.55);
      glow.scale.setScalar(0.8 + 0.4 * (s.lamp - 0.5));
      flock.forEach((bird, k) => {
        const [r, heading] = stand(bird, s),
          moving = Math.min(1, Math.abs(stand(bird, next)[0] - r) * 400),
          calm = s.mood === 2 || (overview && s.b === 1) ? 1 : 0,
          shiver = !overview && s.mood === 0 ? 0.0015 * Math.sin(time * 38 + k) : 0;
        bird.chick.position.set(Math.cos(bird.angle) * r + shiver, Math.abs(Math.sin(time * 13 + k)) * 0.014 * moving + 0.002 * Math.sin(time * 5 + k), Math.sin(bird.angle) * r);
        bird.chick.rotation.y = Math.PI / 2 - heading;
        bird.chick.userData.head.rotation.x = calm * Math.max(0, Math.sin(time * 2.6 + k * 1.7)) * 0.9;
      });
      const seen = overview ? seg(s.c, 0.4, 0.6) : 1;
      probe.position.y = mix(0.5, 0, seen);
      const known = !overview || s.c > 0.6;
      reading.show(known ? `${s.temp.toFixed(0)} °C` : '? °C', s.mood === 2 && known ? '#7dffd0' : s.mood === 3 ? '#ffffff' : known ? '#ff8f73' : '#cfe6ee');
      rings.forEach((ring) => (ring.material.opacity = overview ? 0.75 * s.c : 0));
    },
    hud(f) {
      const s = state(f);
      if (overview)
        return s.c > 0.6
          ? `<b style="color:#7dffd0">32 °C</b><span>${t('at chick height', 'පැටවුන්ගේ උස මට්ටමේ')}</span>`
          : `<b>? °C</b><span>${s.c > 0 ? t('Chicks stand 20 to 60 cm away', 'පැටවුන් 20 සිට 60 cm දුරින්') : t('Spacing is only a clue', 'පරතරය ඉඟියක් පමණි')}</span>`;
      const [name, advice, tone] = words[s.mood];
      return `<b style="color:${tone}">${s.temp.toFixed(0)} °C</b><span>${name}${advice ? ' · ' + advice : ''}</span>`;
    },
    labels(f) {
      const s = state(f),
        intro = 1 - (s.b + s.c > 0 ? 1 : s.a * 3);
      return [
        { at: [0, s.lamp + 0.22, 0], text: t('Heat lamp', 'තාප ලාම්පුව'), show: overview ? 1 - s.b * 3 : intro, tone: '#ffd166' },
        { at: [-0.74, 0.4, 0.2], text: t('Guard ring', 'ආරක්ෂක වළල්ල'), show: overview ? 0 : intro },
        { at: [feeder.position.x, 0.36, feeder.position.z], text: t('Feeder', 'ආහාර බඳුන'), show: overview ? 0 : intro },
        { at: [drinker.position.x, 0.24, drinker.position.z], text: t('Drinker', 'ජල බඳුන'), show: overview ? 0 : intro },
        ...[0.2, 0.4, 0.6].map((r) => ({ at: [r, 0.05, 0], text: `${r * 100} cm`, show: overview ? s.c * 2 : 0 })),
        { at: [0.3, 0.2, -0.3], text: t('Sensor', 'සංවේදකය'), show: overview ? seg(s.c, 0.4, 0.7) : 0, tone: '#8fd6ff' },
      ];
    },
  };
}

/* ---------- Table-top egg incubator ---------- */
const target = 37.5;
const chamber = (u) => {
  if (u < 1 / 3) return 35;
  const b = u * 3 - 1;
  if (b <= 1) return 35 + 3.1 * b;
  const c = b - 1;
  return c < 0.35 ? mix(38.1, 37.2, c / 0.35) : c < 0.65 ? mix(37.2, 37.8, (c - 0.35) / 0.3) : mix(37.8, 37.5, (c - 0.65) / 0.35);
};
function incubator(t) {
  const group = new T.Group();
  room(group, { wall: '#dcd6c8', band: '#7c8f9c' });
  const top = 0.75,
    timber = mat('#ffffff', { map: wood(), roughness: 0.7 }),
    foam = mat('#f2efe7', { roughness: 0.95 }),
    steel = mat('#b9c1c6', { metalness: 0.85, roughness: 0.3 });
  // Table.
  group.add(box(1.5, 0.05, 0.8, timber, 0.1, top - 0.025, 0));
  for (const x of [-0.58, 0.78]) for (const z of [-0.34, 0.34]) group.add(box(0.06, top - 0.05, 0.06, mat('#7b5230'), x, (top - 0.05) / 2, z));
  // Cabinet: five foam panels and a glass front.
  const w = 0.64,
    h = 0.42,
    d = 0.42,
    wall = 0.03;
  group.add(
    box(w, wall, d, foam, 0, top + wall / 2, 0),
    box(w, wall, d, foam, 0, top + h - wall / 2, 0),
    box(w, h, wall, foam, 0, top + h / 2, -d / 2 + wall / 2),
    box(wall, h, d, foam, -w / 2 + wall / 2, top + h / 2, 0),
    box(wall, h, d, foam, w / 2 - wall / 2, top + h / 2, 0),
  );
  const glass = mesh(
    new T.PlaneGeometry(w - 0.02, h - 0.02),
    new T.MeshPhysicalMaterial({ color: '#d6eef5', transparent: true, opacity: 0.16, roughness: 0.03, metalness: 0, clearcoat: 1, depthWrite: false }),
    0,
    top + h / 2,
    d / 2 - 0.004,
    false,
  );
  group.add(glass, box(w, 0.02, 0.02, mat('#8b949a'), 0, top + h - 0.01, d / 2), box(w, 0.02, 0.02, mat('#8b949a'), 0, top + 0.01, d / 2));
  // Water tray, wire rack and eggs.
  group.add(box(0.3, 0.012, 0.2, mat('#3f9fd4', { roughness: 0.05, metalness: 0.3 }), -0.1, top + wall + 0.012, 0), box(0.32, 0.02, 0.22, mat('#d9dde0'), -0.1, top + wall + 0.006, 0));
  const rack = top + 0.13;
  for (let i = 0; i < 9; i++) group.add(box(0.004, 0.004, 0.34, steel, -0.26 + i * 0.065, rack, 0));
  for (const z of [-0.17, 0.17]) group.add(box(0.54, 0.006, 0.006, steel, 0, rack, z));
  const shell = [mat('#f3e4ca', { roughness: 0.55 }), mat('#dcb48c', { roughness: 0.55 })],
    eggShape = new T.SphereGeometry(1, 28, 20);
  for (let i = 0; i < 10; i++) {
    const egg = mesh(eggShape, shell[(i * 3) % 2 ? 1 : 0], -0.2 + (i % 5) * 0.1, rack + 0.027, i < 5 ? -0.07 : 0.07);
    egg.scale.set(0.023, 0.023, 0.03);
    egg.rotation.y = rnd(i, 21) * 0.6 - 0.3;
    group.add(egg);
  }
  // Heater bulb.
  const bulbGlow = new T.MeshStandardMaterial({ color: '#fff1c4', emissive: '#ffb347', emissiveIntensity: 0, roughness: 0.25 }),
    bulb = ball(0.032, bulbGlow, -0.18, top + h - wall - 0.06, -0.05),
    warm = new T.PointLight('#ffb060', 0, 1.6, 1.8);
  bulb.castShadow = false;
  warm.position.copy(bulb.position);
  group.add(tube(0.018, 0.03, mat('#2c3136'), -0.18, top + h - wall - 0.015, -0.05), bulb, warm);
  // Sensor probe.
  const sensorTip = [0.2, rack + 0.09, 0.02];
  group.add(tube(0.003, 0.17, steel, 0.2, top + h - wall - 0.085, 0.02), ball(0.011, mat('#3da5e0', { roughness: 0.3 }), ...sensorTip));
  // Controller on top, with screen and lamp, and cables to the bulb and probe.
  const reading = screen(),
    lampOn = new T.MeshStandardMaterial({ color: '#40464b', emissive: '#ff8a2a', emissiveIntensity: 0 }),
    unit = [0.02, top + h + 0.06, 0.02];
  group.add(
    box(0.26, 0.12, 0.14, mat('#232d34', { roughness: 0.5 }), ...unit),
    mesh(new T.PlaneGeometry(0.15, 0.075), new T.MeshBasicMaterial({ map: reading }), unit[0] - 0.035, unit[1], unit[2] + 0.0705, false),
    ball(0.011, lampOn, unit[0] + 0.085, unit[1] + 0.015, unit[2] + 0.07),
    box(0.1, 0.008, 0.008, mat('#d7a437'), -0.14, top + h + 0.006, -0.03),
    box(0.1, 0.008, 0.008, mat('#3da5e0'), 0.17, top + h + 0.006, 0.02),
  );
  // Chart recorder beside the cabinet.
  const chart = paint(512, 384, () => {}),
    board = new T.Group();
  board.add(box(0.42, 0.33, 0.025, mat('#1d2a31', { roughness: 0.5 }), 0, 0, 0), mesh(new T.PlaneGeometry(0.39, 0.3), new T.MeshBasicMaterial({ map: chart }), 0, 0, 0.0135, false), box(0.16, 0.02, 0.12, mat('#1d2a31'), 0, -0.175, 0));
  board.position.set(0.62, top + 0.185, 0.08);
  board.rotation.y = -0.5;
  group.add(board);
  let drawn = -1;
  function plot(f) {
    if (Math.abs(f - drawn) < 0.002) return;
    drawn = f;
    chart.redraw((pen, cw, ch) => {
      const x = (u) => 60 + u * (cw - 90),
        y = (v) => ch - 50 - ((v - 34.5) / 4) * (ch - 100);
      pen.fillStyle = '#07161c';
      pen.fillRect(0, 0, cw, ch);
      pen.strokeStyle = '#cfe6ee';
      pen.lineWidth = 3;
      pen.beginPath();
      pen.moveTo(60, 40);
      pen.lineTo(60, ch - 50);
      pen.lineTo(cw - 30, ch - 50);
      pen.stroke();
      pen.fillStyle = '#cfe6ee';
      pen.font = '600 22px system-ui, sans-serif';
      pen.textAlign = 'right';
      for (const v of [35, 36, 37, 38]) pen.fillText(String(v), 50, y(v) + 8);
      pen.strokeStyle = '#7dffd0';
      pen.setLineDash([12, 9]);
      pen.beginPath();
      pen.moveTo(60, y(target));
      pen.lineTo(cw - 30, y(target));
      pen.stroke();
      pen.setLineDash([]);
      pen.fillStyle = '#7dffd0';
      pen.textAlign = 'left';
      pen.fillText('37.5 °C', 70, y(target) - 10);
      pen.strokeStyle = '#ff8f73';
      pen.lineWidth = 6;
      pen.lineJoin = 'round';
      pen.beginPath();
      for (let k = 0; k <= 60; k++) pen[k ? 'lineTo' : 'moveTo'](x((k / 60) * f), y(chamber((k / 60) * f)));
      pen.stroke();
      pen.fillStyle = '#ff8f73';
      pen.beginPath();
      pen.arc(x(f), y(chamber(f)), 9, 0, 7);
      pen.fill();
    });
  }
  const state = (f) => {
    const now = chamber(f);
    return { now, on: at(f, 1) > 0 && now < target - 0.001, error: now - target };
  };
  let power = 0;
  return {
    group,
    view: { from: [0.95, 1.45, 1.75], at: [0.15, 0.98, 0] },
    update(f) {
      const s = state(f);
      power += ((s.on ? 1 : 0) - power) * 0.15;
      bulbGlow.emissiveIntensity = 0.15 + 3.2 * power;
      warm.intensity = 2.2 * power;
      lampOn.emissiveIntensity = 2.5 * power;
      reading.show(`${s.now.toFixed(1)}°`, Math.abs(s.error) < 0.35 ? '#7dffd0' : '#ff8f73', `${t('target', 'ඉලක්කය')} 37.5°`);
      plot(f);
    },
    hud(f) {
      const s = state(f),
        sign = s.error > 0.04 ? '+' : s.error < -0.04 ? '−' : '';
      return `<b style="color:${Math.abs(s.error) < 0.35 ? '#7dffd0' : '#ff8f73'}">${s.now.toFixed(1)} °C</b><span>${t('Error', 'දෝෂය')} ${sign}${Math.abs(s.error).toFixed(1)} °C · ${s.on ? t('Heater ON', 'තාපකය ක්‍රියාත්මකයි') : t('Heater OFF', 'තාපකය නිවා ඇත')}</span>`;
    },
    labels(f) {
      const a = at(f, 0),
        intro = at(f, 1) > 0 ? 0 : 1;
      return [
        { at: [-0.18, top + h - 0.02, 0.12], text: t('Heater', 'තාපකය'), show: intro * seg(a, 0.05, 0.25), tone: '#ffd166' },
        { at: [sensorTip[0], sensorTip[1] + 0.06, 0.2], text: t('Sensor', 'සංවේදකය'), show: intro * seg(a, 0.3, 0.5), tone: '#8fd6ff' },
        { at: [-0.05, rack + 0.11, 0.2], text: t('Eggs', 'බිත්තර'), show: intro * seg(a, 0.55, 0.75) },
        { at: [unit[0], unit[1] + 0.12, unit[2]], text: t('Controller', 'පාලකය'), show: intro * seg(a, 0.75, 0.95) },
      ];
    },
  };
}

export const poultryWorld = (job, t) => (job === 21 ? incubator(t) : brooder(job, t));
