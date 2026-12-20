import { acidity, gravity, juice, cabbage, activity, heat, records } from './food-course.js';
import { frameIndex, graphValue } from './food-model.js';
export function foodView(id, n, v, t, course, p = 1) {
  const pair = (name, value) => '<span>' + name + '<b>' + value + '</b></span>';
  const show = (content) => ({ title: course.steps[n].label, content });
  const rows = (values) => show(values.map((a, i) => pair('ABC'[i], a)).join(''));
  if (id === 23) {
    if (n <= 1) {
      const reading = 1.2 + (n === 0 ? v - 1.2 : v) * p;
      const y = 6 + 20 * (reading - 1.2);
      const scale = Array.from(
        { length: 31 },
        (_, i) => '<path d="M7 ' + (6 + i * 2) + ' h' + (i % 5 ? 6 : 12) + '" stroke="#254961"/>',
      ).join('');
      return show(
        '<svg viewBox="0 0 52 72" width="52" height="72" aria-hidden="true"><rect x="20" y="' +
          y +
          '" width="15" height="' +
          (68 - y) +
          '" fill="#6ed0e7"/>' +
          scale +
          '<path d="M20 ' +
          (y - 2) +
          'q7.5 4 15 0" stroke="#13766d" fill="none"/><path d="M35 ' +
          y +
          ' h14" stroke="#be4322" stroke-width="2"/></svg>' +
          pair(t('Initial', 'මුලින්'), '1.2 mL') +
          pair(t('Reading', 'පාඨාංකය'), reading.toFixed(1) + ' mL') +
          (n === 1 ? pair(t('Final', 'අවසානය'), '2.6 mL') : ''),
      );
    }
    return rows(acidity.map((a) => a.toFixed(2) + '%'));
  }
  if (id === 24) {
    if (n === 0 || n === 1)
      return rows(gravity.map((g) => Math.round(1000 * (g - 1)) + ' · 20 °C'));
    if (n === 2) return show(pair('C', 32) + pair(t('Your value', 'ඔබේ අගය'), v.toFixed(3)));
    return rows(gravity.map((g) => g.toFixed(3)));
  }
  if (id === 25) return rows(juice.map((s) => 'pH ' + s.ph + '<br>' + s.brix + ' °Bx'));
  if (id === 26 || id === 28) {
    const values = id === 26 ? cabbage : heat;
    const frame = frameIndex(id, n, v, p);
    const y = (a) =>
      51 - (34 * (a - Math.min(...values))) / (Math.max(...values) - Math.min(...values));
    const x = (i) => 12 + (i * 122) / (values.length - 1);
    const value = graphValue(values, frame);
    const chart = `<svg viewBox="0 0 148 74" width="148" height="70" style="width:min(41%,148px)" aria-hidden="true"><path d="M5 6V55H143" stroke="#728c99" fill="none"/>
 <polyline points="${values.map((a, i) => x(i) + ',' + y(a)).join(' ')}" fill="none" stroke="#087e75" stroke-width="3"/>
 ${values.map((a, i) => `<circle cx="${x(i)}" cy="${y(a)}" r="3" fill="#23526a"/><text x="${x(i)}" y="69" text-anchor="middle" font-size="12" fill="#24455a">${i + 1}</text>`).join('')}
 <circle cx="${x(frame - 1)}" cy="${y(value)}" r="5" fill="#e26132" stroke="white"/></svg>`;
    return show(
      chart +
        pair(
          t('Record', 'වාර්තාව'),
          Number.isInteger(frame) ? frame : Math.floor(frame) + ' → ' + Math.ceil(frame),
        ) +
        (id === 26
          ? pair('pH', value.toFixed(1))
          : pair(t('Level', 'මට්ටම'), Math.round(value) + ' / 5')),
    );
  }
  if (id === 27) {
    if (n < 2)
      return show(
        pair(t('Warm', 'උණුසුම්'), n === 0 && p === 1 ? '9' : '—') +
          pair(t('Basket', 'බඳුන'), n === 0 || p < 0.5 ? '←' : '→') +
          pair(t('Cool', 'සිසිල්'), n === 1 && p === 1 ? '9' : '—'),
      );
    return rows(activity);
  }
  if (id === 29) {
    if (n === 3)
      return show(
        pair(t('Filled', 'පිරුණු'), '420 g') +
          pair(t('Empty', 'හිස්'), '120 g') +
          pair(t('Net', 'ශුද්ධ'), v + ' g'),
      );
    return show(
      pair(t('Sisu Dairy', 'සිසු කිරි නිෂ්පාදන'), t('Flavoured milk', 'රස කළ කිරි')) +
        pair('M07', n ? (n === 1 ? v : 500) + ' mL' : '—') +
        (n === 2 ? pair(t('Dates', 'දින'), v === 1 ? 'MFD · EXP' : '? · ?') : ''),
    );
  }
  if (n === 3)
    return show(pair(t('Reference', 'සම්මතය'), 'A · B') + pair(t('New sample', 'නව නියැදිය'), 'C'));
  if (n === 2)
    return show(
      pair(t('Total', 'මුළු බර'), '250 g') +
        pair(t('Declared', 'සඳහන් කළ'), 250 - v + ' g') +
        pair(t('Other', 'වෙනත්'), v + ' g'),
    );
  return rows(records.map((a, i) => (n === 1 && i === 0 ? 100 - v : a) + '%'));
}
