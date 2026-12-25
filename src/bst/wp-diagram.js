import { text, sheet, beaker, mint, gold, pale } from './ph-ec-diagram.js';
import {
  job,
  names,
  refs,
  value,
  before,
  scale,
  gap,
  display,
  calibrated,
  sampling,
  paper,
  past,
  done,
} from './wp-state.js';

export const fixed = (v) => v.toFixed(2);
// Indicator chart colours by pH number. 6 and 8 are the lesson's strip colours.
export const chart = {
  4: '#e8743b',
  5: '#e9b23c',
  6: '#cad458',
  7: '#7fc04f',
  8: '#29af97',
  9: '#2a84b8',
  10: '#3d5fae',
};
export const blank = '#f4f1e6';
// Buffer colours follow common lab practice: yellow for 7, red for 4, blue for 11.
export const tints = { b7: '#e8cf5a', b4: '#e2707a', b11: '#7fa6e6', water: '#9fd9ee' };
// Colour of a strip's pad. It stays blank until the strip is dipped.
export const pad = (s, n) => (s.dipped[n] || s.stage === 'free' ? chart[paper(s, n)] : blank);
const xs = [118, 284, 450, 616];

export function diagram(s, t) {
  const r = display(s),
    color = r.stable ? mint : gold,
    cal = calibrated(s),
    live = sampling(s),
    slots = live ? [...names, null, 'rinse'] : [...refs, 'rinse'],
    x = xs[slots.indexOf(s.at)];
  const key = (kx, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${kx}" y="296" width="52" height="46" rx="9" fill="#12746c"/>${text(kx + 26, 327, label, '#fff', 20)}</g>`;
  const vessel = (id, i) =>
    id === 'rinse'
      ? beaker(xs[i], t('Rinse', 'සේදුම'), tints.water, 'rinse', s.at === 'rinse', t('Distilled water', 'ආස්‍රැත ජලය'), t('distilled', 'ආස්‍රැත ජලය'), false)
      : live
        ? beaker(xs[i], id, tints.water, id, s.at === id, t('Sample ', 'නියැදිය ') + id, id in s.log.meter ? '✓ ' + s.log.meter[id].toFixed(1) : t('sample', 'නියැදිය'), false)
        : beaker(xs[i], 'pH ' + value[id], tints[id], id, s.at === id, t('Buffer pH ', 'ස්වාරක්ෂකය pH ') + value[id], cal[id] ? '✓ ' + t('calibrated', 'ක්‍රමාංකිතයි') : t('buffer', 'ස්වාරක්ෂකය'), false);
  // Paper station. Two strips either side of the numbered colour chart.
  const strip = (n, sx) =>
    `<g data-vn="dip${n}" tabindex="0" role="button" aria-label="${t('Dip a strip in sample', 'නියැදියේ පටියක් ගිල්වන්න')} ${n}">
 <rect x="${sx - 24}" y="112" width="48" height="300" rx="12" fill="${s.strip === n ? '#14404a' : 'transparent'}"/>
 <rect x="${sx - 9}" y="150" width="18" height="150" rx="3" fill="#f4f1e6" stroke="#22363d" stroke-width="2"/>
 <rect x="${sx - 9}" y="258" width="18" height="42" data-pad="${n}" fill="${pad(s, n)}" stroke="#22363d" stroke-width="2"/>
 ${text(sx, 366, n, s.strip === n ? mint : pale, 24)}${text(sx, 397, n in s.log.paper ? '✓ ' + s.log.paper[n] : t('strip', 'පටිය'), gold, 15)}</g>`;
  const station = live
    ? strip('A', 398) +
      strip('B', 502) +
      scale
        .map(
          (n, i) =>
            `<rect x="432" y="${126 + i * 26}" width="36" height="24" fill="${chart[n]}" stroke="${s.stage === 'measure' && s.guess === n ? '#fff' : '#22363d'}" stroke-width="${s.stage === 'measure' && s.guess === n ? 4 : 1.5}"/>` +
            text(450, 144 + i * 26, n, '#10222a', 15, 'font-weight="800"'),
        )
        .join('') +
      text(450, 336, t('chart', 'සටහන'), pale, 15)
    : '';
  return sheet(
    live
      ? t('Indicator strips and a pH meter on two water samples', 'ජල නියැදි දෙකක් සඳහා දර්ශක පටි හා pH මීටරය')
      : t('pH meter calibration at three buffers', 'ස්වාරක්ෂක තුනකින් pH මීටරය ක්‍රමාංකනය'),
    `${text(367, 52, live ? t('Paper estimate beside meter reading', 'කඩදාසි ඇස්තමේන්තුව හා මීටර් පාඨාංකය') : t('Calibrate at pH 7, then 4, then 11', 'pH 7, ඉන්පසු 4, ඉන්පසු 11 හි ක්‍රමාංකනය'), pale, 25)}
 ${slots.map((id, i) => (id ? vessel(id, i) : '')).join('')}${station}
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
 ${text(470, 448, t('Both samples at 25 °C   ·   illustrative simulation', 'නියැදි දෙකම 25 °C හි   ·   අතථ්‍ය ආකෘතිය'), pale, 18)}`,
  );
}

// Results sheet. Each line appears only after the student has measured or answered it.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Water pH by paper and meter', 'කඩදාසියෙන් හා මීටරයෙන් ජලයේ pH');
  const cols = [190, 470, 640, 810];
  const row = (y, values, color = pale, size = 21) =>
    values.map((v, i) => text(cols[i], y, v, color, size)).join('');
  const cal = calibrated(s);
  const line = (y, stage, label, shown) =>
    text(90, y, label, past(s, stage) || done(s) ? mint : pale, 19, 'text-anchor="start"') +
    text(800, y, past(s, stage) || done(s) ? shown : '—', past(s, stage) || done(s) ? mint : pale, 20);
  return sheet(
    title,
    text(470, 48, title, pale, 27) +
      row(88, [t('Calibration', 'ක්‍රමාංකනය'), t('Before', 'පෙර'), t('After', 'පසු'), t('Set', 'සකසා ඇත')], mint, 18) +
      refs
        .map((b, i) =>
          row(120 + i * 30, [
            t('Buffer pH ', 'ස්වාරක්ෂකය pH ') + value[b].toFixed(1),
            before[b].toFixed(1),
            cal[b] ? value[b].toFixed(1) : '—',
            cal[b] ? '✓' : '',
          ]),
        )
        .join('') +
      '<rect x="54" y="196" width="832" height="2" fill="#3d5a63"/>' +
      row(228, [t('Sample', 'නියැදිය'), t('pH paper', 'pH කඩදාසි'), t('pH meter', 'pH මීටරය'), ''], mint, 18) +
      names
        .map((n, i) =>
          row(260 + i * 30, [
            n,
            n in s.log.paper ? String(s.log.paper[n]) : '—',
            n in s.log.meter ? s.log.meter[n].toFixed(1) : '—',
            '',
          ]),
        )
        .join('') +
      '<rect x="54" y="306" width="832" height="2" fill="#3d5a63"/>' +
      line(340, 'diff', t('Paper minus meter for B', 'B සඳහා කඩදාසි හා මීටර් වෙනස'), gap.toFixed(1)) +
      line(372, 'alone', t('pH alone shows chlorination', 'pH අගයෙන් පමණක් ක්ලෝරිනීකරණය පෙනේද'), t('No', 'නැත')) +
      line(404, 'which', t('Chlorinated sample, from the chlorine test', 'ක්ලෝරීන් පරීක්ෂණයෙන් ක්ලෝරිනීකෘත නියැදිය'), 'B') +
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
}
