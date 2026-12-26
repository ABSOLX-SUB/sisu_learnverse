import { sensorValue } from './smart-model.js';
import { watering, readings, supply, ledDrop } from './smart-course.js';

function display(value) {
  return `<svg viewBox="0 0 130 60" width="126" height="58" aria-hidden="true">
 <rect x="1" y="1" width="128" height="58" rx="9" fill="#183849"/>
 <rect x="8" y="8" width="114" height="35" rx="4" fill="#caf4da"/>
 <text x="65" y="33" fill="#143a33" text-anchor="middle" font-size="21" font-family="monospace" font-weight="bold">${value}</text>
 <circle cx="18" cy="51" r="4" fill="#ff6659"/><circle cx="32" cy="51" r="4" fill="#071b24"/>
 <path d="M81 51H116" stroke="#ffca55" stroke-width="3"/></svg>`;
}
export function smartView(id, n, v, t, course, p = 1) {
  const q = course.steps[n];
  const pair = (label, val) => '<span>' + label + '<b>' + val + '</b></span>';
  const show = (...items) => ({ title: q.label, content: items.join('') });
  if (q.marked)
    return show(
      pair(t('Parts', 'කොටස්'), 'A · B · C'),
      pair(t('Selected', 'තේරීම'), v < 0 ? '—' : 'ABC'[v]),
    );
  if (id === 41) {
    if (n === 1 || n === 2)
      return show(
        pair(t('Sensor', 'සංවේදකය'), 'A5'),
        pair(t('Controller', 'පාලකය'), 'Arduino'),
        pair(t('Output', 'ප්‍රතිදානය'), 'D6'),
      );
    const raw = sensorValue(n, v);
    const on = n === 5 ? v === 2 : watering(raw);
    if (n === 5 && v !== 2)
      return show(pair(t('Rule', 'නියමය'), t('Moisture &lt; 30%', 'තෙතමනය &lt; 30%')));
    return show(
      pair(n === 5 ? t('Moisture', 'තෙතමනය') : 'A5', n === 5 ? '24%' : raw),
      pair(n === 5 ? t('Limit', 'සීමාව') : 'D6', n === 5 ? '30%' : on ? 'HIGH' : 'LOW'),
      pair('LED', on ? t('On', 'දැල්වේ') : t('Off', 'නිවී ඇත')),
    );
  }
  if (q.tools) {
    if (v < 0)
      return show(display('—'), pair(t('Meter', 'මානය'), t('Select a cell', 'කොටුවක් තෝරන්න')));
    const index = Math.floor(v / 2),
      k = v % 2;
    const label = (id === 39 ? ['9 V', '1 kΩ', 'LED'] : ['1 kΩ', '10 kΩ', 'LED'])[index];
    const result = readings[id][index][k] + (k ? ' mA' : ' V');
    return show(
      display(result),
      pair('ABC'[index] + ' · ' + label, result),
      pair(t('Meter', 'මානය'), k ? t('Series', 'ශ්‍රේණි') : t('Parallel', 'සමාන්තර')),
    );
  }
  if (n === 5) return show(...readings[id].map((r, i) => pair('ABC'[i], r[1] + ' mA')));
  const left = pair(t('Supply', 'සැපයුම'), supply + ' V');
  if (n === 1)
    return show(
      left,
      pair(
        'A' + (id === 39 ? ' → B → C' : ' → B + C'),
        id === 39 ? t('One path', 'එක මඟක්') : t('Two branches', 'ශාඛා දෙකක්'),
      ),
    );
  return show(
    left,
    pair('LED', ledDrop + ' V'),
    pair(t('Prediction', 'අනුමානය'), v + ' ' + q.dial.unit),
  );
}
