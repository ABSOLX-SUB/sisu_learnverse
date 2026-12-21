// Workshop 5 · Aquaculture, as realistic 3D scenes in a fish room.
// The figures match the worked examples in aqua-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, bench, vessel, screen } from './real-kit.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
const rnd = (k, s) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
function stretch(part, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  part.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  part.scale.y = length;
  part.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return part;
}
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 8), material, 0, 0, 0, false), from, to);
const clearSkin = (color, opacity) => mat(color, { roughness: 0.05, transparent: true, opacity, depthWrite: false });

// A fish facing +x. wag(time) beats its tail; face(dir) turns it left (-1) or right (1).
function makeFish(color, size = 1, belly = '#f4efe2') {
  const fish = new T.Group(),
    skin = mat(color, { roughness: 0.35, metalness: 0.2 }),
    body = mesh(new T.SphereGeometry(1, 20, 14), skin),
    under = mesh(new T.SphereGeometry(1, 16, 10), mat(belly, { roughness: 0.4 }), 0.004, -0.008, 0),
    tail = new T.Group(),
    fin = mesh(new T.ConeGeometry(0.032, 0.05, 4), skin, -0.03, 0, 0),
    dorsal = mesh(new T.ConeGeometry(0.02, 0.03, 4), skin, -0.005, 0.036, 0),
    dark = mat('#11161a', { roughness: 0.2 });
  body.scale.set(0.07, 0.034, 0.022);
  under.scale.set(0.058, 0.026, 0.019);
  fin.rotation.z = -Math.PI / 2;
  fin.scale.z = 0.18;
  dorsal.scale.z = 0.15;
  dorsal.rotation.z = 0.5;
  tail.position.x = -0.055;
  tail.add(fin);
  fish.add(body, under, tail, dorsal, ball(0.006, dark, 0.048, 0.008, 0.014), ball(0.006, dark, 0.048, 0.008, -0.014));
  for (const side of [1, -1]) {
    const pectoral = mesh(new T.ConeGeometry(0.012, 0.028, 4), skin, 0.015, -0.012, side * 0.02);
    pectoral.scale.z = 0.2;
    pectoral.rotation.set(side * 0.9, 0, 2.2);
    fish.add(pectoral);
  }
  fish.scale.setScalar(size);
  fish.wag = (time, speed = 8) => (tail.rotation.y = Math.sin(time * speed) * 0.5);
  fish.face = (dir) => (fish.rotation.y = dir > 0 ? 0 : Math.PI);
  return fish;
}
// A water plant rooted at a point; sway(time) moves its blades.
function makeWeed(tall, tone = '#3f9a4a') {
  const weed = new T.Group(),
    green = mat(tone, { roughness: 0.6 });
  for (let k = 0; k < 6; k++) {
    const blade = new T.Group(),
      leaf = mesh(new T.SphereGeometry(1, 10, 10), green, 0, 0, 0),
      high = tall * (0.6 + rnd(k, tall) * 0.4);
    leaf.scale.set(0.013, high / 2, 0.004);
    leaf.position.y = high / 2;
    blade.add(leaf);
    blade.rotation.y = k * 1.1;
    blade.userData.lean = (rnd(k, 3) - 0.5) * 0.5;
    weed.add(blade);
  }
  weed.sway = (time) => weed.children.forEach((blade, k) => (blade.rotation.z = blade.userData.lean + Math.sin(time * 1.3 + k) * 0.08));
  return weed;
}
// A glass aquarium standing on the bench. Returns its water levels and a tick for bubbles.
function makeTank(group, cx, top, w, h, d) {
  const frame = mat('#1b2126', { roughness: 0.5 }),
    floor = top + 0.035,
    surface = top + h * 0.88,
    glass = mesh(new T.BoxGeometry(w, h, d), clearSkin('#dff6ff', 0.16), cx, top + h / 2, 0, false),
    water = mesh(new T.BoxGeometry(w - 0.015, surface - top, d - 0.015), clearSkin('#49b4cf', 0.34), cx, (surface + top) / 2, 0, false),
    bubbles = Array.from({ length: 8 }, () => ball(0.006, glow('#eafaff', 0.8), cx + w / 2 - 0.08, floor, -d / 2 + 0.07));
  water.renderOrder = 4;
  glass.renderOrder = 5;
  group.add(box(w - 0.015, 0.03, d - 0.015, mat('#c9a36b', { roughness: 1 }), cx, top + 0.02, 0), box(w + 0.02, 0.012, d + 0.02, frame, cx, top + 0.006, 0), water, glass, ...bubbles, tube(0.02, 0.02, mat('#9aa3a8', { roughness: 0.9 }), cx + w / 2 - 0.08, floor + 0.01, -d / 2 + 0.07));
  for (const z of [-d / 2, d / 2]) group.add(box(w + 0.02, 0.014, 0.014, frame, cx, top + h, z));
  for (const x of [-w / 2, w / 2]) group.add(box(0.014, 0.014, d + 0.02, frame, cx + x, top + h, 0));
  // Pebbles on the gravel.
  for (let k = 0; k < 14; k++) {
    const pebble = ball(0.012 + rnd(k, 1) * 0.012, mat(k % 2 ? '#8d8676' : '#b5ab95', { roughness: 1 }), cx + (rnd(k, 2) - 0.5) * (w - 0.1), floor, (rnd(k, 3) - 0.5) * (d - 0.1));
    pebble.scale.y = 0.6;
    group.add(pebble);
  }
  return {
    floor,
    surface,
    tick(time) {
      bubbles.forEach((bubble, k) => {
        const rise = (time * 0.35 + k / 8) % 1;
        bubble.position.y = mix(floor + 0.02, surface, rise);
        bubble.position.x = cx + w / 2 - 0.08 + Math.sin(time * 3 + k) * 0.008;
      });
    },
  };
}
// The fish room: bench, window and a rack of stock tanks along the back wall.
function fishRoom(group) {
  room(group, { wall: '#e3e7ea', band: '#4f7f95' });
  const top = bench(group, 2.2, 0.9),
    steel = mat('#8f979c', { metalness: 0.6, roughness: 0.4 }),
    frame = mat('#f2f2ee', { roughness: 0.6 });
  for (const y of [0.75, 1.35]) {
    group.add(box(2.5, 0.03, 0.34, steel, 0.4, y, -2.4));
    for (let k = 0; k < 3; k++) {
      const x = -0.4 + k * 0.8;
      group.add(mesh(new T.BoxGeometry(0.7, 0.36, 0.3), glow(k % 2 ? '#3e9fb8' : '#4fb7a8', 0.85), x, y + 0.2, -2.4, false), box(0.72, 0.02, 0.32, mat('#1b2126'), x, y + 0.39, -2.4));
    }
  }
  for (const x of [-0.85, 1.65]) group.add(box(0.04, 1.75, 0.04, steel, x, 0.875, -2.4));
  group.add(mesh(new T.PlaneGeometry(1, 0.8), glow('#d9f0ff'), -1.75, 1.9, -2.585, false), box(1.1, 0.05, 0.06, frame, -1.75, 2.32, -2.57), box(1.1, 0.05, 0.08, frame, -1.75, 1.48, -2.56), box(0.05, 0.85, 0.06, frame, -2.28, 1.9, -2.57), box(0.05, 0.85, 0.06, frame, -1.22, 1.9, -2.57));
  return top;
}

