// Workshop 11 · Smart farming, as realistic 3D scenes on an electronics bench.
// Each scene works through the same figures as that station's practice question.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, room, bench, vessel } from './real-kit.js';
import { makeBoard, rows, makeMeter } from './real-food.js';

const good = '#7dffd0',
  bad = '#ff8f73',
  gold = '#ffd166',
  up = new T.Vector3(0, 1, 0),
  aim = new T.Vector3();
const say = (big, small, tone = '#ffffff') => `<b style="color:${tone}">${big}</b><span>${small}</span>`;
const glow = (color, opacity = 1) => new T.MeshBasicMaterial({ color, transparent: opacity < 1, opacity, depthWrite: opacity === 1 });
const phases = (f) => ({ a: at(f, 0), b: at(f, 1), c: at(f, 2) });
function stretch(part, from, to) {
  aim.set(to[0] - from[0], to[1] - from[1], to[2] - from[2]);
  const length = aim.length() || 0.0001;
  part.position.set((from[0] + to[0]) / 2, (from[1] + to[1]) / 2, (from[2] + to[2]) / 2);
  part.scale.y = length;
  part.quaternion.setFromUnitVectors(up, aim.divideScalar(length));
  return part;
}
const rod = (r, material, from, to) => stretch(mesh(new T.CylinderGeometry(r, r, 1, 10), material, 0, 0, 0), from, to);
function wire(group, material, points, r = 0.006) {
  points.forEach((point, k) => {
    group.add(ball(r, material, ...point));
    if (k) group.add(rod(r, material, points[k - 1], point));
  });
}
// A point a fraction u of the way along a path, by distance.
function along(points, u) {
  const lengths = points.slice(1).map((p, k) => Math.hypot(p[0] - points[k][0], p[1] - points[k][1], p[2] - points[k][2])),
    total = lengths.reduce((n, v) => n + v, 0);
  let left = (((u % 1) + 1) % 1) * total;
  for (let k = 0; k < lengths.length; k++) {
    if (left <= lengths[k]) return points[k].map((v, i) => mix(v, points[k + 1][i], left / lengths[k]));
    left -= lengths[k];
  }
  return points[points.length - 1];
}
const flatRing = (r, material, x, y, z) => {
  const m = mesh(new T.TorusGeometry(r, 0.006, 8, 40), material, x, y, z, false);
  m.rotation.x = Math.PI / 2;
  return m;
};
// The electronics bench with a green work mat.
function lab(group) {
  room(group, { wall: '#e6e8ec', band: '#3f6f8f' });
  const top = bench(group, 2.2, 0.9),
    frame = mat('#f2f2ee', { roughness: 0.6 });
  group.add(box(1.7, 0.006, 0.8, mat('#2f6b55', { roughness: 0.9 }), -0.1, top + 0.003, 0), mesh(new T.PlaneGeometry(1, 0.8), glow('#d9f0ff'), -1.75, 1.9, -2.585, false), box(1.1, 0.05, 0.06, frame, -1.75, 2.32, -2.57), box(1.1, 0.05, 0.08, frame, -1.75, 1.48, -2.56), box(0.05, 0.85, 0.06, frame, -2.28, 1.9, -2.57), box(0.05, 0.85, 0.06, frame, -1.22, 1.9, -2.57));
  for (let k = 0; k < 5; k++) group.add(box(0.3, 0.2, 0.2, mat(['#3f6f8f', '#c9a25a', '#6b7378', '#b5562f', '#4f8f6f'][k], { roughness: 0.7 }), -0.2 + k * 0.42, 0.9 + (k % 2) * 0.0, -2.45), box(0.3, 0.02, 0.22, mat('#8a6a48', { roughness: 0.7 }), -0.2 + k * 0.42, 0.79, -2.45));
  return top;
}
// A 9 V battery standing on the mat.
function battery(group, x, top, z) {
  group.add(box(0.09, 0.15, 0.055, mat('#1f262b', { roughness: 0.5 }), x, top + 0.075, z), box(0.091, 0.05, 0.056, mat('#d7a23a', { metalness: 0.5, roughness: 0.4 }), x, top + 0.125, z), tube(0.012, 0.015, mat('#c5cbd0', { metalness: 0.9, roughness: 0.3 }), x - 0.022, top + 0.157, z), tube(0.015, 0.012, mat('#c5cbd0', { metalness: 0.9, roughness: 0.3 }), x + 0.022, top + 0.156, z));
}
// A resistor lying along x, with its colour bands.
function resistor(group, x, y, z, bands = ['#7a4a22', '#111111', '#c8321f', '#d7b23a']) {
  const body = tube(0.02, 0.1, mat('#d9c39a', { roughness: 0.5 }), x, y, z);
  body.rotation.z = Math.PI / 2;
  group.add(body);
  bands.forEach((tone, k) => {
    const band = tube(0.0206, 0.01, mat(tone, { roughness: 0.4 }), x - 0.03 + k * 0.018 + (k === 3 ? 0.012 : 0), y, z);
    band.rotation.z = Math.PI / 2;
    group.add(band);
  });
}
// An LED. light(u) sets how brightly it glows.
function led(group, x, y, z, tone, size = 0.028) {
  const lens = mat(tone, { roughness: 0.15, transparent: true, opacity: 0.85, emissive: tone, emissiveIntensity: 0 }),
    dome = ball(size, lens, x, y + size * 0.9, z);
  group.add(dome, tube(size, size * 0.9, lens, x, y + size * 0.45, z), tube(size * 1.15, 0.006, lens, x, y + 0.003, z));
  return (u) => (lens.emissiveIntensity = 1.5 * u);
}
// A microcontroller board lying on the mat.
function controller(group, x, top, z) {
  const chip = mat('#15191c', { roughness: 0.5 }),
    silver = mat('#c5cbd0', { metalness: 0.85, roughness: 0.3 });
  group.add(box(0.26, 0.012, 0.19, mat('#127a8a', { roughness: 0.5 }), x, top + 0.016, z), box(0.2, 0.022, 0.014, chip, x + 0.01, top + 0.033, z - 0.08), box(0.15, 0.022, 0.014, chip, x + 0.03, top + 0.033, z + 0.08), box(0.12, 0.016, 0.035, chip, x + 0.02, top + 0.03, z + 0.02), box(0.05, 0.04, 0.045, silver, x - 0.115, top + 0.042, z - 0.04), box(0.045, 0.04, 0.035, chip, x - 0.115, top + 0.042, z + 0.05));
  for (const [dx, dz] of [[-0.12, -0.085], [0.12, -0.085], [-0.12, 0.085], [0.12, 0.085]]) group.add(tube(0.006, 0.01, mat('#2b3338'), x + dx, top + 0.005, z + dz));
  return led(group, x + 0.085, top + 0.022, z - 0.03, '#ffb347', 0.008);
}

