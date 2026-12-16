import * as T from 'three';
import { group, mesh, ball, line, consolidate, pi, material } from './studio.js';

const smooth = (v, lo, hi) => T.MathUtils.smoothstep(v, lo, hi);
const gauss = (t) => Math.exp(-t * t);
const tau = pi * 2;
// Uniform cubic sections around the skull. Front is -Z, positive Y is up.
function surface(parent, mat, n, rows, sample) {
  const xyz = [],
    uv = [],
    indices = [];
  for (let i = 0; i <= rows; i++)
    for (let j = 0; j < n; j++) {
      xyz.push(...sample((j * tau) / n, i / rows));
      uv.push(j / n, i / rows);
      const a = i * n + j,
        b = i * n + ((j + 1) % n);
      if (i) indices.push(a - n, a, b - n, b - n, a, b);
    }
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return mesh(parent, geo, mat);
}

// Chin, jaw, cheekbones, temples and crown. The nose and lips are part of
// the continuous surface, so the profile stays clean throughout a turn.
const profile = [
  [0, 0.002, -0.119, -0.115],
  [0.004, 0.04, -0.148, -0.068],
  [0.015, 0.066, -0.16, 0.004],
  [0.037, 0.089, -0.16, 0.075],
  [0.06, 0.112, -0.166, 0.112],
  [0.09, 0.134, -0.166, 0.145],
  [0.124, 0.15, -0.171, 0.169],
  [0.159, 0.155, -0.167, 0.182],
  [0.191, 0.155, -0.178, 0.187],
  [0.235, 0.156, -0.174, 0.184],
  [0.28, 0.15, -0.154, 0.169],
  [0.33, 0.124, -0.121, 0.144],
  [0.36, 0.075, -0.074, 0.099],
  [0.375, 0.001, 0.008, 0.009],
];
function sculpt(parent, skin) {
  surface(parent, skin, 72, 60, (a, t) => {
    const u = t * (profile.length - 1),
      i = Math.min(profile.length - 2, Math.floor(u)),
      f = u - i;
    const [y, r, front, back] = profile[i].map((v, k) => {
      const l = profile[Math.max(0, i - 1)][k],
        b = profile[i + 1][k],
        h = profile[Math.min(profile.length - 1, i + 2)][k];
      return v + 0.5 * f * (b - l + f * (2 * l - 5 * v + 4 * b - h + f * (3 * (v - b) + h - l)));
    });
    const x = r * Math.sin(a),
      b = Math.cos(a);
    let z = front + (back - front) * (0.5 - 0.5 * b);
    if (b > 0) {
      const ax = Math.abs(x);
      z -=
        0.021 * gauss(x / 0.024) * gauss((y - 0.111) / 0.018) +
        0.014 * gauss(x / 0.019) * gauss((y - 0.139) / 0.04);
      z -= 0.009 * gauss((ax - 0.017) / 0.012) * gauss((y - 0.105) / 0.01);
      z -= 0.007 * gauss(x / 0.036) * (gauss((y - 0.077) / 0.006) + gauss((y - 0.062) / 0.007));
      z += 0.005 * gauss((ax - 0.068) / 0.036) * gauss((y - 0.158) / 0.016);
      z -= 0.007 * gauss((ax - 0.085) / 0.04) * gauss((y - 0.125) / 0.026);
    }
    return [x, y, z];
  });
}
function locks(parent, id, base, accent) {
  const girl = id % 2;
  // The cap follows a high forehead, small sideburns and a low nape.
  function cap(a, t) {
    const front = Math.cos(a),
      s = Math.sin(a);
    const lower =
      -0.76 +
      0.87 * smooth(front, -0.55, 0.27) +
      0.3 * smooth(front, 0.27, 0.87) -
      0.34 * gauss((front - 0.24) / 0.12) +
      0.034 * Math.sin(4 * a + id);
    const v = lower + (pi / 2 - lower) * t;
    const taper = 1 - (1 - smooth(t, 0, 0.26)) * (0.09 + 0.235 * smooth(-front, 0.1, 0.9));
    const d = 1 + 0.009 * Math.sin(17 * a + 4 * v) * Math.cos(v);
    return [
      0.174 * s * Math.cos(v) * d * taper,
      0.199 + 0.204 * Math.sin(v),
      0.013 - 0.205 * front * Math.cos(v) * d * taper,
    ];
  }
  const capMesh = surface(parent, base, 80, 28, cap);
  capMesh.material.side = T.DoubleSide;
  for (let j = 0; j < 20; j++) {
    const at = (j * tau) / 20;
    const points = Array.from({ length: 8 }, (_, k) =>
      cap(
        at + 0.24 * Math.sin((k / 7) * pi) * (girl ? Math.sign(Math.sin(at)) : 1),
        0.15 + k * 0.104,
      ),
    );
    line(parent, j % 3 ? base : accent, points, 0.0021);
  }
  if (id === 0) {
    for (let j = 0; j < 7; j++) {
      const x = (j - 3) * 0.039;
      const curl = ball(
        parent,
        j % 3 ? base : accent,
        x,
        0.352 - x * x * 2.9,
        -0.071,
        0.061,
        0.057,
        0.131,
        24,
      );
      curl.rotation.set(-0.4, -0.41, -0.1);
    }
    line(
      parent,
      base,
      [
        [-0.014, 0.389, -0.083],
        [0.049, 0.342, -0.158],
        [0.116, 0.291, -0.134],
        [0.136, 0.266, -0.095],
      ],
      0.014,
    );
  } else if (id === 2) {
    for (let j = 0; j < 48; j++) {
      const a = j * 2.4,
        r = Math.sqrt((j + 0.5) / 48) * 0.151;
      const x = r * Math.cos(a),
        z = r * Math.sin(a);
      ball(
        parent,
        j % 5 ? base : accent,
        x,
        0.39 - 3.65 * r * r,
        -0.028 + z,
        0.042,
        0.046 + 0.009 * Math.sin(j),
        0.044,
        14,
      );
    }
  } else {
    for (const s of [-1, 1]) {
      line(
        parent,
        base,
        [
          [s * 0.028, 0.307, -0.165],
          [s * 0.103, 0.284, -0.127],
          [s * 0.147, 0.231, -0.074],
          [s * 0.151, 0.183, -0.054],
        ],
        0.009,
      );
      line(
        parent,
        accent,
        [
          [s * 0.12, 0.275, -0.111],
          [s * 0.155, 0.218, -0.055],
          [s * 0.142, 0.152, -0.048],
          [s * 0.148, 0.124, -0.06],
        ],
        0.0031,
      );
    }
  }
}
function tieHair(head, id, base, accent) {
  const tails = [];
  if (id % 2 === 0) return tails;
  const pony = id === 3;
  for (const s of pony ? [1] : [-1, 1]) {
    const tail = group(head, pony ? 0 : s * 0.095, pony ? 0.224 : 0.135, pony ? 0.18 : 0.128);
    if (pony) {
      surface(tail, base, 30, 26, (a, t) => {
        const radius = 0.005 + 0.069 * Math.pow(Math.sin(pi * t * 0.94), 0.8);
        return [
          Math.sin(a) * radius + 0.024 * Math.sin(t * pi),
          0.019 - (1 - t) * 0.393,
          0.137 * (1 - t * t * t) + 0.038 * Math.sin(t * pi) - radius * Math.cos(a),
        ];
      });
      ball(tail, base, 0, -0.012, 0.034, 0.059, 0.05, 0.067);
    } else
      for (let i = 0; i < 10; i++) {
        const r = 0.049 - i * 0.0028;
        ball(
          tail,
          i % 2 ? base : accent,
          s * (i * 0.006 + 0.008 * Math.cos(pi * i)),
          -i * 0.036,
          0.019 + i * 0.006,
          r,
          r * 1.37,
          r,
          16,
        ).rotation.z = 0.45 * Math.cos(pi * i);
      }
    const x = pony ? 0 : s * 0.049,
      y = pony ? -0.015 : -0.281,
      z = pony ? 0.047 : 0.079;
    for (const k of [-1, 1])
      ball(tail, 0xffeed7, x + k * 0.031, y, z + 0.042, 0.039, 0.021, 0.015).rotation.z = k * 0.42;
    ball(tail, 0xfffaf0, x, y, z + 0.05, 0.018);
    consolidate(tail);
    tails.push(tail);
  }
  return tails;
}

