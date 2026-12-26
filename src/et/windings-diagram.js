import { reading, fitted, testing } from './windings-state.js';
export function diagram(s, t) {
  const on = testing(s),
    start = fitted(s),
    reveal = start || ['identify', 'cap'].includes(s.stage);
  const gold = '#ffca68',
    mint = '#68efcd';
  const label = (x, y, str, color = 'white', size = 25) =>
    '<text x="' +
    x +
    '" y="' +
    y +
    '" fill="' +
    color +
    '" font-size="' +
    size +
    '">' +
    str +
    '</text>';
  const rect = (x, y, w, h, color) =>
    '<rect x="' +
    x +
    '" y="' +
    y +
    '" width="' +
    w +
    '" height="' +
    h +
    '" rx="16" fill="' +
    color +
    '"/>';
  const wire = (path, col, width = 5) =>
    '<path d="' +
    path +
    '" fill="none" stroke="' +
    col +
    '" stroke-linecap="round" stroke-width="' +
    width +
    '"/>';
  const socket = (k, x, y) => {
    const idx = s.leads.indexOf(k);
    const fill = idx === 0 ? '#091219' : idx === 1 ? '#c43422' : '#233337';
    return (
      (reveal ? '<g>' : '<g data-vn="' + k + '">') +
      '<circle cx="' +
      x +
      '" cy="' +
      y +
      '" r="37" stroke="' +
      (idx >= 0 ? gold : '#a7bbb8') +
      '" stroke-width="5" fill="' +
      fill +
      '"/>' +
      label(x, y + 10, k, 'white', 31) +
      '</g>'
    );
  };
  let graphic = '';
  if (!reveal) {
    graphic =
      rect(152, 18, 416, 204, '#f5b43b') +
      rect(170, 34, 380, 171, '#202830') +
      rect(188, 50, 344, 94, on ? '#d9efc9' : '#9ba996') +
      label(
        360,
        116,
        on ? (s.leads.length === 2 ? reading(s.leads) : 'OL') : 'OFF',
        '#162e34',
        54,
      ) +
      '<g data-vn="ohm">' +
      rect(296, 153, 128, 45, '#405660') +
      label(360, 185, 'Ω', gold, 31) +
      '</g>';
    for (const [i, k] of [...'ABCD'].entries()) {
      const x = 96 + 176 * i,
        idx = s.leads.indexOf(k);
      if (idx >= 0)
        graphic += wire(
          'M' + (idx ? 490 : 230) + ' 191 Q' + x + ' 236 ' + x + ' 334',
          idx ? '#ff6b58' : '#070e14',
          10,
        );
      graphic += socket(k, x, 336);
    }
    graphic += label(360, 452, t('Isolated winding board', 'හුදකලා කළ එතුම් පුවරුව'), mint);
  } else {
    for (const [i, pair] of ['AB', 'CD'].entries()) {
      const y = 100 + i * 137,
        c = i ? mint : gold;
      let path = 'M82 ' + y + ' H245' + 'a22 26 0 0 1 44 0 '.repeat(5);
      if (i && start) path += ' H530 m0 -28 v56 m17 -56 v56 m0 -28 H638';
      else path += ' H638';
      const role = i
        ? start || s.stage === 'cap'
          ? t('Auxiliary', 'සහායක')
          : '?'
        : t('Main', 'ප්‍රධාන');
      graphic +=
        '<g ' +
        (s.stage === 'cap' ? 'data-vn="' + pair + '"' : '') +
        '>' +
        rect(18, y - 76, 684, 124, '#203e48') +
        label(360, y - 39, role + '   ·   ' + reading(pair), c) +
        wire(path, c) +
        socket(pair[0], 82, y) +
        socket(pair[1], 638, y) +
        '</g>';
    }
    if (start) {
      graphic += wire('M65 389H421', '#779192', 2);
      for (const i of [0, 1]) {
        let path = '';
        for (let j = 0; j <= 180; j++)
          path +=
            (j ? 'L' : 'M') +
            (65 + 2 * j) +
            ' ' +
            (389 - 52 * Math.sin((j * Math.PI) / 60 + (i * Math.PI) / 2)).toFixed(2);
        graphic += wire(path, i ? mint : gold);
      }
      graphic +=
        '<g class="wdCursor"><path d="M0 319V456" stroke="#ffffff80" stroke-width="3"/><circle r="9" fill="' +
        gold +
        '" stroke="#132d33" stroke-width="3"/><circle r="9" fill="' +
        mint +
        '" stroke="#132d33" stroke-width="3"/></g>';
      graphic += label(243, 489, t('Current over time', 'කාලය සමඟ ධාරාව'), 'white', 23);
      graphic +=
        '<g transform="translate(564,391)"><circle r="89" fill="#09252d" stroke="#88a8ad" stroke-width="9"/><g class="wdRotor">' +
        Array.from(
          { length: 12 },
          (_, i) =>
            '<path transform="rotate(' +
            i * 30 +
            ')" d="M0 -77v' +
            (i ? 16 : 45) +
            '" stroke="' +
            (i ? '#849699' : gold) +
            '" stroke-width="' +
            (i ? 5 : 17) +
            '"/>',
        ).join('') +
        '</g><circle r="23" fill="#aec3c6"/></g>';
    } else
      graphic += label(
        360,
        382,
        s.stage === 'cap'
          ? t('Select a winding for   ─┤├─', 'ධාරිත්‍රකයට එතුම තෝරන්න   ─┤├─')
          : t('Motor data • 1~', 'මෝටර් දත්ත • 1~'),
      );
  }
  return '<svg viewBox="0 0 720 510" aria-hidden="true">' + graphic + '</svg>';
}
