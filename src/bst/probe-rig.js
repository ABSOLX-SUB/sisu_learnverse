import * as T from 'three';

// Shared soil-lab hardware for the BST meter benches. A tray with four vessel positions,
// an electrode stand whose carriage slides along a rail, a probe with its lead, a wash
// bottle and a sloped meter body. Units are bench decimetres.
export const spots = [-5.6, -2.9, -0.2, 2.6];
export function probeRig(st, { meterX = 5.5, meterZ = 3.4, park = 3 } = {}) {
  const { scene, group, box, cyl, mesh, ring, shadow, screw, chrome, graphite, edge, rubber } = st;
  const { print, mat, texture, film, keep } = st;
  scene.background = new T.Color('#26343a');
  const enamel = mat(0xe9ece6, 0.05, 0.34),
    steel = mat(0x9aa9ad, 0.78, 0.3),
    teal = mat(0x0a7772, 0.3, 0.36),
    silicone = mat(0x2b6f8a, 0, 0.7),
    white = mat(0xf2f4f1, 0.02, 0.32),
    silt = mat(0x4f3823, 0, 0.9),
    etch = mat(0xffffff, 0, 0.4, { transparent: true, opacity: 0.45 });
  const glass = mat(0xd8eef2, 0.05, 0.06, {
    transparent: true,
    opacity: 0.24,
    depthWrite: false,
    side: T.DoubleSide,
  });
  const zCup = -1.3,
    floor = 0.34,
    low = floor + 0.5,
    high = floor + 2.75,
    rail = 4.7,
    zRail = -3.6,
    rinseX = spots[3];

  // Enamel tray with a dark liner under the first three vessels.
  shadow(scene, -2.9, 0.006, zCup, 13.5, 7);
  box(scene, enamel, -2.9, 0.16, zCup, 9.3, 0.32, 3.7, 0.14);
  box(scene, graphite, -2.9, 0.325, zCup, 8.7, 0.03, 3.1, 0.012);
  const wall = [
    [0, 0],
    [0.88, 0],
    [0.95, 0.07],
    [0.95, 2.12],
    [1.03, 2.2],
    [0.99, 2.2],
    [0.91, 2.1],
    [0.91, 0.12],
    [0, 0.1],
  ].map(([x, y]) => new T.Vector2(x, y));
  const marks = [];
  // A glass beaker. The liquid and the settled bed can change height while the bench runs.
  function beaker(x, tint, pick, level, bed = 0) {
    const g = group(scene, x, floor, zCup);
    g.userData.pick = pick;
    const shell = mesh(g, new T.LatheGeometry(wall, 56), glass);
    shell.castShadow = false;
    shell.renderOrder = 2;
    const fluid = mat(tint, 0, 0.12, { transparent: true, opacity: 0.86 });
    const liquid = cyl(g, fluid, 0, 0, 0, 0.9, 1);
    const line = ring(g, white, 0, 0, 0, 0.9, 0.014);
    const soil = cyl(g, silt, 0, 0, 0, 0.895, 1);
    for (const m of [liquid, line, soil]) m.castShadow = false;
    for (let i = 1; i < 4; i++) ring(g, etch, 0, 0.35 + i * 0.5, 0, 0.955, 0.005).castShadow = false;
    const halo = ring(g, mat(0x5ff5cf, 0, 0.5, { emissive: 0x2fd6ae }), 0, 0.02, 0, 1.2, 0.035);
    halo.castShadow = false;
    marks.push(halo);
    function fill(depth, settled = 0) {
      liquid.visible = line.visible = depth > 0;
      liquid.scale.y = Math.max(depth, 0.001);
      liquid.position.y = 0.11 + depth / 2;
      line.position.y = 0.11 + depth;
      soil.visible = settled > 0;
      soil.scale.y = Math.max(settled, 0.001);
      soil.position.y = 0.11 + settled / 2;
    }
    fill(level, bed);
    return { g, fluid, fill };
  }
  function tag(x, label, pick, { w = 1.5, size = 0.52, plate = graphite, ink = '#ffdc81' } = {}) {
    const g = group(scene, x, 0.44, zCup + 1.72);
    g.rotation.x = 0.5;
    g.userData.pick = pick;
    box(g, plate, 0, 0, 0, w, 0.1, 0.78, 0.04);
    print(g, 0, 0.06, 0, w - 0.1, 0.7, label, size, ink);
    return g;
  }
  // Rinse position on a silicone mat, with a wash bottle beside it.
  shadow(scene, rinseX + 0.4, 0.006, zCup, 5.4, 5);
  box(scene, silicone, rinseX, floor / 2, zCup, 2.9, floor, 2.9, 0.1);
  const bottle = group(scene, rinseX + 3.5, 0, zCup + 0.2);
  cyl(bottle, mat(0xe8f3f5, 0, 0.3, { transparent: true, opacity: 0.8 }), 0, 1.0, 0, 0.55, 2.0, 32);
  cyl(bottle, mat(0x9fd9ee, 0, 0.2, { transparent: true, opacity: 0.7 }), 0, 0.7, 0, 0.5, 1.3, 32);
  cyl(bottle, teal, 0, 2.15, 0, 0.3, 0.32, 32);
  cyl(bottle, teal, -0.42, 2.5, 0, 0.045, 1.1, 12).rotation.z = 0.95;

  // Electrode stand. The carriage slides along the rail and the probe rod moves up and down.
  for (const x of [-7.3, 4.4]) {
    box(scene, graphite, x, 0.1, zRail, 1.3, 0.2, 1.5, 0.07);
    cyl(scene, chrome, x, rail / 2 + 0.1, zRail, 0.11, rail, 24);
    box(scene, graphite, x, rail, zRail, 0.44, 0.44, 0.44, 0.06);
  }
  cyl(scene, chrome, -1.45, rail, zRail, 0.085, 11.7, 24).rotation.z = Math.PI / 2;
  const carriage = group(scene, spots[park], rail, 0);
  box(carriage, teal, 0, 0, zRail, 0.9, 0.56, 0.6, 0.08);
  cyl(carriage, chrome, 0, 0.38, zRail, 0.11, 0.24, 16);
  box(carriage, steel, 0, 0, (zRail + zCup) / 2 + 0.1, 0.2, 0.16, zCup - zRail + 0.2, 0.04);
  box(carriage, teal, 0, 0, zCup, 0.52, 0.34, 0.52, 0.07);
  const probe = group(scene, spots[park], low, zCup);
  cyl(probe, white, 0, 1.4, 0, 0.2, 2.2, 32);
  cyl(probe, teal, 0, 2.72, 0, 0.26, 0.46, 32);
  cyl(probe, chrome, 0, 4.2, 0, 0.055, 2.6, 12);
  cyl(probe, edge, 0, 0.42, 0, 0.215, 0.3, 32);
  const bulb = mesh(
    probe,
    new T.SphereGeometry(0.16, 24, 16),
    mat(0xcfe9f2, 0.1, 0.05, { transparent: true, opacity: 0.75 }),
    0,
    0.17,
    0,
  );
  bulb.castShadow = false;

  // Sloped meter body. Each bench draws its own screen and adds its own keys.
  shadow(scene, meterX, 0.006, meterZ, 6.2, 5.4);
  const meter = group(scene, meterX, 0.62, meterZ);
  meter.rotation.x = 0.42;
  box(meter, rubber, 0, -0.2, 0, 3.9, 0.9, 3.5, 0.2);
  box(meter, white, 0, 0.1, 0, 3.66, 0.42, 3.26, 0.14);
  box(meter, edge, 0, 0.33, -0.42, 3.2, 0.06, 2.0, 0.03);
  const screen = texture(640, 400, () => {});
  film(meter, keep(new T.MeshBasicMaterial({ map: screen })), 0, 0.365, -0.42, 3.04, 1.86);
  for (const x of [-1.66, 1.66]) for (const z of [-1.46, 1.46]) screw(meter, x, 0.31, z, 0.07);
  cyl(scene, edge, meterX - 1.2, 1.45, meterZ - 1.75, 0.13, 0.3, 16).rotation.x = Math.PI / 2 - 0.42;
  const led = mat(0x24443f, 0, 0.4);
  function lamp(x, z = 1.12) {
    cyl(meter, led, x, 0.36, z, 0.13, 0.08, 20);
  }
  function key(x, w, label, pick, cap = teal, ink = '#ffffff', size = 0.3) {
    const g = group(meter, x, 0.34, 1.12);
    g.userData.pick = pick;
    box(g, cap, 0, 0.07, 0, w, 0.2, 0.62, 0.07);
    print(g, 0, 0.18, 0, w - 0.1, 0.5, label, size, ink);
    return g;
  }

  let lead;
  const leadMat = mat(0x15191c, 0, 0.5);
  function cable(x, y) {
    if (lead) {
      scene.remove(lead);
      lead.geometry.dispose();
    }
    const top = y + 2.95;
    const curve = new T.CatmullRomCurve3(
      [
        [x + 0.2, top - 0.2, zCup],
        [x + 0.95, top + 0.5, zCup + 0.3],
        [(x + meterX) / 2 + 1.1, 3 + (meterX - x) * 0.08, zCup + 1.1],
        [meterX - 1.2, 2.1, meterZ - 2.25],
        [meterX - 1.2, 1.5, meterZ - 1.85],
      ].map((p) => new T.Vector3(...p)),
    );
    lead = new T.Mesh(new T.TubeGeometry(curve, 40, 0.05, 8, false), leadMat);
    lead.castShadow = true;
    scene.add(lead);
  }
  const pos = { x: spots[park], y: low };
  const rig = { paint() {} };
  function place(x, y) {
    pos.x = x;
    pos.y = y;
    carriage.position.x = probe.position.x = x;
    probe.position.y = y;
    cable(x, y);
  }
  place(pos.x, low);
  let frame = 0,
    goal = pos.x,
    last = 0,
    began = 0;
  // Lift, slide, lower. Each leg runs at a steady bench speed, measured in real time
  // so a throttled tab cannot stall the probe.
  function travel(now) {
    frame = 0;
    const dt = Math.min(0.5, Math.max(0.001, (now - last) / 1000));
    last = now;
    const lift = 9 * dt,
      slide = 19 * dt;
    let { x, y } = pos;
    if (x !== goal) {
      if (y < high) y = Math.min(high, y + lift);
      else x = Math.abs(goal - x) <= slide ? goal : x + Math.sign(goal - x) * slide;
    } else if (y > low) y = Math.max(low, y - lift);
    place(x, y);
    rig.paint();
    if (x !== goal || y !== low) frame = requestAnimationFrame(travel);
  }
  return Object.assign(rig, {
    floor,
    zCup,
    meter,
    screen,
    led,
    lamp,
    key,
    beaker,
    tag,
    probe,
    teal,
    white,
    steel,
    enamel,
    // Send the probe to a rail position and highlight a vessel. `mark` names the beaker
    // to light when a bench keeps more than one set of vessels on the same positions.
    goTo(index, still, mark = index) {
      marks.forEach((m, i) => (m.visible = i === mark));
      if (goal !== spots[index]) began = performance.now();
      goal = spots[index];
      if (still) {
        cancelAnimationFrame(frame);
        frame = 0;
        place(goal, low);
      } else if (!frame && (pos.x !== goal || pos.y !== low)) {
        last = began = performance.now();
        frame = requestAnimationFrame(travel);
      }
    },
    // True while the probe is still travelling to the selected vessel.
    moving() {
      if (pos.x === goal && pos.y === low) return false;
      // A hidden tab may never draw a frame. Finish the move so the reading can settle.
      if (performance.now() - began < 2500) return true;
      cancelAnimationFrame(frame);
      frame = 0;
      place(goal, low);
      rig.paint();
      return false;
    },
    dispose() {
      cancelAnimationFrame(frame);
      lead?.geometry.dispose();
    },
  });
}
