import { bench } from './bench.js';
const bark = '915030',
  wood = 'f7ce8a',
  green = '248449',
  lime = '98cb37',
  soil = '764333',
  gold = 'ffba36',
  ink = '19384b',
  clay = 'cd603b',
  cream = 'ffe8b9',
  blue = '53bceb';
export function plantModel(id, n = 0, v = 0, angle = 0, p = 1) {
  const { parts, pins, tube, box, tag } = bench(angle + 0.39);
  const pin = (i, x, z = 1.27) => tag(x, 0.24, z, 'ABC'[i]);
  function stick(x, y, z, u, b, w, width, color) {
    const span = Math.hypot(u - x, w - z);
    box(
      (x + u) / 2,
      (y + b) / 2,
      (z + w) / 2,
      width,
      Math.hypot(span, b - y),
      width,
      color,
      1,
      -Math.atan2(span, b - y),
      Math.atan2(z - w, u - x),
    );
  }
  function leaf(x, y, z, r, k, col = green) {
    // Two tapering blades share a midrib.
    const dx = Math.cos(r) * k,
      dz = -Math.sin(r) * k;
    for (let i = 0; i < 2; i++) {
      const f = i ? 0.75 : 0.25;
      box(
        x + dx * f,
        y + k * 0.42 * f,
        z + dz * f,
        0.13 * k,
        0.55 * k,
        0.53 * k,
        col,
        0.08,
        i ? -1.17 : Math.PI - 1.17,
        r,
      );
    }
    stick(x, y + 0.018, z, x + dx * 0.91, y + k * 0.405, z + dz * 0.91, 0.024 * k, 'bfd95b');
  }
  function tuft(x, y, z, k) {
    for (let i = 0; i < 5; i++)
      leaf(
        x,
        y + i * 0.065 * k,
        z,
        i * 2.4,
        k * (1 - i * 0.08),
        ['218744', '56b44c', '26904d', '77bd3c', '9ac338'][i],
      );
    tube(x, y + 0.16 * k, z, 0.07 * k, 0.37 * k, green);
  }
  function pot(x, z, r, h, color = clay) {
    tube(x, 0.06 + h / 2, z, 1.6 * r, h, color, 1.22);
    tube(x, h, z, r * 2.1, h * 0.19, color);
    tube(x, h + 0.06, z, r * 1.88, 0.08, soil);
  }
  function roots(x, y, z, k) {
    for (let i = -2; i <= 2; i++) {
      const a = x + i * k * 0.11;
      stick(x, y, z, a, y - k * 0.36, z + 0.06, 0.036, cream);
      stick(
        a,
        y - k * 0.36,
        z + 0.06,
        a + i * k * 0.05,
        y - k * (0.82 - Math.abs(i) * 0.06),
        z - 0.05,
        0.025,
        cream,
      );
    }
  }
  function tether(x, y, z, d) {
    tube(x, y, z, d, 0.085, gold);
    box(x + 0.07, y, z + d / 2, 0.22, 0.1, 0.1, gold, -1, 0.3);
  }
  if (id === 11 && n === 0) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.9,
        h = [2.17, 2.85, 1.69][i];
      pot(x, 0, 0.61, 0.72, i === v ? gold : clay);
      tube(x, (h + 0.8) / 2, 0, [0.15, 0.235, 0.085][i], h - 0.8, i === 2 ? lime : bark);
      if (i === 0) {
        stick(x, 1.41, 0, x - 0.47, 2.01, 0, 0.085, bark);
        stick(x, 1.75, 0, x + 0.44, 2.23, 0, 0.09, bark);
      } else {
        tuft(x, h, 0, (i === 1 ? 0.97 : 0.55) * (0.65 + 0.35 * p));
        if (i === 1) tuft(x, 2.02, 0, 0.71);
      }
      pin(i, x);
    }
  } else if (id === 11) {
    const x = -0.13,
      y = 1.86;
    const band = n === 1 ? 0.32 * v * p : 0.8;
    pot(x, 0, 0.89, 0.73);
    tube(x, 2.04, 0, 0.34, 2.54, bark);
    if (band > 0) tube(x, y, 0, 0.356, band, wood);
    tuft(x, 3.02, 0, 1.25);
    stick(x, 2.7, 0, -1.29, 2.93, 0, 0.12, bark);
    tuft(-1.29, 2.93, 0, 0.72);
    if (n === 1) {
      for (const dir of [-1, 1]) box(x + 0.46, y + (dir * band) / 2, 0, 0.54, 0.039, 0.06, gold);
      tag(1.48, y, 0, v.toFixed(1) + ' cm');
    }
    if (n >= 2) {
      const k = n === 2 ? 0.35 + 0.65 * p : 1;
      tube(x, y, 0, k * 1.31, 0.9, '9f5e35');
      for (const sign of [-1, 1])
        tube(
          x,
          y + sign * 0.54,
          0,
          k * (sign < 0 ? 0.49 : 1.31),
          0.19,
          'a36339',
          sign < 0 ? 2.68 : 0.375,
        );
      if (n >= 3) {
        tube(x, y, 0, 1.48, 1.42, 'e0f7fa', 1, 0.27);
        for (const sign of [-1, 1]) tether(x, y + sign * 0.71, 0, 0.51 + (n === 3 ? 1 - p : 0));
      }
      if (n === 4)
        for (let i = 0; i < 9; i++) {
          const r = (i * 2 * Math.PI) / 9;
          const point = (u) => {
            const theta = r + 0.45 * u + 0.12 * Math.sin(8 * u + i);
            return [
              x + 0.68 * Math.cos(theta),
              y + 0.39 - u * (0.76 + 0.09 * Math.cos(i)),
              0.68 * Math.sin(theta),
            ];
          };
          for (let j = 0; j < 6 * p; j++)
            stick(...point(j / 6), ...point(Math.min(p, (j + 1) / 6)), 0.054 - 0.004 * j, cream);
          if (p > 0.4)
            stick(
              ...point(0.4),
              x + 0.7 * Math.cos(r),
              y - 0.26 * p,
              0.7 * Math.sin(r),
              0.038,
              cream,
            );
        }
    }
  } else if (id === 12) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.94;
      tube(x, 0.14, 0, 1.74, 0.19, i === (n === 3 ? 2 : v) ? gold : ink);
      tube(x, 0.26, 0, 1.59, 0.06, 'd7eddf');
      pin(i, x);
    }
    pot(-1.94, 0, 0.69, 0.97);
    tube(-1.94, 1.91, 0, 0.18, 1.87, bark);
    tuft(-1.94, 2.81, 0, 0.85);
    tuft(-1.94, 1.87, 0, 0.8);
    box(0, 0.68, 0, 0.91, 0.23, 0.57, green, -1, 0.16);
    for (let i = -1; i <= 1; i++) box(i * 0.21, 0.83 + i * 0.03, 0, 0.039, 0.04, 0.48, lime);
    tube(0, 0.45, 0, 0.21, 0.4, '91a9ba');
    tube(1.94, 1.83, 0, 0.092, 1.11, green);
    tuft(1.94, 2.3, 0, 0.83);
    roots(1.94, 1.31, 0, 1.08);
    const x = (Math.min(n, 2) - 1) * 1.94;
    if (v >= 0) tube(x, 0.36 + 0.32 * (1 - p), 0, 1.76, 0.048, gold, 1, 0.25);
  } else if (id === 13 && n === 0) {
    for (let i = 0; i < 3; i++) {
      const x = (i - 1) * 1.87;
      tube(x, 0.2, 0, 1.6, 0.29, i === v ? gold : ink);
      tube(x, 0.37, 0, 1.48, 0.08, 'f9dfaa');
      pin(i, x);
    }
    leaf(-2.45, 0.5, 0, 0, 1.26);
    box(0, 1.16, 0, 0.85, 1.48, 0.18, bark);
    tube(0, 1.2, 0.22, 0.36, 0.59, lime, 0.08);
    tube(1.87, 1.32, 0, 0.18, 1.82, bark);
    tuft(1.87, 2.21, 0, 0.74);
  } else if (id === 13) {
    const x = -0.15,
      base = 0.74;
    pot(x, 0, 0.89, base - 0.1);
    tube(x, 2, 0, 0.85, 2.62, bark);
    tuft(x, 3.25, 0, 0.91);
    const y = base + (n === 1 ? v : 15) * 0.087;
    const h = n === 2 ? v * 0.054 : 0.864;
    box(x, y, 0.421, 0.45, 0.88, 0.05, cream);
    const z = 0.49 + (n === 2 ? (1 - p) * 0.74 : 0);
    box(x, y, z, 0.432, h, 0.092, '75a23b');
    tube(x, y, z + 0.12, 0.21, 0.31, lime, 0.06);
    if (n < 3) {
      box(1.24, 1.84, 0, 0.19, 2.24, 0.16, 'dca45a');
      for (let i = 0; i <= 25; i++)
        box(1.24, base + i * 0.087, 0.1, i % 5 ? 0.09 : 0.2, 0.017, 0.04, ink);
      if (n === 1) box(0.85, y, 0.14, 1, 0.04, 0.048, gold);
      tag(1.6, 2.01, 0, n === 1 ? v + ' cm' : v + ' mm');
    } else {
      for (const d of [-1, 1]) tether(x, y + d * 0.31, 0, 1.1);
      if (p > 0) {
        stick(x, y, 0.62, 0.94 * p + x, y + 0.52 * p, 0.58, 0.09, green);
        tuft(0.94 * p + x, y + 0.52 * p, 0.58, 0.68 * p);
      }
    }
  } else if (id === 14) {
    const shift = n === 2 ? v * p : n === 3 ? 2 : 0;
    const x = -0.63,
      scion = x + shift * 0.082,
      lift = n === 0 ? 0.54 * p : n === 1 ? 0.48 : 0.46 * (1 - p);
    pot(x, 0, 0.98, 0.68);
    tube(x, 1.32, 0, 0.91, 1.25, bark);
    tube(x, 1.95, 0, 0.84, 0.04, lime);
    tube(x, 1.98, 0, 0.75, 0.03, wood);
    box(x, 1.98, 0, 0.88, 0.04, 0.09, ink);
    tube(scion, 2.41 + lift, 0, 0.54, 0.92, '816036');
    tuft(scion, 2.82 + lift, 0, 0.82);
    for (let i = 0; i < 6; i++)
      box(scion, 1.92 - i * 0.073 + lift, 0, 0.49, 0.075, 0.4 - 0.063 * i, wood);
    if (n === 3) {
      for (let i = 0; i < 4; i++) tether(x, 1.73 + i * 0.106, 0, 0.99);
    }
    const rx = 1.55;
    tube(rx, 0.24, 0, 2.16, 0.38, ink);
    tube(rx, 0.46, 0, 1.88, 0.07, green);
    tube(rx, 0.51, 0, 1.75, 0.05, wood);
    tube(rx + shift * 0.188, 0.56, 0, 1.128, 0.05, green);
    tube(rx + shift * 0.188, 0.6, 0, 1, 0.05, 'ffdea4');
    tag(rx, 1.3, 0, '10 / 6 mm');
  } else if (id === 15 || id === 16) {
    const paper = id === 15;
    const x = -0.44;
    const h = paper ? 1.94 : (n === 0 ? v : 10) * 0.193;
    const d = paper ? (n === 0 ? 24 - (24 - v) * p : 22) * 0.086 : 1.99;
    const tint = paper ? 'e1b679' : '213342';
    const fill = paper ? 1.53 : (n === 2 ? v : 8) * 0.193;
    const top = 0.13 + fill;
    tube(x, 0.09, 0, d + 0.19, 0.08, ink);
    if (n < 2) {
      tube(x, 0.13 + h * 0.5, 0, d, h, tint);
      tube(x, 0.139 + h, 0, d - 0.12, 0.025, paper ? '886347' : '142534');
      tube(x, 0.147 + h, 0, d + 0.02, 0.05, tint, 1, 0.18);
      if (paper) {
        box(x, 0.12 + h / 2, d * 0.5, 0.22, h, 0.04, cream);
        for (let i = 0; i < 5; i++)
          box(x + 0.37, 0.5 + 0.24 * i, d / 2 - 0.04, 0.24, 0.035, 0.045, bark, -1, 0, 0.35);
      }
    } else {
      // The near face is removed to show the fill height and seed cover.
      for (let i = 0; i <= 18; i++) {
        const a = ((i - 9) * Math.PI) / 12;
        box(
          x + 0.5 * d * Math.sin(a),
          0.13 + h / 2,
          -0.5 * d * Math.cos(a),
          d * 0.137,
          h,
          0.066,
          tint,
          -1,
          0,
          -a,
        );
      }
      tube(x, 0.13 + fill / 2, 0, d - 0.09, fill, soil);
      if (paper && n === 2) {
        const layer = (v / 300) * fill * p;
        if (layer > 0) tube(x, top - layer / 2, 0, d - 0.084, layer, 'deb772');
      }
      if (n >= 3) {
        const cover = paper ? 0.1 : (n === 3 ? v : 0.5) * 0.193;
        if (cover > 0) tube(x, top + cover / 2, 0, d - 0.1, cover, '98543b');
        box(
          x,
          top + 0.06 + (n === 3 ? (1 - p) * 0.68 : 0),
          d / 2 - 0.02,
          0.25,
          0.16,
          0.13,
          gold,
          1,
          0.34,
        );
        if (!paper && n === 4) {
          for (let i = 0; i < 12; i++)
            tube(
              x + 0.68 * Math.cos(i * 2),
              top + 0.16 + 1.42 * ((1 + i * 0.31 - p) % 1),
              0.65 * Math.sin(i * 2),
              0.079,
              0.14,
              blue,
              0.23,
            );
        }
      }
    }
    if (!paper && n === 1)
      for (let i = -2; i <= 2; i++) {
        const a = i * 0.52;
        const cx = x + (Math.sin(a) * d) / 2,
          cz = (Math.cos(a) * d) / 2;
        box(cx, 0.48, cz, 0.19, 0.088, 0.19, blue, 1, Math.PI / 2, Math.PI / 2 - a);
        tube(cx * 1.06, 0.27 + (1 - p) * 0.12, cz * 1.13, 0.11, 0.2, blue, 0.2);
      }
    if (paper && n === 0) {
      for (let i = 0; i < 24; i++)
        box(x + (i - 11.5) * 0.19, 0.14, 1.32, 0.18, 0.05, 0.28, i < v ? clay : gold);
      tag(1.57, 1.28, 0, 24 - v + ' cm');
    } else if (paper && n === 1)
      for (let i = 0; i < 4; i++)
        box(
          1.59,
          0.16 + i * 0.036,
          0,
          0.64,
          0.06,
          1.31,
          i % 2 ? 'e6b874' : 'ffdca4',
          -1,
          0,
          (i * Math.PI) / 2,
        );
    else {
      const rx = 1.29;
      box(rx, 1.67, 0, 0.28, 3.18, 0.14, cream);
      for (let i = 0; i <= 16; i++)
        box(rx, 0.13 + i * 0.193, 0.082, i % 5 ? 0.12 : 0.28, 0.026, 0.03, ink);
      box(
        rx - 0.15,
        n === 2 ? top : n === 3 ? top + v * 0.193 : h + 0.13,
        0.12,
        0.66,
        0.036,
        0.08,
        gold,
      );
    }
  } else if (id === 33) {
    const large = n === 4;
    for (let k = 0; k < (large ? 1 : 2); k++) {
      const sponge = k === 0 && !large,
        x = large ? 0 : k ? 1.46 : -1.46;
      const rows = large ? 6 : n === 1 ? Math.max(1, Math.ceil(v * p)) : 4,
        cols = large ? 8 : 5,
        cell = large ? 0.49 : 0.46;
      const active = n === 0 || n === 3 ? v : -1;
      box(x, 0.19, 0, cols * cell + 0.24, 0.26, rows * cell + 0.24, ink);
      box(
        x,
        0.33,
        0,
        cols * cell + 0.25,
        0.067,
        rows * cell + 0.25,
        k === active ? gold : '72b2ac',
      );
      for (let r = 0; r < rows; r++)
        for (let c = 0; c < cols; c++) {
          const px = x + (c - (cols - 1) / 2) * cell,
            z = (r - (rows - 1) / 2) * cell,
            index = r * cols + c;
          const planted = n === 2 ? index + 20 * k < v : n === 3 || (large && index < v);
          if (sponge) {
            box(px, 0.57, z, 0.43, 0.41, 0.43, 'ffdc88');
            box(px, 0.79, z, 0.17, 0.022, 0.049, bark);
          } else {
            box(px, 0.51, z, 0.43, 0.37, 0.43, '26465b');
            box(px, 0.7, z, 0.36, 0.04, 0.36, soil);
          }
          if (planted) {
            const y = sponge ? 0.8 : 0.72;
            if (n === 3) {
              const height = 0.12 + 0.32 * p;
              box(px, y + height / 2, z, 0.036, height, 0.036, green);
              for (const dir of [-1, 1])
                box(
                  px + 0.095 * dir,
                  y + height + 0.05,
                  z,
                  0.22,
                  0.071,
                  0.14,
                  dir === 1 ? green : lime,
                  -1,
                  dir * 0.47,
                  0.19,
                );
            } else box(px, y + 0.044, z, 0.15, 0.085, 0.12, 'ff9a25', 1);
          }
        }
      if (!large) pin(k, x, 1.46);
    }
  }
  return { parts, pins };
}
