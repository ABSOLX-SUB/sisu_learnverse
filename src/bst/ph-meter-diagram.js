import { text, sheet, beaker, mint, gold, pale } from './ph-ec-diagram.js';
import {
  job,
  display,
  done,
  calibrated,
  inBeaker,
  classify,
  buffers,
  soilMass,
  waterVolume,
} from './ph-meter-state.js';

export const fixed = (v) => v.toFixed(2);
// Buffer colours follow common lab practice. Red for pH 4 and yellow for pH 7.
export const tints = { b4: '#e2707a', b7: '#e8cf5a', water: '#9fd9ee', mix: '#a98659' };
const xs = { b4: 118, b7: 284, soil: 450, rinse: 616 };
export const className = (key, t) =>
  ({
    acid: t('Acidic', 'ආම්ලික'),
    neutral: t('Neutral', 'උදාසීන'),
    alkaline: t('Alkaline', 'ක්ෂාරීය'),
  })[key];

export function diagram(s, t) {
  const r = display(s),
    x = xs[s.at],
    color = r.stable ? mint : gold,
    cal = calibrated(s),
    held = inBeaker(s);
  const tick = (ok) => (ok ? '✓ ' + t('calibrated', 'ක්‍රමාංකිතයි') : t('buffer', 'ස්වාරක්ෂකය'));
  const key = (kx, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${kx}" y="296" width="52" height="46" rx="9" fill="#12746c"/>${text(kx + 26, 327, label, '#fff', 20)}</g>`;
  return sheet(
    t('Calibrate the meter and measure soil pH', 'මීටරය ක්‍රමාංකනය කර පසෙහි pH මැනීම'),
    `${text(367, 52, t('Calibrate, prepare, stir, measure', 'ක්‍රමාංකනය, සැකසීම, කැලතීම, මැනීම'), pale, 25)}
 ${beaker(xs.b4, 'pH 4.0', tints.b4, 'b4', s.at === 'b4', t('Buffer pH 4.0', 'ස්වාරක්ෂකය pH 4.0'), tick(cal.b4), false)}
 ${beaker(xs.b7, 'pH 7.0', tints.b7, 'b7', s.at === 'b7', t('Buffer pH 7.0', 'ස්වාරක්ෂකය pH 7.0'), tick(cal.b7), false)}
 ${beaker(xs.soil, t('Soil', 'පස'), held.water ? (s.stirred ? tints.mix : tints.water) : 'transparent', 'soil', s.at === 'soil', t('Soil sample', 'පස් නියැදිය'), (held.soil ? soilMass : s.mass) + ' g  ·  ' + (held.water ? waterVolume : s.water) + ' mL', held.soil)}
 ${beaker(xs.rinse, t('Rinse', 'සේදුම'), tints.water, 'rinse', s.at === 'rinse', t('Distilled water', 'ආස්‍රැත ජලය'), t('distilled', 'ආස්‍රැත ජලය'), false)}
 <path d="M${x} 96C${x} 40 800 30 826 118" fill="none" stroke="#3d5a63" stroke-width="6"/>
 <rect x="${x - 13}" y="92" width="26" height="150" rx="9" fill="#e9eef0" stroke="#22363d" stroke-width="3"/>
 <rect x="${x - 13}" y="92" width="26" height="34" rx="9" fill="#12746c"/>
 <circle cx="${x}" cy="252" r="12" fill="#cfe9f2" stroke="#22363d" stroke-width="3"/>
 <rect x="722" y="118" width="196" height="238" rx="18" fill="#17333b" stroke="#5f7d86" stroke-width="4"/>
 <rect x="738" y="134" width="164" height="112" rx="10" fill="#06171b"/>
 ${text(766, 164, 'pH', pale, 19)}${text(832, 212, fixed(r.ph), color, 50, 'font-family="ui-monospace,monospace"')}
 <circle cx="752" cy="270" r="9" fill="${color}">${r.stable ? '' : '<animate attributeName="opacity" values="1;.25;1" dur="0.7s" repeatCount="indefinite"/>'}</circle>
 ${text(838, 277, r.stable ? t('STABLE', 'ස්ථාවරයි') : t('SETTLING', 'ස්ථාවර වෙමින්'), color, 18)}
 ${key(736, 'down', '▼', t('Lower the reading', 'පාඨාංකය අඩු කරන්න'))}${key(794, 'up', '▲', t('Raise the reading', 'පාඨාංකය වැඩි කරන්න'))}${key(852, 'cal', 'CAL', t('Confirm calibration', 'ක්‍රමාංකනය තහවුරු කරන්න'))}
 ${text(470, 448, t('Soil to water 1 : 5   ·   25 °C   ·   illustrative simulation', 'පස හා ජලය 1 : 5   ·   25 °C   ·   අතථ්‍ය ආකෘතිය'), pale, 18)}`,
  );
}

// Results sheet. The class appears only after the student has answered.
export function report(s, t) {
  const final = done(s),
    cal = calibrated(s),
    held = inBeaker(s);
  const title = 'BST ' + job.code + '   /   ' + t('Soil pH with a meter', 'මීටරයෙන් පසෙහි pH මැනීම');
  const cols = [190, 470, 640, 810];
  const row = (y, values, color = pale, size = 22) =>
    values.map((v, i) => text(cols[i], y, v, color, size)).join('');
  const before = { b4: 4.3, b7: 6.7 };
  const buffer = (y, b) =>
    row(y, [
      t('Buffer pH ', 'ස්වාරක්ෂකය pH ') + buffers[b].toFixed(1),
      before[b].toFixed(1),
      cal[b] ? buffers[b].toFixed(1) : '—',
      cal[b] ? '✓' : '',
    ]);
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      row(
        104,
        [
          t('Calibration', 'ක්‍රමාංකනය'),
          t('Before', 'පෙර'),
          t('After', 'පසු'),
          t('Set', 'සකසා ඇත'),
        ],
        mint,
        20,
      ) +
      buffer(148, 'b4') +
      buffer(192, 'b7') +
      row(
        250,
        [t('Sample', 'නියැදිය'), t('Soil', 'පස'), t('Water', 'ජලය'), t('Ratio', 'අනුපාතය')],
        mint,
        20,
      ) +
      row(294, [
        t('2 mm sieved soil', '2 mm පෙනේරයෙන් හැලූ පස්'),
        held.soil ? soilMass + ' g' : '—',
        held.water ? waterVolume + ' mL' : '—',
        held.water ? '1 : 5' : '—',
      ]) +
      (s.record === null
        ? text(
            470,
            372,
            t(
              'Finish each step to complete this sheet.',
              'මෙම පත්‍රය සම්පූර්ණ කිරීමට සෑම පියවරක්ම නිම කරන්න.',
            ),
            gold,
            20,
          )
        : `<rect x="34" y="330" width="872" height="64" rx="12" fill="#12423f" stroke="${mint}" stroke-width="2"/>` +
          text(
            470,
            372,
            t('Soil reading', 'පස් පාඨාංකය') +
              '   pH ' +
              s.record.toFixed(1) +
              '   ·   25 °C' +
              (final ? '   ·   ' + className(classify(s.record), t) : ''),
            final ? mint : pale,
            25,
          )) +
      text(
        470,
        442,
        t(
          'Illustrative simulation · Grade 12 · Guide p. ',
          'අතථ්‍ය ආකෘතිය · 12 ශ්‍රේණිය · අත්වැල පිටුව ',
        ) + job.page,
        pale,
        17,
      ),
  );
}
