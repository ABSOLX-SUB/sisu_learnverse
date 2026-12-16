import * as T from 'three';
import {
  V,
  box,
  ball,
  cyl,
  rod,
  group,
  material,
  mesh,
  texture,
  shade,
  consolidate,
  pi,
} from './studio.js';

// The courtyard looks along the veranda, at right angles to the classroom.
export const posterOrigin = V(7.15, 2.32, 36.5);
const sill = 22.35;
const cream = 0xffedc9,
  teal = 0x32665c,
  trim = 0x884326;
const gold = material(0xe0ac59, { roughness: 0.38, metalness: 0.32 });

function planter(p, side) {
  const g = group(p, side * 3.98, 0, 1.03);
  shade(g, 0, 0, 0, 2.3, 1.67, 0.67);
  cyl(g, 0xb95e37, 0, 0.437, 0, 0.44, 0.82, 0.319);
  cyl(g, 0xd27949, 0, 0.82, 0, 0.485, 0.146);
  cyl(g, 0x462c22, 0, 0.9, 0, 0.43, 0.019);
  for (let i = 0; i < 22; i++) {
    const a = i * 2.4;
    const h = 0.96 + (i % 6) * 0.171;
    const r = 0.85 - (h - 1) * 0.62;
    const x = r * Math.sin(a),
      z = r * Math.cos(a);
    rod(g, 0x597640, [0, 0.84, 0], [x, h, z], 0.015);
    const leaf = group(g, x, h, z);
    leaf.rotation.set(2.01 - (h - 1) * 1.56, a, 0, 'YXZ');
    ball(
      leaf,
      [0x345834, 0x668b3a, 0x38623b, 0x8ba046][i % 4],
      0,
      0.193,
      0,
      0.145,
      0.383,
      0.035,
      12,
    );
    rod(leaf, 0x8fa45a, [0, -0.12, 0.029], [0, 0.51, 0.024], 0.008, 0.002);
  }
}