/* ---------- Workshop overview: two fish measured against fixed plants ---------- */
function tank(t) {
  const group = new T.Group(),
    top = fishRoom(group),
    pool = makeTank(group, 0, top, 1.5, 0.5, 0.45),
    weeds = [-0.45, 0, 0.45].map((x, k) => {
      const weed = makeWeed(0.2 + k * 0.05);
      weed.position.set(x, pool.floor, -0.08);
      group.add(weed);
      return weed;
    }),
    a0 = [-0.55, top + 0.3, 0.06],
    b0 = [0.55, top + 0.17, 0.12],
    fishA = makeFish('#f08a3a'),
    fishB = makeFish('#5f8fc9'),
    tracks = [a0, b0].map((from) => rod(0.004, glow(gold), from, from)),
    starts = [a0, b0].map((from) => ball(0.01, glow(gold), from[0], from[1] + 0.06, from[2])),
    marker = mesh(new T.TorusGeometry(0.1, 0.005, 8, 40), glow(gold), 0, 0, 0, false);
  fishB.face(-1);
  group.add(fishA, fishB, ...tracks, ...starts, marker);
  const where = (f) => {
    const { b } = phases(f),
      swim = ease(b);
    return [mix(a0[0], -0.1, swim), mix(b0[0], -0.38, swim)];
  };
  return {
    group,
    view: { from: [0.35, 1.3, 1.9], at: [0, 0.98, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        [ax, bx] = where(f),
        moving = b > 0 && b < 1;
      fishA.position.set(ax, a0[1] + Math.sin(time * 1.5) * 0.006, a0[2]);
      fishB.position.set(bx, b0[1] + Math.sin(time * 1.5 + 2) * 0.006, b0[2]);
      fishA.wag(time, moving ? 12 : 5);
      fishB.wag(time + 1, moving ? 16 : 5);
      weeds.forEach((weed) => weed.sway(time));
      pool.tick(time);
      tracks.forEach((track, k) => {
        const from = k ? b0 : a0;
        track.visible = starts[k].visible = c > 0;
        stretch(track, [from[0], from[1] + 0.06, from[2]], [(k ? bx : ax) + 0.001, from[1] + 0.06, from[2]]);
      });
      marker.visible = b === 0 && c === 0;
      const pick = a < 0.5 ? fishA : fishB;
      marker.position.copy(pick.position);
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.5
        ? say(t('B went farther', 'B වැඩි දුරක් ගියේය'), t('In the same time, fish B travelled farther', 'එකම කාලයේදී B මාළුවා වැඩි දුරක් ගියේය'), good)
        : c > 0
          ? say(t('Fixed markers', 'ස්ථාවර සලකුණු'), t('The plants do not move, so measure from them', 'පැළ චලනය නොවන බැවින් ඒවායින් මනින්න'))
          : b > 0
            ? say(t('Observe', 'නිරීක්ෂණය'), t('Watch where the head points and how the tail beats', 'හිස යොමු වන දිශාව හා වලිගය ගැසෙන අයුරු බලන්න'))
            : say(t('Two fish', 'මාළු දෙදෙනෙක්'), t('Two fish among three fixed plants', 'ස්ථාවර පැළ තුනක් අතර මාළු දෙදෙනෙක්'));
    },
    labels(f) {
      const { b, c } = phases(f),
        [ax, bx] = where(f),
        parts = seg(b, 0.1, 0.3) * (1 - c * 4);
      return [
        { at: [ax, a0[1] + 0.1, a0[2]], text: 'A', show: 1, tone: gold },
        { at: [bx, b0[1] - 0.08, b0[2]], text: 'B', show: 1, tone: gold },
        { at: [ax + 0.1, a0[1] + 0.03, a0[2]], text: t('head', 'හිස'), show: parts },
        { at: [ax - 0.12, a0[1] - 0.05, a0[2]], text: t('tail', 'වලිගය'), show: parts },
      ];
    },
  };
}

/* ---------- 17 · Acclimatising new fish ---------- */
function settle(t) {
  const group = new T.Group(),
    top = fishRoom(group),
    tx = -0.4,
    pool = makeTank(group, tx, top, 1, 0.5, 0.45),
    weed = makeWeed(0.24),
    resident = makeFish('#5f8fc9', 0.9),
    newcomer = makeFish('#f08a3a', 0.7),
    bag = new T.Group(),
    knot = tube(0.012, 0.05, mat('#e9eef0', { roughness: 0.4 }), 0, 0.15, 0, 0.03),
    card = paint(256, 208, () => {}),
    board = mesh(new T.PlaneGeometry(0.32, 0.26), new T.MeshBasicMaterial({ map: card }), 0.72, top + 0.36, -0.18, false),
    home = [0.62, top + 0.1, 0.12],
    afloat = [tx + 0.12, pool.surface - 0.05, 0.02];
  weed.position.set(tx - 0.3, pool.floor, -0.08);
  const skin = mesh(new T.SphereGeometry(0.1, 24, 16), clearSkin('#eaf8ff', 0.3), 0, 0, 0, false),
    fill = mesh(new T.SphereGeometry(0.092, 24, 16, 0, 6.3, 1.2, 2), clearSkin('#6cc6dc', 0.4), 0, 0, 0, false);
  skin.scale.y = fill.scale.y = 1.2;
  skin.renderOrder = 7;
  fill.renderOrder = 6;
  bag.add(skin, fill, knot);
  board.rotation.x = -0.2;
  group.add(weed, resident, newcomer, bag, board, box(0.34, 0.28, 0.02, mat('#1b2a31', { roughness: 0.6 }), 0.72, top + 0.357, -0.195), box(0.02, 0.24, 0.02, mat('#59656b'), 0.72, top + 0.12, -0.22), box(0.14, 0.012, 0.1, mat('#59656b'), 0.72, top + 0.006, -0.22));
  group.children[group.children.length - 3].rotation.x = -0.2;
  card.key = '';
  const state = (f) => {
    const { a, b, c } = phases(f),
      into = ease(seg(b, 0, 0.3)),
      at0 = c > 0 || b >= 0.3 ? afloat : [mix(home[0], afloat[0], into), mix(home[1], afloat[1], into) + 0.3 * Math.sin(Math.PI * into), mix(home[2], afloat[2], into)],
      warm = Math.round(22 + 6 * ease(seg(b, 0.3, 1)));
    return { a, b, c, at: at0, bag: c > 0 ? 28 : warm, minutes: Math.round(15 * seg(b, 0.3, 1)), open: ease(seg(c, 0, 0.3)), out: ease(seg(c, 0.5, 1)) };
  };
  return {
    group,
    view: { from: [0.4, 1.35, 1.9], at: [0.05, 0.98, 0] },
    update(f, time) {
      const s = state(f),
        gap = 28 - s.bag;
      bag.position.set(s.at[0], s.at[1] + (s.b >= 0.3 || s.c > 0 ? Math.sin(time * 1.6) * 0.006 : 0), s.at[2]);
      bag.rotation.z = -0.9 * s.open;
      knot.visible = s.open < 0.5;
      skin.material.opacity = mix(0.3, 0.12, s.out);
      fill.visible = s.out < 0.6;
      const inBag = [bag.position.x + Math.sin(time * 0.9) * 0.02, bag.position.y - 0.02, bag.position.z],
        free = [tx - 0.2, pool.surface - 0.2, 0.08];
      newcomer.position.set(mix(inBag[0], free[0], s.out), mix(inBag[1], free[1], s.out), mix(inBag[2], free[2], s.out));
      newcomer.face(s.out > 0 ? -1 : Math.sin(time * 0.9) > 0 ? 1 : -1);
      newcomer.wag(time, s.out > 0 && s.out < 1 ? 14 : 6);
      resident.position.set(tx + 0.28 * Math.sin(time * 0.35), top + 0.16, -0.05);
      resident.face(Math.cos(time * 0.35));
      resident.wag(time, 7);
      weed.sway(time);
      pool.tick(time);
      const rows = [
          [t('Bag', 'මල්ල'), s.a > 0.2 || s.b > 0 || s.c > 0 ? `${s.bag} °C` : '—', '#ffffff'],
          [t('Tank', 'ටැංකිය'), s.a > 0.5 || s.b > 0 || s.c > 0 ? '28 °C' : '—', '#ffffff'],
          [t('Gap', 'වෙනස'), s.a > 0.8 || s.b > 0 || s.c > 0 ? `${gap} °C` : '—', gap < 0.5 ? good : bad],
        ],
        key = rows.map((row) => row[1]).join();
      if (card.key !== key) {
        card.key = key;
        card.redraw((pen, w, h) => {
          pen.fillStyle = '#07161c';
          pen.fillRect(0, 0, w, h);
          rows.forEach(([name, value, tone], i) => {
            pen.textAlign = 'left';
            pen.fillStyle = gold;
            pen.font = '700 26px system-ui, sans-serif';
            pen.fillText(name, 22, 58 + i * 60);
            pen.textAlign = 'right';
            pen.fillStyle = tone;
            pen.font = '800 40px system-ui, sans-serif';
            pen.fillText(value, w - 22, 62 + i * 60);
          });
        });
      }
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.5
        ? say(t('Released', 'මුදා හැරියා'), t('The fish swims out by itself into matched water', 'මාළුවා සමාන තත්ත්වයේ ජලයට තනිවම පිහිනා යයි'), good)
        : s.c > 0
          ? say(t('Mix slowly', 'සෙමින් මිශ්‍ර කරන්න'), t('Add tank water to the bag a little at a time', 'ටැංකි ජලය ටිකෙන් ටික මල්ලට එක් කරන්න'))
          : s.b > 0
            ? say(`${t('Gap', 'වෙනස')} ${28 - s.bag} °C`, t('Heat passes through the bag. The gap closes slowly.', 'තාපය මල්ල හරහා ගමන් කරයි. වෙනස සෙමින් අඩු වේ.'), 28 - s.bag < 0.5 ? good : '#ffffff')
            : say(s.a > 0.8 ? '28 − 22 = 6 °C' : t('Measure both', 'දෙකම මනින්න'), t('A sudden change of 6 °C would stress the fish', '6 °C ක හදිසි වෙනසක් මාළුවාට පීඩාකාරීය'), s.a > 0.8 ? bad : '#ffffff');
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [s.at[0], s.at[1] + 0.24, s.at[2]], text: `${s.minutes} ${t('min', 'මිනිත්තු')}`, show: seg(s.b, 0.3, 0.4) * (1 - s.c * 4) },
        { at: [home[0], top + 0.02, home[2] + 0.22], text: t('New fish in its bag', 'මල්ලේ ඇති නව මාළුවා'), show: 1 - s.b * 6, tone: gold },
      ];
    },
  };
}

