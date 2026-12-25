import { text, sheet, beaker, mint, gold, pale } from './ph-ec-diagram.js';
import { job, names, modes, units, display, zeroed, done, questions, ppt } from './wq-state.js';

// Meter digits. A stable pH keeps one decimal. Stable salinity and temperature are whole numbers.
export const show = (mode, v, stable) => v.toFixed(stable && mode !== 'ph' ? 0 : 1);
export const modeName = (mode, t) =>
  ({ ph: 'pH', salt: t('Salinity', 'ලවණතාව'), temp: t('Temperature', 'උෂ්ණත්වය') })[mode];
const water = '#9fd9ee';
const xs = { A: 118, B: 284, C: 450, rinse: 616 };
// A recorded cell with its unit, or a dash while it is still empty.
export const logged = (s, n, mode) =>
  mode in s.log[n] ? show(mode, s.log[n][mode], true) + (units[mode] ? ' ' + units[mode] : '') : '—';

export function diagram(s, t) {
  const r = display(s),
    x = xs[s.at],
    color = r.stable ? mint : gold;
  const key = (kx, w, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${kx}" y="296" width="${w}" height="46" rx="9" fill="#12746c"/>${text(kx + w / 2, 327, label, '#fff', 18)}</g>`;
  const filled = (n) => Object.keys(s.log[n]).length + ' / ' + modes.length;
  return sheet(
    t('One meter, three water samples and a rinse beaker', 'එක් මීටරයක්, ජල නියැදි තුනක් හා සේදුම් බීකරයක්'),
    `${text(367, 52, t('Zero, dip, wait, record, rinse', 'ශුන්‍ය කිරීම, ගිල්වීම, රැඳීම, සටහන, සේදීම'), pale, 25)}
 ${names.map((n) => beaker(xs[n], n, water, n, s.at === n, t('Sample ', 'නියැදිය ') + n, filled(n), false)).join('')}
 ${beaker(xs.rinse, t('Rinse', 'සේදුම'), water, 'rinse', s.at === 'rinse', t('Distilled water', 'ආස්‍රැත ජලය'), t('distilled', 'ආස්‍රැත ජලය'), false)}
 <path d="M${x} 96C${x} 40 800 30 826 118" fill="none" stroke="#3d5a63" stroke-width="6"/>
 <rect x="${x - 13}" y="92" width="26" height="150" rx="9" fill="#e9eef0" stroke="#22363d" stroke-width="3"/>
 <rect x="${x - 13}" y="92" width="26" height="34" rx="9" fill="#12746c"/>
 <circle cx="${x}" cy="252" r="12" fill="#cfe9f2" stroke="#22363d" stroke-width="3"/>
 <rect x="722" y="118" width="196" height="238" rx="18" fill="#17333b" stroke="#5f7d86" stroke-width="4"/>
 <rect x="738" y="134" width="164" height="112" rx="10" fill="#06171b"/>
 ${text(820, 162, modeName(s.mode, t) + (units[s.mode] ? ' · ' + units[s.mode] : ''), pale, 17)}${text(820, 216, show(s.mode, r.value, r.stable), color, 50, 'font-family="ui-monospace,monospace"')}
 <circle cx="752" cy="270" r="9" fill="${color}">${r.stable ? '' : '<animate attributeName="opacity" values="1;.25;1" dur="0.7s" repeatCount="indefinite"/>'}</circle>
 ${text(838, 277, r.stable ? t('STABLE', 'ස්ථාවරයි') : t('SETTLING', 'ස්ථාවර වෙමින්'), color, 18)}
 ${key(732, 62, 'mode', 'MODE', t('Change what the meter measures', 'මීටරය මනින ගුණය මාරු කරන්න'))}${key(800, 34, 'down', '▼', t('Lower the reading', 'පාඨාංකය අඩු කරන්න'))}${key(840, 34, 'up', '▲', t('Raise the reading', 'පාඨාංකය වැඩි කරන්න'))}${key(880, 34, 'cal', '0', t('Confirm the zero', 'ශුන්‍යය තහවුරු කරන්න'))}
 ${text(470, 448, t('Readings settle faster than a real probe · illustrative simulation', 'පාඨාංක සැබෑ සංවේදකයකට වඩා ඉක්මනින් ස්ථාවර වේ · අතථ්‍ය ආකෘතිය'), pale, 17)}`,
  );
}

// Results table. A cell is filled only after the student records it, and each
// conclusion appears only after its question is answered.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Comparing water samples', 'ජල නියැදි සැසඳීම');
  const cols = [150, 370, 590, 800];
  const row = (y, values, color = pale, size = 23) =>
    values.map((v, i) => text(cols[i], y, v, i ? color : gold, size)).join('');
  const past = (q) => done(s) || questions.indexOf(s.stage) > questions.indexOf(q);
  const line = (y, q, label, value) =>
    text(90, y, label, past(q) ? mint : pale, 19, 'text-anchor="start"') +
    text(800, y, past(q) ? value : '—', past(q) ? mint : pale, 21);
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      values(104, [t('Sample', 'නියැදිය'), 'pH', t('Salinity', 'ලවණතාව'), t('Temperature', 'උෂ්ණත්වය')]) +
      names.map((n, i) => row(150 + i * 46, [n, ...modes.map((m) => logged(s, n, m))])).join('') +
      '<rect x="54" y="262" width="832" height="2" fill="#3d5a63"/>' +
      text(90, 298, t('Salinity zero on distilled water', 'ආස්‍රැත ජලයෙන් ලවණතා ශුන්‍යය'), zeroed(s) ? mint : pale, 19, 'text-anchor="start"') +
      text(800, 298, zeroed(s) ? '0 ppm ✓' : '—', zeroed(s) ? mint : pale, 21) +
      line(332, 'acid', t('Most acidic sample', 'වැඩිම ආම්ලික නියැදිය'), 'B · pH ' + logged(s, 'B', 'ph')) +
      line(366, 'salt', t('Higher salinity at 25 °C', '25 °C දී වැඩි ලවණතාව'), 'A · ' + logged(s, 'A', 'salt')) +
      line(400, 'unit', t('Sample A in ppt', 'A නියැදිය ppt වලින්'), ppt(s.log.A.salt ?? 0) + ' ppt') +
      text(
        470,
        446,
        t(
          'Illustrative simulation · Grade 12 · Guide p. ',
          'අතථ්‍ය ආකෘතිය · 12 ශ්‍රේණිය · අත්වැල පිටුව ',
        ) + job.page,
        pale,
        16,
      ),
  );
  function values(y, head) {
    return head.map((h, i) => text(cols[i], y, h, mint, 20)).join('');
  }
}