/* ---------- Workshop overview: a controller and three outputs ---------- */
function outputs(t) {
  const group = new T.Group(),
    top = lab(group),
    y = top + 0.02,
    face = makeMeter(group, -0.72, top, 0.1),
    red = mat('#c8321f', { roughness: 0.5 }),
    black = mat('#1d2125', { roughness: 0.6 }),
    xs = [0.22, 0.42, 0.62],
    lights = xs.map((x) => led(group, x, top + 0.03, -0.02, '#3fe07a', 0.045)),
    knob = tube(0.035, 0.03, mat('#2b3338', { roughness: 0.4 }), -0.5, top + 0.045, -0.12),
    pointer = box(0.006, 0.006, 0.03, glow('#ffffff'), 0, 0.016, -0.018),
    marks = [flatRing(0.2, glow(gold), -0.15, top + 0.012, 0.05), ...xs.map((x) => flatRing(0.075, glow(gold), x, top + 0.012, -0.02))];
  controller(group, -0.15, top, 0.05);
  knob.add(pointer);
  group.add(knob, ...marks, box(0.1, 0.03, 0.1, mat('#3f6f8f', { roughness: 0.5 }), -0.5, top + 0.015, -0.12), box(0.56, 0.03, 0.14, mat('#f1f3f4', { roughness: 0.5 }), 0.42, top + 0.015, -0.02));
  wire(group, mat('#e0b23a', { roughness: 0.5 }), [[-0.45, y, -0.12], [-0.36, y, -0.12], [-0.3, y + 0.02, -0.02], [-0.26, y + 0.02, -0.02]]);
  xs.forEach((x, k) => wire(group, k ? black : red, [[-0.03, y + 0.02, -0.03 + k * 0.03], [0.08, y, -0.12 - k * 0.03], [x, y, -0.12 - k * 0.03], [x, y, -0.07]]));
  const signal = (f) => {
    const { b, c } = phases(f);
    return c > 0 ? 100 : Math.round(100 * ease(b));
  };
  return {
    group,
    view: { from: [0.15, top + 1.0, 1.75], at: [-0.05, top + 0.08, 0] },
    update(f) {
      const { b, c } = phases(f),
        s = signal(f);
      lights.forEach((light, k) => light(s >= 25 * (k + 1) ? 1 : 0));
      knob.rotation.y = -(s / 100) * 4.2;
      marks.forEach((mark) => (mark.visible = b === 0 && c === 0));
      face.show(String(s), s >= 75 ? good : '#cfe6ee', t('signal %', 'සංඥාව %'));
    },
    hud(f) {
      const { b, c } = phases(f),
        s = signal(f),
        lit = Math.min(3, Math.floor(s / 25));
      return c > 0
        ? say(`3 ${t('outputs on', 'ප්‍රතිදාන සක්‍රියයි')}`, t('Count the lit indicators. Each represents a separate output state.', 'දැල්වෙන පහන් ගණන් කරන්න. එක් එක් පහන වෙනම ප්‍රතිදානයක් දක්වයි.'), good)
        : b > 0
          ? say(`${lit} ${t('on', 'සක්‍රියයි')}`, t('The controller activates additional outputs as the signal rises', 'සංඥාව වැඩි වන විට පාලකය තවත් ප්‍රතිදාන සක්‍රිය කරයි'))
          : say(t('Controller', 'පාලකය'), t('Find the controller and three indicator lights', 'පාලකය හා දර්ශක පහන් තුන බලන්න'));
    },
    labels(f) {
      const { b, c } = phases(f),
        first = 1 - Math.min(1, b * 4 + c);
      return [
        { at: [-0.15, top + 0.2, 0.05], text: t('Controller', 'පාලකය'), show: first, tone: gold },
        { at: [0.42, top + 0.22, -0.02], text: t('Indicator lights', 'දර්ශක පහන්'), show: first, tone: gold },
        { at: [-0.5, top + 0.16, -0.12], text: t('Input signal', 'ආදාන සංඥාව'), show: 1 },
        ...xs.map((x, k) => ({ at: [x, top + 0.18, -0.02], text: `≥ ${25 * (k + 1)} %`, show: 1 - first, tone: signal(f) >= 25 * (k + 1) ? good : '#ffffff' })),
      ];
    },
  };
}

