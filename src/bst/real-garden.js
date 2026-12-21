// Workshop 12 · Landscaping and enterprise, as realistic 3D scenes.
// Each scene works through the same idea or figures as that station's practice question.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, bench, vessel, field, trees } from './real-kit.js';
import { makeBoard, rows, makeBalance } from './real-food.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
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
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 8), material, 0, 0, 0), from, to);
const flatRing = (r, material, x, y, z) => {
  const m = mesh(new T.TorusGeometry(r, 0.006, 8, 40), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};
// The design studio: bench and window.
function studio(group, band = '#7a5f8f') {
  room(group, { wall: '#ece9e4', band });
  const top = bench(group, 2.2, 0.9),
    frame = mat('#f2f2ee', { roughness: 0.6 });
  group.add(mesh(new T.PlaneGeometry(1, 0.8), glow('#d9f0ff'), -1.75, 1.9, -2.585, false), box(1.1, 0.05, 0.06, frame, -1.75, 2.32, -2.57), box(1.1, 0.05, 0.08, frame, -1.75, 1.48, -2.56), box(0.05, 0.85, 0.06, frame, -2.28, 1.9, -2.57), box(0.05, 0.85, 0.06, frame, -1.22, 1.9, -2.57));
  return top;
}
const greens = () => [mat('#3f7a2e', { roughness: 1 }), mat('#4f8f38', { roughness: 1 }), mat('#356b28', { roughness: 1 })];
// A rounded shrub with a few flowers, standing at the origin of its own group.
function shrub(size, bloom, tones) {
  const plant = new T.Group();
  for (let k = 0; k < 7; k++) plant.add(ball(size * (0.55 + rnd(k, size) * 0.3), tones[k % 3], (rnd(k, 1) - 0.5) * size, size * (0.6 + rnd(k, 2) * 0.7), (rnd(k, 3) - 0.5) * size));
  for (let k = 0; k < 6; k++) plant.add(ball(size * 0.22, mat(bloom, { roughness: 0.5 }), (rnd(k, 4) - 0.5) * size * 1.5, size * (1.1 + rnd(k, 5) * 0.6), (rnd(k, 6) - 0.5) * size * 1.5));
  return plant;
}

/* ---------- Workshop overview: a path framed by planted borders ---------- */
function garden(t) {
  const group = new T.Group(),
    ground = field(group, null, (x, z) => Math.abs(x) < 1.2 && z < 1.7 && z > -2.7),
    tones = greens(),
    stone = mat('#cfc6b4', { roughness: 0.9 }),
    soil = mat('#6b4a32', { roughness: 1 }),
    blooms = ['#e85a8a', '#f2c23a', '#ffffff', '#c86ad8', '#f08a3a'],
    plants = [-1, 1].flatMap((side) =>
      [0, 1, 2, 3, 4].map((i) => {
        const plant = shrub(0.16 + i * 0.035, blooms[i], tones);
        plant.position.set(side * 0.82, 0.03, 1.05 - i * 0.78);
        plant.userData.i = i;
        group.add(plant);
        return plant;
      }),
    ),
    edges = [-1, 1].map((side) => mesh(new T.BoxGeometry(0.02, 0.02, 4), glow(gold), side * 0.5, 0.06, -0.5, false));
  trees(group, ground);
  group.add(box(0.9, 0.04, 4, stone, 0, 0.02, -0.5), box(0.56, 0.03, 4, soil, -0.82, 0.016, -0.5), box(0.56, 0.03, 4, soil, 0.82, 0.016, -0.5), ...edges, box(0.8, 0.05, 0.3, mat('#8a6a48', { roughness: 0.7 }), 0, 0.42, -2.8), box(0.06, 0.4, 0.26, mat('#59656b'), -0.34, 0.2, -2.8), box(0.06, 0.4, 0.26, mat('#59656b'), 0.34, 0.2, -2.8));
  for (let k = 0; k < 9; k++) group.add(box(0.9, 0.006, 0.012, mat('#a89f8d', { roughness: 1 }), 0, 0.042, 1.3 - k * 0.45));
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [1.1, 1.7, 4.2], at: [0, 0.4, -0.7] },
    update(f) {
      const { b, c } = phases(f);
      plants.forEach((plant) => plant.scale.setScalar(mix(1, 1 + plant.userData.i * 0.1, ease(c))));
      edges.forEach((edge) => (edge.visible = b > 0 && c === 0));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0
        ? say(t('Height changes the view', 'උස අනුව පෙනුම වෙනස් වේ'), t('Check how plant height affects the view from several angles', 'කෝණ කිහිපයකින් උස අනුව පෙනුම සසඳන්න'), good)
        : b > 0
          ? say(t('Two rows', 'පේළි දෙකක්'), t('Compare how the two rows frame the path', 'දෙපස පේළි මාර්ගය වට කරන අයුරු බලන්න'))
          : say(t('Garden layout', 'උද්‍යාන සැලැස්ම'), t('Find the central path and planted borders', 'මැද මාර්ගය හා පැළ මායිම් බලන්න'));
    },
    labels(f) {
      const { b, c } = phases(f),
        first = 1 - Math.min(1, b * 4 + c);
      return [
        { at: [0, 0.3, 0.6], text: t('Central path', 'මැද මාර්ගය'), show: first, tone: gold },
        { at: [-0.82, 0.7, 1.05], text: t('Planted border', 'පැළ මායිම'), show: first },
        { at: [0.82, 0.7, 1.05], text: t('Planted border', 'පැළ මායිම'), show: first },
        { at: [0, 0.75, -2.8], text: t('Focal point', 'අවධාන ලක්ෂ්‍යය'), show: Math.min(1, b * 3 + c), tone: gold },
        { at: [0.82, 1.05, -2.07], text: t('Taller at the back', 'පිටුපස උසින් වැඩියි'), show: seg(c, 0.6, 0.9), tone: good },
      ];
    },
  };
}

