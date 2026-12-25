import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { resultSheet } from './sheet-kit.js';
import { job, weeks, week, past, done } from './tc-state.js';

const green = '#3f8f4a',
  agar = '#d8b45a';
const jar = (x, body) =>
  `<path d="M${x - 52} 190V320Q${x - 52} 338 ${x - 34} 338H${x + 34}Q${x + 52} 338 ${x + 52} 320V190" fill="none" stroke="#e9f4f6" stroke-width="5"/><rect x="${x - 47}" y="296" width="94" height="37" rx="6" fill="${agar}"/>${body}`;
// Three display models and the student's own culture jar.
export function diagram(s, t) {
  const cut = past(s, 'excise'),
    g = s.g,
    label = (x, k, sub) => text(x, 384, k, pale, 26) + text(x, 412, sub, gold, 16);
  const shoot = (x, k) =>
    `<path d="M${x} 296V${296 - 50 * k}" stroke="${green}" stroke-width="5"/>` +
    [-1, 1].map((d, i) => `<ellipse cx="${x + d * 15 * k}" cy="${296 - (26 + i * 18) * k}" rx="${16 * k}" ry="${7 * k}" fill="${green}"/>`).join('') +
    [-14, 0, 14].map((d) => `<path d="M${x} 298q${d} ${14 * k} ${d * 0.7} ${30 * k}" fill="none" stroke="#f5f1e4" stroke-width="3"/>`).join('');
  return sheet(
    t('Parent plant, explant and plantlet', 'මව් ශාකය, පටක කොටස හා පැළය'),
    `${text(470, 52, t('From parent plant to plantlet', 'මව් ශාකයෙන් පැළය දක්වා'), pale, 25)}
 <path d="M112 338h76l-12 -56h-52z" fill="#b5613a"/><path d="M150 282V150" stroke="${green}" stroke-width="7"/>
 ${[0, 1, 2, 3, 4, 5].map((i) => `<ellipse cx="${150 + (i % 2 ? 34 : -34)}" cy="${252 - i * 20}" rx="34" ry="12" fill="${green}" transform="rotate(${i % 2 ? -22 : 22} ${150 + (i % 2 ? 34 : -34)} ${252 - i * 20})"/>`).join('')}
 ${label(150, 'A', '')}
 <ellipse cx="360" cy="326" rx="70" ry="14" fill="none" stroke="#e9f4f6" stroke-width="5"/><rect x="340" y="308" width="40" height="14" rx="3" fill="${green}"/>${label(360, 'B', '')}
 ${jar(560, shoot(560, 1))}${label(560, 'C', '')}
 ${jar(770, cut ? (g < 0.12 ? `<rect x="752" y="288" width="36" height="12" rx="3" fill="${green}"/>` : shoot(770, 0.25 + 0.75 * g)) : '')}
 ${label(770, t('Yours', 'ඔබේ'), cut ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks : t('empty', 'හිස්'))}
 ${text(470, 448, t('Display models   ·   real cultures need sterile conditions', 'ප්‍රදර්ශන ආකෘති   ·   සැබෑ රෝපණයට ජීවාණුහරිත තත්ත්ව අවශ්‍යයි'), pale, 18)}`,
  );
}

export const report = (s, t) =>
  resultSheet(job, t, t('Tissue culture parts', 'පටක රෝපණයේ කොටස්'), [
    [t('Parent plant', 'මව් ශාකය'), t('A · large leafy plant', 'A · විශාල පත්‍ර සහිත ශාකය'), past(s, 'parent')],
    [t('Explant', 'පටක කොටස'), t('B · small fragment', 'B · කුඩා කොටස'), past(s, 'explant')],
    [t('Plantlet', 'පැළය'), t('C · leaves and roots', 'C · පත්‍ර හා මුල් සහිත'), past(s, 'plantlet')],
    [t('Absorbs water from the medium', 'මාධ්‍යයෙන් ජලය උරා ගන්නේ'), t('Roots', 'මුල්'), past(s, 'anatomy')],
    [t('Explant taken from', 'පටක කොටස ගත්තේ'), t('The parent plant', 'මව් ශාකයෙන්'), past(s, 'excise')],
    [t('Culture time shown', 'පෙන්වූ රෝපණ කාලය'), weeks + t(' weeks', ' සති'), done(s)],
  ]);
