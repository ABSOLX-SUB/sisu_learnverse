export function gardenView(id, n, v, t, course) {
  const q = course.steps[n];
  const show = (...pairs) => ({
    title: q.label,
    content: pairs
      .map(([label, value]) => '<span>' + label + '<b>' + value + '</b></span>')
      .join(''),
  });
  if (q.marked)
    return show(
      [t('Inspect', 'පරීක්ෂා කරන්න'), 'A · B · C'],
      [t('Selected', 'තේරීම'), v < 0 ? '—' : 'ABC'[v]],
    );
  if (id === 42) {
    if (n === 2)
      return show(
        [t('Charcoal', 'අඟුරු'), v],
        [t('Tile', 'උළු කැට'), 6 - v],
        [t('Total', 'එකතුව'), 6],
      );
    if (n === 3)
      return show([t('Filled', 'පිරවූ ප්‍රමාණය'), v + ' / 6'], [t('Remaining', 'ඉතිරිය'), 6 - v]);
    return show([t('Pot diameter', 'බඳුනේ විෂ්කම්භය'), '15 cm'], [t('Medium', 'මාධ්‍යය'), '1 ∶ 1']);
  }
  if (id === 43) {
    if (n === 2)
      return show(
        [t('Initial', 'ආරම්භය'), '35 cm'],
        [t('Cut', 'කැපුම'), v + ' cm'],
        [t('Remaining', 'ඉතිරිය'), 35 - v + ' cm'],
      );
    if (n === 3)
      return show(
        [t('Initial', 'ආරම්භය'), '200 g'],
        [t('Measured', 'මිනුම'), '190 g'],
        [t('Your estimate', 'ඔබේ ඇස්තමේන්තුව'), 200 - 2 * v + ' g'],
      );
    return show(
      [t('Batch', 'තොගය'), t('Cut foliage', 'කැපූ පත්‍ර')],
      [t('Stage', 'අවස්ථාව'), n === 1 ? t('Rinse', 'සේදීම') : t('Packing', 'ඇසිරීම')],
    );
  }
  if (id === 44) {
    if (n === 3)
      return show(
        [t('Order', 'ඇණවුම'), 15],
        [t('Per carton', 'පෙට්ටියකට'), 5],
        [t('Capacity', 'ධාරිතාව'), v * 5],
      );
    if (n === 4) return show([t('Carton', 'පෙට්ටිය'), '70 × 25 × 15 cm'], [t('Flowers', 'මල්'), 5]);
    return show(
      [t('Flower', 'මල'), t('Anthurium', 'ඇන්තූරියම්')],
      [t('Part', 'කොටස'), t('Stem base', 'නටුවේ පාදය')],
    );
  }
  if (id === 45) {
    const height = n === 2 ? v : 16;
    return n === 1
      ? show([t('Container', 'බඳුන'), t('Low bowl', 'පහත් බඳුන')], [t('Base', 'පාදම'), '8 cm'])
      : show(
          [t('Base', 'පාදම'), '8 cm'],
          [t('Above rim', 'ගැට්ටට ඉහළින්'), height + ' cm'],
          [t('Total', 'එකතුව'), 8 + height + ' cm'],
        );
  }
  const path = n === 1 ? v : 6;
  return show(
    [t('Scale', 'පරිමාණය'), '1 ∶ 100'],
    [t('Plan', 'සැලැස්ම'), path + ' cm'],
    [t('Site', 'භූමිය'), path + ' m'],
  );
}
