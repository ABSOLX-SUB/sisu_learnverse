import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { layout, ranges, width, height, depth, stepWidth, drop } from './block-state.js';
export function blockView(host, pick, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mat,
    mesh,
    texture,
    shadow,
    box,
    film,
    chrome,
    print,
    rubber,
    screw,
    keep,
    canvas,
  } = st;
  const mm = 0.135,
    W = width * mm,
    H = height * mm,
    D = depth * mm;
  const deck = group(scene),
    part = group(deck, -W / 2, 0.56, D / 2);
  const teal = mat(0x086968, 0.32, 0.34),
    slate = mat(0x1b333b, 0.25, 0.57);
  const gold = mat(0xf4a72f, 0.45, 0.28);
  shadow(deck, 0, 0.01, 0, 17, 14);
  box(deck, rubber, 0, 0.16, 0, 12.71, 0.29, 10, 0.12);
  box(deck, teal, 0, 0.34, 0, 12.8, 0.26, 10.1, 0.12);
  box(deck, chrome, 0, 0.463, 0, 12.06, 0.096, 9.41, 0.046);
  box(deck, slate, 0, 0.505, 0, 11.94, 0.095, 9.29, 0.04);
  for (const x of [-6.18, 6.18]) for (const z of [-4.72, 0, 4.72]) screw(deck, x, 0.47, z, 0.115);
  const surface = texture(1760, 1360, (c, w, h) => {
    c.fillStyle = '#1e333c';
    c.fillRect(0, 0, w, h);
    c.translate(w / 2, h / 2);
    for (let i = -44; i <= 44; i++) {
      c.fillStyle = i % 5 ? '#53697652' : '#6486918c';
      c.fillRect(i * 20, -h / 2, 1.5, h);
      c.fillRect(-w / 2, i * 20, w, 1.5);
      if (Math.abs(i) <= 30) {
        c.fillStyle = '#c9e4ec';
        c.fillRect(i * 20, 583, 2, i % 5 ? 13 : 27);
      }
    }
  });
  film(deck, mat(0xffffff, 0, 0.86, { map: surface }), 0, 0.555, 0, 88 * mm, 68 * mm);
  print(deck, -4.39, 0.56, -4.21, 2.38, 0.34, 'S I S U    /    S 1', 0.204);
  print(deck, 0, 0.56, 4.38, 3, 0.23, '▲   F R O N T   ▲', 0.17, '#74edcd');
  const grain = texture(1024, 512, (c, w, h) => {
    c.fillStyle = '#e6edf3';
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 13500; i++) {
      c.fillStyle = i % 2 ? '#fff7' : '#40546727';
      c.fillRect(Math.random() * (w + 250) - 250, Math.random() * h, Math.random() * 250, 0.85);
    }
  });
  grain.wrapS = grain.wrapT = T.RepeatWrapping;
  grain.repeat.set(1 / W, 1 / H);
  const finish = (color) =>
    mat(color, 0.46, 0.32, { map: grain, bumpMap: grain, bumpScale: 0.007 });
  const alloy = finish(0xeefaff),
    front = finish(0x51d7ce);
  // A single continuous profile prevents seams across the front elevation.
  const body = mesh(part, new T.BufferGeometry(), [front, alloy], 0, 0, -D + 0.022);
  let previous = -1;
  function shape(d) {
    if (previous === d) return;
    previous = d;
    const path = new T.Shape();
    path.moveTo(0.022, 0.022);
    path.lineTo(W - 0.022, 0.022);
    if (d > 0) {
      path.lineTo(W - 0.022, H - d * mm - 0.022);
      path.lineTo(W - stepWidth * mm - 0.022, H - d * mm - 0.022);
      path.lineTo(W - stepWidth * mm - 0.022, H - 0.022);
    } else path.lineTo(W - 0.022, H - 0.022);
    path.lineTo(0.022, H - 0.022);
    path.closePath();
    st.resources.delete(body.geometry);
    body.geometry.dispose();
    body.geometry = keep(
      new T.ExtrudeGeometry(path, {
        depth: D - 0.044,
        bevelEnabled: true,
        bevelSize: 0.022,
        bevelThickness: 0.022,
        bevelSegments: 4,
      }),
    );
  }
  const offcut = group(part);
  const removed = box(offcut, gold, 0, 0, 0, stepWidth * mm, drop * mm, D, 0.042);
  removed.userData.pick = 'toggle';
  const shelf = box(
    part,
    gold,
    W - (stepWidth * mm) / 2,
    0,
    -D / 2,
    stepWidth * mm - 0.046,
    0.012,
    D - 0.05,
    0.005,
  );
  const ink = keep(new T.MeshBasicMaterial({ color: 0xe0f8fa }));
  const yellow = keep(new T.MeshBasicMaterial({ color: 0xffc251 }));
  const guide = group(part);
  for (let j = 0; j < 14; j++) box(guide, yellow, 0, 0, (-(j + 0.5) * D) / 14, 0.037, 0.028, 0.23);
  const guideFace = box(guide, yellow, 0, 0, 0.015, 0.035, 1, 0.027);
  const handle = mesh(part, new T.SphereGeometry(0.152, 28, 16), yellow);
  const rail = group(part);
  for (let j = 0; j < 10; j++) box(rail, ink, 0, 0, (-(j + 0.5) * D) / 10, 0.026, 0.026, 0.242);
  const tick = box(rail, yellow, 0, 0, 0, 0.056, 1, 0.056);
  const cap = box(rail, yellow, 0, 0, 0, 0.29, 0.04, 0.08);
  function dimension(parent, axis, length, at, label) {
    const g = group(parent, ...at);
    const beam = box(g, ink, 0, 0, 0, 0.023, 0.023, 0.023);
    beam.scale[axis] = length / 0.023;
    const other = axis === 'x' ? 'z' : 'x';
    for (const dir of [-1, 1]) {
      const mark = box(g, ink, 0, 0, 0, 0.029, 0.029, 0.029);
      mark.scale[other] = 8;
      mark.position[axis] = (dir * length) / 2;
    }
    const map = texture(336, 106, (c, w, h) => {
      c.fillStyle = '#0b2129';
      c.beginPath();
      c.roundRect(2, 2, w - 4, h - 4, 23);
      c.fill();
      c.strokeStyle = '#90e0d7';
      c.lineWidth = 4;
      c.stroke();
      c.textAlign = 'center';
      c.fillStyle = 'white';
      c.font = 'bold 57px Arial';
      c.fillText(label, w / 2, 73);
    });
    const sprite = new T.Sprite(
      keep(new T.SpriteMaterial({ map, depthTest: false, depthWrite: false })),
    );
    sprite.scale.set(1.96, 0.618, 1);
    sprite.renderOrder = 3;
    g.add(sprite);
  }
  dimension(part, 'x', W, [W / 2, 0.06, 0.82], '60 mm');
  dimension(part, 'z', D, [W + 0.78, 0.06, -D / 2], '40 mm');
  dimension(part, 'y', H, [-0.53, H / 2, 0.12], '30 mm');
  const pose = (mode) =>
    mode === 'top'
      ? [[0, 1, 0], [0, 20, 0.01], 0.97]
      : mode === 'detail'
        ? [[0, 2.55, 0], [0.01, 7.5, 21], 1.02]
        : [[0, 2.28, 0], [11, 12, 19], 0.917];
  const cam = benchCamera(host, st, [], pick, pose);
  function update() {
    const f = layout(s);
    shape(height - f.y);
    offcut.visible = s.stage === 'demo';
    offcut.position.set(
      W - (stepWidth * mm) / 2 + f.lift * 0.006,
      H - (drop * mm) / 2 + f.lift * 0.024,
      -D / 2,
    );
    shelf.visible = f.y < height && s.stage !== 'demo';
    shelf.position.y = f.y * mm + 0.005;
    guide.visible = ['mark', 'cut'].includes(s.stage);
    guide.position.set(f.x * mm, H + 0.018, 0);
    guideFace.scale.y = (s.stage === 'mark' ? 10 : s.cut) * mm;
    guideFace.position.y = -guideFace.scale.y / 2;
    rail.visible = s.stage === 'cut';
    handle.visible = guide.visible;
    handle.position.set(rail.visible ? W : f.x * mm, f.y * mm, 0);
    rail.position.set(W, H, 0);
    tick.scale.y = s.cut * mm;
    tick.position.y = -tick.scale.y / 2;
    cap.position.y = -tick.scale.y;
    scene.updateMatrixWorld();
    cam.paint();
  }
  // Project the ruler into screen space so a drag still measures mm after orbiting.
  let drag;
  function down(e) {
    const key = { demo: 'lift', mark: 'mark', cut: 'cut' }[s.stage];
    if (!key || !e.isPrimary) return;
    const rect = canvas.getBoundingClientRect();
    const xy = (x, y, z) => {
      const p = part.localToWorld(new T.Vector3(x, y, z)).project(st.cam);
      return new T.Vector2(
        rect.left + ((p.x + 1) * rect.width) / 2,
        rect.top + ((1 - p.y) * rect.height) / 2,
      );
    };
    const origin = new T.Vector2(e.clientX, e.clientY);
    const pos = (v) =>
      key === 'lift'
        ? xy(W - (stepWidth * mm) / 2 + v * 0.006, H + v * 0.024, -D / 2)
        : key === 'mark'
          ? xy(W - v * mm, H, 0)
          : xy(W, H - v * mm, 0);
    const axis = pos(1).sub(pos(0));
    if (axis.length() < 0.35 || origin.distanceTo(pos(s[key])) > Math.max(21, rect.width * 0.038))
      return;
    e.stopImmediatePropagation();
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, key, origin, axis, start: s[key], moved: false };
  }
  function move(e) {
    if (drag?.id !== e.pointerId) return;
    const { axis, key, origin, start } = drag;
    const delta = new T.Vector2(e.clientX, e.clientY).sub(origin);
    if (delta.length() < 4 && !drag.moved) return;
    drag.moved = true;
    const [min, max, step] = ranges[key];
    const v = step * Math.round((start + delta.dot(axis) / axis.lengthSq()) / step);
    pick(key, Math.max(min, Math.min(max, v)));
  }
  function end(e) {
    if (drag?.id !== e.pointerId) return;
    const toggle = e.type === 'pointerup' && !drag.moved && drag.key === 'lift';
    drag = null;
    if (toggle) pick('toggle');
  }
  canvas.addEventListener('pointerdown', down, true);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('pointerup', end);
  canvas.addEventListener('lostpointercapture', end);
  return {
    ...cam,
    update,
    dispose() {
      canvas.removeEventListener('pointerdown', down, true);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('pointerup', end);
      canvas.removeEventListener('lostpointercapture', end);
      cam.dispose();
    },
  };
}
