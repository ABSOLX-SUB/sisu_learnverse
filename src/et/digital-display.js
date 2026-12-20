import { digitalState, gates, maskForRow, row, latchText } from './digital-state.js';

const mint = '#69edd3',
  gold = '#ffcc60',
  white = '#f1f8ff',
  soft = '#b3d1e4',
  tile = '#254760';
const label = (x, y, text, c = white, size = 25) =>
  `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle">${text}</text>`;
const rect = (x, y, w, h, c = tile) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${c}"/>`;
const wire = (d, c = soft) =>
  `<path d="${d}" stroke="${c}" stroke-width="4" fill="none" stroke-linejoin="round"/>`;
const fmt = (n) => Number(n.toFixed(2));
export function logicCaption(id, v, t) {
  if (id === 52) return latchText(v);
  const { x, y } = gates(v, id !== 51);
  return `ABC = ${row(v)} · X = ${x} · Y = ${y} · ${y ? t('On', 'දැල්වේ') : t('Off', 'නිවී ඇත')}`;
}
function table(id, s, r) {
  const op = id === 51 ? 'OR' : 'XOR';
  let svg = label(175, 35, `X = A ${op} B`, mint, 26) + label(463, 35, `Y = X ${op} C`, gold, 26);
  svg += label(51, 82, 'ABC', soft, 22) + label(51, 124, 'X', mint) + label(51, 165, 'Y', gold);
  for (let i = 0; i < 8; i++) {
    const bits = maskForRow(i),
      x = 127 + i * 66,
      active = bits === r.bits;
    const { x: first, y } = gates(bits, id !== 51);
    const hide = r.exam && i >= s - 1;
    svg +=
      rect(x - 30, 49, 60, 132, active ? '#326679' : '#19394f') +
      label(x, 81, row(bits), active ? gold : white, 23) +
      label(x, 124, hide ? (active ? '?' : '·') : first, mint, 27) +
      label(x, 165, hide ? (active ? '?' : '·') : y, gold, 27);
  }
  return svg;
}
function timerTrace(r, pulse, t) {
  const span = r.single ? 1800 : 650,
    px = (ms) => 20 + (ms * 340) / span;
  let d = 'M20 127';
  if (r.single) d += ` H${px(200)} V44 H${px(200 + r.width)} V127 H360`;
  else
    for (let i = 0; i * r.period < span; i++) {
      const start = i * r.period;
      d += ` V44 H${px(Math.min(span, start + r.high))}`;
      if (start + r.high < span) d += ` V127 H${px(Math.min(span, start + r.period))}`;
    }
  return (
    rect(12, 15, 358, 160, '#0b2134') +
    Array.from({ length: 9 }, (_, i) => wire(`M${22 + i * 41} 22v140`, '#16334b')).join('') +
    wire(d, pulse ? gold : mint) +
    label(190, 164, r.single ? '0 – 1.8 s' : '0 – 650 ms', soft, 21) +
    (r.single
      ? label(498, 53, 'R = 100 kΩ', gold) +
        label(498, 98, 'C = 10 µF') +
        label(498, 144, pulse ? t('Pulse on', 'ස්පන්දනය') : t('One shot', 'එක් වරක්'), mint)
      : label(497, 53, `↑  ${r.high.toFixed(1)} ms`, mint) +
        label(497, 98, `↓  ${r.low.toFixed(1)} ms`, gold) +
        label(497, 144, `C = ${r.cap} µF`))
  );
}
export function digitalPanel(id, s, v, done, t, still, pulse = false) {
  const r = digitalState(id, s, v);
  let svg = '';
  if (id === 83 && s === 0)
    svg =
      label(321, 75, 'A   B   C     →     ?     →     Y', mint, 36) +
      label(
        320,
        134,
        t('One switch changes the lamp', 'එක් ස්විචයකින් පහනේ තත්ත්වය මාරු වේ'),
        white,
        24,
      );
  else if ([51, 53, 83].includes(id)) svg = table(id, s, r);
  else if (id === 52) {
    const start = r.bits & 1,
      enable = (r.bits >> 1) & 1,
      q = r.bits >> 2;
    svg =
      wire('M90 54H146M253 69H341M90 128H341M455 92H544M500 92V167H117V88H146', soft) +
      wire('M500 92V167H117V88H146M134 78L146 88 134 98', q ? mint : soft) +
      label(52, 62, 'S ' + start, start ? mint : white, 29) +
      label(52, 138, 'E ' + enable, enable ? mint : white, 29) +
      rect(146, 35, 107, 68) +
      label(200, 78, 'OR') +
      rect(340, 46, 116, 96) +
      label(398, 101, 'AND') +
      label(583, 102, 'Q ' + q, q ? mint : gold, 30) +
      label(294, 52, Number(start || q), mint);
  } else if (id === 54) svg = timerTrace(r, pulse, t);
  else if (id === 55) {
    svg =
      label(119, 41, t('Weights', 'අගයන්'), soft, 22) +
      label(119, 98, t('Binary', 'ද්විමය'), mint) +
      label(119, 159, t('Decimal', 'දශම'), gold);
    for (let i = 0; i < 4; i++) {
      const x = 268 + 84 * i,
        b = 8 >> i;
      svg += label(x, 41, b, soft);
      for (const [j, n] of [r.binary, r.decimal].entries()) {
        const on = Boolean(n & b);
        svg +=
          rect(x - 37, 57 + j * 61, 74, 52, on ? (j ? gold : mint) : tile) +
          label(x, 94 + j * 61, Number(on), on ? '#15324d' : white, 30);
      }
    }
    svg += label(588, 41, 'Σ', soft) + label(588, 98, r.binary, mint) + label(588, 159, r.decimal, gold);
  } else if (id === 56) {
    if (s >= 3) {
      svg = label(320, 42, '1 Hz', gold, 30);
      let d = 'M20 148';
      for (let i = 0; i < 6; i++) {
        const x = 40 + 106 * i;
        svg += label(x + 10, 79, i + 1, soft, 21);
        d += ` H${x} V96 h21 V148`;
      }
      svg += wire(d + ' H620', mint);
    } else {
      svg =
        s === 0
          ? label(320, 56, '50 Hz', mint, 31)
          : label(88, 56, '50 Hz', mint, 31) +
            label(222, 56, '÷ 10') +
            label(334, 56, s === 1 ? '? Hz' : '5 Hz', gold, 30);
      if (s >= 2)
        svg += label(452, 56, '÷ ' + r.divisor, soft) + label(562, 56, fmt(r.hz) + ' Hz', mint);
      svg += label(320, 184, s === 0 ? '0 – 0.2 s' : '0 – 1 s', soft, 20);
      let d = 'M20 154';
      const cycles = s === 0 ? 10 : 5 / r.divisor;
      for (let i = 0; i < cycles; i++) {
        const x = 20 + (600 * i) / cycles;
        d += ` H${x} V99 h${s === 0 ? 30 : 18} V154`;
      }
      svg += wire(d + ' H620', mint);
    }
  }
  return `<svg role="img" viewBox="0 0 640 194" font-weight="700" aria-label="${svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()}">${svg}</svg>`;
}
