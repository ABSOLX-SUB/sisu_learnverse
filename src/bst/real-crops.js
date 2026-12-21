// Workshop 8 · Crops and products, as realistic 3D scenes.
// Each scene works through the same figures as that station's practice question.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, room, bench, vessel, sign, field, trees } from './real-kit.js';
import { makeBoard, rows } from './real-food.js';

const good = '#7dffd0',
  gold = '#ffd166',
  unripe = '#6fa53c',
  ripe = '#f2a23a';
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
const rnd = (k, s) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const flatRing = (r, material, x, y, z, thick = 0.005) => {
  const m = mesh(new T.TorusGeometry(r, thick, 8, 40), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};
// A fruit with a short stalk. tint(u) moves it from unripe green to ripe orange.
function makeFruit(size = 0.05) {
  const skin = mat(unripe, { roughness: 0.45 }),
    fruit = new T.Group(),
    body = ball(size, skin, 0, 0, 0),
    from = new T.Color(unripe),
    to = new T.Color(ripe);
  body.scale.set(1, 1.2, 1);
  fruit.add(body, tube(0.004, size * 0.5, mat('#5a4230', { roughness: 1 }), 0, size * 1.3, 0));
  fruit.tint = (u) => skin.color.copy(from).lerp(to, u);
  return fruit;
}
// The packing shed: bench, window and stacked crates along the back wall.
function shed(group) {
  room(group, { wall: '#e9ece4', band: '#5f8f4f' });
  const top = bench(group, 2.2, 0.9),
    timber = mat('#c79a5e', { roughness: 0.8 }),
    frame = mat('#f2f2ee', { roughness: 0.6 });
  for (let k = 0; k < 7; k++) {
    const x = -0.3 + (k % 4) * 0.56 + (k > 3 ? 0.28 : 0),
      y = k > 3 ? 0.5 : 0.17;
    group.add(box(0.5, 0.3, 0.34, timber, x, y, -2.36));
    for (let j = 0; j < 5; j++) group.add(ball(0.05, mat(j % 2 ? ripe : '#e8c13f', { roughness: 0.5 }), x - 0.18 + j * 0.09, y + 0.16, -2.32));
  }
  group.add(mesh(new T.PlaneGeometry(1, 0.8), glow('#d9f0ff'), -1.75, 1.9, -2.585, false), box(1.1, 0.05, 0.06, frame, -1.75, 2.32, -2.57), box(1.1, 0.05, 0.08, frame, -1.75, 1.48, -2.56), box(0.05, 0.85, 0.06, frame, -2.28, 1.9, -2.57), box(0.05, 0.85, 0.06, frame, -1.22, 1.9, -2.57));
  return top;
}
// The four-stage colour chart, with the stage that counts as mature boxed.
const stages = ['#5f9a37', '#a9b83c', '#e8b53a', '#f08a2e'];
function colourChart(t, w = 0.5) {
  return sign(w, w * 0.5, (pen, width, height) => {
    pen.fillStyle = '#fbf8ee';
    pen.fillRect(0, 0, width, height);
    pen.fillStyle = '#27313a';
    pen.font = `800 ${height * 0.13}px system-ui, sans-serif`;
    pen.textAlign = 'center';
    pen.fillText(t('Colour index', 'වර්ණ දර්ශකය'), width / 2, height * 0.18);
    stages.forEach((tone, k) => {
      const x = width * (0.06 + k * 0.23);
      pen.fillStyle = tone;
      pen.fillRect(x, height * 0.28, width * 0.19, height * 0.4);
      pen.fillStyle = '#27313a';
      pen.fillText(String(k + 1), x + width * 0.095, height * 0.86);
    });
    pen.strokeStyle = '#c8321f';
    pen.lineWidth = height * 0.035;
    pen.strokeRect(width * 0.5, height * 0.24, width * 0.46, height * 0.48);
  });
}

/* ---------- Workshop overview: fruit develops, then is sorted by an index ---------- */
function orchard(t) {
  const group = new T.Group(),
    ground = field(group),
    tx = -0.5,
    tz = -0.4,
    base = ground(tx, tz),
    bark = mat('#5a4230', { roughness: 1 }),
    leafy = [mat('#3f7a2e', { roughness: 1 }), mat('#4f8f38', { roughness: 1 }), mat('#356b28', { roughness: 1 })],
    spots = Array.from({ length: 8 }, (_, k) => {
      const turn = k * 0.785 + 0.3,
        reach = 0.42 + rnd(k, 1) * 0.2;
      return [tx + Math.cos(turn) * reach, base + 1.02 + rnd(k, 2) * 0.22, tz + Math.sin(turn) * reach * 0.8 + 0.25];
    }),
    // Five fruits reach the index colour; three stay behind.
    target = [1, 0.95, 0.3, 1, 0.9, 0.25, 1, 0.35],
    fruits = spots.map(() => makeFruit(0.06)),
    crate = [0.75, ground(0.75, 0.5), 0.5],
    chart = colourChart(t, 0.56),
    marks = spots.slice(0, 3).map(([x, y, z]) => mesh(new T.TorusGeometry(0.1, 0.006, 8, 40), glow(gold), x, y, z, false));
  trees(group, ground);
  group.add(tube(0.08, 1.1, bark, tx, base + 0.55, tz, 0.055), ...fruits, ...marks, chart);
  for (let k = 0; k < 26; k++) {
    const turn = k * 2.4,
      out = 0.5 * Math.sqrt(rnd(k, 5)),
      crown = ball(0.2 + rnd(k, 3) * 0.1, leafy[k % 3], tx + Math.cos(turn) * out, base + 1.4 + rnd(k, 4) * 0.5 - out * 0.3, tz + Math.sin(turn) * out);
    crown.scale.y = 0.85;
    group.add(crown);
  }
  for (let k = 0; k < 4; k++) group.add(tube(0.02, 0.5, bark, tx + Math.cos(k * 1.6) * 0.2, base + 1.15, tz + Math.sin(k * 1.6) * 0.2));
  chart.position.set(0.75, crate[1] + 1.0, -0.2);
  group.add(box(0.03, 0.9, 0.03, bark, 0.75, crate[1] + 0.45, -0.22), box(0.5, 0.03, 0.36, mat('#c79a5e', { roughness: 0.8 }), crate[0], crate[1] + 0.015, crate[2]));
  for (const [dx, dz, w, d] of [[-0.25, 0, 0.02, 0.36], [0.25, 0, 0.02, 0.36], [0, -0.18, 0.5, 0.02], [0, 0.18, 0.5, 0.02]]) group.add(box(w, 0.2, d, mat('#c79a5e', { roughness: 0.8 }), crate[0] + dx, crate[1] + 0.1, crate[2] + dz));
  const picked = target.map((value) => value > 0.8);
  let slot = 0;
  const homes = picked.map((yes) => (yes ? [crate[0] - 0.16 + (slot % 3) * 0.16, crate[1] + 0.1 + Math.floor(slot / 3) * 0.02, crate[2] - 0.06 + Math.floor(slot++ / 3) * 0.13] : null));
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.7, 1.7, 4.3], at: [0.1, 0.85, 0] },
    update(f, time) {
      const { b, c } = phases(f),
        grown = c > 0 ? 1 : ease(b);
      fruits.forEach((fruit, k) => {
        const [x, y, z] = spots[k],
          go = homes[k] ? ease(seg(c, 0.2 + k * 0.05, 0.6 + k * 0.05)) : 0,
          sway = Math.sin(time * 1.4 + k) * 0.01 * (1 - go);
        fruit.scale.setScalar(mix(0.5, 1, grown));
        fruit.tint(target[k] * grown);
        fruit.position.set(mix(x + sway, homes[k]?.[0] ?? x, go), mix(y, homes[k]?.[1] ?? y, go) + Math.sin(Math.PI * go) * 0.25, mix(z, homes[k]?.[2] ?? z, go));
      });
      marks.forEach((mark) => (mark.visible = b === 0 && c === 0));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.5
        ? say(t('Sorted by the index', 'දර්ශකය අනුව වෙන් කළා'), t('Use a defined maturity index to sort the harvest consistently', 'අස්වැන්න වෙන් කිරීමට නිශ්චිත පරිණත දර්ශකයක් යොදන්න'), good)
        : c > 0
          ? say(t('Compare with the chart', 'සටහන සමඟ සසඳන්න'), t('Only fruit that matches the index colour is harvested', 'දර්ශක වර්ණයට ගැළපෙන ගෙඩි පමණක් නෙළයි'))
          : b > 0
            ? say(t('Growing and ripening', 'වැඩෙමින් හා ඉදෙමින්'), t('Observe changes in size and compare colours', 'ප්‍රමාණය හා වර්ණ සසඳන්න'))
            : say(t('On the tree', 'ගසේ'), t('Locate the developing fruit', 'වර්ධනය වන ගෙඩි බලන්න'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        { at: [spots[0][0], spots[0][1] + 0.16, spots[0][2]], text: t('Developing fruit', 'වර්ධනය වන ගෙඩි'), show: 1 - Math.min(1, b * 4 + c), tone: gold },
        { at: [0.75, crate[1] + 1.25, -0.2], text: t('Maturity index', 'පරිණත දර්ශකය'), show: Math.min(1, seg(b, 0.6, 0.9) + c), tone: gold },
        { at: [crate[0], crate[1] + 0.36, crate[2]], text: t('Harvest', 'අස්වැන්න'), show: seg(c, 0.6, 0.9), tone: good },
      ];
    },
  };
}

