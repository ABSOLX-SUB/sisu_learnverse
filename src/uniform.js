import * as T from 'three';
import { mesh, group, ball, line, box, consolidate } from './studio.js';

const shirt = 0xfffaf0,
  seam = 0xe4decc,
  navy = 0x273450,
  ink = 0x211b21;

// Cross sections run from hem to shoulder. Each ring has its own centre
// so folds, the heel and the calf follow the silhouette in profile.
function loft(parent, material, rings, wrinkle = 0) {
  const xyz = [],
    uv = [],
    indices = [],
    n = 32;
  rings.forEach(([y, w, d, x = 0, z = 0], i) => {
    for (let j = 0; j < n; j++) {
      const a = (j * 2 * Math.PI) / n;
      const f = 1 + wrinkle * (Math.sin(7 * a + y * 3) + 0.6 * Math.sin(13 * a - y * 7));
      xyz.push(x + w * f * Math.sin(a), y, z + d * f * Math.cos(a));
      uv.push(j / n, i / (rings.length - 1));
      const k = i * n + j,
        l = i * n + ((j + 1) % n);
      if (i) indices.push(k - n, l - n, k, k, l - n, l);
    }
  });
  const last = (rings.length - 1) * n;
  for (let j = 1; j < n - 1; j++) indices.push(0, j + 1, j, last, last + j, last + j + 1);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(xyz, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(uv, 2));
  geo.setIndex(indices);
  geo.computeVertexNormals();
  return mesh(parent, geo, material);
}

export function tunic(base, skin, girl) {
  loft(base, skin, [
    [-0.25, 0.113, 0.103],
    [-0.145, 0.095, 0.09],
    [0.034, 0.096, 0.102, 0, -0.016],
  ]);
  loft(
    base,
    shirt,
    [
      [-0.86, 0.239, 0.153],
      [-0.82, 0.26, 0.163],
      [-0.797, 0.273, 0.171],
      [-0.765, 0.256, 0.157],
      [-0.73, 0.265, 0.162],
      [-0.59, 0.254, 0.158],
      [-0.426, 0.274, 0.183],
      [-0.33, 0.303, 0.161],
      [-0.267, 0.304, 0.139],
      [-0.225, 0.249, 0.126],
      [-0.174, 0.123, 0.112],
      [-0.164, 0.081, 0.084],
    ],
    0.015,
  );
  loft(base, seam, [
    [-0.228, 0.158, 0.145],
    [-0.212, 0.159, 0.14],
    [-0.138, 0.125, 0.113],
    [-0.136, 0.105, 0.101],
  ]);
  for (const s of [-1, 1]) {
    const tab = box(base, shirt, s * 0.078, -0.242, -0.133, 0.093, 0.137, 0.026, 0.012);
    tab.rotation.set(0.19, -s * 0.33, s * 0.47);
  }
  for (const y of [-0.34, -0.458, -0.57, -0.69, -0.796])
    ball(base, seam, 0, y, y > -0.52 ? -0.183 : -0.164, 0.012, 0.012, 0.007, 10);
  if (!girl)
    loft(base, navy, [
      [-1.058, 0.23, 0.156, 0, 0.011],
      [-0.994, 0.269, 0.185, 0, 0.01],
      [-0.89, 0.253, 0.167],
      [-0.84, 0.246, 0.155],
    ]);
  loft(base, ink, [
    [-0.894, 0.264, 0.18],
    [-0.837, 0.26, 0.169],
  ]);
  box(base, 0xa88454, 0, -0.865, -0.177, 0.085, 0.044, 0.012, 0.005);
}

