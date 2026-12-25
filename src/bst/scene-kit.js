import * as T from 'three';

// Small parts shared by the plant, animal and food benches. `st` is a benchStudio().
export function sceneKit(st) {
  const { scene, group, box, cyl, mesh, ring, shadow, graphite, print, mat } = st;
  const glow = mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae });
  const glass = mat(0xd8eef2, 0.05, 0.06, { transparent: true, opacity: 0.26, depthWrite: false, side: T.DoubleSide });
  const lathe = (pts, seg = 48) => new T.LatheGeometry(pts.map(([x, y]) => new T.Vector2(x, y)), seg);
  // A flattened leaf. `turn` spins it about the vertical axis.
  function leaf(p, m, x, y, z, turn = 0, size = 1, tilt = 0.3) {
    const l = mesh(p, new T.SphereGeometry(0.5, 16, 10), m, x, y, z);
    l.scale.set(1.2 * size, 0.07, 0.5 * size);
    l.rotation.set(tilt, turn, 0.35);
    return l;
  }
  // A clay pot filled with soil. Returns its group. The soil surface is at y = 1.96 * k.
  function pot(x, z, k = 1, clay = mat(0xb5613a, 0, 0.8), soil = mat(0x4a3622, 0, 1)) {
    const g = group(scene, x, 0, z);
    shadow(g, 0, 0.006, 0, 6 * k, 6 * k);
    mesh(g, new T.CylinderGeometry(1.7 * k, 1.25 * k, 1.9 * k, 40), clay, 0, 0.95 * k, 0);
    cyl(g, clay, 0, 1.9 * k, 0, 1.8 * k, 0.2 * k, 40);
    cyl(g, soil, 0, 1.96 * k, 0, 1.6 * k, 0.1 * k, 40);
    return g;
  }
  // An upright lettered marker with a halo that can be switched on.
  function marker(label, pick, x, y, z = 0.5, size = 0.9) {
    const g = group(scene, x, y, z);
    g.rotation.x = Math.PI / 2;
    g.userData.pick = pick;
    box(g, graphite, 0, 0, 0, size, 0.08, size, 0.12);
    print(g, 0, 0.05, 0, size * 0.9, size * 0.9, label, size * 0.55, '#ffdc81');
    const halo = ring(g, glow, 0, 0.02, 0, size * 0.7, 0.035);
    halo.castShadow = false;
    return { g, halo };
  }
  // A sloped name plate lying on the bench.
  function tag(x, z, label, pick, w = 1.5, plate = graphite, ink = '#ffdc81', size = 0.3) {
    const g = group(scene, x, 0.12, z);
    g.rotation.x = 0.5;
    if (pick) g.userData.pick = pick;
    box(g, plate, 0, 0, 0, w, 0.1, 0.62, 0.04);
    print(g, 0, 0.06, 0, w - 0.1, 0.54, label, size, ink);
    return g;
  }
  // A glass beaker or jar. `fill(level, colour, opacity)` sets its contents.
  function vessel(x, z, pick, r = 1.05, h = 2.0, parent = scene) {
    const g = group(parent, x, 0, z);
    if (pick) g.userData.pick = pick;
    shadow(g, 0, 0.006, 0, r * 3.2, r * 3.2);
    const shell = mesh(
      g,
      lathe([
        [r - 0.06, 0],
        [r, 0.08],
        [r, h - 0.1],
        [r + 0.08, h],
        [r - 0.05, h - 0.1],
        [r - 0.05, 0.12],
      ]),
      glass,
    );
    shell.castShadow = false;
    shell.renderOrder = 3;
    cyl(g, mat(0xd8eef2, 0.05, 0.06, { transparent: true, opacity: 0.3, depthWrite: false }), 0, 0.05, 0, r - 0.03, 0.1, 40).castShadow = false;
    const water = mat(0x9fd9ee, 0, 0.14, { transparent: true, opacity: 0.8 });
    const liquid = cyl(g, water, 0, 0.11, 0, r - 0.07, 1, 40);
    liquid.castShadow = false;
    function fill(level, colour, opacity) {
      liquid.visible = level > 0.01;
      liquid.scale.y = Math.max(level, 0.01);
      liquid.position.y = 0.11 + level / 2;
      if (colour !== undefined) water.color.set(colour);
      if (opacity !== undefined) water.opacity = opacity;
    }
    fill(0);
    return { g, fill, water, liquid };
  }
  // A glowing ring on the bench that marks where the next action happens.
  function spot(r = 1.35) {
    const h = ring(scene, glow, 0, 0.02, 0, r, 0.035);
    h.castShadow = false;
    h.visible = false;
    return (x, z) => {
      h.visible = x !== undefined && x !== null;
      if (h.visible) h.position.set(x, 0.02, z || 0);
    };
  }
  // Canvas-backed screen. `draw(c, w, h)` repaints it.
  function screen(p, x, y, z, w, d, pw = 640, ph = 360) {
    const tex = st.texture(pw, ph, () => {});
    st.film(p, st.keep(new T.MeshBasicMaterial({ map: tex })), x, y, z, w, d);
    return (draw) => {
      draw(tex.image.getContext('2d'), pw, ph);
      tex.needsUpdate = true;
    };
  }
  // A vertical ruler. `unit` is scene units per scale unit; zero sits at height y.
  function rule(x, y, z, unit, max, every = 5, w = 0.7) {
    const g = group(scene, x, y, z);
    g.rotation.x = Math.PI / 2;
    box(g, mat(0xf2f4f1, 0.02, 0.32), 0, 0, (-max * unit) / 2, w, 0.06, max * unit + 0.4, 0.04);
    const ink = mat(0x17323a);
    for (let c = 0; c <= max; c += every) {
      box(g, ink, -w * 0.28, 0.035, -c * unit, w * 0.36, 0.02, 0.03);
      if (c) print(g, w * 0.16, 0.04, -c * unit, w * 0.6, 0.3, String(c), 0.2, '#17323a');
    }
    return g;
  }
  // A seedling whose origin is the soil surface. Scale it to grow it.
  function seedling(p, x, y, z, size = 1) {
    const g = group(p, x, y, z),
      m = mat(0x7ccf5a, 0, 0.6);
    cyl(g, m, 0, 0.3 * size, 0, 0.03 * size, 0.6 * size, 8);
    leaf(g, m, 0.16 * size, 0.6 * size, 0, 0, 0.4 * size);
    leaf(g, m, -0.16 * size, 0.6 * size, 0, Math.PI, 0.4 * size);
    return g;
  }
  // A lettered marker that sends choice key c<index> and glows while its step is open.
  function option(letter, index, x, y, z = 0.5, size = 0.9) {
    return marker(letter, 'c' + index, x, y, z, size);
  }
  return { glow, glass, lathe, leaf, pot, marker, tag, vessel, spot, screen, rule, seedling, option };
}
