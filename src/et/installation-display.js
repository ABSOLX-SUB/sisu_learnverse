import { lights } from './installation-model.js';

export function switchNames(id, t) {
  return id === 29
    ? [t('Downstairs', 'පහළ'), t('Landing', 'ඉහළ')]
    : [t('Study', 'පාඩම් කාමරය'), t('Bedroom', 'නිදන කාමරය')];
}
export function caption(id, v, t) {
  const state = (on) => (on ? t('on', 'දැල්වේ') : t('off', 'නිවී ඇත'));
  const names = id === 29 ? [t('Stair light', 'පඩිපෙළේ පහන')] : switchNames(id, t);
  return lights(id, v)
    .map((on, i) => names[i] + ' ' + state(on))
    .join(' · ');
}
export function status(id, step, value, t) {
  if (id === 30) {
    const labels = [t('Rooms', 'කාමර'), t('Stairs', 'පඩිපෙළ'), t('Outlet', 'කෙවෙනිය')];
    const tags = labels.slice();
    if (step < 5) tags[1] = tags[2];
    const row = (label, list) =>
      `<div><b>${label}</b>${list.map((s) => `<span>${s}</span>`).join('')}</div>`;
    return `<div class="inSchedule">${
      step < 4
        ? row(t('Devices', 'උපාංග'), [t('Isolator', 'වෙන්කරණය'), 'RCD', 'MCB × 3']) +
          row(t('Bars', 'තීරු'), ['N', 'PE', ''])
        : row(t('Branch', 'ශාඛාව'), ['01', '02', '03']) +
          row(t('Schedule', 'ලැයිස්තුව'), labels) +
          row(t('Tags', 'ලේබල'), tags)
    }</div>`;
  }
  if (id === 76) {
    const bar = (name, width, number) =>
      `<div><b>${name}</b><span><i style="width:${width}%"></i></span>${number}</div>`;
    return `<div class="inCompare">${step < 2 ? t('Same brightness · 5 h/day × 30 days', 'සමාන ආලෝකය · දිනකට පැය 5 × දින 30') : t('Energy over 150 hours', 'පැය 150 තුළ ශක්තිය')}${bar('60 W', 100, step > 2 ? '9 kWh' : '') + bar('9 W LED', 15, step > 3 ? '1.35 kWh' : '')}${step > 3 ? t('Saved 7.65 kWh', 'ඉතිරිය 7.65 kWh') : ''}</div>`;
  }
  const order = [0, 1, 3, 2];
  return `<div class="inLog"><b>A B</b>${order
    .map((v, i) => {
      const active = step < 4 && value === v;
      const known = i <= step || active;
      return `<div class="${active ? 'inActive' : ''}" aria-label="${v & 1}${v >> 1} ${known ? caption(id, v, t) : '?'}"><b>${v & 1}${v >> 1}</b><span>${
        known
          ? lights(id, v)
              .map((on) => `<i class="${on ? 'inOn' : ''}">${on ? '●' : '○'}</i>`)
              .join('')
          : '?'
      }</span></div>`;
    })
    .join('')}</div>`;
}
