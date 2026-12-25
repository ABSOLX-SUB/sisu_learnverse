import { job, names, display, verdict, done, complete, limits } from './ph-ec-state.js';

export const mint = '#77f0cf',
  gold = '#ffcb70',
  pale = '#dfedf1',
  red = '#ff9d8a',
  ink = '#0b242c';
export const text = (x, y, str, color = pale, size = 22, extra = '') =>
  `<text x="${x}" y="${y}" fill="${color}" style="font-size:${size}px" ${extra}>${str}</text>`;
export const sheet = (title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 474" role="img" aria-label="${title}" font-family="system-ui,'Noto Sans Sinhala','Iskoola Pota',sans-serif" text-anchor="middle" font-weight="650"><title>${title}</title><rect width="940" height="474" rx="22" fill="${ink}"/>${body}</svg>`;
export const fixed = (v) => v.toFixed(2);
export const limitText = (t) =>
  `pH ${limits.phMin}–${limits.phMax}   ·   EC < ${limits.ecMax} mS/cm   ·   ` +
  t('exercise limits for this crop', 'මෙම බෝගයේ අභ්‍යාස සීමා');
// Soil-solution tints. The colour is a visual cue only and never encodes the answer.
export const tints = ['#b98d55', '#a67f4f', '#b3905f'];

export function beaker(x, label, fill, id, active, caption, sub, bed = id !== 'rinse') {
  return `<g data-vn="${id}" tabindex="0" role="button" aria-label="${caption}">
 <rect x="${x - 74}" y="112" width="148" height="300" rx="14" fill="${active ? '#14404a' : 'transparent'}"/>
 <path d="M${x - 50} 214h100v92q0 20-20 20h-60q-20 0-20-20z" fill="${fill}" opacity=".86"/>
 <path d="M${x - 50} 300h100v6q0 20-20 20h-60q-20 0-20-20z" fill="#5b4028" opacity="${bed ? 0.8 : 0}"/>
 <path d="M${x - 58} 168h8v138q0 20 20 20h60q20 0 20-20V168h8" fill="none" stroke="${pale}" stroke-width="5" stroke-linejoin="round" stroke-linecap="round"/>
 ${text(x, 366, label, active ? mint : pale, 27)}${text(x, 397, sub, gold, 17)}</g>`;
}

export function diagram(s, t) {
  const r = display(s),
    xs = [118, 284, 450, 616],
    at = s.at === 'rinse' ? 3 : s.at,
    x = xs[at],
    color = r.stable ? mint : gold;
  const logged = (i) => {
    const row = s.stage === 'free' ? s.values[i] : s.log[i];
    return row ? 'pH ' + fixed(row.ph) + '  ·  ' + fixed(row.ec) : '— —';
  };
  const cups = names
    .map((n, i) =>
      beaker(xs[i], n, tints[i], 'dip' + i, at === i, t('Sample ', 'නියැදිය ') + n, logged(i)),
    )
    .join('');
  return sheet(
    t('Soil solution pH and EC test', 'පාංශු ද්‍රාවණයේ pH හා EC පරීක්ෂාව'),
    `${text(367, 52, t('Rinse, dip, wait, record', 'සෝදන්න, ගිල්වන්න, රැඳෙන්න, සටහන් කරන්න'), pale, 25)}
 ${cups}${beaker(xs[3], t('Rinse', 'සේදුම'), '#8fd0e6', 'rinse', at === 3, t('Distilled water', 'ආස්‍රැත ජලය'), t('distilled', 'ආස්‍රැත ජලය'))}
 <path d="M${x} 96C${x} 40 800 30 826 118" fill="none" stroke="#3d5a63" stroke-width="6"/>
 <rect x="${x - 13}" y="92" width="26" height="150" rx="9" fill="#e9eef0" stroke="#22363d" stroke-width="3"/>
 <rect x="${x - 13}" y="92" width="26" height="34" rx="9" fill="#12746c"/>
 <circle cx="${x}" cy="252" r="12" fill="#cfe9f2" stroke="#22363d" stroke-width="3"/>
 <g data-vn="record" tabindex="0" role="button" aria-label="${t('Record reading', 'පාඨාංකය සටහන් කරන්න')}">
 <rect x="722" y="118" width="196" height="238" rx="18" fill="#17333b" stroke="#5f7d86" stroke-width="4"/>
 <rect x="738" y="134" width="164" height="150" rx="10" fill="#06171b"/>
 ${text(766, 166, 'pH', pale, 19)}${text(832, 196, fixed(r.ph), color, 44, 'font-family="ui-monospace,monospace"')}
 ${text(790, 232, 'EC  mS/cm', pale, 17)}${text(832, 270, fixed(r.ec), color, 40, 'font-family="ui-monospace,monospace"')}
 <circle cx="752" cy="318" r="9" fill="${color}">${r.stable ? '' : '<animate attributeName="opacity" values="1;.25;1" dur="0.7s" repeatCount="indefinite"/>'}</circle>
 ${text(838, 325, r.stable ? t('STABLE', 'ස්ථාවරයි') : t('SETTLING', 'ස්ථාවර වෙමින්'), color, 18)}</g>
 ${text(470, 448, limitText(t), pale, 18)}`,
  );
}

// Results sheet. Pass marks appear only after the student has answered.
export function report(s, t) {
  const final = done(s);
  const title =
    'BST ' + job.code + '   /   ' + t('Soil solution pH and EC', 'පාංශු ද්‍රාවණයේ pH හා EC');
  const cols = [96, 250, 400, 560, 700, 846];
  const row = (y, values, color = pale, size = 23) =>
    values.map((v, i) => text(cols[i], y, v, color, size)).join('');
  const mark = (ok) => (ok ? '✓' : '✗');
  const rows = names
    .map((n, i) => {
      const r = s.log[i],
        y = 196 + i * 62;
      if (!r) return row(y, [n, '—', '—', '', '', '']);
      const v = verdict(r);
      const cell = (x, ok) => text(x, y, mark(ok), ok ? mint : red, 28);
      return (
        (final && v.ok
          ? `<rect x="34" y="${y - 38}" width="872" height="56" rx="12" fill="#12423f" stroke="${mint}" stroke-width="2"/>`
          : '') +
        row(y, [t('Plot ', 'බිම ') + n, r.ph.toFixed(1), r.ec.toFixed(1) + ' mS/cm']) +
        (final
          ? cell(cols[3], v.phOk) +
            cell(cols[4], v.ecOk) +
            text(
              cols[5],
              y,
              v.ok ? t('Suitable', 'සුදුසුයි') : t('Not suitable', 'නුසුදුසුයි'),
              v.ok ? mint : red,
              21,
            )
          : '')
      );
    })
    .join('');
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      text(470, 92, limitText(t), gold, 19) +
      row(
        136,
        [
          t('Sample', 'නියැදිය'),
          'pH',
          'EC',
          final ? 'pH ' + limits.phMin + '–' + limits.phMax : '',
          final ? 'EC < ' + limits.ecMax : '',
          final ? t('Decision', 'තීරණය') : '',
        ],
        mint,
        21,
      ) +
      rows +
      text(
        470,
        398,
        final
          ? t(
              'Only plot B meets both limits. A is too acidic and C is too salty.',
              'සීමා දෙකම සපුරන්නේ B බිම පමණි. A ආම්ලික වැඩිය. C හි ලවණ වැඩිය.',
            )
          : complete(s)
            ? t(
                'Compare each row with both limits, then decide.',
                'එක් එක් පේළිය සීමා දෙක සමඟ සසඳා තීරණය කරන්න.',
              )
            : t(
                'Measure all three samples to complete the table.',
                'වගුව සම්පූර්ණ කිරීමට නියැදි තුනම මනින්න.',
              ),
        gold,
        20,
      ) +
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
