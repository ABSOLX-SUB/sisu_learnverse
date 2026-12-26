import { mark, read, limits, diameter, format } from './vernier-state.js';
const repeat = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const line = (x, y, x2, y2, color = '#192e35', w = 2) =>
  `<path d="M${x} ${y}L${x2} ${y2}" fill="none" stroke="${color}" stroke-width="${w}"/>`;
const text = (x, y, value, color = '#19313b', size = 22) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${value}</text>`;
const svg = (h, content) => `<svg viewBox="0 0 560 ${h}" aria-hidden="true">${content}</svg>`;
const mint = '#52e4c6',
  gold = '#ffc562';
function diagram(s, t) {
  const x = 67,
    d = s.gap * 0.063,
    w = diameter * 0.063;
  return svg(
    282,
    `<rect x="30" y="56" width="490" height="59" fill="#dcdfda" rx="4"/>
 ${repeat(68, (i) => line(x + 20 + i * 6.3, 102, x + 20 + i * 6.3, i % 5 ? 89 : 76))}
 <path d="M30 56L50 16H67V244H53L30 149Z" fill="#a4bcc0"/>
 <g transform="translate(${x + d} 0)">
 <path d="M0 56V16H16L35 56V149L14 244H0Z" fill="#89acae"/>
 <rect y="103" width="223" height="42" rx="5" fill="#1c756e"/>
 <rect x="8" y="103" width="207" height="29" fill="#e7e7de"/>
 ${repeat(31, (i) => line(20 + 0.04 * 6.3 + i * 6.3 * 0.98, 103, 20 + 0.04 * 6.3 + i * 6.3 * 0.98, i % 5 ? 116 : 123))}
 <g data-act="lock"><rect x="46" y="29" width="25" height="28" fill="#b47d33"/><rect x="40" y="20" width="37" height="17" rx="4" fill="${gold}"/></g>
 </g>
 <g data-act="ring"><circle cx="${s.loaded ? x + w / 2 : 455}" cy="201" r="${w / 2 - 9}" fill="none" stroke="${gold}" stroke-width="18"/></g>
 ${text(280, 273, s.locked ? t('Locked', 'අගුළු දමා ඇත') : t('Sliding jaw', 'චල හකුව'), mint, 19)}`,
  );
}
// The two scales share an origin in the drawing. No rounding until presentation.
export function scaleSheet(s, t) {
  const k = s.stage;
  if (['demo', 'zero', 'fit', 'lock'].includes(k)) return diagram(s, t);
  const isMain = k === 'main',
    closed = k === 'correction';
  const key = isMain ? 'main' : 'match';
  const start = closed ? 0 : limits[key][0];
  const r = read(s.gap);
  const selected = closed ? r.match : isMain ? s.main : (s.match ?? start);
  const tick = (i) => 40 + 80 * i;
  const main0 = isMain ? start : r.main + start;
  const vernier = (i) => 40 + 0.8 * (mark(s.gap, i) - 100 * main0);
  let body = `<rect width="560" height="99" rx="8" fill="#f1f2e9"/><rect y="99" width="560" height="99" rx="8" fill="#b3c9ca"/>`;
  body += repeat(
    7,
    (i) =>
      text(tick(i), 39, main0 + i) +
      line(
        tick(i),
        52,
        tick(i),
        99,
        isMain && selected === i + start ? '#a94306' : '#20373b',
        isMain && selected === i + start ? 5 : 2,
      ),
  );
  body += repeat(7, (i) => {
    const n = isMain ? i : start + i,
      x = vernier(n);
    if (x > 560 || x < 0) return '';
    const active = isMain ? n === 0 : selected === n;
    const color = active ? '#a83b03' : '#103c43';
    return line(x, 99, x, 148, color, active ? 4.5 : 2) + text(x, 179, n, color);
  });
  body += line(0, 99, 560, 99, '#446163', 1);
  if (!isMain) {
    // Isolate the chosen pair at 12x horizontal magnification so a 0.02 mm offset is visible.
    const x = 280 + 9.6 * (mark(s.gap, selected) - 100 * (r.main + selected));
    body +=
      text(64, 254, '12×', mint, 24) +
      line(150, 253, 410, 253, '#779697', 1) +
      line(280, 211, 280, 253, '#f6f9ed', 4) +
      line(x, 253, x, 295, gold, 4) +
      text(492, 232, r.main + selected, 'white') +
      text(492, 284, selected, gold);
  }
  if (isMain || k === 'match') {
    body += repeat(
      7,
      (i) =>
        `<rect x="${80 * i}" y="${isMain ? 0 : 99}" width="80" height="99" fill="transparent" data-num="${start + i}"/>`,
    );
  }
  return svg(isMain ? 198 : 300, body);
}
export function scaleStatus(s, t) {
  if (s.stage === 'correction')
    return t('Closed reading', 'වැසූ විට කියවීම') + '  +' + format(read(0).raw) + ' mm';
  if (s.stage === 'main')
    return t('Main scale above · Vernier below', 'ඉහළින් ප්‍රධාන පරිමාණය · පහළින් වර්නියරය');
  return t('Main and vernier · Alignment detail', 'ප්‍රධාන හා වර්නියර් පරිමාණ · සමපාතය');
}
