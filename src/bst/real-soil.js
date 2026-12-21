// Workshop 1 · Soil & weather, as realistic 3D scenes.
// The figures match the worked examples in soil-scenes.js.
import * as T from 'three';
import { seg, ease, mix, at } from './scene-kit.js';
import { mat, mesh, box, tube, ball, paint, room, bench, field, trees, vessel, sign, screen } from './real-kit.js';

const rnd = (k, s = 1) => {
  const v = Math.sin(k * 12.9898 + s * 78.233) * 43758.5453;
  return v - Math.floor(v);
};
const steel = () => mat('#b9c1c6', { metalness: 0.85, roughness: 0.3 });
const good = '#7dffd0',
  bad = '#ff8f73';

/* ---------- Workshop overview: soil beds and a weather mast ---------- */
function station(t) {
  const group = new T.Group();
  trees(group, field(group, null, (x, z) => (Math.abs(z - 0.2) < 0.32 && Math.abs(x) < 1.4) || (Math.abs(x + 2) < 0.3 && Math.abs(z + 0.7) < 0.25)));
  const soils = ['#4a3324', '#8a4f30', '#b3946a'],
    spots = [-0.95, 0, 0.95],
    leafy = mat('#4f9a3d', { roughness: 0.8 }),
    round = new T.SphereGeometry(1, 16, 12);
  spots.forEach((x, i) => {
    group.add(box(0.8, 0.16, 0.55, mat('#8a5c34', { roughness: 0.9 }), x, 0.08, 0.2), box(0.74, 0.03, 0.49, mat(soils[i], { roughness: 1 }), x, 0.17, 0.2));
    for (let k = 0; k < 40; k++) {
      const clod = mesh(round, mat(soils[i], { roughness: 1 }), x - 0.34 + rnd(k, i) * 0.68, 0.185, -0.02 + rnd(k, i + 5) * 0.44);
      clod.scale.setScalar(0.012 + rnd(k, i + 9) * 0.012);
      group.add(clod);
    }
    for (let k = 0; k < 3; k++) {
      const tall = 0.14 + i * 0.04 + k * 0.02,
        px = x - 0.24 + k * 0.24;
      group.add(tube(0.006, tall, leafy, px, 0.185 + tall / 2, 0.08));
      for (const side of [-1, 1]) {
        const leaf = mesh(round, leafy, px + side * 0.035, 0.185 + tall * (side > 0 ? 0.85 : 0.6), 0.08);
        leaf.scale.set(0.04, 0.008, 0.02);
        leaf.rotation.z = side * 0.5;
        group.add(leaf);
      }
    }
  });
  const beam = mesh(new T.PlaneGeometry(0.86, 0.6), new T.MeshBasicMaterial({ color: '#ffd166', transparent: true, opacity: 0.3, depthWrite: false }), 0, 0.2, 0.2, false);
  beam.rotation.x = -Math.PI / 2;
  group.add(beam);
  // Soil meter: a probe in bed B and a handheld unit on a post.
  const probe = new T.Group(),
    display = paint(256, 160, () => {}),
    unit = new T.Group();
  probe.add(tube(0.007, 0.34, steel(), 0, 0.17, 0), tube(0.014, 0.05, mat('#1c7a72'), 0, 0.36, 0));
  probe.position.set(0.02, 0.2, 0.32);
  unit.add(box(0.2, 0.26, 0.05, mat('#1c7a72', { roughness: 0.5 }), 0, 0, 0), mesh(new T.PlaneGeometry(0.16, 0.1), new T.MeshBasicMaterial({ map: display }), 0, 0.05, 0.026, false));
  unit.position.set(0.46, 0.62, 0.62);
  unit.rotation.x = -0.35;
  group.add(probe, unit, tube(0.012, 0.5, mat('#3a4a50'), 0.46, 0.25, 0.6));
  let shown = -1;
  const meter = (value, live) => {
    const key = live ? Math.round(value * 10) : -2;
    if (key === shown) return;
    shown = key;
    display.redraw((pen, w, h) => {
      pen.fillStyle = '#07161c';
      pen.fillRect(0, 0, w, h);
      pen.fillStyle = good;
      pen.textAlign = 'center';
      pen.font = '800 54px system-ui, sans-serif';
      pen.fillText(live ? `pH ${value.toFixed(1)}` : 'pH —', w / 2, 66);
      pen.fillStyle = '#16393b';
      pen.fillRect(28, 96, 200, 22);
      pen.fillStyle = good;
      pen.fillRect(28, 96, (200 * value) / 14, 22);
      pen.fillStyle = '#cfe6ee';
      pen.font = '600 20px system-ui, sans-serif';
      ['0', '7', '14'].forEach((mark, k) => pen.fillText(mark, 28 + k * 100, 146));
    });
  };
  // Weather mast with a cup anemometer and vane, a rain gauge and an instrument shelter.
  const white = mat('#f3f1ea', { roughness: 0.6 }),
    rotor = new T.Group();
  for (let k = 0; k < 3; k++) {
    const arm = new T.Group(),
      cup = mesh(new T.SphereGeometry(0.05, 20, 12, 0, Math.PI), mat('#f0b53a', { roughness: 0.4, side: T.DoubleSide }), 0.2, 0, 0);
    const rod = tube(0.005, 0.2, steel(), 0.1, 0, 0);
    rod.rotation.z = Math.PI / 2;
    arm.add(rod, cup);
    arm.rotation.y = (k * Math.PI * 2) / 3;
    rotor.add(arm);
  }
  rotor.position.set(1.6, 1.45, -0.9);
  const vane = new T.Group();
  vane.add(box(0.3, 0.008, 0.008, steel(), 0, 0, 0), box(0.1, 0.07, 0.004, mat('#d6402f'), -0.13, 0, 0));
  vane.position.set(1.6, 1.2, -0.9);
  group.add(tube(0.02, 1.45, white, 1.6, 0.725, -0.9), rotor, vane, tube(0.07, 0.3, steel(), 2.3, 0.45, 0.1), tube(0.012, 0.3, mat('#3a4a50'), 2.3, 0.15, 0.1));
  const shelter = new T.Group();
  for (let k = 0; k < 6; k++) shelter.add(box(0.42, 0.012, 0.34, white, 0, 0.92 + k * 0.045, 0));
  shelter.add(box(0.38, 0.28, 0.3, white, 0, 1.03, 0), box(0.5, 0.03, 0.42, white, 0, 1.2, 0));
  for (const x of [-0.17, 0.17]) for (const z of [-0.13, 0.13]) shelter.add(box(0.03, 0.9, 0.03, white, x, 0.45, z));
  shelter.position.set(-2, 0, -0.7);
  group.add(shelter);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2);
    return { a, b, c, reading: 6.4 * ease(seg(b, 0.35, 1)), wind: 12 * ease(c), live: b > 0.35 || c > 0 };
  };
  let spin = 0,
    last = 0;
  return {
    group,
    sky: '#c4d9e8',
    view: { from: [0.7, 1.7, 3.7], at: [0.25, 0.6, 0] },
    update(f, time) {
      const s = state(f);
      beam.visible = s.b === 0 && s.c === 0;
      beam.position.x = mix(-0.95, 0.95, ease(s.a));
      probe.position.y = mix(0.42, 0.1, ease(seg(s.b, 0, 0.35)));
      meter(s.c > 0 ? 6.4 : s.reading, s.live);
      spin += Math.min(0.1, time - last) * (1.2 + 9 * s.c * s.c);
      last = time;
      rotor.rotation.y = spin;
      vane.rotation.y = 0.5 + 0.12 * Math.sin(time * 1.3);
    },
    hud(f) {
      const s = state(f);
      return `<span>${t('Soil', 'පස')} · <b style="font-size:1.25em">${s.b >= 1 || s.c > 0 ? 'pH 6.4' : '—'}</b></span><span>${t('Weather', 'කාලගුණය')} · <b style="font-size:1.25em">${s.c > 0 ? s.wind.toFixed(0) + ' km/h' : '—'}</b></span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        ...spots.map((x, i) => ({ at: [x, 0.5 + i * 0.04, 0.2], text: t('Bed ', 'පාත්තිය ') + 'ABC'[i], show: 1 - s.b * 3 })),
        { at: [0.46, 0.84, 0.62], text: t('Soil meter', 'පාංශු මානය'), show: s.b * 3 * (1 - s.c * 3), tone: good },
        { at: [1.6, 1.62, -0.9], text: t('Wind sensor', 'සුළං සංවේදකය'), show: s.c * 3, tone: '#ffd166' },
        { at: [2.3, 0.72, 0.1], text: t('Rain gauge', 'වර්ෂාමානය'), show: s.c * 3 },
      ];
    },
  };
}

/* ---------- 1 · Is the soil suitable? pH and EC of three plots ---------- */
const plots = [
  ['A', 6.0, 1.0],
  ['B', 7.6, 0.8],
  ['C', 5.8, 2.8],
];
function suitability(t) {
  const group = new T.Group();
  room(group);
  const top = bench(group),
    spots = [-0.45, 0, 0.45],
    screens = [],
    lamps = [];
  spots.forEach((x, i) => {
    const jar = vessel(0.06, 0.15, ['#9a7a55', '#a88a66', '#8d6c48'][i], 0.7, 0.92);
    jar.position.set(x, top, -0.05);
    group.add(jar, tube(0.055, 0.025, mat(['#4a3324', '#5b4230', '#3f2a1c'][i], { roughness: 1 }), x, top + 0.02, -0.05));
    const face = screen(),
      panel = new T.Group(),
      lamp = new T.MeshStandardMaterial({ color: '#40464b', emissive: '#000000', emissiveIntensity: 2 });
    panel.add(box(0.2, 0.12, 0.02, mat('#1d2a31', { roughness: 0.5 }), 0, 0, 0), mesh(new T.PlaneGeometry(0.18, 0.09), new T.MeshBasicMaterial({ map: face }), 0, 0, 0.011, false), ball(0.014, lamp, 0.075, 0.085, 0));
    panel.position.set(x, top + 0.07, 0.24);
    panel.rotation.x = -0.45;
    group.add(panel);
    screens.push(face);
    lamps.push(lamp);
  });
  // Crop limits on a card at the back of the bench.
  const card = sign(0.8, 0.2, (pen, w, h) => {
    pen.fillStyle = '#fdf8ea';
    pen.fillRect(0, 0, w, h);
    pen.fillStyle = '#12393f';
    pen.textAlign = 'center';
    pen.font = '700 50px system-ui, sans-serif';
    pen.fillText(t('This crop needs', 'මෙම බෝගයට අවශ්‍ය'), w / 2, 92);
    pen.font = '800 54px system-ui, sans-serif';
    pen.fillStyle = '#0b6b5f';
    pen.fillText('pH 5.5 – 6.5   ·   EC < 1.5 mS/cm', w / 2, 190);
  }, 1024);
  card.position.set(0, top + 0.34, -0.3);
  group.add(card, box(0.84, 0.24, 0.01, mat('#7b5230'), 0, top + 0.34, -0.31));
  // Handheld probe.
  const probe = new T.Group(),
    tip = mat('#3da5e0', { roughness: 0.3 });
  probe.add(tube(0.006, 0.2, steel(), 0, 0.1, 0), ball(0.011, tip, 0, 0, 0), tube(0.02, 0.09, mat('#232d34'), 0, 0.245, 0));
  group.add(probe);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      u = b > 0 ? b : a,
      slot = Math.min(2, Math.floor(u * 3)),
      part = u * 3 - slot;
    return { a, b, c, slot, part, ec: b > 0 || c > 0 };
  };
  return {
    group,
    view: { from: [0.55, 1.5, 1.75], at: [0, 0.88, 0] },
    update(f) {
      const s = state(f),
        dip = s.c > 0 ? 0 : seg(s.part, 0, 0.2) - seg(s.part, 0.6, 0.8),
        x = s.c > 0 ? 0.75 : mix(spots[s.slot], spots[Math.min(2, s.slot + 1)], ease(seg(s.part, 0.8, 1)));
      probe.position.set(x, top + mix(0.3, 0.06, ease(dip)), -0.05);
      tip.color.set(s.ec ? '#f0b53a' : '#3da5e0');
      plots.forEach(([, ph, ec], i) => {
        const hasPh = s.ec || s.a * 3 > i + 0.4,
          hasEc = s.c > 0 || (s.b > 0 && s.b * 3 > i + 0.4),
          judged = s.c * 3 > i + 0.3,
          pass = ph >= 5.5 && ph <= 6.5 && ec < 1.5;
        screens[i].show(hasPh ? `pH ${ph.toFixed(1)}` : 'pH —', judged ? (pass ? good : bad) : '#e8f4f8', hasEc ? `EC ${ec.toFixed(1)} mS/cm` : 'EC —');
        lamps[i].emissive.set(judged ? (pass ? '#22ff9a' : '#ff3b2f') : '#000000');
      });
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.7
        ? `<b style="color:${good}">${t('Plot A', 'A බිම් කොටස')}</b><span>${t('the only one inside both limits', 'සීමා දෙකම තුළ ඇති එකම එක')}</span>`
        : `<b>${s.c > 0 ? t('Compare', 'සසඳන්න') : s.ec ? 'EC' : 'pH'}</b><span>${s.c > 0 ? t('each reading with the crop limits', 'එක් එක් පාඨාංකය බෝග සීමා සමඟ') : s.ec ? t('dissolved salts', 'ද්‍රාවිත ලවණ') : t('how acidic the soil is', 'පස කොතරම් ආම්ලිකද')}</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        ...spots.map((x, i) => ({ at: [x, top + 0.24, -0.05], text: t('Plot ', 'බිම් කොටස ') + plots[i][0], show: 1 })),
        { at: [-0.0, top + 0.5, -0.3], text: t('Crop limits', 'බෝග සීමා'), show: s.c * 3, tone: '#ffd166' },
      ];
    },
  };
}

