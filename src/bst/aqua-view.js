import { trackX } from './aqua-model.js';
export function aquaView(id, n, v, t, course, p = 1) {
  const pair = (key, val) => '<span>' + key + '<b>' + val + '</b></span>';
  const selected = () => pair(t('Selected', 'තේරීම'), 'ABC'[v] ?? '—');
  const show = (content) => ({ title: course.steps[n].label, content });
  if (id === 17) {
    if (n <= 2)
      return show(
        pair(t('Tank', 'ටැංකිය'), '40 × 20 × 20 cm') +
          pair(
            t('Level', 'මට්ටම'),
            (n === 1 ? 2 : Math.round(n === 0 ? v * p : 2 + (v - 2) * p)) + ' / 6',
          ) +
          (n === 1 ? selected() : ''),
      );
    return show(
      pair(t('Bag', 'බෑගය'), (n === 4 ? Math.round(23 + 4 * p) : 23) + ' °C') +
        pair(t('Tank', 'ටැංකිය'), '27 °C') +
        (n === 3 ? pair(t('Your estimate', 'ඔබේ අගය'), v + ' °C') : ''),
    );
  }
  if (id === 18) {
    if (n === 4) return show(pair(t('Trays', 'තැටි'), 'A · B · C') + selected());
    if (n === 0)
      return show(
        pair(t('Empty bowl', 'හිස් බඳුන'), '12 g') +
          pair(t('Display', 'පාඨාංකය'), p < 0.55 ? '12 g' : '0 g'),
      );
    const binder = n === 1 ? Math.round(v * p) : 10,
      other = n === 2 ? Math.round(v * p) : n === 3 ? 40 : 0;
    return show(
      pair(t('Binder', 'බන්ධකය'), binder + ' g') +
        pair(t('Other', 'අනෙක් ද්‍රව්‍ය'), other + ' g') +
        pair(t('Total', 'එකතුව'), binder + other + ' g'),
    );
  }
  if (id === 19) {
    if (n === 0) {
      const time = Math.round(v * p);
      const dots = trackX
        .map(
          (x, i) =>
            '<circle cx="' +
            (40 + 54 * x) +
            '" cy="' +
            (6 + i * 10) +
            '" r="' +
            (time === i ? 5 : 2.5) +
            '" fill="' +
            (time === i ? '#e4670c' : '#184860') +
            '"/>',
        )
        .join('');
      return show(
        '<svg width="80" height="72" viewBox="0 0 80 72" aria-hidden="true"><polyline points="' +
          trackX.map((x, i) => 40 + 54 * x + ',' + (6 + i * 10)).join(' ') +
          '" fill="none" stroke="#8da8b6" stroke-width="2"/>' +
          dots +
          '</svg>' +
          pair(t('Time', 'කාලය'), time + ' s') +
          pair(t('B · position', 'B · පිහිටීම'), Math.round(trackX[time] * 100) + ' mm'),
      );
    }
    if (n === 1) return show(pair(t('Still water', 'නිසල ජලය'), 'A · B · C') + selected());
    if (n === 2)
      return show(
        pair(t('Positions', 'ස්ථාන'), 7) +
          pair(t('Interval', 'පරතරය'), '1 s') +
          pair(t('Time', 'කාලය'), v + ' s'),
      );
    return show(['A', 'B', 'C'].map((k) => pair(k, '⟶')).join(''));
  }
  if (n === 0) return show(pair(t('Samples', 'සාම්පල'), 'A · B · C') + selected());
  if (n === 2)
    return show(
      pair(t('Base', 'පාදය'), t('Damp cotton', 'තෙත් පුළුන්')) +
        pair(t('Leaves', 'පත්‍ර'), t('Uncovered', 'විවෘතයි')),
    );
  const size = n === 1 ? 5 : 6,
    count = n === 4 ? 7 : Math.round(v * p);
  return show(
    pair(t('Bundles', 'මිටි'), count) +
      pair(t('Per bundle', 'මිටියකට'), size) +
      pair(t('Plants', 'පැළ'), count * size + ' / ' + (n === 1 ? 20 : 42)),
  );
}
