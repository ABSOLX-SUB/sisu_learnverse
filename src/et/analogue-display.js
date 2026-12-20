import { threshold, probes, drops, diodePairs } from './analogue.js';
import { readings } from './analogue-state.js';

const cyan = '#69edd3',
  amber = '#ffce69',
  pale = '#bfd6e6',
  white = '#f6fbff';
const label = (x, y, text, c = white, size = 25) =>
  `<text x="${x}" y="${y}" fill="${c}" font-size="${size}" text-anchor="middle">${text}</text>`;
const box = (x, y, w, h, c = '#22445e') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${c}"/>`;
const path = (d, c, w = 3) =>
  `<path d="${d}" stroke="${c}" stroke-width="${w}" fill="none" stroke-linejoin="round"/>`;
function scope(wave, base, scale, inputHeight = 0) {
  const trace = (fn, y, k, c) =>
    path(
      Array.from(
        { length: 201 },
        (_, i) => `${i ? 'L' : 'M'}${20 + 1.8 * i} ${(y - k * fn(i / 100)).toFixed(2)}`,
      ).join(''),
      c,
      4,
    );
  return (
    box(12, 12, 376, 156, '#0b2135') +
    Array.from({ length: 9 }, (_, i) => path(`M${20 + i * 45} 18v144`, '#254156', 1)).join('') +
    [30, 60, 90, 120, 150].map((y) => path(`M20 ${y}h360`, '#254156', 1)).join('') +
    (inputHeight ? trace((x) => Math.sin(2 * Math.PI * x), 90, inputHeight, amber) : '') +
    trace(wave, base, scale, cyan)
  );
}
export function analoguePanel(id, s, v, done, t) {
  const r = readings(id, s, v, done);
  let svg = '';
  const cells = (cols) =>
    cols
      .map(([name, reading, c], i) => {
        const width = 620 / cols.length,
          x = 10 + i * width;
        return (
          box(x + 4, 20, width - 8, 140) +
          label(x + width / 2, 69, name, pale, 23) +
          label(x + width / 2, 123, reading, c, 31)
        );
      })
      .join('');
  if (id === 43) {
    if (s === 0)
      svg =
        label(121, 49, t('Black', 'කළු'), pale) +
        label(519, 49, t('Red', 'රතු'), '#ff9e87') +
        path('M40 72H600', white) +
        box(218, 49, 204, 46, '#080f19') +
        box(370, 49, 20, 46, white) +
        label(115, 130, t('Anode', 'ඇනෝඩය')) +
        label(320, 148, t('Low Ω', 'අඩු Ω'), cyan) +
        label(519, 130, t('Cathode', 'කැතෝඩය'));
    else
      svg = cells(
        diodePairs.map((name, i) => [
          name,
          !r.tested(i) ? '—' : i === 0 && s < 3 ? t('Low Ω', 'අඩු Ω') : t('High Ω', 'වැඩි Ω'),
          i === 0 && s < 3 ? cyan : amber,
        ]),
      );
  } else if (id === 44) {
    svg =
      scope(r.wave, 151, 17) +
      label(510, 53, r.cap ? r.cap + ' µF' : '6 V RMS', amber, 29) +
      label(510, 98, r.cap ? t('Ripple ≈', 'රැලිති ≈') : '50 Hz', pale) +
      label(
        510,
        143,
        r.cap ? r.delta.toFixed(2) + ' Vpp' : s >= 2 ? '2 × 0.7 V' : t('Full wave', 'පූර්ණ තරංග'),
        cyan,
      );
  } else if (id === 45) {
    svg = cells([
      ['IN', r.vin + ' V', amber],
      ['7809', s === 2 ? '50 mA' : '+2 V', white],
      ['OUT', r.out + ' V', cyan],
    ]);
  } else if (id === 46) {
    svg = probes
      .map((name, i) => {
        const x = 10 + (i % 3) * 208,
          y = i < 3 ? 12 : 95;
        return (
          box(x, y, 198, 73) +
          label(x + 37, y + 46, name, pale) +
          label(
            x + 127,
            y + 46,
            !r.tested(i) ? '—' : drops[i] ? drops[i] + ' V' : 'OL',
            drops[i] ? cyan : amber,
          )
        );
      })
      .join('');
  } else if (id === 47) {
    svg = cells([
      ['IN', r.on ? '5 V' : '0 V', amber],
      ['LED', r.on ? t('On', 'දැල්වේ') : t('Off', 'නිවී ඇත'), r.on ? cyan : pale],
      ['VCE', r.on ? '0.2 V' : '≈ 5 V', white],
    ]);
  } else if (id === 49) {
    const x = (volts) => 58 + 400 * (volts - 4.85);
    svg =
      label(155, 43, t('Sensor', 'සංවේදකය') + '  ' + r.sensor.toFixed(1) + ' V', cyan) +
      label(476, 43, t('Reference', 'යොමුව') + '  5.6 V', amber) +
      box(58, 80, 524, 20) +
      box(58, 80, x(r.sensor) - 58, 20, cyan) +
      path(`M${x(threshold)} 62v56`, amber, 5) +
      label(
        320,
        152,
        s === 3
          ? t('5.5 V  ⇄  5.7 V', '5.5 V  ⇄  5.7 V')
          : r.sensor === threshold
            ? t('Boundary', 'සීමාව')
            : r.on
              ? 'V+ > V−'
              : 'V+ < V−',
        white,
        27,
      );
  } else if (id === 50 && s === 0) {
    svg =
      path('M20 94H76M175 94H305M305 146H248V168M422 120H611M496 120V29H397M269 29H223V94', pale, 4) +
      box(75, 74, 102, 40) +
      box(269, 10, 128, 40) +
      label(126, 103, 'Rin', amber) +
      label(333, 39, 'Rf', cyan) +
      path('M305 65L422 120 305 175Z', white, 4) +
      label(330, 105, '−') +
      label(330, 152, '+') +
      label(565, 99, 'OUT', cyan) +
      label(195, 164, '0 V', pale);
  } else if (id === 48 || id === 50) {
    const ce = id === 48;
    svg =
      scope(r.wave, 90, ce ? 59 : 390, ce ? r.input * 0.75 : 21) +
      label(510, 46, ce ? 'IN  ' + r.input + ' mVpp' : 'Rf  ' + r.rf + ' kΩ', amber, 24) +
      label(510, 95, ce ? (r.clipping ? '±1 V' : t('Output', 'ප්‍රතිදානය')) : 'Rin  10 kΩ', pale, 23) +
      label(
        510,
        142,
        ce ? r.output.toFixed(2) + ' Vpp' : s === 2 ? '20 mVpp × 10' : Math.round(r.output) + ' mVpp',
        cyan,
        26,
      );
  }
  return `<svg viewBox="0 0 640 180" font-weight="700" role="img" aria-label="${svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()}">${svg}</svg>`;
}
