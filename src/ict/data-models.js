import { produceBench, blend } from '../ag/produce-bench.js';
import { ink, steel, teal, sky, water, gold, white, red } from '../ag/field.js';
import { stage, number, mint, shell, dark, violet } from './bench.js';
import { dataCourse } from './data.js';

const lessons = dataCourse((a) => a);
const binary = (v, width = 8) => v.toString(2).padStart(width, '0');
const lamp = '355365';
const group = (s) => s.slice(0, 4) + ' ' + s.slice(4);
function board(b) {
  b.box(0, 0.325, 0, 5.84, 0.13, 2.42, ink);
  b.box(0, 0.405, 0, 5.73, 0.04, 2.31, teal);
  for (const x of [-2.69, 2.69])
    for (const z of [-1, 1]) {
      b.tube(x, 0.44, z, 0.13, 0.05, steel);
      b.box(x, 0.47, z, 0.09, 0.02, 0.02, dark);
    }
}
// The digit, LED and sliding switch share the same bit. Group dividers change with the radix.
function rack(b, bits, colors, point = -1, offset = 0) {
  board(b);
  const dx = 5.16 / bits.length;
  b.box(0, 1.18, -0.68, 5.47, 1.53, 0.26, ink);
  b.box(0, 1.18, -0.54, 5.28, 1.36, 0.05, dark);
  for (const [j, bit] of [...bits].entries()) {
    const x = (j - (bits.length - 1) / 2) * dx;
    const c = colors[j],
      on = bit === '1';
    b.box(x, 1.733, -0.491, dx * 0.9, 0.075, 0.05, c);
    number(b, x, 1.29, -0.48, bit, on ? c : steel, Math.min(0.95, dx * 1.8));
    b.tube(x, 0.466, -0.26, dx * 0.41, 0.09, on ? c : lamp);
    b.box(x, 0.45, -0.017, 0.043, 0.042, 0.37, gold);
    b.box(x, 0.49, 0.52, dx * 0.8, 0.136, 0.87, ink);
    b.box(x, 0.568, 0.52, dx * 0.45, 0.04, 0.7, dark);
    b.box(x, 0.641, on ? 0.338 : 0.692, dx * 0.65, 0.14, 0.31, on ? c : shell);
    b.box(x, 0.72, on ? 0.338 : 0.692, dx * 0.43, 0.02, 0.05, on ? white : steel);
    if (j === point) b.box(x - dx / 2, 0.92, -0.46, 0.084, 0.1, 0.08, gold);
  }
  b.box(-2.47 + 4.94 * offset, 0.74, -0.49, 0.22, 0.085, 0.05, white);
}
function radix(s) {
  const { n, value, at } = s;
  const whole = n === 0 ? value : 45,
    frac = n === 0 ? 0 : n === 1 ? value : 5;
  const raw = binary(whole, 6) + binary(frac, 3);
  const hex = n === 3;
  return {
    whole,
    frac,
    raw,
    bits: hex ? '00' + raw + '0' : raw,
    point: hex ? 8 : 6,
    size: hex ? 4 : 3,
    k: at(n),
  };
}
function radixDesk(b, s) {
  const { bits, point, size, k } = radix(s);
  const colors = [...bits].map((_, i) =>
    s.n < 2 ? (i < 6 ? mint : gold) : blend(steel, [sky, mint, gold][Math.floor(i / size)], k),
  );
  rack(b, bits, colors, point, k);
}
function signed(s) {
  const { n, value, at } = s;
  if (!n || n === 3) return value;
  const target = n === 1 ? 141 : 242;
  const mask = (255 << (8 - Math.round(at(n) * 8))) & 255;
  return (13 & ~mask) | (target & mask);
}
function signedByte(b, s) {
  rack(b, binary(signed(s)), [red, ...Array(7).fill(mint)], -1, s.at(s.n));
}
function badge(s) {
  if (s.n === 0) return s.value;
  if (s.n === 1) return s.at(1) === 1 ? 0x59 : 59;
  return 49;
}
function badgeCodec(b, s) {
  board(b);
  const { n, at, value } = s,
    k = at(n);
  // Card with a portrait and two illuminated digit fields.
  b.box(-1.58, 1.23, -0.42, 2.14, 1.56, 0.17, shell);
  b.box(-1.58, 1.88, -0.32, 2.14, 0.25, 0.04, violet);
  b.box(-2.1, 1.19, -0.315, 0.78, 0.88, 0.045, sky);
  b.box(-2.1, 1.35, -0.271, 0.31, 0.33, 0.07, white);
  b.box(-2.1, 0.971, -0.27, 0.546, 0.31, 0.08, teal);
  b.box(-1.065, 1.2, -0.32, 0.97, 0.72, 0.06, dark);
  if (n !== 2 || k === 1)
    number(
      b,
      -1.065,
      1.2,
      -0.267,
      n === 0 ? value : n === 1 ? 59 : n === 2 ? 1 : value,
      mint,
      0.74,
    );
  for (let i = 0; i < 13; i++)
    b.box(-2.41 + i * 0.13, 0.625, -0.316, i % 3 ? 0.045 : 0.094, 0.165, 0.029, ink);
  b.box(1.16, 0.68, -0.46, 2.55, 0.51, 1.01, ink);
  b.box(1.16, 0.96, -0.46, 2.59, 0.112, 1.03, violet);
  b.box(1.16, 1.48, -0.86, 2.29, 1.1, 0.08, dark);
  const bits = binary(badge(s));
  const light = (i) => {
    if (n === 3) return i >= value ? lamp : i === 0 ? mint : gold;
    if (bits[i] !== '1') return lamp;
    return i < 4 ? mint : gold;
  };
  for (let i = 0; i < 8; i++) {
    const x = 0.196 + i * 0.275;
    const c = light(i);
    b.box(x, 1.46, -0.78, 0.205, 0.705, 0.075, c);
    b.box(x, 0.687, 0.06, 0.178, 0.09, 0.04, c);
  }
  b.box(0.18 + 1.94 * k, 1.5, -0.71, 0.036, 0.92, 0.051, white);
  const count = n === 3 ? 6 : 8;
  for (let j = 0; j < count; j++) {
    const x = (j - (count - 1) / 2) * (4.91 / count);
    const c = light(j);
    b.box(x, 0.55, 0.681, 4.38 / count, 0.24, 0.705, ink);
    b.box(x, 0.708, 0.681, 3.89 / count, 0.09, 0.563, c);
    if (n === 3)
      for (let i = 0; i < 8; i++)
        b.box(x + (i - 3.5) * 0.068, 0.767, 0.68, 0.027, 0.035, 0.3, j < value ? ink : steel);
  }
}
function alu(s) {
  const { n, value, at } = s;
  if (!n) return [9, 255 - 9, value];
  if (n === 1) return [23, 247, value];
  if (n === 2) return [7, 1, [7, 6, 4, 0, 8][Math.floor(at(2) * 4)]];
  return [182, 15, value];
}
function byteALU(b, s) {
  board(b);
  const rows = alu(s),
    len = s.n === 2 ? 4 : 8;
  b.box(0, 1.246, -0.655, 5.36, 1.659, 0.26, dark);
  rows.forEach((val, i) => {
    const color = [mint, sky, gold][i];
    const y = 1.76 - 0.513 * i;
    b.box(-2.473, y, -0.5, 0.1, 0.377, 0.066, color);
    for (let j = 0; j < len; j++) {
      const x = (j - (len - 1) / 2) * (4.7 / len),
        bit = binary(val, len)[j];
      b.box(x, y, -0.501, 4.44 / len, 0.456, 0.063, ink);
      number(b, x, y, -0.44, bit, bit === '1' ? color : steel, 0.694);
      if (i === 2) {
        b.box(x, 0.459, -0.009, 0.044, 0.055, 0.9, gold);
        b.box(x, 0.524, 0.611, 4.22 / len, 0.178, 0.567, dark);
        b.tube(x, 0.674, 0.611, 0.309, 0.128, bit === '1' ? color : lamp);
      }
    }
  });
}
const skyGrid = ['78b7e3', '3a7dab', 'fbc243', 'fcf3d0', '187363', '46bd8c', '0e4143', 'f79453'];
const picture = [
  '000000000000',
  '002200000330',
  '002200003333',
  '000000100000',
  '000001110000',
  '001011111010',
  '011166611111',
  '666664446666',
  '444445554444',
  '555555555555',
];
function rasterSize(b, s) {
  const { n, at, value } = s,
    k = at(n);
  const bits = n === 0 ? value : n < 3 ? 8 : 24;
  b.box(-0.88, 1.425, -0.53, 3.5, 2.18, 0.245, ink);
  b.box(-0.88, 0.349, -0.51, 3.61, 0.17, 0.72, steel);
  for (let r = 0; r < picture.length; r++)
    for (let j = 0; j < 12; j++) {
      const x = -2.388 + j * 0.274,
        y = 2.308 - r * 0.197;
      const c = skyGrid[Number(picture[r][j]) % 2 ** bits];
      b.box(x, y, -0.386, 0.26, 0.187, 0.067, n === 1 && r >= Math.round(10 * k) ? lamp : c);
    }
  b.box(-0.88, 0.363, 0.54, 3.33, 0.2, 0.781, dark);
  for (let i = 0; i < 8; i++)
    b.box(-2.281 + i * 0.4, 0.505, 0.544, 0.34, 0.118, 0.553, i < bits ? skyGrid[i] : lamp);
  b.box(1.827, 0.418, 0, 1.59, 0.297, 1.799, ink);
  // One three-module bank represents 300 KiB. The last module can be partially filled.
  const capacity = n < 2 ? 0 : value;
  for (let i = 0; i < 12; i++) {
    const fill = Math.min(1, Math.max(0, capacity / 100 - i));
    if (fill > 0) {
      const y = 0.572 + 0.151 * i;
      b.box(
        1.827,
        y + 0.064 * fill,
        0,
        1.33,
        0.128 * fill,
        1.397,
        n === 2 ? teal : [red, teal, water, violet][Math.floor(i / 3)],
      );
      for (let j = 0; j < 6; j++)
        b.box(1.369 + j * 0.178, y + 0.06 * fill, 0.716, 0.091, 0.068 * fill, 0.054, gold);
    }
  }
  if (n < 2) {
    b.box(1.827, 1.259, -0.41, 1.45, 1.371, 0.229, dark);
    number(b, 1.827, 1.254, -0.27, n === 0 ? 2 ** bits : Math.round(k * 480), gold, 0.865);
  }
}

