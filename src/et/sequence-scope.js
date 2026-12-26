import { colors, clockwise, motion } from './sequence-state.js';

export const direction = (order, t) =>
  clockwise(order) ? t('Clockwise', 'දක්ෂිණාවර්ත') : t('Anticlockwise', 'වාමාවර්ත');
const repeat = (n, fn) => Array.from({ length: n }, (_, i) => fn(i)).join('');
const wave = (x, i) => 236 - 94 * Math.cos(Math.PI * 2 * (x - (i + 0.5) / 3));

function traces(order) {
  return [...order]
    .map((letter, i) => {
      const path = repeat(
        181,
        (j) => (j ? 'L' : 'M') + (48 + j * 2.4).toFixed(1) + ' ' + wave(j / 180, i).toFixed(1),
      );
      return `<path d="${path}" stroke="${colors[letter]}" fill="none" stroke-width="5"/>
   <g transform="translate(${120 + 144 * i} 142)" data-vn="${letter}">
    <path d="M0 0V-32" stroke="${colors[letter]}" stroke-dasharray="4 4" stroke-width="3"/>
    <circle r="9" fill="#10262c" stroke="${colors[letter]}" stroke-width="5"/>
    <circle cy="-46" r="21" fill="${colors[letter]}"/>
    <text y="-37" font-size="26" fill="#0b2429">${letter}</text>
   </g>`;
    })
    .join('');
}

export function scope(s, t) {
  const running = s.stage === 'run',
    showDirection = s.log.length > 0 && (running || s.last);
  return `<svg viewBox="0 0 920 506" aria-hidden="true">
 <defs>
  <linearGradient id="seqSteel" x2=".6" y2="1">
   <stop stop-color="#d6e3e1"/><stop offset=".32" stop-color="#51636b"/><stop offset=".61" stop-color="#a3b5bb"/><stop offset="1" stop-color="#283a44"/>
  </linearGradient>
  <linearGradient id="seqCopper">
   <stop stop-color="#7c3927"/><stop offset=".47" stop-color="#f2af65"/><stop offset="1" stop-color="#83422c"/>
  </linearGradient>
  <pattern id="seqGrid" width="36" height="31" patternUnits="userSpaceOnUse" x="48" y="236"><path d="M36 0H0V31" stroke="#30616b" stroke-width="2" fill="none"/></pattern>
 </defs>
 <rect x="9" y="11" width="505" height="475" rx="23" fill="#0a2028" stroke="#45606a" stroke-width="3"/>
 <text x="263" y="49" font-size="23" fill="#f0faf9">3 ~　 ·　 ${s.hz} Hz　 ·　 120°</text>
 <rect x="48" y="112" width="432" height="248" fill="url(#seqGrid)"/>
 <path d="M48 236H480" stroke="#75959e" stroke-width="2"/>
 <text x="28" y="151" fill="#b5cdce">+</text><text x="28" y="340" fill="#b5cdce">−</text>
 ${traces(s.order)}
 <g class="seqScan" pointer-events="none">
 <path d="M0 118V359" stroke="white" stroke-width="2" stroke-dasharray="6 4"/>
 ${[...s.order].map((p) => `<circle r="8" stroke="white" fill="${colors[p]}" stroke-width="3"/>`).join('')}</g>
 <text x="263" y="392" font-size="22" fill="#b7d5d7">${t('Time', 'කාලය')}  →</text>
 ${[...s.order]
   .map(
     (p, i) => `<g transform="translate(${120 + 144 * i} 438)" data-vn="${p}">
 <rect x="-58" y="-28" width="116" height="56" rx="11" fill="${colors[p]}" stroke="#fff" stroke-width="${s.selected === p ? 6 : 0}"/>
 <text y="11" font-size="31" fill="#0a222c">${p}</text></g>`,
   )
   .join('')}
 <text x="722" y="49" font-size="24" fill="white">${t('Shaft end', 'අක්ෂ අගය')}</text>
 <g transform="translate(722 242)">
 <circle r="176" fill="#0b2028" stroke="url(#seqSteel)" stroke-width="11"/>
 ${repeat(24, (i) => `<g transform="rotate(${15 * i})"><rect x="-18" y="-165" width="36" height="36" rx="6" fill="url(#seqCopper)"/><path d="M-16 -158h32m-32 7h32m-32 7h32m-32 7h32" stroke="#502415" stroke-width="2"/><rect x="-12" y="-136" width="24" height="14" rx="3" fill="url(#seqSteel)"/></g>`)}
 <g class="seqField">
 ${repeat(4, (i) => `<g transform="rotate(${90 * i})"><path d="M-68 -83Q0 -139 68 -83" stroke="${i % 2 ? '#48b9ef' : '#ee674c'}" fill="none" stroke-width="29"/><text y="-101" fill="#102127" font-size="22">${i % 2 ? 'S' : 'N'}</text></g>`)}
 </g>
 <circle r="79" fill="#0a1e25" stroke="url(#seqSteel)" stroke-width="6"/>
 <g class="seqShaft">
 ${repeat(12, (i) => `<path d="M0 -72v${i ? 15 : 39}" transform="rotate(${30 * i})" stroke="${i ? '#75888f' : '#ffca51'}" stroke-width="${i ? 5 : 15}"/>`)}
 <circle r="29" fill="url(#seqSteel)"/><path d="M-15 -9L0 -18 15 -9V9L0 18 -15 9Z" fill="#233440"/>
 </g></g>
 <text x="722" y="468" fill="#80f2d2" font-size="24">${showDirection ? (clockwise(s.order) ? '↻ ' : '↺ ') + direction(s.order, t) : t('4 poles', 'ධ්‍රැව 4')}</text>
 </svg>`;
}
export function animateScope(host, order, cycles) {
  const { field, shaft } = motion(order, cycles);
  const x = (cycles + 1 / 6) % 1;
  const scan = host.querySelector('.seqScan');
  scan.setAttribute('transform', 'translate(' + (48 + x * 432) + ' 0)');
  scan.querySelectorAll('circle').forEach((point, i) => point.setAttribute('cy', wave(x, i)));
  host.querySelector('.seqField').setAttribute('transform', 'rotate(' + field + ')');
  host.querySelector('.seqShaft').setAttribute('transform', 'rotate(' + shaft + ')');
}

