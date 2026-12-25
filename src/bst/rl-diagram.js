import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { eyepiece, vial, metres } from './level-diagram.js';
import { job, book, datum, sightLine, reading, height, past, done } from './rl-state.js';

export { metres, vial };
// Stadia wires sit a few centimetres either side of the middle wire.
const wires = (s) => {
  const middle = reading(s, s.aim),
    half = { A: 5, X: 3, B: 6 }[s.aim];
  return { upper: middle + half, middle, lower: middle - half };
};
const labelled = (s) => s.stage === 'free' || (s.aim && s.log[s.aim] !== null);
const view = (s, t, cx, cy, r, id) => eyepiece(s, t, cx, cy, r, labelled(s), id, s.aim ? wires(s) : undefined);
// Stand-alone telescope view for the side panel.
export const scope = (s, t) =>
  `<svg class="lvScope" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 320 320" role="img" aria-label="${t('Telescope view', 'දුරේක්ෂ දර්ශනය')}" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="650">${view(s, t, 160, 160, 142, 'rlp')}</svg>`;

// Side elevation of the route with one instrument setup.
export function diagram(s, t) {
  const at = { A: 70, X: 300, B: 520 },
    xI = 185,
    k = 0.4,
    base = 356,
    g = (n) => base - height(s, n) * k,
    gI = g('A') + ((g('X') - g('A')) * (xI - at.A)) / (at.X - at.A),
    hi = base - reading(s, 'A') * k;
  const staff = (n) => {
    const x = at[n],
      y = g(n);
    return `<g data-vn="aim${n}" tabindex="0" role="button" aria-label="${t('Aim at staff', 'යෂ්ටිය දෙස හරවන්න')} ${n}">
 <rect x="${x - 34}" y="${y - 174}" width="68" height="204" rx="12" fill="${s.aim === n ? '#14404a' : 'transparent'}"/>
 <rect x="${x - 7}" y="${y - 160}" width="14" height="160" fill="#f6f2e1" stroke="#22363d" stroke-width="2"/>
 ${[0, 1, 2, 3].map((i) => `<rect x="${x - 7}" y="${y - 40 - i * 40}" width="14" height="20" fill="${i % 2 ? '#15191c' : '#c42618'}"/>`).join('')}
 ${text(x, y + 22, n, s.aim === n ? mint : pale, 22)}</g>`;
  };
  const key = (x, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="52" width="58" height="42" rx="9" fill="#12746c"/>${text(x + 29, 81, label, '#fff', 20)}</g>`;
  return sheet(
    t('One level setup sighting staffs at A, X and B', 'A, X හා B යෂ්ටි දෙස බලන එක් ලෙවල පිහිටුමක්'),
    `${key(40, 'left', '◀', t('Turn the levelling screw left', 'මට්ටම් ඉස්කුරුප්පුව වමට'))}${vial(s, 112, 58, 180)}${key(306, 'right', '▶', t('Turn the levelling screw right', 'මට්ටම් ඉස්කුරුප්පුව දකුණට'))}
 ${key(400, 'focus', '◉', t('Focus the telescope', 'දුරේක්ෂය නාභිගත කරන්න'))}${text(500, 80, t('focus', 'නාභිය'), pale, 16)}
 <path d="M30 ${g('A')}L${at.A} ${g('A')}L${at.X} ${g('X')}L${at.B} ${g('B')}L570 ${g('B')}V452H30z" fill="#3f6b38"/>
 ${s.aim ? `<line x1="${xI}" x2="${at[s.aim]}" y1="${hi}" y2="${hi}" stroke="${gold}" stroke-width="3" stroke-dasharray="9 7"/>` : ''}
 ${staff('A')}${staff('X')}${staff('B')}
 <path d="M${xI} ${hi + 8}L${xI - 24} ${gI}M${xI} ${hi + 8}L${xI + 24} ${gI}M${xI} ${hi + 8}V${gI}" stroke="#c9a15a" stroke-width="5" stroke-linecap="round"/>
 <rect x="${xI - 30}" y="${hi - 9}" width="60" height="18" rx="6" fill="#e9eef0" stroke="#22363d" stroke-width="3"/><circle cx="${xI}" cy="${hi + 12}" r="7" fill="#12746c"/>
 ${view(s, t, 760, 250, 150, 'rld')}
 ${text(760, 446, t('Telescope view', 'දුරේක්ෂ දර්ශනය'), pale, 17)}
 ${text(300, 468, t('Not to scale · illustrative simulation', 'පරිමාණයට නොවේ · අතථ්‍ය ආකෘතිය'), pale, 14)}`,
  );
}

// Level book. Each entry appears only after the student has read or worked it out.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Level book', 'මට්ටම් පොත');
  const cols = [100, 225, 345, 465, 585, 700, 830];
  const head = [
    t('Station', 'ස්ථානය'),
    t('Backsight', 'පසු දැක්ම'),
    t('Inter. sight', 'අතරමැදි'),
    t('Foresight', 'ඉදිරි දැක්ම'),
    t('Rise', 'නැග්ම'),
    t('Fall', 'බැස්ම'),
    t('Reduced level', 'ඌනිත උස'),
  ];
  const [a, x, b] = book,
    ok = (stage) => past(s, stage) || done(s),
    read = (n) => (s.log[n] === null ? '—' : metres(s.log[n]));
  // Cells by row: backsight, intermediate sight, foresight, rise, fall, reduced level.
  const rows = [
    ['A', read('A'), '', '', '', '', metres(datum)],
    ['X', '', read('X'), '', ok('change') ? metres(x.change) : '—', '', ok('rlX') ? metres(x.rl) : '—'],
    ['B', '', '', read('B'), '', ok('fall') ? metres(-b.change) : '—', ok('rlB') ? metres(b.rl) : '—'],
  ]
    .map(
      (row, i) =>
        row
          .map((v, c) => text(cols[c], 176 + i * 54, v, c === 0 ? gold : c === 6 && v !== '—' ? mint : pale, c ? 22 : 25))
          .join(''),
    )
    .join('');
  const line = (y, stage, name, rule, value) =>
    text(90, y, name, ok(stage) ? mint : pale, 20, 'text-anchor="start"') +
    text(520, y, ok(stage) ? rule : '', pale, 17) +
    text(810, y, ok(stage) ? value : '—', ok(stage) ? mint : pale, 22);
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      head.map((h, i) => text(cols[i], 118, h, mint, 16)).join('') +
      rows +
      '<rect x="54" y="312" width="832" height="2" fill="#3d5a63"/>' +
      line(350, 'hi', t('Height of sight line', 'දෘෂ්ටි රේඛාවේ උස'), metres(datum) + ' + ' + metres(a.reading), metres(sightLine) + ' m') +
      line(
        390,
        'check',
        t('Check A → B', 'පරීක්ෂාව A → B'),
        t('rise − fall', 'නැග්ම − බැස්ම') + ' = ' + metres(x.change) + ' − ' + metres(-b.change),
        '−' + metres(a.rl - b.rl) + ' m',
      ) +
      text(
        470,
        452,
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
