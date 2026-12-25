const gold = '#ffcb65',
  mint = '#68ecd0',
  white = '#eff8fc',
  muted = '#b0cbd0';
const text = (x, y, str, c = white, size = 23) =>
  `<text x="${x}" y="${y}" fill="${c}" font-size="${size}">${str}</text>`;
const svg = (body, h = 526) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="920" viewBox="0 0 920 ${h}" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600"><rect width="920" height="${h}" rx="23" fill="#0b242c"/>${body}</svg>`;
export const loadLabel = (load, t) => (load ? load + ' Ω' : t('Open', 'විවෘත'));
function wheel(x, color, letter, id) {
  return `<g transform="translate(${x} 186)" data-vn="${id}">
 <circle r="82" stroke="${color}" stroke-width="8" fill="#0a1e24"/>
 <g class="genRotor">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${30 * i})" d="M0 -69v${i ? 18 : 31}" stroke="${i ? '#68848d' : color}" stroke-width="${i ? 8 : 14}"/>`).join('')}</g>
 ${text(0, 13, letter, color, 39)}</g>`;
}
export function flow(s, t) {
  const closed = s.load !== 0;
  const path = 'M478 131H703L' + (closed ? '788 131' : '778 88') + ' M788 131H837V302H448V266';
  return svg(`
 ${text(145, 60, t('Drive', 'ධාවකය'), mint, 26)}
 ${text(443, 60, t('Generator', 'ජනකය'), gold, 26)}
 ${text(784, 60, loadLabel(s.load, t), white, 26)}
 <path d="M186 186H415" stroke="#7b949c" stroke-width="26"/>
 <path d="M209 186H396" stroke="#122e35" stroke-width="12"/>
 <path d="M246 148h91l-18 -14m18 14 -18 14" fill="none" stroke="${mint}" stroke-width="5"/>
 ${text(291, 243, t('Shaft', 'අක්ෂය'), muted, 21)}
 <g fill="none" stroke-linecap="round" stroke-linejoin="round">
 <path d="M625 131V302" stroke="#75959c" stroke-width="5"/>
 <path d="${path}" stroke="#719196" stroke-width="7"/>
 ${closed ? `<path class="genFlow" d="${path}" stroke="${gold}" stroke-width="5" stroke-dasharray="9 18"/>` : ''}
 </g>
 <rect x="818" y="169" width="38" height="78" fill="#14343b" stroke="#b0cbd0" stroke-width="5"/>
 <circle cx="703" cy="131" r="8" fill="${gold}"/><circle cx="788" cy="131" r="8" fill="${gold}"/>
 <circle cx="625" cy="217" r="37" fill="#173941" stroke="${gold}" stroke-width="4"/>
 ${text(625, 228, 'V', gold, 30)}
 ${text(545, 117, '+', gold, 28)}${text(545, 291, '−', muted, 29)}
 ${wheel(145, mint, 'M', 'drive')}${wheel(443, gold, 'G', 'generator')}
 <path d="M50 344H870" stroke="#50717b" stroke-width="2"/>
 ${text(202, 398, t('Shared speed', 'පොදු වේගය'), muted)}
 ${text(668, 398, t('Terminal voltage', 'අග්‍ර වෝල්ටීයතාව'), muted)}
 <text class="genRPM" x="202" y="467" font-size="48" fill="${mint}"></text>
 <text class="genV" x="668" y="467" font-size="48" fill="${gold}"></text>
 `);
}
export function report(s, t, full = false) {
  const columns = [t('Load', 'භාරය'), 'V', 'mA', 'W', 'mN·m'];
  const x = [106, 292, 456, 623, 802];
  const parts = [text(460, 53, 'SISU   /   ET 2.5.2     ·     ' + s.log[0].rpm + ' rpm', mint, 26)];
  columns.forEach((col, i) => parts.push(text(x[i], 117, col, muted, 25)));
  s.log.forEach((r, i) => {
    const y = 179 + i * 76;
    parts.push(`<rect x="37" y="${y - 44}" width="846" height="63" rx="11" fill="#173942"/>`);
    [loadLabel(r.load, t), r.volts.toFixed(2), r.ma, r.watts, r.torque.toFixed(2)].forEach(
      (value, j) => parts.push(text(x[j], y, value, [white, gold, mint, white, white][j], 27)),
    );
  });
  parts.push(
    text(
      460,
      401,
      t('Extra drive torque from the load (mN·m)', 'භාරය නිසා අවශ්‍ය අමතර ව්‍යාවර්තය (mN·m)'),
      muted,
    ),
  );
  s.log.slice(1).forEach((r, i) => {
    const y = 443 + 49 * i;
    parts.push(
      text(136, y + 7, loadLabel(r.load, t)),
      `<rect x="240" y="${y - 14}" width="${r.torque * 150}" height="24" fill="${i ? mint : gold}" rx="6"/>`,
      text(820, y + 7, r.torque.toFixed(2)),
    );
  });
  if (full)
    parts.push(
      text(460, 589, 'I = V / R      ·      P = VI      ·      1 A = 1000 mA', gold, 25),
      text(
        460,
        657,
        t(
          'Simulated values at fixed speed. Torque excludes friction losses.',
          'ස්ථිර වේගයේ අනුකරණ අගයන්. ඝර්ෂණ ව්‍යාවර්තය ඇතුළත් නැත.',
        ),
        muted,
        21,
      ),
    );
  return svg(parts.join(''), full ? 708 : 535);
}
