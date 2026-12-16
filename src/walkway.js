import * as T from 'three';
import { group, box, cyl, line, shade, consolidate, pi } from './studio.js';

import { tunic, sleeves, trousers } from './uniform.js';
import { studentHead } from './student-head.js';
const floor = -2.32;

// The uniform hem drapes between the two moving knees. Each side follows
// its own leg, while the centre of the pleat averages their movement.
function pleats(parent) {
  const cloth = cyl(parent, 0x32456a, 0, -1.17, 0, 0.29, 0.6, 0.405, 64);
  const geo = cloth.geometry;
  const v = geo.attributes.position;
  const rest = v.clone();
  return (legs) => {
    const [a, b] = legs.map(({ thigh }) => thigh.rotation.x);
    for (let i = 0; i < v.count; i++) {
      const x = rest.getX(i),
        z = rest.getZ(i),
        y = rest.getY(i);
      const lower = (0.3 - y) / 0.6;
      const ripple = 1 + 0.032 * lower * Math.sin(16 * Math.atan2(z, x));
      const angle = T.MathUtils.lerp(a, b, smooth(x, -0.26, 0.26));
      const shift = lower * 0.47 * Math.sin(angle);
      v.setXYZ(
        i,
        x * ripple,
        y + lower * 0.438 * (1 - Math.cos(angle)),
        z * (0.78 + 0.075 * lower) * ripple - shift,
      );
    }
    v.needsUpdate = true;
    geo.computeVertexNormals();
  };
}

const uniforms = [
  [1, 0xb26b45, 0x934435, 0xca6145],
  [2, 0x935133, 0x1d3048, 0x37668a],
  [3, 0xc98255, 0x344641, 0x518678],
  [0, 0xac6642, 0x452e48, 0x74547f],
];
const smooth = (v, a, b) => T.MathUtils.smoothstep(v, a, b);

function student(scene, index) {
  const [id, skin, trim, fabric] = uniforms[index];
  const girl = id % 2 === 1;
  const body = group(scene);
  const torso = group(body);
  const base = group(torso);
  const gaze = studentHead(torso, id, skin);
  tunic(base, skin, girl);
  const drape = girl ? pleats(body) : null;
  const arms = [],
    legs = [];
  for (const s of [-1, 1]) {
    arms.push(sleeves(torso, s, skin));
    legs.push(trousers(body, s, skin, girl));
    line(
      base,
      trim,
      [
        [s * 0.202, -0.79, 0.208],
        [s * 0.213, -0.31, 0.107],
        [s * 0.183, -0.177, -0.019],
        [s * 0.201, -0.26, -0.127],
        [s * 0.193, -0.475, -0.148],
        [s * 0.231, -0.673, -0.083],
        [s * 0.259, -0.773, 0.028],
        [s * 0.212, -0.836, 0.207],
      ],
      0.032,
    );
    box(base, trim, s * 0.228, -0.653, -0.102, 0.071, 0.053, 0.032, 0.012).rotation.y = -s * 0.73;
  }
  // Soft satchel with piping, top handle, badge and pocket.
  line(
    base,
    trim,
    [
      [-0.08, -0.37, 0.234],
      [-0.066, -0.26, 0.23],
      [0.072, -0.26, 0.23],
      [0.087, -0.37, 0.23],
    ],
    0.019,
  );
  box(base, trim, 0, -0.669, 0.255, 0.552, 0.716, 0.257, 0.118);
  box(base, fabric, 0, -0.67, 0.306, 0.538, 0.679, 0.243, 0.098);
  box(base, trim, 0, -0.799, 0.421, 0.458, 0.263, 0.116, 0.054);
  box(base, fabric, 0, -0.816, 0.444, 0.442, 0.226, 0.118, 0.047);
  box(base, 0xf6b552, 0.133, -0.712, 0.506, 0.022, 0.068, 0.012, 0.005);
  box(base, 0xfcede1, 0, -0.516, 0.436, 0.138, 0.083, 0.013, 0.006);
  box(base, trim, 0, -0.511, 0.446, 0.089, 0.014, 0.008);
  for (const s of [-1, 1]) {
    line(
      base,
      trim,
      [
        [s * 0.272, -0.755, 0.301],
        [s * 0.268, -0.441, 0.301],
        [s * 0.204, -0.349, 0.301],
        [0, -0.326, 0.301],
      ],
      0.008,
    );
    line(
      base,
      fabric,
      [
        [s * 0.249, -0.722, 0.319],
        [s * 0.235, -0.876, 0.357],
        [s * 0.197, -0.933, 0.391],
      ],
      0.011,
    );
    box(base, 0xd6a262, s * 0.272, -0.528, 0.306, 0.018, 0.085, 0.025, 0.006).rotation.x = 0.17;
  }
  line(
    base,
    trim,
    [
      [-0.213, -0.767, 0.475],
      [-0.174, -0.729, 0.5],
      [0, -0.724, 0.505],
      [0.174, -0.729, 0.5],
      [0.213, -0.767, 0.475],
    ],
    0.006,
  );
  consolidate(base);
  const shadow = shade(scene, 0, floor, 0, 1.48, 0.87, 0.54);
  // One foot stays planted through each stance interval. Bend the two leg segments
  // to the ankle target, lifting the trailing foot on its way forward.
  return function pose(x, z, yaw, scale, distance, pace, t, reading) {
    shadow.position.set(x, floor + 0.005, z);
    shadow.scale.set(scale, scale, 1);
    body.scale.setScalar(scale);
    const phase = distance / (1.41 * scale) + index * 0.5;
    const a = phase * 2 * pi;
    const sway = Math.sin(a);
    const height = 2.14 - pace * (0.03 + 0.033 * Math.cos(a * 2));
    body.position.set(x, floor + height * scale, z);
    body.rotation.y = yaw;
    // Pivot at the waist so the hips stay centred over the planted foot.
    const breathe = Math.sin(2.18 * t + index);
    const lean = -0.05 * pace - 0.03 + 0.012 * breathe;
    const roll = 0.036 * sway * pace + 0.018 * Math.sin(1.43 * t + index);
    torso.rotation.set(
      lean,
      -0.092 * Math.cos(a - 0.32) * pace + 0.036 * Math.sin(t + index),
      roll,
    );
    torso.position.set(-roll * 0.85, 0.006 * breathe, lean * 0.85);

    const idle = t * 0.77 + index * 3.74;
    gaze(t, a, yaw, pace, reading, index);
    for (const { s, arm, elbow } of arms) {
      arm.rotation.x =
        s * 0.333 * pace * Math.cos(a) -
        0.079 +
        0.03 * Math.sin(idle) +
        (s > 0 ? 0.4 * reading : 0);
      elbow.rotation.x = 0.206 + 0.115 * pace * (1 + s * sway) + reading * (s > 0 ? 2.25 : 0.03);
      elbow.rotation.z = -s * (s > 0 ? 0.48 : 0.07) * reading;
    }
    for (const { s, thigh, knee, foot } of legs) {
      const p = (phase + (s > 0 ? 0.5 : 0)) % 1;
      const swing = Math.max(0, 2 * p - 1);
      const reach = pace * (p < 0.5 ? 0.3525 - 1.41 * p : -0.3525 + 0.705 * smooth(swing, 0, 1));
      const down = height - 0.962 - 0.118 - 0.153 * Math.sin(swing * pi) * pace;
      const length = Math.min(1.063, Math.hypot(reach, down));
      const bend = Math.acos(
        T.MathUtils.clamp((length * length - 0.539 ** 2 - 0.524 ** 2) / (2 * 0.539 * 0.524), -1, 1),
      );
      thigh.rotation.x =
        Math.atan2(reach, down) +
        Math.atan2(0.524 * Math.sin(bend), 0.539 + 0.524 * Math.cos(bend));
      knee.rotation.x = -bend;
      foot.rotation.x = bend - thigh.rotation.x - 0.27 * Math.sin(swing * pi) * pace;
    }
    drape?.(legs);
  };
}

