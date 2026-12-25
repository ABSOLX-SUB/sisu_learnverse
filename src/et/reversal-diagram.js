import { rotation } from './machines.js';
import { signs, editable } from './reversal-state.js';

function patch(name, negative, interactive) {
  const color = name === 'M' ? '#ffca60' : '#64eed1';
  return `<g ${interactive ? 'data-vn="' + name + '"' : ''}>
 <rect x="-106" y="-92" rx="15" width="212" height="183" fill="#203e46" stroke="#507178" stroke-width="2"/>
 <text y="-56" fill="${color}" font-size="26">${name}1　　 ${name}2</text>
 ${[-1, 1]
   .map((side) => {
     const x = 56 * side,
       end = negative ? -x : x;
     return `<path d="M${x} -30L${end} 34" stroke="#203e46" stroke-width="18"/>
 <path d="M${x} -30L${end} 34" stroke="${color}" stroke-width="9"/>
 <circle cx="${x}" cy="-30" r="12" fill="#0d2428" stroke="${color}" stroke-width="5"/>
 <circle cx="${end}" cy="34" r="12" fill="#0d2428" stroke="${color}" stroke-width="5"/>`;
   })
   .join('')}
 <text y="78" font-size="26" fill="white">${name === 'A' ? '─┤├─ ' : ''}${name} ${negative ? '−' : '+'}</text></g>`;
}
export function arrow(dir) {
  return `<g transform="scale(${dir},1)" fill="#68f6d4"><path d="M-85 -85 A120 120 0 0 1 120 0" stroke="#68f6d4" fill="none" stroke-width="7" stroke-linecap="round"/><path d="M104 -4h32l-16 27Z"/></g>`;
}
export function schematic(s, t) {
  const active = editable(s),
    run = ['ready', 'free', 'record', 'run'].includes(s.stage);
  return `<svg viewBox="0 0 720 420" aria-hidden="true">
 <g transform="translate(360 144)">
 <circle r="100" fill="#102125" stroke="#8ea5a9" stroke-width="8"/>
 <g class="rvRotor">${Array.from({ length: 12 }, (_, i) => `<path transform="rotate(${i * 30})" d="M0 -88v${i ? 20 : 52}" stroke="${i ? '#96a8b1' : '#ffbd4c'}" stroke-width="${i ? 6 : 18}"/>`).join('')}</g>
 <circle r="27" fill="#8ea5a9"/>
 ${s.stage === 'run' || s.last !== null ? arrow(rotation(s.bits)) : ''}</g>
 <text x="360" y="289" font-size="23" fill="white">${t('Shaft end', 'අක්ෂ අගය')}</text>
 <g transform="translate(118 274)">${patch('M', s.bits & 1, active)}</g>
 <g transform="translate(602 274)">${patch('A', s.bits & 2, active)}</g>
 <g transform="translate(360 356)" visibility="${run ? 'visible' : 'hidden'}" data-vn="${s.stage === 'run' ? 'stop' : 'start'}">
 <rect x="-92" y="-31" width="184" height="62" rx="16" fill="${s.stage === 'run' ? '#b53026' : '#126e61'}"/>
 <text y="9" font-size="25" fill="white">${s.stage === 'run' ? t('Stop', 'නවතන්න') : t('Run', 'අරඹන්න')}</text></g></svg>`;
}
export const direction = (bits, t) =>
  rotation(bits) === 1 ? t('Clockwise', 'දක්ෂිණාවර්ත') : t('Anticlockwise', 'වාමාවර්ත');
export function trialSheet(log, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="840" height="960" viewBox="0 0 840 960" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600">
 <rect width="840" height="960" fill="#10292f"/>
 <text x="420" y="62" fill="#64eed1" font-size="21">SISU   /   ET 2.4.2    •    ${t('Virtual model', 'අනුකරණය')}</text>
 <text x="420" y="112" fill="white" font-size="30">${t('Rotation from the shaft end', 'අක්ෂ අගයෙන් බැලූ විට දිශාව')}</text>
 ${log
   .map(
     (bits, i) => `<g transform="translate(0 ${248 + 231 * i})">
 <text x="53" y="10" font-size="27" fill="white">0${i + 1}</text>
 <g transform="translate(202 0)">${patch('M', bits & 1)}</g>
 <g transform="translate(438 0)">${patch('A', bits & 2)}</g>
 <g transform="translate(698 0) scale(.48)">${arrow(rotation(bits))}</g>
 <text x="698" y="8" font-size="23" fill="white">${signs(bits).join('  ')}</text>
 <text x="698" y="58" font-size="21" fill="#64eed1">${direction(bits, t)}</text></g>`,
   )
   .join('')}
 <text x="420" y="884" font-size="22" fill="white">${t('One winding reversed changes direction.', 'එක් එතුමක් පමණක් මාරු කළ විට දිශාව වෙනස් වේ.')}</text>
 <text x="420" y="922" font-size="22" fill="white">${t('Reversing both restores the original direction.', 'එතුම් දෙකම මාරු කළ විට මුල් දිශාව ලැබේ.')}</text></svg>`;
}
