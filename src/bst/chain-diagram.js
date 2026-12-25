import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, chain, diagonal, target, tape, areas, past, done } from './chain-state.js';

export const m2 = (v) => v.toFixed(2);
// Plan of the plot. AC runs left to right and offsets go up the page.
const k = 26,
  ax = 140,
  ay = 236;
const X = (along) => ax + along * k;
export function diagram(s, t) {
  const off = s.offset * k,
    A = [ax, ay],
    C = [X(diagonal), ay],
    B = [X(diagonal / 2), ay + (diagonal / 2) * k],
    E = [X(chain.e), ay - off],
    D = [X(chain.d), ay - off];
  const to = target(s.stage),
    rod = to === 'E' ? E : D,
    peg = X(s.guess),
    r = to ? tape(s, to) : null,
    square = r && r.angle === 90;
  const pts = (...p) => p.map((q) => q.join(',')).join(' ');
  const lit = (stage) => s.stage === stage || s.stage === 'total' || done(s);
  const post = ([x, y], name, dx, dy) =>
    `<circle cx="${x}" cy="${y}" r="7" fill="#c42618" stroke="#fff" stroke-width="2"/>${text(x + dx, y + dy, name, pale, 22)}`;
  const key = (x, id, label, name) =>
    `<g data-vn="${id}" tabindex="0" role="button" aria-label="${name}"><rect x="${x}" y="300" width="70" height="52" rx="10" fill="#12746c"/>${text(x + 35, 336, label, '#fff', 26)}</g>`;
  let ticks = '';
  if (s.laid)
    for (let i = 0; i <= 14; i++)
      ticks += `<line x1="${X(i)}" x2="${X(i)}" y1="${ay - (i % 5 ? 5 : 9)}" y2="${ay + (i % 5 ? 5 : 9)}" stroke="${gold}" stroke-width="2"/>${i % 2 ? '' : text(X(i), ay + 26, i, gold, 13)}`;
  return sheet(
    t('Plan of the five-sided plot', 'පස් කොන් ඉඩමේ සැලැස්ම'),
    `<polygon points="${pts(A, B, C)}" fill="${lit('tri') ? '#2f6a4a' : '#1d4038'}"/>
 <polygon points="${pts(A, C, D, E)}" fill="${lit('top') ? '#2f6a4a' : '#1d4038'}"/>
 <polygon points="${pts(A, B, C, D, E)}" fill="none" stroke="${pale}" stroke-width="3" stroke-linejoin="round"/>
 <line x1="${ax}" x2="${C[0]}" y1="${ay}" y2="${ay}" stroke="${s.laid ? gold : '#5f7d86'}" stroke-width="${s.laid ? 4 : 2}" stroke-dasharray="${s.laid ? '' : '8 7'}"/>${ticks}
 <path d="M${B[0] - 14} ${B[1] - 14}l14 -14l14 14" fill="none" stroke="${pale}" stroke-width="2"/>
 ${text((ax + B[0]) / 2 - 26, (ay + B[1]) / 2 + 22, chain.leg + ' m', pale, 17)}${text((C[0] + B[0]) / 2 + 26, (ay + B[1]) / 2 + 22, chain.leg + ' m', pale, 17)}
 ${
   to
     ? `<line x1="${rod[0]}" y1="${rod[1]}" x2="${peg}" y2="${ay}" stroke="${square ? mint : '#ffe37a'}" stroke-width="4"/>
 ${square ? `<path d="M${peg + 12} ${ay}v-12h-12" fill="none" stroke="${mint}" stroke-width="3"/>` : ''}
 <path d="M${peg} ${ay + 4}l-9 16h18z" fill="#ff8a3d" stroke="#0b242c" stroke-width="2"/>`
     : ''
 }
 ${['E', 'D'].map((n) => (s.log[n] && n !== to ? `<line x1="${X(s.log[n].at)}" x2="${X(s.log[n].at)}" y1="${ay}" y2="${ay - off}" stroke="${mint}" stroke-width="3" stroke-dasharray="6 5"/>` : '')).join('')}
 ${done(s) && s.stage === 'free' ? `<line x1="${E[0]}" x2="${E[0]}" y1="${ay}" y2="${E[1]}" stroke="${mint}" stroke-width="3" stroke-dasharray="6 5"/><line x1="${D[0]}" x2="${D[0]}" y1="${ay}" y2="${D[1]}" stroke="${mint}" stroke-width="3" stroke-dasharray="6 5"/>` : ''}
 ${post(A, 'A', -20, 8)}${post(B, 'B', 0, 30)}${post(C, 'C', 20, 8)}${post(D, 'D', 16, -12)}${post(E, 'E', -16, -12)}
 <rect x="606" y="64" width="300" height="212" rx="16" fill="#17333b"/>
 ${
   to
     ? text(756, 104, t('Tape from ', 'පටිය · ') + to, pale, 19) +
       text(756, 160, r.length.toFixed(2) + ' m', square ? mint : gold, 42, 'font-family="ui-monospace,monospace"') +
       text(756, 208, t('angle with AC ', 'AC සමඟ කෝණය ') + r.angle + '°', square ? mint : gold, 21) +
       text(756, 250, t('peg at ', 'කූඤ්ඤය ') + s.guess + ' m', pale, 19) +
       key(676, 'dec', '◀', t('Move the peg towards A', 'කූඤ්ඤය A දෙසට')) +
       key(766, 'inc', '▶', t('Move the peg towards C', 'කූඤ්ඤය C දෙසට'))
     : text(756, 120, 'AC', pale, 19) +
       text(756, 172, s.laid ? diagonal.toFixed(2) + ' m' : '?', gold, 42, 'font-family="ui-monospace,monospace"') +
       text(756, 224, t('offsets ', 'ලම්බ දුර ') + s.offset + ' m', pale, 19)
 }
 ${text(756, 440, t('Plan view · illustrative simulation', 'සැලසුම් දර්ශනය · අතථ්‍ය ආකෘතිය'), pale, 14)}`,
  );
}

