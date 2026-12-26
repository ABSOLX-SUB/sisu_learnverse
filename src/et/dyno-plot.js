import { speed } from './machines.js';
import { sample } from './dyno-state.js';

const mint = '#65ebc4',
  gold = '#ffca66',
  white = '#eef8f7',
  muted = '#aec9ca';
const text = (x, y, label, fill = white, size = 23, anchor = 'middle') =>
  `<text x="${x}" y="${y}" fill="${fill}" font-size="${size}" text-anchor="${anchor}">${label}</text>`;
const line = (x, y, u, v, color = '#315158', extra = '') =>
  `<path d="M${x} ${y}L${u} ${v}" stroke="${color}" stroke-width="2" ${extra}/>`;
const list = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const svg = (body, height = 540) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 920 ${height}" width="920" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600"><rect width="920" height="${height}" rx="22" fill="#0d242b"/>${body}</svg>`;

export function meters(s, t) {
  return svg(
    `
 <g transform="translate(242 255)">
 <circle r="181" fill="#122e36" stroke="#647d82" stroke-width="12"/>
 ${list(40, (i) => `<path d="M0 -161v${i % 5 ? 12 : 24}" stroke="${i % 5 ? '#6a858c' : white}" stroke-width="5" transform="rotate(${9 * i})"/>`)}
 <circle r="123" fill="#071b22" stroke="#a8bdbe" stroke-width="5"/>
 <g class="dyWheel">${list(16, (i) => `<path d="M0 -111v${i ? 21 : 60}" stroke="${i ? white : gold}" stroke-width="${i ? 6 : 20}" transform="rotate(${i * 22.5})"/>`)}</g>
 <circle r="36" fill="#85a2a5"/><circle r="18" fill="#122b32"/></g>
 ${text(242, 486, t('Speed sensor', 'වේග සංවේදකය'), white, 26)}
 ${text(657, 85, t('Supply setting', 'සැපයුම් අගය'), muted, 25)}
 ${text(657, 150, s.volts + ' V', gold, 51)}
 ${text(657, 216, t('Armature current', 'ආමේචර ධාරාව'), muted, 25)}
 <text class="dyAmpsFace" x="657" y="278" font-size="52" fill="#6de5fd"></text>
 ${text(657, 344, t('Shaft speed', 'අක්ෂ වේගය'), muted, 25)}
 <text class="dySpeed" x="657" y="410" font-size="52" fill="${mint}"></text>
 ${text(657, 488, t('Brake', 'තිරිංගය') + '  ·  ' + s.brake + ' / 5', white, 25)}
 `,
    540,
  );
}

export function chart(s, t, exporting = false) {
  const detail = !exporting && ['marker', 'drop'].includes(s.stage);
  const low = detail ? 12 : 8,
    bottom = detail ? 1850 : 1200,
    top = detail ? 2150 : 2200;
  const x = (amps) => 119 + (733 * (100 * amps - low)) / (20 - low);
  const y = (rpm) => 437 - (329 * (rpm - bottom)) / (top - bottom);
  const dot = (v, r, c) =>
    `<circle cx="${x(v)}" cy="${y(r)}" r="9" stroke="#102126" stroke-width="3" fill="${c}"/>`;
  const curve = (rows, c) =>
    `<polyline points="${rows.map((r) => [x(r.amps), y(r.rpm)].join(',')).join(' ')}" fill="none" stroke="${c}" stroke-width="5" stroke-linejoin="round"/>` +
    rows.map((r) => dot(r.amps, r.rpm, c)).join('');
  let body =
    (detail ? '' : text(240, 46, '● ' + t('Light brake', 'අඩු භාරය') + ' · 8–12 V', gold, 25)) +
    text(detail ? 460 : 678, 46, '● 12 V · ' + t('Increasing load', 'වැඩි වන භාරය'), mint, 25) +
    text(84, 86, 'rpm', muted, 22) +
    list(detail ? 7 : 11, (i) => {
      const n = bottom + i * (detail ? 50 : 100);
      return line(119, y(n), 852, y(n)) + text(94, y(n) + 8, n, muted, 22, 'end');
    }) +
    list(detail ? 9 : 7, (i) => {
      const a = (low + i * (detail ? 1 : 2)) / 100;
      return line(x(a), 108, x(a), 437) + text(x(a), 473, a.toFixed(2), muted, 21);
    }) +
    line(119, 108, 119, 437, white) +
    line(119, 437, 852, 437, white) +
    text(485, 516, t('Armature current', 'ආමේචර ධාරාව') + ' (A)', white, 24) +
    (detail ? '' : curve(s.light, gold)) +
    curve(s.fixed, mint);
  if (!exporting && s.stage === 'marker') {
    const a = s.marker / 100,
      n = speed(a);
    body +=
      line(119, y(2000), 852, y(2000), gold, 'stroke-dasharray="9 6"') +
      line(x(a), 108, x(a), 437, white, 'stroke-dasharray="7 6"') +
      `<circle cx="${x(a)}" cy="${y(n)}" r="15" stroke="${gold}" stroke-width="6" fill="#102126"/><rect data-plot="" x="85" y="82" width="805" height="408" fill="transparent"/>`;
  }
  if (!exporting && s.stage === 'free' && s.power === 'steady') {
    const p = sample(s.volts, s.brake);
    if (p.rpm >= bottom)
      body += `<circle cx="${x(p.amps)}" cy="${y(p.rpm)}" r="15" fill="none" stroke="white" stroke-width="4"/>`;
  }
  if (exporting) {
    body +=
      line(50, 566, 870, 566) +
      text(
        460,
        617,
        'SISU   /   ET 2.5.1     •     ' + t('Simulated readings', 'අනුකරණ කියවීම්'),
        white,
        27,
      );
    const columns = [t('Brake', 'තිරිංගය'), 'V', 'A', 'rpm'];
    columns.forEach((label, i) => (body += text(146 + i * 207, 677, label, muted)));
    [...s.light, ...s.fixed].forEach((r, i) => {
      const row = 723 + i * 45;
      if (i === 3) body += line(50, row - 31, 870, row - 31);
      [r.brake, r.volts, r.amps.toFixed(3), r.rpm].forEach(
        (label, j) => (body += text(146 + j * 207, row, label, i < 3 ? gold : mint)),
      );
    });
    body += text(460, 1104, '12 V    ·    2100 − 1900 = 200 rpm', white, 28);
  }
  return svg(body, exporting ? 1150 : 540);
}
