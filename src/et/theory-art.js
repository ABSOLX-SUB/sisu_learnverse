// The crank and piston share a rigid link, even when the user scrubs backwards.
export function position(deg) {
  const a = (deg * Math.PI) / 180,
    dx = 52 * Math.sin(a),
    y = 325 - 52 * Math.cos(a);
  return {
    x: 320 + dx,
    y,
    pin: y - Math.sqrt(145 ** 2 - dx ** 2),
    stage: Math.min(3, Math.floor(deg / 180)),
  };
}
const dark = '#112c44',
  ice = '#d9f2ff',
  teal = '#52e5c5',
  gold = '#ffca55',
  red = '#ff8664',
  blue = '#66c3ff';
const rect = (x, y, w, h, c, r = 4) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${c}"/>`;
const dot = (x, y, r, c) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${c}"/>`;
const line = (d, c, w = 3, fill = 'none', cls = '') =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="${fill}" stroke-linecap="round" stroke-linejoin="round" class="${cls}"/>`;
const label = (x, y, str, color = ice) =>
  `<text x="${x}" y="${y}" text-anchor="middle" fill="${color}" font-size="21" font-weight="650">${str}</text>`;
const flow = (d, c) => line(d, c, 5, 'none', 'thFlow');
const down = (x, y, c = gold) => line(`M${x} ${y}v46m-10 -11 10 11 10 -11`, c, 5);
const repeat = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
// Keep the moving cutaways legible while giving metal, paint and glazing depth.
const finish = (id, colors, vertical = false) =>
  `<linearGradient id="et-${id}" x2="${vertical ? 0 : 1}" y2="${vertical ? 1 : 0}">${colors.map((color, i) => `<stop offset="${i / (colors.length - 1)}" stop-color="#${color}"/>`).join('')}</linearGradient>`;
const finishes =
  '<defs>' +
  finish('steel', ['718ba2', 'f1fbff', 'bccfd9', '9cb5c6', '5b748d']) +
  finish('body', ['6aa3c8', '416b89', '31516a', '172f49'], true) +
  finish('glass', ['19354c', '4681a0', '24435b', '112c44']) +
  finish('rim', ['f4fbff', 'a7c2d5', '52718d'], true) +
  finish('tyre', ['253342', '06131e', '101920'], true) +
  finish('roof', ['ce6953', '8c403a'], true) +
  '</defs>';
function engine(t, diesel) {
  return (
    rect(221, 58, 198, 210, 'url(#et-steel)', 13) +
    repeat(9, (k) => rect(215, 90 + k * 17, 210, 7, 'url(#et-rim)', 2)) +
    rect(240, 74, 160, 208, dark) +
    '<rect data-gas x="240" y="74" width="160" opacity=".48"/>' +
    line('M173 40H269V68', blue, 17) +
    line('M467 40H371V68', red, 17) +
    label(105, 47, t('Inlet', 'ඇතුළු වීම'), blue) +
    label(533, 47, t('Exhaust', 'පිටාරය'), red) +
    [269, 371]
      .map((x) => `<g data-valve>${rect(x - 4, 15, 8, 58, ice)}${rect(x - 21, 65, 42, 9, ice)}</g>`)
      .join('') +
    rect(310, 20, 20, 44, diesel ? blue : ice) +
    rect(303, 44, 34, 13, gold) +
    rect(315, 62, 10, 15, ice) +
    `<g data-fire>${diesel ? repeat(5, (i) => line(`M320 79l${(i - 2) * 13} 18`, gold, 3)) : line('M320 79l-9 10h15l-8 12', gold, 5)}</g>` +
    '<g data-stream>' +
    repeat(6, () => dot(0, 0, 3.8, '#e9faff')) +
    '</g>' +
    '<g data-burn>' +
    repeat(
      3,
      (k) =>
        `<path d="M${275 + k * 45} 0v18m-6 -6l6 6 6 -6" fill="none" stroke="${gold}" stroke-width="4"/>`,
    ) +
    '</g>' +
    dot(320, 325, 72, 'url(#et-rim)') +
    dot(320, 325, 61, dark) +
    dot(320, 325, 16, ice) +
    '<line data-crank x1="320" y1="325" stroke="#77aec5" stroke-width="26" stroke-linecap="round"/>' +
    '<line data-link x1="320" stroke="#ffbd4e" stroke-width="20" stroke-linecap="round"/>' +
    `<g data-piston>${rect(243, -24, 154, 56, 'url(#et-steel)', 6)}${rect(243, -18, 154, 6, dark, 0)}${rect(243, -8, 154, 4, dark, 0)}${dot(320, 6, 15, dark)}${dot(320, 6, 8, gold)}</g>
 <g data-joint>${dot(0, 0, 17, gold)}${dot(0, 0, 10, dark)}${dot(0, 0, 5, ice)}</g>
 <path data-pointer fill="none" stroke="${ice}" stroke-width="2"/>
 <path data-pointer fill="none" stroke="${gold}" stroke-width="2"/>` +
    label(120, 166, t('Piston', 'පිස්ටනය')) +
    label(520, 248, t('Connecting rod', 'සබැඳුම් දණ්ඩ'), gold) +
    line('M212 339H261', blue, 2) +
    label(126, 346, t('Crankshaft', 'දඟර අක්ෂය'), blue)
  );
}
export function turn(svg, deg) {
  const { x, y, pin, stage } = position(deg);
  const set = (sel, attrs) => {
    const el = svg.querySelector(sel);
    for (const k in attrs) el.setAttribute(k, attrs[k]);
  };
  set('[data-piston]', { transform: `translate(0 ${pin - 6})` });
  set('[data-link]', { y1: pin, x2: x, y2: y });
  set('[data-crank]', { x2: x, y2: y });
  set('[data-joint]', { transform: `translate(${x} ${y})` });
  set('[data-gas]', { height: pin - 104, fill: [blue, teal, red, '#bac4d0'][stage] });
  set('[data-fire]', { opacity: deg >= 345 && deg <= 403 ? 1 : 0 });
  const lift = 15 * Math.sin(((deg % 180) * Math.PI) / 180);
  svg
    .querySelectorAll('[data-valve]')
    .forEach((v, i) => v.setAttribute('transform', `translate(0 ${stage === i * 3 ? lift : 0})`));

  // Follow the open valve only. The chamber is sealed during compression and power.
  const stream = svg.querySelector('[data-stream]');
  stream.setAttribute('opacity', stage === 0 || stage === 3 ? Math.min(1, lift / 5) : 0);
  Array.from(stream.children).forEach((bubble, k) => {
    const d = (deg * 2 + 25 * k) % 150;
    const x = stage === 0 ? Math.min(269, 173 + d) : Math.max(371, 317 + d);
    const y = stage === 0 ? 40 + Math.max(0, d - 96) : 40 + Math.max(0, 54 - d);
    bubble.setAttribute('transform', `translate(${x} ${y})`);
  });
  set('[data-burn]', { opacity: stage === 2 ? 1 : 0, transform: `translate(0 ${pin - 56})` });
  const [a, b] = svg.querySelectorAll('[data-pointer]');
  a.setAttribute('d', `M167 179H194L249 ${pin + 8}`);
  b.setAttribute('d', `M495 260H452L${(x + 320) / 2} ${(pin + y) / 2}`);
}
function wheel(x) {
  return (
    dot(x, 283, 53, 'url(#et-tyre)') +
    dot(x, 283, 38, 'url(#et-rim)') +
    dot(x, 283, 30, dark) +
    `<g class="thSpin" style="transform-origin:${x}px 283px">${repeat(5, (i) => `<path d="M${x} 283v-24" stroke="${ice}" stroke-width="7" transform="rotate(${i * 72} ${x} 283)"/>`)}</g>` +
    dot(x, 283, 11, gold)
  );
}
function vehicle(t, type, i) {
  const bus = type && i === 1,
    truck = type && i === 2;
  const road =
    '<ellipse cx="320" cy="334" rx="264" ry="12" fill="#081928" opacity=".68"/>' +
    line('M32 339H608', '#7fa6bf') +
    line('M52 356H185M276 356H407M468 356H588', '#537591', 5);
  let art;
  if (bus)
    art =
      rect(42, 80, 551, 201, red, 22) +
      rect(42, 192, 550, 56, ice, 0) +
      repeat(7, (k) => rect(55 + k * 76, 97, 67, 76, 'url(#et-glass)')) +
      rect(383, 94, 68, 187, dark) +
      rect(390, 101, 25, 126, blue) +
      rect(420, 101, 25, 126, blue);
  else if (truck)
    art =
      rect(49, 75, 355, 171, '#7397ac') +
      repeat(12, (k) => rect(60 + 28 * k, 86, 10, 148, '#96b5c8')) +
      rect(52, 249, 536, 30, dark) +
      line('M425 250V99H527L579 180V258H425Z', gold, 9, gold) +
      line('M445 117H515L554 176H445Z', dark, 6, 'url(#et-glass)');
  else
    art =
      line(
        'M45 265V196L143 171L212 102Q221 93 245 93H356Q378 93 392 105L476 174L554 190Q594 199 594 239V270H45Z',
        ice,
        6,
        'url(#et-body)',
      ) +
      line('M178 170L234 112H297V170ZM317 112H361L440 170H317Z', '#83bcdd', 4, 'url(#et-glass)') +
      line('M68 182H477L550 197M190 261H447', '#688ca2', 2) +
      rect(564, 204, 30, 17, gold) +
      rect(45, 204, 21, 24, red);
  art = road + art + wheel(145) + wheel(498) + (truck ? wheel(258) : '');
  if (type)
    return (
      art +
      label(
        320,
        48,
        [t('Passengers', 'මගීන්'), t('Public transport', 'පොදු ප්‍රවාහනය'), t('Goods', 'භාණ්ඩ')][i],
        gold,
      )
    );
  const fuel = i === 0 || i === 2,
    electric = i !== 0,
    regen = i === 3;
  if (fuel)
    art +=
      rect(79, 186, 87, 38, red, 8) +
      label(117, 62, t('Fuel', 'ඉන්ධන'), red) +
      line('M117 75V182', red, 2) +
      rect(399, 186, 80, 39, red) +
      repeat(3, (k) => rect(407 + 24 * k, 180, 14, 10, gold)) +
      label(487, 62, t('Engine', 'එන්ජිම'), red) +
      line('M487 75V133L437 183', red, 2) +
      flow('M166 204H398M479 204H498V269', gold) +
      line('M361 193l14 11-14 11', gold, 4);
  if (electric)
    art +=
      rect(215, 236, 146, 44, teal, 7) +
      repeat(6, (k) => rect(222 + k * 23, 242, 17, 32, dark, 2)) +
      label(278, 320, t('Battery', 'බැටරිය'), teal) +
      line('M279 283V298', teal, 2) +
      dot(406, 257, 29, teal) +
      dot(406, 257, 18, dark) +
      label(406, 264, 'M', teal) +
      label(429, 389, regen ? t('Generator', 'ජනකය') : t('Motor', 'මෝටරය'), teal) +
      line('M406 288V363', teal, 2) +
      flow(regen ? 'M497 283L435 257M377 257H359' : 'M359 257H377M435 257L497 283', teal) +
      line(regen ? 'M465 258l-14 6 6 14' : 'M461 256l7 15-15 5', teal, 4);
  return art;
}
function building(t, tech, i) {
  const base = rect(54, 349, 532, 24, '#b58661') + rect(38, 336, 564, 15, '#e6c494');
  if (tech && i === 1) {
    const unit = (x, y) =>
      rect(x, y, 209, 103, ice, 5) +
      rect(x + 15, y + 24, 80, 53, 'url(#et-glass)') +
      rect(x + 114, y + 20, 65, 83, '#4d7291') +
      rect(x, y, 209, 9, red);
    return (
      base +
      unit(107, 231) +
      unit(322, 231) +
      unit(322, 67) +
      line('M323 67L426 20L531 67', gold) +
      down(427, 175) +
      label(195, 126, t('Module', 'මොඩියුලය'), gold) +
      line('M258 122H320', gold)
    );
  }
  if (tech && i === 2)
    return (
      base +
      repeat(11, (k) => rect(99, 316 - k * 19, 439, 17, k % 2 ? ice : '#83aac0', 8)) +
      rect(99, 107, 247, 17, gold, 8) +
      rect(313, 20, 67, 60, teal) +
      line('M313 77L338 107H355L380 77Z', ice, 2, ice) +
      label(198, 55, t('Nozzle', 'තුණ්ඩය')) +
      line('M255 49H312', ice, 2) +
      rect(378, 241, 120, 46, dark, 12) +
      label(437, 272, t('Layers', 'ස්තර'))
    );
  let art =
    base +
    rect(178, 161, 281, 142, '#305570') +
    rect(111, 126, 418, 31, tech || i === 0 ? gold : ice) +
    line('M92 127L320 32L548 127Z', red, 12, 'url(#et-roof)') +
    rect(246, 189, 148, 112, 'url(#et-glass)') +
    rect(317, 244, 6, 57, ice) +
    rect(246, 241, 148, 6, ice);
  for (const x of [160, 480]) {
    art +=
      rect(x - 21, 157, 42, 151, i === 1 ? gold : 'url(#et-steel)') +
      rect(x - 67, 307, 134, 29, i === 2 ? gold : 'url(#et-rim)');
    if (!tech)
      art +=
        '<g data-load>' +
        down(x, i === 0 ? 64 : i === 1 ? 201 : 321, i === 2 ? teal : gold) +
        '</g>';
  }
  if (tech)
    art +=
      line('M62 204H220V89H558', teal, 12) +
      '<circle cx="220" cy="141" r="31" fill="none" stroke="#ff624c" stroke-width="7"/>' +
      label(358, 176, t('Clash', 'ගැටුම'), red) +
      line('M250 149L300 170', red);
  else
    art +=
      label(
        320,
        221,
        [t('Beam', 'බාල්කය'), t('Column', 'කණුව'), t('Footing', 'අත්තිවාරම')][i],
        gold,
      ) + line(['M320 193V155', 'M258 212H178', 'M320 229L214 315'][i], gold);
  return art;
}
export function diagram(kind, i, t) {
  if (kind === 'cycle' || kind === 'ignition')
    return finishes + engine(t, kind === 'ignition' && i === 1);
  if (kind === 'drive' || kind === 'types') return finishes + vehicle(t, kind === 'types', i);
  return finishes + building(t, kind === 'tech', i);
}
