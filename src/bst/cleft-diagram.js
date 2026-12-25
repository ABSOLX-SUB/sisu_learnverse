import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { resultSheet } from './sheet-kit.js';
import { job, rings, shift, weeks, week, gap, past, done } from './cleft-state.js';

const bark = '#6b4a2c',
  wood = '#e8d9a8',
  green = '#4fbf5f';
// Left: the cut ends seen from above. Right: the scion seated in the cleft.
export function diagram(s, t) {
  const k = 22,
    cx = 250,
    cy = 250,
    seated = past(s, 'align'),
    sh = (seated ? shift : s.shift) * k,
    wedge = past(s, 'shape'),
    bound = past(s, 'bind');
  const ring = (x, d, w) =>
    `<circle cx="${x}" cy="${cy}" r="${(d / 2) * k + 14}" fill="${bark}"/><circle cx="${x}" cy="${cy}" r="${(d / 2) * k}" fill="${w}" stroke="${green}" stroke-width="7"/>`;
  return sheet(
    t('Cambium alignment in a cleft graft', 'කූඤ්ඤ බද්ධයක කැම්බියම් පෙළගැස්ම'),
    `${text(470, 52, t('Cut ends from above, and the join from the side', 'කැපුම් කෙළවර ඉහළින්, සන්ධිය පැත්තෙන්'), pale, 24)}
 ${ring(cx, rings.stock, wood)}<rect x="${cx - 3}" y="${cy - (rings.stock / 2) * k}" width="6" height="${rings.stock * k}" fill="#3a2a18"/>
 ${past(s, 'shape') ? `<g opacity=".94">${ring(cx + sh, rings.scion, '#f3e9c4')}</g>` : ''}
 ${past(s, 'shape') ? text(cx, 420, s.stage === 'align' ? t('gap at the right edge ', 'දකුණු දාරයේ හිඩැස ') + gap(s) + ' mm' : t('right edges meet', 'දකුණු දාර එකට යයි'), s.stage === 'align' && gap(s) ? gold : mint, 20) : text(cx, 420, t('stock ', 'ග්‍රාහකය ') + rings.stock + ' mm', pale, 20)}
 <path d="M640 414h130l-16 -40h-98z" fill="#b5613a"/><rect x="690" y="230" width="30" height="144" rx="6" fill="${bark}"/>
 <path d="M705 232v60" stroke="#3a2a18" stroke-width="5"/>
 <g transform="translate(${705 + (seated ? 6 : s.shift * 3)} ${wedge ? 0 : -46})"><rect x="-9" y="96" width="18" height="${wedge ? 134 : 150}" rx="4" fill="#7d5936"/>${wedge ? '<path d="M-9 230h18l-9 56z" fill="#f3e9c4" stroke="#7d5936" stroke-width="2"/>' : ''}
 ${[0, 1, 2].map((i) => `<ellipse cx="${i % 2 ? 24 : -24}" cy="${120 + i * 26}" rx="${8 + 14 * s.g}" ry="${4 + 5 * s.g}" fill="#3f8f4a"/>`).join('')}</g>
 ${bound ? '<rect x="684" y="222" width="42" height="74" rx="6" fill="#efe3c0" opacity=".92"/>' : ''}
 ${text(705, 446, past(s, 'bind') ? t('Week ', 'සතිය ') + week(s) + ' / ' + weeks : t('scion above, stock below', 'ඉහළින් අනුජය, පහළින් ග්‍රාහකය'), past(s, 'bind') ? mint : pale, 18)}`,
  );
}

export const report = (s, t) =>
  resultSheet(job, t, t('Cleft grafting', 'කූඤ්ඤ බද්ධය'), [
    [t('Supplies the new shoot', 'නව රිකිල්ල සපයන්නේ'), t('Scion', 'අනුජය'), past(s, 'which')],
    [t('Scion end', 'අනුජයේ කෙළවර'), t('Wedge', 'කූඤ්ඤයක්'), past(s, 'shape')],
    [t('Cambium rings', 'කැම්බියම් වළලු'), rings.stock + ' mm · ' + rings.scion + ' mm', past(s, 'shape')],
    [t('Shift to align one side', 'එක් පැත්තක් පෙළගැස්වීමට විස්ථාපනය'), shift + ' mm', past(s, 'align')],
    [t('Binding', 'බැඳීම'), t('Holds the surfaces still', 'ස්පර්ශ පෘෂ්ඨ නිසලව තබයි'), past(s, 'bind')],
    [t('Growth shown', 'පෙන්වූ වර්ධනය'), weeks + t(' weeks', ' සති'), done(s)],
  ]);
