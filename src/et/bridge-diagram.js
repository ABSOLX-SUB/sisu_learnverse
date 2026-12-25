import { bridgePeak } from './analogue.js';
import { sample, estimate, pairs } from './bridge-state.js';
const amber = '#ffd063',
  mint = '#57f1c7',
  paper = '#e0f1ef';
const frame = (body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 490" width="800" height="490" fill="${paper}" text-anchor="middle" font-family="system-ui,sans-serif" font-size="21" font-weight="600"><rect width="800" height="490" rx="22" fill="#0b222c"/>${body}</svg>`;
// The 3D instrument and the accessible enlarged view share the same samples and scales.
export function traces(s) {
  const zoom = s.zoom && s.cap && s.power;
  const span = zoom ? Math.max(1, Math.ceil(estimate(s) * 2 - 1e-9) / 2 + 0.5) : 8;
  const top = zoom ? bridgePeak + 0.1 : 8;
  const input = [],
    output = [],
    raw = [];
  for (let i = 0; i <= 480; i++) {
    const v = sample(s, i / 12);
    input.push(143 - (s.power ? v.ac : 0) * 9);
    output.push(254 + ((top - (s.power ? v.out : 0)) * 172) / span);
    raw.push(426 - (s.power ? v.raw : 0) * 21.5);
  }
  return { input, output, raw, top, span, zoom };
}
const path = (a) =>
  a.map((y, i) => (i ? 'L' : 'M') + (80 + i * 1.45) + ' ' + y.toFixed(2)).join('');
export function scope(s, t) {
  const { input, output, raw, top, span, zoom } = traces(s);
  const graph = (a, c, attr = '') =>
    `<path d="${path(a)}" stroke="${c}" stroke-width="4" fill="none" ${attr}/>`;
  return frame(`<defs><pattern id="br-grid" x="80" y="53" width="87" height="45" patternUnits="userSpaceOnUse"><path d="M0 45V0H87" stroke="#38606a" fill="none" stroke-width="2"/></pattern></defs>
 <rect x="80" y="53" width="696" height="373" fill="url(#br-grid)"/>
 <path d="M80 53V426H776M80 143H776" stroke="#5c7c84" fill="none"/>
 <text x="190" y="34" fill="${amber}">AC  ·  6 V RMS  ·  50 Hz</text>
 <text x="612" y="34" fill="${mint}">${s.cap ? s.cap + ' µF' : t('No capacitor', 'ධාරිත්‍රකය නැත')}   ·   ${s.load} mA</text>
 <text x="39" y="66">+10</text><text x="39" y="150">0 V</text><text x="39" y="231">−10</text>
 <text x="39" y="266">${top.toFixed(2)}</text><text x="39" y="428">${(top - span).toFixed(2)}</text>
 ${graph(input, amber)}${s.cap && !zoom ? graph(raw, '#728d98', 'stroke-dasharray="6 7"') : ''}${graph(output, mint)}
 ${[0, 10, 20, 30, 40].map((v, i) => `<text x="${80 + i * 174}" y="457">${v}</text>`).join('')}
 <text x="420" y="483" font-size="18" fill="${mint}">${t('Load voltage (V)  ·  time (ms)', 'භාර වෝල්ටීයතාව (V)  ·  කාලය (ms)')}</text>
 ${s.power ? '<path stroke="#e1f8f99c" d="M80 53V426"><animateTransform attributeName="transform" type="translate" from="0 0" to="696 0" dur="4s" repeatCount="indefinite"/></path>' : ''}`);
}
export function screen(c, s) {
  const { input, output, raw, zoom } = traces(s);
  c.fillStyle = '#051a24';
  c.fillRect(0, 0, 960, 480);
  c.lineWidth = 2;
  c.strokeStyle = '#24434d';
  c.beginPath();
  for (let x = 0; x <= 960; x += 120) {
    c.moveTo(x, 57);
    c.lineTo(x, 446);
  }
  for (let y = 63; y <= 444; y += 40) {
    c.moveTo(0, y);
    c.lineTo(960, y);
  }
  c.stroke();
  function trace(a, col, w) {
    c.strokeStyle = col;
    c.lineWidth = w;
    c.beginPath();
    a.forEach((y, i) => c.lineTo(i * 2, y));
    c.stroke();
  }
  if (s.cap && !zoom) trace(raw, '#406170', 4);
  c.shadowBlur = 12;
  c.shadowColor = amber;
  trace(input, amber, 6);
  c.shadowColor = mint;
  trace(output, mint, 6);
  c.shadowBlur = 0;
  c.fillStyle = amber;
  c.font = 'bold 41px monospace';
  c.fillText('AC  6 V   50 Hz', 18, 42);
  c.fillStyle = mint;
  c.fillText(
    s.power ? (s.cap ? s.cap + ' µF' : 'BRIDGE') + '   ' + s.load + ' mA' : 'STANDBY',
    524,
    42,
  );
  c.font = 'bold 32px monospace';
  c.fillText(zoom ? 'RIPPLE   /   ZOOM' : 'CH2    LOAD', 18, 474);
  c.fillStyle = paper;
  c.fillText('5 ms / DIV', 728, 474);
}
export function diagram(s, t, discharge = false) {
  const on = s.power;
  const pathIds = discharge ? [] : on ? pairs[s.half] : s.path;
  const color = s.half ? amber : mint;
  const nodes = [
    [108, 240],
    [318, 75],
    [528, 240],
    [318, 405],
  ];
  const device = [
    [0, 1],
    [3, 2],
    [2, 1],
    [3, 0],
  ]
    .map(([a, b], i) => {
      const [x, y] = nodes[a],
        [u, v] = nodes[b];
      const active = pathIds.includes('d' + (i + 1));
      const angle = (Math.atan2(v - y, u - x) * 180) / Math.PI;
      const ink = active ? color : paper;
      return `<g data-vn="d${i + 1}"><path d="M${x} ${y}L${u} ${v}" stroke="${ink}" stroke-width="6"/>
 <g transform="translate(${(x + u) / 2} ${(y + v) / 2}) rotate(${angle})">
 <rect x="-53" y="-44" width="106" height="88" fill="#0b222c" stroke="${ink}" rx="14"/>
 <path d="M-52 0H52M22 -29V29" stroke="${ink}" stroke-width="6"/><path d="M-22 -28V28L20 0Z" fill="${ink}"/></g>
 <text x="${a === 0 || b === 0 ? 135 : 503}" y="${a === 1 || b === 1 ? 132 : 365}" fill="${ink}" font-size="27">D${i + 1}</text></g>`;
    })
    .join('');
  const flow = pathIds.length === 2 || discharge;
  const route = discharge
    ? 'M604 220 V75 H720 V405 H604 V258'
    : 'M' + (s.half ? 528 : 108) + ' 240L318 75H720V405H318L' + (s.half ? 108 : 528) + ' 240';
  return frame(`<text x="318" y="37" fill="${color}">${discharge ? t('Between peaks', 'ශිඛර අතර') : s.half ? 'B +  /  A −' : 'A +  /  B −'}</text>
 <path d="M318 75H720V405H318" fill="none" stroke="${flow && !discharge ? color : '#718d92'}" stroke-width="6"/>
 ${s.cap ? `<path d="M604 75V220M604 258V405M566 220H642M566 258H642" stroke="${paper}" stroke-width="6"/><text x="577" y="205">+</text><text x="598" y="350" stroke="#0b222c" stroke-width="7" paint-order="stroke">${s.cap} µF</text>` : ''}
 <rect x="696" y="161" width="48" height="158" rx="6" stroke="${paper}" stroke-width="4" fill="#123440"/>
 <text x="721" y="46" stroke="#0b222c" stroke-width="7" paint-order="stroke">${t('Load', 'භාරය')}</text>
 ${device}
 ${nodes.map(([x, y], i) => `<circle cx="${x}" cy="${y}" r="20" fill="#203f4c" stroke="${paper}" stroke-width="2"/><text x="${x}" y="${y + 8}">${['A', '+', 'B', '−'][i]}</text>`).join('')}
 <text x="318" y="239">${t('Bridge', 'සේතුව')}</text>
 <text x="318" y="275" fill="${color}">${discharge ? t('Diodes off', 'ඩයෝඩ අක්‍රියයි') : pathIds.map((x) => x.toUpperCase()).join('   +   ')}</text>
 ${flow ? `<path d="${route}" fill="none" stroke="${color}" stroke-linecap="round" stroke-width="9" stroke-dasharray="2 38" pointer-events="none"><animate attributeName="stroke-dashoffset" values="40;0" dur="0.68s" repeatCount="indefinite"/></path>` : ''}
 <text x="400" y="469">${discharge ? t('C1 supplies the load as its voltage falls', 'C1 වෝල්ටීයතාව අඩු වන අතර භාරයට ධාරාව සපයයි') : t('AC at A and B   ·   Load current flows from + to −', 'A හා B වෙත AC   ·   භාර ධාරාව + සිට − දක්වා')}</text>`);
}
export function report(s, t) {
  return frame(`<text x="400" y="54" font-size="29" fill="${mint}">ET 3.3.1  /  ${t('Bridge rectifier', 'සේතු සෘජුකාරකය')}</text>
 <text x="400" y="103">6 V RMS   ·   50 Hz   →   100 Hz   ·   7.1 V ${t('peak', 'ශිඛරය')}</text>
 ${['C (µF)', 'I (mA)', t('Mean DC (V)', 'සාමාන්‍ය DC (V)'), t('Ripple (Vpp)', 'රැලිති (Vpp)')].map((v, i) => `<text x="${110 + i * 190}" y="166">${v}</text>`).join('')}
 ${s.log.map((r, i) => `<rect x="16" y="${187 + i * 67}" width="768" height="61" rx="10" fill="${i % 2 ? '#21515a' : '#193b45'}"/>${[r.cap, r.load, r.mean.toFixed(2), r.pp.toFixed(2)].map((v, j) => `<text x="${110 + j * 190}" y="${227 + i * 67}" fill="${j === 3 ? amber : paper}" font-size="25">${v}</text>`).join('')}`).join('')}
 <text x="400" y="426" fill="${mint}">ΔV ≈ I / (100 × C)   ·   I (A)   ·   C (F)</text>
 <text x="400" y="465" font-size="18">${t('Simulation  ·  Approximate discharge between peaks', 'ආදර්ශය  ·  ශිඛර අතර විසර්ජනය සඳහා ආසන්න අගයන්')}</text>`);
}
