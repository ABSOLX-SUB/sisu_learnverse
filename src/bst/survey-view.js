import { sights, chain, book, metres } from './survey-course.js';
import { offsetGuide } from './survey-model.js';

// Keep numerical readings outside the rotating scene for small screens and keyboard use.
export function surveyView(id, n, v, t, progress = 1) {
  const strip = (title, content) => ({ title, content });
  const pair = (label, value) => '<span>' + label + '<b>' + value + '</b></span>';
  if (id === 6) {
    if (n === 0 || n === 3)
      return strip('△ ABC', pair('AB', '10 m') + pair('∠ ABC', '90°') + pair('BC', '10 m'));
    if (n < 3) {
      const target = n === 1 ? chain.e : chain.d;
      const foot = (n === 1 ? 8 : 4) * (1 - progress) + v * progress;
      const { angle, length } = offsetGuide(target, foot);
      return strip(
        (n === 1 ? 'E' : 'D') + ' → AC',
        pair(t('From A', 'A සිට'), foot.toFixed(1) + ' m') +
          pair(t('Angle', 'කෝණය'), angle.toFixed(1) + '°') +
          pair(t('Tape', 'පටිය'), length.toFixed(2) + ' m'),
      );
    }
    return strip(
      t('Offsets · 4 m', 'ලම්බ දුර · 4 m'),
      pair('△', '3 m') + pair('▭', '8 m') + pair('△', '3.14 m'),
    );
  }
  if (!n) {
    const offset = v * progress - 4 * (1 - progress);
    return strip(
      t('Spirit level', 'ස්ප්‍රීතු ලෙවලය'),
      '<div class="svBubble" aria-hidden="true"><i style="left:' +
        (50 + offset * 8) +
        '%"></i></div>' +
        pair(t('Offset', 'අපගමනය'), offset.toFixed(0)),
    );
  }
  if (id === 5) {
    if (n <= 2) {
      const { station, upper, middle, lower } = sights[n - 1];
      const gap = 3 * (upper - middle);
      const lines = Array.from(
        { length: 21 },
        (_, i) => '<path d="M28 ' + (6 + i * 3) + 'h' + (i % 5 ? 6 : 12) + '"/>',
      ).join('');
      const scope =
        '<svg aria-hidden="true" width="72" height="72" viewBox="0 0 72 72"><circle cx="36" cy="36" r="34" fill="#b2dad6" stroke="#355e65" stroke-width="4"/><path fill="#fff" d="M26 4h20v64H26z"/><g stroke="#bc4826" stroke-width="1.5">' +
        lines +
        '</g><path stroke="#112739" stroke-width="1.6" d="M36 3v66M3 36h66M15 ' +
        (36 - gap) +
        'h42M15 ' +
        (36 + gap) +
        'h42"/></svg>';
      return strip(
        t('Staff ', 'යෂ්ටිය ') + station,
        scope +
          pair(t('Upper', 'ඉහළ'), metres(upper)) +
          pair(t('Middle', 'මැද'), metres(middle)) +
          pair(t('Lower', 'පහළ'), metres(lower)),
      );
    }
    return strip(
      'A → C → B',
      pair('CA', '10 m') +
        pair('CB', '12 m') +
        pair(t('Middle A / B', 'මැද A / B'), '2.55 / 1.45 m'),
    );
  }
  const index = n === 1 ? 0 : n < 4 ? 1 : 2;
  const labels = [
    t('Backsight', 'පසු දැක්ම'),
    t('Intermediate', 'අතරමැදි දැක්ම'),
    t('Foresight', 'ඉදිරි දැක්ම'),
  ];
  return strip(
    labels[index] + ' · ' + book[index].station,
    book
      .map(({ station, reading }, i) => pair(station, i <= index ? metres(reading) : '—'))
      .join(''),
  );
}

export function fieldNotes(t, n) {
  const head = [
    t('Point', 'ලක්ෂ්‍යය'),
    t('Staff', 'යෂ්ටිය'),
    t('Rise / fall', 'නැග්ම / බැස්ම'),
    t('Level', 'උස'),
  ];
  return (
    '<table class="svBook"><caption>' +
    t('Level book · metres', 'මට්ටම් පොත · මීටර්') +
    '</caption><thead><tr>' +
    head.map((h) => '<th>' + h + '</th>').join('') +
    '</tr></thead><tbody>' +
    book
      .map(({ station, reading, change, rl }, i) => {
        const show = n >= i * 2,
          known = n > i * 2;
        return (
          '<tr><th scope="row">' +
          station +
          '</th><td>' +
          (show ? (reading / 100).toFixed(2) : '—') +
          '</td><td>' +
          (i && known ? (change > 0 ? '+' : '') + (change / 100).toFixed(2) : '—') +
          '</td><td>' +
          (!i || (known && n > i * 2 + 1) ? (rl / 100).toFixed(2) : '—') +
          '</td></tr>'
        );
      })
      .join('') +
    '</tbody></table>'
  );
}