/* ---------- 18 · Mixing a fish feed ---------- */
const mixParts = [
  ['Fish meal~මාළු කුඩු', 50, '#c98a52'],
  ['Rice bran~සහල් නිවුඩු', 25, '#e3c98f'],
  ['Binder~බන්ධකය', 15, '#3fd0b0'],
  ['Vitamins~විටමින්', 10, '#b9a2ff'],
];
function feed(t) {
  const group = new T.Group(),
    top = fishRoom(group),
    jars = mixParts.map(([, percent, color], k) => {
      const jar = vessel(0.055, 0.15, color, 0.01, 1);
      jar.position.set(-0.92 + k * 0.17, top, 0.05);
      jar.liquid.material.roughness = 0.9;
      group.add(jar);
      return { jar, percent };
    }),
    card = paint(512, 320, () => {}),
    board = mesh(new T.PlaneGeometry(0.5, 0.31), new T.MeshBasicMaterial({ map: card }), -0.66, top + 0.42, -0.2, false),
    face = screen(),
    panel = mesh(new T.PlaneGeometry(0.14, 0.07), new T.MeshBasicMaterial({ map: face }), 0, top + 0.03, 0.262, false),
    layers = mixParts.map(([, , color]) => tube(0.085, 1, mat(color, { roughness: 0.95 }), 0, top, 0.1)),
    cups = [0.45, 0.78].map((x) => {
      const cup = vessel(0.09, 0.2, '#bfe6f2', 0.8, 0.45);
      cup.position.set(x, top, 0.05);
      cup.children.forEach((part) => (part.material.depthWrite = false));
      group.add(cup);
      return cup;
    }),
    pellets = Array.from({ length: 4 }, (_, k) => tube(0.012, 0.02, mat('#b97a45', { roughness: 0.9 }), 0.45 + (k - 1.5) * 0.03, top, 0.05 + (k % 2) * 0.03)),
    crumbs = Array.from({ length: 16 }, () => ball(0.008, mat('#b97a45', { roughness: 0.9, transparent: true }), 0.78, top, 0.05)),
    cloud = new T.Color('#bfe6f2'),
    murk = new T.Color('#a98a63');
  board.rotation.x = -0.15;
  panel.rotation.x = -0.5;
  crumbs.forEach((crumb) => (crumb.renderOrder = 3));
  group.add(board, box(0.53, 0.34, 0.02, mat('#1b2a31', { roughness: 0.6 }), -0.66, top + 0.418, -0.215), box(0.02, 0.28, 0.02, mat('#59656b'), -0.66, top + 0.14, -0.24), box(0.3, 0.04, 0.3, mat('#2b3338', { roughness: 0.5 }), 0, top + 0.02, 0.1), tube(0.12, 0.008, mat('#c9ced2', { metalness: 0.8, roughness: 0.3 }), 0, top + 0.046, 0.1), panel, mesh(new T.CylinderGeometry(0.1, 0.07, 0.11, 40, 1, true), mat('#f1f3f4', { roughness: 0.3, side: T.DoubleSide }), 0, top + 0.105, 0.1), ...layers, ...pellets, ...crumbs);
  group.children[group.children.indexOf(board) + 1].rotation.x = -0.15;
  card.key = '';
  const state = (f) => {
    const { a, b, c } = phases(f);
    return { a, b, c, grown: mixParts.map((_, k) => ease(seg(a, k * 0.2, k * 0.2 + 0.3))), read: mixParts.map((_, k) => (c > 0 ? 1 : seg(b, k * 0.2, k * 0.2 + 0.25))) };
  };
  return {
    group,
    view: { from: [0.15, 1.45, 1.95], at: [-0.05, 0.98, 0] },
    update(f) {
      const s = state(f);
      let mass = 0,
        stack = top + 0.052;
      jars.forEach(({ jar, percent }, k) => {
        jar.fill(Math.max(0.01, (percent / 56) * (s.b > 0 || s.c > 0 ? 1 : s.grown[k])));
        const share = ((80 * percent) / 100) * s.read[k],
          thick = Math.max(0.0005, share * 0.0011);
        mass += share;
        layers[k].visible = share > 0.2;
        layers[k].scale.y = thick;
        layers[k].position.y = stack + thick / 2;
        stack += thick;
      });
      face.show(mass.toFixed(0), mass > 79.5 ? good : '#cfe6ee', 'g');
      const rows = mixParts.map(([name, percent, color], k) => [t(...name.split('~')), s.grown[k] > 0.5 || s.b > 0 || s.c > 0 ? percent + ' %' : '—', s.read[k] > 0.5 ? (80 * percent) / 100 + ' g' : '—', color]),
        key = rows.map((row) => row[1] + row[2]).join();
      if (card.key !== key) {
        card.key = key;
        card.redraw((pen, w, h) => {
          pen.fillStyle = '#07161c';
          pen.fillRect(0, 0, w, h);
          pen.fillStyle = gold;
          pen.font = '800 28px system-ui, sans-serif';
          pen.textAlign = 'center';
          pen.fillText(t('Recipe by mass', 'ස්කන්ධය අනුව වට්ටෝරුව'), w / 2, 40);
          rows.forEach(([name, percent, grams, color], i) => {
            const y = 98 + i * 58;
            pen.fillStyle = color;
            pen.beginPath();
            pen.arc(34, y - 9, 12, 0, 6.3);
            pen.fill();
            pen.textAlign = 'left';
            pen.fillStyle = '#ffffff';
            pen.font = '700 26px system-ui, sans-serif';
            pen.fillText(name, 58, y);
            pen.textAlign = 'right';
            pen.fillStyle = '#9fc3cf';
            pen.fillText(percent, 350, y);
            pen.fillStyle = i === 2 && grams !== '—' ? good : '#ffffff';
            pen.font = '800 30px system-ui, sans-serif';
            pen.fillText(grams, w - 22, y);
          });
        });
      }
      // In water: the pellet with binder keeps its shape, the one without breaks apart.
      const sink = ease(seg(s.c, 0.1, 0.6)),
        spread = ease(seg(s.c, 0.1, 0.7));
      pellets.forEach((pellet, k) => {
        pellet.visible = s.c > 0.02;
        pellet.position.y = mix(top + 0.17, top + 0.022 + (k % 2) * 0.004, sink);
      });
      crumbs.forEach((crumb, k) => {
        const angle = k * 2.4,
          reach = 0.07 * Math.sqrt(rnd(k, 1)) * spread;
        crumb.visible = s.c > 0.02;
        crumb.position.set(0.78 + Math.cos(angle) * reach, mix(top + 0.17, top + 0.02 + rnd(k, 2) * 0.1, spread), 0.05 + Math.sin(angle) * reach);
        crumb.scale.setScalar(mix(1, 0.45, seg(s.c, 0.2, 0.7)));
        crumb.material.opacity = mix(1, 0.6, s.c);
      });
      cups[1].liquid.material.color.copy(cloud).lerp(murk, seg(s.c, 0.3, 0.9));
      cups[1].liquid.material.opacity = mix(0.45, 0.75, seg(s.c, 0.3, 0.9));
    },
    hud(f) {
      const s = state(f);
      return s.c > 0
        ? say(t('Binder holds it', 'බන්ධකය රඳවා ගනී'), t('Loose feed clouds the water and is wasted', 'කැඩුණු ආහාර ජලය බොර කර අපතේ යයි'), good)
        : s.b > 0.7
          ? say(`80 × 0.15 = 12 g ${t('of binder', 'බන්ධකය')}`, t('Mass of each part = batch × its percentage', 'එක් එක් කොටසේ ස්කන්ධය = කාණ්ඩය × ප්‍රතිශතය'), good)
          : s.b > 0
            ? say(`${t('Batch', 'කාණ්ඩය')} 80 g`, t('Mass of each part = batch × its percentage', 'එක් එක් කොටසේ ස්කන්ධය = කාණ්ඩය × ප්‍රතිශතය'))
            : say('50 + 25 + 15 + 10 = 100 %', t('Every part is a share of the whole mass', 'සෑම කොටසක්ම මුළු ස්කන්ධයේ පංගුවකි'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [0, top + 0.26, 0.1], text: `${t('Batch', 'කාණ්ඩය')} 80 g`, show: Math.min(1, s.b * 4 + s.c) * (1 - s.c * 4), tone: gold },
        { at: [0.45, top + 0.29, 0.05], text: t('With binder', 'බන්ධකය සහිතව'), show: 1, tone: good },
        { at: [0.78, top + 0.29, 0.05], text: t('Without', 'රහිතව'), show: 1, tone: bad },
        { at: [0.45, top + 0.02, 0.2], text: t('keeps its shape', 'හැඩය රැඳේ'), show: seg(s.c, 0.6, 0.8), tone: good },
        { at: [0.78, top + 0.02, 0.2], text: t('breaks apart', 'කැඩී යයි'), show: seg(s.c, 0.6, 0.8), tone: bad },
      ];
    },
  };
}

