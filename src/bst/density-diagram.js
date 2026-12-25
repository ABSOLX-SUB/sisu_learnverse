import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, reading, done, sums, answer, soilMass } from './density-state.js';

export const fixed = (v) => v.toFixed(2);
export const rowNames = (t) => [
  t('Empty bottle', 'හිස් බෝතලය'),
  t('Bottle + dry soil', 'බෝතලය + වියළි පස්'),
  t('Bottle + soil + water', 'බෝතලය + පස් + ජලය'),
  t('Bottle + water only', 'බෝතලය + ජලය පමණි'),
];
export const toolNames = (t) => ({
  soil: t('Dry soil', 'වියළි පස්'),
  water: t('Water', 'ජලය'),
  degas: t('Vacuum', 'රික්තකය'),
  wipe: t('Wipe dry', 'පිස දමන්න'),
  empty: t('Empty', 'හිස් කරන්න'),
});
const icons = { soil: '▒', water: '💧', degas: '◍', wipe: '▱', empty: '↺' };

// Density bottle drawn at (x, y) where y is the base line.
function bottle(x, y, s) {
  const level = s.water ? (s.topped && !s.air ? 150 : 128) : 0;
  const body = `M${x - 46} ${y}h92v-92q0-26-30-40v-46h-32v46q-30 14-30 40z`;
  return `<clipPath id="dbClip"><path d="${body}"/></clipPath>
 <g clip-path="url(#dbClip)">
 ${level ? `<rect x="${x - 50}" y="${y - level}" width="100" height="${level}" fill="#9fd9ee" opacity=".8"/>` : ''}
 ${s.soil ? `<rect x="${x - 50}" y="${y - 34}" width="100" height="34" fill="#6b4a2c"/>` : ''}
 ${s.air ? [-22, 4, 26].map((dx, i) => `<circle cx="${x + dx}" cy="${y - 46 - i * 9}" r="6" fill="#fff" opacity=".85"/>`).join('') : ''}
 </g>
 <path d="${body}" fill="none" stroke="${pale}" stroke-width="5" stroke-linejoin="round"/>
 <rect x="${x - 13}" y="${y - 196}" width="26" height="30" rx="5" fill="#e9eef0" stroke="#22363d" stroke-width="3"/>
 ${s.wet ? [-58, 56, -54].map((dx, i) => `<path d="M${x + dx} ${y - 96 + i * 34}q7 11 0 16q-7-5 0-16z" fill="#9fd9ee"/>`).join('') : ''}`;
}

export function diagram(s, t) {
  const names = toolNames(t),
    bx = s.on ? 190 : 420;
  const tool = (key, i) => {
    const x = 590 + (i % 2) * 168,
      y = 96 + Math.floor(i / 2) * 112;
    return `<g data-vn="${key}" tabindex="0" role="button" aria-label="${names[key]}"><rect x="${x}" y="${y}" width="152" height="96" rx="14" fill="#17333b" stroke="#3d5a63" stroke-width="2"/>${text(x + 76, y + 46, icons[key], gold, 30)}${text(x + 76, y + 80, names[key], pale, 17)}</g>`;
  };
  return sheet(
    t('Weigh the density bottle', 'ඝනත්ව බෝතලය කිරීම'),
    `${text(300, 46, t('Density bottle method', 'ඝනත්ව බෝතල ක්‍රමය'), pale, 25)}
 <rect x="70" y="330" width="240" height="96" rx="16" fill="#e9ece6"/><rect x="100" y="372" width="180" height="42" rx="8" fill="#06171b"/>
 ${text(190, 403, fixed(reading(s)) + ' g', mint, 28, 'font-family="ui-monospace,monospace"')}
 <rect x="96" y="312" width="188" height="16" rx="8" fill="#9aa9ad"/>
 <rect x="350" y="312" width="140" height="14" rx="7" fill="#7a5a3a"/>${text(420, 352, t('rest mat', 'තැබුම් පුවරුව'), pale, 15)}
 <g data-vn="bottle" tabindex="0" role="button" aria-label="${s.on ? t('Take the bottle off the balance', 'බෝතලය තරාදියෙන් ඉවතට ගන්න') : t('Place the bottle on the balance', 'බෝතලය තරාදිය මත තබන්න')}">
 <rect x="${bx - 74}" y="96" width="148" height="220" rx="14" fill="#14404a" opacity=".55"/>${bottle(bx, 310, s)}</g>
 ${Object.keys(names).map(tool).join('')}
 ${text(470, 456, t('Water density 1 g/cm³   ·   illustrative simulation', 'ජල ඝනත්වය 1 g/cm³   ·   අතථ්‍ය ආකෘතිය'), pale, 16)}`,
  );
}

// Results sheet. Each calculated line appears only after the student has worked it out.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Soil particle density', 'පසෙහි සත්‍ය ඝනත්වය');
  const names = rowNames(t);
  const rows = names
    .map((n, i) => {
      const y = 126 + i * 46;
      return (
        text(90, y, 'W' + (i + 1), gold, 23) +
        text(160, y, n, pale, 21, 'text-anchor="start"') +
        text(820, y, s.log[i] === null ? '—' : fixed(s.log[i]) + ' g', pale, 23)
      );
    })
    .join('');
  const solved = (stage) => done(s) || sums.indexOf(s.stage) > sums.indexOf(stage) || s.stage === 'air';
  const calc = [
    ['mass', t('Dry soil mass', 'වියළි පස් ස්කන්ධය'), 'W2 − W1', 'g'],
    ['volume', t('Volume of soil solids', 'පස් අංශුවල පරිමාව'), 'W4 + ' + soilMass + ' − W3', 'cm³'],
    ['density', t('Particle density', 'සත්‍ය ඝනත්වය'), t('mass ÷ volume', 'ස්කන්ධය ÷ පරිමාව'), 'g/cm³'],
  ]
    .map(([stage, name, rule, unit], i) => {
      const y = 334 + i * 40,
        ok = sums.includes(s.stage) || s.stage === 'air' || done(s) ? solved(stage) : false;
      return (
        text(160, y, name, ok ? mint : pale, 20, 'text-anchor="start"') +
        text(560, y, ok ? rule : '', pale, 18) +
        text(820, y, ok ? answer(s, stage) + ' ' + unit : '—', ok ? mint : pale, 22)
      );
    })
    .join('');
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      text(820, 86, t('Balance', 'තරාදිය'), mint, 18) +
      rows +
      '<rect x="54" y="292" width="832" height="2" fill="#3d5a63"/>' +
      calc +
      text(
        470,
        456,
        t('Illustrative simulation', 'අතථ්‍ය ආකෘතිය') +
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