/* ---------- 31 · Harvest maturity by a colour index ---------- */
function colourIndex(t) {
  const group = new T.Group(),
    top = shed(group),
    record = makeBoard(group, top, 0.74, -0.2),
    chart = colourChart(t, 0.44),
    green = [3, 8, 12, 17],
    spot = (k) => [-0.72 + (k % 5) * 0.14, top + 0.075, -0.14 + Math.floor(k / 5) * 0.13],
    fruits = Array.from({ length: 20 }, (_, k) => {
      const fruit = makeFruit(0.045);
      fruit.tint(green.includes(k) ? 0.12 + rnd(k, 1) * 0.15 : 0.82 + rnd(k, 2) * 0.18);
      fruit.position.set(...spot(k));
      fruit.rotation.z = (rnd(k, 3) - 0.5) * 0.5;
      group.add(fruit);
      return fruit;
    }),
    matches = fruits.map((_, k) => k).filter((k) => !green.includes(k)),
    ticks = matches.map((k) => {
      const [x, , z] = spot(k);
      return flatRing(0.056, glow(good), x, top + 0.026, z);
    });
  chart.position.set(-0.44, top + 0.36, -0.34);
  chart.rotation.x = -0.15;
  group.add(chart, ...ticks, box(0.78, 0.016, 0.6, mat('#f1f3f4', { roughness: 0.5 }), -0.44, top + 0.008, 0.05), box(0.47, 0.25, 0.015, mat('#1f262b'), -0.44, top + 0.357, -0.352), box(0.02, 0.26, 0.02, mat('#59656b'), -0.44, top + 0.13, -0.37));
  group.children[group.children.length - 2].rotation.x = -0.15;
  const count = (f) => {
    const { b, c } = phases(f);
    return c > 0 ? 16 : Math.round(16 * seg(b, 0.05, 0.95));
  };
  return {
    group,
    view: { from: [0.2, 1.6, 1.85], at: [0.08, 0.95, 0] },
    update(f, time) {
      const { c } = phases(f),
        n = count(f);
      ticks.forEach((tick, k) => {
        tick.visible = k < n;
        tick.scale.setScalar(k === n - 1 && c === 0 ? 1 + 0.1 * Math.sin(time * 8) : 1);
      });
      record(`i${n}${c > 0.3}`, (pen, w, h) =>
        rows(pen, w, h, t('Maturity count', 'පරිණත ගණන'), [
          [t('Match the index', 'දර්ශකයට ගැළපේ'), n ? String(n) : '—', good],
          [t('Total fruits', 'මුළු ගෙඩි'), '20'],
          [t('Proportion', 'ප්‍රතිශතය'), c > 0.3 ? '80 %' : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.3
        ? say('16 ÷ 20 × 100 = 80 %', t('The share of the sample that meets the colour index', 'වර්ණ දර්ශකයට ගැළපෙන නියැදියේ පංගුව'), good)
        : b > 0 || c > 0
          ? say(`${count(f)} ${t('of 20', '/ 20')}`, t('Count the fruits that match the index colour', 'දර්ශක වර්ණයට ගැළපෙන ගෙඩි ගණන් කරන්න'))
          : say(t('Colour index', 'වර්ණ දර්ශකය'), t('Stage 3 or 4 on the chart counts as mature', 'සටහනේ 3 හෝ 4 අවධිය පරිණත ලෙස සැලකේ'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [-0.3, top + 0.56, -0.34], text: t('Mature: stage 3 or 4', 'පරිණත: 3 හෝ 4 අවධිය'), show: Math.min(1, seg(a, 0.3, 0.6) + b + c), tone: gold },
        { at: [spot(3)[0], top + 0.17, spot(3)[2]], text: t('too green', 'තවම කොළ පාටයි'), show: seg(a, 0.6, 0.9) * (1 - Math.min(1, b * 4 + c)) },
      ];
    },
  };
}

/* ---------- 32 · Soluble solids with a refractometer ---------- */
function brix(t) {
  const group = new T.Group(),
    top = shed(group),
    values = [10, 12, 14],
    xs = [-0.78, -0.52, -0.26],
    board = makeBoard(group, top, 0.66, -0.2, 0.62, 0.36, 0.44),
    flesh = mat('#f7c35a', { roughness: 0.5 }),
    tool = new T.Group(),
    steel = mat('#3a4248', { metalness: 0.6, roughness: 0.4 }),
    prism = [0.02, top + 0.115, 0.12],
    drop = ball(0.008, mat('#f7d36a', { roughness: 0.2 }), 0, 0, 0),
    pick = flatRing(0.09, glow(gold), xs[0], top + 0.004, 0.05);
  xs.forEach((x, k) => {
    const half = mesh(new T.SphereGeometry(0.065, 24, 16, 0, 6.3, 0, 1.571), mat(ripe, { roughness: 0.45 }), x, top, 0.05),
      face = mesh(new T.CircleGeometry(0.062, 24), flesh, x, top + 0.066, 0.05);
    half.rotation.x = Math.PI;
    half.position.y = top + 0.065;
    face.rotation.x = -Math.PI / 2;
    group.add(half, face, ball(0.012, mat('#8a5a2a', { roughness: 0.8 }), x, top + 0.066, 0.05));
    void k;
  });
  // Hand refractometer on a rest: prism plate at the front, eyepiece at the back.
  const body = tube(0.016, 0.2, steel, 0, 0, 0),
    eye = tube(0.02, 0.04, mat('#1f262b', { roughness: 0.6 }), 0.115, 0, 0),
    plate = box(0.05, 0.006, 0.03, mat('#bfe0ee', { roughness: 0.1, transparent: true, opacity: 0.8 }), -0.09, 0.02, 0);
  body.rotation.z = eye.rotation.z = Math.PI / 2;
  tool.add(body, eye, plate, box(0.06, 0.02, 0.034, steel, -0.09, 0.008, 0));
  tool.position.set(0.11, top + 0.09, 0.12);
  group.add(tool, drop, pick, box(0.06, 0.075, 0.05, mat('#8a6a48', { roughness: 0.7 }), 0.11, top + 0.0375, 0.12), box(1.0, 0.016, 0.3, mat('#f1f3f4', { roughness: 0.5 }), -0.52, top + 0.008, 0.05));
  // Which reading is being taken, and how far through it.
  const state = (f) => {
    const { a, b, c } = phases(f),
      k = c > 0 ? 3 : b >= 0.5 ? 2 : b > 0 ? 1 : 0,
      u = k === 0 ? a : k === 1 ? b * 2 : k === 2 ? (b - 0.5) * 2 : 1,
      done = k === 3 ? 3 : k + (u > 0.6 ? 1 : 0);
    return { c, k, u, done };
  };
  return {
    group,
    view: { from: [0.2, 1.5, 1.9], at: [0.05, 0.98, 0] },
    update(f) {
      const s = state(f),
        fly = ease(seg(s.u, 0.1, 0.5)),
        from = [xs[Math.min(2, s.k)], top + 0.08, 0.05];
      drop.visible = s.k < 3 && s.u > 0.05 && s.u < 0.6;
      drop.position.set(mix(from[0], prism[0], fly), mix(from[1], prism[1], fly) + Math.sin(Math.PI * fly) * 0.15, mix(from[2], prism[2], fly));
      pick.visible = s.k < 3;
      pick.position.x = xs[Math.min(2, s.k)];
      const shown = s.done ? values[s.done - 1] : 0;
      board(`b${s.done}${s.c > 0.3}`, (pen, w, h) => {
        // Left: the view through the eyepiece. The boundary sits on the reading.
        const cx = w * 0.27,
          cy = h * 0.52,
          r = h * 0.4,
          line = cy + r - (shown / 20) * 2 * r;
        pen.save();
        pen.beginPath();
        pen.arc(cx, cy, r, 0, 6.3);
        pen.clip();
        pen.fillStyle = '#f4f7fa';
        pen.fillRect(cx - r, cy - r, 2 * r, 2 * r);
        if (s.done) {
          pen.fillStyle = '#2f6fd0';
          pen.fillRect(cx - r, cy - r, 2 * r, line - (cy - r));
        }
        pen.fillStyle = '#10161a';
        pen.font = `700 ${h * 0.055}px system-ui, sans-serif`;
        pen.textAlign = 'left';
        for (let v = 0; v <= 20; v += 2) {
          const y = cy + r - (v / 20) * 2 * r;
          pen.fillRect(cx - r * 0.12, y - 1.5, r * 0.3, 3);
          if (v % 4 === 0 && v > 0 && v < 20) pen.fillText(String(v), cx + r * 0.24, y + h * 0.02);
        }
        pen.restore();
        pen.strokeStyle = '#9fc3cf';
        pen.lineWidth = 4;
        pen.beginPath();
        pen.arc(cx, cy, r, 0, 6.3);
        pen.stroke();
        pen.fillStyle = '#9fc3cf';
        pen.font = `700 ${h * 0.06}px system-ui, sans-serif`;
        pen.textAlign = 'center';
        pen.fillText('°Brix', cx, h * 0.08);
        // Right: the readings and their mean.
        const x0 = w * 0.56;
        values.forEach((value, k) => {
          const y = h * (0.2 + k * 0.17);
          pen.textAlign = 'left';
          pen.fillStyle = '#9fc3cf';
          pen.font = `700 ${h * 0.07}px system-ui, sans-serif`;
          pen.fillText(`${t('Fruit', 'ගෙඩිය')} ${k + 1}`, x0, y);
          pen.textAlign = 'right';
          pen.fillStyle = '#ffffff';
          pen.font = `800 ${h * 0.09}px system-ui, sans-serif`;
          pen.fillText(k < s.done ? String(value) : '—', w - 22, y);
        });
        pen.fillStyle = '#9fc3cf';
        pen.fillRect(x0, h * 0.62, w - 22 - x0, 2);
        pen.textAlign = 'left';
        pen.fillStyle = gold;
        pen.font = `700 ${h * 0.07}px system-ui, sans-serif`;
        pen.fillText(t('Mean', 'මධ්‍යන්‍යය'), x0, h * 0.78);
        pen.textAlign = 'right';
        pen.fillStyle = good;
        pen.font = `800 ${h * 0.1}px system-ui, sans-serif`;
        pen.fillText(s.c > 0.3 ? '12' : '—', w - 22, h * 0.79);
      });
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.3
        ? say('(10 + 12 + 14) ÷ 3 = 12 °Brix', t('A mean summarises several readings in the same units', 'මධ්‍යන්‍යය එකම ඒකකයේ පාඨාංක කිහිපයක් සාරාංශ කරයි'), good)
        : s.k === 3
          ? say(t('Three readings', 'පාඨාංක තුනක්'), t('Add them and divide by how many there are', 'ඒවා එකතු කර ගණනින් බෙදන්න'))
          : say(s.u > 0.6 ? `${values[s.k]} °Brix` : `${t('Fruit', 'ගෙඩිය')} ${s.k + 1}`, t('Put a drop of juice on the prism and read where the boundary crosses the scale', 'ප්‍රිස්මය මත යුෂ බිංදුවක් තබා මායිම පරිමාණය හරහා යන තැන කියවන්න'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [0.11, top + 0.22, 0.12], text: t('Refractometer', 'වර්තනමානය'), show: s.c > 0 ? 0 : 1, tone: gold },
        ...values.map((value, k) => ({ at: [xs[k], top + 0.2, 0.05], text: `${value}`, show: k < s.done ? 1 : 0 })),
      ];
    },
  };
}

/* ---------- 38 · Papaya latex and aloe gel ---------- */
function sap(t) {
  const group = new T.Group(),
    top = shed(group),
    record = makeBoard(group, top, 0.84, -0.22, 0.46, 0.3, 0.42),
    post = mat('#59656b', { roughness: 0.5 }),
    px = -0.62,
    papaya = ball(0.1, mat('#5f9a37', { roughness: 0.5 }), px, top + 0.36, 0),
    cuts = [-1, 0, 1].map((k) => box(0.004, 0.16, 0.004, mat('#f7f7f0', { roughness: 0.5 }), px + k * 0.045, top + 0.36, 0.085 - Math.abs(k) * 0.012)),
    drips = Array.from({ length: 5 }, () => ball(0.007, mat('#fbfbf5', { roughness: 0.3 }), px, 0, 0.06)),
    dish = vessel(0.09, 0.04, '#fbfbf5', 0.05, 1),
    blade = box(0.012, 0.09, 0.002, mat('#d5dade', { metalness: 0.8, roughness: 0.3 }), 0, 0, 0),
    ax = 0.12,
    leaf = box(0.52, 0.022, 0.09, mat('#4f9a5a', { roughness: 0.6 }), ax, top + 0.03, 0.06),
    skin = box(0.4, 0.008, 0.086, mat('#5fae68', { roughness: 0.6 }), ax, top + 0.046, 0.06),
    gel = mesh(new T.BoxGeometry(0.34, 0.02, 0.06), mat('#dff3e6', { roughness: 0.05, transparent: true, opacity: 0.6, depthWrite: false }), ax, top + 0.05, 0.06, false),
    bowl = vessel(0.09, 0.07, '#e6f5ea', 0.05, 0.5),
    spines = Array.from({ length: 12 }, (_, k) => {
      const spine = mesh(new T.ConeGeometry(0.006, 0.016, 5), mat('#7fbf86', { roughness: 0.6 }), ax - 0.24 + (k >> 1) * 0.085, top + 0.03, 0.06 + (k % 2 ? 0.05 : -0.05), false);
      spine.rotation.x = k % 2 ? Math.PI / 2 : -Math.PI / 2;
      return spine;
    });
  papaya.scale.set(1, 1.45, 1);
  dish.position.set(px, top, 0.06);
  dish.liquid.material.roughness = 0.4;
  bowl.position.set(0.5, top, 0.14);
  bowl.children.forEach((part) => (part.material.depthWrite = false));
  gel.renderOrder = 3;
  // The fruit hangs from a stand; the aloe leaf lies on a cutting board.
  group.add(papaya, ...cuts, ...drips, dish, blade, leaf, skin, gel, bowl, ...spines, box(0.2, 0.02, 0.16, post, px - 0.16, top + 0.01, -0.06), tube(0.01, 0.62, post, px - 0.16, top + 0.31, -0.06), box(0.2, 0.014, 0.014, post, px - 0.07, top + 0.61, -0.03), tube(0.006, 0.12, mat('#5a7a34', { roughness: 0.8 }), px, top + 0.55, 0), box(0.62, 0.016, 0.24, mat('#d9b98a', { roughness: 0.7 }), ax, top + 0.008, 0.06));
  return {
    group,
    view: { from: [0.3, 1.5, 1.95], at: [0.1, 0.98, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        on = b > 0 || c > 0,
        scored = on ? 1 : seg(a, 0.1, 0.45),
        flow = on ? 1 : seg(a, 0.45, 1);
      cuts.forEach((cut, k) => {
        cut.visible = scored > k / 3;
        cut.scale.y = Math.min(1, Math.max(0.05, (scored - k / 3) * 3));
      });
      blade.visible = !on && a > 0.05 && a < 0.5;
      blade.position.set(px + (Math.min(2, Math.floor(scored * 3)) - 1) * 0.045, top + 0.44 - ((scored * 3) % 1) * 0.16, 0.1);
      drips.forEach((drip, k) => {
        const fall = (time * 0.5 + k / 5) % 1;
        drip.visible = flow > 0 && c < 0.5;
        drip.position.set(px + (k % 3 - 1) * 0.045, mix(top + 0.26, top + 0.03, fall * fall), 0.07);
      });
      dish.fill(0.05 + 0.6 * flow);
      // The top skin is filleted off the aloe leaf and the clear gel lifted into a bowl.
      const peel = c > 0 ? 1 : ease(seg(b, 0.1, 0.5)),
        lift = c > 0 ? 1 : ease(seg(b, 0.55, 1));
      skin.position.set(ax + peel * 0.02, top + 0.046 + Math.sin(Math.PI * Math.min(1, peel)) * 0.06 * (peel < 1 ? 1 : 0), 0.06 + peel * 0.2);
      skin.rotation.x = peel * 0.25;
      gel.visible = peel > 0.3;
      gel.position.set(mix(ax, 0.5, lift), top + 0.05 + Math.sin(Math.PI * lift) * 0.16, mix(0.06, 0.14, lift));
      gel.scale.set(mix(1, 0.4, lift), 1, 1);
      gel.rotation.y = lift * 0.6;
      record(`p${flow > 0.5}${lift > 0.9}${c > 0.3}`, (pen, w, h) =>
        rows(pen, w, h, t('Product and source', 'නිෂ්පාදනය හා ප්‍රභවය'), [
          [t('Papaya', 'පැපොල්'), flow > 0.5 ? t('milky latex', 'සුදු කිරි') : '—'],
          [t('Aloe', 'කෝමාරිකා'), lift > 0.9 ? t('clear gel', 'පැහැදිලි ජෙල්') : '—'],
        ]),
      );
    },
    hud(f) {
      const { a, b, c } = phases(f);
      return c > 0
        ? say(t('Papaya latex · aloe gel', 'පැපොල් කිරි · කෝමාරිකා ජෙල්'), t('Milky latex from the fruit skin, clear gel from inside the leaf', 'ගෙඩියේ පොත්තෙන් සුදු කිරි, පත්‍රය ඇතුළතින් පැහැදිලි ජෙල්'), good)
        : b > 0
          ? say(t('Aloe gel', 'කෝමාරිකා ජෙල්'), t('Remove the green skin to reach the clear inner gel', 'පැහැදිලි ඇතුළත ජෙල් ලබා ගැනීමට කොළ පැහැති පොත්ත ඉවත් කරන්න'))
          : say(t('Papaya latex', 'පැපොල් කිරි'), a > 0.45 ? t('White, milky latex runs from the cuts into the dish', 'කැපුම්වලින් සුදු කිරි බඳුනට ගලා යයි') : t('Make shallow cuts in the skin of an unripe fruit', 'නොඉදුණු ගෙඩියක පොත්තේ නොගැඹුරු කැපුම් යොදන්න'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [px, top + 0.72, 0], text: t('Unripe papaya', 'නොඉදුණු පැපොල්'), show: 1, tone: gold },
        { at: [px + 0.2, top + 0.08, 0.1], text: t('milky latex', 'සුදු කිරි'), show: Math.min(1, seg(a, 0.6, 0.8) + b + c) },
        { at: [ax, top + 0.2, 0], text: t('Aloe leaf', 'කෝමාරිකා පත්‍රය'), show: 1, tone: gold },
        { at: [0.5, top + 0.2, 0.14], text: t('clear gel', 'පැහැදිලි ජෙල්'), show: Math.min(1, seg(b, 0.9, 1) + c) },
      ];
    },
  };
}

export const cropWorld = (job, t) => ({ 31: colourIndex, 32: brix, 38: sap })[job]?.(t) || orchard(t);
// Step captions for each practical, in English and Sinhala.
cropWorld.steps = {
  31: [
    'A maturity index gives a fixed comparison point. Here stage 3 or 4 on the colour chart counts as mature.~පරිණත දර්ශකයක් ස්ථිර සැසඳුම් ලක්ෂ්‍යයක් දෙයි. මෙහි වර්ණ සටහනේ 3 හෝ 4 අවධිය පරිණත ලෙස සැලකේ.',
    'Count how many fruits in the sample match the index colour.~නියැදියේ ගෙඩි කීයක් දර්ශක වර්ණයට ගැළපේදැයි ගණන් කරන්න.',
    'Compare the count with the total: matching ÷ total × 100.~ගණන මුළු ගණන සමඟ සසඳන්න: ගැළපෙන ගණන ÷ මුළු ගණන × 100.',
  ],
  32: [
    'Put a drop of juice on the prism of the refractometer and read the scale in °Brix.~වර්තනමානයේ ප්‍රිස්මය මත යුෂ බිංදුවක් තබා °Brix පරිමාණය කියවන්න.',
    'Take a reading from each fruit in the same way.~එක් එක් ගෙඩියෙන් එකම ආකාරයට පාඨාංකයක් ගන්න.',
    'Add the readings and divide by how many there are to find the mean.~මධ්‍යන්‍යය සෙවීමට පාඨාංක එකතු කර ගණනින් බෙදන්න.',
  ],
  38: [
    'Make shallow cuts in the skin of an unripe papaya. White, milky latex runs out.~නොඉදුණු පැපොල් ගෙඩියක පොත්තේ නොගැඹුරු කැපුම් යොදන්න. සුදු කිරි ගලා එයි.',
    'Remove the green skin of an aloe leaf to reach the clear gel inside.~කෝමාරිකා පත්‍රයක කොළ පැහැති පොත්ත ඉවත් කර ඇතුළත පැහැදිලි ජෙල් ලබා ගන්න.',
    'Match each product to its source: papaya gives latex, aloe gives gel.~එක් එක් නිෂ්පාදනය එහි ප්‍රභවයට ගළපන්න: පැපොල් කිරි, කෝමාරිකා ජෙල්.',
  ],
};
