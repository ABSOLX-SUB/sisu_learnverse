// Workshop 7 · Food science, as realistic 3D scenes in a food laboratory.
// Each scene works through the same figures as that station's practice questions.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, bench, vessel, screen } from './real-kit.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  milk = '#f6f3ea';
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
const rnd = (k, s) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const steel = () => mat('#c5cbd0', { metalness: 0.85, roughness: 0.3 });
const dark = () => mat('#1f262b', { roughness: 0.55 });
const ring = (r, material, x, y, z) => {
  const m = mesh(new T.TorusGeometry(r, 0.006, 8, 48), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};
// The laboratory: bench, window and a shelf of jars along the back wall.
export function foodLab(group) {
  room(group, { wall: '#eceae4', band: '#c9a25a' });
  const top = bench(group, 2.2, 0.9),
    frame = mat('#f2f2ee', { roughness: 0.6 }),
    tints = ['#c9423a', '#e0a93a', '#7a9a3a', '#f0e6c8', '#8a4b2a', '#d98a3a', '#f6f3ea', '#b0463a'];
  for (const y of [1.2, 1.6]) {
    group.add(box(2.2, 0.03, 0.22, mat('#8a6a48', { roughness: 0.7 }), 0.5, y, -2.46));
    tints.forEach((tint, k) => {
      const x = -0.4 + k * 0.26 + (y > 1.5 ? 0.08 : 0),
        tall = 0.14 + rnd(k, y) * 0.07;
      group.add(tube(0.055, tall, mat(tints[(k + (y > 1.5 ? 3 : 0)) % 8], { roughness: 0.2, transparent: true, opacity: 0.9 }), x, y + 0.015 + tall / 2, -2.46), tube(0.058, 0.025, mat('#d7b23a', { metalness: 0.6, roughness: 0.4 }), x, y + 0.028 + tall, -2.46));
    });
  }
  group.add(mesh(new T.PlaneGeometry(1, 0.8), glow('#d9f0ff'), -1.75, 1.9, -2.585, false), box(1.1, 0.05, 0.06, frame, -1.75, 2.32, -2.57), box(1.1, 0.05, 0.08, frame, -1.75, 1.48, -2.56), box(0.05, 0.85, 0.06, frame, -2.28, 1.9, -2.57), box(0.05, 0.85, 0.06, frame, -1.22, 1.9, -2.57));
  return top;
}
// A record board on a post. The returned function redraws it when its key changes.
export function makeBoard(group, top, x, z, w = 0.42, h = 0.3, lift = 0.4) {
  const texture = paint(512, Math.round((512 * h) / w), () => {}),
    plane = mesh(new T.PlaneGeometry(w, h), new T.MeshBasicMaterial({ map: texture }), x, top + lift, z, false),
    back = box(w + 0.03, h + 0.03, 0.02, dark(), x, top + lift, z - 0.016);
  plane.rotation.x = back.rotation.x = -0.15;
  group.add(back, plane, box(0.02, lift, 0.02, mat('#59656b'), x, top + lift / 2, z - 0.05), box(0.16, 0.012, 0.1, mat('#59656b'), x, top + 0.006, z - 0.05));
  let last;
  return (key, draw) => {
    if (key === last) return;
    last = key;
    texture.redraw((pen, width, height) => {
      pen.fillStyle = '#07161c';
      pen.fillRect(0, 0, width, height);
      draw(pen, width, height);
    });
  };
}
// Rows of name and value on a board.
export function rows(pen, w, h, title, list) {
  pen.fillStyle = gold;
  pen.font = '800 30px system-ui, sans-serif';
  pen.textAlign = 'center';
  pen.fillText(title, w / 2, 44);
  const step = (h - 70) / list.length;
  list.forEach(([name, value, tone = '#ffffff'], i) => {
    const y = 70 + step * (i + 0.62);
    pen.textAlign = 'left';
    pen.fillStyle = '#9fc3cf';
    pen.font = '700 28px system-ui, sans-serif';
    pen.fillText(name, 26, y);
    pen.textAlign = 'right';
    pen.fillStyle = tone;
    pen.font = '800 36px system-ui, sans-serif';
    pen.fillText(value, w - 26, y + 2);
  });
}
// A chart of one curve, drawn up to the fraction `upto`. value(u) gives 0 to 1 up the y axis.
function plot(pen, w, h, { title, xName, yName, ticks, value, upto, tone = good }) {
  const left = 78,
    right = w - 24,
    topY = 64,
    base = h - 56;
  pen.fillStyle = gold;
  pen.font = '800 28px system-ui, sans-serif';
  pen.textAlign = 'center';
  pen.fillText(title, w / 2, 40);
  pen.strokeStyle = '#9fc3cf';
  pen.lineWidth = 3;
  pen.beginPath();
  pen.moveTo(left, topY);
  pen.lineTo(left, base);
  pen.lineTo(right, base);
  pen.stroke();
  pen.fillStyle = '#9fc3cf';
  pen.font = '700 22px system-ui, sans-serif';
  pen.fillText(xName, (left + right) / 2, h - 16);
  pen.textAlign = 'right';
  ticks.forEach(([label, u]) => {
    pen.fillText(label, left - 10, mix(base, topY, u) + 8);
    pen.fillRect(left - 6, mix(base, topY, u) - 1, 6, 2);
  });
  pen.textAlign = 'left';
  pen.fillText(yName, left + 8, topY + 4);
  pen.strokeStyle = tone;
  pen.lineWidth = 6;
  pen.lineJoin = 'round';
  pen.beginPath();
  for (let k = 0; k <= 60; k++) {
    const u = (k / 60) * upto,
      x = mix(left, right, u),
      y = mix(base, topY, value(u));
    k ? pen.lineTo(x, y) : pen.moveTo(x, y);
  }
  pen.stroke();
  pen.fillStyle = '#ffffff';
  pen.beginPath();
  pen.arc(mix(left, right, upto), mix(base, topY, value(upto)), 9, 0, 6.3);
  pen.fill();
}
// A bench balance with a tilted screen. Returns its screen and the height of its pan.
export function makeBalance(group, x, top, z = 0.1) {
  const face = screen(),
    panel = mesh(new T.PlaneGeometry(0.15, 0.075), new T.MeshBasicMaterial({ map: face }), x, top + 0.032, z + 0.172, false);
  panel.rotation.x = -0.5;
  group.add(box(0.32, 0.045, 0.34, mat('#2b3338', { roughness: 0.5 }), x, top + 0.0225, z), tube(0.125, 0.008, steel(), x, top + 0.05, z - 0.02), panel);
  return { face, pan: top + 0.054, z: z - 0.02 };
}
// A small digital meter with a tilted screen.
export function makeMeter(group, x, top, z = 0) {
  const face = screen(),
    panel = mesh(new T.PlaneGeometry(0.18, 0.09), new T.MeshBasicMaterial({ map: face }), x, top + 0.105, z + 0.085, false);
  panel.rotation.x = -0.6;
  group.add(box(0.3, 0.08, 0.2, mat('#1f4f55', { roughness: 0.45 }), x, top + 0.04, z), box(0.22, 0.02, 0.12, dark(), x, top + 0.085, z + 0.08), panel);
  return face;
}
const see = (jar) => (jar.children.forEach((part) => (part.material.depthWrite = false)), jar);

/* ---------- Workshop overview: size is not mass ---------- */
function stores(t) {
  const group = new T.Group(),
    top = foodLab(group),
    metal = steel(),
    record = makeBoard(group, top, 0.82, -0.22, 0.42, 0.3, 0.56),
    scale = makeBalance(group, 0.82, top, 0.14),
    sizes = [0.09, 0.14, 0.2],
    grams = [400, 250, 300],
    names = [t('Small', 'කුඩා'), t('Medium', 'මධ්‍යම'), t('Large', 'විශාල')],
    packs = sizes.map((s, k) => {
      const pack = box(s, s * 1.25, s * 0.7, mat(['#d9793a', '#3f8fc9', '#5aa85a'][k], { roughness: 0.7 }), 0, 0, 0);
      group.add(pack);
      return pack;
    }),
    homes = [0.12, 0.3, 0.52].map((x, k) => [x, top + sizes[k] * 0.625, -0.12]);
  for (const x of [-0.82, -0.44]) {
    group.add(tube(0.15, 0.36, metal, x, top + 0.3, 0), tube(0.15, 0.08, metal, x, top + 0.52, 0, 0.03), tube(0.03, 0.06, metal, x, top + 0.09, 0, 0.15), tube(0.012, 0.05, dark(), x + 0.15, top + 0.16, 0.05));
    for (let k = 0; k < 3; k++) group.add(tube(0.01, 0.12, metal, x + Math.cos(k * 2.094) * 0.12, top + 0.06, Math.sin(k * 2.094) * 0.12));
  }
  for (let k = 0; k < 4; k++) {
    const bottle = see(vessel(0.03, 0.11, milk, 0.85, 0.95));
    bottle.position.set(-0.14 + k * 0.08, top, 0.22);
    group.add(bottle, tube(0.022, 0.015, mat('#3f8fc9'), -0.14 + k * 0.08, top + 0.118, 0.22));
  }
  return {
    group,
    view: { from: [0.45, 1.5, 2.25], at: [0.12, 0.98, 0] },
    update(f) {
      const { b, c } = phases(f),
        on = c > 0 ? Math.min(2, Math.floor(c * 3)) : -1;
      packs.forEach((pack, k) => {
        const shown = c > 0 ? 1 : ease(seg(b, k * 0.25, k * 0.25 + 0.4));
        pack.visible = shown > 0.01;
        pack.scale.setScalar(Math.max(0.01, shown));
        pack.position.set(...(k === on ? [0.82, scale.pan + sizes[k] * 0.625, scale.z] : homes[k]));
      });
      scale.face.show(on < 0 ? '0' : String(grams[on]), on < 0 ? '#cfe6ee' : good, 'g');
      record('r' + on, (pen, w, h) => rows(pen, w, h, t('Sample record', 'නියැදි වාර්තාව'), names.map((name, k) => [name, k <= on ? grams[k] + ' g' : '—', k === 0 && on >= 0 ? good : '#ffffff'])));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.7
        ? say(t('Smallest, yet heaviest', 'කුඩාම, නමුත් බරම'), t('Size alone cannot tell us mass. Use the measured values.', 'ප්‍රමාණයෙන් පමණක් ස්කන්ධය කිව නොහැක. මිනුම් අගයන් බලන්න.'), good)
        : c > 0
          ? say(t('Weigh each one', 'එකින් එක කිරන්න'), t('Record the measured mass of every package', 'සෑම ඇසුරුමකම මැනූ ස්කන්ධය සටහන් කරන්න'))
          : b > 0
            ? say(t('Three package sizes', 'ඇසුරුම් ප්‍රමාණ තුනක්'), t('Compare the changing package sizes', 'වෙනස් වන ඇසුරුම් ප්‍රමාණ සසඳන්න'))
            : say(t('Food store', 'ආහාර ගබඩාව'), t('Identify the storage tanks and small containers', 'ටැංකි හා කුඩා බඳුන් හඳුනාගන්න'));
    },
    labels(f) {
      const { b, c } = phases(f),
        early = 1 - Math.min(1, b * 4 + c);
      return [
        { at: [-0.63, top + 0.68, 0], text: t('Storage tanks', 'ගබඩා ටැංකි'), show: early, tone: gold },
        { at: [-0.02, top + 0.2, 0.22], text: t('Sample bottles', 'නියැදි බෝතල්'), show: early },
      ];
    },
  };
}

/* ---------- 23 · Acidity of milk, and 24 · Specific gravity ---------- */
function milkTests(t, acid) {
  const group = new T.Group(),
    top = foodLab(group),
    gravity = [1.026, 1.029, 1.032],
    xs = [-0.85, -0.6, -0.35],
    floats = xs.map((x) => {
      const jar = see(vessel(0.05, 0.3, milk, 0.82, 0.96)),
        float = new T.Group(),
        bulb = ball(0.022, mat('#e9f2f5', { roughness: 0.1, transparent: true, opacity: 0.8 }), 0, 0, 0);
      jar.position.set(x, top, 0);
      bulb.scale.y = 2.4;
      float.add(bulb, tube(0.006, 0.26, mat('#f4f1dc', { roughness: 0.4 }), 0, 0.17, 0), ball(0.012, mat('#6b7378', { metalness: 0.8, roughness: 0.4 }), 0, -0.05, 0));
      for (let k = 0; k < 9; k++) float.add(box(0.014, 0.002, 0.014, mat(k % 3 ? '#27313a' : '#c8321f'), 0, 0.09 + k * 0.022, 0));
      float.renderOrder = 3;
      group.add(jar, float);
      return float;
    }),
    pick = ring(0.075, glow(good), xs[2], top + 0.004, 0),
    record = makeBoard(group, top, 0.82, -0.22),
    flask = see(vessel(0.07, 0.11, milk, 0.55, 0.95)),
    drops = [0, 1, 2].map(() => ball(0.006, glow('#cfe9f5'), 0.35, 0, 0.05)),
    white = new T.Color(milk),
    pink = new T.Color('#f3a9c4');
  flask.position.set(0.35, top, 0.05);
  // Burette on a stand.
  group.add(pick, flask, ...drops, box(0.2, 0.02, 0.14, dark(), 0.35, top + 0.01, -0.03), tube(0.008, 0.62, steel(), 0.35, top + 0.33, -0.08), box(0.02, 0.02, 0.14, dark(), 0.35, top + 0.46, -0.02), tube(0.011, 0.36, mat('#eaf6fa', { roughness: 0.1, transparent: true, opacity: 0.55 }), 0.35, top + 0.42, 0.05), tube(0.004, 0.05, mat('#eaf6fa', { roughness: 0.1 }), 0.35, top + 0.215, 0.05), box(0.03, 0.012, 0.012, mat('#c8321f'), 0.35, top + 0.245, 0.05));
  const level = (k) => top + 0.3 * 0.82 - 0.09 + ((gravity[k] - 1.026) / 0.006) * 0.03;
  return {
    group,
    view: { from: [0.4, 1.55, 2.3], at: [0.08, 1.02, 0] },
    update(f, time) {
      const { a, b, c } = phases(f);
      floats.forEach((float, k) => {
        const drop = acid || b > 0 || c > 0 ? 1 : ease(seg(a, k * 0.25, k * 0.25 + 0.5));
        float.position.set(xs[k], mix(top + 0.42, level(k), drop) + Math.sin(time * 2 + k) * 0.003 * drop, 0);
      });
      pick.visible = !acid && c > 0.3;
      // Sample A is titrated in the first step and sample B in the second.
      const run = !acid ? 0 : c > 0 ? 1 : b > 0 ? b : a,
        dripping = acid && c === 0 && run > 0.1 && run < 0.65;
      drops.forEach((drop, k) => {
        drop.visible = dripping;
        drop.position.y = mix(top + 0.2, top + 0.07, (time * 1.5 + k / 3) % 1);
      });
      flask.liquid.material.color.copy(white).lerp(pink, ease(seg(run, 0.3, 0.7)));
      if (acid)
        record(`a${a > 0.7 || b > 0 || c > 0}${b > 0.7 || c > 0}${c > 0.3}`, (pen, w, h) =>
          rows(pen, w, h, t('Titratable acidity', 'අනුමාපන ආම්ලිකතාව'), [
            [t('Report A', 'වාර්තාව A'), a > 0.7 || b > 0 || c > 0 ? '0.14 %' : '—'],
            [t('Report B', 'වාර්තාව B'), b > 0.7 || c > 0 ? '0.18 %' : '—'],
            [t('Difference', 'වෙනස'), c > 0.3 ? '0.04' : '—', good],
          ]),
        );
      else {
        const read = (k) => c > 0 || seg(b, k * 0.3, k * 0.3 + 0.2) > 0.5;
        record(`g${read(0)}${read(1)}${read(2)}${c > 0.3}`, (pen, w, h) =>
          rows(pen, w, h, t('Specific gravity', 'විශිෂ්ට ගුරුත්වය'), [
            ...gravity.map((value, k) => [`${t('Sample', 'නියැදිය')} ${k + 1}`, read(k) ? value.toFixed(3) : '—']),
            [t('Highest', 'වැඩිම'), c > 0.3 ? '1.032' : '—', good],
          ]),
        );
      }
    },
    hud(f) {
      const { b, c } = phases(f);
      if (acid)
        return c > 0.3
          ? say('0.18 − 0.14 = 0.04', t('percentage points. Subtract like readings.', 'ප්‍රතිශත ඒකක. සමාන ඒකකවල අගයන් අඩු කරන්න.'), good)
          : c > 0
            ? say(t('Same measure, same unit', 'එකම මිනුම, එකම ඒකකය'), t('Both reports give titratable acidity in percent', 'වාර්තා දෙකම අනුමාපන ආම්ලිකතාව ප්‍රතිශතයෙන් දෙයි'))
            : say(b > 0 ? t('Sample B', 'නියැදිය B') : t('Sample A', 'නියැදිය A'), t('Add alkali drop by drop until a faint pink stays', 'ලා රෝස පැහැය රැඳෙන තෙක් භෂ්මය බිංදුවෙන් බිංදුව එක් කරන්න'));
      return c > 0.3
        ? say('1.032', t('The highest specific gravity: 032 exceeds 029 and 026', 'වැඩිම විශිෂ්ට ගුරුත්වය: 032, 029 හා 026 ට වඩා වැඩිය'), good)
        : b > 0 || c > 0
          ? say(t('Read each scale', 'එක් එක් පරිමාණය කියවන්න'), t('Read at the milk surface, all at the same temperature', 'කිරි මතුපිටින්, එකම උෂ්ණත්වයේදී කියවන්න'))
          : say(t('Lactometer', 'ලැක්ටෝමීටරය'), t('It floats higher in denser milk', 'ඝනත්වය වැඩි කිරිවල එය ඉහළින් පා වේ'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return acid
        ? [{ at: [0.35, top + 0.7, 0.05], text: t('Burette', 'බියුරෙට්ටුව'), show: 1, tone: gold }]
        : gravity.map((value, k) => ({ at: [xs[k], top + 0.62, 0], text: value.toFixed(3), show: c > 0 ? 1 : seg(b, k * 0.3, k * 0.3 + 0.2), tone: k === 2 && c > 0.3 ? good : '#ffffff' }));
    },
  };
}

/* ---------- 27 · Blanching vegetables ---------- */
function browning(t) {
  const group = new T.Group(),
    top = foodLab(group),
    fresh = new T.Color('#f5ecc6'),
    brown = new T.Color('#9a6234'),
    sides = [-0.45, 0.62],
    home = [0.1, 0.62],
    batches = sides.map((x, s) =>
      Array.from({ length: 5 }, (_, k) => {
        const slice = mesh(new T.CylinderGeometry(0.045, 0.045, 0.012, 24, 1, false, 0, Math.PI), mat('#f5ecc6', { roughness: 0.7 }), 0, 0, 0);
        slice.userData = { at: [x + (k - 2) * 0.05, top + 0.022, 0.08 + (k % 2) * 0.05], turn: k * 0.7 + s };
        slice.rotation.y = slice.userData.turn;
        group.add(slice);
        return slice;
      }),
    ),
    pot = see(vessel(0.13, 0.14, '#bfe6f2', 0.75, 0.5)),
    steam = Array.from({ length: 6 }, () => ball(0.02, glow('#ffffff', 0.25), home[0], 0, 0)),
    face = makeMeter(group, 0.1, top, 0.3),
    clock = mesh(new T.CylinderGeometry(0.08, 0.08, 0.02, 40), mat('#f6f6f2', { roughness: 0.5 }), -0.95, top + 0.3, -0.2),
    hand = box(0.006, 0.06, 0.004, dark(), 0, 0.03, 0),
    arm = new T.Group();
  pot.position.set(home[0], top + 0.03, 0);
  clock.rotation.x = Math.PI / 2;
  arm.position.set(-0.95, top + 0.3, -0.187);
  arm.add(hand);
  for (const x of sides) group.add(tube(0.16, 0.012, mat('#f6f6f2', { roughness: 0.4 }), x, top + 0.008, 0.1));
  group.add(pot, ...steam, clock, arm, box(0.3, 0.03, 0.3, dark(), home[0], top + 0.015, 0), box(0.02, 0.22, 0.02, mat('#59656b'), -0.95, top + 0.11, -0.22));
  return {
    group,
    view: { from: [0.2, 1.55, 1.95], at: [0.05, 0.92, 0] },
    update(f, time) {
      const { b, c } = phases(f),
        dip = Math.sin(Math.PI * ease(seg(b, 0.1, 0.9))),
        aged = ease(c);
      batches.forEach((batch, s) =>
        batch.forEach((slice, k) => {
          const [x, y, z] = slice.userData.at,
            dunk = s === 1 ? dip : 0;
          slice.position.set(mix(x, home[0] + (k - 2) * 0.03, dunk), y + Math.sin(Math.PI * Math.min(1, dunk * 2)) * 0.2 + (dunk > 0.6 ? 0.05 : 0), mix(z, 0, dunk));
          slice.material.color.copy(fresh).lerp(brown, s === 0 ? aged : aged * 0.12);
        }),
      );
      steam.forEach((puff, k) => {
        const rise = (time * 0.4 + k / 6) % 1;
        puff.position.set(home[0] + Math.sin(k * 2 + time) * 0.04, top + 0.16 + rise * 0.22, Math.cos(k * 3) * 0.04);
        puff.material.opacity = 0.28 * (1 - rise);
        puff.scale.setScalar(1 + rise * 1.5);
      });
      arm.rotation.z = -aged * Math.PI * 1.5;
      face.show(b > 0 || c > 0 ? '95' : '--', '#ffb48a', '°C');
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.5
        ? say(t('Slower browning', 'දුඹුරු වීම මන්දගාමීයි'), t('Less active enzyme slows the reaction', 'එන්සයිම ක්‍රියාකාරිත්වය අඩු වන විට ප්‍රතික්‍රියාව මන්දගාමී වේ'), good)
        : c > 0
          ? say(t('Same time in air', 'වාතයේ එකම කාලයක්'), t('The untreated slices brown faster', 'ප්‍රතිකාර නොකළ පෙති ඉක්මනින් දුඹුරු වේ'))
          : b > 0
            ? say(t('Blanching', 'සුබ්‍රීකරණය'), t('A short time in hot water makes the enzyme less active', 'උණු ජලයේ කෙටි කාලයක් තැබීමෙන් එන්සයිමය අක්‍රිය වේ'))
            : say(t('Freshly cut', 'අලුතින් කැපූ'), t('Cut surfaces let enzymes meet oxygen. Both batches start the same.', 'කැපූ මතුපිටේදී එන්සයිම ඔක්සිජන් හමු වේ. කාණ්ඩ දෙකම එක සමානව ආරම්භ වේ.'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        { at: [sides[0], top + 0.16, 0.1], text: t('Untreated', 'ප්‍රතිකාර නොකළ'), show: 1, tone: c > 0.5 ? bad : '#ffffff' },
        { at: [sides[1], top + 0.16, 0.1], text: t('Blanched', 'සුබ්‍රීකරණය කළ'), show: Math.min(1, seg(b, 0.8, 1) + c), tone: good },
        { at: [home[0], top + 0.5, 0], text: t('Hot water', 'උණු ජලය'), show: 1 - c * 4, tone: gold },
      ];
    },
  };
}

/* ---------- 26 · Cabbage preserved by lactic acid fermentation ---------- */
function ferment(t) {
  const group = new T.Group(),
    top = foodLab(group),
    jar = see(vessel(0.1, 0.24, '#dfe6b8', 0.05, 0.5)),
    chart = makeBoard(group, top, 0.78, -0.22, 0.5, 0.36, 0.44),
    face = makeMeter(group, 0.3, top, 0.14),
    green = [mat('#b9d48a', { roughness: 0.8 }), mat('#9cc26e', { roughness: 0.8 }), mat('#d3e2a6', { roughness: 0.8 })],
    shreds = Array.from({ length: 46 }, (_, k) => {
      const shred = box(0.05 + rnd(k, 1) * 0.03, 0.004, 0.008, green[k % 3], 0, 0, 0);
      shred.rotation.set(rnd(k, 2) * 0.6, rnd(k, 3) * 3, rnd(k, 4) * 0.6);
      shred.userData = { pile: [-0.72 + (rnd(k, 5) - 0.5) * 0.2, top + 0.03 + rnd(k, 6) * 0.04, 0.05 + (rnd(k, 7) - 0.5) * 0.14], jar: [-0.25 + (rnd(k, 8) - 0.5) * 0.11, top + 0.02 + (k / 46) * 0.15, (rnd(k, 9) - 0.5) * 0.11] };
      shred.renderOrder = 2;
      group.add(shred);
      return shred;
    }),
    salt = Array.from({ length: 10 }, () => ball(0.005, mat('#ffffff', { roughness: 0.4 }), -0.25, 0, 0)),
    weight = tube(0.085, 0.02, mat('#e9eef0', { roughness: 0.15, transparent: true, opacity: 0.7 }), -0.25, 0, 0),
    bubbles = Array.from({ length: 8 }, () => ball(0.005, glow('#ffffff', 0.7), -0.25, 0, 0)),
    probe = tube(0.006, 0.26, mat('#27313a', { roughness: 0.4 }), -0.19, top + 0.2, 0.04),
    clear = new T.Color('#dfe6b8'),
    sour = new T.Color('#d8cf8a'),
    pH = (u) => 6 - 2.4 * ease(u);
  jar.position.set(-0.25, top, 0);
  group.add(jar, ...salt, weight, ...bubbles, probe, tube(0.16, 0.012, mat('#f6f6f2', { roughness: 0.4 }), -0.72, top + 0.008, 0.05), tube(0.05, 0.03, mat('#f6f6f2', { roughness: 0.4 }), -0.5, top + 0.015, 0.2, 0.035));
  return {
    group,
    view: { from: [0.25, 1.45, 1.95], at: [0.08, 0.98, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        on = b > 0 || c > 0,
        acid = c > 0 ? 1 : b;
      shreds.forEach((shred, k) => {
        const u = on ? 1 : ease(seg(a, 0.1 + (k / 46) * 0.4, 0.4 + (k / 46) * 0.4)),
          { pile, jar: home } = shred.userData;
        shred.position.set(mix(pile[0], home[0], u), mix(pile[1], home[1], u) + Math.sin(Math.PI * u) * 0.25, mix(pile[2], home[2], u));
      });
      salt.forEach((grain, k) => {
        const u = seg(a, 0.55 + k * 0.02, 0.8 + k * 0.02);
        grain.visible = !on && u > 0 && u < 1;
        grain.position.set(mix(-0.5, -0.25 + (rnd(k, 1) - 0.5) * 0.08, u), top + 0.05 + Math.sin(Math.PI * u) * 0.3 + (1 - u) * 0, 0.2 * (1 - u));
      });
      jar.fill(on ? 0.82 : 0.05 + 0.77 * ease(seg(a, 0.7, 1)));
      weight.visible = on || a > 0.9;
      weight.position.y = top + 0.19;
      probe.visible = on;
      bubbles.forEach((bubble, k) => {
        const rise = (time * 0.3 + k / 8) % 1;
        bubble.visible = b > 0.05 && c < 0.8;
        bubble.position.set(-0.25 + Math.sin(k * 2.4) * 0.07, top + 0.03 + rise * 0.15, Math.cos(k * 2.4) * 0.07);
      });
      jar.liquid.material.color.copy(clear).lerp(sour, acid);
      face.show(on ? pH(acid).toFixed(1) : '-.-', acid > 0.9 ? good : '#cfe6ee', 'pH');
      chart('c' + Math.round(acid * 40), (pen, w, h) => plot(pen, w, h, { title: t('pH of the cabbage brine', 'ගෝවා ලුණු දියරේ pH'), xName: t('days', 'දින'), yName: 'pH', ticks: [['3', 0], ['4', 0.25], ['5', 0.5], ['6', 0.75], ['7', 1]], value: (u) => (pH(u) - 3) / 4, upto: Math.max(0.001, acid), tone: good }));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.3
        ? say(t('pH falls, acidity rises', 'pH අඩු වේ, ආම්ලිකතාව වැඩි වේ'), t('Lactic acid formation is consistent with a falling pH', 'ලැක්ටික් අම්ලය ඇති වීම pH අඩු වීමට ගැළපේ'), good)
        : b > 0 || c > 0
          ? say(t('Fermenting', 'පැසවෙමින්'), t('Bacteria on the cabbage turn its sugars into lactic acid', 'ගෝවාවල බැක්ටීරියා එහි සීනි ලැක්ටික් අම්ලය බවට හරවයි'))
          : say(t('Cabbage and salt', 'ගෝවා හා ලුණු'), t('Pack shredded cabbage with salt and keep it under the brine', 'කැපූ ගෝවා ලුණු සමඟ අසුරා ලුණු දියරට යටින් තබන්න'));
    },
    labels(f) {
      const { a, b, c } = phases(f);
      return [
        { at: [-0.72, top + 0.16, 0.05], text: t('Shredded cabbage', 'කැපූ ගෝවා'), show: 1 - a * 3, tone: gold },
        { at: [-0.5, top + 0.1, 0.2], text: t('Salt', 'ලුණු'), show: seg(a, 0.4, 0.55) * (1 - seg(a, 0.85, 1)) * (b > 0 || c > 0 ? 0 : 1) },
        { at: [-0.25, top + 0.34, 0], text: t('Weight keeps it under the brine', 'බර නිසා ලුණු දියරට යටින් පවතී'), show: Math.min(1, seg(a, 0.9, 1) + b + c) * (1 - seg(b, 0.2, 0.4)) * (c > 0 ? 0 : 1) },
      ];
    },
  };
}

/* ---------- 28 · Milk pasteurisation ---------- */
function heating(t) {
  const group = new T.Group(),
    top = foodLab(group),
    pot = new T.Group(),
    chart = makeBoard(group, top, 0.78, -0.22, 0.5, 0.36, 0.44),
    face = makeMeter(group, 0.12, top, 0.2),
    flames = Array.from({ length: 10 }, (_, k) => {
      const flame = mesh(new T.ConeGeometry(0.012, 0.04, 8), glow('#4fa8ff', 0.9), -0.6 + Math.cos(k * 0.628) * 0.07, top + 0.09, Math.sin(k * 0.628) * 0.07, false);
      group.add(flame);
      return flame;
    }),
    cubes = Array.from({ length: 12 }, (_, k) => box(0.03, 0.03, 0.03, mat('#eaf8ff', { roughness: 0.1, transparent: true, opacity: 0.7 }), -0.08 + Math.cos(k * 0.52) * 0.15, top + 0.07 + (k % 2) * 0.015, Math.sin(k * 0.52) * 0.15)),
    // Heat to 72 °C, hold, then cool to 4 °C.
    temp = (u) => (u < 1 / 3 ? mix(20, 72, ease(u * 3)) : u < 2 / 3 ? 72 : mix(72, 4, ease((u - 2 / 3) * 3)));
  pot.add(mesh(new T.CylinderGeometry(0.11, 0.11, 0.14, 40, 1, true), mat('#c5cbd0', { metalness: 0.85, roughness: 0.3, side: T.DoubleSide }), 0, 0.07, 0), tube(0.11, 0.006, steel(), 0, 0.003, 0), tube(0.104, 0.1, mat(milk, { roughness: 0.5 }), 0, 0.055, 0), box(0.07, 0.012, 0.02, dark(), 0.14, 0.12, 0), box(0.07, 0.012, 0.02, dark(), -0.14, 0.12, 0), tube(0.004, 0.22, mat('#eaf6fa', { roughness: 0.1 }), 0.05, 0.17, 0.03));
  const basin = see(vessel(0.2, 0.1, '#9fd8ef', 0.6, 0.5));
  basin.position.set(-0.08, top, 0);
  group.add(pot, basin, ...cubes, box(0.26, 0.05, 0.26, dark(), -0.6, top + 0.025, 0), tube(0.09, 0.03, steel(), -0.6, top + 0.065, 0, 0.08), ring(0.1, steel(), -0.6, top + 0.105, 0));
  return {
    group,
    view: { from: [0.2, 1.5, 1.95], at: [0.08, 0.98, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        u = (a + b + c) / 3,
        move = ease(seg(c, 0, 0.25));
      pot.position.set(mix(-0.6, -0.08, move), top + mix(0.11, 0.035, move) + Math.sin(Math.PI * move) * 0.14, 0);
      flames.forEach((flame, k) => {
        flame.visible = c === 0;
        flame.scale.y = (b > 0 ? 0.6 : 1) * (0.8 + 0.3 * Math.sin(time * 12 + k));
      });
      face.show(temp(u).toFixed(0), c > 0.9 ? good : '#ffb48a', '°C');
      chart('h' + Math.round(u * 60), (pen, w, h) => plot(pen, w, h, { title: t('Heat history of milk', 'කිරිවල තාප වෙනස්වීම'), xName: t('time', 'කාලය'), yName: '°C', ticks: [['4', 0.05], ['20', 0.25], ['72', 0.9]], value: (v) => temp(v) / 80, upto: Math.max(0.001, u), tone: '#ffb48a' }));
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.9
        ? say(t('Time and temperature', 'කාලය හා උෂ්ණත්වය'), t('The two axes that describe a heat treatment', 'තාප ප්‍රතිකාරයක් විස්තර කරන අක්ෂ දෙක'), good)
        : c > 0
          ? say(t('Cooling', 'සිසිල් කිරීම'), t('Bring it quickly down to 4 °C', 'ඉක්මනින් 4 °C දක්වා සිසිල් කරන්න'))
          : b > 0
            ? say(t('Holding at 72 °C', '72 °C හි පවත්වා ගැනීම'), t('Held for 15 seconds', 'තත්පර 15 ක් පවත්වා ගනී'))
            : say(t('Heating', 'රත් කිරීම'), t('The temperature rises with time', 'කාලයත් සමඟ උෂ්ණත්වය ඉහළ යයි'));
    },
    labels(f) {
      const { c } = phases(f);
      return [
        { at: [-0.6, top + 0.02, 0.2], text: t('Burner', 'දාහකය'), show: 1 - c * 4 },
        { at: [-0.08, top + 0.02, 0.26], text: t('Ice water', 'අයිස් ජලය'), show: 1, tone: '#9fd8ef' },
      ];
    },
  };
}

/* ---------- 29 · Net weight for a food label ---------- */
function netWeight(t) {
  const group = new T.Group(),
    top = foodLab(group),
    scale = makeBalance(group, -0.2, top, 0.1),
    jar = see(vessel(0.075, 0.17, '#c9423a', 0.01, 0.95)),
    lid = tube(0.08, 0.022, mat('#d7b23a', { metalness: 0.6, roughness: 0.4 }), -0.2, 0, scale.z),
    stream = tube(0.01, 0.2, mat('#c9423a', { roughness: 0.3 }), -0.2, scale.pan + 0.2, scale.z),
    tag = paint(256, 128, (pen, w, h) => {
      pen.fillStyle = '#fbf8ee';
      pen.fillRect(0, 0, w, h);
      pen.fillStyle = '#b0302a';
      pen.font = '800 34px system-ui, sans-serif';
      pen.textAlign = 'center';
      pen.fillText(t('JAM', 'ජෑම්'), w / 2, 46);
      pen.fillStyle = '#27313a';
      pen.font = '800 30px system-ui, sans-serif';
      pen.fillText(`${t('NET', 'ශුද්ධ බර')} 300 g`, w / 2, 100);
    }),
    label = mesh(new T.CylinderGeometry(0.0765, 0.0765, 0.075, 32, 1, true, -0.9, 1.8), new T.MeshBasicMaterial({ map: tag, side: T.DoubleSide }), -0.2, scale.pan + 0.08, scale.z, false),
    record = makeBoard(group, top, 0.5, -0.2),
    pan = new T.Group();
  jar.position.set(-0.2, scale.pan, scale.z);
  jar.liquid.material.roughness = 0.3;
  pan.add(tube(0.1, 0.1, steel(), 0, 0.05, 0, 0.12), tube(0.01, 0.2, dark(), 0.2, 0.08, 0));
  pan.children[1].rotation.z = Math.PI / 2;
  group.add(jar, lid, stream, label, pan);
  return {
    group,
    view: { from: [0.25, 1.4, 1.75], at: [0.1, 0.95, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        filled = c > 0 ? 1 : ease(seg(b, 0.1, 0.8)),
        mass = 120 + 300 * filled;
      jar.fill(Math.max(0.01, 0.85 * filled));
      stream.visible = b > 0.1 && b < 0.8;
      pan.visible = b > 0 && c === 0;
      pan.position.set(-0.36, scale.pan + 0.34, scale.z);
      pan.rotation.z = stream.visible ? -0.7 : 0;
      lid.visible = c > 0.1;
      lid.position.y = scale.pan + mix(0.4, 0.185, ease(seg(c, 0.1, 0.4)));
      label.visible = c > 0.6;
      scale.face.show(a < 0.3 && b === 0 && c === 0 ? '0' : mass.toFixed(0), c > 0 ? good : '#cfe6ee', 'g');
      record(`n${a > 0.5}${filled >= 1}${c > 0.5}`, (pen, w, h) =>
        rows(pen, w, h, t('Weighing record', 'කිරුම් වාර්තාව'), [
          [t('Empty jar', 'හිස් බඳුන'), a > 0.5 || b > 0 || c > 0 ? '120 g' : '—'],
          [t('Filled jar', 'පිරුණු බඳුන'), filled >= 1 ? '420 g' : '—'],
          [t('Net weight', 'ශුද්ධ බර'), c > 0.5 ? '300 g' : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.5
        ? say('420 − 120 = 300 g', t('Net contents exclude the container', 'ශුද්ධ බරට බඳුන අදාළ නැත'), good)
        : c > 0
          ? say('420 g', t('The filled jar, weighed again', 'පිරුණු බඳුන, නැවත කිරා'))
          : b > 0
            ? say(t('Filling', 'පුරවමින්'), t('Fill the jar on the balance', 'තරාදිය මත බඳුන පුරවන්න'))
            : say('120 g', t('Weigh the empty container first', 'මුලින්ම හිස් බඳුන කිරන්න'));
    },
    labels(f) {
      const { c } = phases(f);
      return [{ at: [-0.02, scale.pan + 0.1, scale.z + 0.1], text: t('Label: net weight', 'ලේබලය: ශුද්ධ බර'), show: seg(c, 0.6, 0.8), tone: good }];
    },
  };
}

/* ---------- 30 · Reference sample and test sample ---------- */
function compareSamples(t) {
  const group = new T.Group(),
    top = foodLab(group),
    xs = [-0.5, 0],
    reading = [1.03, 1.024],
    record = makeBoard(group, top, 0.72, -0.2, 0.46, 0.32, 0.42),
    floats = xs.map((x) => {
      const jar = see(vessel(0.055, 0.3, milk, 0.82, 0.96)),
        float = new T.Group(),
        bulb = ball(0.022, mat('#e9f2f5', { roughness: 0.1, transparent: true, opacity: 0.8 }), 0, 0, 0);
      jar.position.set(x, top, 0);
      bulb.scale.y = 2.4;
      float.add(bulb, tube(0.006, 0.26, mat('#f4f1dc', { roughness: 0.4 }), 0, 0.17, 0), ball(0.012, mat('#6b7378', { metalness: 0.8, roughness: 0.4 }), 0, -0.05, 0));
      for (let k = 0; k < 9; k++) float.add(box(0.014, 0.002, 0.014, mat(k % 3 ? '#27313a' : '#c8321f'), 0, 0.09 + k * 0.022, 0));
      float.renderOrder = 3;
      group.add(jar, float);
      return float;
    }),
    mark = ring(0.085, glow(gold), xs[1], top + 0.004, 0),
    level = (k) => top + 0.3 * 0.82 - 0.09 + ((reading[k] - 1.024) / 0.006) * 0.03;
  // A thermometer stands in each sample so both are read at the same temperature.
  for (const x of xs) group.add(tube(0.004, 0.3, mat('#eaf6fa', { roughness: 0.1 }), x + 0.035, top + 0.19, -0.02), ball(0.007, mat('#c8321f'), x + 0.035, top + 0.045, -0.02));
  group.add(mark);
  return {
    group,
    view: { from: [0.3, 1.5, 2], at: [0.08, 1.02, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        drop = [b > 0 || c > 0 ? 1 : ease(seg(a, 0.2, 0.8)), c > 0 ? 1 : ease(seg(b, 0.2, 0.8))];
      floats.forEach((float, k) => float.position.set(xs[k], mix(top + 0.45, level(k), drop[k]) + Math.sin(time * 2 + k) * 0.003 * drop[k], 0));
      mark.visible = c > 0;
      record(`s${drop[0] >= 1}${drop[1] >= 1}${c > 0.3}${c > 0.6}`, (pen, w, h) =>
        rows(pen, w, h, t('Specific gravity at 27 °C', '27 °C දී විශිෂ්ට ගුරුත්වය'), [
          [t('Reference', 'සම්මත නියැදිය'), drop[0] >= 1 ? '1.030' : '—'],
          [t('Test sample', 'පරීක්ෂණ නියැදිය'), drop[1] >= 1 ? '1.024' : '—', bad],
          [t('Difference', 'වෙනස'), c > 0.3 ? '0.006' : '—'],
          [t('Next step', 'ඊළඟ පියවර'), c > 0.6 ? t('investigate', 'විමසන්න') : '—', gold],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.6
        ? say(t('Investigate the difference', 'වෙනස තවදුරටත් විමසන්න'), t('One difference alone cannot identify an added substance', 'එක් වෙනසකින් පමණක් එකතු කළ ද්‍රව්‍යයක් හඳුනාගත නොහැක'), gold)
        : c > 0
          ? say('1.030 − 1.024 = 0.006', t('The reference and the test sample give different readings', 'සම්මත හා පරීක්ෂණ නියැදිවල අගයන් වෙනස්ය'))
          : b > 0
            ? say(t('Test sample', 'පරීක්ෂණ නියැදිය'), t('Test it the same way, at the same temperature', 'එකම ආකාරයට, එකම උෂ්ණත්වයේදී පරීක්ෂා කරන්න'))
            : say(t('Reference sample', 'සම්මත නියැදිය'), t('A known sample gives the reading to compare against', 'දන්නා නියැදියක් සැසඳීමට පාඨාංකය ලබා දෙයි'));
    },
    labels(f) {
      const { c } = phases(f);
      return [
        { at: [xs[0], top + 0.02, 0.16], text: t('Reference', 'සම්මත නියැදිය'), show: 1, tone: good },
        { at: [xs[1], top + 0.02, 0.16], text: t('Test sample', 'පරීක්ෂණ නියැදිය'), show: 1 },
        { at: [-0.25, top + 0.66, 0], text: t('Repeat the test. Check for error and natural variation.', 'පරීක්ෂාව නැවත කරන්න. දෝෂ හා ස්වාභාවික විචලනය බලන්න.'), show: seg(c, 0.7, 0.9), tone: gold },
      ];
    },
  };
}

/* ---------- 25 · Spoilage: physical damage or chemical change ---------- */
function hazards(t) {
  const group = new T.Group(),
    top = foodLab(group),
    carton = box(0.22, 0.3, 0.14, mat('#d9a45a', { roughness: 0.8 }), -0.7, top + 0.15, 0),
    dent = ball(0.07, mat('#a87a3c', { roughness: 0.9 }), -0.62, top + 0.2, 0.07),
    can = tube(0.07, 0.2, steel(), -0.2, top + 0.1, 0),
    wrap = mesh(new T.CylinderGeometry(0.0715, 0.0715, 0.13, 32, 1, true, -1.2, 1.5), mat('#c9423a', { roughness: 0.7, side: T.DoubleSide }), -0.2, top + 0.1, 0),
    flap = mesh(new T.PlaneGeometry(0.06, 0.1), mat('#c9423a', { roughness: 0.7, side: T.DoubleSide }), -0.13, top + 0.08, 0.075),
    bottle = see(vessel(0.06, 0.2, milk, 0.85, 0.96)),
    face = makeMeter(group, 0.62, top, 0.1),
    probe = new T.Group(),
    record = makeBoard(group, top, 0.62, -0.24, 0.5, 0.34, 0.44),
    marks = [-0.7, -0.2, 0.26].map((x, k) => ring(0.14, glow(k === 2 ? bad : '#ffffff'), x, top + 0.004, 0));
  dent.scale.set(1, 1, 0.35);
  flap.rotation.set(0.3, 0.9, 0.4);
  bottle.position.set(0.26, top, 0);
  probe.add(tube(0.007, 0.2, mat('#e8f4f8', { roughness: 0.1, transparent: true, opacity: 0.75 }), 0, 0.1, 0), ball(0.011, mat('#9fd8ef', { roughness: 0.1 }), 0, 0, 0), tube(0.012, 0.05, dark(), 0, 0.225, 0));
  group.add(carton, dent, can, wrap, flap, bottle, probe, ...marks, tube(0.045, 0.018, mat('#3f8fc9'), 0.26, top + 0.21, 0));
  group.children[group.children.length - 1].visible = false;
  return {
    group,
    view: { from: [0.25, 1.45, 1.95], at: [0, 0.98, 0] },
    update(f) {
      const { a, b, c } = phases(f),
        dip = b > 0 || c > 0 ? ease(seg(b, 0, 0.3)) : 0,
        acid = c > 0 ? 0.2 : mix(0.14, 0.2, ease(seg(b, 0.4, 1)));
      probe.visible = b > 0 || c > 0;
      probe.position.set(0.26, top + mix(0.4, 0.07, c > 0 ? 1 : dip), 0);
      marks[0].visible = a > 0.2 && b === 0 && c === 0;
      marks[1].visible = a > 0.6 && b === 0 && c === 0;
      marks[2].visible = c > 0.3;
      face.show(b > 0.3 || c > 0 ? acid.toFixed(2) : '-.--', acid > 0.17 ? '#ffb48a' : '#cfe6ee', t('% acidity', '% ආම්ලිකතාව'));
      record(`z${a > 0.3}${a > 0.7}${c > 0.3}`, (pen, w, h) =>
        rows(pen, w, h, t('Storage record', 'ගබඩා වාර්තාව'), [
          [t('Box dented', 'පෙට්ටිය තැළුණි'), a > 0.3 || b > 0 || c > 0 ? t('physical', 'භෞතික') : '—'],
          [t('Label torn', 'ලේබලය ඉරුණි'), a > 0.7 || b > 0 || c > 0 ? t('physical', 'භෞතික') : '—'],
          [t('Acidity up', 'ආම්ලිකතාව වැඩි විය'), c > 0.3 ? t('chemical', 'රසායනික') : '—', bad],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.3
        ? say(t('Chemical change', 'රසායනික වෙනසක්'), t('Acidity measures a property of the food itself', 'ආම්ලිකතාව ආහාරයේම ගුණයක් මනී'), bad)
        : c > 0 || b > 0
          ? say('0.14 → 0.20 %', t('The acidity of this sample has risen during storage', 'ගබඩා කිරීමේදී මෙම නියැදියේ ආම්ලිකතාව වැඩි වී ඇත'))
          : say(t('Inspect the store', 'ගබඩාව පරීක්ෂා කරන්න'), t('A dented box and a torn label are physical damage to the package', 'තැළුණු පෙට්ටිය හා ඉරුණු ලේබලය ඇසුරුමේ භෞතික හානි වේ'));
    },
    labels(f) {
      const { a, c } = phases(f);
      return [
        { at: [-0.7, top + 0.38, 0], text: t('Box dented', 'පෙට්ටිය තැළුණි'), show: seg(a, 0.2, 0.4) },
        { at: [-0.2, top + 0.3, 0], text: t('Label torn', 'ලේබලය ඉරුණි'), show: seg(a, 0.6, 0.8) },
        { at: [0.26, top + 0.02, 0.2], text: t('Set this food aside', 'මෙම ආහාරය වෙන් කරන්න'), show: seg(c, 0.5, 0.8), tone: bad },
      ];
    },
  };
}

export const foodWorld = (job, t) => ({ 23: (t) => milkTests(t, true), 24: (t) => milkTests(t, false), 25: hazards, 26: ferment, 27: browning, 28: heating, 29: netWeight, 30: compareSamples })[job]?.(t) || stores(t);
// Step captions for each practical, in English and Sinhala.
foodWorld.steps = {
  23: [
    'Titrate milk sample A with alkali until a faint pink colour stays.~ලා රෝස පැහැය රැඳෙන තෙක් A කිරි නියැදිය භෂ්මයෙන් අනුමාපනය කරන්න.',
    'Repeat for sample B in exactly the same way.~B නියැදිය සඳහාද එලෙසම නැවත කරන්න.',
    'Compare reports in the same measure and unit. Subtract like readings.~වාර්තා එකම මිනුමෙන් හා ඒකකයෙන් සසඳන්න. සමාන අගයන් අඩු කරන්න.',
  ],
  24: [
    'Lower a lactometer into each sample. It floats higher in denser milk.~එක් එක් නියැදියට ලැක්ටෝමීටරයක් දමන්න. ඝනත්වය වැඩි කිරිවල එය ඉහළින් පා වේ.',
    'Read each scale at the milk surface, with all samples at the same temperature.~සියලු නියැදි එකම උෂ්ණත්වයේ තබා කිරි මතුපිටින් පරිමාණය කියවන්න.',
    'Align the decimal points and compare the last three digits.~දශම ස්ථාන පෙළගස්වා අවසාන ඉලක්කම් තුන සසඳන්න.',
  ],
  25: [
    'Inspect stored food. A dented box and a torn label are physical damage to the package.~ගබඩා කළ ආහාර පරීක්ෂා කරන්න. තැළුණු පෙට්ටිය හා ඉරුණු ලේබලය ඇසුරුමේ භෞතික හානි වේ.',
    'Measure the food itself. The acidity of this sample has risen during storage.~ආහාරයම මනින්න. ගබඩා කිරීමේදී මෙම නියැදියේ ආම්ලිකතාව වැඩි වී ඇත.',
    'A change in a measured property of the food is a chemical change. Record it.~ආහාරයේ මැනූ ගුණයක වෙනසක් රසායනික වෙනසකි. එය සටහන් කරන්න.',
  ],
  26: [
    'Pack shredded cabbage with salt and keep it under the brine.~කැපූ ගෝවා ලුණු සමඟ අසුරා ලුණු දියරට යටින් තබන්න.',
    'Bacteria turn the sugars into lactic acid. Follow the pH on the chart.~බැක්ටීරියා සීනි ලැක්ටික් අම්ලය බවට හරවයි. ප්‍රස්තාරයේ pH බලන්න.',
    'Read the direction of the curve. A falling pH means rising acidity.~වක්‍රයේ දිශාව කියවන්න. pH අඩු වීම යනු ආම්ලිකතාව වැඩි වීමයි.',
  ],
  27: [
    'Cut surfaces let enzymes meet oxygen. Both batches start the same colour.~කැපූ මතුපිටේදී එන්සයිම ඔක්සිජන් හමු වේ. කාණ්ඩ දෙකම එකම වර්ණයෙන් ආරම්භ වේ.',
    'Blanch one batch in hot water for a short time. Heat makes the enzyme less active.~එක් කාණ්ඩයක් කෙටි කාලයක් උණු ජලයේ සුබ්‍රීකරණය කරන්න. තාපය එන්සයිමය අක්‍රිය කරයි.',
    'After the same time in air, the untreated slices brown faster.~වාතයේ එකම කාලයකට පසු ප්‍රතිකාර නොකළ පෙති ඉක්මනින් දුඹුරු වේ.',
  ],
  28: [
    'Heating: the temperature of the milk rises with time.~රත් කිරීම: කාලයත් සමඟ කිරිවල උෂ්ණත්වය ඉහළ යයි.',
    'Holding: the milk stays at 72 °C for 15 seconds.~පවත්වා ගැනීම: කිරි තත්පර 15 ක් 72 °C හි පවතී.',
    'Cooling: it is brought quickly down to 4 °C. Time and temperature describe the whole treatment.~සිසිල් කිරීම: ඉක්මනින් 4 °C දක්වා ගෙන එයි. කාලය හා උෂ්ණත්වය සම්පූර්ණ ප්‍රතිකාරය විස්තර කරයි.',
  ],
  29: [
    'Weigh the empty container first. This mass is the tare.~මුලින්ම හිස් බඳුන කිරන්න. මෙම ස්කන්ධය හිස් බර වේ.',
    'Fill the container and weigh it again.~බඳුන පුරවා නැවත කිරන්න.',
    'Net weight = filled mass − empty mass. Print it on the label.~ශුද්ධ බර = පිරුණු ස්කන්ධය − හිස් ස්කන්ධය. එය ලේබලයේ මුද්‍රණය කරන්න.',
  ],
  30: [
    'Test a reference sample first to get a reading to compare against.~සැසඳීමට පාඨාංකයක් ලබා ගැනීමට මුලින්ම සම්මත නියැදිය පරීක්ෂා කරන්න.',
    'Test the unknown sample the same way, at the same temperature.~නොදන්නා නියැදිය එකම ආකාරයට, එකම උෂ්ණත්වයේදී පරීක්ෂා කරන්න.',
    'The readings differ. That is a reason to investigate, not proof of an added substance.~පාඨාංක වෙනස්ය. එය විමසීමට හේතුවක් මිස එකතු කළ ද්‍රව්‍යයක සාක්ෂියක් නොවේ.',
  ],
};
