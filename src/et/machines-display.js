import { pairs, resistance, speed, rotation, orders, loads } from './machines.js';

const mint = '#65ecd0',
  gold = '#ffd068',
  white = '#f3f9ff',
  muted = '#b6d0df';
const label = (x, y, text, color = white, size = 26) =>
  `<text x="${x}" y="${y}" fill="${color}" font-size="${size}" text-anchor="middle">${text}</text>`;
const rect = (x, y, w, h, color = '#23435d') =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="9" fill="${color}"/>`;
export function direction(bits, t) {
  return rotation(bits) > 0 ? t('Clockwise', 'දක්ෂිණාවර්ත') : t('Anticlockwise', 'වාමාවර්ත');
}
export function machinePanel(id, step, value, done, t, still) {
  let svg = '';
  if (id === 36) {
    svg = pairs
      .map((pair, i) => {
        const read = step > 0 || done.includes(i);
        const x = 11 + 208 * (i % 3),
          y = i < 3 ? 13 : 95;
        return (
          rect(x, y, 198, 72) +
          label(x + 37, y + 45, pair, muted, 25) +
          label(
            x + 127,
            y + 45,
            !read ? '—' : resistance[i] ? resistance[i] + ' Ω' : t('Open', 'විවෘත'),
            read ? (resistance[i] ? mint : gold) : muted,
          )
        );
      })
      .join('');
  } else if (id === 37 || id === 41) {
    const bits = step >= 3 ? (id === 37 ? 3 : 1) : value;
    const forward = rotation(bits) > 0;
    svg =
      `<g transform="translate(100 90)"><circle r="67" stroke="#547894" stroke-width="8" fill="#1b3b53"/><g class="${still ? '' : 'emSpin'}" style="animation-direction:${forward ? 'normal' : 'reverse'}"><path d="M-50 0H50 M0 -50V50" stroke="#608497" stroke-width="11" stroke-linecap="round"/><circle cy="-50" r="11" fill="${gold}"/></g><circle r="15" fill="${white}"/></g>` +
      label(267, 76, (id === 37 ? 'M' : 'F') + '  ' + (bits & 1 ? '−' : '+'), mint, 35) +
      label(387, 76, 'A  ' + (bits & 2 ? '−' : '+'), mint, 35) +
      label(543, 115, forward ? '↻' : '↺', gold, 80) +
      label(330, 133, direction(bits, t), white, 30);
  } else if (id === 38) {
    const order = orders[step] || orders[0];
    svg = '<path d="M20 94H620" stroke="#668696" stroke-width="2"/>';
    for (const [i, phase] of [...order].entries()) {
      const peak = 120 + i * 200,
        color = ['#ff9373', gold, mint]['ABC'.indexOf(phase)];
      const points = Array.from({ length: 121 }, (_, j) =>
        [20 + 5 * j, (94 - 45 * Math.cos(((20 + 5 * j - peak) * Math.PI) / 300)).toFixed(1)].join(','),
      );
      svg +=
        `<polyline points="${points.join(' ')}" stroke="${color}" stroke-width="4" fill="none"/><circle cx="${peak}" cy="49" r="6" fill="${color}"/>` +
        label(peak, 34, phase, color);
    }
    svg += label(
      320,
      171,
      step < 3 ? t('Time →', 'කාලය →') : t('50 Hz   ·   4 poles', '50 Hz   ·   ධ්‍රැව 4'),
      muted,
      23,
    );
  } else if (id === 39) {
    const amps = step === 1 ? value : step === 0 ? 0.12 : 0.2;
    for (let i = 0; i < 3; i++) {
      const x = 100 + i * 143,
        y = 26 + i * 50;
      svg +=
        `<path d="M100 ${y}H386M${x} 26V126" stroke="#40637c" stroke-width="2"/>` +
        label(50, y + 9, 2100 - i * 100, muted, 23) +
        label(x, 162, (0.12 + 0.04 * i).toFixed(2), muted, 23);
    }
    svg +=
      `<path d="M100 26L386 126" stroke="${mint}" stroke-width="5"/><circle cx="${100 + (amps - 0.12) * 3575}" cy="${26 + (2100 - speed(amps)) / 2}" r="10" fill="${gold}"/>` +
      label(522, 76, amps.toFixed(2) + ' A', gold, 32) +
      label(522, 122, speed(amps) + ' rpm', white, 30);
  } else if (id === 40) {
    const load = loads[step < 3 ? 0 : 1];
    svg =
      label(320, 52, t('Drive   →   Generator   →   Load', 'ධාවකය   →   ජනකය   →   භාරය'), muted) +
      (step === 0
        ? label(320, 126, t('Open circuit', 'විවෘත පරිපථය'), gold, 34)
        : rect(36, 81, 262, 72) +
          rect(342, 81, 262, 72) +
          label(167, 130, load.ohms + ' Ω', gold, 34) +
          label(473, 130, load.volts + ' V', mint, 34));
  } else if (id === 42) {
    if (step < 2)
      svg =
        label(320, 53, t('Ideal voltage ratios', 'පරිපූර්ණ වෝල්ටීයතා අනුපාත'), muted) +
        label(77, 126, '12 V', mint, 32) +
        label(198, 126, '→ 4∶1 →', gold) +
        label(320, 126, step ? '3 V' : '?', white, 32) +
        label(442, 126, '→ 1∶4 →', gold) +
        label(558, 126, '?', white, 32);
    else
      svg =
        label(112, 58, t('Input', 'ආදානය'), muted) +
        label(112, 137, t('Output', 'ප්‍රතිදානය'), muted) +
        rect(200, 35, 293, 23, mint) +
        rect(200, 114, 293, 23) +
        rect(200, 114, 293 * 0.81, 23, gold) +
        label(565, 58, '10 W', mint, 30) +
        label(565, 137, '8.1 W', gold, 30);
  }
  return `<svg viewBox="0 0 640 180" font-weight="700" role="img" aria-label="${svg
    .replace(/<[^>]*>/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()}">${svg}</svg>`;
}