/* ---------- 19 · Live feed and a pellet ---------- */
function live(t) {
  const group = new T.Group(),
    top = fishRoom(group),
    pool = makeTank(group, 0, top, 1.3, 0.5, 0.45),
    high = pool.surface - 0.04,
    low = pool.floor + 0.03,
    // The prey's own zigzag path, as fractions of the way across and down.
    zigzag = [[0.3, 0], [0.47, 0.2], [0.24, 0.32], [0.4, 0.52], [0.17, 0.56], [0.3, 0.75], [0.1, 0.84], [0.24, 1]].map(([x, y]) => [x, mix(high, low + 0.04, y), 0.06]),
    walk = (u) => {
      const spot = Math.min(zigzag.length - 1.001, Math.max(0, u) * (zigzag.length - 1)),
        i = Math.floor(spot);
      return zigzag[i].map((v, k) => mix(v, zigzag[i + 1][k], spot - i));
    },
    px = -0.3,
    pellet = tube(0.014, 0.022, mat('#b97a45', { roughness: 0.9 }), px, high, 0.06),
    prey = new T.Group(),
    larva = makeFish('#cfd8c8', 0.55, '#f6f8f0'),
    trail = rod(0.003, glow(gold, 0.8), [px, high, 0.06], [px, high, 0.06]),
    steps = zigzag.slice(1).map((to, k) => rod(0.003, glow(gold, 0.8), zigzag[k], to));
  prey.add(ball(0.012, mat('#ff8f7a', { roughness: 0.5 }), 0, 0, 0), ball(0.008, mat('#ff8f7a', { roughness: 0.5 }), -0.014, 0, 0), ball(0.005, mat('#ff8f7a', { roughness: 0.5 }), -0.025, 0, 0));
  for (const side of [1, -1]) prey.add(rod(0.0015, mat('#ffb4a4'), [0.008, 0.004, 0], [0.03, 0.02, side * 0.015]));
  group.add(pellet, prey, larva, trail, ...steps);
  const state = (f) => {
    const { a, b, c } = phases(f),
      on = b > 0 || c > 0,
      drift = on ? 0.25 + 0.75 * ease(b) : ease(seg(a, 0.3, 1)) * 0.25,
      moved = on ? ease(b) * 0.7 + 0.3 * c : 0,
      chase = ease(seg(c, 0.2, 0.9)),
      at0 = walk(moved);
    return { a, b, c, pelletY: mix(high, low, on && c > 0 ? 1 : drift), prey: at0, moved, larva: [mix(-0.5, at0[0] - 0.05, chase), mix(top + 0.14, at0[1], chase), 0.06] };
  };
  return {
    group,
    view: { from: [0.3, 1.3, 1.85], at: [0, 0.98, 0] },
    update(f, time) {
      const s = state(f);
      pellet.position.y = s.pelletY;
      prey.position.set(s.prey[0], s.prey[1] + Math.sin(time * 9) * 0.004, s.prey[2]);
      prey.rotation.z = Math.sin(time * 9) * 0.3;
      prey.visible = s.c < 0.97;
      larva.position.set(...s.larva);
      larva.wag(time, s.c > 0.2 && s.c < 0.9 ? 16 : 6);
      pool.tick(time);
      const shown = seg(s.b, 0.6, 0.9) > 0 || s.c > 0;
      trail.visible = shown;
      stretch(trail, [px, high, 0.06], [px, s.pelletY + 0.001, 0.06]);
      steps.forEach((step, k) => (step.visible = shown && s.moved * (zigzag.length - 1) > k + 0.5));
    },
    hud(f) {
      const s = state(f);
      return s.c > 0
        ? say(s.c > 0.9 ? t('Strike', 'පැනීම') : t('Chase', 'ලුහුබැඳීම'), t('Movement draws the larva. The still pellet is ignored.', 'චලනය කීටයා ආකර්ෂණය කරයි. නිශ්චල කැටය නොසලකයි.'), good)
        : s.b > 0
          ? say(t('Two paths', 'ගමන් මාර්ග දෙකක්'), t('Compare the two paths in still water', 'නිශ්චල ජලයේ ගමන් මාර්ග දෙක සසඳන්න'))
          : say(t('Pellet and live prey', 'කැටය හා සජීවී ගොදුර'), t('Both enter still water at the same moment', 'දෙකම එකවර නිශ්චල ජලයට ඇතුළු වේ'));
    },
    labels(f) {
      const s = state(f),
        compare = seg(s.b, 0.6, 0.9) * (1 - s.c * 4);
      return [
        { at: [px, top + 0.58, 0.06], text: t('Pellet', 'ආහාර කැටය'), show: 1, tone: gold },
        { at: [0.28, top + 0.58, 0.06], text: t('Live prey', 'සජීවී ගොදුර'), show: 1, tone: gold },
        { at: [px - 0.14, s.pelletY + 0.05, 0.06], text: t('sinks only', 'ගිලෙනවා පමණි'), show: compare },
        { at: [0.52, top + 0.3, 0.06], text: t('turns by itself', 'තනිවම හැරේ'), show: compare },
        { at: [s.larva[0], s.larva[1] - 0.07, 0.06], text: t('Larva', 'කීටයා'), show: s.c * 4 * (1 - seg(s.c, 0.3, 0.5)) },
        { at: [s.prey[0], s.prey[1] + 0.08, 0.06], text: t('strike', 'පැනීම'), show: seg(s.c, 0.9, 1), tone: good },
      ];
    },
  };
}