/* ---------- 2 · Calibrate and use a pH meter ---------- */
function calibrate(t) {
  const group = new T.Group();
  room(group, { wall: '#dcd6c8', band: '#7c8f9c' });
  const top = bench(group),
    spots = [-0.5, -0.18, 0.14],
    liquids = ['#3fb6c8', '#cfeaf5', '#8d6c48'];
  spots.forEach((x, i) => {
    const jar = vessel(0.055, 0.14, liquids[i], 0.7, i === 1 ? 0.35 : 0.8);
    jar.position.set(x, top, 0);
    group.add(jar);
  });
  group.add(tube(0.05, 0.022, mat('#3f2a1c', { roughness: 1 }), spots[2], top + 0.018, 0));
  // Meter with a tilted screen and a calibration knob.
  const face = screen(),
    knob = tube(0.022, 0.02, mat('#d7a437', { metalness: 0.5, roughness: 0.4 }), 0.66, top + 0.105, 0.04),
    panel = mesh(new T.PlaneGeometry(0.2, 0.1), new T.MeshBasicMaterial({ map: face }), 0.5, top + 0.1, 0.105, false);
  panel.rotation.x = -0.6;
  group.add(box(0.36, 0.09, 0.22, mat('#232d34', { roughness: 0.5 }), 0.55, top + 0.045, 0), box(0.24, 0.02, 0.13, mat('#10181d'), 0.5, top + 0.095, 0.085), panel, knob, box(0.004, 0.014, 0.02, mat('#10181d'), 0.66, top + 0.118, 0.04));
  panel.position.set(0.5, top + 0.118, 0.09);
  // Electrode on a stand arm.
  const electrode = new T.Group();
  electrode.add(tube(0.008, 0.2, mat('#e8f4f8', { roughness: 0.1, transparent: true, opacity: 0.75 }), 0, 0.1, 0), ball(0.012, mat('#9fd8ef', { roughness: 0.1 }), 0, 0, 0), tube(0.014, 0.05, mat('#232d34'), 0, 0.225, 0));
  group.add(electrode);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      x = c > 0 ? mix(mix(spots[0], spots[1], ease(seg(c, 0.15, 0.3))), spots[2], ease(seg(c, 0.5, 0.65))) : spots[0],
      dip = c > 0 ? 1 - seg(c, 0, 0.15) + seg(c, 0.3, 0.38) - seg(c, 0.42, 0.5) + seg(c, 0.65, 0.75) : seg(a, 0, 0.3) + (b > 0 ? 1 : 0),
      value = c > 0.75 ? mix(6.5, 5.8, ease(seg(c, 0.75, 0.95))) : c > 0.12 ? null : b > 0 ? mix(7.3, 7.0, ease(seg(b, 0.2, 0.8))) : a > 0.35 ? 7.3 : null;
    return { a, b, c, x, dip: Math.min(1, dip), value };
  };
  return {
    group,
    view: { from: [0.75, 1.45, 1.6], at: [0.1, 0.88, 0] },
    update(f) {
      const s = state(f);
      electrode.position.set(s.x, top + mix(0.26, 0.05, ease(s.dip)), 0);
      knob.rotation.y = -2.2 * ease(seg(s.b, 0.2, 0.8));
      face.show(s.value === null ? '-.--' : s.value.toFixed(2), s.b >= 0.8 || s.c > 0 ? good : s.value === null ? '#cfe6ee' : bad, 'pH');
    },
    hud(f) {
      const s = state(f),
        text =
          s.c > 0.95
            ? [t('Soil pH 5.80', 'පසේ pH 5.80'), t('steady reading', 'ස්ථාවර පාඨාංකය'), good]
            : s.c > 0
              ? [t('Rinse, then measure', 'සෝදා, පසුව මනින්න'), t('wait for a steady reading', 'ස්ථාවර පාඨාංකයක් තෙක් රැඳෙන්න'), '#ffffff']
              : s.b >= 0.8
                ? [t('Calibrated', 'ක්‍රමාංකනය කළා'), t('the meter now shows 7.00 in the buffer', 'මානය දැන් බෆරයේදී 7.00 පෙන්වයි'), good]
                : s.b > 0
                  ? [t('Calibrating…', 'ක්‍රමාංකනය වෙමින්…'), t('turn the knob to match the label', 'ලේබලයට ගැළපෙන තෙක් බොත්තම කරකවන්න'), '#ffffff']
                  : [t('Reads 7.30', '7.30 පෙන්වයි'), t('0.30 too high in the 7.00 buffer', '7.00 බෆරයේදී 0.30ක් වැඩියි'), bad];
      return `<b style="color:${text[2]}">${text[0]}</b><span>${text[1]}</span>`;
    },
    labels() {
      return [
        { at: [spots[0], top + 0.21, 0.06], text: t('Buffer pH 7.00', 'බෆරය pH 7.00'), show: 1, tone: '#8fe6f2' },
        { at: [spots[1], top + 0.21, 0.06], text: t('Rinse water', 'සේදුම් ජලය'), show: 1 },
        { at: [spots[2], top + 0.21, 0.06], text: t('Soil sample', 'පස් නියැදිය'), show: 1, tone: '#e6c79a' },
      ];
    },
  };
}