const models = { radixDesk, signedByte, badgeCodec, byteALU, rasterSize };
function readings(id, s, t) {
  const { n, value, at } = s;
  const bits = t('Bits', 'බිටු'),
    decimal = t('Decimal', 'දශම');
  if (id === 'radixDesk') {
    const { whole, frac, raw } = radix(s);
    const result = whole + frac / 8;
    return [
      [decimal, String(result)],
      [bits, raw.slice(0, 6) + '.' + raw.slice(6)],
      n < 2
        ? [t('Eighths', 'අටෙන් පංගු'), frac + '/8']
        : n === 2
          ? ['Oct', at(n) === 1 ? result.toString(8) : '…']
          : ['Hex', at(n) === 1 ? result.toString(16).toUpperCase() : '…'],
    ];
  }
  if (id === 'signedByte') {
    const v = signed(s),
      neg = v >= 128;
    const decoded = !neg ? v : n === 1 ? -(v - 128) : n === 2 ? v - 255 : v - 256;
    return [
      [bits, group(binary(v))],
      [t('Unsigned', 'ලකුණ රහිත'), String(v)],
      [t('Signed', 'ලකුණ සහිත'), decoded + ' °C'],
    ];
  }
  if (id === 'badgeCodec')
    return n === 3
      ? [
          [t('Text', 'පෙළ'), 'Aක'],
          ['UTF-8', value + ' B'],
          [t('Needed', 'අවශ්‍ය'), '1 + 3'],
        ]
      : [
          [bits, group(binary(badge(s)))],
          [t('Format', 'ආකෘතිය'), ['BIN', at(1) === 1 ? 'BCD' : 'BIN', 'ASCII'][n]],
          [t('Badge', 'ලාංඡනය'), String(n === 0 ? value : n === 1 ? 59 : at(2) === 1 ? 1 : '?')],
        ];
  if (id === 'byteALU') {
    const [a, b, c] = alu(s);
    return [
      [n === 0 ? '9' : 'A', binary(a, n === 2 ? 4 : 8)],
      [['NOT 9', '+', '+', 'AND'][n], binary(b, n === 2 ? 4 : 8)],
      [t('Output', 'ප්‍රතිදානය'), binary(c, n === 2 ? 4 : 8)],
    ];
  }
  return n === 0
    ? [
        [bits, String(value)],
        [t('Colours', 'වර්ණ'), String(2 ** value)],
        [t('Goal', 'ඉලක්කය'), '32'],
      ]
    : n === 1
      ? [
          [t('Width', 'පළල'), '640'],
          [t('Rows', 'පේළි'), String(Math.round(480 * at(1)))],
          [t('Pixels', 'පික්සල'), String(640 * Math.round(480 * at(1)))],
        ]
      : [
          [t('Pixels', 'පික්සල'), '307200'],
          ['bit/px', n === 2 ? '8' : '24'],
          [t('Reserved', 'වෙන් කළ'), value + ' KiB'],
        ];
}
export function dataModel(id, n, v, angle = 0, p = 1) {
  const s = stage(lessons[id].steps[n], n, v, p);
  return produceBench(
    angle,
    0.83,
    (b) => models[id](b, s),
    (t) => readings(id, s, t),
  );
}
export function dataView(id, n, v, t, course, p = 1) {
  const s = stage(lessons[id].steps[n], n, v, p);
  const notes = {
    radixDesk: ['32 · 16 · 8 · 4 · 2 · 1', '½ · ¼ · ⅛', '101 101 . 101', '0010 1101 . 1010'],
    signedByte: ['8 + 4 + 1', '1 | 0001101', 'NOT 00001101', '11110010 + 1'],
    badgeCodec: ['32 + 16 + 8 + 2 + 1', '5 | 9', '00110001 → ASCII', 'A · 41  /  ක · E0 B6 9A'],
    byteALU: ['NOT 9 + 1', '00010111 + 11110111', '0111 + 0001', '10110110 AND 00001111'],
    rasterSize: ['2ⁿ', '640 × 480', '307200 ÷ 1024', '307200 × 3 ÷ 1024'],
  }[id][n];
  const dynamic =
    id === 'byteALU'
      ? n === 2
        ? s.at(2) === 1
          ? '−8₁₀'
          : '…'
        : String(alu(s)[2]) + '₁₀'
      : id === 'rasterSize' && n > 1
        ? '1 ' + t('layer', 'ස්තරය') + ' = 100 KiB'
        : '';
  return {
    title: course.steps[n].label,
    content: [notes, dynamic]
      .filter(Boolean)
      .map((x) => '<span><b>' + x + '</b></span>')
      .join(''),
  };
}
