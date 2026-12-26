import { bench } from './bench.js';
import { phPairs, buffers } from './water-course.js';

const navy = '18364d',
  steel = '91a9ba',
  white = 'f5fafa',
  mint = '13a694',
  blue = '2491cc',
  gold = 'ffbf33',
  aqua = '63c6e7';
export function waterModel(id, stage = 0, value = 0, angle = 0, progress = 1) {
  const { parts, pins, box, tube, tag } = bench(angle + 0.32);
  function glass(x, z, fill, tint = aqua, r = 1.27, active = false) {
    tube(x, 0.09, z, r + 0.17, 0.105, active ? gold : navy);
    tube(x, 0.165, z, r + 0.1, 0.055, active ? 'ffe6ac' : steel);
    tube(x, 1.02, z, r, 1.67, 'b9e0ef', 1, 0.16);
    tube(x, 1.86, z, r + 0.06, 0.055, 'c4deeb', 1, 0.48);
    if (fill > 0) {
      tube(x, 0.2 + fill / 2, z, r - 0.055, fill, tint);
      tube(x, 0.2 + fill, z, r - 0.05, 0.02, 'c1e6f2', 1, 0.23);
    }
    for (let i = 1; i <= 10; i++)
      box(x, 0.2 + i * 0.15, z + r / 2, i % 2 ? 0.13 : 0.28, 0.022, 0.022, white);
  }
  function probe(x, z, tool, progress) {
    const y = (1 - progress) ** 2 * 0.89;
    const col = [mint, blue, 'eb8051'][tool];
    tube(x, y + 1.65, z, 0.112, 1.3, steel);
    tube(x, y + 1.13, z, 0.18, 0.32, navy);
    tube(x, y + 2.23, z, 0.22, 0.26, col);
    box(x, y + 2.74, z, 0.67, 0.94, 0.36, navy);
    box(x, y + 2.76, z + 0.17, 0.63, 0.85, 0.084, col);
    box(x, y + 2.94, z + 0.22, 0.48, 0.28, 0.022, 'cef6cb');
    for (let i = -1; i < 2; i++)
      box(x + i * 0.16, y + 2.58, z + 0.22, 0.105, 0.11, 0.03, i ? white : navy);
    box(x, y + 3.22, z, 0.53, 0.04, 0.29, col);
  }
  function bottle(x, z, h) {
    tube(x, 0.12 + h / 2, z, 0.58, h, white);
    tube(x, 0.2 + h, z, 0.57, 0.21, white, 0.56);
    tube(x, 0.38 + h, z, 0.36, 0.18, blue);
    tube(x, 0.15 + h / 2, z, 0.59, 0.38, blue);
    box(x, 0.15 + h / 2, z + 0.298, 0.18, 0.045, 0.018, white);
    box(x, 0.15 + h / 2, z + 0.298, 0.045, 0.18, 0.018, white);
  }
  if (id === 8 || id === 9) {
    const calibrating = id === 9 && stage < 3;
    const zero = id === 8 && stage === 0;
    const scanning = (id === 8 && stage === 1) || (id === 9 && stage === 4);
    const columns = id === 8 ? 3 : 2;
    const row = calibrating
      ? stage
      : zero
        ? 1
        : scanning && value >= 0
          ? Math.floor(value / columns)
          : null;
    const tool = scanning && value >= 0 ? value % columns : 0;
    const count = id === 8 || calibrating ? 3 : 2;
    const x = (i) => (i - (count - 1) / 2) * (count === 3 ? 1.93 : 2.48);
    const z = 0.04;
    if (zero) {
      // Tabletop refractometer with a covered prism and horizontal eyepiece.
      bottle(-2.28, -0.25, 1.4);
      tag(-2.28, 2.2, -0.25, 'H₂O');
      box(-0.24, 0.23, 0.02, 2.27, 0.34, 1.49, navy);
      box(-0.24, 0.45, 0.02, 2.29, 0.15, 1.5, blue);
      tube(-0.05, 0.92, 0.02, 0.55, 0.88, steel);
      const lens = (x, length, d, col) => box(x, 1.46, 0.02, d, length, d, col, 1, Math.PI / 2);
      lens(-0.05, 1.62, 0.73, blue);
      lens(-0.89, 0.36, 0.81, steel);
      lens(-1.25, 0.4, 0.56, navy);
      for (let i = 0; i < 5; i++) lens(-1.42 + i * 0.077, 0.039, 0.6, '334e60');
      lens(0.31, 0.12, 0.78, navy);
      box(0.88, 1.46, 0, 0.87, 0.45, 0.87, steel);
      box(0.94, 1.71, 0, 0.64, 0.054, 0.65, navy);
      box(0.94, 1.76, 0, 0.54, 0.046, 0.55, aqua);
      tube(0.94, 1.83 + 0.89 * (1 - progress), 0, 0.17, 0.14, '1db7ee', 0.3);
      tube(0.94, 2.96, 0, 0.15, 0.56, steel);
      tube(0.94, 3.31, 0, 0.31, 0.34, blue);
      tag(0.04, 0.49, 1.17, value + ' ppm');
      box(1.85, 0.16, 0, 1.06, 0.23, 1.54, navy);
      tube(1.85, 0.3, 0, 0.81, 0.14, steel);
      const a = value * 0.34;
      box(1.85 + 0.15 * Math.sin(a), 0.39, -0.15 * Math.cos(a), 0.075, 0.05, 0.29, navy, -1, 0, -a);
    } else {
      for (let i = 0; i < count; i++) {
        const tint = calibrating ? ['6ac898', 'fa977d', '67abe2'][i] : aqua;
        const label = calibrating ? 'pH ' + buffers[i] : 'ABC'[i];
        glass(x(i), z, calibrating ? 0.92 : 1.15, tint, 1.26, row === i);
        tag(x(i), 0.26, 1.32, label);
      }
      if (calibrating) probe(x(row), z, 0, progress);
      else if (id === 9 && stage === 3) {
        bottle(0, -0.81, 1.46);
        glass(0, 0.36, 1.14, aqua, 0.83, true);
        probe(0, 0.36, 0, progress);
      } else if (scanning && row !== null) {
        if (id === 9 && tool === 0) {
          const y = 1.26 + Math.abs(2 * progress - 1) * 0.9;
          box(x(row), y + 0.76, z, 0.28, 1.48, 0.046, white);
          box(
            x(row),
            y + 0.14,
            z + 0.03,
            0.28,
            0.28,
            0.05,
            progress > 0.45 ? phPairs[row].colour : white,
          );
        } else probe(x(row), z, id === 9 ? 0 : tool, progress);
      }
      if (id === 9 && !calibrating && stage !== 3) {
        box(0, 0.19, 0.18, 0.88, 0.23, 1.43, navy);
        ['ed6645', 'f2a541', 'cad458', '89bd4e', '29af97', '398cba', '604fa5'].forEach((col, i) =>
          box(0, 0.325, 0.72 - i * 0.18, 0.68, 0.05, 0.16, col),
        );
        if (stage >= 5)
          phPairs.forEach((pair, i) => {
            box(x(i) + 0.37, 1.95, z, 0.21, 1.25, 0.055, white);
            box(x(i) + 0.37, 1.69, z + 0.035, 0.21, 0.46, 0.035, pair.colour);
          });
      }
    }
  } else {
    const x = 1.82,
      z = 0,
      raw = 'be8449',
      filtered = 'cbb58a';
    const fill = stage === 0 ? ((1.51 * value) / 500) * progress : 0.755;
    const settling = stage < 4 ? 0 : stage === 4 ? (progress * value) / 100 : 1;
    const tint =
      settling < 0.25 ? raw : settling < 0.55 ? 'c89e69' : settling < 0.82 ? 'bcb797' : '85c5cb';
    glass(
      -x,
      z,
      stage === 1 ? fill * progress : fill,
      stage === 0 ? raw : filtered,
      1.72,
      stage === 1,
    );
    glass(x, z, fill, tint, 1.72, stage > 1);
    tag(-x, 0.27, 1.31, 'A');
    tag(x, 0.27, 1.31, 'B');
    if (stage === 1) {
      tube(-x, 2.23, z, 0.41, 0.67, steel, 3.16);
      tube(-x, 2.57, z, 1.37, 0.09, white);
      for (let i = -3; i <= 3; i++) {
        const len = Math.sqrt(1.25 ** 2 - (i * 0.34) ** 2);
        box(-x + i * 0.17, 2.63, z, 0.035, 0.022, len, steel);
        box(-x, 2.63, z + i * 0.17, len, 0.022, 0.035, steel);
      }
      for (let i = 0; i < 9; i++)
        tube(-x + Math.sin(3 * i) * 0.38, 2.67, Math.cos(5 * i) * 0.38, 0.12, 0.08, '7c5438');
      if (progress < 1) tube(-x, 1.04, z, 0.102, 1.72, filtered);
    }
    if (stage === 2) {
      box(0, 0.25, 0, 1.58, 0.41, 1.89, navy);
      box(0, 0.48, 0, 1.59, 0.1, 1.9, steel);
      box(0, 0.27, 0.96, 0.82, 0.2, 0.05, 'b3efc4');
      tube(0, 0.59, 0, 1.33, 0.14, '91a9ba');
      if (value > 0) tube(0, 0.68 + value * 0.029, 0, 0.92, value * 0.058, white, 0.14);
    }
    if (stage === 3) {
      const a = progress * 4 * Math.PI;
      tube(x + 0.44 * Math.cos(a), 1.77, 0.44 * Math.sin(a), 0.085, 2.37, steel);
    }
    // Track visible aggregates in front of the liquid and on its surface. The
    // virtual clock represents playback, not a real treatment time.
    if (stage > 0) {
      for (let i = 0; i < 30; i++) {
        const a = 0.18 + (2.77 * ((i * 13) % 31)) / 31;
        const y = 0.27 + (0.64 * ((i * 7) % 31)) / 31;
        const r = 0.82;
        if (i % 3 === 0 && (stage !== 1 || y < 0.2 + fill * progress))
          box(-x + r * Math.cos(a), y, r * Math.sin(a), 0.049, 0.047, 0.045, '916637');
        const turn = a + (stage === 3 ? progress * 4 * Math.PI : 0);
        const h = 0.24 + (y - 0.24) * (1 - Math.min(1, settling * (1 + (i % 4) * 0.17)));
        const size = stage < 3 ? 0.073 : 0.11;
        box(x + r * Math.cos(turn), h, r * Math.sin(turn), size, size, size, '794a2e');
      }
    }
    if (settling > 0) tube(x, 0.21 + 0.062 * settling, z, 1.68, 0.124 * settling, '885533');
    if (stage >= 4) {
      tube(0, 0.3, -0.12, 0.75, 0.48, navy);
      tube(0, 1.04, -0.12, 0.126, 1.12, steel);
      tube(0, 1.56, -0.12, 1.08, 0.18, navy);
      tube(0, 1.67, -0.12, 0.97, 0.09, white);
      box(0, 1.725, -0.12, 0.059, 0.039, 0.9, navy);
      box(0, 1.725, -0.12, 0.9, 0.039, 0.059, navy);
    }
  }
  return { parts, pins };
}