/* ---------- 3 · Soil colour with a Munsell chart ---------- */
const values = [8, 7, 6, 5, 4, 3],
  chromas = [1, 2, 3, 4, 6, 8];
const chip = (value, chroma) => `hsl(${Math.round(33 - chroma * 0.6)}, ${Math.round(Math.min(88, chroma * 9.5))}%, ${value * 10 - 3}%)`;
function munsell(t) {
  const group = new T.Group();
  room(group);
  const top = bench(group),
    chart = new T.Group(),
    // Chip centres on the page, in metres from its middle.
    place = (value, chroma) => [-0.15 + chromas.indexOf(chroma) * 0.066, 0.2 - values.indexOf(value) * 0.074],
    page = sign(
      0.52,
      0.64,
      (pen, w, h) => {
        const sx = w / 0.52,
          cx = (x) => w / 2 + x * sx,
          cy = (y) => h / 2 - y * sx;
        pen.fillStyle = '#fbf7ee';
        pen.fillRect(0, 0, w, h);
        pen.fillStyle = '#12393f';
        pen.textAlign = 'center';
        pen.font = `800 ${0.04 * sx}px system-ui, sans-serif`;
        pen.fillText('10YR', cx(0.015), cy(0.262));
        pen.font = `600 ${0.022 * sx}px system-ui, sans-serif`;
        for (const value of values) {
          pen.fillText(value + '/', cx(-0.215), cy(place(value, 1)[1]) + 0.008 * sx);
          for (const chroma of chromas) {
            const [x, y] = place(value, chroma);
            pen.fillStyle = chip(value, chroma);
            pen.fillRect(cx(x - 0.027), cy(y + 0.03), 0.054 * sx, 0.06 * sx);
            pen.fillStyle = '#12393f';
          }
        }
        for (const chroma of chromas) pen.fillText('/' + chroma, cx(place(8, chroma)[0]), cy(-0.225));
        pen.fillText(t('value ↑', 'අගය ↑'), cx(-0.2), cy(-0.262));
        pen.fillText(t('chroma →', 'වර්ණතාව →'), cx(0.1), cy(-0.262));
      },
      1024,
    );
  const frame = mesh(new T.RingGeometry(0.036, 0.044, 4, 1, Math.PI / 4), new T.MeshBasicMaterial({ color: '#00d6a4' }), 0, 0, 0.004, false),
    soil = mat(chip(6, 4), { roughness: 1 }),
    sample = new T.Group(),
    drop = ball(0.008, mat('#6fc8f0', { roughness: 0.05, transparent: true, opacity: 0.85 }), 0, 0, 0);
  sample.add(tube(0.021, 0.006, mat('#f3f1ea', { roughness: 0.4 }), 0, 0, 0), tube(0.018, 0.006, soil, 0, 0, 0.004));
  sample.children.forEach((part) => (part.rotation.x = Math.PI / 2));
  chart.add(box(0.56, 0.68, 0.012, mat('#3a2a1c'), 0, 0, -0.008), page, frame, sample, drop);
  chart.position.set(0, top + 0.36, -0.05);
  chart.rotation.x = -0.32;
  group.add(chart, box(0.3, 0.3, 0.02, mat('#5b4230'), 0, top + 0.14, -0.2));
  const rest = [0.3, -0.26],
    state = (f) => {
      const a = at(f, 0),
        b = at(f, 1),
        c = at(f, 2),
        dry = place(6, 4),
        near = place(6, 2),
        moist = place(4, 4),
        go = (from, to, u) => [mix(from[0], to[0], ease(u)), mix(from[1], to[1], ease(u))],
        spot = c > 0 ? go([dry[0], dry[1] - 0.018], [moist[0], moist[1] - 0.018], seg(c, 0.45, 0.8)) : b > 0 ? go(go(rest, [near[0], near[1] - 0.018], seg(b, 0, 0.4)), [dry[0], dry[1] - 0.018], seg(b, 0.5, 0.8)) : rest;
      return { a, b, c, spot, wet: ease(seg(c, 0.1, 0.4)), match: c > 0.8 ? moist : c === 0 && b > 0.8 ? dry : c > 0 && c < 0.1 ? dry : null };
    };
  return {
    group,
    view: { from: [0.45, 1.5, 1.5], at: [0, 1.05, 0] },
    update(f, time) {
      const s = state(f);
      sample.position.set(s.spot[0], s.spot[1], 0.012);
      soil.color.set(chip(6, 4)).lerp(new T.Color(chip(4, 4)), s.wet);
      frame.visible = !!s.match;
      if (s.match) frame.position.set(s.match[0], s.match[1], 0.004 + 0.001 * Math.sin(time * 5));
      drop.visible = s.c > 0 && s.c < 0.35;
      drop.position.set(s.spot[0], s.spot[1] + 0.02, 0.1 - 0.085 * ((s.c * 9) % 1));
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.8
        ? `<b style="color:${good}">10YR 4/4</b><span>${t('moist soil', 'තෙත් පස')} · ${t('dry it was 10YR 6/4', 'වියළිව 10YR 6/4')}</span>`
        : s.c > 0
          ? `<b>${t('Moisten', 'තෙමන්න')}</b><span>${t('the soil turns darker, so match again', 'පස අඳුරු වන බැවින් නැවත ගළපන්න')}</span>`
          : s.b > 0.8
            ? `<b style="color:${good}">10YR 6/4</b><span>${t('dry soil', 'වියළි පස')}</span>`
            : s.b > 0
              ? `<b>${t('Match', 'ගළපන්න')}</b><span>${t('hold the soil beside the chips', 'පස වර්ණ කොටු අසල තබන්න')}</span>`
              : `<b>10YR</b><span>${t('one hue on each page', 'එක් පිටුවක එක් වර්ණයක්')}</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [-0.34, top + 0.42, 0], text: t('Value: light to dark', 'අගය: දීප්ත සිට අඳුරු'), show: (1 - s.b * 3) * seg(s.a, 0.2, 0.4) },
        { at: [0.05, top + 0.1, 0.1], text: t('Chroma: weak to strong', 'වර්ණතාව: දුර්වල සිට ප්‍රබල'), show: (1 - s.b * 3) * seg(s.a, 0.5, 0.7) },
        { at: [0.32, top + 0.18, 0.05], text: t('Soil sample', 'පස් නියැදිය'), show: 1 - s.b * 4, tone: '#e6c79a' },
      ];
    },
  };
}

/* ---------- 4 · Particle density of soil ---------- */
function density(t) {
  const group = new T.Group();
  room(group, { wall: '#dcd6c8', band: '#7c8f9c' });
  const top = bench(group),
    face = screen(),
    panel = mesh(new T.PlaneGeometry(0.16, 0.07), new T.MeshBasicMaterial({ map: face }), -0.45, top + 0.066, 0.152, false);
  panel.rotation.x = -0.5;
  // Balance.
  group.add(box(0.3, 0.06, 0.26, mat('#e9edf0', { roughness: 0.4 }), -0.45, top + 0.03, 0), box(0.2, 0.03, 0.06, mat('#232d34'), -0.45, top + 0.04, 0.135), panel, tube(0.1, 0.012, steel(), -0.45, top + 0.07, -0.02));
  // Dish of oven-dry soil.
  const dish = new T.Group(),
    soilMat = mat('#8a5a38', { roughness: 1 }),
    heap = mesh(new T.SphereGeometry(0.05, 24, 12, 0, 6.2832, 0, Math.PI / 2), soilMat, 0, 0.012, 0);
  heap.scale.y = 0.5;
  dish.add(tube(0.05, 0.02, mat('#f3f1ea', { roughness: 0.4, side: T.DoubleSide }), 0, 0.01, 0, 0.062, true), tube(0.05, 0.004, mat('#f3f1ea'), 0, 0.002, 0), heap);
  group.add(dish);
  // Measuring cylinder: 100 cm³ over 0.3 m of height.
  const tall = 0.3,
    cx = 0.25,
    glass = vessel(0.04, tall + 0.03, '#7cc6ea', 0.5, 0.7),
    scale = sign(
      0.03,
      tall,
      (pen, w, h) => {
        pen.strokeStyle = pen.fillStyle = '#12393f';
        pen.font = '700 15px system-ui, sans-serif';
        for (let v = 0; v <= 100; v += 5) {
          const y = h - (v / 100) * h;
          pen.lineWidth = v % 10 ? 1.5 : 3;
          pen.beginPath();
          pen.moveTo(0, y);
          pen.lineTo(v % 10 ? 16 : 26, y);
          pen.stroke();
          if (v % 20 === 0 && v) pen.fillText(String(v), 30, y + 5);
        }
      },
      64,
    ),
    settled = tube(0.037, 1, soilMat, cx, top, 0),
    foot = tube(0.07, 0.012, mat('#cfe0e8', { roughness: 0.2 }), cx, top + 0.006, 0);
  glass.position.set(cx, top + 0.012, 0);
  scale.position.set(cx, top + 0.018 + tall / 2, 0.0415);
  settled.castShadow = false;
  group.add(foot, settled, glass, scale);
  const grains = Array.from({ length: 14 }, () => {
    const g = ball(0.006, soilMat, 0, 0, 0);
    group.add(g);
    return g;
  });
  const bubbles = Array.from({ length: 10 }, () => {
    const g = ball(0.005, mat('#e8f6ff', { transparent: true, opacity: 0.7, roughness: 0.05 }), 0, 0, 0);
    g.castShadow = false;
    group.add(g);
    return g;
  });
  const marks = [50, 65].map((v) => box(0.1, 0.003, 0.003, new T.MeshBasicMaterial({ color: v === 65 ? '#00d6a4' : '#ffd166' }), cx, top + 0.018 + (v / 100) * tall, 0.045));
  group.add(...marks);
  const state = (f) => {
    const a = at(f, 0),
      b = at(f, 1),
      c = at(f, 2),
      pour = ease(seg(b, 0.25, 0.8));
    return { a, b, c, pour, level: 50 + 15 * pour, carry: ease(seg(b, 0, 0.25)), back: ease(seg(b, 0.85, 1)) };
  };
  return {
    group,
    view: { from: [0.4, 1.35, 1.3], at: [-0.08, 0.9, 0] },
    update(f, time) {
      const s = state(f),
        away = s.carry * (1 - s.back) + (s.c > 0 ? 0 : 0),
        held = s.b > 0 && s.c === 0;
      dish.position.set(mix(-0.45, cx - 0.07, held ? s.carry : 0), top + 0.076 + (held ? 0.33 * Math.sin(Math.PI * Math.min(1, s.carry)) * 0 + 0.3 * s.carry : 0), -0.02 * (1 - (held ? s.carry : 0)));
      dish.rotation.z = held ? -1.1 * seg(s.b, 0.2, 0.35) : 0;
      heap.scale.setScalar(Math.max(0.001, 1 - s.pour));
      heap.scale.y *= 0.5;
      glass.fill(((s.level / 100) * tall) / (tall + 0.03));
      const bed = Math.max(0.0005, 0.045 * s.pour);
      settled.scale.y = bed;
      settled.position.y = top + 0.018 + bed / 2;
      const falling = s.b > 0.3 && s.b < 0.8;
      grains.forEach((g, k) => {
        const u = (time * 1.6 + k / 14) % 1;
        g.visible = falling;
        g.position.set(cx - 0.02 + rnd(k, 31) * 0.03, top + 0.37 - u * 0.26, -0.01 + rnd(k, 32) * 0.02);
      });
      const fizz = s.b > 0.3 && s.c < 0.2 ? 1 - seg(s.b, 0.85, 1) * 0.6 : 0;
      bubbles.forEach((g, k) => {
        const u = (time * 0.7 + k / 10) % 1;
        g.visible = fizz > 0 && k < 10 * fizz;
        g.position.set(cx - 0.02 + rnd(k, 41) * 0.04, top + 0.05 + u * ((s.level / 100) * tall - 0.04), -0.02 + rnd(k, 42) * 0.04);
      });
      marks[0].visible = s.b > 0.2 || s.c > 0;
      marks[1].visible = s.c > 0;
      face.show(held || s.c > 0 ? '0.0 g' : s.a > 0.3 ? '39.0 g' : '0.0 g', good, s.a > 0.3 && !held && s.c === 0 ? t('dry soil', 'වියළි පස') : '');
      void away;
    },
    hud(f) {
      const s = state(f);
      return s.c > 0.5
        ? `<b style="color:${good}">2.6 g/cm³</b><span>39 g ÷ 15 cm³</span>`
        : s.c > 0
          ? `<b>65 − 50 = 15 cm³</b><span>${t('volume of the solids alone', 'ඝන කොටසේ පමණක් පරිමාව')}</span>`
          : s.b > 0
            ? `<b>${s.level.toFixed(0)} cm³</b><span>${t('the water level rises', 'ජල මට්ටම ඉහළ යයි')}</span>`
            : `<b>39 g</b><span>${t('mass of the oven-dry soil', 'උඳුනේ වියළූ පසේ ස්කන්ධය')}</span>`;
    },
    labels(f) {
      const s = state(f);
      return [
        { at: [-0.45, top + 0.22, 0], text: t('Balance', 'තරාදිය'), show: 1 - s.b * 4 },
        { at: [cx + 0.14, top + 0.018 + 0.5 * tall, 0.04], text: '50 cm³', show: s.b > 0.2 || s.c > 0 ? 1 : seg(s.a, 0.5, 0.8), tone: '#ffd166' },
        { at: [cx + 0.14, top + 0.018 + 0.65 * tall, 0.04], text: '65 cm³', show: s.c * 3, tone: good },
      ];
    },
  };
}

export const soilWorld = (job, t) => ({ 1: suitability, 2: calibrate, 3: munsell, 4: density })[job]?.(t) || station(t);
