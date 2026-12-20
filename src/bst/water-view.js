import { buffers, clarity, phPairs } from './water-course.js';

export function observationGrid(t, q, seen, value, complete = false) {
  const head = q.tools.map((label) => '<th scope="col">' + label + '</th>').join('');
  const rows = q.rows
    .map((row, i) => {
      const name = 'ABC'[i];
      return (
        '<tr><th scope="row">' +
        name +
        '</th>' +
        row
          .map((item, k) => {
            const cell = i * q.tools.length + k;
            if (complete) return '<td>' + item + '</td>';
            const label = seen.has(cell) ? item : t('Test', 'මනින්න');
            return (
              '<td><button data-measure="' +
              cell +
              '" aria-label="' +
              name +
              ' · ' +
              q.tools[k] +
              ' · ' +
              label +
              '" aria-pressed="' +
              (cell === value) +
              '">' +
              label +
              '</button></td>'
            );
          })
          .join('') +
        '</tr>'
      );
    })
    .join('');
  return (
    '<table class="waGrid"><thead><tr><th scope="col">' +
    t('ID', 'අංකය') +
    '</th>' +
    head +
    '</tr></thead><tbody>' +
    rows +
    '</tbody></table>'
  );
}

export function waterView(id, stage, v, t, course, progress = 1) {
  const pair = (label, value) => '<span>' + label + '<b>' + value + '</b></span>';
  const view = (title, content) => ({ title, content });
  if (id === 8 && stage === 0) {
    const level = 50 - 6 * v;
    const lens =
      '<svg width="68" height="68" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="white" stroke="#184257" stroke-width="7"/><clipPath id="waLens"><circle cx="50" cy="50" r="43"/></clipPath><rect clip-path="url(#waLens)" width="100" height="' +
      level +
      '" fill="#6bc9ef"/><path stroke="#123646" stroke-width="2" d="M50 10v80 M9 50H91 M40 20h20 M44 26h12 M44 32h12 M44 38h12 M44 44h12 M44 56h12 M44 62h12 M44 68h12 M44 74h12 M40 80h20"/></svg>';
    return view(
      t('Refractometer', 'වර්තනමානය'),
      lens + pair(t('Reference', 'යොමුව'), 'H₂O') + pair(t('Salinity', 'ලවණතාව'), v + ' ppm'),
    );
  }
  const grid = course.steps.find((q) => q.tools);
  if (grid && (id === 8 ? stage === 1 : stage === 4)) {
    if (v < 0)
      return view(
        t('Sample station', 'නියැදි'),
        pair(
          t('Choose a measurement', 'මිනුමක් තෝරන්න'),
          t('Use the table below', 'පහත වගුව භාවිත කරන්න'),
        ),
      );
    const i = Math.floor(v / grid.tools.length),
      k = v % grid.tools.length;
    const title = t('Sample ', 'නියැදිය ') + 'ABC'[i];
    const paper = id === 9 && k === 0;
    const strip = paper
      ? '<span class="waPaper" aria-hidden="true" style="background:#' +
        phPairs[i].colour +
        '"></span>'
      : '';
    return view(
      title,
      strip +
        pair(
          grid.tools[k],
          progress < 0.95 ? t('Measuring…', 'මනිමින්…') : (id === 9 ? 'pH ' : '') + grid.rows[i][k],
        ),
    );
  }
  if (id === 8)
    return view(
      t('Sample log', 'නියැදි වාර්තාව'),
      grid.rows.map((row, i) => pair('ABC'[i], 'pH ' + row[0] + ' · ' + row[1])).join(''),
    );
  if (id === 9) {
    if (stage < 3)
      return view(
        t('Calibration', 'ක්‍රමාංකනය'),
        pair(t('Buffer', 'ස්වාරක්ෂකය'), 'pH ' + buffers[stage]) +
          pair(t('Display', 'තිරය'), 'pH ' + v.toFixed(1)),
      );
    if (stage === 3)
      return view(
        t('Probe care', 'සංවේදකය'),
        pair(t('Between samples', 'නියැදි අතර'), t('Distilled water', 'ආස්‍රැත ජලය')),
      );
    return view(
      t('Paper / meter', 'කඩදාසි / මීටරය'),
      phPairs.map((p) => pair(p.sample, 'pH ' + p.paper + ' / ' + p.meter)).join(''),
    );
  }
  const ntu = (n) => n + ' NTU';
  if (stage === 0)
    return view(t('Equal volumes', 'සමාන පරිමා'), pair('A', v + ' mL') + pair('B', v + ' mL'));
  if (stage === 2)
    return view(
      t('Virtual balance', 'අතථ්‍ය තුලාව'),
      pair(t('Volume', 'පරිමාව'), '250 mL') + pair(t('Mass', 'ස්කන්ධය'), v.toFixed(1) + ' mg'),
    );
  const titles = [
    null,
    t('Cloth filter', 'රෙදි පෙරහන'),
    null,
    t('Mixing', 'මිශ්‍ර කිරීම'),
    t('Settling', 'තැන්පත් වීම'),
    t('Turbidity', 'ආවිලතාව'),
  ];
  const end = stage >= 5 || (stage === 4 && v * progress === 100);
  const b = end
    ? ntu(clarity.settled)
    : stage < 3
      ? ntu(clarity.start)
      : stage === 4
        ? Math.round(v * progress) + '%'
        : '…';
  return view(
    titles[Math.min(stage, 5)],
    pair(t('Initial', 'මුලදී'), ntu(clarity.start)) +
      pair('A', stage === 1 && progress < 1 ? '…' : ntu(clarity.cloth)) +
      pair('B', b),
  );
}