export function report(s, t) {
  return `<svg xmlns="http://www.w3.org/2000/svg" width="920" height="1240" text-anchor="middle" font-family="system-ui,sans-serif" font-weight="600">
 <rect width="920" height="1240" fill="#0c222a"/>
 <text x="460" y="65" fill="white" font-size="34">SISU   /   ET 2.4.3</text>
 <text x="460" y="121" fill="#7fe6d2" font-size="26">${t('Peak order and rotation from the shaft end', 'ධන උපරිම අනුපිළිවෙළ හා අක්ෂ අගයෙන් පෙනෙන දිශාව')}</text>
 ${s.log
   .map(
     (
       order,
       i,
     ) => `<g transform="translate(30 ${i * 300 + 130})"><path d="M48 236H480" stroke="#74919a" stroke-width="3"/>${traces(order)}
 <text x="672" y="193" fill="white" font-size="45">${order}</text>
 <text x="672" y="254" fill="#7fe6d2" font-size="31">${clockwise(order) ? '↻' : '↺'} ${direction(order, t)}</text></g>`,
   )
   .join('')}
 <text x="460" y="1096" font-size="25" fill="#c5d7de">${t('One swap reverses the field. A cyclic shift preserves direction.', 'යුගලයක් මාරු කළ විට දිශාව මාරු වේ. චක්‍රීය මාරුවකින් දිශාව වෙනස් නොවේ.')}</text>
 <text x="460" y="1174" font-size="30" fill="#ffca51">${t('Field speed', 'ක්ෂේත්‍ර වේගය')}   ·   120 × 50 ÷ 4 = 1500 rpm</text></svg>`;
}