export function sleeves(torso, s, skin) {
  const arm = group(torso, s * 0.273, -0.303, 0);
  loft(
    arm,
    shirt,
    [
      [-0.253, 0.103, 0.116, s * 0.056],
      [-0.228, 0.106, 0.117, s * 0.053],
      [-0.169, 0.099, 0.111, s * 0.043],
      [-0.11, 0.109, 0.12, s * 0.031],
      [-0.03, 0.107, 0.124, s * 0.013],
      [0.032, 0.091, 0.11],
      [0.078, 0.053, 0.084, -s * 0.014],
      [0.091, 0.019, 0.047, -s * 0.029],
    ],
    0.02,
  );
  loft(arm, seam, [
    [-0.254, 0.103, 0.117, s * 0.056],
    [-0.246, 0.106, 0.118, s * 0.055],
  ]);
  loft(arm, skin, [
    [-0.421, 0.062, 0.063, s * 0.067],
    [-0.337, 0.07, 0.074, s * 0.066],
    [-0.213, 0.079, 0.084, s * 0.051],
  ]);
  consolidate(arm);
  const elbow = group(arm, s * 0.067, -0.41, 0);
  loft(elbow, skin, [
    [-0.365, 0.042, 0.044, -s * 0.017],
    [-0.315, 0.04, 0.045, -s * 0.018],
    [-0.219, 0.054, 0.057, -s * 0.014],
    [-0.117, 0.069, 0.07, -s * 0.009],
    [-0.063, 0.07, 0.069],
    [0.006, 0.062, 0.066],
    [0.041, 0.048, 0.05],
    [0.059, 0.023, 0.022],
  ]);
  ball(elbow, skin, -s * 0.017, -0.382, -0.008, 0.041, 0.069, 0.056, 14);
  for (let j = 0; j < 4; j++) {
    const finger = ball(
      elbow,
      skin,
      -s * 0.028,
      -0.436 + Math.abs(1 - j) * 0.008,
      -0.044 + j * 0.023,
      0.015,
      0.049,
      0.015,
      10,
    );
    finger.rotation.z = -s * 0.24;
  }
  ball(elbow, skin, -s * 0.032, -0.386, -0.056, 0.02, 0.049, 0.021, 10).rotation.x = 0.47;
  consolidate(elbow);
  arm.rotation.z = s * 0.051;
  return { s, arm, elbow };
}

export function trousers(body, s, skin, girl) {
  const thigh = group(body, s * 0.134, -0.962, 0);
  const knee = group(thigh, 0, -0.539, 0);
  const foot = group(knee, 0, -0.524, 0);
  if (girl)
    loft(thigh, skin, [
      [-0.548, 0.083, 0.087],
      [-0.31, 0.107, 0.116],
    ]);
  else
    loft(
      thigh,
      navy,
      [
        [-0.56, 0.103, 0.107],
        [-0.48, 0.106, 0.116],
        [-0.439, 0.107, 0.124],
        [-0.31, 0.117, 0.128],
        [-0.16, 0.129, 0.15, 0, 0.009],
        [0.002, 0.137, 0.174, 0, 0.01],
        [0.064, 0.111, 0.129],
      ],
      0.016,
    );
  if (girl) {
    loft(knee, skin, [
      [-0.34, 0.058, 0.062, 0, 0.006],
      [-0.32, 0.064, 0.074, 0, 0.011],
      [-0.182, 0.082, 0.094, 0, 0.022],
      [-0.116, 0.081, 0.086, 0, 0.007],
      [-0.061, 0.076, 0.078],
      [0, 0.083, 0.089],
      [0.049, 0.07, 0.072],
      [0.078, 0.025, 0.031],
    ]);
    loft(knee, shirt, [
      [-0.541, 0.062, 0.066],
      [-0.411, 0.063, 0.068],
      [-0.316, 0.074, 0.081, 0, 0.013],
      [-0.307, 0.076, 0.083, 0, 0.014],
      [-0.284, 0.074, 0.082, 0, 0.015],
    ]);
  } else
    loft(
      knee,
      navy,
      [
        [-0.536, 0.094, 0.108],
        [-0.509, 0.098, 0.103],
        [-0.477, 0.091, 0.099, 0, 0.008],
        [-0.446, 0.095, 0.103],
        [-0.361, 0.092, 0.096],
        [-0.16, 0.104, 0.111, 0, 0.013],
        [-0.084, 0.099, 0.101],
        [-0.055, 0.106, 0.11],
        [0.009, 0.102, 0.109],
        [0.059, 0.08, 0.077],
        [0.095, 0.031, 0.035],
      ],
      0.018,
    );
  loft(foot, ink, [
    [-0.093, 0.093, 0.175, 0, -0.066],
    [-0.073, 0.095, 0.18, 0, -0.066],
    [-0.048, 0.09, 0.169, 0, -0.063],
    [-0.032, 0.086, 0.144, 0, -0.039],
    [0.002, 0.082, 0.111, 0, -0.009],
    [0.029, 0.075, 0.085, 0, 0.012],
  ]);
  loft(foot, 0x14151b, [
    [-0.118, 0.091, 0.174, 0, -0.067],
    [-0.112, 0.098, 0.183, 0, -0.066],
    [-0.088, 0.097, 0.182, 0, -0.066],
  ]);
  for (let j = 0; j < 3; j++)
    line(
      foot,
      0x423e42,
      [
        [-0.048, -0.016 - j * 0.013, -0.082 - j * 0.025],
        [0, 0.004 - j * 0.012, -0.091 - j * 0.025],
        [0.048, -0.016 - j * 0.013, -0.082 - j * 0.025],
      ],
      0.005,
    );
  consolidate(foot);
  return { s, thigh, knee, foot };
}
