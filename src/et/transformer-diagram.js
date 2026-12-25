import { live, ratio } from './transformer-state.js';

const mint = '#77f0cf',
  gold = '#ffcb70',
  pale = '#dfedf1';
const text = (x, y, str, color = pale, size = 23) =>
  `<text x="${x}" y="${y}" fill="${color}" style="font-size:${size}px">${str}</text>`;
const sheet = (title, body) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 940 474" role="img" aria-label="${title}" font-family="system-ui,sans-serif" text-anchor="middle" font-weight="650"><title>${title}</title><rect width="940" height="474" rx="22" fill="#0b242c"/>${body}</svg>`;
const path = (d, color = pale, w = 5) =>
  `<path d="${d}" fill="none" stroke="${color}" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>`;
function core(x, turns, id, on) {
  const coil = (side, n) =>
    Array.from({ length: n }, (_, i) =>
      path(
        'M' + (side * 67 - 26) + ' ' + (163 + (i * 139) / (n - 1)) + 'q28 10 52 0',
        '#f5a254',
        7,
      ),
    ).join('');
  return `<g transform="translate(${x} 0)" data-vn="${id}">
 <rect x="-67" y="123" width="134" height="218" rx="14" fill="none" stroke="#536f80" stroke-width="33"/>
 ${on ? `<rect x="-67" y="123" width="134" height="218" rx="14" fill="none" stroke="${mint}" stroke-width="5" stroke-dasharray="14 13"><animate attributeName="stroke-dashoffset" values="0;-62;0" dur="2s" repeatCount="indefinite"/></rect>` : ''}
 ${coil(-1, turns === 4 ? 12 : 3)}${coil(1, turns === 4 ? 3 : 12)}
 ${text(0, 66, id.toUpperCase() + '    ' + ratio(turns), gold, 30)}${text(0, 243, 'Φ', on ? mint : pale, 34)}
 </g>`;
}
export function circuit(s, t) {
  const r = live(s),
    color = s.power ? mint : '#8ca6ae';
  return sheet(
    t('Two transformer models', 'පරිණාමක ආකෘති දෙක'),
    `
 ${core(276, s.ratios[0], 't1', s.power)}${core(662, s.ratios[1], 't2', s.power)}
 ${path('M183 163H152 M110 163H65V201M65 263V302H183 M369 163H569 M369 302H569 M110 163L152 ' + (s.power ? 163 : 130), color)}
 <g data-vn="power"><circle cx="65" cy="232" r="34" fill="#193d46" stroke="${color}" stroke-width="5"/>${text(65, 244, '∿', color, 38)}</g>
 <g data-vn="load">${path('M755 163H792 M839 163H874V199 M874 265V302H755 M792 163L839 ' + (s.load ? 163 : 133), color)}
 <circle cx="874" cy="232" r="32" stroke="${gold}" stroke-width="5" fill="${r.watts ? gold : '#263e48'}"/>${path('M854 212L894 252M894 212L854 252', r.watts ? '#543718' : gold)}
 </g>
 ${text(102, 388, r.volts.toFixed(2) + ' V', mint, 29)}${text(469, 388, r.middle.toFixed(2) + ' V', gold, 29)}${text(836, 388, r.output.toFixed(2) + ' V', mint, 29)}
 ${text(102, 435, r.input.toFixed(2) + ' W')}${text(469, 435, s.load ? s.load + ' Ω' : t('No load', 'භාරයක් නැත'))}${text(836, 435, r.watts.toFixed(2) + ' W')}`,
  );
}

export function report(s, t) {
  const [a, b] = s.log;
  const title = 'ET 2.6.1   /   ' + t('Transformer losses', 'පරිණාමක හානි');
  const row = (y, values, color) =>
    values.map((v, i) => text([128, 344, 493, 660, 830][i], y, v, color, 24)).join('');
  const open = t('No load', 'භාර රහිත'),
    loaded = t('Lamp', 'පහන');
  const format = (name, r) => [
    name,
    r.middle.toFixed(2) + ' V',
    r.output.toFixed(2) + ' V',
    r.input.toFixed(2) + ' W',
    r.watts.toFixed(2) + ' W',
  ];
  const width = (830 * b.watts) / b.input;
  return sheet(
    title,
    text(470, 53, title, pale, 31) +
      text(470, 97, '12 V AC     /     T1   4 : 1      →      T2   1 : 4', gold) +
      row(160, [t('Test', 'පරීක්ෂාව'), 'V₁', 'V₂', 'Pᵢₙ', 'Pₒᵤₜ'], mint) +
      row(210, format(open, a), pale) +
      row(259, format(loaded, b), pale) +
      `<rect x="55" y="298" width="830" height="53" rx="9" fill="${gold}"/><rect x="55" y="298" width="${width}" height="53" rx="9" fill="${mint}"/>` +
      text(
        55 + width / 2,
        333,
        loaded + '   ' + b.watts.toFixed(1) + ' W    /    ' + b.efficiency.toFixed(0) + '%',
        '#0b242c',
      ) +
      text(885 - (830 - width) / 2, 333, b.loss.toFixed(1) + ' W', '#0b242c') +
      text(
        470,
        404,
        t('Loss', 'හානිය') +
          '   =   ' +
          t('Core', 'හරය') +
          '  ' +
          b.core.toFixed(1) +
          ' W   +   ' +
          t('Windings', 'එතුම්') +
          '  ' +
          b.copper.toFixed(1) +
          ' W',
        gold,
      ) +
      text(470, 446, t('Illustrative simulation', 'අතථ්‍ය ආකෘතිය'), pale, 18),
  );
}