// Smoothly decelerate at an exact stopping distance, then repeat in reverse on departure.
function approach(seconds, speed) {
  const d = 0.65;
  return speed * (seconds < d ? seconds ** 2 / (2 * d) : seconds - d / 2);
}
export function walkway(scene) {
  const poses = uniforms.map((_, i) => student(scene, i));
  return (t, span, aspect) => {
    const portrait = aspect < 0.8;
    const scale = portrait
      ? Math.min(0.86, 0.66 + aspect * 0.28)
      : Math.min(1, 0.835 + aspect * 0.109);
    const edge = 3 * aspect + 1.36;
    poses.forEach((pose, i) => {
      const dir = i % 2 === 0 ? 1 : -1;
      const size = scale * [1.073, 1.137, 1.07, 1.105][i];
      const speed = size * [1.18, 1.27, 1.26, 1.32][i];
      const walkTime = t + i * 2.41;
      if (i > 1) {
        // Two passing lanes, timed so the centre of the wall stays clear between groups.
        const z = i === 2 ? 2.56 : 3.46;
        const reach = edge * (1 - z / 9) + 0.64;
        const period = (2 * reach) / speed + (i === 2 ? 3.1 : 4.7);
        const seconds = (t + (i === 2 ? (0.33 * reach) / speed : period - 2.25)) % period;
        const dist = seconds * speed;
        pose(dir * (dist - reach), z, -dir * pi * 0.496, size, dist, 1, walkTime, 0);
        return;
      }
      const z = i === 0 ? 0.56 : 1.58;
      const spot = -dir * span * (portrait ? 0.438 : 0.442) * (1 - z / 9);
      const before = (edge + dir * spot) / speed + 0.325;
      const hold = i === 0 ? 7.5 : 6.7;
      const period = (2 * edge) / speed + 0.65 + hold + 1.7;
      const seconds = ((t + before + (i === 0 ? 2.15 : 4.52)) % period) - before;
      const remaining = Math.max(0, -seconds);
      const elapsed = Math.max(0, seconds - hold);
      const dist = approach(elapsed, speed) - approach(remaining, speed);
      const pace = smooth(remaining + elapsed, 0, 0.65);
      const reading = 1 - smooth(remaining + elapsed, 0.01, 0.87);
      const yaw = -dir * (pi * 0.493 * (1 - reading) + reading * 0.27);
      pose(spot + dir * dist, z, yaw, size, dist + edge, pace, walkTime, reading);
    });
  };
}