/* ---------- 20 · Sorting and packing water plants ---------- */
function packing(t) {
  const group = new T.Group(),
    top = fishRoom(group),
    kinds = Array.from({ length: 40 }, (_, k) => ((k * 7) % 5 < 3 ? 0 : 1)),
    slot = (k) => [-0.5 + (k % 8) * 0.11, top + 0.03, -0.22 + Math.floor(k / 8) * 0.11],
    tints = [mat('#3f9a4a', { roughness: 0.6 }), mat('#d0577a', { roughness: 0.6 })],
    counts = [0, 0],
    plants = kinds.map((kind, k) => {
      const plant = new T.Group();
      for (let j = 0; j < 4; j++) {
        const leaf = mesh(new T.SphereGeometry(1, 8, 8), tints[kind], 0, 0.035, 0),
          blade = new T.Group();
        leaf.scale.set(kind ? 0.014 : 0.008, 0.035, 0.004);
        blade.add(leaf);
        blade.rotation.set(0, j * 1.6 + k, 0.35);
        plant.add(blade);
      }
      group.add(plant);
      // Species X fills the first three rows, species Y the last two.
      return { plant, from: slot(k), to: slot(kind ? 24 + counts[1]++ : counts[0]++) };
    }),
    packs = [0, 1, 2, 3, 4].map((row) => {
      const tag = paint(128, 64, (pen, w, h) => {
          pen.fillStyle = row < 3 ? '#3f9a4a' : '#d0577a';
          pen.fillRect(0, 0, w, h);
          pen.fillStyle = '#ffffff';
          pen.font = '800 40px system-ui, sans-serif';
          pen.textAlign = 'center';
          pen.fillText(`${row < 3 ? 'X' : 'Y'} × 8`, w / 2, 46);
        }),
        pack = new T.Group(),
        label = mesh(new T.PlaneGeometry(0.13, 0.065), new T.MeshBasicMaterial({ map: tag }), 0.5, 0.05, 0, false);
      label.rotation.x = -0.9;
      pack.add(mesh(new T.BoxGeometry(0.92, 0.1, 0.095), clearSkin('#eaf8ff', 0.22), -0.115, 0.055, 0, false), label, box(0.94, 0.006, 0.1, mat('#dfe6ea', { roughness: 0.4 }), -0.115, 0.004, 0));
      pack.position.set(0, top + 0.022, -0.22 + row * 0.11);
      group.add(pack);
      return pack;
    });
  group.add(box(1.25, 0.02, 0.66, mat('#f1f3f4', { roughness: 0.4 }), 0.03, top + 0.01, 0), mesh(new T.BoxGeometry(1.21, 0.012, 0.62), clearSkin('#7fd0e6', 0.5), 0.03, top + 0.026, 0, false));
  return {
    group,
    view: { from: [0.1, 1.75, 1.45], at: [0, 0.82, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        sorted = b > 0 || c > 0 ? 1 : ease(seg(a, 0.2, 0.9));
      plants.forEach(({ plant, from, to }, k) => {
        plant.position.set(mix(from[0], to[0], sorted), from[1] + Math.sin(Math.PI * sorted) * 0.05, mix(from[2], to[2], sorted));
        plant.rotation.z = Math.sin(time * 1.2 + k) * 0.06;
      });
      packs.forEach((pack, row) => (pack.visible = c > 0 || seg(b, row * 0.18, row * 0.18 + 0.2) > 0.5));
    },
    hud(f) {
      const { a, b, c } = phases(f);
      return c > 0.3
        ? say(`40 ÷ 8 = 5 ${t('packs', 'ඇසුරුම්')}`, c > 0.6 ? t('Remainder 0. Every pack carries its species label.', 'ඉතිරිය 0. සෑම ඇසුරුමකම වර්ග ලේබලය ඇත.') : t('Divide the total by the pack size', 'මුළු ගණන ඇසුරුමක ප්‍රමාණයෙන් බෙදන්න'), good)
        : b > 0 || c > 0
          ? say(t('Eight plants in each pack', 'එක් ඇසුරුමකට පැළ අටක්'), t('The label stays with its species', 'ලේබලය එහි වර්ගය සමඟම පවතී'))
          : a > 0.9
            ? say(`24 + 16 = 40 ${t('plants', 'පැළ')}`, t('Sorted by species and counted', 'වර්ගය අනුව වෙන් කර ගණන් කළා'))
            : say(t('Two species, mixed together', 'වර්ග දෙකක් මිශ්‍රව ඇත'), t('Sort the plants by species and count each group', 'ශාක වර්ගය අනුව වෙන් කර එක් එක් කාණ්ඩය ගණන් කරන්න'));
    },
    labels(f) {
      const { a, b, c } = phases(f),
        counted = a > 0.9 || b > 0 || c > 0 ? 1 - Math.min(1, b * 4 + c) : 0;
      return [
        { at: [-0.68, top + 0.1, -0.11], text: `X · 24`, show: counted, tone: good },
        { at: [-0.68, top + 0.1, 0.17], text: `Y · 16`, show: counted, tone: '#ff9fbd' },
        { at: [0.72, top + 0.12, 0], text: t('Packs', 'ඇසුරුම්'), show: Math.min(1, b * 3 + c), tone: gold },
      ];
    },
  };
}

export const aquaWorld = (job, t) => ({ 17: settle, 18: feed, 19: live, 20: packing })[job]?.(t) || tank(t);
