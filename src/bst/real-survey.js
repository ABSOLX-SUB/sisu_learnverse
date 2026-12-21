// Workshop 2 · Land surveying, as realistic 3D scenes out in the field.
// The figures match the worked examples in survey-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, paint, field, trees } from './real-kit.js';

const good = '#7dffd0',
  gold = '#ffd166',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const smooth = (u) => ease(Math.min(1, Math.max(0, u)));
// Stretch a unit-high cylinder so it runs from one point to another.
function stretch(rod, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  rod.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  rod.scale.y = length;
  rod.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return rod;
}
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 12), material), from, to);
const glow = (color) => new T.MeshBasicMaterial({ color });

// A 4 m levelling staff: centimetre blocks, a number at every decimetre, red and black by the metre.
// 'unit' is the size of one metre in the scene.
function makeStaff(unit) {
  const face = paint(256, 2048, (pen, w, h) => {
    pen.fillStyle = '#f7f3e6';
    pen.fillRect(0, 0, w, h);
    const cm = h / 400;
    for (let k = 0; k < 400; k++) {
      const red = Math.floor(k / 100) % 2 === 0;
      pen.fillStyle = red ? '#c8321f' : '#161616';
      if (k % 2 === 0) pen.fillRect(Math.floor(k / 10) % 2 ? w * 0.3 : 0, h - (k + 1) * cm, w * 0.3, cm);
      if (k % 10 === 0) pen.fillRect(0, h - k * cm - 2, w * 0.62, 3);
      if (k % 10 === 5) pen.fillRect(0, h - k * cm - 1, w * 0.45, 2);
    }
    pen.textAlign = 'center';
    pen.textBaseline = 'middle';
    pen.font = '800 40px system-ui, sans-serif';
    for (let d = 1; d < 40; d++) {
      pen.fillStyle = Math.floor(d / 10) % 2 === 0 ? '#c8321f' : '#161616';
      pen.fillText(String(d).padStart(2, '0'), w * 0.82, h - d * 10 * cm);
    }
  });
  face.anisotropy = 8;
  const staff = new T.Group(),
    side = mat('#d8cfb6', { roughness: 0.55 }),
    front = mat('#ffffff', { map: face, roughness: 0.5 }),
    metal = mat('#8d9499', { metalness: 0.85, roughness: 0.35 });
  staff.add(mesh(new T.BoxGeometry(0.4 * unit, 4 * unit, 0.1 * unit), [side, side, side, side, front, side], 0, 2 * unit, 0));
  // Foot plate, section clamps and a handle on the back.
  staff.add(box(0.44 * unit, 0.04 * unit, 0.14 * unit, metal, 0, 0.02 * unit, 0));
  for (const m of [1.33, 2.66]) staff.add(box(0.4 * unit, 0.05 * unit, 0.1 * unit, metal, 0, m * unit, -0.02 * unit));
  staff.add(box(0.05 * unit, 0.4 * unit, 0.05 * unit, mat('#22272b', { roughness: 0.8 }), 0, 1.2 * unit, -0.08 * unit));
  return staff;
}
// An automatic level on a wooden tripod. The head turns to face a target.
function makeLevel(ground, sight, x, z) {
  const group = new T.Group(),
    head = new T.Group(),
    timber = mat('#c98a3b', { roughness: 0.65 }),
    metal = mat('#8d9499', { metalness: 0.85, roughness: 0.35 }),
    dark = mat('#1d2226', { roughness: 0.5 }),
    shell = mat('#e3b23c', { roughness: 0.4, metalness: 0.15 }),
    glass = mat('#0d2a3a', { roughness: 0.05, metalness: 0.9 }),
    top = sight - 0.05;
  for (let k = 0; k < 3; k++) {
    const a = (k * Math.PI * 2) / 3 + 0.4,
      foot = [x + Math.cos(a) * 0.17, ground, z + Math.sin(a) * 0.17],
      hip = [x + Math.cos(a) * 0.022, top, z + Math.sin(a) * 0.022],
      knee = hip.map((v, i) => mix(v, foot[i], 0.86)),
      // Each leg is a pair of timber rails with a steel shoe.
      across = [-Math.sin(a) * 0.009, 0, Math.cos(a) * 0.009];
    for (const way of [-1, 1]) group.add(rod(0.0045, timber, hip.map((v, i) => v + across[i] * way), knee.map((v, i) => v + across[i] * way * 0.5)));
    group.add(rod(0.006, timber, hip.map((v, i) => mix(v, foot[i], 0.5)), knee), rod(0.0055, metal, knee, foot), box(0.026, 0.012, 0.012, dark, ...hip.map((v, i) => mix(v, foot[i], 0.5))));
  }
  group.add(tube(0.032, 0.012, metal, x, top, z), tube(0.012, 0.02, dark, x, top - 0.016, z));
  // Tribrach with three foot screws.
  for (let k = 0; k < 3; k++) group.add(tube(0.006, 0.014, dark, x + Math.cos(k * 2.094) * 0.022, top + 0.013, z + Math.sin(k * 2.094) * 0.022));
  group.add(tube(0.027, 0.006, shell, x, top + 0.023, z));
  const lay = (part) => ((part.rotation.x = Math.PI / 2), part),
    eyepiece = lay(tube(0.012, 0.03, dark, 0, 0, -0.085, 0.009));
  head.add(
    box(0.05, 0.04, 0.1, shell, 0, -0.004, 0),
    lay(tube(0.019, 0.17, shell, 0, 0, 0)),
    lay(tube(0.023, 0.03, dark, 0, 0, 0.09, 0.02)),
    lay(tube(0.019, 0.003, glass, 0, 0, 0.106)),
    eyepiece,
    tube(0.009, 0.012, dark, 0.034, 0, 0.01),
    tube(0.008, 0.004, mat('#bfe6d0', { roughness: 0.1 }), -0.012, 0.018, -0.02),
    box(0.012, 0.012, 0.05, dark, 0, 0.024, 0.01),
  );
  head.children[5].rotation.z = Math.PI / 2;
  head.position.set(x, sight, z);
  group.add(head);
  group.face = (tx, tz) => (head.rotation.y = Math.atan2(tx - x, tz - z));
  return group;
}
// Guide lines are hidden from the telescope view.
const guide = (...items) => items.forEach((item) => item.layers.set(1));
const flag = (group, x, y, z, color = '#d6402f') => group.add(tube(0.006, 0.26, mat('#f3f1ea'), x, y + 0.13, z), box(0.09, 0.055, 0.004, mat(color, { side: T.DoubleSide }), x + 0.05, y + 0.225, z));

