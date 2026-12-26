import { probes } from './analogue.js';
import { display, reading, order } from './transistor-state.js';
export const part = (s) => ['BC547B', 'PNP', 'QX'][s.sample];
const ink = '#122e36',
  gold = '#ffca68',
  mint = '#79f0d1';
function label(x, y, text, size = 23, color = ink, anchor = 'middle') {
  return `<text x="${x}" y="${y}" font-size="${size}" fill="${color}" text-anchor="${anchor}">${text}</text>`;
}
function sheet(body) {
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 490" font-family="Arial,sans-serif" font-weight="bold">
 <rect width="800" height="490" rx="20" fill="#f3f6ee"/>${body}</svg>`;
}
function outline(s, t, marked) {
  return `<rect x="24" y="24" height="442" width="354" rx="15" fill="${ink}"/>
 ${label(201, 71, t('Flat face · leads down', 'පැතලි පැත්ත · අග්‍ර පහළට'), 21, mint)}
 ${[1, 2, 3]
   .map((p, i) => {
     const x = 101 + i * 100;
     return `<path d="M${x} 205v135" stroke="#aababc" stroke-width="14"/>
 <circle cx="${x}" cy="340" r="28" fill="${s.tips[1] === p ? '#ce412c' : s.tips[0] === p ? '#16191b' : '#36555c'}" stroke="#fff" stroke-width="3"/>
 ${label(x, 349, p, 26, 'white')}
 <rect x="${x - 23}" y="252" width="46" height="46" rx="10" fill="${ink}"/>
 ${label(x, 286, marked ? 'CBE'[i] : s.tips[1] === p ? '+' : s.tips[0] === p ? '−' : '', 32, gold)}`;
   })
   .join('')}
 <rect x="66" y="103" width="270" height="137" rx="13" fill="#272b2f" stroke="#536568" stroke-width="3"/>
 ${label(201, 170, part(s), 38, 'white')}${label(201, 209, 'TO-92', 21, '#b7c3c7')}`;
}
export function diagram(s, t) {
  const marked = ['collector', 'verify', 'compare', 'fault', 'won', 'free'].includes(s.stage);
  let body = outline(s, t, marked);
  if (s.stage === 'collector') {
    return sheet(
      body +
        label(586, 94, 'onsemi  ·  BC547B', 29) +
        label(586, 136, 'TO-92   /   CASE 29   ·   17', 19) +
        ['C', 'B', 'E']
          .map((p, i) =>
            label(
              445,
              216 + 77 * i,
              p +
                '   ' +
                [t('Collector', 'සංග්‍රාහකය'), t('Base', 'පාදම'), t('Emitter', 'විමෝචකය')][i],
              26,
              ink,
              'start',
            ),
          )
          .join(''),
    );
  }
  const v = s.moving ? null : reading(s);
  body += `<rect x="420" y="46" width="335" height="200" rx="16" fill="#ffbb39"/><rect x="438" y="66" width="300" height="150" rx="8" fill="#bfceb5" stroke="${ink}" stroke-width="9"/>
 ${label(587, 111, t('Diode test', 'ඩයෝඩ පරීක්ෂාව'))}${label(587, 182, display(v), 52)}
 ${label(587, 282, order(s) ? `+ ${s.tips[1]}     /     − ${s.tips[0]}` : '', 21)}`;
  for (const i of [0, 1]) {
    const x = s.tips[i] ? s.tips[i] * 100 + 1 : 445 + i * 300,
      y = 377 + i * 62;
    body += `<path d="M${516 + 145 * i} 241 C${516 + 145 * i} ${y + 56},${x} ${y + 56},${x} ${s.tips[i] ? 368 : 380}" fill="none" stroke="${i ? '#dc4430' : '#10151d'}" stroke-width="10" stroke-linecap="round"/>`;
  }
  return sheet(body);
}
export function report(s, t) {
  return sheet(
    outline({ ...s, sample: 0, tips: [] }, t, true) +
      label(585, 65, 'ET  3.4.1   /   NPN', 30) +
      label(585, 107, t('Red   →   Black', 'රතු   →   කළු'), 22) +
      probes
        .map(
          (key, i) =>
            label(490, 157 + 41 * i, key[0] + '  →  ' + key[1]) +
            label(
              674,
              157 + 41 * i,
              display(s.log[key]),
              23,
              s.log[key] === Infinity ? '#68767a' : '#03685c',
            ),
        )
        .join('') +
      label(585, 420, 'QX   ·   C ↔ E    0.01 V', 22) +
      label(585, 451, t('Suspected short', 'ලුහුවීමක් සැක කෙරේ'), 20, '#a74127'),
  );
}
