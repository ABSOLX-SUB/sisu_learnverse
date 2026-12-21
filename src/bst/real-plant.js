// Workshop 4 · Plant propagation, as realistic 3D scenes on a nursery bench.
// The figures match the worked examples in plant-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, room, bench, vessel, sign } from './real-kit.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  blue = '#8fd3ee',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity });
const rnd = (k, s) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
// Stretch a unit-high cylinder so it runs from one point to another.
function stretch(part, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  part.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  part.scale.y = length;
  part.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return part;
}
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 10), material), from, to);
const ring = (r, thick, material, x, y, z) => {
  const m = mesh(new T.TorusGeometry(r, thick, 10, 48), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};
// Materials shared within one scene.
const tones = () => ({
  leaf: mat('#4c9a3a', { roughness: 0.6 }),
  pale: mat('#8fc65a', { roughness: 0.6 }),
  stem: mat('#6fae4a', { roughness: 0.6 }),
  bark: mat('#7a5a3c', { roughness: 0.95 }),
  twig: mat('#6f7f45', { roughness: 0.85 }),
  wood: mat('#ecdcae', { roughness: 0.7 }),
  soil: mat('#4a3424', { roughness: 1 }),
  clay: mat('#b5673f', { roughness: 0.85 }),
  timber: mat('#8a6a48', { roughness: 0.75 }),
  tape: mat('#d9c79a', { roughness: 0.6 }),
  dark: mat('#20262b', { roughness: 0.6 }),
  root: mat('#f4efe2', { roughness: 0.7 }),
});
// A leaf that pivots at its base and points along +x.
function leaf(size, material) {
  const blade = mesh(new T.SphereGeometry(1, 14, 8), material, size, 0, 0),
    pivot = new T.Group();
  blade.scale.set(size, size * 0.07, size * 0.45);
  pivot.add(blade);
  return pivot;
}
// A seedling: grow(h) sets its height.
function makeSprout(kit, material = kit.leaf) {
  const sprout = new T.Group(),
    stem = new T.Group(),
    crown = new T.Group();
  stem.add(tube(0.005, 1, kit.stem, 0, 0.5, 0, 0.0035));
  for (const k of [0, 1]) {
    const part = leaf(0.03, material);
    part.rotation.set(0, k * Math.PI + 0.4, 0.45);
    crown.add(part);
  }
  for (const k of [0, 1]) {
    const part = leaf(0.02, material);
    part.rotation.set(0, k * Math.PI + 2, 0.9);
    part.position.y = 0.012;
    crown.add(part);
  }
  sprout.add(stem, crown);
  sprout.grow = (h) => {
    sprout.visible = h > 0.003;
    stem.scale.y = Math.max(0.001, h);
    crown.position.y = h;
    crown.scale.setScalar(Math.min(1.25, 0.25 + h * 9));
  };
  sprout.grow(0.05);
  return sprout;
}
// A clay pot filled with soil; its rim is at height h.
function makePot(kit, r, h) {
  const pot = new T.Group();
  pot.add(tube(r * 0.72, h, kit.clay, 0, h / 2, 0, r), ring(r, r * 0.07, kit.clay, 0, h, 0), tube(r * 0.93, 0.006, kit.soil, 0, h - 0.004, 0));
  return pot;
}
// A leafy branch tip: leaves spiral around a point.
function tuft(kit, count, size, material = kit.leaf) {
  const group = new T.Group();
  for (let k = 0; k < count; k++) {
    const part = leaf(size * (0.75 + rnd(k, 3) * 0.4), material);
    part.rotation.set(0, k * 2.4, 0.25 + rnd(k, 5) * 0.7);
    part.position.y = -k * size * 0.35;
    group.add(part);
  }
  return group;
}
// The nursery: a bench, with potted plants along the back wall.
function nursery(group, kit) {
  room(group, { wall: '#e6e8dc', band: '#5f8a6a' });
  const top = bench(group, 2, 0.85);
  group.add(box(2.6, 0.04, 0.3, kit.timber, 0.3, 0.9, -2.43), box(0.05, 0.9, 0.05, kit.timber, -0.9, 0.45, -2.43), box(0.05, 0.9, 0.05, kit.timber, 1.5, 0.45, -2.43));
  for (let k = 0; k < 8; k++) {
    const pot = makePot(kit, 0.09 + rnd(k, 1) * 0.03, 0.14),
      plant = tuft(kit, 7 + (k % 3) * 2, 0.11 + rnd(k, 2) * 0.05, k % 3 ? kit.leaf : kit.pale),
      tall = 0.22 + rnd(k, 4) * 0.2;
    pot.position.set(-0.75 + k * 0.31, 0.92, -2.43);
    plant.position.y = 0.14 + tall;
    pot.add(tube(0.008, tall, kit.stem, 0, 0.14 + tall / 2, 0), plant);
    group.add(pot);
  }
  // Window with daylight.
  const frame = mat('#f2f2ee', { roughness: 0.6 });
  group.add(mesh(new T.PlaneGeometry(1.3, 0.9), glow('#d9f0ff'), -1.2, 1.9, -2.585, false), box(1.4, 0.05, 0.06, frame, -1.2, 2.37, -2.57), box(1.4, 0.05, 0.08, frame, -1.2, 1.43, -2.56), box(0.05, 0.95, 0.06, frame, -1.88, 1.9, -2.57), box(0.05, 0.95, 0.06, frame, -0.52, 1.9, -2.57), box(0.03, 0.9, 0.04, frame, -1.2, 1.9, -2.575));
  return top;
}
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
const hop = (from, to, u, lift = 0.12) => [mix(from[0], to[0], u), mix(from[1], to[1], u) + Math.sin(Math.PI * u) * lift, mix(from[2], to[2], u)];

/* ---------- Workshop overview: seedlings measured from one baseline ---------- */
const heights = [3, 5, 4, 6, 2];
function seedlings(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    y0 = top + 0.072,
    cm = 0.03,
    xs = heights.map((_, i) => -0.44 + i * 0.22),
    sprouts = xs.map((x) => {
      const sprout = makeSprout(kit);
      sprout.position.set(x, y0, 0);
      group.add(sprout);
      return sprout;
    }),
    marker = ring(0.045, 0.004, glow(gold), 0, 0, 0),
    baseline = rod(0.004, glow(gold), [-0.64, y0 + 0.003, 0.16], [0.64, y0 + 0.003, 0.16]),
    ruler = sign(0.07, 9 * cm, (pen, w, h) => {
      pen.fillStyle = '#f3e7b8';
      pen.fillRect(0, 0, w, h);
      pen.fillStyle = '#27313a';
      pen.font = `700 ${Math.round(w * 0.3)}px system-ui, sans-serif`;
      pen.textAlign = 'right';
      for (let k = 0; k <= 8; k++) {
        const y = h - (k / 9) * h - 2;
        pen.fillRect(0, y, w * 0.5, 3);
        if (k < 8) pen.fillRect(0, y - h / 18, w * 0.3, 2);
        if (k) pen.fillText(String(k), w * 0.95, y + w * 0.1);
      }
    }, 128);
  marker.rotation.x = 0;
  ruler.position.set(0.58, y0 + 4.5 * cm, -0.02);
  group.add(box(1.36, 0.07, 0.36, kit.timber, 0, top + 0.035, 0), box(1.3, 0.012, 0.3, kit.soil, 0, top + 0.067, 0), marker, baseline, ruler);
  const tall = (i, b) => heights[i] * cm * (0.35 + 0.65 * ease(b));
  return {
    group,
    view: { from: [0.25, 1.25, 1.5], at: [0, 0.9, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        pick = Math.min(4, Math.floor(a * 5));
      sprouts.forEach((sprout, i) => sprout.grow(tall(i, b)));
      marker.visible = b === 0 && c === 0;
      marker.position.set(xs[pick], y0 + tall(pick, b), 0);
      baseline.visible = ruler.visible = c > 0;
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.85
        ? say('6 cm', t('Measured from one baseline, the tallest is 6 cm', 'එකම පදනමකින් මැන්න විට උසම පැළය 6 cm වේ'), good)
        : c > 0
          ? say(t('One baseline', 'එකම පදනම'), t('Measure each one from the surface of the medium', 'එක් එක් පැළය මාධ්‍යයේ මතුපිට සිට මනින්න'))
          : b > 0
            ? say(t('Growing', 'වැඩෙමින්'), t('The shoot tips rise at different rates', 'රිකිලි අග වෙනස් වේගවලින් ඉහළ යයි'))
            : say(t('Five seedlings', 'පැළ පහක්'), t('Five seedlings above the medium', 'මාධ්‍යයට ඉහළින් පැළ පහක්'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        ...heights.map((value, i) => ({ at: [xs[i], y0 + tall(i, b) + 0.07, 0], text: value + ' cm', show: seg(c, 0.2 + i * 0.12, 0.35 + i * 0.12), tone: value === 6 ? good : '#ffffff' })),
        { at: [-0.6, y0 + 0.03, 0.18], text: t('baseline', 'පදනම් රේඛාව'), show: c * 4, tone: gold },
        { at: [0, top + 0.02, 0.2], text: t('Growing medium', 'වගා මාධ්‍යය'), show: 1 - c * 4 },
      ];
    },
  };
}

/* ---------- 11 · Air layering ---------- */
function airLayer(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    x = -0.15,
    base = top + 0.16,
    girdle = [base + 0.3, base + 0.36],
    tip = base + 0.8,
    pot = makePot(kit, 0.15, 0.16),
    sleeve = tube(0.0305, 0.06, kit.bark, x, base + 0.33, 0),
    moss = ball(0.07, mat('#6a4a2c', { roughness: 1, transparent: true }), x, base + 0.36, 0),
    wrap = ball(0.08, mat('#eaf6ff', { roughness: 0.1, transparent: true, opacity: 0.3, depthWrite: false }), x, base + 0.36, 0),
    ties = [0.255, 0.465].map((dy) => ring(0.034, 0.006, kit.tape, x, base + dy, 0)),
    cut = ring(0.05, 0.006, glow('#ff6a55'), x, base + 0.24, 0),
    roots = Array.from({ length: 8 }, () => rod(0.003, kit.root, [0, 0, 0], [0, 1, 0])),
    food = Array.from({ length: 5 }, () => ball(0.009, glow(gold), x + 0.047, 0, 0.01)),
    water = Array.from({ length: 5 }, () => ball(0.009, glow(blue), x - 0.047, 0, 0.01)),
    crown = tuft(kit, 9, 0.13);
  pot.position.set(x, top, 0);
  crown.position.set(x, tip, 0);
  group.add(pot, tube(0.03, 0.3, kit.bark, x, base + 0.15, 0), tube(0.022, 0.06, kit.wood, x, base + 0.33, 0), sleeve, tube(0.03, 0.44, kit.bark, x, base + 0.58, 0, 0.022), crown, moss, wrap, ...ties, cut, ...roots, ...food, ...water);
  for (let k = 0; k < 4; k++) {
    const side = leaf(0.11, kit.leaf);
    side.position.set(x, base + 0.5 + k * 0.07, 0);
    side.rotation.set(0, k * 1.9 + 0.5, 0.5);
    group.add(side);
  }
  moss.scale.y = wrap.scale.y = 1.35;
  const state = (f) => {
    const { a, b, c } = phases(f);
    return { a, b, c, bare: ease(seg(a, 0.3, 0.8)), packed: ease(seg(b, 0.1, 0.6)), wrapped: seg(b, 0.6, 0.9), rooted: ease(seg(c, 0.1, 0.7)) };
  };
  return {
    group,
    view: { from: [0.55, 1.5, 1.7], at: [0, 1.22, 0] },
    update(f, time) {
      const s = state(f),
        on = s.b > 0 || s.c > 0;
      sleeve.scale.y = Math.max(0.001, 1 - s.bare);
      sleeve.visible = s.bare < 1;
      moss.visible = on;
      moss.scale.set(s.c > 0 ? 1 : s.packed, 1.35 * (s.c > 0 ? 1 : s.packed), s.c > 0 ? 1 : s.packed);
      moss.material.opacity = mix(1, 0.5, s.rooted);
      wrap.visible = s.wrapped > 0 || s.c > 0;
      ties.forEach((tie) => (tie.visible = s.wrapped > 0.5 || s.c > 0));
      cut.visible = seg(s.c, 0.75, 0.95) > 0;
      roots.forEach((root, k) => {
        const angle = k * 0.785,
          from = [x + Math.cos(angle) * 0.026, girdle[1] + 0.012 + (k % 3) * 0.008, Math.sin(angle) * 0.026],
          reach = (0.035 + (k % 3) * 0.008) * s.rooted;
        root.visible = s.rooted > 0.02;
        stretch(root, from, [from[0] + Math.cos(angle) * reach, from[1] - reach * 0.9, from[2] + Math.sin(angle) * reach]);
      });
      // Food made in the leaves moves down the bark and stops at the ring. Water still rises through the wood.
      const stop = s.bare > 0.9 ? girdle[1] + 0.01 : base;
      food.forEach((dot, k) => (dot.position.y = mix(tip - 0.05, stop, (time * 0.18 + k / 5) % 1)));
      water.forEach((dot, k) => (dot.position.y = mix(base, tip - 0.05, (time * 0.18 + k / 5) % 1)));
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.75
        ? say(t('Cut below the roots', 'මුල්වලට පහළින් කපන්න'), t('The new plant already has its own roots', 'නව ශාකයට දැනටමත් තමන්ගේම මුල් ඇත'), good)
        : s.c > 0
          ? say(t('New roots', 'නව මුල්'), t('Roots grow just above the ring', 'වළල්ලට මදක් ඉහළින් මුල් වැඩේ'), good)
          : s.b > 0
            ? say(t('Moist medium, wrapped', 'ඔතන ලද තෙත් මාධ්‍යය'), t('Water still reaches the branch through the wood', 'අත්තට දැව හරහා තවමත් ජලය ලැබේ'))
            : say(t('Ring of bark removed', 'පොතු වළල්ල ඉවත් කළා'), t('The branch stays on the parent plant', 'අත්ත මව් ශාකයේම පවතී'));
    },
    labels(f) {
      const s = state(f),
        on = s.b > 0 || s.c > 0 ? 1 : 0;
      return [
        { at: [x + 0.2, base + 0.33, 0], text: t('Ring of bark removed', 'පොතු වළල්ල ඉවත් කළා'), show: seg(s.a, 0.8, 1) * (1 - on) },
        { at: [x + 0.3, tip - 0.2, 0], text: t('Food from the leaves stops at the ring', 'පත්‍රවලින් එන ආහාර වළල්ලෙන් නවතී'), show: on, tone: gold },
        { at: [x - 0.25, base + 0.1, 0], text: t('Water from the parent', 'මව් ශාකයෙන් ජලය'), show: 1, tone: blue },
        { at: [x + 0.22, base + 0.42, 0], text: t('Moist medium, wrapped', 'ඔතන ලද තෙත් මාධ්‍යය'), show: s.wrapped * (1 - s.c * 4) },
        { at: [x + 0.2, base + 0.38, 0], text: t('New roots', 'නව මුල්'), show: seg(s.c, 0.4, 0.7), tone: good },
        { at: [x + 0.2, base + 0.24, 0], text: t('Cut here', 'මෙතැනින් කපන්න'), show: seg(s.c, 0.75, 0.95), tone: bad },
        { at: [x, top + 0.08, 0.2], text: t('parent plant', 'මව් ශාකය'), show: 1 },
      ];
    },
  };
}

/* ---------- 12 · Tissue culture ---------- */
function culture(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    pot = makePot(kit, 0.11, 0.13),
    mother = tuft(kit, 9, 0.11),
    beaker = vessel(0.06, 0.11, '#dff2f8', 0.65, 0.4),
    jar = vessel(0.085, 0.2, '#e2b45a', 0.28, 0.92),
    lid = tube(0.09, 0.02, mat('#c9ced2', { metalness: 0.8, roughness: 0.35 }), 0.52, 0, 0),
    explant = box(0.022, 0.022, 0.022, kit.pale, 0, 0, 0),
    callus = ball(0.022, mat('#d9e3a0', { roughness: 0.9 }), 0.52, top + 0.064, 0),
    plantlet = makeSprout(kit),
    roots = [0, 1, 2, 3].map(() => rod(0.002, kit.root, [0, 0, 0], [0, 1, 0])),
    spots = { plant: [-0.56, top + 0.36, 0.03], tile: [-0.24, top + 0.03, 0.05], wash: [0.12, top + 0.05, 0], gel: [0.52, top + 0.07, 0] };
  pot.position.set(-0.62, top, 0);
  mother.position.set(-0.62, top + 0.42, 0);
  beaker.position.set(0.12, top, 0);
  jar.position.set(0.52, top, 0);
  plantlet.position.set(0.52, top + 0.07, 0);
  const blade = box(0.09, 0.003, 0.012, mat('#d5dade', { metalness: 0.9, roughness: 0.25 }), -0.16, top + 0.024, 0.11),
    handle = box(0.08, 0.008, 0.012, kit.dark, -0.08, top + 0.024, 0.11);
  group.add(pot, tube(0.009, 0.3, kit.stem, -0.62, top + 0.28, 0), mother, box(0.22, 0.016, 0.16, mat('#f4f6f7', { roughness: 0.3 }), -0.2, top + 0.008, 0.06), blade, handle, beaker, jar, lid, explant, callus, plantlet, ...roots);
  const state = (f) => {
    const { a, b, c } = phases(f),
      at0 = a < 0.6 ? hop(spots.plant, spots.tile, ease(seg(a, 0.35, 0.55))) : hop(spots.tile, spots.wash, ease(seg(a, 0.6, 0.85))),
      here = b > 0 ? hop(spots.wash, spots.gel, ease(seg(b, 0, 0.5)), 0.22) : at0;
    return { a, b, c, here, shut: ease(seg(b, 0.6, 1)), lump: ease(seg(c, 0, 0.4)), shoot: ease(seg(c, 0.4, 0.85)) };
  };
  return {
    group,
    view: { from: [0.3, 1.4, 1.65], at: [0, 0.95, 0] },
    update(f) {
      const s = state(f);
      explant.visible = s.a > 0.35 && s.lump < 0.5;
      explant.position.set(...s.here);
      lid.position.y = top + mix(0.42, 0.212, s.c > 0 ? 1 : s.shut);
      callus.visible = s.lump > 0;
      callus.scale.set(1 + s.lump * 0.5, 0.5 + s.lump * 0.5, 1 + s.lump * 0.5);
      plantlet.grow(0.085 * s.shoot);
      roots.forEach((root, k) => {
        root.visible = s.shoot > 0.02;
        stretch(root, [0.52 + (k - 1.5) * 0.008, top + 0.062, 0], [0.52 + (k - 1.5) * 0.022, top + 0.062 - 0.045 * s.shoot, (k % 2 ? 1 : -1) * 0.015 * s.shoot]);
      });
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.85
        ? say(t('Plantlet', 'කුඩා පැළය'), t('Shoot above the medium, roots inside it', 'රිකිල්ල මාධ්‍යයට ඉහළින්, මුල් එය තුළ'), good)
        : s.c > 0
          ? say(t('Callus', 'කැලස්'), t('Cells divide into a callus, then organs form', 'සෛල බෙදී කැලස් සෑදී, පසුව අවයව සෑදේ'))
          : s.b > 0
            ? say(t('Sterile jar', 'ජීවාණුහරිත බඳුන'), t('The medium supplies sugar, minerals and hormones', 'මාධ්‍යයෙන් සීනි, ඛනිජ හා හෝමෝන ලැබේ'))
            : say(t('Explant', 'ශාක කොටස'), t('A small piece is enough to grow a whole plant', 'සම්පූර්ණ ශාකයක් වැවීමට කුඩා කොටසක් ප්‍රමාණවත්ය'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [-0.62, top + 0.56, 0], text: t('Mother plant', 'මව් ශාකය'), show: 1 },
        { at: [0.12, top + 0.19, 0], text: t('Clean the surface', 'මතුපිට පිරිසිදු කරන්න'), show: 1 - s.c * 4, tone: blue },
        { at: [0.52, top + 0.01, 0.12], text: t('Nutrient medium', 'පෝෂක මාධ්‍යය'), show: 1, tone: gold },
        { at: [s.here[0], s.here[1] + 0.06, s.here[2]], text: t('Explant', 'ශාක කොටස'), show: seg(s.a, 0.35, 0.5) * (1 - seg(s.b, 0.6, 0.8)) },
        { at: [0.72, top + 0.16, 0], text: t('Plantlet', 'කුඩා පැළය'), show: seg(s.c, 0.85, 1), tone: good },
        { at: [0.52, top + 0.5, 0], text: t('Keep everything sterile', 'සියල්ල ජීවාණුහරිතව තබන්න'), show: s.b * (1 - s.c * 4), tone: bad },
      ];
    },
  };
}

/* ---------- 13 · T-budding ---------- */
function budding(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    x = -0.25,
    base = top + 0.15,
    budY = base + 0.3,
    pot = makePot(kit, 0.14, 0.15),
    upper = new T.Group(),
    slits = [box(0.045, 0.005, 0.004, kit.dark, x, budY + 0.03, 0.036), box(0.005, 0.07, 0.004, kit.dark, x, budY - 0.005, 0.036)],
    shield = new T.Group(),
    ties = [0.045, -0.05, 0.065, -0.07].map((dy) => ring(0.037, 0.006, kit.tape, x, budY + dy, 0)),
    shoot = makeSprout(kit),
    wx = 0.4,
    home = [wx, budY, 0.022],
    slot = [x, budY, 0.037];
  pot.position.set(x, top, 0);
  const crown = tuft(kit, 8, 0.12);
  crown.position.y = base + 0.72;
  upper.add(tube(0.035, 0.33, kit.bark, 0, budY + 0.25, 0, 0.026), crown);
  upper.position.x = x;
  const flake = mesh(new T.SphereGeometry(1, 14, 10), kit.twig, 0, 0, 0),
    eye = mesh(new T.ConeGeometry(0.008, 0.02, 10), kit.pale, 0, 0, 0.01);
  flake.scale.set(0.018, 0.034, 0.007);
  eye.rotation.x = 1;
  shield.add(flake, eye);
  shoot.position.set(x, budY, 0.04);
  shoot.rotation.x = 0.55;
  group.add(pot, tube(0.036, budY + 0.085 - base, kit.bark, x, (budY + 0.085 + base) / 2, 0), upper, ...slits, shield, ...ties, shoot, tube(0.02, 0.5, kit.twig, wx, base + 0.25, 0), box(0.14, 0.05, 0.14, kit.timber, wx, top + 0.025, 0));
  for (let k = 0; k < 4; k++) {
    if (k === 1) continue;
    const bump = mesh(new T.ConeGeometry(0.008, 0.02, 10), kit.pale, wx, base + 0.18 + k * 0.12, 0.024);
    bump.rotation.x = 1;
    group.add(bump);
  }
  const state = (f) => {
    const { a, b, c } = phases(f),
      lifted = [home[0] - 0.08, home[1] + 0.02, home[2] + 0.1],
      here = b > 0 ? hop(lifted, slot, ease(seg(b, 0, 0.6)), 0.1) : home.map((v, i) => mix(v, lifted[i], ease(seg(a, 0.6, 1))));
    return { a, b, c, here, tied: seg(c, 0, 0.3), cut: c > 0.5, grown: ease(seg(c, 0.6, 1)) };
  };
  return {
    group,
    view: { from: [0.45, 1.45, 1.6], at: [0.05, 1.12, 0] },
    update(f) {
      const s = state(f);
      slits.forEach((slit) => (slit.visible = s.a > 0.2 && s.b < 0.6));
      shield.position.set(...s.here);
      ties.forEach((tie, k) => (tie.visible = s.tied > k / 4));
      upper.visible = !s.cut;
      shoot.grow(0.24 * s.grown);
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.5
        ? say(t('New shoot', 'නව රිකිල්ල'), `${t('The bud gives the new shoot', 'අංකුරයෙන් නව රිකිල්ල ලැබේ')} · ${t('The stock keeps its roots', 'ග්‍රාහකයේ මුල් එලෙසම පවතී')}`, good)
        : s.c > 0
          ? say(t('Tied', 'බැන්දා'), t('Tie it, leaving the bud uncovered', 'අංකුරය නොවැසෙන සේ බඳින්න'))
          : s.b > 0
            ? say(t('Bud in place', 'අංකුරය තැන්පත් කළා'), `${t('Bark flaps hold the bud in place', 'පොතු පියන් අංකුරය රඳවා ගනී')} · ${t('Living layers must touch', 'සජීවී ස්තර ස්පර්ශ විය යුතුය')}`)
            : say(t('T cut', 'T කැපුම'), t('Cut the bark only, then slice one bud from the chosen plant', 'පොත්ත පමණක් කපා, තෝරාගත් ශාකයෙන් එක් අංකුරයක් කපා ගන්න'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [wx, base + 0.58, 0], text: t('Bud wood', 'අංකුර දණ්ඩ'), show: 1 },
        { at: [x - 0.16, budY, 0.04], text: t('T cut', 'T කැපුම'), show: seg(s.a, 0.2, 0.4) * (1 - s.b * 4) },
        { at: [s.here[0] + 0.03, s.here[1] + 0.08, s.here[2]], text: t('One bud + bark', 'එක් අංකුරයක් + පොත්ත'), show: seg(s.a, 0.95, 1) * (1 - seg(s.b, 0.5, 0.7)), tone: gold },
        { at: [x + 0.16, budY + 0.2, 0.1], text: t('New shoot', 'නව රිකිල්ල'), show: seg(s.c, 0.8, 1), tone: good },
        { at: [x, top + 0.07, 0.2], text: t('rootstock', 'ග්‍රාහකය'), show: 1 },
      ];
    },
  };
}

/* ---------- 14 · Cleft grafting ---------- */
function cleft(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    x = -0.2,
    base = top + 0.15,
    cutY = base + 0.3,
    pot = makePot(kit, 0.14, 0.15),
    face = mesh(
      new T.CircleGeometry(0.04, 40),
      new T.MeshStandardMaterial({
        roughness: 0.8,
        map: sign(1, 1, (pen, w) => {
          const dot = (r, tone) => {
            pen.fillStyle = tone;
            pen.beginPath();
            pen.arc(w / 2, w / 2, (w / 2) * r, 0, 6.3);
            pen.fill();
          };
          dot(1, '#7a5a3c');
          dot(0.86, '#58c04a');
          dot(0.76, '#ecdcae');
          dot(0.4, '#e2cf9c');
        }, 256).material.map,
      }),
      x,
      cutY + 0.001,
      0,
      false,
    ),
    split = box(0.007, 0.09, 0.082, kit.dark, x, cutY - 0.045, 0),
    scion = new T.Group(),
    blunt = tube(0.022, 0.08, kit.twig, 0, 0.04, 0),
    wedge = tube(0.004, 0.08, kit.wood, 0, 0.04, 0, 0.022),
    tape = tube(0.046, 0.11, kit.tape, x, cutY - 0.04, 0),
    seal = ball(0.036, mat('#d8a94a', { roughness: 0.5 }), x, cutY + 0.004, 0),
    match = ring(0.055, 0.005, glow(good), x, cutY, 0),
    buds = [0.16, 0.25, 0.33].map((y, k) => {
      const pair = new T.Group();
      for (const side of [0, 1]) {
        const part = leaf(0.07, kit.pale);
        part.rotation.set(0, side * Math.PI + k * 1.3, 0.6);
        pair.add(part);
      }
      pair.position.y = y;
      const bump = mesh(new T.ConeGeometry(0.007, 0.018, 10), kit.pale, 0.02, y, 0);
      bump.rotation.z = -1;
      scion.add(pair, bump);
      return pair;
    });
  pot.position.set(x, top, 0);
  face.rotation.x = -Math.PI / 2;
  seal.scale.y = 0.6;
  scion.add(blunt, wedge, tube(0.022, 0.28, kit.twig, 0, 0.22, 0, 0.018));
  group.add(pot, tube(0.04, cutY - base, kit.bark, x, (cutY + base) / 2, 0), face, split, scion, tape, seal, match);
  const state = (f) => {
    const { a, b, c } = phases(f),
      over = ease(seg(b, 0, 0.4)),
      down = ease(seg(b, 0.4, 0.7));
    return { a, b, c, at: [mix(0.2, x, over), cutY + mix(mix(-0.22, 0.14, over), -0.07, down) + Math.sin(Math.PI * over) * 0.08, 0], opened: seg(a, 0.45, 0.6), trimmed: seg(a, 0.6, 1) };
  };
  return {
    group,
    view: { from: [0.4, 1.72, 1.45], at: [0.02, 1.14, 0] },
    update(f) {
      const s = state(f);
      split.visible = s.opened > 0;
      split.scale.y = Math.max(0.01, s.opened);
      split.position.y = cutY - 0.045 * s.opened;
      blunt.visible = s.trimmed < 0.6;
      wedge.visible = !blunt.visible;
      scion.position.set(...s.at);
      match.visible = seg(s.b, 0.8, 1) * (1 - seg(s.c, 0, 0.2)) > 0;
      tape.visible = seal.visible = s.c > 0.05;
      tape.scale.y = Math.max(0.01, ease(seg(s.c, 0.05, 0.3)));
      buds.forEach((pair) => pair.scale.setScalar(Math.max(0.001, ease(seg(s.c, 0.5, 1)))));
    },
    hud(f) {
      const s = state(f);
      return s.c >= 0.5
        ? say(t('Growing', 'වැඩෙමින්'), t('The scion buds start to grow', 'අනුජයේ අංකුර වැඩීම අරඹයි'), good)
        : s.c > 0
          ? say(t('Bound and sealed', 'බැඳ මුද්‍රා කළා'), t('Sealed, so the cut cannot dry out', 'කැපුම වියළීම වැළැක්වීමට මුද්‍රා කළා'))
          : s.b > 0
            ? say(t('Cambium meets', 'කැම්බියම් ගැළපේ'), t('Match it on at least one side', 'අවම වශයෙන් එක් පැත්තකවත් ගළපන්න'))
            : say(t('Cleft and wedge', 'පැළුම හා කූඤ්ඤය'), t('Cambium: the growing layer', 'කැම්බියම්: වැඩෙන ස්තරය'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [s.at[0], s.at[1] + 0.42, 0], text: t('Scion', 'අනුජය'), show: 1 },
        { at: [s.at[0] + 0.14, s.at[1] + 0.04, 0], text: t('Wedge', 'කූඤ්ඤය'), show: (s.trimmed > 0.6 ? 1 : 0) * (1 - s.b * 4), tone: gold },
        { at: [x - 0.14, cutY - 0.05, 0.05], text: t('Cleft', 'පැළුම'), show: s.opened * (1 - s.b * 4) },
        { at: [x - 0.2, cutY + 0.05, 0], text: t('Cambium meets', 'කැම්බියම් ගැළපේ'), show: seg(s.b, 0.8, 1) * (1 - seg(s.c, 0, 0.2)), tone: good },
        { at: [x + 0.02, cutY + 0.09, 0.05], text: t('Cambium: the green ring', 'කැම්බියම්: කොළ පැහැ වළල්ල'), show: (1 - s.opened) * (s.a > 0.1 ? 1 : 0), tone: good },
        { at: [x, top + 0.07, 0.2], text: t('rootstock', 'ග්‍රාහකය'), show: 1 },
      ];
    },
  };
}

/* ---------- 15 · Paper pot ---------- */
function paperPot(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    cm = 0.022,
    long = 30 * cm,
    high = 0.16,
    r = (27 * cm) / (2 * Math.PI),
    cx = -0.5,
    paper = mat('#ece0c2', { roughness: 0.9, side: T.DoubleSide }),
    red = mat('#d8523f', { roughness: 0.9, side: T.DoubleSide }),
    flat = mesh(new T.PlaneGeometry(1, high), paper, 0, top + high / 2, r),
    flap = mesh(new T.PlaneGeometry(1, high), red, 0, top + high / 2, r + 0.001),
    wall = mesh(new T.BufferGeometry(), paper, cx, top + high / 2, 0),
    lap = mesh(new T.BufferGeometry(), red, cx, top + high / 2, 0),
    fill = tube(r * 0.97, 1, kit.soil, cx, top, 0),
    sprout = makeSprout(kit),
    ruler = sign(long + 0.03, 0.05, (pen, w, h) => {
      pen.fillStyle = '#f3e7b8';
      pen.fillRect(0, 0, w, h);
      pen.fillStyle = '#27313a';
      pen.font = `700 ${Math.round(h * 0.42)}px system-ui, sans-serif`;
      pen.textAlign = 'center';
      const left = (0.015 / (long + 0.03)) * w,
        step = ((cm / (long + 0.03)) * w);
      for (let k = 0; k <= 30; k++) {
        pen.fillRect(left + k * step - 1, 0, 2, k % 5 ? h * 0.25 : h * 0.45);
        if (k % 5 === 0) pen.fillText(String(k), left + k * step, h * 0.92);
      }
    }, 1024);
  ruler.rotation.x = -Math.PI / 2;
  ruler.position.set(cx + long / 2, top + 0.003, r + 0.07);
  sprout.position.set(cx, top + high * 0.86, 0);
  group.add(flat, flap, wall, lap, fill, sprout, ruler);
  let last = -1;
  return {
    group,
    view: { from: [0.1, 1.5, 1.5], at: [-0.12, 0.88, 0.05] },
    update(f) {
      const { b, c } = phases(f),
        rolled = c > 0 ? 1 : ease(seg(b, 0.1, 0.9)),
        left = (1 - rolled) * long,
        turned = rolled * 2 * Math.PI * (30 / 27),
        marked = Math.min(left, 3 * cm),
        plain = left - marked;
      // The strip still lying flat, with the red overlap at its far end.
      flat.visible = plain > 0.001;
      flat.scale.x = Math.max(0.001, plain);
      flat.position.x = cx + plain / 2;
      flap.visible = marked > 0.001;
      flap.scale.x = Math.max(0.001, marked);
      flap.position.x = cx + plain + marked / 2;
      if (Math.abs(rolled - last) > 0.002) {
        last = rolled;
        wall.geometry.dispose();
        lap.geometry.dispose();
        // The rolled part starts at the seam facing the learner and winds away from the flat strip.
        wall.geometry = new T.CylinderGeometry(r, r, high, 48, 1, true, -Math.min(turned, 2 * Math.PI), Math.min(turned, 2 * Math.PI));
        lap.geometry = new T.CylinderGeometry(r + 0.003, r + 0.003, high, 12, 1, true, -(turned - 2 * Math.PI), Math.max(0.0001, turned - 2 * Math.PI));
      }
      wall.visible = turned > 0.01;
      lap.visible = turned > 2 * Math.PI + 0.005;
      const sown = ease(seg(c, 0.3, 0.6));
      fill.visible = c > 0.05;
      fill.scale.y = Math.max(0.001, high * 0.85 * ease(seg(c, 0.05, 0.3)));
      fill.position.y = top + fill.scale.y / 2;
      sprout.grow(0.07 * sown);
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0
        ? say(`${t('Circumference', 'පරිධිය')} = 30 − 3 = 27 cm`, t('The overlap is counted once. Fill and sow.', 'අතිච්ඡාදනය ගණන් ගන්නේ එක් වරක් පමණි. පුරවා බීජ සිටුවන්න.'), good)
        : b > 0
          ? say(t('Rolling', 'ඔතමින්'), t('The red end lies on top of the start', 'රතු කෙළවර ආරම්භක කොටස මත පිහිටයි'))
          : say('30 cm', t('The red part is the overlap for the seam', 'රතු කොටස සන්ධිය සඳහා වූ අතිච්ඡාදනයයි'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        { at: [cx + long - 1.5 * cm, top + high + 0.05, r], text: `3 cm · ${t('overlap', 'අතිච්ඡාදනය')}`, show: 1 - b * 4, tone: bad },
        { at: [cx + long / 2, top + high + 0.05, r], text: '30 cm', show: 1 - b * 4 },
        { at: [cx, top + high + 0.12, 0], text: `27 cm · ${t('once around', 'එක් වටයක්')}`, show: seg(b, 0.9, 1) + c, tone: good },
        { at: [cx + 0.02, top + high * 0.5, r + 0.02], text: t('seam', 'සන්ධිය'), show: seg(b, 0.9, 1) + c, tone: bad },
      ];
    },
  };
}

/* ---------- 16 · Grow bags with and without drainage ---------- */
function bags(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    r = 0.11,
    tall = 0.26,
    stand = top + 0.07,
    wet = () => mat('#3d9be0', { roughness: 0.1, transparent: true, opacity: 0.6, depthWrite: false }),
    sides = [-0.36, 0.36].map((x, k) => {
      const holes = k === 1,
        skin = mesh(new T.CylinderGeometry(r, r * 0.96, tall, 40, 1, true), mat('#14181b', { roughness: 0.4, transparent: true, opacity: 0.38, side: T.DoubleSide, depthWrite: false }), x, stand + tall / 2, 0, false),
        soil = tube(r * 0.9, 1, kit.soil, x, stand, 0),
        flood = mesh(new T.CylinderGeometry(r * 0.95, r * 0.95, 1, 40), wet(), x, stand, 0, false),
        pool = mesh(new T.CylinderGeometry(0.15, 0.15, 1, 40), wet(), x, top + 0.012, 0, false),
        seed = ball(0.009, mat('#d9b877', { roughness: 0.7 }), x, 0, 0.06),
        sprout = makeSprout(kit, holes ? kit.leaf : mat('#b9b04a', { roughness: 0.7 })),
        drips = Array.from({ length: 4 }, () => ball(0.007, glow('#6fc0ff'), x, 0, 0));
      skin.renderOrder = 4;
      flood.renderOrder = 3;
      sprout.position.set(x, 0, 0.06);
      if (!holes) sprout.rotation.z = 0.45;
      group.add(skin, soil, flood, pool, seed, sprout, ...drips, tube(0.17, 0.02, mat('#c9ced2', { metalness: 0.6, roughness: 0.4 }), x, top + 0.01, 0, 0.19, true), tube(0.19, 0.004, mat('#b9bec2', { metalness: 0.6, roughness: 0.4 }), x, top + 0.002, 0));
      // A wire stand lifts the bag clear of the tray.
      for (let j = 0; j < 4; j++) group.add(rod(0.004, kit.dark, [x + Math.cos(j * 1.571 + 0.8) * 0.1, top, Math.sin(j * 1.571 + 0.8) * 0.1], [x + Math.cos(j * 1.571 + 0.8) * 0.1, stand, Math.sin(j * 1.571 + 0.8) * 0.1]));
      group.add(ring(0.1, 0.004, kit.dark, x, stand - 0.002, 0), tube(r * 0.96, 0.004, mat('#14181b', { roughness: 0.4 }), x, stand, 0));
      if (holes) for (let j = 0; j < 5; j++) group.add(ball(0.008, glow('#e9f6ff'), x + Math.sin(j * 0.6 - 1.2) * r * 0.98, stand + 0.03, Math.cos(j * 0.6 - 1.2) * r * 0.98));
      return { x, holes, soil, flood, pool, seed, sprout, drips };
    });
  const state = (f) => {
    const { a, b, c } = phases(f);
    return { a, b, c, fill: ease(seg(a, 0, 0.6)), flood: ease(seg(b, 0.2, 1)), grow: ease(seg(c, 0.1, 1)) };
  };
  const depth = tall * 0.8;
  return {
    group,
    view: { from: [0.25, 1.4, 1.65], at: [0, 0.95, 0] },
    update(f, time) {
      const s = state(f);
      sides.forEach(({ x, holes, soil, flood, pool, seed, sprout, drips }) => {
        const level = Math.max(0.001, depth * s.fill),
          // Water that cannot leave stays in the pore spaces; with holes it drains into the tray.
          held = holes ? depth * 0.5 * s.flood * (1 - ease(seg(s.b, 0.5, 1))) : depth * 0.5 * s.flood,
          water = s.c > 0 ? (holes ? 0 : depth * 0.5) : held;
        soil.scale.y = level;
        soil.position.y = stand + level / 2;
        flood.visible = water > 0.002;
        flood.scale.y = Math.max(0.001, water);
        flood.position.y = stand + water / 2;
        const drained = holes ? (s.c > 0 ? 1 : ease(seg(s.b, 0.45, 1))) : 0;
        pool.visible = drained > 0.02;
        pool.scale.y = 0.012 * drained + 0.0005;
        seed.visible = s.a > 0.6 && s.grow < 0.2;
        seed.position.y = stand + depth - 0.03;
        sprout.position.y = stand + depth - 0.01;
        sprout.grow((holes ? 0.17 : 0.05) * s.grow);
        drips.forEach((drip, j) => {
          const pouring = s.b > 0.02 && s.b < 0.45 && j < 2,
            leaking = holes && s.b > 0.4 && s.b < 1 && j >= 2,
            fall = (time * 1.4 + j * 0.37) % 1;
          drip.visible = pouring || leaking;
          drip.position.set(x + (j % 2 ? 0.03 : -0.03), pouring ? mix(stand + tall + 0.2, stand + depth, fall) : mix(stand, top + 0.02, fall), pouring ? 0 : 0.05);
        });
      });
    },
    hud(f) {
      const s = state(f);
      return s.c > 0
        ? say(t('Drainage matters', 'ජලවහනය වැදගත්'), t('Roots need air as well as water', 'මුල්වලට ජලය මෙන්ම වාතයද අවශ්‍යය'), good)
        : s.b > 0
          ? say(t('Watering', 'වතුර දමමින්'), t('The same amount of water in both', 'දෙකටම එකම ජල ප්‍රමාණයක්'))
          : say(t('Fill and sow', 'පුරවා බීජ සිටුවන්න'), t('Sow the seed at the same depth in both bags', 'මලු දෙකේම බීජය එකම ගැඹුරින් සිටුවන්න'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [sides[0].x, top + 0.03, 0.2], text: t('Sealed base', 'මුද්‍රා කළ පතුල'), show: 1, tone: bad },
        { at: [sides[1].x, top + 0.03, 0.2], text: t('Drain holes', 'ජලවහන සිදුරු'), show: 1, tone: good },
        { at: [sides[0].x, stand + 0.1, r + 0.02], text: t('waterlogged', 'ජලයෙන් පිරී ඇත'), show: seg(s.b, 0.7, 1) + s.c, tone: bad },
        { at: [sides[1].x, stand + 0.1, r + 0.02], text: t('moist, with air', 'තෙත්, වාතය සහිත'), show: seg(s.b, 0.7, 1) + s.c, tone: good },
        { at: [0, stand + depth - 0.02, 0.06], text: t('same depth', 'එකම ගැඹුර'), show: seg(s.a, 0.6, 0.9) * (1 - s.b * 4), tone: gold },
      ];
    },
  };
}

/* ---------- 33 · Sponge nursery and seedling tray ---------- */
function nurseries(t) {
  const group = new T.Group(),
    kit = tones(),
    top = nursery(group, kit),
    lx = -0.55,
    tx = 0.4,
    glass = mat('#dff4ff', { roughness: 0.05, transparent: true, opacity: 0.22, depthWrite: false }),
    sponges = [-0.18, -0.09, 0, 0.09, 0.18].map((dx) => {
      const sprout = makeSprout(kit),
        roots = [0, 1, 2].map(() => rod(0.002, kit.root, [0, 0, 0], [0, 1, 0]));
      sprout.position.set(lx + dx, top + 0.15, 0);
      sprout.grow(0.07);
      group.add(box(0.05, 0.04, 0.05, mat('#e6cf7a', { roughness: 1 }), lx + dx, top + 0.13, 0), sprout, ...roots);
      return { x: lx + dx, roots };
    }),
    cells = [];
  group.add(mesh(new T.BoxGeometry(0.56, 0.13, 0.3), glass, lx, top + 0.065, 0, false), mesh(new T.BoxGeometry(0.54, 0.075, 0.28), mat('#58b8e8', { roughness: 0.1, transparent: true, opacity: 0.55, depthWrite: false }), lx, top + 0.04, 0, false), box(0.5, 0.02, 0.24, mat('#f6f7f4', { roughness: 0.9 }), lx, top + 0.12, 0), box(0.66, 0.04, 0.56, kit.dark, tx, top + 0.02, 0));
  // Five rows of six cells.
  for (let row = 0; row < 5; row++)
    for (let col = 0; col < 6; col++) {
      const x = tx - 0.25 + col * 0.1,
        z = -0.2 + row * 0.1,
        sprout = makeSprout(kit);
      sprout.position.set(x, top + 0.046, z);
      group.add(box(0.085, 0.012, 0.085, kit.soil, x, top + 0.04, z), sprout);
      cells.push({ sprout, k: row * 6 + col });
    }
  return {
    group,
    view: { from: [0.15, 1.65, 1.55], at: [0, 0.86, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        reach = b > 0 || c > 0 ? 1 : ease(a);
      sponges.forEach(({ x, roots }) =>
        roots.forEach((root, j) => stretch(root, [x + (j - 1) * 0.008, top + 0.112, 0], [x + (j - 1) * 0.02, top + 0.112 - 0.075 * reach, (j - 1) * 0.012])),
      );
      cells.forEach(({ sprout, k }) => sprout.grow(0.05 * (c > 0 ? 1 : ease(seg(b, k / 40, k / 40 + 0.25)))));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.6
        ? say('5 × 6 = 30', t('seedling positions', 'පැළ ස්ථාන'), good)
        : c > 0
          ? say(t('Count', 'ගණන් කරන්න'), t('Count rows, then cells in one row', 'පේළි ද, එක් පේළියක කුටීර ද ගණන් කරන්න'))
          : b > 0
            ? say(t('Seedling tray', 'බීජ පැළ තැටිය'), t('One seedling in each cell', 'එක් කුටීරයකට එක් පැළයක්'))
            : say(t('Sponge nursery', 'ස්පොන්ජ් තවාන'), t('Roots reach the nutrient water', 'මුල් පෝෂක ජලය වෙත ළඟා වේ'));
    },
    labels(f) {
      const { c } = phases(f);
      return [
        { at: [lx, top + 0.34, 0], text: `${t('Sponge nursery', 'ස්පොන්ජ් තවාන')} · ${t('for hydroponics', 'ජල රෝපණය සඳහා')}`, show: 1, tone: gold },
        { at: [tx, top + 0.24, -0.3], text: `${t('Seedling tray', 'බීජ පැළ තැටිය')} · ${t('for pots', 'බඳුන් සඳහා')}`, show: 1 - seg(c, 0.2, 0.4), tone: gold },
        ...[0, 1, 2, 3, 4].map((row) => ({ at: [tx - 0.37, top + 0.05, -0.2 + row * 0.1], text: String(row + 1), show: seg(c, 0, 0.3), tone: gold })),
        ...[0, 1, 2, 3, 4, 5].map((col) => ({ at: [tx - 0.25 + col * 0.1, top + 0.05, -0.33], text: String(col + 1), show: seg(c, 0.3, 0.6), tone: good })),
      ];
    },
  };
}

export const plantWorld = (job, t) => ({ 11: airLayer, 12: culture, 13: budding, 14: cleft, 15: paperPot, 16: bags, 33: nurseries })[job]?.(t) || seedlings(t);
