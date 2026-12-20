import { waterState, routeText, runs, means, saved, exam } from './water-state.js';

const white = '#effaff',
  blue = '#50d6ff',
  gold = '#ffce61',
  grey = '#9dbbcc',
  mint = '#62edd2';
const text = (x, y, label, c = white, size = 22) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${c}" font-size="${size}">${label}</text>`;
const line = (d, c, w = 3, extra = '') =>
  `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
const rect = (x, y, w, h, c, r = 6) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${c}" rx="${r}"/>`;
function route(r, t, still) {
  const live = (d, on) =>
    line(d, on ? blue : '#557388', 9) +
    (on && !r.mock && !still
      ? line(d, white, 3, 'stroke-dasharray="9 22" class="waterCurrent"')
      : '');
  const valve = (x, y, label, bit) =>
    `<circle cx="${x}" cy="${y}" r="21" fill="${r.mask & bit ? mint : '#ff937b'}"/>` +
    text(x, y + 7, label, '#112c44');
  return (
    live('M42 143H207V92', r.mask & 1 && (r.tap || r.shower || r.leak)) +
    live('M207 92H354V116', r.tap) +
    live('M207 92V38H494V59', r.shower) +
    (r.leak ? line('M207 94l16 16m-16-16 22 2m-22-2 6 22', '#ff937b', 4) : '') +
    valve(118, 143, 'A', 1) +
    valve(281, 92, 'B', 2) +
    valve(319, 38, 'C', 4) +
    text(67, 102, t('Inlet', 'ආදානය'), grey, 19) +
    text(359, 149, t('Tap', 'කරාමය'), r.tap ? mint : grey) +
    text(538, 94, t('Shower', 'ජල මල'), r.shower ? mint : grey) +
    text(506, 154, r.mock ? t('Dry trace', 'වියළි ආකෘතිය') : routeText(r.mask, t), gold, 19)
  );
}
function schedule(step, t) {
  let result =
    text(77, 38, t('Run', 'නළය'), grey, 19) +
    text(208, 38, t('Gap', 'හිඩැස'), grey, 19) +
    text(366, 38, t('Ends', 'අග දෙක'), grey, 19) +
    text(534, 38, t('Cut', 'කැපුම'), grey, 19);
  for (let i = 0; i < 2; i++) {
    const y = 82 + i * 43;
    result +=
      rect(32, y - 29, 576, 38, step === i + 1 ? '#20546d' : '#1a3b54') +
      text(77, y, i ? 'Q' : 'P', blue) +
      text(208, y, (i ? 410 : 270) + ' mm') +
      text(366, y, '2 × 18 mm') +
      text(534, y, step > i + 1 ? exam[i] + ' mm' : '?', gold);
  }
  return (
    result +
    text(
      320,
      172,
      t('Total', 'එකතුව') + '  ·  ' + (step > 3 ? exam[0] + exam[1] + ' mm' : '?'),
      mint,
    )
  );
}
function fill(r, step, t) {
  const surface = 164 - r.litres * 68;
  let result =
    rect(72, surface, 138, 164 - surface, blue, 1) +
    line('M70 24V166H212V24', white, 4) +
    line('M50 62H234', gold, 3, 'stroke-dasharray="7 6"') +
    text(279, 69, '1.50 L', gold, 19);
  for (let i = 0; i <= 20; i++)
    result += line(`M70 ${164 - i * 6.8}h${i % 5 ? 9 : 21}`, i === 15 ? gold : '#7396aa', 2);
  return (
    result +
    text(463, 46, t('Setting', 'සැකසුම') + ' ' + (r.setting + 1), grey) +
    text(
      463,
      95,
      r.elapsed.toFixed(1) + ' s   ·   ' + r.litres.toFixed(2) + ' L',
      r.litres === 1.5 ? mint : white,
      27,
    ) +
    text(463, 149, step % 2 ? 'Q = V × 60 ÷ t' : t('Target · 1.50 L', 'ඉලක්කය · 1.50 L'), gold)
  );
}
function wasteCards(t) {
  return (
    rect(32, 14, 274, 166, '#1b405b', 14) +
    rect(334, 14, 274, 166, '#1b405b', 14) +
    '<path d="M169 32 Q133 73 133 90 A36 36 0 0 0 205 90 Q205 73 169 32Z" fill="#50d6ff"/>' +
    line('M145 90Q147 108 164 112', white, 5) +
    rect(430, 55, 82, 74, gold, 9) +
    rect(439, 38, 29, 17, grey, 3) +
    line('M476 56V42H501V56', gold, 6) +
    '<path d="M471 64L498 92L471 120L444 92Z" fill="#fff" stroke="#d54c38" stroke-width="4"/>' +
    text(471, 101, '!', '#112c44', 28) +
    text(169, 158, t('Clean water', 'පිරිසිදු ජලය')) +
    text(471, 158, t('Waste solvent', 'ඉවතලන ද්‍රාවකය'))
  );
}
function log(step, t) {
  if (step === 7) return wasteCards(t);
  let result =
    text(108, 39, t('Setting', 'සැකසුම'), grey, 19) +
    text(290, 39, t('Time · 1.50 L', 'කාලය · 1.50 L'), grey, 19) +
    text(502, 39, t('Mean rate', 'මධ්‍යන්‍යය'), grey, 19);
  for (let i = 0; i < 2; i++) {
    const y = 82 + i * 43;
    result +=
      rect(30, y - 29, 580, 38, step === 4 + i ? '#20546d' : '#1a3b54') +
      text(108, y, i + 1, blue) +
      text(290, y, runs[i].join(' s   ·   ') + ' s') +
      text(502, y, (step > 4 + i ? means[i] : '?') + ' L/min', mint);
  }
  return (
    result +
    text(
      320,
      171,
      step > 6
        ? t('Saved', 'ඉතිරිය') + ' · ' + saved(5) + ' L'
        : step === 6
          ? '5 min × ΔQ'
          : 'Q = V × 60 ÷ t',
      gold,
    )
  );
}
function pipe(r, step, t) {
  const joint = step === 4,
    gap = 350,
    start = 106,
    end = start + gap;
  if (step === 0)
    return (
      text(139, 62, '25 mm', blue) +
      text(484, 62, '20 mm', mint) +
      rect(51, 87, 190, 55, blue) +
      rect(335, 93, 239, 43, mint) +
      line('M241 87L335 93V136L241 142Z', gold, 4) +
      text(288, 123, '?', gold)
    );
  if (joint)
    return (
      text(300, 35, t('Insertion mark', 'ඇතුළු කිරීමේ සලකුණ'), gold) +
      rect(352, 68, 206, 83, '#6f92a6') +
      rect(52, 85, 420, 49, blue, 0) +
      line('M312 63V141', '#ff7762', 5) +
      line('M312 52H352V67', gold) +
      text(332, 177, '5 mm', gold) +
      text(414, 116, '15 mm', '#112c44', 18)
    );
  const len = r.length;
  return (
    text(281, 37, '350 mm', gold) +
    line('M106 81V51H456V81', gold) +
    rect(36, 82, 70, 70, '#6f92a6') +
    rect(end, 82, 70, 70, '#6f92a6') +
    rect(start - 20, 101, len, 32, blue, 0) +
    line(`M${start} 94v45M${start + len - 40} 94v45`, '#e9483e', 4) +
    text(71, 177, '20 mm', grey, 18) +
    text(491, 177, '20 mm', grey, 18) +
    text(280, 176, len + ' mm', mint) +
    text(576, 124, len === 390 ? '✓' : len < 390 ? '←' : '→', gold, 27)
  );
}
export function waterPanel(id, step, v, done, t, still = false) {
  const r = waterState(id, step, v, done);
  const svg =
    id === 77
      ? step < 4
        ? fill(r, step, t)
        : log(step, t)
      : id === 85 && step <= 4
        ? schedule(step, t)
        : id === 65 && step < 5 && step !== 3
          ? pipe(r, step, t)
          : route(r, t, still);
  const label = svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  return `<svg viewBox="0 0 640 194" role="img" aria-label="${label}" font-weight="700">${svg}</svg>`;
}
