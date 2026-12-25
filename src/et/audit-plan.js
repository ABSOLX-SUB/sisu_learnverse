import { hazards } from './audit-state.js';
export function auditPlan(s) {
  const a = s.after;
  const part = (id, body) =>
    `<g data-act="${id}" opacity="${!s.focus || s.focus === id ? 1 : 0.48}">${body}</g>`;
  const tag = (id, x, y) =>
    `<g transform="translate(${x} ${y})"><circle r="22" fill="${s.flags.includes(id) ? '#038266' : '#152e38'}" stroke="white" stroke-width="3"/><text y="7" text-anchor="middle" font-size="20" stroke="none" font-weight="bold" fill="white">${'ABCD'[hazards.indexOf(id)]}</text></g>`;
  return `<svg viewBox="0 0 640 440" aria-hidden="true" fill="#37505c" stroke="#132c39" stroke-width="2" stroke-linejoin="round">
 <rect x="45" y="269" width="550" height="30" rx="4" fill="#ce9864"/>
 <path d="M66 299H94V373H66ZM546 299H574V373H546Z"/>
 <rect x="108" y="248" width="205" height="21" rx="5" fill="#167773"/>
 <rect x="130" y="68" width="30" height="180" fill="#b6c9cc"/>
 <path d="M168 141H135V72H267V141H208" fill="#116869"/>
 <rect x="103" y="20" width="181" height="62" rx="14" fill="#127771"/>
 <rect x="166" y="90" width="85" height="40" fill="#eee7d6" rx="5"/>
 <circle cx="189" cy="110" r="14" fill="#ed4b32"/>
 <text x="208" y="115" font-size="15" fill="#14262e" stroke="none">OFF</text>
 ${part('guard', `<path d="M214 141H250V169L239 181H225L214 169Z" fill="#98a7ae"/><path d="M232 181V201" stroke-width="8"/>${a ? '<rect x="186" y="135" width="90" height="68" fill="#99e0f777" stroke="#ffaf22" stroke-width="6"/>' : ''}${tag('guard', 310, 147)}`)}
 ${part('stock', `<path d="M135 222H318V236H135Z"/><rect x="170" y="205" width="123" height="17" fill="#efaf44"/>${a ? '<path d="M153 222V201H185 M306 222V201H278" stroke="#174457" stroke-width="9" fill="none"/>' : ''}${tag('stock', 337, 228)}`)}
 ${part(
   'spill',
   `<rect x="431" y="200" width="138" height="43" rx="9" fill="#faf5e7"/>${[458, 500, 542].map((x) => '<circle cx="' + x + '" cy="222" r="16" fill="#c9d2d4"/><path stroke-width="4" d="M' + (x - 5) + ' 224v4m10 -4v4m-5 -16v6"/>').join('')}
 <path d="M409 265Q364 253 440 249Q461 237 491 250T545 265Z" fill="#63cde9"/>
 ${a ? '<path d="M396 267V193H586V267" stroke="#efa124" stroke-width="9" fill="none"/>' : ''}${tag('spill', 485, 160)}`,
 )}
 ${part('cable', `<path d="${a ? 'M50 230q22 -64 41 0t-41 0q4 -37 25 0t-17 0' : 'M110 311Q99 391 181 366T303 390T464 372'}" stroke="#eb6f26" fill="none" stroke-width="11"/>${tag('cable', a ? 62 : 331, a ? 168 : 347)}`)}
 <path d="M45 425H595" stroke="#dda242" stroke-dasharray="30 10" stroke-width="6"/></svg>`;
}
