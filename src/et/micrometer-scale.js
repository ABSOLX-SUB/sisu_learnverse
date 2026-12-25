import { read, turn, samples } from './micrometer-state.js';
const text = (x, y, str, color = '#13242d', size = 23) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}">${str}</text>`;
const tick = (x, y, x2, y2, active = false) =>
  `<path d="M${x} ${y} L${x2} ${y2}" stroke="${active ? '#c33e15' : '#22343c'}" stroke-width="${active ? 5 : 2.2}"/>`;
const pick = (n, x, y, w, h) =>
  `<rect data-num="${n}" x="${x}" y="${y}" width="${w}" height="${h}" fill="transparent"/>`;
export function micrometerScale(s, t) {
  const { thimble } = read(s.gap);
  const start = 56,
    end = start + 0.6 * s.gap;
  let html = `<svg viewBox="0 0 640 332" aria-hidden="true">
 <defs>
 <linearGradient id="mcBar" x2="0" y2="1"><stop stop-color="#738388"/><stop offset=".24" stop-color="#f5f8f5"/><stop offset=".64" stop-color="#d4dbdd"/><stop offset="1" stop-color="#76878c"/></linearGradient>
 <linearGradient id="mcCone" x2="0" y2="1"><stop stop-color="#617075"/><stop offset=".31" stop-color="#eef1ee"/><stop offset=".52" stop-color="#f7f5ef"/><stop offset="1" stop-color="#84979d"/></linearGradient>
 <pattern id="mcG" patternUnits="userSpaceOnUse" width="12" height="17"><path d="M0 0L12 17M12 0L0 17" stroke="#273236" stroke-width="2"/></pattern>
 </defs>
 <rect x="4" y="69" width="${end}" height="194" rx="7" fill="url(#mcBar)"/>`;
  html += tick(4, 166, end, 166);
  let hits = '';
  for (let i = 0; i * turn <= s.gap; i++) {
    const x = start + i * 30,
      y = i % 2 ? 224 : 115;
    const selected = i * turn === s.sleeve;
    html += tick(x, 166, x, y, selected);
    if (i % 2 === 0) html += text(x, 106, i / 2, selected ? '#b53512' : undefined);
    if (s.stage === 'sleeve') hits += pick(i * turn, x - 23, i % 2 ? 166 : 69, 46, 97);
  }
  html += `<path d="M${end},57 l132,-28 H638 V303 H${end + 132} L${end},275 Z" fill="url(#mcCone)" stroke="#445655" stroke-width="2"/>
 <rect x="${end + 133}" y="29" width="505" height="274" fill="url(#mcBar)" />
 <rect x="${end + 144}" y="29" width="496" height="274" fill="url(#mcG)" opacity=".78"/>
 <rect x="${end + 126}" y="29" width="5" height="274" fill="#24343c"/>`;
  for (let offset = -4; offset <= 4; offset++) {
    const n = (thimble + turn + offset) % turn,
      y = 166 - offset * 24;
    const selected = s.thimble === n;
    html += tick(end, y, end + (n % 5 ? 48 : 74), y, selected);
    if (!(n % 5) || selected)
      html += text(end + 96, y + 8, n, selected ? '#b53512' : undefined, 22);
    if (s.stage === 'thimble') hits += pick(n, end, y - 12, 124, 24);
  }
  html += text(12, 174, '▸', '#a8351f', 26);
  return html + hits + '</svg>';
}
export function micrometerDiagram(s) {
  const x = 100 + s.gap * 0.13;
  const width = samples[s.wire] * 0.13;
  return `<svg viewBox="0 0 640 332" aria-hidden="true">
 <defs><linearGradient id="mcMetal" x2="0" y2="1"><stop stop-color="#7a898d"/><stop offset=".35" stop-color="#fff"/><stop offset="1" stop-color="#637478"/></linearGradient></defs>
 <path d="M50 92 V161 C50 306 258 306 258 161 V92" stroke="#c3473d" stroke-width="53" fill="none"/>
 <rect x="22" y="59" width="53" height="75" fill="#a93431" rx="10"/>
 <rect x="75" y="80" width="25" height="32" fill="url(#mcMetal)"/>
 <rect x="${x}" y="80" width="${250 - x}" height="32" fill="url(#mcMetal)"/>
 <rect x="233" y="58" width="54" height="75" rx="9" fill="#9a3332"/>
 <rect x="287" y="69" width="149" height="54" fill="url(#mcMetal)"/>
 ${tick(288, 96, 420, 96)}
 <g transform="translate(${x + 230} 96)">
 <rect width="112" y="-42" height="84" fill="url(#mcMetal)" rx="4"/>
 ${Array.from({ length: 9 }, (_, i) => tick(0, 8 * (i - 4), (s.gap + 4 - i) % 5 ? 22 : 42, 8 * (i - 4))).join('')}
 <rect x="112" y="-25" height="50" width="45" rx="7" fill="#f9bb58"/>
 </g>
 <path d="M260 95l${s.locked ? '44 0' : '12 -52'}" stroke="#ffc565" stroke-width="16" stroke-linecap="round"/>
 <rect x="376" y="236" width="210" height="55" rx="8" fill="#0e1b1e"/>
 <rect x="${s.loaded ? 100 : 390}" y="${s.loaded ? 12 : 262 - width / 2}" width="${s.loaded ? width : 180}" height="${s.loaded ? 185 : width}" rx="3" fill="#ef9157"/>
 </svg>`;
}