export function studentHead(torso, id, tone) {
  const head = group(torso, 0, -0.094, -0.043);
  const fixed = group(head),
    eyes = [];
  const skin = material(tone, { roughness: 0.84 });
  const hair = material([0x21181a, 0x22191d, 0x21191a, 0x23191c][id], { roughness: 0.65 });
  const accent = material(0x302224, { roughness: 0.69 });
  const ink = 0x281719;
  sculpt(fixed, skin);
  locks(fixed, id, hair, accent);
  for (const s of [-1, 1]) {
    const ear = group(fixed, s * 0.15, 0.135, 0.006);
    ear.rotation.z = -s * 0.13;
    ball(ear, skin, 0, 0, 0, 0.025, 0.047, 0.029);
    ball(ear, 0x914a32, s * 0.019, 0.002, -0.003, 0.006, 0.027, 0.017);
    line(
      ear,
      skin,
      [
        [s * 0.019, -0.011, -0.009],
        [s * 0.026, 0.009, -0.009],
        [s * 0.02, 0.021, 0.006],
      ],
      0.0045,
    );
    const eye = group(head, s * 0.065, 0.155, -0.146);
    eye.rotation.y = -s * 0.437;
    ball(eye, 0xffeed9, 0, 0, 0, 0.031, 0.015, 0.007);
    ball(eye, 0x542c20, -s * 0.003, 0.001, -0.005, 0.013, 0.014, 0.006, 16);
    ball(eye, ink, -s * 0.003, 0.001, -0.01, 0.008, 0.01, 0.004, 12);
    ball(eye, 0xfff9e5, -s * 0.007, 0.006, -0.014, 0.003, 0.003, 0.0015, 8);
    line(
      eye,
      ink,
      [
        [-0.032, 0.001, 0.001],
        [0, 0.015, -0.004],
        [0.032, 0.001, 0.001],
      ],
      0.0028,
    );
    eyes.push(eye);
    line(
      fixed,
      ink,
      [
        [s * 0.034, 0.19, -0.175],
        [s * 0.062, 0.201, -0.166],
        [s * 0.083, 0.2, -0.152],
        [s * 0.101, 0.191, -0.135],
      ],
      0.0051,
    );
    ball(fixed, 0x78402e, s * 0.015, 0.101, -0.185, 0.004, 0.0025, 0.004, 12);
  }
  line(
    fixed,
    0x71312c,
    [
      [-0.044, 0.077, -0.147],
      [-0.027, 0.071, -0.162],
      [0, 0.069, -0.171],
      [0.027, 0.071, -0.162],
      [0.044, 0.077, -0.147],
    ],
    0.0028,
  );
  consolidate(fixed);
  const tails = tieHair(head, id, hair, accent);
  head.scale.set(1 + (id - 1) * 0.018, 1 + (id === 0 ? 0.034 : 0), 1);
  return (t, a, yaw, pace, reading, index) => {
    const idle = t * 0.77 + index * 3.74;
    const blink = (t + index * 1.73) % (3.57 + index * 0.28);
    for (const eye of eyes) eye.scale.y = 0.06 + 0.94 * smooth(Math.abs(blink - 0.093), 0, 0.09);
    const look = 0.5 + 0.5 * Math.sin(idle * 0.87);
    head.rotation.set(
      0.004 + 0.156 * reading + 0.033 * Math.sin(1.8 * idle) - 0.024 * pace * Math.sin(2 * a - 0.4),
      0.185 * reading * Math.sin(idle) -
        yaw * (0.105 + 0.16 * look) +
        0.037 * pace * Math.sin(a - 0.47),
      0.045 * Math.sin(idle * 1.3) - 0.019 * pace * Math.cos(a),
    );
    tails.forEach((tail, j) => {
      tail.rotation.x =
        -0.123 -
        pace * (0.105 + 0.095 * Math.sin(2 * a - 0.87 + j * 0.25)) +
        0.025 * Math.sin(2 * idle);
      tail.rotation.z = pace * 0.129 * Math.sin(a - 0.96) + 0.027 * Math.cos(idle);
    });
  };
}
