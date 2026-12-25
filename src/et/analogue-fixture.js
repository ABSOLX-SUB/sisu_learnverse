import * as T from 'three';
export function trainer(st) {
  const { scene, group, box, cyl, shadow, screw, mesh, keep, mat, edge, rubber, graphite } = st;
  const steel = mat(0xaabac3, 0.73, 0.31),
    blue = mat(0x173046, 0.38, 0.37),
    board = mat(0x075950, 0.21, 0.47),
    caseMat = mat(0xcdd3cd, 0.21, 0.39),
    can = mat(0x124680, 0.52, 0.22),
    epoxy = mat(0x13171e, 0.16, 0.36);
  const gold = '#ffca65',
    mint = '#70ffdc';
  const basic = (color) => keep(new T.MeshBasicMaterial({ color }));
  const green = basic(mint),
    yellow = basic(gold);
  const base = group(scene, 0, 0.51, 0);
  shadow(scene, 0, 0.01, 0, 20, 13);
  box(base, rubber, 0, -0.28, 0, 13.73, 0.4, 8.68, 0.17);
  box(base, steel, 0, -0.095, 0, 13.99, 0.29, 8.88, 0.135);
  box(base, blue, 0, 0.041, 0, 13.81, 0.135, 8.72, 0.065);
  for (const x of [-6.64, 6.64]) for (const z of [-4.09, 4.09]) screw(base, x, 0.113, z, 0.105);
  function lead(p, m, pts, r = 0.048) {
    return mesh(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((pt) => new T.Vector3(...pt))), 32, r, 10),
      m,
    );
  }
  function knob(p, x, y, z, r) {
    const k = group(p, x, y, z);
    cyl(k, edge, 0, 0.04, 0, r * 1.14, 0.1);
    cyl(k, graphite, 0, 0.2, 0, r, 0.31);
    for (let i = 0; i < 32; i++) {
      const a = (i * Math.PI) / 16;
      box(k, rubber, r * Math.sin(a), 0.21, r * Math.cos(a), r * 0.1, 0.26, 0.046).rotation.y = a;
    }
    cyl(k, steel, 0, 0.365, 0, r * 0.9, 0.032);
    box(k, edge, 0, 0.39, -r * 0.61, 0.047, 0.015, r * 0.57);
    return k;
  }
  return {
    base,
    steel,
    blue,
    board,
    caseMat,
    can,
    epoxy,
    gold,
    mint,
    basic,
    green,
    yellow,
    lead,
    knob,
  };
}

export function connectDial(st, dial, act, adjust) {
  // Capture a one-finger turn before OrbitControls starts rotating the bench.
  const { canvas, cam } = st;
  const ray = new T.Raycaster();
  let adjustment, drag;
  canvas.addEventListener(
    'pointerdown',
    (e) => {
      if (!adjustment || !e.isPrimary || e.button !== 0) return;
      const r = canvas.getBoundingClientRect();
      cam.updateMatrixWorld();
      dial.updateWorldMatrix(true, true);
      ray.setFromCamera(
        {
          x: (2 * (e.clientX - r.left)) / r.width - 1,
          y: 1 - (2 * (e.clientY - r.top)) / r.height,
        },
        cam,
      );
      if (!ray.intersectObject(dial, true).length) return;
      e.stopImmediatePropagation();
      canvas.setPointerCapture(e.pointerId);
      drag = { id: e.pointerId, x: e.clientX, y: e.clientY, ...adjustment, moved: false };
    },
    true,
  );
  canvas.addEventListener(
    'pointermove',
    (e) => {
      if (!drag || drag.id !== e.pointerId) return;
      e.stopImmediatePropagation();
      const offset = e.clientX - drag.x + drag.y - e.clientY;
      if (Math.abs(offset) < 6 && !drag.moved) return;
      drag.moved = true;
      const next = Math.max(
        drag.min,
        Math.min(drag.max, drag.value + Math.round(offset / 16) * drag.step),
      );
      if (adjustment && next !== adjustment.value) adjust(next);
    },
    true,
  );
  function release(e) {
    if (!drag || drag.id !== e.pointerId) return;
    e.stopImmediatePropagation();
    const click = e.type === 'pointerup' && !drag.moved;
    drag = null;
    if (click) act('more');
  }
  for (const type of ['pointerup', 'pointercancel', 'lostpointercapture'])
    canvas.addEventListener(type, release, true);
  return (range) => {
    adjustment = range;
  };
}
