import { armature, field, torque, energized } from './shunt-state.js';

export const sign = (n) => (n > 0 ? '+' : '−');
export const spin = (n) => (n > 0 ? '↻ CW' : '↺ CCW');
const green = '#73f1d3',
  gold = '#ffc466',
  white = '#e6f5fa';
const txt = (x, y, str, color = white, size = 23) =>
  `<text x="${x}" y="${y}" fill="${color}" style="font-size:${size}px">${str}</text>`;
const sheet = (title, content) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 880 468" font-family="system-ui,sans-serif" font-weight="650" text-anchor="middle" role="img" aria-label="${title}"><title>${title}</title><rect width="880" height="468" rx="25" fill="#0b242c"/>${content}</svg>`;

export function circuit(s, t) {
  const on = energized(s);
  const pulse = (d) =>
    on
      ? '<path d="' +
        d +
        '" stroke="#fff" stroke-width="5" fill="none" stroke-dasharray="7 30"><animate attributeName="stroke-dashoffset" from="37" to="0" dur="0.8s" repeatCount="indefinite"/></path>'
      : '';
  function branch(x, f) {
    const dir = f ? field(s.bits) : armature(s.bits);
    const color = f ? green : gold;
    const name = f ? t('Field', 'ක්ෂේත්‍රය') : t('Armature', 'ආමේචරය');
    const wires = dir > 0 ? ['M0 80V152', 'M0 311V388'] : ['M0 80H-78V311H0', 'M0 152H78V388H0'];
    const path = (d, c, w = 5) =>
      `<path fill="none" stroke="${c}" stroke-width="${w}" stroke-linejoin="round" d="${d}"/>`;
    const arrows = (on ? [176, 285] : [])
      .map(
        (y) =>
          `<path d="M-11 -9 0 9 11 -9Z" fill="${color}" transform="translate(0 ${y}) scale(1 ${dir})"/>`,
      )
      .join('');
    return `<g transform="translate(${x} 0)" data-vn="${f ? 'field' : 'armature'}">
 ${txt(0, 46, name + '  ' + (f ? 'F' : 'A') + ' ' + sign(dir), color, 26)}
 ${wires.map((w) => path(w, color) + pulse(w)).join('')}
 ${path('M0 152V190M0 272V311', color)}
 ${[80, 152, 311, 388].map((y) => '<circle cy="' + y + '" r="8" fill="' + color + '"/>').join('')}
 ${arrows}
 ${f ? path('M0 190a11 10.25 0 1 1 0 20.5a11 10.25 0 1 1 0 20.5a11 10.25 0 1 1 0 20.5a11 10.25 0 1 1 0 20.5', color, 6) : '<circle cy="231" r="41" stroke="' + color + '" fill="#193945" stroke-width="5"/>' + txt(0, 241, 'M', color, 30)}
 ${txt(0, 435, f ? 'Φ' : 'Iₐ', color, 30)}
 </g>`;
  }
  return sheet(
    t('DC shunt circuit', 'DC උපපථ පරිපථය'),
    `
 <path stroke="#adcad1" stroke-width="5" fill="none" d="M85 204V159M85 104V80H476M85 256V388H476M56 204H114M70 256H100"/>
 <circle cx="85" cy="159" r="7" fill="#adcad1"/><circle cx="85" cy="104" r="7" fill="#adcad1"/>
 <path stroke="${on ? green : white}" stroke-linecap="round" stroke-width="6" d="M85 159L${on ? '85 104' : '44 116'}"/>
 ${txt(84, 239, 'DC')}${txt(40, 193, '+', gold, 32)}${txt(40, 279, '−', green, 32)}
 ${branch(247, true)}${branch(476, false)}
 <g transform="translate(729 230)"><circle r="105" fill="#162f39" stroke="#577984" stroke-width="6"/>
 <g class="shWheel"><circle r="83" stroke="#b4cbd1" fill="none" stroke-width="10" stroke-dasharray="3 18.73"/>
 <path stroke="${gold}" stroke-width="15" d="M0 -28V-92"/><circle r="27" fill="#668994"/><circle r="13" fill="#0b242c"/></g></g>
 ${txt(730, 92, t('Shaft', 'අක්ෂය'))}${txt(730, 391, on ? spin(torque(s.bits)) : '—', white, 32)}`,
  );
}

export function results(s, t) {
  const title = t('DC shunt motor', 'DC උපපථ මෝටරය');
  const headers = [
    t('Trial', 'වාරය'),
    'F · Φ',
    'A · Iₐ',
    t('Prediction', 'අනාවැකිය'),
    t('Observed', 'නිරීක්ෂණය'),
  ];
  const row = (y, list) =>
    list
      .map((value, i) =>
        txt([84, 230, 378, 553, 752][i], y, value, [white, green, gold, white, green][i], 24),
      )
      .join('');
  return sheet(
    title,
    txt(440, 51, 'ET  2.5.3   /   ' + title, white, 30) +
      row(114, headers) +
      s.log
        .map(
          ({ bits, prediction }, i) =>
            `<rect x="23" y="${135 + i * 63}" width="834" height="56" rx="11" fill="#163844"/>` +
            row(173 + i * 63, [
              '0' + (i + 1),
              sign(field(bits)),
              sign(armature(bits)),
              spin(prediction),
              spin(torque(bits)),
            ]),
        )
        .join('') +
      txt(440, 434, 'T ∝ Φ × Iₐ      •      +  ↻ CW      /      −  ↺ CCW', gold, 26),
  );
}
