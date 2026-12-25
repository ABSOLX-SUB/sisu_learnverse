import { ids, connected, fraction } from './diode-state.js';
const frame = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 490" width="800" height="490" fill="#f6faf9" text-anchor="middle" font-family="system-ui,sans-serif" font-size="21" font-weight="600"><rect width="800" height="490" rx="25" fill="#12313a"/>${body}</svg>`;
export function circuit(s, t, busy) {
  const closed = connected(s) && !busy;
  const left = s.reversed ? 1 : 0;
  const f = closed ? fraction(s) : 0;
  const leads = [0, 1]
    .map((i) => {
      const x = i === left ? 190 : 610;
      const on = s.tips[i] === s.row && !busy;
      const color = i ? '#e34f39' : '#191d24';
      const path =
        'M' + (i ? 675 : 125) + ' 111 Q' + (i ? 740 : 60) + ' 285 ' + x + ' ' + (on ? 379 : 308);
      return `<path d="${path}" stroke="#8ca39f" stroke-width="15" fill="none"/><path d="${path}" stroke="${color}" stroke-width="11" fill="none"/><circle cx="${x}" cy="${on ? 379 : 308}" r="13" fill="${color}" stroke="white" stroke-width="3"/><text x="${i ? 675 : 125}" y="82">${i ? t('Red', 'රතු') : t('Black', 'කළු')}</text>`;
    })
    .join('');
  const stripe =
    s.row === 1 && s.stage !== 'free'
      ? ''
      : `<rect x="452" y="347" width="23" height="64" fill="#e1e0d1"/>`;
  return frame(`<rect x="215" y="20" width="370" height="221" rx="20" fill="#f2f1e6"/>
 <g transform="translate(400 210)" fill="#172b31">
 ${Array.from({ length: 41 }, (_, i) => `<path d="M0 -130 v${i % 5 ? -8 : -17}" stroke="#183239" stroke-width="${i % 5 ? 1.4 : 3}" transform="rotate(${(i - 20) * 3})"/>`).join('')}
 <text x="-143" y="-81" font-size="32">∞</text><text x="144" y="-81" font-size="28">0</text>
 <text y="-68" font-size="24">Ω ×10</text>
 <path data-needle="" d="M0 0 V-143" transform="rotate(${(f - 0.5) * 120})" stroke="#c43b23" stroke-width="5"/><circle r="13"/></g>
 <text x="400" y="292" fill="#ffcf69" font-size="27">${ids[s.row]}  ·  ${s.reversed ? 'YX' : 'XY'}</text>
 <path d="M190 379 H610" stroke="#c6d1d2" stroke-width="9"/>
 ${s.row === 3 ? '<path d="M356 406 V372 a44 44 0 1 1 88 0 V406Z" stroke="#70daff" stroke-width="4" fill="#1d64a6"/><rect x="345" y="404" width="110" height="12" rx="6" fill="#81ceff"/>' : `<rect x="300" y="346" width="200" height="66" rx="13" stroke="#80979e" stroke-width="2" fill="#161a21"/>${stripe}`}
 <circle cx="190" cy="379" r="24" fill="#dfb563"/><circle cx="610" cy="379" r="24" fill="#dfb563"/>
 <text x="190" y="448" font-size="29">X</text><text x="610" y="448" font-size="29">Y</text>${leads}
 ${f ? `<path d="M${left ? 490 : 310} 446 h${left ? -180 : 180} l${left ? 15 : -15} -10 m0 20 l${left ? -15 : 15} -10" fill="none" stroke="#68f4c2" stroke-width="5"/>` : ''}`);
}
export function report(s, t) {
  const label = (v) => (v === null ? '—' : v === 'low' ? t('Low', 'අඩු') : t('High', 'ඉහළ'));
  const result = [
    t('Black is +', 'කළු ධනයි'),
    t('X anode · Y cathode', 'X ඇනෝඩය · Y කැතෝඩය'),
    t('Suspect short', 'ලුහුවත් වී ඇති බවට සැකයි'),
    t('Inconclusive', 'නිගමනය කළ නොහැක'),
  ];
  return frame(`<text x="400" y="55" font-size="29" fill="#68f4c2">ET 3.2.1  /  ${t('Diode testing', 'ඩයෝඩ පරීක්ෂාව')}</text>
 <text x="400" y="98">${t('Ω ×10   ·   XY = black on X, red on Y', 'Ω ×10   ·   XY = කළු X මත, රතු Y මත')}</text>
 <text x="87" y="158">${t('Sample', 'නියැදිය')}</text><text x="219" y="158">XY</text><text x="350" y="158">YX</text><text x="575" y="158">${t('Finding', 'නිගමනය')}</text>
 ${ids.map((id, i) => `<rect x="20" y="${180 + i * 66}" width="760" height="61" fill="${i % 2 ? '#193c45' : '#244851'}" rx="9"/><g transform="translate(0 ${219 + i * 66})"><text x="87" fill="#ffce69">${id}</text><text x="219">${label(s.log[i][0])}</text><text x="350">${label(s.log[i][1])}</text><text x="575">${result[i]}</text></g>`).join('')}
 <text x="400" y="474" font-size="18">${t('Simulated readings   ·   —  untested', 'ආදර්ශ කියවීම්   ·   —  පරීක්ෂා නොකළ')}</text>`);
}
