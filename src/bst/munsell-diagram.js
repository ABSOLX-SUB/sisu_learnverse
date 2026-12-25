import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, names, code, hex, parse, shown, done, complete } from './munsell-state.js';

export const stateName = (moist, t) => (moist ? t('Moist', 'තෙත්') : t('Dry', 'වියළි'));
// Chip centres on the flat chart. Four chips on the 10YR page and two on the 2.5YR page.
const chipX = [112, 232, 352, 472, 628, 748];
const order = [0, 1, 4, 5, 2, 3];
const sampleX = [150, 420, 690];

export function diagram(s, t) {
  const chip = (i, k) =>
    `<g data-vn="c${i}" tabindex="0" role="button" aria-label="${code(i)}">
 <rect x="${chipX[k] - 50}" y="96" width="100" height="74" rx="8" fill="${hex(i)}" stroke="${s.chip === i ? mint : '#0b242c'}" stroke-width="${s.chip === i ? 5 : 2}"/>
 ${text(chipX[k], 196, code(i), s.chip === i ? mint : pale, 17)}</g>`;
  const sample = (i) => {
    const x = sampleX[i],
      on = s.sample === i;
    return `<g data-vn="s${i}" tabindex="0" role="button" aria-label="${t('Sample', 'නියැදිය')} ${names[i]}">
 <rect x="${x - 118}" y="252" width="236" height="204" rx="14" fill="${on ? '#14404a' : 'transparent'}"/>
 <ellipse cx="${x - 30}" cy="350" rx="74" ry="52" fill="#eef1ec" stroke="#9fb2b5" stroke-width="4"/>
 <ellipse cx="${x - 30}" cy="346" rx="56" ry="38" fill="${hex(shown(s, i))}"/>
 ${s.wet[i] ? `<path d="M${x + 22} 296q9 14 0 20q-9-6 0-20z" fill="#9fd9ee"/>` : ''}
 ${text(x - 30, 436, names[i] + ' · ' + stateName(s.wet[i], t), on ? mint : pale, 22)}</g>`;
  };
  const held =
    s.chip === null
      ? ''
      : `<rect x="${sampleX[s.sample] + 50}" y="310" width="62" height="72" rx="6" fill="${hex(s.chip)}" stroke="${mint}" stroke-width="3"/>${text(sampleX[s.sample] + 81, 404, code(s.chip), mint, 14)}`;
  return sheet(
    t('Match soil colours on the Munsell chart', 'මන්සල් සටහනෙන් පාංශු වර්ණ ගැළපීම'),
    `${text(292, 44, '10YR', gold, 24)}${text(688, 44, '2.5YR', gold, 24)}
 ${text(292, 70, t('hue page', 'පැහැ පිටුව'), pale, 15)}${text(688, 70, t('hue page', 'පැහැ පිටුව'), pale, 15)}
 <rect x="42" y="82" width="500" height="130" rx="12" fill="#17333b"/><rect x="558" y="82" width="260" height="130" rx="12" fill="#17333b"/>
 ${order.map(chip).join('')}
 <g data-vn="wet" tabindex="0" role="button" aria-label="${t('Moisten the sample', 'නියැදිය තෙමන්න')}"><rect x="836" y="82" width="78" height="130" rx="12" fill="#12746c"/><path d="M875 108q26 38 0 58q-26-20 0-58z" fill="#bfe9f7"/>${text(875, 198, 'H₂O', '#fff', 17)}</g>
 ${text(470, 240, t('Hue page first, then value (lightness), then chroma', 'පළමුව පැහැ පිටුව, පසුව දීප්තිය, අවසන තීව්‍රතාව'), pale, 17)}
 ${names.map((n, i) => sample(i)).join('')}${held}`,
  );
}

// Results sheet. The conclusion appears only after the student has answered.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Soil colour by Munsell chart', 'මන්සල් සටහනෙන් පාංශු වර්ණය');
  const cols = [110, 330, 590, 810];
  const head = [t('Sample', 'නියැදිය'), stateName(false, t), stateName(true, t), t('Value', 'දීප්තිය')];
  const entry = (x, y, chip) =>
    chip === null
      ? text(x, y, '—', pale, 23)
      : `<rect x="${x - 110}" y="${y - 27}" width="46" height="36" rx="6" fill="${hex(chip)}" stroke="#0b242c" stroke-width="2"/>${text(x + 22, y, code(chip), pale, 23)}`;
  const rows = names
    .map((n, i) => {
      const y = 186 + i * 64,
        [dry, moist] = s.log[i];
      const change =
        dry === null || moist === null ? '' : parse(code(dry)).value + ' → ' + parse(code(moist)).value;
      return text(cols[0], y, n, pale, 26) + entry(cols[1], y, dry) + entry(cols[2], y, moist) + text(cols[3], y, change, gold, 23);
    })
    .join('');
  const foot = done(s)
    ? t(
        'Moist soil is darker. The value falls and the hue page stays the same.',
        'තෙත් පස අඳුරුය. දීප්ති අගය අඩු වන අතර පැහැ පිටුව වෙනස් නොවේ.',
      )
    : complete(s)
      ? t('Compare the dry and moist codes of each sample.', 'එක් එක් නියැදියේ වියළි හා තෙත් කේත සසඳන්න.')
      : t('Record a dry and a moist colour for every sample.', 'සෑම නියැදියකම වියළි හා තෙත් වර්ණ සටහන් කරන්න.');
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      head.map((h, i) => text(cols[i], 124, h, mint, 21)).join('') +
      rows +
      `<rect x="54" y="362" width="832" height="54" rx="12" fill="${done(s) ? '#12423f' : '#17333b'}" stroke="${done(s) ? mint : '#3d5a63'}" stroke-width="2"/>` +
      text(470, 396, foot, done(s) ? mint : pale, 20) +
      text(
        470,
        448,
        t('Illustrative screen colours', 'තිරයේ වර්ණ ආදර්ශ පමණි') +
          ' · ' +
          t('Grade ', '') +
          job.grade +
          t('', ' ශ්‍රේණිය') +
          ' · ' +
          t('Guide p. ', 'අත්වැල පිටුව ') +
          job.page,
        pale,
        15,
      ),
  );
}
