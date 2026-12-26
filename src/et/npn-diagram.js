import { reading, voltage, job } from './npn-state.js';
const ink = '#18363c',
  teal = '#006558',
  orange = '#a54014';
const label = (x, y, text, size = 21, color = ink, anchor = 'middle') =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${text}</text>`;
function sheet(title, body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 490" font-family="Arial,sans-serif" font-weight="bold">
 <rect width="800" height="490" rx="20" fill="#f4f8f4"/>
 ${label(31, 46, title, 25, ink, 'start')}${label(765, 46, 'ET    /    3.4.2', 19, teal, 'end')}
 <path d="M30 66H770" stroke="#bacfc8"/>${body}</svg>`;
}
export function circuit(s, t) {
  const v = reading(s);
  const path = (d, color = ink, width = 4) =>
    `<path d="${d}" stroke="${color}" stroke-width="${width}" fill="none" stroke-linejoin="round"/>`;
  const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="6" fill="${ink}"/>`;
  function link(i, d) {
    if (s.wired <= i)
      return `<path d="${d}" stroke="#95a8a7" stroke-dasharray="5 7" stroke-width="4"/>`;
    const color = i === 2 ? orange : teal;
    return (
      path(d, color, 6) +
      (v.on
        ? `<path class="npFlow" d="${d}" stroke="${i === 2 ? '#ffcf70' : '#6effbe'}" stroke-width="5" stroke-dasharray="6 14"/>`
        : '')
    );
  }
  return sheet(
    t('NPN switch', 'NPN ස්විචය'),
    `
 ${path('M111 212V106H339 M111 321V426H523V399')}
 ${label(198, 98, s.power ? '+5 V' : t('Power off', 'සැපයුම අක්‍රියයි'), 19)}
 ${label(170, 454, '0 V')}
 ${path(`M178 272L111 ${s.high ? 212 : 321}`, orange, 6)}${dot(111, 212)}${dot(111, 321)}${dot(178, 272)}
 ${label(66, 218, '5 V', 19)}${label(66, 330, '0 V', 19)}
 ${path('M178 272H228 M228 255H339V289H228Z M339 272H354')}
 ${label(283, 240, '4.7 kΩ')}${label(325, 319, 'RB', 18, orange)}
 ${link(2, 'M354 272H450')}${label(406, 254, 'B')}
 ${path('M450 223V347', ink, 9)}
 ${path('M450 260L523 224 M450 304L523 358')}
 <polygon points="523,358 492,348 506,330" fill="${ink}"/>
 ${label(488, 214, 'C')}${label(486, 367, 'E')}
 ${link(0, 'M523 358V399')}${label(441, 452, '0 V')}
 ${path('M339 89H419V123H339Z M419 106H523V137')}
 ${label(379, 158, s.resistance + ' Ω')}
 ${v.on ? '<circle cx="523" cy="155" r="35" fill="#ffc5a1"/>' : ''}
 <polygon points="503,137 543,137 523,171" fill="${v.on ? '#eb351b' : ink}"/>
 ${path('M501 171H545 M523 171V181')}
 ${path('M552 140l22 -17m-12 0h12v11 M566 161l22 -17m-12 0h12v11', v.on ? orange : ink, 3)}
 ${label(482, 141, 'A', 17)}${label(563, 192, 'K', 17)}
 ${link(1, 'M523 181V224')}
 ${label(667, 187, v.on ? t('LED on', 'LED දැල්වේ') : t('LED off', 'LED නිවී ඇත'), 20, v.on ? orange : ink)}
 ${label(664, 368, 'V' + s.mode, 21, teal)}${label(664, 412, voltage(v[s.mode]), 31)}
 ${
   v.on
     ? `<g fill="none" stroke-linecap="round" stroke-width="4" stroke-dasharray="3 17">
 <path class="npFlow" stroke="#29caa7" d="M111 106H339 M419 106H523V137 M523 224L450 260V304L523 358 M523 399V426H111"/>
 <path class="npFlow" stroke="#ffbb52" d="M111 106V212L178 272H228 M339 272H354"/>
 </g>`
     : ''
 }
 ${label(257, 383, s.mode === 'BE' ? 'VCE   ' + voltage(v.CE) : 'VBE   ' + voltage(v.BE), 21, teal)}
 `,
  );
}
export function report(s, t) {
  const row = (y, values, color) =>
    values.map((str, i) => label([98, 250, 406, 554, 699][i], y, str, 22, color)).join('');
  return sheet(
    t('Switch test record', 'ස්විච පරීක්ෂණ වාර්තාව'),
    `
 ${row(122, [t('Input', 'ආදානය'), 'VBE', 'VCE', 'V R', 'LED'], teal)}
 <rect x="28" y="210" width="744" height="64" rx="10" fill="#dbf4eb"/>
 ${s.logs.map(({ BE, CE }, i) => row(187 + i * 64, [i ? '5 V' : '0 V', voltage(BE), voltage(CE), i ? voltage(s.logs[1].R) : '0.00 V', i ? t('On', 'දැල්වේ') : t('Off', 'නිවී ඇත')], ink)).join('')}
 ${label(400, 330, '5.0 V − 2.0 V − 0.2 V = 2.8 V', 26)}
 ${label(400, 381, '2.8 V ÷ 330 Ω ≈ ' + job.actions[2].target + ' mA', 30, teal)}
 ${label(400, 445, t('Simulated values · NPN saturated at high input', 'ආදර්ශ අගයන් · ඉහළ ආදානයේදී NPN සංතෘප්තයි'), 19)}
 `,
  );
}
