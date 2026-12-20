import { chamber, penRadius } from './poultry-course.js';
import { wallHeight, meshHeight, diameter, flock } from './poultry-model.js';

export function poultryView(id, n, v, t, course, p = 1) {
  const pair = (label, value) => '<span>' + label + '<b>' + value + '</b></span>';
  const show = (content) => ({ title: course.steps[n].label, content });
  const cm = (x) => Math.round(x) + ' cm';
  if (n === 1)
    return show(
      pair(t('Parts', 'කොටස්'), 'A · B · C') + pair(t('Selected', 'තේරීම'), 'ABC'[v] ?? '—'),
    );
  if (id === 21) {
    if (n === 0)
      return show(
        pair(t('Base', 'පතුල'), chamber.side + ' × ' + cm(chamber.side)) +
          pair(t('Height', 'උස'), cm(wallHeight(v, p))),
      );
    if (n === 2)
      return show(
        pair(t('Wall', 'බිත්තිය'), cm(chamber.height)) +
          pair(t('Gap below mesh', 'දැල යට ඉඩ'), cm(meshHeight(v, p))),
      );
    if (n === 3)
      return show(
        pair(t('Lid', 'පියන'), p === 1 ? t('Closed', 'වසා ඇත') : t('Closing', 'වැසෙමින්')) +
          pair(t('View', 'දසුන'), t('Cutaway', 'හරස්කඩ')),
      );
    const cooling = v === 1;
    const delta = cooling ? 1 - p : p;
    const x = 5 + (cooling ? 1 + p : p) * 35,
      y = 40 - delta * 31;
    return show(
      `<svg viewBox="0 0 80 52" width="80" height="52" aria-hidden="true">
      <path d="M5 40H75" stroke="#3d6f7b" stroke-dasharray="4 3"/>
      <path d="M5 40L${cooling ? '40 9' : x + ' ' + y}" stroke="#da4825" stroke-width="3"/>
      ${cooling ? `<path d="M40 9L${x} ${y}" stroke="#13796c" stroke-width="3"/>` : ''}
      <circle cx="${x}" cy="${y}" r="4" fill="${cooling ? '#13796c' : '#da4825'}"/></svg>` +
        pair(t('Heater', 'තාපකය'), cooling ? t('Off', 'අක්‍රියයි') : t('On', 'සක්‍රියයි')) +
        pair(t('Difference', 'වෙනස'), (delta > 0 ? '+' : '') + (delta * 2).toFixed(1) + ' °C'),
    );
  }
  if (n === 0)
    return show(
      pair(t('Target radius', 'අදාළ අරය'), cm(penRadius)) +
        pair(t('Diameter', 'විෂ්කම්භය'), cm(diameter(v, p))),
    );
  const points = flock(n, v, p);
  const inside = points.filter((c) => c.inside).length;
  const overview =
    '<svg width="66" height="66" viewBox="-26 -26 52 52" aria-hidden="true"><circle r="24" stroke="#25726b" fill="#fff3d8"/><circle r="12.8" fill="none" stroke="#9f7340" stroke-dasharray="2 2"/>' +
    points
      .map(
        ({ x, z, inside }) =>
          '<circle r="1.55" cx="' +
          10 * x +
          '" cy="' +
          10 * z +
          '" fill="' +
          (inside ? '#9b4b0a' : '#145861') +
          '"/>',
      )
      .join('') +
    '</svg>';
  return show(
    overview +
      pair(t('Inside', 'ඇතුළත'), inside) +
      pair(t('Outside', 'පිටත'), points.length - inside) +
      pair(t('Total', 'එකතුව'), points.length),
  );
}