export function doorway(scene, wood, wall) {
  const entry = group(scene, 0, 0, sill);
  entry.name = 'Classroom entrance';
  // A real opening with the original room visible through it at every angle.
  box(entry, wall, 0, 5.7, 0, 16.4, 2, 0.33);
  box(entry, trim, 0, 6.5, 0.31, 16.4, 0.16, 0.92);
  box(entry, cream, 0, 6.33, 0.25, 16.4, 0.17, 0.63);
  box(entry, wood, 0, 4.77, 0.071, 3.84, 0.23, 0.47, 0.022);
  box(entry, trim, 0, 4.89, 0.299, 3.98, 0.067, 0.16, 0.014);
  box(entry, trim, 0, 0.014, 0.057, 3.56, 0.028, 0.41, 0.009);
  for (const s of [-1, 1]) {
    box(entry, cream, s * 8.18, 2.81, 0.25, 0.52, 5.62, 0.63, 0.018);
    box(entry, wall, s * 4.935, 2.35, 0, 6.53, 4.7, 0.33);
    box(entry, teal, s * 4.935, 0.47, 0.175, 6.53, 0.94, 0.05);
    box(entry, wood, s * 4.935, 0.95, 0.219, 6.53, 0.078, 0.127);
    box(entry, trim, s * 4.935, 0.102, 0.206, 6.53, 0.204, 0.117);
    box(entry, wood, s * 1.713, 2.36, 0.058, 0.243, 4.72, 0.49, 0.015);
    box(entry, trim, s * 1.833, 2.342, 0.298, 0.067, 4.684, 0.102, 0.012);
    // Open leaves with inset panels, muntins and brass hardware.
    const door = group(entry, s * 1.669, 0, 0.314);
    door.rotation.y = -s * 1.006;
    const mid = s * 0.79;
    for (const edge of [0.081, 1.499])
      box(door, wood, s * edge, 2.327, 0, 0.162, 4.593, 0.129, 0.017);
    for (const [y, h] of [
      [0.18, 0.29],
      [2.03, 0.18],
      [4.519, 0.217],
    ])
      box(door, wood, mid, y, 0, 1.4, h, 0.129, 0.012);
    box(door, trim, mid, 1.127, 0, 1.271, 1.628, 0.077);
    box(door, wood, mid, 1.127, 0.047, 1.082, 1.407, 0.048, 0.016);
    box(door, 0x426662, mid, 3.261, -0.01, 1.281, 2.31, 0.034);
    for (const y of [2.876, 3.646]) box(door, wood, mid, y, 0.014, 1.295, 0.05, 0.074);
    box(door, wood, mid, 3.267, 0.014, 0.052, 2.309, 0.076);
    for (const y of [0.415, 2.048, 4.242]) cyl(door, gold, 0, y, 0, 0.047, 0.264);
    box(door, gold, s * 1.488, 1.863, 0.081, 0.121, 0.35, 0.048, 0.017);
    rod(door, gold, [s * 1.488, 1.945, 0.079], [s * 1.488, 1.945, 0.213], 0.037);
    rod(door, gold, [s * 1.488, 1.945, 0.21], [s * 1.212, 1.945, 0.21], 0.034);
    // Recessed corridor windows on either side.
    const x = s * 5.42;
    box(entry, trim, x, 3.05, 0.212, 2.407, 2.9, 0.128);
    box(entry, 0x3d6266, x, 3.05, 0.292, 2.196, 2.72, 0.052);
    box(entry, wood, x, 1.58, 0.304, 2.61, 0.113, 0.39, 0.018);
    for (const k of [-1, 1]) box(entry, cream, x + k * 0.354, 3.05, 0.333, 0.05, 2.75, 0.058);
    for (const y of [2.587, 3.513]) box(entry, cream, x, y, 0.333, 2.21, 0.05, 0.059);
    planter(entry, s);
  }
  const plaque = texture(768, 150, (c, w, h) => {
    c.fillStyle = '#214d48';
    c.fillRect(0, 0, w, h);
    c.strokeStyle = '#dca960';
    c.lineWidth = 4;
    c.strokeRect(10, 10, w - 20, h - 20);
    c.fillStyle = '#fff0ce';
    c.font = 'bold 78px Georgia';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillText('CLASSROOM', w / 2, h * 0.533);
  });
  box(entry, trim, 0, 5.424, 0.21, 2.98, 0.605, 0.129, 0.024);
  mesh(
    entry,
    new T.PlaneGeometry(2.93, 0.572),
    material(0xffffff, { map: plaque }),
    0,
    5.424,
    0.28,
  );
  for (const s of [-1, 1]) ball(entry, gold, s * 1.329, 5.424, 0.282, 0.034);
  // Complete the tile run around the corner where the two floors meet.
  box(entry, 0x956645, 0, -0.083, 7.59, 15.54, 0.132, 15.28);
  for (let i = -12; i < 2; i++)
    for (let j = 8; j <= 13; j++)
      box(
        entry,
        (i + j) % 2 ? 0xc78c66 : 0xe5b98d,
        7.15 - (j * 1.13 - 1.28),
        -0.04,
        14.15 + i * 1.13,
        1.122,
        0.08,
        1.122,
      );
  consolidate(entry);
  entry.visible = false;
  return entry;
}

// First retreat through the opening, then arc along the tiled walkway.
// One full scroll interval per leg lets the visitor stop in the doorway.
export function exitPose(cam, look, progress, wideZ, wideFov) {
  const smooth = T.MathUtils.smoothstep;
  const retreat = smooth(progress, 0, 1.16);
  const turn = smooth(progress, 1, 2);
  const lift = smooth(progress, 0, 0.76);
  const yaw = (turn * pi) / 2;
  const z = T.MathUtils.lerp(wideZ, 29.7, retreat) + 6.8 * turn;
  const x = -1.85 * Math.sin((turn * pi) / 2);
  const y = T.MathUtils.lerp(4.4, 2.62, lift) - 0.3 * turn;
  const pitch = T.MathUtils.lerp(Math.atan2(2.05 - 4.4, wideZ), 0.027, lift) * (1 - turn);
  cam.position.set(x, y, z);
  look.set(x + Math.sin(yaw) * 12, y + Math.tan(pitch) * 12, z - Math.cos(yaw) * 12);
  const doorFov = T.MathUtils.clamp((2 * Math.atan(0.46 / cam.aspect) * 180) / pi, 51, 96);
  cam.fov = T.MathUtils.lerp(T.MathUtils.lerp(wideFov, doorFov, lift), 36, turn);
}