/* ---------- 39 · A series resistor and LED circuit ---------- */
function series(t) {
  const group = new T.Group(),
    top = lab(group),
    y = top + 0.03,
    red = mat('#c8321f', { roughness: 0.5 }),
    black = mat('#1d2125', { roughness: 0.6 }),
    record = makeBoard(group, top, 0.72, -0.25, 0.44, 0.34, 0.44),
    amps = makeMeter(group, -0.1, top, 0.2),
    loop = [[-0.55, y, 0.02], [-0.55, y, -0.2], [0.3, y, -0.2], [0.3, y, 0.2], [-0.55, y, 0.2], [-0.55, y, 0.02]],
    light = led(group, 0.3, top + 0.03, 0, '#ff5a4a', 0.04),
    beads = Array.from({ length: 12 }, () => ball(0.012, glow('#ffe27a'), 0, 0, 0));
  battery(group, -0.55, top, 0.02);
  resistor(group, -0.12, y, -0.2);
  wire(group, red, [[-0.55, y, -0.02], [-0.55, y, -0.2], [-0.18, y, -0.2]]);
  wire(group, red, [[-0.06, y, -0.2], [0.3, y, -0.2], [0.3, y, -0.045]]);
  wire(group, black, [[0.3, y, 0.045], [0.3, y, 0.2], [0.05, y, 0.2]]);
  wire(group, black, [[-0.25, y, 0.2], [-0.55, y, 0.2], [-0.55, y, 0.06]]);
  group.add(...beads);
  return {
    group,
    view: { from: [0.35, top + 1.05, 1.9], at: [0.12, top + 0.12, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        on = a > 0.3 || b > 0 || c > 0;
      light(on ? 1 : 0);
      beads.forEach((bead, k) => {
        bead.visible = on;
        bead.position.set(...along(loop, time * 0.12 + k / 12));
      });
      amps.show(c > 0.3 ? '7.0' : on ? '-.-' : '0.0', c > 0.3 ? good : '#cfe6ee', 'mA');
      record(`s${on}${b > 0.3}${b > 0.7}${c > 0.3}`, (pen, w, h) =>
        rows(pen, w, h, t('Series circuit', 'ශ්‍රේණිගත පරිපථය'), [
          [t('Supply', 'සැපයුම'), on ? '9 V' : '—'],
          [t('LED', 'LED'), b > 0.3 || c > 0 ? '2 V' : '—'],
          [t('Resistor', 'ප්‍රතිරෝධකය'), b > 0.7 || c > 0 ? '7 V' : '—'],
          [t('Current', 'ධාරාව'), c > 0.3 ? '7 mA' : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.3
        ? say('I = 7 ÷ 1000 A = 7 mA', t('Use the resistor’s own voltage in I = V ÷ R', 'I = V ÷ R හි ප්‍රතිරෝධකයේම වෝල්ටීයතාව යොදන්න'), good)
        : b > 0.7 || c > 0
          ? say('9 − 2 = 7 V', t('The resistor has the rest of the supply voltage across it', 'සැපයුම් වෝල්ටීයතාවේ ඉතිරිය ප්‍රතිරෝධකය හරහා පවතී'))
          : b > 0
            ? say(t('Shared voltage', 'බෙදෙන වෝල්ටීයතාව'), t('In a series loop the LED and resistor share the supply voltage', 'ශ්‍රේණිගත පරිපථයක LED හා ප්‍රතිරෝධකය සැපයුම් වෝල්ටීයතාව බෙදා ගනී'))
            : say(t('One loop', 'එක් පුඩුවක්'), t('The same current flows through the resistor and the LED', 'ප්‍රතිරෝධකය හා LED හරහා එකම ධාරාව ගලයි'));
    },
    labels(f) {
      const { a, b, c } = phases(f),
        on = a > 0.3 || b > 0 || c > 0 ? 1 : 0;
      return [
        { at: [-0.55, top + 0.26, 0.02], text: '9 V', show: on, tone: gold },
        { at: [-0.12, top + 0.14, -0.2], text: b > 0.7 || c > 0 ? '1 kΩ · 7 V' : '1 kΩ', show: 1 },
        { at: [0.3, top + 0.2, 0], text: b > 0.3 || c > 0 ? 'LED · 2 V' : 'LED', show: 1 },
        { at: [-0.1, top + 0.22, 0.2], text: t('Ammeter', 'ඇමීටරය'), show: 1 - Math.min(1, c * 4), tone: gold },
      ];
    },
  };
}

/* ---------- 40 · Branch currents in a mixed LED circuit ---------- */
function branches(t) {
  const group = new T.Group(),
    top = lab(group),
    y = top + 0.03,
    red = mat('#c8321f', { roughness: 0.5 }),
    black = mat('#1d2125', { roughness: 0.6 }),
    record = makeBoard(group, top, 0.76, -0.26, 0.44, 0.3, 0.44),
    amps = makeMeter(group, -0.05, top, 0.27),
    j1 = [-0.3, y, -0.08],
    j2 = [0.35, y, -0.08],
    zs = [-0.25, 0.09],
    paths = zs.map((z) => [j1, [-0.3, y, z], [0.35, y, z], j2]),
    supply = [j2, [0.5, y, -0.08], [0.5, y, 0.27], [-0.6, y, 0.27], [-0.6, y, -0.08], j1],
    lights = zs.map((z, k) => led(group, 0.15, top + 0.03, z, k ? '#3fe07a' : '#ff5a4a', 0.036)),
    // More beads on a path stand for more current: 5, 2 and 7.
    flow = [5, 2, 7].map((n, k) => Array.from({ length: n }, () => ball(0.012, glow(k === 2 ? '#ffe27a' : k ? '#9af0b8' : '#ffb0a6'), 0, 0, 0))),
    nodes = [j1, j2].map((p) => ball(0.016, mat('#d7b23a', { metalness: 0.7, roughness: 0.3 }), ...p));
  battery(group, -0.6, top, 0.1);
  zs.forEach((z, k) => {
    resistor(group, -0.1, y, z, k ? ['#c8321f', '#c8321f', '#c8321f', '#d7b23a'] : ['#7a4a22', '#111111', '#c8321f', '#d7b23a']);
    wire(group, red, [j1, [-0.3, y, z], [-0.16, y, z]]);
    wire(group, red, [[-0.04, y, z], [0.11, y, z]]);
    wire(group, black, [[0.19, y, z], [0.35, y, z], j2]);
  });
  wire(group, black, [j2, [0.5, y, -0.08], [0.5, y, 0.27], [0.1, y, 0.27]]);
  wire(group, black, [[-0.2, y, 0.27], [-0.6, y, 0.27], [-0.6, y, 0.14]]);
  wire(group, red, [[-0.6, y, 0.06], [-0.6, y, -0.08], j1]);
  group.add(...flow.flat(), ...nodes);
  return {
    group,
    view: { from: [0.35, top + 1.1, 1.9], at: [0.12, top + 0.12, 0] },
    update(f, time) {
      const { a, b, c } = phases(f),
        on = a > 0.3 || b > 0 || c > 0;
      lights.forEach((light) => light(on ? 1 : 0));
      flow.forEach((set, k) =>
        set.forEach((bead, i) => {
          bead.visible = on;
          bead.position.set(...along(k === 2 ? supply : paths[k], (time * 0.1) / (k === 2 ? 3.2 : 1) + i / set.length));
        }),
      );
      amps.show(c > 0.3 ? '7.0' : on ? '-.-' : '0.0', c > 0.3 ? good : '#cfe6ee', 'mA');
      record(`m${b > 0.3}${b > 0.7}${c > 0.3}`, (pen, w, h) =>
        rows(pen, w, h, t('Branch currents', 'ශාඛා ධාරා'), [
          [`${t('Branch', 'ශාඛාව')} 1`, b > 0.3 || c > 0 ? '5 mA' : '—'],
          [`${t('Branch', 'ශාඛාව')} 2`, b > 0.7 || c > 0 ? '2 mA' : '—'],
          [t('Supply', 'සැපයුම'), c > 0.3 ? '7 mA' : '—', good],
        ]),
      );
    },
    hud(f) {
      const { b, c } = phases(f);
      return c > 0.3
        ? say('5 + 2 = 7 mA', t('The current entering a junction equals the total leaving it', 'සන්ධියකට ඇතුළු වන ධාරාව එයින් පිටවන මුළු ධාරාවට සමානය'), good)
        : b > 0 || c > 0
          ? say(t('Two branches', 'ශාඛා දෙකක්'), t('Current splits at the junction. Measure each branch.', 'සන්ධියේදී ධාරාව බෙදේ. එක් එක් ශාඛාව මනින්න.'))
          : say(t('Parallel branches', 'සමාන්තර ශාඛා'), t('Both branches connect across the same two junctions', 'ශාඛා දෙකම එකම සන්ධි දෙක හරහා සම්බන්ධ වේ'));
    },
    labels(f) {
      const { b, c } = phases(f);
      return [
        { at: [j1[0], top + 0.14, j1[2]], text: t('Junction', 'සන්ධිය'), show: 1 - Math.min(1, c * 4), tone: gold },
        { at: [-0.1, top + 0.1, zs[0]], text: '5 mA', show: b > 0.3 || c > 0 ? 1 : 0 },
        { at: [-0.1, top + 0.1, zs[1]], text: '2 mA', show: b > 0.7 || c > 0 ? 1 : 0 },
        { at: [0.32, top + 0.12, 0.3], text: c > 0.3 ? '7 mA' : t('Supply current', 'සැපයුම් ධාරාව'), show: 1, tone: c > 0.3 ? good : gold },
      ];
    },
  };
}

/* ---------- 41 · Automatic irrigation with a threshold ---------- */
function irrigation(t) {
  const group = new T.Group(),
    top = lab(group),
    y = top + 0.03,
    record = makeBoard(group, top, 0.1, -0.3, 0.52, 0.34, 0.5),
    px = -0.62,
    soil = mat('#8a6a4a', { roughness: 1 }),
    dry = new T.Color('#a58464'),
    damp = new T.Color('#5a4030'),
    green = mat('#4f9a3f', { roughness: 0.7 }),
    tub = vessel(0.13, 0.15, '#49b4cf', 0.75, 0.45),
    hose = mat('#dfe6ea', { roughness: 0.2, transparent: true, opacity: 0.75 }),
    drops = Array.from({ length: 5 }, () => ball(0.01, glow('#bfeaff'), px + 0.07, 0, 0)),
    pumpLamp = led(group, 0.3, top + 0.045, 0.14, '#3fe07a', 0.012),
    boardLamp = controller(group, -0.08, top, 0.14),
    readings = [42, 30, 24];
  tub.position.set(0.62, top, 0.02);
  tub.children.forEach((part) => (part.material.depthWrite = false));
  // Pot, plant, moisture probe, relay module, pump in the tub and the delivery tube.
  group.add(tube(0.085, 0.17, mat('#b5623a', { roughness: 0.8 }), px, top + 0.085, 0, 0.12), tube(0.11, 0.012, soil, px, top + 0.166, 0), tube(0.008, 0.2, green, px - 0.02, top + 0.27, -0.02), tub, ...drops, box(0.035, 0.05, 0.012, mat('#15191c', { roughness: 0.5 }), px + 0.02, top + 0.22, 0.06), box(0.008, 0.08, 0.004, mat('#d7b23a', { metalness: 0.7, roughness: 0.3 }), px + 0.01, top + 0.16, 0.06), box(0.008, 0.08, 0.004, mat('#d7b23a', { metalness: 0.7, roughness: 0.3 }), px + 0.03, top + 0.16, 0.06), box(0.1, 0.035, 0.08, mat('#2f5fc0', { roughness: 0.5 }), 0.26, top + 0.023, 0.14), box(0.04, 0.03, 0.04, mat('#1f8fd0', { roughness: 0.4 }), 0.24, top + 0.055, 0.14), box(0.06, 0.06, 0.06, mat('#15191c', { roughness: 0.5 }), 0.62, top + 0.04, 0.02));
  for (let k = 0; k < 6; k++) {
    const leaf = ball(0.05, green, px - 0.02 + Math.cos(k * 1.05) * 0.06, top + 0.25 + k * 0.022, -0.02 + Math.sin(k * 1.05) * 0.06);
    leaf.scale.set(1, 0.22, 0.5);
    leaf.rotation.y = -k * 1.05;
    group.add(leaf);
  }
  wire(group, hose, [[0.62, top + 0.07, 0.02], [0.62, top + 0.36, 0.02], [px + 0.07, top + 0.36, 0], [px + 0.07, top + 0.27, 0]], 0.01);
  wire(group, mat('#e0b23a', { roughness: 0.5 }), [[px + 0.02, top + 0.245, 0.06], [px + 0.14, y, 0.14], [-0.21, y, 0.14]]);
  wire(group, mat('#c8321f', { roughness: 0.5 }), [[0.05, y, 0.14], [0.21, y, 0.14]]);
  wire(group, mat('#1d2125', { roughness: 0.6 }), [[0.31, y, 0.14], [0.45, y, 0.14], [0.52, top + 0.17, 0.06], [0.6, top + 0.07, 0.03]]);
  const state = (f) => {
    const { a, b, c } = phases(f),
      k = c > 0 ? 2 : b > 0 ? 1 : 0,
      u = [a, b, c][k];
    return { k, u, value: readings[k], tested: u > 0.4, on: k === 2 && u > 0.4, c };
  };
  return {
    group,
    view: { from: [0.3, top + 1.05, 2.0], at: [0, top + 0.2, 0] },
    update(f, time) {
      const s = state(f);
      soil.color.copy(dry).lerp(damp, s.on ? mix(0.1, 1, seg(s.c, 0.5, 1)) : [0.8, 0.45, 0.1][s.k]);
      drops.forEach((drop, k) => {
        const fall = (time * 1.4 + k / 5) % 1;
        drop.visible = s.on;
        drop.position.y = mix(top + 0.27, top + 0.175, fall * fall);
      });
      pumpLamp(s.on ? 1 : 0);
      boardLamp(s.on ? 1 : 0.15);
      tub.fill(s.on ? mix(0.75, 0.6, seg(s.c, 0.4, 1)) : 0.75);
      record(`r${s.k}${s.tested}`, (pen, w, h) =>
        rows(pen, w, h, t('if (moisture < 30) pump ON', 'if (තෙතමනය < 30) පොම්පය ON'), [
          [t('Moisture', 'තෙතමනය'), `${s.value} %`],
          [t('Threshold', 'සීමාව'), '30 %'],
          [`${s.value} < 30 ?`, s.tested ? (s.k === 2 ? t('yes', 'ඔව්') : t('no', 'නැත')) : '—', s.k === 2 ? good : bad],
          [t('Pump', 'පොම්පය'), s.tested ? (s.on ? 'ON' : 'OFF') : '—', s.on ? good : '#ffffff'],
        ]),
      );
    },
    hud(f) {
      const s = state(f);
      return s.k === 2
        ? say(s.on ? t('24 % → pump runs', '24 % → පොම්පය ක්‍රියා කරයි') : '24 %', t('24 is below the threshold, so the output switches on', '24 සීමාවට වඩා අඩු බැවින් ප්‍රතිදානය සක්‍රිය වේ'), good)
        : s.k === 1
          ? say(s.tested ? t('30 % → pump stays off', '30 % → පොම්පය නවතී') : '30 %', t('Exactly 30 is not below 30. The strict comparison fails.', 'හරියටම 30, 30 ට වඩා අඩු නොවේ. දැඩි සැසඳීම අසත්‍ය වේ.'))
          : say(s.tested ? t('42 % → pump stays off', '42 % → පොම්පය නවතී') : '42 %', t('The controller reads the sensor and compares it with the threshold', 'පාලකය සංවේදකය කියවා සීමාව සමඟ සසඳයි'));
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [px + 0.02, top + 0.34, 0.08], text: `${t('Sensor', 'සංවේදකය')} · ${s.value} %`, show: 1, tone: gold },
        { at: [-0.08, top + 0.14, 0.14], text: t('Controller', 'පාලකය'), show: s.k === 0 ? 1 : 0 },
        { at: [0.26, top + 0.14, 0.14], text: t('Relay', 'රිලේය'), show: s.k === 0 ? 1 : 0 },
        { at: [0.62, top + 0.24, 0.02], text: s.on ? t('Pump ON', 'පොම්පය ON') : t('Pump OFF', 'පොම්පය OFF'), show: 1, tone: s.on ? good : '#ffffff' },
      ];
    },
  };
}

export const smartWorld = (job, t) => ({ 39: series, 40: branches, 41: irrigation })[job]?.(t) || outputs(t);
// Step captions for each practical, in English and Sinhala.
smartWorld.steps = {
  39: [
    'Connect the battery, resistor and LED in one loop. The same current flows through each part.~බැටරිය, ප්‍රතිරෝධකය හා LED එක් පුඩුවක සම්බන්ධ කරන්න. එක් එක් කොටස හරහා එකම ධාරාව ගලයි.',
    'The LED and the resistor share the supply voltage: 9 − 2 = 7 V across the resistor.~LED හා ප්‍රතිරෝධකය සැපයුම් වෝල්ටීයතාව බෙදා ගනී: ප්‍රතිරෝධකය හරහා 9 − 2 = 7 V.',
    'Use the resistor’s own voltage in I = V ÷ R to find the current.~ධාරාව සෙවීමට I = V ÷ R හි ප්‍රතිරෝධකයේම වෝල්ටීයතාව යොදන්න.',
  ],
  40: [
    'Two branches connect across the same pair of junctions.~ශාඛා දෙකක් එකම සන්ධි යුගල හරහා සම්බන්ධ වේ.',
    'The current splits at the junction. Measure the current in each branch.~සන්ධියේදී ධාරාව බෙදේ. එක් එක් ශාඛාවේ ධාරාව මනින්න.',
    'Charge is conserved: the supply current equals the sum of the branch currents.~ආරෝපණය සංස්ථිතික වේ: සැපයුම් ධාරාව ශාඛා ධාරාවල එකතුවට සමානය.',
  ],
  41: [
    'The controller reads the moisture sensor and compares it with the threshold. 42 % is not below 30 %.~පාලකය තෙතමන සංවේදකය කියවා සීමාව සමඟ සසඳයි. 42 %, 30 % ට වඩා අඩු නොවේ.',
    'At exactly 30 % the strict comparison is false, so the pump stays off.~හරියටම 30 % දී දැඩි සැසඳීම අසත්‍ය බැවින් පොම්පය නවතී.',
    'At 24 % the reading is below the threshold. The relay switches the pump on.~24 % දී පාඨාංකය සීමාවට වඩා අඩුය. රිලේය පොම්පය ක්‍රියාත්මක කරයි.',
  ],
};
