import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { resultSheet } from './sheet-kit.js';
import { job, right, wide, weeks, week, past, done } from './bud-state.js';

const bark = '#6b4a2c',
  wood = '#e8d9a8',
  green = '#3f8f4a';
// Left: the stock with a height scale. Right: the opening and the patch, enlarged.
export function diagram(s, t) {
  const marked = past(s, 'height'),
    fitted = past(s, 'size'),
    tied = past(s, 'secure'),
    h = marked ? right.height : s.height,
    y = (cm) => 372 - cm * 11,
    tall = (fitted ? right.tall : s.tall) * 9,
    open = right.tall * 9,
    w = wide * 9;
  return sheet(
    t('Bud patch fitted to a rooted stock', 'මුල් සහිත ග්‍රාහකයකට අංකුර පටිය සවි කිරීම'),
    `${text(470, 52, t('Patch budding on the stock', 'ග්‍රාහකය මත පටි බද්ධය'), pale, 25)}
 <path d="M150 414h120l-16 -42h-88z" fill="#b5613a"/><rect x="198" y="80" width="24" height="292" rx="8" fill="${bark}"/>
 ${[5, 10, 15, 20, 25].map((c) => `<path d="M236 ${y(c)}h18" stroke="${pale}" stroke-width="2"/>${text(276, y(c) + 6, c, pale, 16)}`).join('')}
 <rect x="232" y="${y(20)}" width="6" height="${y(15) - y(20)}" fill="${gold}" opacity=".8"/>
 ${s.stage !== 'intro' && s.stage !== 'patch' ? `<path d="M176 ${y(h)}h70" stroke="${mint}" stroke-width="4"/>${text(128, y(h) + 6, h + ' cm', mint, 20)}` : ''}
 ${s.g > 0.1 ? `<path d="M222 ${y(right.height) - 6}q${40 * s.g} -${10 * s.g} ${56 * s.g} -${50 * s.g}" fill="none" stroke="${green}" stroke-width="5"/>` : ''}
 ${text(210, 446, t('cm above soil', 'පසට ඉහළින් cm'), pale, 16)}
 <rect x="520" y="90" width="150" height="300" rx="10" fill="${bark}"/>
 <rect x="${595 - w / 2}" y="${240 - open / 2}" width="${w}" height="${open}" fill="${wood}" stroke="#22363d" stroke-width="3"/>
 ${past(s, 'height') ? `<g><rect x="${(fitted ? 595 : 760) - w / 2}" y="${240 - tall / 2}" width="${w}" height="${tall}" fill="#7d5936" stroke="${gold}" stroke-width="3"/><circle cx="${fitted ? 595 : 760}" cy="240" r="13" fill="${green}"/></g>` : ''}
 ${tied ? `<rect x="514" y="${240 - open / 2 - 4}" width="162" height="26" fill="#efe3c0" opacity=".9"/><rect x="514" y="${240 + open / 2 - 22}" width="162" height="26" fill="#efe3c0" opacity=".9"/>` : ''}
 ${text(595, 420, t('opening ', 'විවරය ') + wide + ' mm', pale, 18)}${past(s, 'height') && !fitted ? text(760, 240 + tall / 2 + 30, wide + ' × ' + s.tall + ' mm', gold, 20) : ''}
 ${past(s, 'secure') ? text(760, 120, t('Week ', 'සතිය ') + week(s) + ' / ' + weeks, mint, 22) : ''}`,
  );
}

export const report = (s, t) =>
  resultSheet(job, t, t('Bud grafting', 'අංකුර බද්ධය'), [
    [t('Item with one bud on bark', 'පොත්තක් මත එක් අංකුරයක් ඇති කොටස'), t('B · bud patch', 'B · අංකුර පටිය'), past(s, 'patch')],
    [t('Height on the stock', 'ග්‍රාහකයේ උස'), right.height + ' cm', past(s, 'height')],
    [t('Patch size', 'පටියේ ප්‍රමාණය'), wide + ' × ' + right.tall + ' mm', past(s, 'size')],
    [t('Left exposed by the ties', 'බැඳීමේදී නිරාවරණව තැබුවේ'), t('The bud', 'අංකුරය'), past(s, 'secure')],
    [t('Growth shown', 'පෙන්වූ වර්ධනය'), weeks + t(' weeks', ' සති'), done(s)],
  ]);
