import * as T from 'three';
import { benchStudio } from './bench-studio.js';
import { benchCamera } from './dc-fixture.js';
import { metrologyDeck } from './metrology-deck.js';
import { canTurn, samples, turn } from './micrometer-state.js';

const tau = Math.PI * 2;
export function micrometerView(host, act, s) {
  const st = benchStudio();
  if (!st) return null;
  const {
    scene,
    group,
    mesh,
    box,
    cyl,
    ring,
    mat,
    texture,
    screw,
    print,
    shadow,
    rubber,
    brass,
    chrome,
    edge,
    graphite,
    cam,
    canvas,
  } = st;
  const enamel = mat(0x992b24, 0.31, 0.32),
    rim = mat(0x681e19, 0.32, 0.33),
    copper = mat(0xf2894d, 0.72, 0.27),
    steel = mat(0xd6e0e2, 0.67, 0.28),
    gun = mat(0x555d60, 0.74, 0.28);
  const deck = metrologyDeck(st, rim, graphite, rubber, 'S4    •    0.01 mm');
  const mount = group(deck, 3.84, 0.41, 2.53);
  box(mount, gun, 0, 0.061, 0, 5.42, 0.12, 1.49, 0.055);
  box(mount, rubber, 0, 0.139, 0, 5.29, 0.08, 1.36, 0.04);
  for (const z of [-0.45, 0.45]) box(mount, graphite, 0, 0.23, z, 4.83, 0.16, 0.22, 0.065);
  print(mount, 0, 0.01, 1.25, 4, 0.38, 'C u    /    S I S U    M 4', 0.21);
  // Instrument coordinates are millimetres from the anvil face along the screw axis.
  const tool = group(deck, -4.62, 1.45, -1.53);
  tool.scale.setScalar(0.095);
  shadow(deck, -3.7, 0.411, 1, 8.8, 7.1);
  shadow(deck, 2.61, 0.411, -1.53, 12.22, 3.3);
  function shaft(parent, material, start, end, r) {
    const p = cyl(parent, material, (start + end) / 2, 0, 0, r, end - start, 80);
    p.rotation.z = -Math.PI / 2;
    return p;
  }
  function band(parent, material, x, r, size = 0.16) {
    const o = ring(parent, material, x, 0, 0, r, size);
    o.rotation.set(0, Math.PI / 2, 0);
    return o;
  }
  function shell(shape, y, depth, bevel, material) {
    const obj = mesh(
      tool,
      new T.ExtrudeGeometry(shape, {
        depth,
        bevelSize: bevel,
        bevelThickness: bevel,
        bevelSegments: 6,
        curveSegments: 40,
      }),
      material,
      0,
      y + depth,
      0,
    );
    obj.rotation.x = Math.PI / 2;
  }
  // Forged C frame with a recessed grip on the lower bow.
  const frame = new T.Shape();
  frame.moveTo(-20, -1);
  frame.lineTo(-8, -1);
  frame.lineTo(-8, 15);
  frame.bezierCurveTo(-8, 36, 24, 36, 24, 15);
  frame.lineTo(24, -1);
  frame.lineTo(36, -1);
  frame.lineTo(36, 17);
  frame.bezierCurveTo(36, 57, -20, 57, -20, 17);
  frame.closePath();
  shell(frame, -6.4, 12.8, 1.32, enamel);
  const pad = new T.Shape();
  pad.moveTo(-13, 26);
  pad.bezierCurveTo(-4, 36, 20, 36, 29, 26);
  pad.bezierCurveTo(24, 52, -8, 52, -13, 26);
  shell(pad, 7.68, 1.32, 0.78, rubber);
  for (const x of [-7, 23]) screw(tool, x, 9.83, 34.39, 1.22);
  print(tool, 8, 9.84, 38.4, 18, 4.2, 'S I S U', 3.34);
  print(tool, 8, 9.84, 42.1, 14, 2.3, '0 – 25 mm', 1.84, '#eac37e');
  for (const [start, end] of [
    [-22, -7],
    [23, 37],
  ]) {
    shaft(tool, enamel, start, end, 8.6);
    for (const x of [start + 0.55, end - 0.55]) band(tool, rim, x, 8.48, 0.24);
  }
  shaft(tool, gun, -7, -5, 5.31);
  shaft(tool, steel, -5, -0.74, 3.64);
  shaft(tool, gun, -0.74, 0, 3.64);
  shaft(tool, gun, 21.1, 23, 5.22);
  shaft(tool, chrome, 37, 44, 6.84);
  band(tool, gun, 43, 6.87);
  const lever = group(tool, 30, 8.45, 0);
  lever.userData.pick = 'lock';
  cyl(lever, rim, 0, 0.14, 0, 4.15, 1.5);
  cyl(lever, brass, 0, 1.46, 0, 3.8, 2);
  box(lever, brass, 0, 1.48, -5.65, 4.5, 1.89, 11.5, 0.85);
  box(lever, graphite, 0, 1.48, -10.63, 5, 2.4, 5.5, 0.93);
  screw(lever, 0, 2.53, 0, 1.45);
  // Parametric cylinder/frustum. The texture centre line is the top datum.
  function wrap(parent, x, length, r0, r1, material) {
    const geo = new T.BufferGeometry(),
      p = [],
      uv = [],
      indices = [];
    for (let i = 0; i <= 200; i++) {
      const angle = tau * (i / 200 - 0.5);
      for (const j of [0, 1]) {
        const r = j ? r1 : r0;
        p.push(x + j * length, Math.cos(angle) * r, Math.sin(angle) * r);
        uv.push(j, 1 - i / 200);
      }
      const n = i * 2;
      if (i) indices.push(n - 2, n, n - 1, n - 1, n, n + 1);
    }
    geo.setIndex(indices);
    geo.setAttribute('position', new T.Float32BufferAttribute(p, 3));
    geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
    geo.computeVertexNormals();
    return mesh(parent, geo, material);
  }
  function satin(draw) {
    const map = texture(1024, 2048, (c, w, h) => {
      c.fillStyle = '#e4e6e3';
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 5300; i++) {
        c.fillStyle = i % 2 ? '#2935400c' : '#ffffff30';
        c.fillRect(Math.random() * w, Math.random() * h, 1, Math.random() * h);
      }
      c.fillStyle = '#162635';
      c.textBaseline = 'middle';
      draw(c, w, h);
    });
    return mat(0xffffff, 0.42, 0.34, { map, bumpMap: map, bumpScale: 0.004 });
  }
  const sleeve = satin((c, w, h) => {
    c.fillRect(0, h / 2 - 2, w, 4);
    c.textAlign = 'center';
    c.font = 'bold 80px Arial';
    for (let i = 0; i <= 20; i++) {
      const x = ((6 + i / 2) * w) / 17;
      c.fillRect(x - 2, h / 2, 4, i % 2 ? 100 : -130);
      if (!(i % 10)) c.fillText(i / 2, x, h / 2 - 191);
    }
  });
  wrap(tool, 44, 17, 6.7, 6.7, sleeve);
  const moving = group(tool);
  shaft(moving, chrome, 0.8, 26, 3.64);
  shaft(moving, gun, 0, 0.8, 3.64);
  const drum = group(moving, 50, 0, 0);
  const lines = satin((c, w, h) => {
    c.font = 'bold 99px Arial';
    for (let i = -25; i <= 25; i++) {
      const y = h * (0.5 - i / turn);
      c.fillRect(0, y - 3, i % 5 ? 283 : 480, 6);
      if (i % 5 === 0) {
        // Compensate for the longer circumferential axis of the wrapped texture.
        c.save();
        c.translate(522, y);
        c.scale(2.9, 1);
        c.fillText((i + turn) % turn, 0, 0, 144);
        c.restore();
      }
    }
  });
  wrap(drum, 0, 7.8, 6.91, 9.85, lines);
  band(drum, gun, 0, 6.86, 0.137);
  shaft(drum, steel, 7.8, 39.5, 9.85);
  for (const x of [8.1, 10.12, 36.98, 39]) band(drum, gun, x, 9.81, 0.135);
  const knurl = texture(512, 512, (c, w, h) => {
    c.fillStyle = '#bbb';
    c.fillRect(0, 0, w, h);
    for (const sign of [-1, 1]) {
      c.save();
      c.transform(1, 0, sign, 1, 0, 0);
      for (let x = -w; x < 2 * w; x += 32) {
        c.fillStyle = '#424242';
        c.fillRect(x, 0, 5, h);
        c.fillStyle = '#fff';
        c.fillRect(x + 5, 0, 4, h);
      }
      c.restore();
    }
  });
  knurl.wrapS = knurl.wrapT = T.RepeatWrapping;
  knurl.repeat.set(1.5, 4);
  const grip = mat(0x929ca2, 0.71, 0.37, { map: knurl, bumpMap: knurl, bumpScale: 0.14 });
  wrap(drum, 10.4, 26.3, 9.98, 9.98, grip);
  shaft(drum, gun, 39.5, 41.2, 7.6);
  shaft(drum, chrome, 41.2, 44.6, 4.6);
  const ratchet = group(drum, 44.6, 0, 0);
  ratchet.userData.pick = 'ratchet';
  shaft(ratchet, brass, 0, 13.4, 5.98);
  for (let j = 0; j < 42; j++) {
    const angle = (tau * j) / 42;
    box(
      ratchet,
      j === 0 ? edge : brass,
      6.63,
      6 * Math.cos(angle),
      6 * Math.sin(angle),
      10.42,
      0.5,
      0.46,
    ).rotation.x = angle;
  }
  for (const x of [0.9, 12.57]) band(ratchet, gun, x, 5.94, 0.13);
  shaft(ratchet, gun, 13.4, 14.1, 3.6);
  const wire = group(deck);
  wire.userData.pick = 'wire';
  const radius = ((samples.A / 100) * tool.scale.x) / 2;
  cyl(wire, copper, 0, 0, 0, radius, 3.98, 64);
  for (const h of [-1.983, 1.983]) ring(wire, copper, 0, h, 0, radius - 0.008, 0.008);
  const pose = (mode) =>
    mode === 'faces'
      ? [[-3.22, 1.49, -1.54], [0.1, 18, 3.8], 2.38]
      : mode === 'dial'
        ? [[0.83, 1.82, -1.53], [0, 18, 0.01], 2.92]
        : [[-0.22, 1, 0.32], [5, 19, 10], 0.904];
  const driver = benchCamera(host, st, [], act, pose);
  let animation;
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  function update(animate = false) {
    cancelAnimationFrame(animation);
    const start = performance.now(),
      from = moving.position.x * 100,
      angle = ratchet.rotation.x;
    function advance(now) {
      const f = animate && !reduced.matches ? Math.min(1, (now - start) / 360) : 1;
      const blend = f * f * (3 - 2 * f);
      const gap = from + (s.gap - from) * blend;
      moving.position.x = gap / 100;
      drum.rotation.x = (tau * gap) / turn;
      ratchet.rotation.x = angle + ((s.clicks * tau) / 7 - angle) * blend;
      scene.updateMatrixWorld();
      driver.paint();
      if (f < 1) animation = requestAnimationFrame(advance);
    }
    lever.rotation.y = s.locked ? -1.22 : -0.2;
    const size = samples[s.wire] / samples.A;
    wire.scale.set(size, 1, size);
    if (s.loaded) {
      wire.rotation.set(-1.09, 0, 0);
      wire.position.copy(tool.position);
      wire.position.x += radius * size;
    } else {
      wire.rotation.set(0, 0, Math.PI / 2);
      wire.position.set(3.84, 0.59 + radius * size, 2.53);
    }
    advance(start);
  }
  let drag;
  const ray = new T.Raycaster();
  function start(e) {
    if (!e.isPrimary || !canTurn(s)) return;
    const r = canvas.getBoundingClientRect();
    ray.setFromCamera(
      new T.Vector2(
        (2 * (e.clientX - r.left)) / r.width - 1,
        1 - (2 * (e.clientY - r.top)) / r.height,
      ),
      cam,
    );
    const hit = ray.intersectObject(drum, true)[0];
    if (!hit) return;
    for (let o = hit.object; o; o = o.parent) if (o === ratchet) return;
    e.stopImmediatePropagation();
    canvas.setPointerCapture(e.pointerId);
    drag = { id: e.pointerId, gap: s.gap, y: e.clientY };
  }
  function move(e) {
    if (e.pointerId === drag?.id && canTurn(s))
      act('gap', drag.gap + Math.round((e.clientY - drag.y) / 2));
  }
  function stop() {
    drag = null;
  }
  canvas.addEventListener('pointerdown', start, true);
  canvas.addEventListener('pointermove', move);
  canvas.addEventListener('lostpointercapture', stop);
  return {
    ...driver,
    update,
    dispose() {
      cancelAnimationFrame(animation);
      canvas.removeEventListener('pointerdown', start, true);
      canvas.removeEventListener('pointermove', move);
      canvas.removeEventListener('lostpointercapture', stop);
      driver.dispose();
    },
  };
}
