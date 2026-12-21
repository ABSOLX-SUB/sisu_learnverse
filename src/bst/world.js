import { gardenModel } from './garden-model.js';
import { smartModel } from './smart-model.js';
import { farmModel } from './farm-model.js';
import { targets } from './targets.js';
import { drawer, project } from '../et/projection.js';
const steel = '91a9ba',
  dark = '223c52',
  sun = 'ffb52e',
  soil = '8c4f35',
  leaf = '4b9c46',
  water = '32b5d7',
  white = 'fff4da',
  red = 'de533a',
  teal = '158a84';
export function landscape(zone = 0, angle = 0, fraction = 0.55, job = 0) {
  const parts = [],
    pins = [];
  const c = Math.cos(angle),
    s = Math.sin(angle);
  const rotate = (x, y, z) => [c * x + s * z, y, c * z - s * x];
  let X = 0,
    Z = 0,
    Y = 0.37,
    S = 1;
  function box(x, y, z, w, h, d, color, top = -1, tilt = 0, yaw = 0, glass = 0) {
    parts.push([
      ...rotate(X + x * S, Y + y * S, Z + z * S),
      w * S,
      h * S,
      d * S,
      color,
      top,
      angle + yaw,
      tilt,
      glass,
    ]);
  }
  const tube = (x, y, z, w, h, color, top = 1, tilt = 0, yaw = 0) =>
    box(x, y, z, w, h, w, color, top, tilt, yaw);
  function tree(x, z, size = 1) {
    tube(x, 0.12 * size, z, 0.055 * size, 0.24 * size, '94542f');
    for (let i = 0; i < 3; i++)
      tube(
        x,
        (0.25 + i * 0.098) * size,
        z,
        (0.32 - i * 0.06) * size,
        0.28 * size,
        ['205a3e', '337846', '569745'][i],
        0,
      );
  }
  function plant(x, z, y, h, flower) {
    tube(x, y + h * 0.5, z, 0.024, h, '467736');
    for (let i of [-1, 1])
      box(x + 0.05 * i, y + h * 0.68, z, 0.14, 0.04, 0.07, i === 1 ? '85be39' : leaf, -1, i * 0.53);
    if (flower) {
      tube(x, y + h, z, 0.13, 0.08, flower, 1.25);
      tube(x, y + h + 0.05, z, 0.06, 0.04, sun);
    }
  }
  function bottle(x, z, h, color) {
    tube(x, h * 0.41, z, 0.235, h * 0.82, color);
    tube(x, h * 0.86, z, 0.235, h * 0.12, color, 0.53);
    tube(x, h * 0.97, z, 0.13, h * 0.12, teal);
  }
  function shed(x, z, col) {
    box(x, 0.24, z, 0.8, 0.48, 0.61, white);
    box(x, 0.2, z + 0.31, 0.28, 0.4, 0.025, '764335');
    for (let i of [-1, 1]) {
      box(x + i * 0.215, 0.57, z, 0.51, 0.07, 0.75, col, -1, -i * 0.42);
      box(x + i * 0.28, 0.29, z + 0.31, 0.145, 0.15, 0.03, '5697aa');
    }
  }
  function tank(x, z, w, h, f) {
    tube(x, 0.04, z, w, 0.08, dark);
    tube(x, (h * f) / 2 + 0.08, z, w * 0.96, h * f, water);
    box(x, h / 2 + 0.08, z, w, h, w, steel, 1, 0, 0, 0.13);
    tube(x, h + 0.085, z, w, 0.027, 'abdfeb');
  }
  if (!zone) {
    box(0, -0.18, 0, 6.83, 0.31, 5.15, '885134');
    box(0, -0.025, 0, 6.84, 0.07, 5.16, '51626b');
    for (const x of [-1.7, 0, 1.7])
      for (let i = -10; i <= 10; i++) box(x, 0.017, i * 0.24, 0.018, 0.01, 0.12, white);
    for (const z of [-0.85, 0.85])
      for (let i = -13; i <= 13; i++) box(i * 0.24, 0.017, z, 0.12, 0.01, 0.018, white);
  }
  for (let id = 1; id <= 12; id++) {
    if (zone && zone !== id) continue;
    if (!zone) {
      X = (((id - 1) % 4) - 1.5) * 1.7;
      Z = (Math.floor((id - 1) / 4) - 1) * 1.7;
      pins.push(project(rotate(X, 0.67, Z + 0.38)));
    } else {
      S = 3.12;
      Y = -0.45;
    }
    box(0, 0.04, 0, 1.48, 0.08, 1.48, zone ? '234c5a' : 'abc86c');
    box(0, 0.089, 0, 1.43, 0.023, 1.43, zone ? 'dfebea' : id % 3 === 0 ? 'bbd487' : 'a4c96d');
    Y += 0.1 * S;
    if (zone)
      for (const [x, y, z] of targets[id]) pins.push(project(rotate(x * S, Y + y * S, z * S)));
    if (!zone) {
      box(0, 0.01, 0, 1.13, 0.02, 1.07, 'dbc69b');
      tree(-0.55, -0.53, 0.82);
      tree(0.56, -0.47, 1.1);
      for (let i = 0; i < 3; i++) box((i - 1) * 0.145, 0.015, 0.605, 0.128, 0.03, 0.19, 'ede0bf');
    }
    const f = zone ? fraction : 0.62;
    switch (id) {
      case 1:
        for (let i = 0; i < 3; i++) {
          const x = -0.39 + i * 0.39;
          box(
            x,
            0.067,
            0.13,
            0.34,
            0.134,
            0.86,
            job === 3 ? ['50352a', '775541', 'a17b54'][i] : soil,
          );
          for (let a = -1; a < 2; a++)
            plant(x, 0.13 + a * 0.29, 0.14, 0.13 + 0.17 * (i === 1 ? f : 0.3));
        }
        tube(-0.25, 0.431, -0.38, 0.045, 0.86, steel);
        for (let i = 0; i < 3; i++) {
          const r = (i * Math.PI * 2) / 3 + f * 3;
          box(-0.25, 0.818, -0.38, 0.42, 0.024, 0.024, dark, -1, 0, r);
          tube(-0.25 + 0.21 * Math.cos(r), 0.83, -0.38 - 0.21 * Math.sin(r), 0.1, 0.1, sun, 0.65);
        }
        box(0.25, 0.35, -0.34, 0.35, 0.51, 0.15, teal);
        box(0.25, 0.426, -0.26, 0.29, 0.135, 0.015, dark);
        box(0.116 + 0.13 * f, 0.426, -0.25, 0.27 * f + 0.005, 0.065, 0.015, '7af5a2');
        break;
      case 2:
        for (let i of [-1, 1])
          for (let k = 0; k < 8; k++)
            tube(0.5 * i, k * 0.099 + 0.05, 0.29 * i, 0.056, 0.099, k % 2 ? white : red);
        for (let k = 0; k < 3; k++)
          tube(
            0.23 * Math.cos(k * 2.095),
            0.315,
            -0.23 * Math.sin(k * 2.095),
            0.054,
            0.79,
            sun,
            1,
            0.635,
            k * 2.095,
          );
        tube(0, 0.65, 0, 0.31, 0.08, dark);
        box(0, 0.765, 0, 0.5, 0.15, 0.18, sun, -1, 0, f * 0.65);
        tube(0, 0.765, 0, 0.12, 0.553, dark, 1, Math.PI / 2, f * 0.65);
        break;
      case 3:
        for (let i = 0; i < 3; i++) {
          const x = (i - 1) * 0.415,
            h = 0.54 + i * 0.144;
          tank(x, 0, 0.38, h, 0.77);
          for (let k = 1; k <= 5; k++)
            box(x, 0.075 + (k * h) / 6, 0.192, k % 2 ? 0.065 : 0.115, 0.012, 0.01, dark);
          for (let j = 0; j < 6; j++)
            tube(
              x + 0.09 * Math.cos(j),
              0.105 + (0.38 * (1 - f) * j) / 5,
              0.08 * Math.sin(j),
              0.05,
              0.046,
              soil,
            );
        }
        break;
      case 4:
        if (!zone) {
          for (let i = -1; i <= 1; i++)
            for (let j of [-1, 1]) {
              box(j * 0.52, 0.21, i * 0.45, 0.035, 0.42, 0.035, white);
              box(j * 0.26, 0.565, i * 0.45, 0.64, 0.04, 0.04, white, -1, -j * 0.55);
            }
          box(0, 0.295, 0, 1, 0.57, 0.92, steel, -1, 0, 0, 0.14);
        }
        for (let i = -1; i <= 1; i++)
          for (let j = -1; j <= 1; j++) {
            let x = i * 0.384,
              z = j * 0.38;
            if (job === 12) {
              tube(x, 0.04, z, 0.295, 0.08, teal);
              for (const dir of [-1, 1])
                tube(x + dir * 0.025, 0.15, z, 0.014, 0.15, white, 1, dir * 0.34);
            } else tube(x, 0.11, z, 0.213, 0.22, job === 16 ? dark : 'bb6538', 1.35);
            tube(x, 0.22, z, 0.251, 0.024, job === 12 ? '7ad6ba' : soil);
            plant(x, z, 0.232, 0.065 + 0.29 * f + 0.065 * (1 - j));
            if (job === 12) box(x, 0.38, z, 0.345, 0.76, 0.345, steel, 1, 0, 0, 0.15);
            if ([11, 13, 14].includes(job)) tube(x, 0.28 + 0.12 * f, z, 0.093, 0.09, white);
          }
        break;
      case 5:
        box(0, 0.057, 0, 1.27, 0.114, 0.94, teal);
        box(0, 0.283, 0, 1.226, 0.352, 0.91, '4ac6da');
        box(0, 0.36, 0, 1.27, 0.62, 0.94, steel, -1, 0, 0, 0.12);
        for (let i = -1; i <= 1; i++) {
          let x = i * 0.3 + (f - 0.5) * 0.29,
            z = i * 0.26;
          box(x, 0.505, z, 0.202, 0.122, 0.094, i === 0 ? red : sun);
          box(x - 0.145, 0.51, z, 0.09, 0.11, 0.07, red, -1, 0.75);
          tube(x + 0.059, 0.566, z, 0.028, 0.016, dark);
          plant(-0.49, z, 0.46, 0.17);
        }
        break;
      case 6:
        if (!zone) shed(0.05, -0.18, red);
        else {
          tube(0, 0.733, 0, 0.47, 0.2, red, 0.36);
          tube(0, 0.632, 0, 0.21, 0.105, f > 0.45 ? sun : white);
          box(0, 0.038, 0, 1.24, 0.076, 1.03, 'dba459');
        }
        for (let i = 0; i < 6; i++) {
          const a = i * 1.047,
            r = job === 21 ? 0.34 : 0.17 + 0.32 * f;
          let x = zone ? r * Math.cos(a) : (i - 2.5) * 0.176,
            z = zone ? r * Math.sin(a) : 0.365;
          tube(x, 0.165, z, 0.145, 0.135, zone && job !== 21 ? sun : white, 0.67);
          tube(x, 0.252, z, 0.103, 0.08, zone && job !== 21 ? sun : white, 0.39);
          if (zone && job !== 21) box(x, 0.228, z + 0.056, 0.045, 0.032, 0.035, red);
        }
        break;
      case 7:
        for (let i of [-1, 1]) {
          tube(i * 0.255, 0.35, -0.175, 0.456, 0.7, steel);
          tube(i * 0.255, 0.748, -0.175, 0.456, 0.1, white, 0.45);
          tube(i * 0.255, 0.845, -0.175, 0.164, 0.11, teal);
        }
        for (let i = 0; i < 4; i++)
          bottle((i - 1.5) * 0.29, 0.31, 0.3 + f * 0.14, i % 2 ? white : 'ffc454');
        break;
      case 8:
        for (let i = -1; i <= 1; i++) {
          tube(i * 0.375, 0.32, -0.195, 0.075, 0.64, soil);
          for (let j = 0; j < 3; j++)
            tube(
              i * 0.375,
              0.54 + j * 0.113,
              -0.195,
              0.44 - j * 0.05,
              0.16,
              j === 0 ? '367943' : leaf,
              0.75,
            );
          for (let k = 0; k < 3; k++)
            tube(
              i * 0.375 + 0.106 * (k - 1),
              0.55 + 0.055 * (k % 2),
              0.002,
              0.079 + 0.047 * f,
              0.112,
              k % 2 ? red : sun,
              0.8,
            );
        }
        for (let a of [-0.274, 0.274]) {
          box(a, 0.1, 0.358, 0.49, 0.2, 0.334, 'd08442');
          for (let j = -1; j <= 1; j++)
            tube(a + j * 0.148, 0.224, 0.358, 0.137, 0.128, a > 0 ? sun : red, 0.8);
        }
        break;
      case 9:
        tank(-0.38, -0.28, 0.5, 0.76, 0.92 - 0.54 * f);
        tube(-0.38, 0.171, 0.081, 0.07, 0.66, teal, 1, Math.PI / 2, Math.PI / 2);
        tube(0.066, 0.171, 0.41, 0.068, 1.01, teal, 1, Math.PI / 2);
        box(0.28, 0.036, -0.025, 0.64, 0.072, 1.26, soil);
        for (let i = 0; i < 2; i++) {
          const x = 0.105 + i * 0.325;
          tube(x, 0.171, -0.063, 0.048, 1, dark, 1, Math.PI / 2, Math.PI / 2);
          for (let j = 0; j < 3; j++) {
            const z = 0.245 - j * 0.32;
            tube(x, 0.105, z, 0.08 + 0.12 * f, 0.037, water);
            plant(x, z, 0.123, 0.15 + 0.145 * f);
          }
        }
        break;
      case 10: {
        const a = f * 2 * Math.PI,
          dx = 0.172 * Math.sin(a),
          dy = 0.172 * Math.cos(a),
          reach = Math.sqrt(0.39 ** 2 - dx ** 2);
        box(0, 0.072, 0, 1.08, 0.144, 0.71, dark);
        tube(0, 0.288, 0, 0.52, 0.18, teal, 1, Math.PI / 2, Math.PI / 2);
        tube(dx, 0.288 + dy, 0.164, 0.103, 0.2, sun, 1, Math.PI / 2, Math.PI / 2);
        tube(dx / 2, 0.288 + dy + reach / 2, 0.234, 0.065, 0.39, red, 1, Math.asin(dx / 0.39));
        tube(0, 0.288 + dy + reach, 0.234, 0.333, 0.175, steel);
        for (let i of [-1, 1]) tube(0, 0.321 + dy + reach + 0.038 * i, 0.234, 0.34, 0.02, dark);
        box(0, 0.681, 0.234, 0.38, 0.612, 0.38, steel, 1, 0, 0, 0.105);
        break;
      }
      case 11:
        box(0, 0.067, 0, 1.28, 0.134, 0.94, teal);
        box(-0.24, 0.171, 0, 0.45, 0.085, 0.63, dark);
        for (let i = -3; i <= 3; i++)
          for (let k of [-1, 1]) box(-0.24 + k * 0.258, 0.162, 0.082 * i, 0.081, 0.043, 0.041, sun);
        for (let j = -1; j <= 1; j++) {
          const z = j * 0.285;
          box(0.289, 0.146, z, 0.52, 0.02, 0.032, white);
          tube(0.419, 0.253, z, 0.026, 0.211, steel);
          tube(0.419, 0.391, z, 0.149, 0.129, j <= 3 * f - 1 ? 'ffda43' : '713c46');
          tube(0.419, 0.482, z, 0.149, 0.065, j <= 3 * f - 1 ? 'ffed83' : '93545a', 0.55);
        }
        break;
      case 12:
        box(0, 0.04, 0, 0.32, 0.08, 1.32, 'd8b378');
        for (let i of [-1, 1]) {
          box(0.39 * i, 0.065, 0, 0.355, 0.13, 1.19, leaf);
          for (let k = -2; k <= 2; k++)
            plant(0.39 * i, k * 0.23, 0.13, 0.184 + f * 0.166 + k * 0.043, k % 2 ? 'ec477b' : sun);
        }
        tree(0, -0.5, 1.24);
    }
    Y -= 0.1 * S;
  }
  return { parts, pins };
}
export function scene(canvas, zone, job) {
  const paint = drawer(canvas);
  return (angle, f) => {
    const rear = f >= 1 / 3 && f < 2 / 3;
    const { parts, pins } =
      zone === 12 && !job
        ? rear
          ? gardenModel(46, 3, 2, angle)
          : gardenModel(46, 4, 1, angle, f)
        : zone === 11 && !job
          ? smartModel(41, 4, Math.round(740 + 30 * f), angle, f)
          : zone === 10 && !job
            ? farmModel(36, 4, 0, angle, f)
            : landscape(zone, angle, f, job);
    paint(parts);
    return pins;
  };
}