/* ---------- Workshop overview: two staffs and one line of sight ---------- */
function setup(t) {
  const unit = 0.2,
    land = (x) => 1.5 * unit * smooth((x + 1.5) / 2),
    group = new T.Group();
  trees(group, field(group, land));
  const spots = [-2, 2],
    sight = 3 * unit,
    post = [0.6, 0.5],
    level = makeLevel(land(post[0]), sight, ...post),
    beam = rod(0.004, glow('#ff5a4a'), [0, 0, 0], [0, 1, 0]),
    marks = spots.map((x) => box(0.12, 0.012, 0.04, glow(gold), x, sight, 0.02)),
    first = rod(0.004, glow('#ff5a4a'), [post[0], sight, post[1]], [spots[0], sight, 0.02]);
  spots.forEach((x) => {
    const staff = makeStaff(unit);
    staff.position.set(x, land(x), 0);
    staff.rotation.y = Math.atan2(post[0] - x, post[1]);
    group.add(staff);
  });
  group.add(level, beam, first, ...marks);
  guide(beam, first, ...marks);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      turn = ease(seg(b, 0.3, 0.7));
    return { a, b, c, turn, target: [mix(spots[0], spots[1], turn), mix(0, 0.9, Math.sin(Math.PI * turn))] };
  };
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.5, 0.95, 4.6], at: [0, 0.45, 0], max: 9 },
    scope(f) {
      const s = state(f);
      return s.b + s.c > 0 ? { from: [post[0], sight, post[1]], at: [s.target[0], sight, s.target[1]] } : null;
    },
    update(f) {
      const s = state(f),
        settled = s.turn === 0 || s.turn === 1;
      level.face(...s.target);
      beam.visible = settled && s.b + s.c > 0;
      if (beam.visible) stretch(beam, [post[0], sight, post[1]], [s.target[0], sight, 0.02]);
      marks[0].visible = s.b > 0.1 || s.c > 0;
      marks[1].visible = s.b > 0.75 || s.c > 0;
      first.visible = s.c > 0;
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.3
        ? `<b style="color:${good}">3.0 − 1.5 = 1.5 m</b><span>${t('B stands on higher ground', 'B පිහිටා ඇත්තේ උස් බිමකය')}</span>`
        : `<span>A · <b style="font-size:1.25em">${s.b > 0.1 || s.c > 0 ? '3.0 m' : '—'}</b></span><span>B · <b style="font-size:1.25em">${s.b > 0.75 || s.c > 0 ? '1.5 m' : '—'}</b></span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [spots[0], land(spots[0]) + 4.4 * unit, 0], text: t('Staff A', 'A දණ්ඩ'), show: 1 },
        { at: [spots[1], land(spots[1]) + 4.4 * unit, 0], text: t('Staff B', 'B දණ්ඩ'), show: 1 },
        { at: [post[0], sight + 0.12, post[1]], text: t('Level', 'මට්ටම් උපකරණය'), show: s.b * 3 * (1 - s.c * 3), tone: gold },
        { at: [-0.8, sight + 0.05, 0.2], text: t('Horizontal line of sight', 'තිරස් දෘෂ්ටි රේඛාව'), show: seg(s.b, 0.05, 0.25) * (1 - s.c * 3), tone: '#ff9d92' },
        { at: [spots[0] + 0.32, sight, 0.02], text: '3.0 m', show: s.b > 0.1 || s.c > 0 ? 1 : 0, tone: gold },
        { at: [spots[1] + 0.32, sight, 0.02], text: '1.5 m', show: s.b > 0.75 || s.c > 0 ? 1 : 0, tone: gold },
      ];
    },
  };
}

/* ---------- 5 · Gradient of a slope ---------- */
function gradient(t) {
  const unit = 0.2,
    land = (x) => (0.6 + 0.3 * Math.max(-2.6, Math.min(2.6, x))) * unit,
    group = new T.Group();
  trees(group, field(group, land));
  const spots = [-2, 2],
    sight = 2.1 * unit,
    post = [0, 0.55],
    level = makeLevel(land(0), sight, ...post),
    beams = spots.map((x) => rod(0.004, glow('#ff5a4a'), [post[0], sight, post[1]], [x, sight, 0.02])),
    marks = spots.map((x) => box(0.12, 0.012, 0.04, glow(gold), x, sight, 0.02)),
    topY = land(2),
    rise = rod(0.008, glow(gold), [-2, land(-2), 0.3], [-2, topY, 0.3]),
    run = rod(0.006, glow('#ffffff'), [-2, topY, 0.3], [2, topY, 0.3]);
  spots.forEach((x) => {
    const staff = makeStaff(unit);
    staff.position.set(x, land(x), 0);
    staff.rotation.y = Math.atan2(post[0] - x, post[1]);
    group.add(staff);
  });
  group.add(level, ...beams, ...marks, rise, run);
  guide(...beams, ...marks, rise, run);
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.4, 0.9, 4.6], at: [0, 0.4, 0], max: 9 },
    scope(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2);
      return a > 0.1 || b + c > 0 ? { from: [post[0], sight, post[1]], at: [(a > 0.5 || b > 0 || c > 0) && b + c === 0 ? spots[1] : spots[0], sight, 0] } : null;
    },
    update(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2),
        second = a > 0.5 || b > 0 || c > 0;
      level.face(second && b + c === 0 ? spots[1] : spots[0], 0);
      beams[0].visible = marks[0].visible = a > 0.1 || second;
      beams[1].visible = marks[1].visible = a > 0.6 || b > 0 || c > 0;
      rise.visible = b > 0.15 || c > 0;
      run.visible = b > 0.5 || c > 0;
    },
    hud(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2);
      return c > 0.3
        ? `<b style="color:${good}">6 %</b><span>1.2 ÷ 20 × 100</span>`
        : b > 0.15
          ? `<b>2.1 − 0.9 = 1.2 m</b><span>${b > 0.5 || c > 0 ? t('rise, over 20 m measured horizontally', 'නැග්ම, තිරස්ව මැනූ 20 m ක් තුළ') : t('the rise between the two points', 'ලක්ෂ්‍ය දෙක අතර නැග්ම')}</span>`
          : `<span>${t('Lower staff', 'පහළ දණ්ඩ')} · <b style="font-size:1.25em">${a > 0.1 || b > 0 ? '2.1 m' : '—'}</b></span><span>${t('Upper staff', 'ඉහළ දණ්ඩ')} · <b style="font-size:1.25em">${a > 0.6 || b > 0 ? '0.9 m' : '—'}</b></span>`;
    },
    labels(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2);
      return [
        { at: [spots[0] + 0.32, sight, 0.02], text: '2.1 m', show: a > 0.1 || b + c > 0 ? 1 : 0, tone: gold },
        { at: [spots[1] + 0.32, sight, 0.02], text: '0.9 m', show: a > 0.6 || b + c > 0 ? 1 : 0, tone: gold },
        { at: [-2.3, (land(-2) + topY) / 2, 0.3], text: t('rise 1.2 m', 'නැග්ම 1.2 m'), show: b > 0.15 || c > 0 ? 1 : 0, tone: gold },
        { at: [0, topY + 0.06, 0.3], text: t('horizontal 20 m', 'තිරස් දුර 20 m'), show: b > 0.5 || c > 0 ? 1 : 0 },
      ];
    },
  };
}

/* ---------- 6 · Area of a plot by chain survey ---------- */
function chain(t) {
  const group = new T.Group();
  trees(group, field(group, null, (x, z) => z < 0.66 && z > -0.96 && Math.abs(x) < 1.86 && z - 0.6 > -1.5 * (x + 1.8) / 1.35 - 0.02 && z - 0.6 > -1.5 * (1.8 - x) / 2.25 - 0.02));
  // 24 m baseline and a 10 m offset, at 0.15 scene units to the metre.
  const A = [-1.8, 0.6],
    B = [1.8, 0.6],
    C = [-0.45, -0.9],
    foot = [-0.45, 0.6],
    flat = (points, y, material) => {
      const shape = new T.BufferGeometry();
      shape.setAttribute('position', new T.Float32BufferAttribute(points.flatMap(([x, z]) => [x, y, z]), 3));
      shape.setIndex(points.length === 3 ? [0, 1, 2] : [0, 1, 2, 0, 2, 3]);
      shape.computeVertexNormals();
      const m = mesh(shape, material, 0, 0, 0, false);
      m.receiveShadow = true;
      return m;
    },
    soil = flat([A, B, C], 0.006, mat('#8a5c38', { roughness: 1, side: T.DoubleSide })),
    tint = flat([A, B, C], 0.012, new T.MeshBasicMaterial({ color: '#00d6a4', transparent: true, opacity: 0.45, side: T.DoubleSide, depthWrite: false })),
    ghost = flat([A, B, [1.8, -0.9], [-1.8, -0.9]], 0.009, new T.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0.22, side: T.DoubleSide, depthWrite: false })),
    rope = mat('#f3f1ea', { roughness: 0.8 }),
    link = rod(0.012, mat('#c9ced2', { metalness: 0.9, roughness: 0.3 }), [A[0], 0.03, A[1]], [B[0], 0.03, B[1]]),
    tape = rod(0.009, glow(gold), [foot[0], 0.03, foot[1]], [C[0], 0.03, C[1]]),
    corner = new T.Group(),
    edges = [
      [A, [-1.8, -0.9]],
      [[-1.8, -0.9], [1.8, -0.9]],
      [[1.8, -0.9], B],
    ].map(([p, q]) => rod(0.005, glow('#ffffff'), [p[0], 0.02, p[1]], [q[0], 0.02, q[1]]));
  corner.add(rod(0.004, glow(gold), [foot[0] + 0.1, 0.03, foot[1]], [foot[0] + 0.1, 0.03, foot[1] - 0.1]), rod(0.004, glow(gold), [foot[0] + 0.1, 0.03, foot[1] - 0.1], [foot[0], 0.03, foot[1] - 0.1]));
  group.add(soil, tint, ghost, link, tape, corner, ...edges, rod(0.004, rope, [A[0], 0.02, A[1]], [C[0], 0.02, C[1]]), rod(0.004, rope, [B[0], 0.02, B[1]], [C[0], 0.02, C[1]]));
  for (const [x, z] of [A, B, C]) flag(group, x, 0, z);
  for (let k = 0; k <= 24; k += 2) group.add(box(0.006, 0.02, 0.05, mat('#d6402f'), A[0] + k * 0.15, 0.035, A[1]));
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.6, 2.6, 3.6], at: [0, 0, -0.1], max: 9 },
    update(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2),
        out = b > 0 || c > 0 ? 1 : ease(seg(a, 0.1, 0.9)),
        reach = c > 0 ? 1 : ease(seg(b, 0.2, 0.8));
      stretch(link, [A[0], 0.03, A[1]], [mix(A[0], B[0], Math.max(0.001, out)), 0.03, A[1]]);
      tape.visible = corner.visible = b > 0.1 || c > 0;
      stretch(tape, [foot[0], 0.03, foot[1]], [foot[0], 0.03, mix(foot[1], C[1], Math.max(0.001, reach))]);
      ghost.visible = c > 0;
      edges.forEach((edge) => (edge.visible = c > 0));
      tint.visible = c > 0.4;
    },
    hud(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2);
      return c > 0.4
        ? `<b style="color:${good}">120 m²</b><span>24 × 10 ÷ 2</span>`
        : c > 0
          ? `<b>24 × 10 = 240 m²</b><span>${t('the whole rectangle', 'සම්පූර්ණ සෘජුකෝණාස්‍රය')}</span>`
          : `<span>${t('Baseline', 'පාදක රේඛාව')} · <b style="font-size:1.25em">${b > 0 || a > 0.9 ? '24 m' : (24 * ease(seg(a, 0.1, 0.9))).toFixed(0) + ' m'}</b></span><span>${t('Offset', 'ලම්බ දුර')} · <b style="font-size:1.25em">${b > 0.8 ? '10 m' : '—'}</b></span>`;
    },
    labels(f) {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2);
      return [
        { at: [0.5, 0.12, 0.6], text: t('Chain 24 m', 'දම්වැල 24 m'), show: a > 0.9 || b + c > 0 ? 1 : 0 },
        { at: [foot[0] - 0.02, 0.12, -0.15], text: t('Offset 10 m', 'ලම්බ දුර 10 m'), show: b > 0.8 || c > 0 ? 1 : 0, tone: gold },
        { at: [foot[0] + 0.28, 0.1, foot[1] - 0.1], text: '90°', show: seg(b, 0.1, 0.3) * (1 - c * 3), tone: gold },
      ];
    },
  };
}

/* ---------- 7 · Reduced levels from a benchmark ---------- */
function levels(t) {
  const unit = 0.2,
    knots = [
      [-4, 0],
      [-2, 0],
      [-0.7, -0.8],
      [0.7, 0],
      [2, 0.7],
      [4, 0.8],
    ],
    land = (x) => {
      const k = Math.max(0, Math.min(knots.length - 2, knots.findIndex(([edge]) => edge > x) - 1)),
        [x0, h0] = knots[k],
        [x1, h1] = knots[k + 1];
      return mix(h0, h1, smooth((x - x0) / (x1 - x0))) * unit;
    },
    group = new T.Group();
  trees(group, field(group, land));
  const stops = [-2, -0.7, 2],
    sight = 1.5 * unit,
    post = [0.7, 0.6],
    level = makeLevel(land(post[0]), sight, ...post),
    staff = makeStaff(unit),
    beam = rod(0.004, glow('#ff5a4a'), [0, 0, 0], [0, 1, 0]),
    mark = box(0.12, 0.012, 0.04, glow(gold), 0, sight, 0.02);
  group.add(level, staff, beam, mark, box(0.16, 0.08, 0.16, mat('#b9b5ab', { roughness: 0.95 }), stops[0], 0.02, -0.14), tube(0.025, 0.006, mat('#d7a437', { metalness: 0.7, roughness: 0.3 }), stops[0], 0.063, -0.14));
  guide(beam, mark);
  const pegs = [1, 2].map((k) => {
    const peg = new T.Group();
    flag(peg, stops[k], land(stops[k]), -0.14, '#00b894');
    group.add(peg);
    return peg;
  });
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      x = c > 0 ? mix(stops[1], stops[2], ease(seg(c, 0, 0.5))) : b > 0 ? mix(stops[0], stops[1], ease(seg(b, 0, 0.5))) : stops[0];
    return { a, b, c, x, read: c > 0 ? c > 0.55 : b > 0 ? b > 0.55 : a > 0.25, stop: c > 0 ? 2 : b > 0 ? 1 : 0 };
  };
  const readings = ['1.5', '2.3', '0.8'];
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.5, 0.95, 4.8], at: [0, 0.3, 0], max: 9 },
    scope: (f) => ({ from: [post[0], sight, post[1]], at: [state(f).x, sight, 0] }),
    update(f) {
      const s = state(f);
      staff.position.set(s.x, land(s.x), 0);
      staff.rotation.y = Math.atan2(post[0] - s.x, post[1]);
      level.face(s.x, 0);
      beam.visible = mark.visible = s.read;
      if (s.read) stretch(beam, [post[0], sight, post[1]], [s.x, sight, 0.02]);
      mark.position.x = s.x;
      pegs[0].visible = s.b > 0.55 || s.c > 0;
      pegs[1].visible = s.c > 0.55;
    },
    hud(f) {
      const s = state(f);
      if (!s.read) return `<b>${s.stop ? '101.5 m' : '100.0 m'}</b><span>${s.stop ? t('line of sight · the staff moves to a new point', 'දෘෂ්ටි රේඛාව · දණ්ඩ නව ලක්ෂ්‍යයකට යයි') : t('known level of the benchmark', 'පිරික්සුම් ලකුණේ දන්නා මට්ටම')}</span>`;
      return [
        `<b style="color:${good}">100.0 + 1.5 = 101.5 m</b><span>${t('height of the line of sight', 'දෘෂ්ටි රේඛාවේ උස')}</span>`,
        `<b style="color:${good}">101.5 − 2.3 = 99.2 m</b><span>${t('point P is lower than the benchmark', 'P ලක්ෂ්‍යය පිරික්සුම් ලකුණට වඩා පහළය')}</span>`,
        `<b style="color:${good}">101.5 − 0.8 = 100.7 m</b><span>${t('smaller reading, higher ground', 'කුඩා පාඨාංකය, උස් බිම')}</span>`,
      ][s.stop];
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [stops[0], 0.04, 0.6], text: 'BM 100.0 m', show: 1 },
        { at: [s.x + 0.32, sight, 0.02], text: readings[s.stop] + ' m', show: s.read ? 1 : 0, tone: gold },
        { at: [stops[1], land(stops[1]) + 0.04, 0.6], text: 'P 99.2 m', show: s.b > 0.55 || s.c > 0 ? 1 : 0, tone: good },
        { at: [stops[2], land(stops[2]) + 0.04, 0.6], text: 'Q 100.7 m', show: s.c > 0.55 ? 1 : 0, tone: good },
        { at: [post[0], sight + 0.12, post[1]], text: t('Line of sight 101.5 m', 'දෘෂ්ටි රේඛාව 101.5 m'), show: s.stop || s.read ? 1 : 0, tone: '#ff9d92' },
      ];
    },
  };
}

export const surveyWorld = (job, t) => ({ 5: gradient, 6: chain, 7: levels })[job]?.(t) || setup(t);
