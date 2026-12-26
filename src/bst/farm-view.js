import { angleAt, linkage } from './farm-model.js';
import { clearance, stroke, crankRadius } from './farm-course.js';
const y = (depth) => 9 + (42 * (depth - clearance)) / stroke;
const path = Array.from({ length: 73 }, (_, i) =>
  [7 + i * 1.5, y(linkage(i * 5).depth).toFixed(2)].join(','),
).join(' ');
function plot(angle, depth) {
  const x = 7 + angle * 0.3;
  return `<svg viewBox="0 0 122 60" width="126" height="58" aria-hidden="true">
 <path d="M7 9H115M7 51H115M61 9V51" stroke="#90a7b6" stroke-dasharray="3 3" fill="none"/>
 <polyline points="${path}" stroke="#0a8378" stroke-width="2.8" fill="none"/>
 <path d="M${x} 5V55" stroke="#d36d1a" stroke-width="1.6"/>
 <circle cx="${x}" cy="${y(depth)}" r="4.5" fill="#ffbf35" stroke="#173046" stroke-width="1.6"/></svg>`;
}
export function farmView(id, n, v, t, course, p = 1) {
  const q = course.steps[n];
  const pair = (label, value) => '<span>' + label + '<b>' + value + '</b></span>';
  const show = (...items) => ({ title: q.label, content: items.join('') });
  if (q.marked)
    return show(
      pair(t('Components', 'කොටස්'), 'A · B · C'),
      pair(t('Selected', 'තේරීම'), v < 0 ? '—' : 'ABC'[v]),
    );
  if (n === 3)
    return show(
      pair(t('Crank radius', 'දඟර අරය'), crankRadius + ' mm'),
      pair(t('Rod', 'දණ්ඩ'), v === 2 ? t('Connected', 'සම්බන්ධයි') : t('Detached', 'වෙන් කර ඇත')),
    );
  if (n === 7)
    return show(
      pair('TDC', clearance + ' mm'),
      pair('BDC', clearance + stroke + ' mm'),
      pair(t('Stroke', 'පහරක දුර'), Math.round(v * p) + ' mm'),
    );
  const angle = angleAt(n, v, p);
  const { depth } = linkage(angle);
  return show(
    plot(angle, depth),
    pair(t('Crank', 'දඟර කඳ'), Math.round(angle) + '°'),
    pair(t('Depth', 'ගැඹුර'), Number(depth.toFixed(1)) + ' mm'),
  );
}
