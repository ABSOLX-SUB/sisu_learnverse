import { positions } from './plant-course.js';
export function plantView(id, n, value, t, course) {
  const step = course.steps[n];
  const pair = (name, v) => '<span>' + name + '<b>' + v + '</b></span>';
  const show = (content) => ({ title: step.label, content });
  if (id === 14 && n === 2) {
    const x = 40 + value * 6;
    return show(
      '<svg width="80" height="72" viewBox="0 0 80 72" aria-hidden="true"><circle cx="40" cy="36" r="30" stroke="#276748" fill="#ffcf91" stroke-width="3"/><circle cx="' +
        x +
        '" cy="36" r="18" fill="#ffecca" stroke="#479847" stroke-width="3"/><path d="M70 5v62" stroke="#274254" stroke-dasharray="3 3"/></svg>' +
        pair(t('Shift', 'විස්ථාපනය'), value.toFixed(1) + ' mm') +
        pair(
          t('Right edge', 'දකුණු දාරය'),
          value === 2
            ? t('Aligned', 'ගැළපේ')
            : value < 2
              ? t('Inside', 'ඇතුළත')
              : t('Outside', 'පිටත'),
        ),
    );
  }
  if (id === 33 && n === 1)
    return show(
      pair(t('Rows', 'පේළි'), value) +
        pair(t('Per row', 'පේළියකට'), 5) +
        pair(t('Spaces', 'ස්ථාන'), positions(value, 5)),
    );
  if (id === 33 && n === 2)
    return show(
      pair('A', Math.min(value, 20) + ' / 20') + pair('B', Math.max(0, value - 20) + ' / 20'),
    );
  if (id === 33 && n === 4)
    return show(
      pair(t('Rows', 'පේළි'), 6) +
        pair(t('Per row', 'පේළියකට'), 8) +
        pair(t('Selected', 'තෝරාගත්'), value),
    );
  if (id === 15 && n === 0)
    return show(
      pair(t('Circumference', 'පරිධිය'), value + ' cm') +
        pair(t('Overlap', 'අතිච්ඡාදනය'), 24 - value + ' cm'),
    );
  if (id === 15 && n === 2)
    return show(
      pair(t('Sand', 'වැලි'), value + ' mL') +
        pair(t('Compost', 'කොම්පෝස්ට්'), 300 - value + ' mL'),
    );
  if (id === 16 && n === 2)
    return show(
      pair(t('Mix', 'මිශ්‍රණය'), value + ' cm') +
        pair(t('Space at rim', 'හිස් ඉඩ'), 10 - value + ' cm'),
    );
  if (step.dial) return show(pair(step.label, value + ' ' + step.dial.unit));
  if (step.marked)
    return show(
      pair(t('Model labels', 'ආකෘතියේ ලකුණු'), step.choices.map((_, i) => 'ABC'[i]).join('  ·  ')),
    );
  const captions = {
    11: [
      null,
      null,
      ['Coir fibres', 'කොහු කෙඳි'],
      ['Upper and lower ties', 'ඉහළ හා පහළ බැඳුම්'],
      ['Later · roots visible', 'පසුව · මුල් පෙනේ'],
    ],
    12: [null, null, null, ['Leaves above, roots below', 'කොළ ඉහළින්, මුල් පහළින්']],
    13: [null, null, null, ['Bud and ties', 'අංකුරය හා බැඳුම්']],
    14: [
      ['Upper and lower stems', 'ඉහළ හා පහළ කඳන්'],
      ['Wedge and cleft', 'කූඤ්ඤය හා පැල්ම'],
      null,
      ['Joined stems', 'සම්බන්ධ කළ කඳන්'],
    ],
    15: [
      null,
      ['Base viewed from below', 'පතුල යටින් පෙනෙන අයුරු'],
      null,
      ['Cutaway · seed in gold', 'හරස්කඩ · බීජය රන් පැහැයෙන්'],
    ],
    16: [null, ['Water path', 'ජල මාර්ගය'], null, null, ['Gentle spray', 'සියුම් ඉසීම']],
  };
  return show('<b>' + t(...captions[id][n]) + '</b>');
}
