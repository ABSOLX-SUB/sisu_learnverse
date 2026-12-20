import { samples, mangoReadings, colourBatch, jamRange } from './crop-course.js';
import { progressValue } from './crop-model.js';
function lens(value, zero) {
  const ticks = zero ? 8 : 16;
  const edge = zero ? 10 + (4 - value) * 8 : 10 + (32 - value) * 2;
  const lines = Array.from({ length: ticks + 1 }, (_, i) => {
    const y = 10 + (64 * i) / ticks;
    const major = i % (zero ? 2 : 4) === 0;
    return (
      '<path d="M30 ' +
      y +
      'h' +
      (major ? 23 : 12) +
      '" stroke="#16394b"/>' +
      (major
        ? '<text x="26" y="' +
          (y + 3) +
          '" text-anchor="end" fill="#143345" font-size="10">' +
          (zero ? 4 - i : 32 - 2 * i) +
          '</text>'
        : '')
    );
  }).join('');
  return `<svg viewBox="0 0 82 84" width="82" height="76" aria-hidden="true"><rect x="2" y="1" width="75" height="82" rx="8" fill="#fff" stroke="#305165"/><rect x="5" y="4" width="69" height="${edge - 4}" rx="4" fill="#8fd7ed"/>${lines}<path d="M29 ${edge}H76" stroke="#b14415" stroke-width="2"/></svg>`;
}
export function cropView(id, n, v, t, course, p = 1) {
  const step = course.steps[n];
  const pair = (a, b) => '<span>' + a + '<b>' + b + '</b></span>';
  const show = (content) => ({ title: step.label, content });
  const rows = (list) => show(list.map((x, i) => pair('ABC'[i], x)).join(''));
  if (step.tools) {
    if (v < 0)
      return show(
        pair(
          t('Test each sample', 'සෑම නියැදියක්ම මනින්න'),
          t('Choose a cell in the table', 'වගුවේ කොටුවක් තෝරන්න'),
        ),
      );
    const i = Math.floor(v / step.tools.length),
      k = v % step.tools.length;
    const reading = step.rows[i][k];
    return show(
      (id === 32 ? lens(reading * p, false) : '') +
        pair(t('Sample', 'නියැදිය'), 'ABC'[i]) +
        pair(step.tools[k], reading),
    );
  }
  if (id === 31) {
    if (n === 2) return rows(samples.map((s) => s.firmness + ' N'));
    if (n === 3) return rows(samples.map((s) => s.brix + ' °Bx · ' + s.firmness + ' N'));
    if (n === 4)
      return show(
        pair(t('Yellow', 'කහ'), colourBatch.filter(Boolean).length) +
          pair(t('Total', 'මුළු ගණන'), colourBatch.length) +
          pair(t('Selected', 'තේරීම'), Math.round((v * p) / 5) + ' / 20'),
      );
  }
  if (id === 32) {
    if (n === 0)
      return show(pair(t('Left', 'වම'), '0–32 °Bx') + pair(t('Right', 'දකුණ'), '42–72 °Bx'));
    if (n === 1) {
      const value = progressValue(3, v, p);
      return show(
        lens(value, true) +
          pair(t('Water', 'ජලය'), Math.round(value) + ' °Bx') +
          pair(t('Target', 'ඉලක්කය'), '0 °Bx'),
      );
    }
    if (n === 3)
      return show(
        pair(t('Readings', 'පාඨාංක'), mangoReadings.join(' · ')) +
          pair(t('Mean line', 'මධ්‍යන්‍ය රේඛාව'), v + ' °Bx'),
      );
    return show(
      pair(t('Range', 'පරාසය'), jamRange.join('–') + ' °Bx') +
        pair('A · B · C', mangoReadings.join(' · ')),
    );
  }
  if (id === 38) {
    if (n === 1)
      return show(
        pair(t('Source', 'ප්‍රභවය'), t('Papaya', 'පැපොල්')) + pair(t('Jar', 'බඳුන'), 'A'),
      );
    if (n === 3)
      return show(
        pair(t('Empty', 'හිස්'), '45 g') +
          pair(t('Filled', 'පිරුණු'), '125 g') +
          pair(t('Net', 'ශුද්ධ'), v + ' g'),
      );
    if (n === 4)
      return show(pair('A', t('Milky', 'කිරි පැහැති')) + pair('B', t('Translucent', 'පාරභාසක')));
  }
  return show(
    pair(t('Parts', 'කොටස්'), 'A · B · C') + pair(t('Selected', 'තේරීම'), 'ABC'[v] ?? '—'),
  );
}