/* ---------- 42 · Potting an orchid ---------- */
function makeOrchid() {
  const plant = new T.Group(),
    green = mat('#3f8a3a', { roughness: 0.5 }),
    root = mat('#b9c7a8', { roughness: 0.7 }),
    petal = mat('#f3b6d8', { roughness: 0.5 });
  for (let k = 0; k < 5; k++) {
    const leaf = ball(1, green, Math.cos(k * 1.26) * 0.07, 0.02 + k * 0.008, Math.sin(k * 1.26) * 0.07);
    leaf.scale.set(0.1, 0.008, 0.032);
    leaf.rotation.set(0, -k * 1.26, 0.25);
    plant.add(leaf);
  }
  plant.add(rod(0.005, green, [0, 0.02, 0], [0.03, 0.22, 0]), rod(0.005, green, [0.03, 0.22, 0], [0.12, 0.36, 0]));
  for (let k = 0; k < 4; k++) {
    const flower = ball(0.034, petal, 0.04 + k * 0.028, 0.24 + k * 0.04, 0.015 * (k % 2 ? 1 : -1));
    flower.scale.set(1, 1, 0.35);
    plant.add(flower, ball(0.01, mat('#d8427a', { roughness: 0.5 }), flower.position.x, flower.position.y, flower.position.z + 0.012));
  }
  for (let k = 0; k < 7; k++) plant.add(rod(0.006, root, [0, 0.01, 0], [Math.cos(k * 0.9) * 0.06, -0.09 - rnd(k, 1) * 0.04, Math.sin(k * 0.9) * 0.06]));
  return plant;
}
function orchid(t) {
  const group = new T.Group(),
    top = studio(group, '#5f8f6f'),
    clay = mat('#b5623a', { roughness: 0.8 }),
    xs = [-0.42, 0.36],
    plants = xs.map(() => makeOrchid()),
    chips = Array.from({ length: 28 }, (_, k) => {
      const chip = box(0.03, 0.012, 0.02, mat(k % 2 ? '#7a5234' : '#946a44', { roughness: 1 }), xs[k % 2] + (rnd(k, 1) - 0.5) * 0.13, top + 0.03 + rnd(k, 2) * 0.1, (rnd(k, 3) - 0.5) * 0.13);
      chip.rotation.set(rnd(k, 4) * 3, rnd(k, 5) * 3, 0);
      return chip;
    }),
    air = xs.map(() => Array.from({ length: 7 }, () => ball(0.012, glow('#bfeaff', 0.9), 0, 0, 0))),
    pick = flatRing(0.17, glow(good), xs[0], top + 0.006, 0);
  // Left: a pot built from staves with open slots. Right: a pot with sealed walls.
  for (let k = 0; k < 12; k++) {
    const stave = box(0.03, 0.16, 0.012, clay, xs[0] + Math.cos(k * 0.5236) * 0.11, top + 0.09, Math.sin(k * 0.5236) * 0.11);
    stave.rotation.y = Math.PI / 2 - k * 0.5236;
    group.add(stave);
  }
  for (const y of [0.02, 0.165]) group.add(flatRing(0.11, clay, xs[0], top + y, 0).clone());
  group.add(tube(0.1, 0.014, clay, xs[0], top + 0.008, 0), mesh(new T.CylinderGeometry(0.115, 0.095, 0.17, 40, 1, true), mat('#b5623a', { roughness: 0.8, side: T.DoubleSide }), xs[1], top + 0.085, 0), tube(0.095, 0.012, clay, xs[1], top + 0.007, 0), ...plants, ...chips, ...air.flat(), pick);
  return {
    group,
    view: { from: [0.2, top + 0.55, 1.6], at: [-0.03, top + 0.16, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        on = b > 0 || c > 0,
        down = on ? 1 : ease(Math.min(1, a / 0.6));
      plants.forEach((plant, k) => plant.position.set(xs[k], top + mix(0.55, 0.14, down), 0));
      chips.forEach((chip, k) => chip.scale.setScalar(on ? 1 : Math.max(0.001, seg(a, 0.6 + (k / 28) * 0.3, 0.7 + (k / 28) * 0.3))));
      air.forEach((set, pot) =>
        set.forEach((dot, k) => {
          const u = (time * 0.3 + k / 7) % 1,
            y = top + 0.05 + (k % 4) * 0.03,
            z = ((k % 3) - 1) * 0.04;
          dot.visible = on;
          if (pot === 0) dot.position.set(xs[0] - 0.32 + u * 0.64, y, z);
          else dot.position.set(xs[1] - 0.32 + Math.min(u, 0.55) * 0.34, y + Math.max(0, u - 0.55) * 0.5, z);
          dot.material.opacity = 0.9 * Math.sin(Math.PI * u);
        }),
      );
      pick.visible = c > 0;
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0
        ? say(t('Side slots', 'පැති සිදුරු'), t('Open sides permit air movement around the medium', 'විවෘත පැති මාධ්‍යය වටා වාතය ගමන් කිරීමට ඉඩ දෙයි'), good)
        : b > 0
          ? say(t('Follow the air', 'වාතය අනුගමනය කරන්න'), t('Air passes through the slots but is turned away by sealed walls', 'වාතය සිදුරු හරහා ගමන් කරයි, නමුත් වැසුණු බිත්තිවලින් හැරී යයි'))
          : say(t('Potting an orchid', 'ඕකිඩ් බඳුන්ගත කිරීම'), t('Set the roots in a coarse, open medium', 'මුල් රළු, විවෘත මාධ්‍යයක තබන්න'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [xs[0], top + 0.02, 0.2], text: t('Slotted pot', 'සිදුරු සහිත බඳුන'), show: 1, tone: c > 0 ? good : '#ffffff' },
        { at: [xs[1], top + 0.02, 0.2], text: t('Sealed walls', 'වැසුණු බිත්ති'), show: 1, tone: c > 0 ? bad : '#ffffff' },
        { at: [-0.03, top + 0.3, 0], text: t('Bark chips', 'පොතු කැබලි'), show: seg(a, 0.7, 0.9) * (1 - Math.min(1, b * 4 + c)), tone: gold },
      ];
    },
  };
}

/* ---------- 43 · Mass loss of ornamental foliage ---------- */
function foliage(t) {
  const group = new T.Group(),
    top = studio(group, '#5f8f6f'),
    scale = makeBalance(group, -0.3, top, 0.1),
    record = makeBoard(group, top, 0.6, -0.22, 0.46, 0.34, 0.44),
    fresh = new T.Color('#3f9a45'),
    tired = new T.Color('#7f9a52'),
    skin = mat('#3f9a45', { roughness: 0.5 }),
    bunch = new T.Group(),
    bucket = vessel(0.11, 0.2, '#7fc8e0', 0.6, 0.5);
  for (let k = 0; k < 7; k++) {
    const stem = new T.Group(),
      leaf = ball(1, skin, 0.17, 0, 0);
    leaf.scale.set(0.13, 0.005, 0.035 + (k % 2) * 0.01);
    stem.add(leaf, rod(0.004, skin, [0, 0, 0], [0.06, 0, 0]));
    stem.rotation.set(0, (k - 3) * 0.22, 0.05 + (k % 3) * 0.03);
    bunch.add(stem);
  }
  bunch.add(tube(0.012, 0.03, mat('#d9c39a', { roughness: 0.8 }), 0.02, 0, 0));
  bunch.children[bunch.children.length - 1].rotation.z = Math.PI / 2;
  bunch.position.set(-0.44, scale.pan + 0.012, scale.z);
  bucket.position.set(0.18, top, 0.12);
  bucket.children.forEach((part) => (part.material.depthWrite = false));
  group.add(bunch, bucket);
  for (let k = 0; k < 5; k++) {
    const leaf = ball(1, mat('#3f9a45', { roughness: 0.5 }), 0.18 + (k - 2) * 0.03, top + 0.3, 0.12 + (k % 2) * 0.03);
    leaf.scale.set(0.03, 0.14, 0.006);
    leaf.rotation.z = (2 - k) * 0.16;
    group.add(leaf, rod(0.004, skin, [0.18 + (k - 2) * 0.01, top + 0.04, 0.12], [0.18 + (k - 2) * 0.025, top + 0.2, 0.12 + (k % 2) * 0.03]));
  }
  const mass = (f) => {
    const { b, c } = phases(f);
    return c > 0 ? 190 : Math.round(200 - 10 * ease(b));
  };
  return {
    group,
    view: { from: [0.3, top + 0.6, 1.7], at: [0.08, top + 0.14, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        g = mass(f);
      skin.color.copy(fresh).lerp(tired, (200 - g) / 10);
      scale.face.show(a < 0.2 && b === 0 && c === 0 ? '0' : String(g), '#cfe6ee', 'g');
      record(`f${a > 0.4}${g}${c > 0.3}${c > 0.6}`, (pen, w, h) =>
        rows(pen, w, h, t('Foliage bunch', 'පත්‍ර මිටිය'), [
          [t('At harvest', 'නෙළන විට'), a > 0.4 || b > 0 || c > 0 ? '200 g' : '—'],
          [t('After storage', 'ගබඩා කළ පසු'), b >= 1 || c > 0 ? '190 g' : b > 0 ? `${g} g` : '—'],
          [t('Mass lost', 'අඩු වූ ස්කන්ධය'), c > 0.3 ? '10 g' : '—'],
          [t('Loss', 'හානිය'), c > 0.6 ? '5 %' : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.6
        ? say('(200 − 190) ÷ 200 × 100 = 5 %', t('Express the change relative to the starting mass', 'වෙනස මුල් ස්කන්ධයට සාපේක්ෂව දක්වන්න'), good)
        : c > 0
          ? say('200 − 190 = 10 g', t('The mass lost is mostly water', 'අඩු වූ ස්කන්ධයෙන් වැඩි කොටස ජලයයි'))
          : b > 0
            ? say(`${mass(f)} g`, t('The bunch loses water during storage', 'ගබඩා කිරීමේදී මිටියෙන් ජලය ඉවත් වේ'))
            : say('200 g', t('Weigh the bunch straight after harvest', 'නෙළූ වහාම මිටිය කිරන්න'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        { at: [0.18, top + 0.5, 0.12], text: t('Stems in water', 'නටු ජලයේ'), show: 1 - Math.min(1, c * 4) },
        { at: [-0.3, scale.pan + 0.2, scale.z], text: t('Storage time passes', 'ගබඩා කාලය ගෙවේ'), show: b > 0.1 && c === 0 ? 1 : 0, tone: gold },
      ];
    },
  };
}

/* ---------- 44 · Packing anthurium flowers for export ---------- */
function anthurium(t) {
  const group = new T.Group(),
    top = studio(group, '#8f5f5f'),
    card = mat('#d9b98a', { roughness: 0.8 }),
    cells = [0, 1, 2, 3, 4, 5].map((k) => -0.45 + k * 0.18),
    bunchX = cells.map((_, k) => -0.12 + k * 0.05),
    dividers = [0, 1, 2, 3, 4].map((k) => box(0.012, 0.09, 0.5, mat('#f1ead8', { roughness: 0.8 }), -0.36 + k * 0.18, top + 0.065, 0)),
    flowers = cells.map((_, k) => {
      const flower = new T.Group(),
        spathe = ball(1, mat(k % 2 ? '#d8263a' : '#c81f52', { roughness: 0.25 }), 0, 0.01, -0.12),
        spadix = tube(0.008, 0.07, mat('#f2d24a', { roughness: 0.5 }), 0, 0.03, -0.1, 0.005);
      spathe.scale.set(0.07, 0.01, 0.085);
      spadix.rotation.x = -1.1;
      flower.add(spathe, spadix, rod(0.005, mat('#3f8a3a', { roughness: 0.5 }), [0, 0.008, -0.05], [0, 0.008, 0.22]));
      group.add(flower);
      return flower;
    }),
    rubs = [0, 1, 2, 3, 4].map((k) => ball(0.014, glow('#ffb347', 0.9), -0.095 + k * 0.05, top + 0.07, -0.12));
  group.add(box(1.12, 0.02, 0.54, card, 0, top + 0.01, 0), box(1.12, 0.11, 0.015, card, 0, top + 0.065, -0.265), box(1.12, 0.11, 0.015, card, 0, top + 0.065, 0.265), box(0.015, 0.11, 0.54, card, -0.555, top + 0.065, 0), box(0.015, 0.11, 0.54, card, 0.555, top + 0.065, 0), ...dividers, ...rubs);
  return {
    group,
    view: { from: [0.15, top + 0.85, 1.35], at: [0, top + 0.04, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        lift = c > 0 ? 1 - ease(seg(c, 0.4, 0.9)) : ease(seg(b, 0, 0.4)),
        apart = c > 0 ? ease(seg(c, 0, 0.5)) : 0;
      flowers.forEach((flower, k) => {
        flower.position.set(mix(bunchX[k], cells[k], apart), top + 0.03 + (c > 0 ? 0 : k * 0.006) + lift * 0.22, 0);
        flower.rotation.y = (1 - apart) * (k - 2.5) * 0.05;
      });
      dividers.forEach((divider) => {
        const s = c > 0 ? 1 : ease(seg(b, 0.4, 1));
        divider.visible = s > 0.01;
        divider.scale.y = Math.max(0.01, s);
        divider.position.y = top + 0.02 + 0.045 * s;
      });
      rubs.forEach((rub, k) => {
        rub.visible = b === 0 && c === 0 && a > 0.3;
        rub.scale.setScalar(1 + 0.3 * Math.sin(time * 6 + k));
      });
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.5
        ? say(t('Dividers', 'බෙදුම් පුවරු'), t('Separation reduces rubbing between surfaces', 'වෙන් කිරීමෙන් මතුපිට එකිනෙක ඇතිල්ලීම අඩු වේ'), good)
        : b > 0 || c > 0
          ? say(t('Add dividers', 'බෙදුම් පුවරු යොදන්න'), t('Give each flower its own cell in the box', 'පෙට්ටියේ සෑම මලකටම වෙනම කොටුවක් දෙන්න'))
          : say(t('Packed loose', 'ලිහිල්ව ඇසුරූ'), t('The broad spathes rub against each other in transit', 'ප්‍රවාහනයේදී පළල් මල් පෙති එකිනෙක ඇතිල්ලේ'), bad);
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [0, top + 0.2, -0.12], text: t('rubbing', 'ඇතිල්ලීම'), show: seg(a, 0.3, 0.5) * (1 - Math.min(1, b * 4 + c)), tone: bad },
        { at: [-0.45, top + 0.18, -0.12], text: t('Spathe', 'මල් පෙත්ත'), show: seg(c, 0.8, 1), tone: gold },
        { at: [0.27, top + 0.2, 0.15], text: t('Divider', 'බෙදුම් පුවරුව'), show: Math.min(1, seg(b, 0.6, 0.9) + c), tone: good },
      ];
    },
  };
}

/* ---------- 45 · An arrangement for a dining table ---------- */
function table(t) {
  const group = new T.Group();
  room(group, { wall: '#ece9e4', band: '#7a5f8f' });
  const top = bench(group, 1.5, 0.85),
    eye = top + 0.42,
    cloth = mat('#f4f1ea', { roughness: 0.9 }),
    tones = greens(),
    tall = new T.Group(),
    low = new T.Group(),
    line = rod(0.008, glow(good), [-0.98, eye, 0], [0.98, eye, 0]),
    blocked = rod(0.008, glow(bad), [-0.98, eye, 0], [-0.08, eye, 0]);
  group.add(box(1.52, 0.012, 0.5, cloth, 0, top + 0.006, 0), line, blocked, tall, low);
  // Two seated diners, shown as simple busts facing each other.
  for (const side of [-1, 1]) {
    group.add(box(0.36, 0.44, 0.3, mat(side < 0 ? '#3f6f8f' : '#8f5f3f', { roughness: 0.8 }), side * 1.05, top + 0.12, 0), ball(0.1, mat('#d9a57a', { roughness: 0.7 }), side * 1.05, eye, 0), box(0.4, 0.05, 0.4, mat('#6b4a32', { roughness: 0.7 }), side * 1.08, top - 0.3, 0), box(0.05, 0.7, 0.4, mat('#6b4a32', { roughness: 0.7 }), side * 1.28, top + 0.05, 0));
    for (const z of [-0.17, 0.17]) group.add(box(0.04, 0.45, 0.04, mat('#6b4a32', { roughness: 0.7 }), side * 0.92, top - 0.52, z));
  }
  // A tall, dense arrangement and a low centrepiece.
  tall.add(tube(0.06, 0.24, mat('#3f6f8f', { roughness: 0.3 }), 0, 0.12, 0, 0.08));
  for (let k = 0; k < 16; k++) {
    const x = (rnd(k, 1) - 0.5) * 0.3,
      z = (rnd(k, 2) - 0.5) * 0.3,
      y = 0.4 + rnd(k, 3) * 0.3;
    tall.add(rod(0.004, tones[0], [0, 0.22, 0], [x, y, z]), ball(0.06, k % 2 ? tones[1] : mat(['#e85a8a', '#f2c23a', '#ffffff'][k % 3], { roughness: 0.5 }), x, y, z));
  }
  low.add(tube(0.14, 0.05, mat('#f1f3f4', { roughness: 0.3 }), 0, 0.025, 0, 0.17));
  for (let k = 0; k < 14; k++) low.add(ball(0.045, k % 3 ? mat(['#e85a8a', '#f2c23a', '#ffffff'][k % 3], { roughness: 0.5 }) : tones[1], Math.cos(k * 2.4) * 0.11 * Math.sqrt(rnd(k, 4)), 0.07 + rnd(k, 5) * 0.05, Math.sin(k * 2.4) * 0.11 * Math.sqrt(rnd(k, 6))));
  // A side table by the wall, where the tall arrangement belongs.
  group.add(box(0.5, 0.04, 0.3, mat('#6b4a32', { roughness: 0.7 }), 0.95, 0.8, -2.3), box(0.04, 0.8, 0.26, mat('#6b4a32', { roughness: 0.7 }), 0.73, 0.4, -2.3), box(0.04, 0.8, 0.26, mat('#6b4a32', { roughness: 0.7 }), 1.17, 0.4, -2.3));
  return {
    group,
    view: { from: [0.5, top + 0.8, 2.6], at: [0, top + 0.25, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        arrive = b > 0 || c > 0 ? 1 : 0,
        away = ease(seg(c, 0, 0.5)),
        set = ease(seg(c, 0.4, 0.9));
      tall.visible = arrive > 0 || a > 0.6;
      tall.position.set(mix(0, 0.95, away), mix(top + 0.012 + (b > 0 || c > 0 ? 0 : 0.5 * (1 - ease(seg(a, 0.6, 1)))), 0.82, away) + Math.sin(Math.PI * away) * 0.3, mix(0, -2.3, away));
      low.visible = c > 0.4;
      low.position.set(0, top + 0.012 + (1 - set) * 0.4, 0);
      const cut = (b > 0 || a >= 1) && away < 0.3;
      line.visible = !cut;
      blocked.visible = cut;
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.6
        ? say(t('Low centrepiece', 'පහත් මැද සැරසිල්ල'), t('A low design leaves space above for conversation', 'පහත් සැලසුමක් කතාබහට ඉහළින් ඉඩ තබයි'), good)
        : c > 0
          ? say(t('Move it to the wall', 'එය බිත්තිය අසලට ගෙන යන්න'), t('A tall arrangement suits a place seen from one side', 'උස් සැරසිල්ලක් එක් පැත්තකින් පෙනෙන තැනකට ගැළපේ'))
          : b > 0
            ? say(t('Sight line blocked', 'දෘෂ්ටි රේඛාව අවහිරයි'), t('A tall dense arrangement hides the person opposite', 'උස්, ඝන සැරසිල්ලක් ඉදිරිපස සිටින කෙනා වසයි'), bad)
            : say(t('Design for the viewer', 'නරඹන්නා අනුව සැලසුම් කරන්න'), t('Diners look at each other across the table', 'මේසය හරහා එකිනෙකා දෙස බලයි'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [0.5, eye + 0.1, 0], text: t('Sight line', 'දෘෂ්ටි රේඛාව'), show: 1, tone: (b > 0 || a >= 1) && c < 0.15 ? bad : good },
        { at: [0.95, 1.75, -2.3], text: t('Tall arrangement: against a wall', 'උස් සැරසිල්ල: බිත්තිය අසල'), show: seg(c, 0.5, 0.8), tone: gold },
      ];
    },
  };
}

/* ---------- 46 · Drawing a landscape plan to scale ---------- */
function plan(t) {
  const group = new T.Group(),
    top = studio(group, '#3f6f8f'),
    record = makeBoard(group, top, 0.82, -0.26, 0.44, 0.32, 0.46),
    px = 110,
    x0 = 150,
    sheet = paint(1024, 640, () => {}),
    paper = mesh(new T.PlaneGeometry(1.1, 0.6875), new T.MeshBasicMaterial({ map: sheet }), -0.2, top + 0.014, 0.02, false),
    pencil = new T.Group(),
    draw = (cm) => {
      sheet.redraw((pen, w, h) => {
        pen.fillStyle = '#e4e0d4';
        pen.fillRect(0, 0, w, h);
        // A light centimetre grid.
        pen.strokeStyle = '#9fb8cc';
        pen.lineWidth = 2;
        for (let x = x0 - px; x < w; x += px) {
          pen.beginPath();
          pen.moveTo(x, 0);
          pen.lineTo(x, h);
          pen.stroke();
        }
        for (let y = 40; y < h; y += px) {
          pen.beginPath();
          pen.moveTo(0, y);
          pen.lineTo(w, y);
          pen.stroke();
        }
        pen.fillStyle = '#27313a';
        pen.font = '800 34px system-ui, sans-serif';
        pen.textAlign = 'left';
        pen.fillText(t('Site plan · scale 1 : 100', 'භූමි සැලැස්ම · පරිමාණය 1 : 100'), 40, 60);
        // Beds either side of the path, then the path itself.
        pen.fillStyle = '#7fb866';
        pen.fillRect(x0, 150, 6 * px, 90);
        pen.fillRect(x0, 350, 6 * px, 90);
        pen.fillStyle = '#c9a25a';
        pen.fillRect(x0, 250, cm * px, 90);
        pen.strokeStyle = '#27313a';
        pen.lineWidth = 6;
        pen.beginPath();
        pen.moveTo(x0, 295);
        pen.lineTo(x0 + cm * px, 295);
        pen.stroke();
        // A ruler along the bottom.
        pen.fillStyle = '#f2d98a';
        pen.fillRect(x0 - 30, 500, 8 * px + 60, 80);
        pen.fillStyle = '#27313a';
        pen.font = '700 26px system-ui, sans-serif';
        pen.textAlign = 'center';
        for (let k = 0; k <= 8; k++) {
          pen.fillRect(x0 + k * px - 2, 500, 4, 34);
          pen.fillText(String(k), x0 + k * px, 566);
          if (k < 8) for (let j = 1; j < 10; j++) pen.fillRect(x0 + k * px + (j * px) / 10 - 1, 500, 2, j === 5 ? 24 : 14);
        }
        pen.textAlign = 'right';
        pen.fillText('cm', x0 + 8 * px + 24, 530);
      });
    };
  paper.rotation.x = -Math.PI / 2;
  pencil.add(tube(0.008, 0.16, mat('#f2c23a', { roughness: 0.5 }), 0, 0.105, 0), mesh(new T.ConeGeometry(0.008, 0.025, 8), mat('#27313a'), 0, 0.0125, 0));
  pencil.children[1].rotation.x = Math.PI;
  pencil.rotation.z = -0.5;
  group.add(paper, pencil, box(1.2, 0.012, 0.78, mat('#8a6a48', { roughness: 0.7 }), -0.2, top + 0.006, 0.02));
  let drawn = -1;
  const length = (f) => {
    const { c } = phases(f);
    return 6 * ease(seg(c, 0.1, 0.9));
  };
  return {
    group,
    view: { from: [0.35, top + 1.0, 1.7], at: [0.15, top + 0.1, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        cm = Math.round(length(f) * 20) / 20;
      if (cm !== drawn) draw((drawn = cm));
      // The pencil follows the end of the line: 110 px per centimetre on a sheet 1.1 wide.
      pencil.visible = c > 0.05 && c < 0.95;
      pencil.position.set(-0.2 - 0.55 + ((x0 + cm * px) / 1024) * 1.1, top + 0.016, 0.02 - 0.34375 + (295 / 640) * 0.6875);
      record(`l${a > 0.4}${b > 0.3}${b > 0.7}${c > 0.9}`, (pen, w, h) =>
        rows(pen, w, h, t('Scale 1 : 100', 'පරිමාණය 1 : 100'), [
          [t('Path on site', 'භූමියේ මාර්ගය'), a > 0.4 || b > 0 || c > 0 ? '6 m' : '—'],
          [t('In centimetres', 'සෙන්ටිමීටරවලින්'), b > 0.3 || c > 0 ? '600 cm' : '—'],
          ['600 ÷ 100', b > 0.7 || c > 0 ? '6 cm' : '—'],
          [t('Drawn length', 'ඇඳි දිග'), c > 0.9 ? '6 cm' : c > 0.1 ? `${length(f).toFixed(1)} cm` : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.9
        ? say('600 ÷ 100 = 6 cm', t('A 6 m path is drawn 6 cm long at 1 : 100', '1 : 100 පරිමාණයේ 6 m මාර්ගයක් 6 cm දිගට ඇඳේ'), good)
        : c > 0
          ? say(`${length(f).toFixed(1)} cm`, t('Draw the path against the ruler', 'අඩි කෝදුව අසලින් මාර්ගය අඳින්න'))
          : b > 0
            ? say('6 m = 600 cm', t('Convert both lengths to the same unit before applying the ratio', 'අනුපාතය යෙදීමට පෙර දිග දෙකම එකම ඒකකයට හරවන්න'))
            : say(t('Scale 1 : 100', 'පරිමාණය 1 : 100'), t('One unit on the drawing stands for 100 on the ground', 'ඇඳීමේ එක් ඒකකයක් බිමේ ඒකක 100 ක් දක්වයි'));
    },
    labels() {
      return [];
    },
  };
}

export const gardenWorld = (job, t) => ({ 42: orchid, 43: foliage, 44: anthurium, 45: table, 46: plan })[job]?.(t) || garden(t);
// Step captions for each practical, in English and Sinhala.
gardenWorld.steps = {
  42: [
    'Set the orchid’s roots in a coarse, open medium such as bark chips.~ඕකිඩ් මුල් පොතු කැබලි වැනි රළු, විවෘත මාධ්‍යයක තබන්න.',
    'Compare the pots. Air passes through side slots but is turned away by sealed walls.~බඳුන් සසඳන්න. වාතය පැති සිදුරු හරහා ගමන් කරයි, නමුත් වැසුණු බිත්තිවලින් හැරී යයි.',
    'Side slots let air move around the roots and the medium.~පැති සිදුරු මුල් හා මාධ්‍යය වටා වාතය ගමන් කිරීමට ඉඩ දෙයි.',
  ],
  43: [
    'Weigh the foliage bunch straight after harvest.~නෙළූ වහාම පත්‍ර මිටිය කිරන්න.',
    'Weigh it again after storage. The mass falls as the leaves lose water.~ගබඩා කළ පසු නැවත කිරන්න. පත්‍රවලින් ජලය ඉවත් වන විට ස්කන්ධය අඩු වේ.',
    'Percentage loss = mass lost ÷ starting mass × 100.~ප්‍රතිශත හානිය = අඩු වූ ස්කන්ධය ÷ මුල් ස්කන්ධය × 100.',
  ],
  44: [
    'Packed loose, the broad spathes rub against each other in transit.~ලිහිල්ව ඇසුරූ විට ප්‍රවාහනයේදී පළල් මල් පෙති එකිනෙක ඇතිල්ලේ.',
    'Fit dividers so that each flower has its own cell.~සෑම මලකටම වෙනම කොටුවක් ලැබෙන සේ බෙදුම් පුවරු යොදන්න.',
    'Separation limits movement and contact between the spathes.~වෙන් කිරීමෙන් මල් පෙති අතර චලනය හා ස්පර්ශය සීමා වේ.',
  ],
  45: [
    'Design for the viewing position. Diners look at each other across the table.~නරඹන ස්ථානය අනුව සැලසුම් කරන්න. මේසය හරහා එකිනෙකා දෙස බලයි.',
    'A tall, dense arrangement blocks the sight line across the table.~උස්, ඝන සැරසිල්ලක් මේසය හරහා දෘෂ්ටි රේඛාව අවහිර කරයි.',
    'Use a low centrepiece on the table and keep the tall arrangement against a wall.~මේසය මත පහත් මැද සැරසිල්ලක් යොදා උස් සැරසිල්ල බිත්තිය අසල තබන්න.',
  ],
  46: [
    'At a scale of 1 : 100, one unit on the drawing stands for 100 units on the ground.~1 : 100 පරිමාණයේ ඇඳීමේ එක් ඒකකයක් බිමේ ඒකක 100 ක් දක්වයි.',
    'Convert the ground length to centimetres, then divide by 100.~බිමේ දිග සෙන්ටිමීටරවලට හරවා 100 න් බෙදන්න.',
    'Draw the path to that length against the ruler.~අඩි කෝදුව අසලින් එම දිගට මාර්ගය අඳින්න.',
  ],
};
