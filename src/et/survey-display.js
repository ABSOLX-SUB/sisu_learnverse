import { surveyState, rad, opposite, book, observations } from './survey-state.js';
const gold = '#ffce64',
  mint = '#63ead1',
  chalk = '#eff8ff',
  muted = '#add1e0',
  blue = '#32607d';
const path = (d, c = chalk, w = 3) =>
  `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round" d="${d}"/>`;
const text = (x, y, str, c = chalk, size = 24) =>
  `<text x="${x}" y="${y}" text-anchor="middle" font-size="${size}" fill="${c}">${str}</text>`;
const dot = (x, y, c = mint, r = 6) => `<circle cx="${x}" cy="${y}" fill="${c}" r="${r}"/>`;
const segment = (x, y, u, v, c = gold, w = 4) => path(`M${x} ${y} L${u} ${v}`, c, w);
const stats = (top, val, foot) =>
  path('M345 24V170', blue, 2) +
  text(492, 53, top, muted, 22) +
  text(492, 107, val, gold, 33) +
  text(492, 155, foot, mint, 23);
const north = text(34, 38, 'N', mint, 21) + path('M34 94V52 M24 65L34 50 44 65', mint);
function staff(r, t) {
  const min = r.level === 1.23 ? 1.1 : 1.5;
  const y = (n) => 172 - (n - min) * 500;
  let svg = path('M152 21V173', chalk, 54);
  for (let i = 0; i <= 30; i++) {
    const reading = min + i / 100,
      pos = y(reading);
    svg += segment(177, pos, i % 5 ? 160 : 139, pos, i % 10 < 5 ? '#c43b32' : '#142f44', i % 5 ? 2 : 4);
    if (i % 10 === 0) svg += text(76, pos + 8, reading.toFixed(2), chalk, 22);
  }
  svg += segment(93, y(r.level), 291, y(r.level), mint, 3) + path('M216 10V186', mint, 2);
  svg += path(`M215 ${y(r.staff)}l26 -9v18z`, gold, 4);
  return (
    svg +
    stats(
      t('Staff reading', 'යෂ්ටි පාඨාංකය'),
      r.staff.toFixed(3) + ' m',
      '1 ' + t('division', 'බෙදුම') + ' = 0.01 m',
    )
  );
}
function exam(s) {
  const m = (n) => (n / 1000).toFixed(3);
  const rows = [
    ['BM', m(observations.back), '', '', m(observations.benchmark)],
    ['P', '', m(observations.intermediate), '', s >= 4 ? m(book.p) : '?'],
    ['CP', s >= 5 ? m(observations.newBack) : '', '', m(observations.fore), s >= 5 ? m(book.cp) : '?'],
    ['END', '', '', m(observations.last), s >= 7 ? m(book.end) : '?'],
  ];
  const cols = [57, 168, 292, 414, 554];
  let svg = ['m', 'BS', 'IS', 'FS', 'RL'].map((val, i) => text(cols[i], 23, val, muted, 20)).join('');
  const count = s < 3 ? 1 : s < 4 ? 2 : s < 6 ? 3 : 4;
  for (const [i, row] of rows.slice(0, count).entries()) {
    svg +=
      path(`M16 ${29 + 29 * i}H624`, blue, 1) +
      row
        .map((val, k) =>
          text(cols[k], 52 + 29 * i, val, k === 4 ? gold : i === count - 1 ? mint : chalk, 22),
        )
        .join('');
  }
  svg += path('M16 152H624', blue, 2);
  if (s < 7)
    svg +=
      text(167, 182, 'HI₁  ' + (s >= 3 ? m(book.hi) : '?'), mint) +
      text(473, 182, 'HI₂  ' + (s >= 6 ? m(book.second) : '—'), gold);
  else
    svg +=
      text(158, 182, 'ΔRL  ' + (s >= 8 ? m(book.change) : '?'), mint) +
      text(470, 182, s >= 9 ? 'Δ  ' + book.error + ' mm' : 'RL ✓  ' + m(observations.known), gold);
  return svg;
}
export function surveyPanel(id, s, v, done, t) {
  const r = surveyState(id, s, v);
  let svg = '';
  if (id === 58 || id === 59) {
    const tx = id === 58 ? 286 : 192;
    svg =
      north +
      path('M168 25V169', chalk) +
      text(144, 34, 'B') +
      text(144, 177, 'A') +
      dot(168, 25) +
      dot(168, 169) +
      dot(tx, 73, mint, 9) +
      text(tx + 24, 70, 'T', mint);
    if (id === 58) {
      svg += path('M67 115V145H124V115ZM67 115L95 94 124 115', muted) + text(95, 139, 'H', chalk, 20);
      if (s >= 2) svg += segment(168, 169, tx, 73, gold);
      svg += stats(t('Field sketch', 'දළ සටහන'), 'A → B', s >= 2 ? 'AT' : t('North', 'උතුර'));
    } else {
      const y = 169 - r.chain * 8;
      svg += segment(168, y, tx, 73) + dot(168, y, gold);
      if (s === 1) svg += dot(168 + r.offset * 8, y, '#ff795c', 7);
      if (s >= 1) svg += path('M168 83H178V73', chalk, 2);
      svg +=
        s === 0
          ? stats('AB · 18 m', v + ' m', 'T ↔  ' + Math.hypot(12 - v, 3).toFixed(2) + ' m')
          : s === 1
            ? stats(t('Offset', 'ලම්බ දුර'), v + ' m', '−  ←  A → B  →  +')
            : stats(
                '1 ∶ 200',
                s === 2 ? '12 m' : '3 m',
                s === 2 ? '? mm' : s === 3 ? '60 mm → ?' : '60 mm · 15 mm',
              );
    }
  } else if (id === 60) {
    const x = 265 - r.distance * 19;
    const reach = Math.min(r.distance, 7.8 / Math.max(0.01, Math.tan(rad(r.angle))));
    svg =
      path('M26 172H323 M265 172V10', muted, 4) +
      path('M235 94L265 10 295 94Z', mint, 5) +
      segment(x, 172, x, 143.5, muted) +
      segment(x, 143.5, 265, 143.5, chalk, 2) +
      segment(x, 143.5, x + reach * 19, 143.5 - 19 * opposite(reach, r.angle)) +
      dot(x, 143.5, gold) +
      dot(265, 10);
    svg += stats('d = ' + r.distance + ' m', r.angle + '°', s >= 3 ? 'H ≈ 8.50 m' : 'h = 1.50 m');
  } else if (id === 61) {
    const a = rad(r.angle),
      w = 157,
      h = opposite(w, 40),
      l = Math.min(w / Math.cos(a), 145 / Math.max(0.01, Math.sin(a)));
    svg =
      `<rect x="28" y="${159 - h}" width="286" height="${h}" rx="5" fill="#175372"/>` +
      path(`M82 159V${159 - h}`) +
      text(58, 173, 'A') +
      text(57, 35, 'B') +
      text(265, 173, 'C') +
      dot(82, 159) +
      dot(82, 159 - h) +
      dot(239, 159);
    svg += segment(
      82,
      159,
      82 + Math.min(w, 30 / Math.max(0.01, -Math.cos(rad(r.turn)))) * Math.sin(rad(r.turn)),
      159 - Math.min(w, 30 / Math.max(0.01, -Math.cos(rad(r.turn)))) * Math.cos(rad(r.turn)),
      s ? chalk : gold,
    );
    if (r.turn === 90) svg += path('M82 145H96V159', mint);
    if (s) svg += segment(239, 159, 239 - l * Math.cos(a), 159 - l * Math.sin(a));
    svg += stats(
      s ? '∠ ACB' : '∠ BAC',
      (s ? r.angle : r.turn) + '°',
      s >= 3 ? 'AB ≈ 10.07 m' : 'AC = 12 m',
    );
  } else if (id === 62) {
    svg =
      north +
      path('M72 119H297', muted) +
      segment(72, 119, 72 + r.baseline * 4.5, 119) +
      text(70, 150, 'A') +
      text(299, 150, 'B');
    if (s >= 1) {
      svg +=
        '<g stroke-dasharray="7 5">' +
        path('M207 0 A180 180 0 0 1 252 119 M233 0 A135 135 0 0 0 162 119', muted, 2) +
        '</g>';
      svg +=
        path('M72 119L216 11 297 119') +
        dot(216, 11) +
        text(247, 25, 'C', mint) +
        dot(216, 173) +
        text(241, 186, 'D', mint);
    }
    if (s >= 2) svg += path('M72 119L216 173 297 119');
    if (s >= 3) svg += segment(216, 11, 216, 173, gold);
    svg += stats(
      '1 ∶ 500',
      s === 0 ? v + ' mm' : s < 3 ? 'AB = 25 m' : 'CD = 36 mm',
      s === 0 ? 'AB = 25 m' : s === 1 ? 'AC 20 m · BC 15 m' : s >= 4 ? '18 m' : 'AB = 50 mm',
    );
  } else if (id === 64) {
    const a = rad(r.bearing);
    svg =
      north +
      path('M156 28V115', chalk) +
      text(133, 35, 'A') +
      text(139, 143, 'O') +
      text(274, 67, 'B') +
      dot(156, 28) +
      dot(156, 115) +
      dot(247, 62.5);
    if (s >= 2) svg += path('M156 28L247 62.5 215 176 57 151Z', muted);
    svg += segment(156, 115, 156 + 105 * Math.sin(a), 115 - 105 * Math.cos(a));
    svg += stats(
      s >= 3 ? 'A → A' : 'OA → OB',
      s >= 3 ? '0°02′' : r.bearing + '°',
      s >= 3 ? '0°00′ → 0°02′' : 'OB = 16 m',
    );
  } else if (s === 1) svg = staff(r, t);
  else if (id === 84 && s >= 2) svg = exam(s);
  else if (id === 84)
    svg =
      path('M52 96H278M165 12V180', mint) +
      dot(165, 96, mint, 17) +
      dot(165, 96, '#112c44', 13) +
      stats('G · 20 min', t('Focus', 'නාභිගත කිරීම'), 'BM → P → CP → END');
  else {
    svg =
      path('M65 55H285 M85 55V126 M259 55V151', muted) +
      segment(85, 126, 259, 151, mint) +
      dot(85, 126) +
      dot(259, 151) +
      text(85, 32, 'BM') +
      text(259, 32, 'P') +
      text(126, 104, '1.250', gold, 21);
    if (s >= 2) svg += text(236, 104, '1.680', gold, 21);
    svg += stats(
      'BM 100.000 m',
      s >= 2 ? 'HI 101.250 m' : 'HI ?',
      s >= 3 ? 'P 99.570 m' : t('Profile', 'දික්කඩ'),
    );
  }
  return `<svg viewBox="0 0 640 194" role="img" aria-label="${svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()}" font-weight="700">${svg}</svg>`;
}