// Field notes. Each line appears only after the student has measured or worked it out.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Chain survey area', 'දම්වැල් මැනුමෙන් වර්ගඵලය');
  const a = areas({ ...s, offset: chain.offset });
  const lines = [
    ['diag', t('Baseline AC', 'පාදක රේඛාව AC'), '√(10² + 10²)', diagonal.toFixed(2) + ' m'],
    ['offE', t('Offset to E', 'E වෙත ලම්බ දුර'), t('at ', 'A සිට ') + chain.e + ' m', m2(chain.offset) + ' m'],
    ['offD', t('Offset to D', 'D වෙත ලම්බ දුර'), t('at ', 'A සිට ') + chain.d + ' m', m2(chain.offset) + ' m'],
    ['tri', t('Triangle ABC', 'ABC ත්‍රිකෝණය'), '½ × 10 × 10', m2(a.tri) + ' m²'],
    ['top', t('Area ACDE', 'ACDE වර්ගඵලය'), '6 + 32 + 6.28', m2(a.top) + ' m²'],
    ['total', t('Whole plot', 'සම්පූර්ණ ඉඩම'), '50 + 44.28', m2(a.total) + ' m²'],
  ]
    .map(([stage, name, rule, value], i) => {
      const y = 126 + i * 50,
        ok = past(s, stage) || done(s);
      return (
        text(90, y, name, ok ? mint : pale, 22, 'text-anchor="start"') +
        text(520, y, ok ? rule : '', pale, 18) +
        text(800, y, ok ? value : '—', ok ? (stage === 'total' ? gold : mint) : pale, 24)
      );
    })
    .join('');
  return sheet(
    title,
    text(470, 52, title, pale, 29) +
      lines +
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
