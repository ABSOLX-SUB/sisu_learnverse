import { pumpState, liftState } from './fluid-state.js';
const mint = '#64ead2',
  gold = '#ffd067',
  soft = '#b9d5e8',
  white = '#f4faff',
  red = '#ff8773',
  base = '#102b43';
const label = (x, y, str, c = white, size = 25) =>
  `<text x="${x}" y="${y}" font-size="${size}" fill="${c}" text-anchor="middle">${str}</text>`;
const path = (d, c, w = 4) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linecap="round"/>`;
const circle = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const fmt = (n) => Number(n.toFixed(2));
// Water path reference: https://www.pumps.org/resources/pump-faqs/
function pump(s, v, t, still) {
  const r = pumpState(s, v);
  const notes = [
    [t('Trainer status', 'ආකෘතියේ තත්ත්වය'), t('Check before opening', 'විවෘත කිරීමට පෙර බලන්න')],
    [t('Find the inlet', 'ඇතුළු වන විවරය'), t('Eye → vanes → outlet', 'මැද → පෙති → පිටවුම')],
    [t('Cover travel', 'වැස්මේ චලනය'), v + '%'],
    [t('Inside the casing', 'බඳ ඇතුළත'), t('Find the rotating part', 'කරකැවෙන කොටස සොයන්න')],
    [t('Vane inspection', 'පෙති පරීක්ෂාව'), t('One tip is missing', 'එක් අගක් කැඩී ඇත')],
    [t('New impeller', 'නව භ්‍රමකය'), t('Check the joint', 'සන්ධිය පරීක්ෂා කරන්න')],
    [t('Cover offset', 'වැස්මේ කෝණ වෙනස'), r.angle + '°'],
    [t('Clearance check', 'පරතරය පරීක්ෂා කරන්න'), t('Rotor rubs', 'භ්‍රමකය ගැටේ')],
    [t('Free rotation', 'නිදහස් භ්‍රමණය'), t('Air in the casing', 'බඳ තුළ වාතය ඇත')],
    [t('Water path', 'ජල මාර්ගය'), t('Eye → vanes → outlet', 'මැද → පෙති → පිටවුම')],
  ];
  const [title, detail] = notes[s];
  let svg =
    circle(132, 98, 86, '#29506a') +
    circle(132, 98, 74, s === 5 ? gold : '#186b83') +
    circle(132, 98, 66, base);
  const flowing = r.primed;
  if (flowing || s === 1) svg += path('M145 26 H271 M256 13 L271 26 256 39', mint, 7);
  let vanes = '';
  for (let i = 0; i < 7; i++)
    vanes += `<g transform="rotate(${(i * 360) / 7})">${r.removed && i === 0 ? path('M19 0 Q35 1 39 12', red, 10) : path('M19 0 Q40 1 49 31', gold, 9)}</g>`;
  svg +=
    `<g transform="translate(132 98)"><g class="${flowing && !still ? 'emSpin' : ''}">${vanes}</g></g>` +
    circle(132, 98, 18, flowing ? mint : soft) +
    circle(132, 98, 10, base);
  if (s === 4) svg += circle(192, 119, 6, red) + path('M192 119 L243 158 H277', red, 3);
  if (s === 6) {
    svg +=
      path('M132 172 V190', gold, 9) +
      `<g transform="rotate(${-r.angle} 132 98)">${path('M132 150 V168', gold, 9)}</g>`;
  }
  if (s === 7) svg += path('M190 104 L204 116 M204 104 L190 116', red, 6);
  if (s === 2) svg += path('M294 157 H590', '#365770', 9) + circle(294 + 2.96 * v, 157, 11, gold);
  if (s === 8)
    for (const [x, y] of [
      [151, 64],
      [165, 48],
      [128, 54],
    ])
      svg += circle(x, y, 7, soft) + circle(x, y, 4, base);
  return (
    svg + label(444, 74, title, s === 4 || s === 7 ? red : mint, 27) + label(444, 121, detail, white, 24)
  );
}
function lift(s, v, t) {
  const r = liftState(s, v),
    left = 134,
    right = 506;
  let svg =
    label(left, 32, t('Input', 'ආදානය') + ' · 10 mm', mint, 23) +
    label(right, 32, t('Output', 'ප්‍රතිදානය') + ' · ' + r.diameter + ' mm', gold, 23);
  // Use the same stroke scale on both sides so the displacement ratio stays visible.
  svg += path('M134 141 H506', '#326581', 18) + path('M134 141 H506', '#45bde4', 9);
  for (const input of [true, false]) {
    const x = input ? left : right,
      w = input ? 24 : 2.4 * r.diameter,
      y = input ? 64 + 1.55 * r.stroke : 126 - 1.55 * r.rise;
    svg +=
      `<rect x="${x - w}" y="${y}" width="${w * 2}" height="${143 - y}" fill="#1884ad"/>` +
      path(`M${x - w} 55 V147 H${x + w} V55`, soft, 5) +
      path(`M${x} ${y} V53`, soft, 10) +
      path(`M${x - w} ${y} H${x + w}`, input ? mint : gold, 10);
  }
  let bottom = [r.stroke + ' mm', s === 1 || s === 2 ? '? mm' : fmt(r.rise) + ' mm'];
  let middle = ['A₂ ÷ A₁', fmt(r.ratio) + ' ×'];
  if (s === 0) bottom = ['Ø 10', 'Ø ' + r.diameter];
  if (s === 3) {
    bottom = [r.force + ' N', r.output + ' N'];
    middle = [t('Target', 'ඉලක්කය'), '120 N'];
  }
  if (s === 4) {
    middle = [t('Observed', 'නිරීක්ෂණය'), t('Short lift', 'අඩු දුරක්')];
    for (let i = 0; i < 5; i++) svg += circle(264 + i * 23, 141, 5 + (i % 2) * 3, white);
  }
  if (s >= 6) middle = [r.force + ' N →', r.output + ' N'];
  return (
    svg +
    label(320, 73, middle[0], soft, 22) +
    label(320, 111, middle[1], white, 27) +
    label(left, 182, bottom[0], mint, 25) +
    label(right, 182, bottom[1], gold, 25)
  );
}
export function fluidPanel(id, s, v, done, t, still) {
  const svg = id === 57 ? pump(s, v, t, still) : lift(s, v, t);
  return `<svg role="img" viewBox="0 0 640 194" font-weight="700" aria-label="${svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()}">${svg}</svg>`;
}
