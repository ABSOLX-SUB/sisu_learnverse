import { sample, reading } from './regulator-state.js';
const amber = '#ffcc6b',
  mint = '#69f4cb',
  red = '#ff9075';
const frame = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="490" viewBox="0 0 800 490" font-family="system-ui,sans-serif" fill="#edf7f4" text-anchor="middle" font-size="22" font-weight="600"><rect width="800" height="490" rx="23" fill="#0e2933"/>${body}</svg>`;
export const voltage = (v) => v.toFixed(Number.isInteger(v * 10) ? 1 : 2) + ' V';
export const pinNames = ['IN', 'GND', 'OUT'];
export function diagram(s, t) {
  const on = s.power;
  const color = on ? mint : '#92a9b1';
  return frame(`<text x="400" y="40" font-size="24">${t('7809   ·   Front view', '7809   ·   ඉදිරිපස')}</text>
 <g stroke-width="6" fill="none"><path stroke="${on ? amber : color}" d="M74 302H300V193"/>
 <path stroke="${color}" d="M500 193V302H724M400 193V402M74 402H724"/>
 ${[163, 637].map((x) => `<path stroke="${color}" d="M${x} 302v39m-26 0h52m0 21h-52m26 0v40"/> <circle cx="${x}" cy="302" r="6" fill="${color}"/>`).join('')}</g>
 <path d="M313 133V63H487V133" fill="#c4d0d1"/><circle cx="400" cy="88" r="16" fill="#2c464f"/>
 <rect x="249" y="117" width="302" height="89" rx="9" fill="#091317" stroke="#68828c" stroke-width="3"/>
 <text x="400" y="171" font-size="33" letter-spacing="4">MC7809</text>
 ${pinNames.map((name, i) => `<g data-vn="pin${i + 1}"><path d="M${300 + 100 * i} 208v53" stroke="#b9c8ce" stroke-width="19"/><circle cx="${300 + 100 * i}" cy="268" r="25" fill="${s.pins > [0, 2, 1][i] ? mint : '#e8f1ef'}"/><text x="${300 + 100 * i}" y="276" fill="#183440">${i + 1}</text><text x="${300 + 100 * i}" y="337" stroke="#0e2933" paint-order="stroke" stroke-width="9">${name}</text></g>`).join('')}
 <text x="105" y="229" fill="${amber}">IN</text><text x="696" y="229" fill="${mint}">OUT</text>
 <text x="105" y="270" fill="${amber}">${on ? voltage(reading(s).input) : '—'}</text>
 <text x="696" y="270" fill="${mint}">${on ? voltage(reading(s).output) : '—'}</text>
 ${[163, 637].map((x) => `<text x="${x - 37}" y="341">+</text><text x="${x - 37}" y="376">−</text>`).join('')}
 <text x="400" y="450">${s.amplitude && on ? t('At the input trough', 'ආදානය අවම විට') : t('Shared return   ·   0 V', 'පොදු අග්‍රය   ·   0 V')}</text>
 <circle cx="400" cy="402" r="8" fill="${color}"/>
 ${on && s.load ? '<path d="M74 302H300V193H500V302H724" fill="none" stroke="#ffda71" stroke-width="8" stroke-dasharray="2 38" stroke-linecap="round" pointer-events="none"><animate attributeName="stroke-dashoffset" values="40;0" dur=".7s" repeatCount="indefinite"/></path>' : ''}`);
}
export function traces(s) {
  return Array.from({ length: 241 }, (_, i) => sample(s, i / 12));
}
export function scope(s, t) {
  const data = traces(s);
  const y = (v) => 365 - 38 * (v - 6);
  const line = (key, color) =>
    `<path d="${data.map((p, i) => (i ? 'L' : 'M') + (74 + i * 2.84).toFixed(1) + ' ' + y(p[key]).toFixed(2)).join('')}" stroke="${color}" fill="none" stroke-width="5"/>`;
  return frame(`<text x="175" y="39" fill="${amber}">IN · ${s.power ? s.vin.toFixed(1) + ' V' : '—'} ${s.amplitude && s.power ? t('mean', 'සාමාන්‍ය') : ''}</text>
 <text x="580" y="39" fill="${mint}">OUT · ${s.power ? voltage(reading(s).output) : '—'} ${s.amplitude && s.power ? t('minimum', 'අවම') : ''}</text>
 ${Array.from({ length: 9 }, (_, i) => `<path d="M74 ${y(6 + i)}H756 M${74 + 85.2 * i} 61V365" stroke="#345560"/><text x="40" y="${y(6 + i) + 7}" font-size="18">${6 + i} V</text>`).join('')}
 <path d="M74 175H756" stroke="${red}" stroke-width="3" stroke-dasharray="8 7"/>
 ${s.power ? line('input', amber) + line('output', mint) : `<text x="400" y="228">${t('Supply off', 'සැපයුම විසන්ධියි')}</text>`}
 ${[0, 5, 10, 15, 20].map((v, i) => `<text x="${74 + i * 170.4}" y="396" font-size="19">${v} ms</text>`).join('')}
 <text x="400" y="451" fill="${red}">${t('Dashed line   ·   11 V minimum input', 'කඩ ඉර   ·   අවම ආදානය 11 V')}</text>
 ${s.power && s.amplitude ? '<path stroke="#f6feff80" stroke-width="2" d="M74 61V365"><animateTransform attributeName="transform" type="translate" from="0 0" to="681.6 0" dur="4s" repeatCount="indefinite"/></path>' : ''}`);
}
export function screen(c, s) {
  c.fillStyle = '#071a22';
  c.fillRect(0, 0, 960, 400);
  c.strokeStyle = '#224450';
  c.lineWidth = 2;
  c.beginPath();
  for (let i = 0; i <= 8; i++) {
    c.moveTo(0, 60 + i * 40);
    c.lineTo(960, 60 + i * 40);
    c.moveTo(120 * i, 60);
    c.lineTo(120 * i, 380);
  }
  c.stroke();
  c.font = 'bold 42px monospace';
  c.fillStyle = amber;
  c.fillText('IN', 24, 43);
  c.fillStyle = mint;
  c.fillText('OUT', 155, 43);
  c.fillStyle = '#ebf5ef';
  c.fillText(
    s.power ? (s.amplitude ? '100 Hz   /   2.5 ms/div' : 'DC    /    1 V/div') : 'STANDBY',
    335,
    43,
  );
  if (!s.power) return;
  c.strokeStyle = red;
  c.setLineDash([12, 14]);
  c.lineWidth = 3;
  c.beginPath();
  c.moveTo(0, 180);
  c.lineTo(960, 180);
  c.stroke();
  c.setLineDash([]);
  const data = traces(s);
  for (const [key, color] of [
    ['input', amber],
    ['output', mint],
  ]) {
    c.strokeStyle = color;
    c.shadowColor = color;
    c.shadowBlur = 11;
    c.lineWidth = 7;
    c.beginPath();
    data.forEach((v, i) => c.lineTo(i * 4, 380 - (v[key] - 6) * 40));
    c.stroke();
  }
  c.shadowBlur = 0;
}
export function report(s, t) {
  return frame(`<text x="400" y="53" font-size="29" fill="${mint}">ET 3.3.2   /   ${t('Regulated DC supply', 'යාමිත DC සැපයුම')}</text>
 <text x="400" y="101">7809   ·   9 V + 2 V = 11 V</text>
 ${[t('Load (mA)', 'භාරය (mA)'), 'IN (V)', 'OUT (V)', t('Loss (W)', 'හානිය (W)')].map((v, i) => `<text x="${110 + i * 190}" y="150">${v}</text>`).join('')}
 ${s.log.map((r, i) => `<rect x="18" y="${169 + i * 63}" width="764" height="58" rx="10" fill="${i % 2 ? '#21515a' : '#193b45'}"/>${[r.load, r.input.toFixed(1), r.output.toFixed(1), r.watts.toFixed(3)].map((v, j) => `<text x="${110 + j * 190}" y="${207 + i * 63}" fill="${j === 3 ? amber : mint}" font-size="25">${v}</text>`).join('')}`).join('')}
 <text x="400" y="394">${t('At the trough   ·   IN 10.5 V → OUT 8.5 V', 'අවමයේදී   ·   IN 10.5 V → OUT 8.5 V')}</text>
 <text x="400" y="444" fill="${mint}">${t('Corrected   ·   IN 12 ± 1 V → OUT 9 V', 'නිවැරදි කළ විට   ·   IN 12 ± 1 V → OUT 9 V')}</text>`);
}
