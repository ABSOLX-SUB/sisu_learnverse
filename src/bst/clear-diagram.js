import { text, sheet, mint, gold, pale } from './ph-ec-diagram.js';
import { job, clarity, right, ntuA, ntuB, shown, poured, dosed, past, done, drop } from './clear-state.js';

// Water colour for a turbidity reading: muddy brown at 80 NTU, pale blue when clear.
export function tint(ntu) {
  const k = Math.min(1, Math.max(0, ntu / clarity.start)),
    mix = (a, b) => Math.round(a + (b - a) * k)
      .toString(16)
      .padStart(2, '0');
  return '#' + mix(0xbf, 0xa4) + mix(0xe3, 0x80) + mix(0xee, 0x52);
}
const glass = (x, level, fill, label, sub, extra = '') =>
  `<g><path d="M${x - 62} 150V330Q${x - 62} 348 ${x - 44} 348H${x + 44}Q${x + 62} 348 ${x + 62} 330V150" fill="none" stroke="#e9f4f6" stroke-width="5"/>
 ${level > 0 ? `<rect x="${x - 57}" y="${343 - level}" width="114" height="${level}" rx="6" fill="${fill}"/>` : ''}${extra}
 ${text(x, 384, label, pale, 24)}${text(x, 412, sub, gold, 16)}</g>`;

export function diagram(s, t) {
  const full = 150,
    a = ntuA(s),
    b = ntuB(s),
    inB = poured(s) ? full : 0,
    raw = poured(s) ? full * (1 - s.f) : 0;
  const flocs = dosed(s)
    ? Array.from({ length: 22 }, (_, i) => {
        const x = 566 + ((i * 37) % 100),
          top = 210 + ((i * 53) % 110),
          y = top + (336 - top) * s.p;
        return `<circle cx="${x}" cy="${y}" r="${3 + (i % 3)}" fill="#7a5a34"/>`;
      }).join('')
    : '';
  const mud = s.p > 0 ? `<rect x="559" y="${343 - 16 * s.p}" width="114" height="${16 * s.p}" rx="5" fill="#6b4a2c"/>` : '';
  return sheet(
    t('Cloth filtration beside coagulation and settling', 'රෙදි පෙරීම හා කැටිගැසී තැන්පත් වීම'),
    `${text(367, 52, t('Same cloudy water, two treatments', 'එකම බොර ජලය, ප්‍රතිකාර දෙකක්'), pale, 25)}
 ${glass(120, raw, tint(clarity.start), t('A raw', 'A අමු'), poured(s) ? right.volume + ' mL' : '—')}
 <path d="M258 150H382L338 226H302Z" fill="#e4d9b8" stroke="#22363d" stroke-width="3"/>
 ${s.f > 0 ? `<path d="M270 156H370L360 172H280Z" fill="#7a5a34" opacity="${0.3 + 0.6 * s.f}"/>` : ''}
 ${s.filtering && s.f < 1 ? `<rect x="317" y="226" width="6" height="110" fill="${tint(a)}"/>` : ''}
 ${glass(320, full * s.f, tint(a), t('A filtered', 'A පෙරූ'), s.log.A === null ? t('cloth', 'රෙදි') : s.log.A + ' NTU')}
 ${glass(616, inB, tint(b), 'B', s.log.B === null ? (dosed(s) ? t('alum added', 'ඇලම් එක් කළා') : poured(s) ? right.volume + ' mL' : '—') : s.log.B + ' NTU', mud + flocs)}
 <rect x="742" y="150" width="176" height="170" rx="18" fill="#17333b" stroke="#5f7d86" stroke-width="4"/>
 <rect x="758" y="166" width="144" height="92" rx="10" fill="#06171b"/>
 ${text(830, 226, shown(s), mint, 52, 'font-family="ui-monospace,monospace"')}
 ${text(830, 292, 'NTU · ' + (s.read === 'start' ? t('start', 'ආරම්භය') : s.read), pale, 18)}
 ${text(470, 448, t('Classroom simulation   ·   never a drinking-water recipe', 'පන්ති කාමර ආකෘතියකි   ·   පානීය ජලය සෑදීමට භාවිත නොකරන්න'), pale, 18)}`,
  );
}

// Results sheet. Each line appears only after the student has measured or answered it.
export function report(s, t) {
  const title = 'BST ' + job.code + '   /   ' + t('Clarifying turbid water', 'බොර ජලය පිරිපහදු කිරීම');
  const line = (y, label, value, on) =>
    text(110, y, label, on ? mint : pale, 21, 'text-anchor="start"') + text(770, y, on ? value : '—', on ? mint : pale, 22);
  return sheet(
    title,
    text(470, 52, title, pale, 27) +
      line(106, t('Starting turbidity', 'ආරම්භක බොරතාව'), clarity.start + ' NTU', true) +
      line(144, t('Volume of each portion', 'එක් කොටසක පරිමාව'), right.volume + ' mL', poured(s)) +
      line(182, t('A after cloth filtration', 'රෙදි පෙරීමෙන් පසු A'), s.log.A + ' NTU', s.log.A !== null) +
      line(220, t('Alum for B', 'B සඳහා ඇලම්'), right.mass + ' mg', dosed(s)) +
      line(258, t('B after settling', 'තැන්පත් වීමෙන් පසු B'), s.log.B + ' NTU', s.log.B !== null) +
      '<rect x="54" y="282" width="832" height="2" fill="#3d5a63"/>' +
      line(322, t('Decrease in turbidity of B', 'B හි බොරතාව අඩු වීම'), drop(clarity.start, clarity.settled) + ' %', past(s, 'percent') || done(s)) +
      line(360, t('Clearer portion', 'වඩා පැහැදිලි කොටස'), 'B', done(s)) +
      line(398, t('Safe to drink?', 'පානයට සුදුසුද?'), t('Not shown by turbidity', 'බොරතාවෙන් නොපෙනේ'), done(s)) +
      text(470, 446, t('Illustrative simulation · Grade 12 · Guide p. ', 'අතථ්‍ය ආකෘතිය · 12 ශ්‍රේණිය · අත්වැල පිටුව ') + job.page, pale, 16),
  );
}
