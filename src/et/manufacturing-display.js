// Magnified scale details share their reference lines with the lesson reader.
const mint = '#60e5d3',
  gold = '#ffcd61',
  pale = '#eff7ff',
  line = '#93b9cf';
const seq = (n, fn) => Array.from({ length: n }, (_, k) => fn(k)).join('');
const text = (x, y, word, c = pale, size = 23) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}" font-weight="650">${word}</text>`;
const path = (d, c = line, w = 3) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
const rect = (x, y, w, h, c) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="4"/>`;
function vernier(s, v, t) {
  // Main reading and a separate detail exaggerating the offset between ticks for small screens.
  const zero = s === 0;
  const axis = (x, w) => path(`M${x} 90h${w}`);
  return (
    text(138, 25, 'mm', mint) +
    axis(12, 256) +
    seq(4, (k) => text(38 + k * 65, 54, (zero ? -1 : 11) + k) + path(`M${38 + k * 65} 61V90`, pale)) +
    path(`M${103 + (zero ? 0.04 : 0.34) * 65} 90v37`, gold, 4) +
    text(103 + (zero ? 0.04 : 0.34) * 65, 156, '0', gold) +
    text(
      451,
      26,
      zero ? t('Closed jaws', 'වැසූ හකු') : t('Alignment · magnified', 'සමපාතය · විශාලනය'),
      mint,
      21,
    ) +
    (zero
      ? text(455, 109, '+0.04 mm', gold, 34)
      : axis(292, 332) +
        seq(7, (k) => {
          const n = k + 14,
            x = 458 + (n - 17) * 46;
          const selected = (s === 2 && v === n) || (s >= 3 && n === 17);
          return (
            path(`M${x} 53V90`, pale, 2) +
            path(`M${458 + (n - 17) * 40} 90v35`, selected ? gold : mint, 2) +
            text(x, 154, n, selected ? gold : pale, 21)
          );
        }))
  );
}
function micrometer(s, v) {
  return (
    text(165, 34, 'mm', mint) +
    path('M25 93H400', gold) +
    seq(
      6,
      (k) =>
        path(`M${42 + k * 49} 93v${k % 2 ? 33 : -34}`, pale) +
        (k % 2 ? '' : text(42 + k * 49, 51, k / 2)),
    ) +
    rect(309, 6, 300, 165, '#25445d') +
    seq(7, (k) => {
      const n = 26 - k,
        y = 21 + k * 24;
      return (
        path(`M309 ${y}h${n % 5 ? 72 : 117}`, n === 23 ? gold : line) +
        text(462, y + 7, n, (s === 2 && v === n) || (s >= 3 && n === 23) ? gold : pale, 20)
      );
    }) +
    text(162, 159, '0.5 mm / 50', mint, 20)
  );
}
function wheel(x, y, n, r, reverse, time) {
  const d = (2 * pi * r) / n;
  return `<g transform="translate(${x} ${y})"><g class="mfWheel" style="animation-duration:${time}s;animation-direction:${reverse ? 'reverse' : 'normal'};animation-play-state:${time ? 'running' : 'paused'}"><circle r="${r - 3}" fill="${reverse ? '#167c7c' : '#b26924'}"/>${seq(n, (k) => `<rect x="${-d * 0.21}" y="${-r - 4}" width="${d * 0.42}" height="10" fill="${k === 0 ? pale : reverse ? mint : gold}" transform="rotate(${((k + (reverse ? 0.5 : 0)) * 360) / n})"/>`)}<path d="M0 0V-${r - 4}" stroke="white" stroke-width="4"/></g><circle r="19" fill="#162d45"/>${text(0, 7, n, pale, 18)}</g>`;
}
const pi = Math.PI;
function gears(s, v, t) {
  const speed = s === 0 ? v : 120;
  const period = speed ? 360 / speed : 0;
  return (
    wheel(81, 90, 12, 24, false, period) +
    wheel(177, 90, 36, 72, true, period * 3) +
    text(430, 53, t('Slow motion × ⅙', 'මන්ද චලනය × ⅙'), mint, 20) +
    text(430, 104, `${speed} rpm → ${s >= 3 ? '40' : '?'} rpm`, gold, 27) +
    text(430, 148, '12T  /  36T')
  );
}
function block(s, v, t) {
  const cut = s === 0 ? 0 : s === 1 ? v : 10;
  const drop = cut * 3.5;
  return (
    path(`M42 147V42H182v${drop}h70V147Z`, mint, 4) +
    text(147, 29, t('Front', 'ඉදිරිය')) +
    text(147, 173, '60 mm', gold, 20) +
    path('M361 33H571V173H361Z', mint, 4) +
    (cut ? path('M501 33V173', gold) : '') +
    text(468, 23, t('Plan', 'සැලැස්ම')) +
    text(428, 109, '40 mm', pale, 20)
  );
}
function pulley(s, v, t) {
  const fixed = s >= 3;
  const w = fixed ? 0 : 40;
  return (
    rect(224 - w * 2, 22, 23, 118, mint) +
    rect(391 + w * 2, 22, 23, 118, mint) +
    rect(247 - w, 50, 13, 62, gold) +
    rect(378 + w, 50, 13, 62, gold) +
    rect(263, 23, 112, 117, line) +
    rect(273, 23, 92, 117, '#517389') +
    path('M68 80H572', pale, 6) +
    text(320, 63, '12 mm', pale, 21) +
    text(139 - w, 165, '0.4 mm', gold, 21) +
    text(500 + w, 165, '0.4 mm', gold, 21) +
    text(320, 167, t('Gap 13 mm', 'ඉඩ 13 mm'), mint, 19)
  );
}
function batch(s, v, t) {
  const unit = s >= 4 ? 200 : 250;
  const sold = s === 2 || s === 4 ? v : s >= 5 ? 15 : 20;
  const total = sold * unit;
  return (
    text(155, 37, t('Sales', 'අලෙවිය') + ' × ' + sold, mint) +
    text(474, 37, t('Fixed cost', 'ස්ථාවර වැය') + ' · Rs 3000') +
    rect(50, 68, 540, 38, '#32516b') +
    (total ? rect(50, 68, total * 0.108, 38, mint) : '') +
    path('M374 56V117', gold, 5) +
    text(320, 155, s < 2 ? 'Rs 700 − Rs 450' : `${sold} × Rs ${unit} − Rs 3000`, gold, 25)
  );
}
const figures = { 34: pulley, 66: block, 68: vernier, 69: micrometer, 70: gears, 75: batch };
export function drawing(id, step, value, t) {
  return figures[id]?.(step, value, t) || '';
}
export function detail(id, step, value, t, still) {
  const fig = drawing(id, step, value, t);
  if (!fig) return '';
  const label = {
    34: t('Wheel and two washers', 'රෝදය හා වොෂර් දෙක'),
    66: t('Front and plan views', 'ඉදිරි පෙනුම හා සැලැස්ම'),
    68:
      step === 0
        ? t('Closed jaws +0.04 mm', 'වැසූ හකු +0.04 mm')
        : t('Main mark 12, vernier division 17 aligns', 'ප්‍රධාන 12, බෙදුම 17 සමපාතයි'),
    69: t('Sleeve 2.5, thimble line 23', 'කඳ 2.5, වට බෙදුම 23'),
    70: t('12 and 36 teeth', 'දැති 12 හා 36'),
    75: t('Tray contributions and setup cost', 'තැටි දායකය හා ස්ථාවර වැය'),
  }[id];
  return `<svg viewBox="0 0 640 180" role="img" aria-label="${label}" class="${still ? 'thStill' : ''}">${fig}</svg>`;
}
