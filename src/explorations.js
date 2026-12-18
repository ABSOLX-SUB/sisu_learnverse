import { localized } from './medium.js';

// Related courses share the same instrument and calculation, including the international variants.
const models = {
  physics: {
    initial: 10,
    draw: mirror,
    en: [
      'Turning light',
      'Why does a tiny adjustment to a mirror change the view so much?',
      'The incoming ray stays fixed. The reflected ray turns twice as far as the mirror.',
      'How far must the mirror turn for the reflected ray to turn 30°?',
    ],
    si: [
      'ආලෝක පරාවර්තනය',
      'දර්පණය ටිකක් හැරවූ විට පෙනෙන දේ මෙතරම් වෙනස් වන්නේ ඇයි?',
      'පතන කිරණය ස්ථිර නම් පරාවර්තිත කිරණය දර්පණය හැරෙන කෝණය මෙන් දෙගුණයක් හැරේ.',
      'පරාවර්තිත කිරණය 30° කින් හැරවීමට දර්පණය කොපමණ කෝණයකින් හැරවිය යුතුද?',
    ],
    formula: (x) => '2 × ' + x + '°',
    tint: '#f2edff',
  },
  maths: {
    initial: 2,
    draw: fountain,
    en: [
      'The fountain curve',
      'Where does the water in a fountain reach its highest point?',
      'The curve is y = 9 − (x − 3)². The closer x gets to 3, the less you subtract from 9.',
      'Why does the water reach a height of 5 m at two different positions?',
    ],
    si: [
      'වතුර මලේ වක්‍රය',
      'වතුර මලක ජලය ඉහළම ස්ථානයට ළඟා වන්නේ කොතැනදී ද?',
      'y = 9 − (x − 3)². x අගය 3 ට ළං වන විට 9 න් අඩු කරන අගය කුඩා වේ.',
      'වෙනස් ස්ථාන දෙකකදී ජලයේ උස 5 m වන්නේ ඇයි?',
    ],
    formula: (x) => '9 − (' + x + ' − 3)²',
    tint: '#e5f4ff',
  },
  biology: {
    initial: 18,
    draw: rhythm,
    en: [
      'Reading a pulse',
      'Can you estimate a runner’s heart rate in just 15 seconds?',
      'Four 15-second intervals fit into one minute. At a steady pace, each has the same beat count.',
      'At 84 beats per minute, how many beats would you count in 15 seconds?',
    ],
    si: [
      'නාඩි වේගය',
      'තත්පර 15 කින් ධාවකයෙකුගේ නාඩි වේගය තක්සේරු කළ හැකිද?',
      'මිනිත්තුවකට තත්පර 15 කොටස් හතරකි. වේගය නියත නම් එක් එක් කොටසේ ස්පන්දන ගණන සමානයි.',
      'මිනිත්තුවකට ස්පන්දන 84 ක් නම් තත්පර 15 කදී ස්පන්දන කීයක් තිබේද?',
    ],
    formula: (x) => x + ' × 4',
    tint: '#ffedf3',
  },
  science: {
    initial: 3,
    draw: solar,
    en: [
      'Harvesting sunshine',
      'How much energy can our school roof collect in five sunny hours?',
      'Each panel supplies 200 W. Five hours of steady sunshine give 1,000 Wh per panel before losses.',
      'How many panels would supply 4,000 Wh in five sunny hours?',
    ],
    si: [
      'සූර්ය ශක්තිය',
      'පැය පහක හිරු එළියෙන් අපේ පාසලේ වහලයට කොපමණ ශක්තියක් රැස් කළ හැකිද?',
      'පැනලයක බලය 200 W. හානි නැතිව පැය පහකදී එක් පැනලයකින් 1,000 Wh ලැබේ.',
      '4,000 Wh ලබා ගන්න පැනල කීයක් ඕනෑද?',
    ],
    formula: (x) => x + ' × 200 W × 5 h',
    tint: '#fff5d7',
  },
  engineering: {
    initial: 24,
    draw: gears,
    en: [
      'Gears in motion',
      'How can a small gear slow down a much larger one?',
      'A 12-tooth gear turns 120 times a minute. Both gears pass 1,440 teeth a minute at their contact point.',
      'How many teeth would the driven gear need to slow down to 40 rpm?',
    ],
    si: [
      'දැති රෝද',
      'කුඩා දැති රෝදයක් විශාල රෝදයක් සෙමින් කරකවන්නේ කෙසේද?',
      'දැති 12 ක රෝදය මිනිත්තුවකට වට 120 ක් කැරකේ. ස්පර්ශ ලක්ෂ්‍යය හරහා මිනිත්තුවකට දැති 1,440 ක් යයි.',
      'වේගය 40 rpm දක්වා අඩු කිරීමට දෙවන රෝදයට දැති කීයක් අවශ්‍යද?',
    ],
    formula: (x) => '120 × 12 ÷ ' + x,
    tint: '#e9f6f5',
  },
  it: {
    initial: 4,
    draw: palette,
    en: [
      'A pixel’s palette',
      'How does adding one bit change the colours a pixel can show?',
      'Each bit has two states. Adding one more bit doubles the combinations you can store.',
      'How many bits let a pixel show 64 colours? What would one extra bit do?',
    ],
    si: [
      'පික්සලයක වර්ණ',
      'බිටුවක් එකතු කළ විට පික්සලයක පෙන්විය හැකි වර්ණ ගණන වෙනස් වන්නේ කෙසේද?',
      'බිටුවකට අවස්ථා දෙකකි. අමතර බිටුවක් සමඟ ගබඩා කළ හැකි සංයෝජන ගණන දෙගුණ වේ.',
      'වර්ණ 64 ක් පෙන්වීමට බිටු කීයක් අවශ්‍යද? තව බිටුවක් එක් කළොත් කුමක් සිදු වේද?',
    ],
    formula: (x) => '2' + '⁰¹²³⁴⁵⁶⁷⁸'[x],
    tint: '#f0ebff',
  },
  agriculture: {
    initial: 8,
    draw: irrigation,
    en: [
      'Watering the garden',
      'How long should a garden timer run to deliver the right amount of water?',
      'A steady flow of 2 litres per minute adds the same amount each minute. Volume equals flow × time.',
      'How long would it take to deliver 24 litres at the same flow rate?',
    ],
    si: [
      'වගාවට ජලය',
      'අවශ්‍ය ජල ප්‍රමාණය ලබා දීමට කොපමණ වේලාවක් ගත වේද?',
      'නියත ප්‍රවාහයකින් මිනිත්තුවකට ලීටර් 2 ක් ලැබේ. ජල පරිමාව = ප්‍රවාහ වේගය × කාලය.',
      'එම ප්‍රවාහ වේගයෙන් ජලය ලීටර් 24 ක් ලබා දීමට කොපමණ කාලයක් ගත වේද?',
    ],
    formula: (x) => '2 L/min × ' + x + ' min',
    tint: '#e6f8ec',
  },
  biosystems: {
    initial: 5,
    draw: rainTank,
    en: [
      'Harvesting rainwater',
      'How much rainwater can the school roof collect for the garden?',
      'Each 1 mm of rain delivers 1 L per square metre. The roof covers 20 m² of ground. The tank collects 80% of the water.',
      'How much rain would fill an empty tank to the 160 L mark?',
    ],
    si: [
      'වැසි ජලය රැස් කිරීම',
      'පාසල් වත්තට වතුර දීමට වහලයෙන් කොපමණ වැසි ජලයක් රැස් කරගත හැකිද?',
      'වර්ෂාපතනය 1 mm නම් සෑම වර්ග මීටරයකටම ජලය 1 L බැගින් ලැබේ. වහලයෙන් ආවරණය වන බිම් ප්‍රමාණය 20 m² කි. වැසි ජලයෙන් 80% ක් ටැංකියට එකතු වේ.',
      'හිස් ටැංකියක් 160 L සලකුණ දක්වා පිරෙන්නට කොපමණ වර්ෂාපතනයක් අවශ්‍යද?',
    ],
    formula: (x) => x + ' mm × 20 m² × 0.8',
    tint: '#e1f6f2',
  },
  'ol-science': {
    initial: 12,
    draw: cyclist,
    en: [
      'The ride to school',
      'How far can you cycle in the half hour before school?',
      'Distance equals speed × time. Half an hour at a steady speed takes you half as far as a full hour.',
      'If school is 9 km away, what speed gets you there in 30 minutes?',
    ],
    si: [
      'පාසලට පාපැදියෙන්',
      'පැය භාගයක් තුළ පාපැදියෙන් කොපමණ දුරක් යා හැකිද?',
      'දුර = වේගය × කාලය. එකම වේගයෙන් පැය භාගයකදී යා හැක්කේ පැයකදී යන දුරින් අඩකි.',
      'පාසලට දුර 9 km නම් මිනිත්තු 30 කින් එතැනට යාමට අවශ්‍ය වේගය කීයද?',
    ],
    formula: (x) => x + ' km/h × 0.5 h',
    tint: '#e1f5ff',
  },
  'ol-maths': {
    initial: 6,
    draw: floorPlan,
    en: [
      'Design a classroom',
      'What happens to floor space when we move one wall?',
      'Each square is 1 m². A room 6 m long gains 6 m² of floor for every extra metre of width.',
      'How wide must a 6 m long classroom be to have 48 m² of floor space?',
    ],
    si: [
      'පන්ති කාමර සැලැස්ම',
      'එක් බිත්තියක් වෙනස් කළ විට බිමේ වර්ගඵලයට කුමක් සිදු වේද?',
      'සෑම කොටුවක්ම 1 m² කි. දිග 6 m නම් පළල මීටරයකින් වැඩි කරන විට වර්ගඵලය 6 m² කින් වැඩි වේ.',
      'දිග 6 m හා බිමේ වර්ගඵලය 48 m² වන පන්ති කාමරයක පළල කීයද?',
    ],
    formula: (x) => '6 m × ' + x + ' m',
    tint: '#e9f4ff',
  },
};

// All instruments use a 526 × 182 view box. The right 320 units are the drawing area.
const repeat = (n, make) => Array.from({ length: n }, (_, i) => make(i)).join('');
const line = (d, stroke, width = 2, extra = '') =>
  `<path d="${d}" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" fill="none" ${extra}/>`;
const circle = (x, y, r, fill) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}"/>`;
const label = (x, y, text, size = 13, color = '#413b5d') =>
  `<text x="${x}" y="${y}" font-size="${size}" text-anchor="middle" font-weight="650" fill="${color}">${text}</text>`;
const point = (x, y, r, degrees) => [
  x + r * Math.cos((degrees * Math.PI) / 180),
  y - r * Math.sin((degrees * Math.PI) / 180),
];
const strip = (x, y, w, h, fill, r = 0) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" rx="${r}"/>`;
const gradient = (id, from, to) =>
  `<linearGradient id="${id}" x2="0" y2="1"><stop stop-color="${from}"/><stop offset="1" stop-color="${to}"/></linearGradient>`;
function mirror(x, y, id) {
  const ray = (angle, r) => point(353, 133, r, angle);
  const head = (angle, z) =>
    line(`M${point(...z, 10, angle + 145)} L${z} L${point(...z, 10, angle - 145)}`, '#c66b11', 3);
  const angle = 36 + y,
    end = ray(angle, 116);
  return `<defs>${gradient(id, '#76cdea', '#4987c5')}</defs>
    ${line('M216 133H494', '#a098bc', 1.5, 'stroke-dasharray="4 5"')}
    ${line('M353 133L' + ray(36, 158), '#9084b2', 1.8, 'stroke-dasharray="4 5"')}
    <path d="M353 133L${ray(36, 72)} A72 72 0 0 0 ${ray(angle, 72)} Z" fill="#ffe594"/>
    ${line(`M${ray(36, 72)} A72 72 0 0 0 ${ray(angle, 72)}`, '#dba321', 2)}
    <g transform="rotate(${-x} 353 133)">
      ${strip(248, 133, 210, 11, '#4e4991', 4)}
      ${strip(248, 133, 210, 8, `url(#${id})`, 4)}
      ${line('M252 135H452', '#d1f8ff', 2)}
      ${line('M353 133V16', '#8d84ac', 1.2, 'stroke-dasharray="3 5"')}
    </g>
    ${line(`M${ray(144, 147)}L353 133L${end}`, '#ffe2a3', 10)}
    ${line(`M${ray(144, 147)}L353 133L${end}`, '#f7ac1e', 4)}
    ${head(-36, ray(144, 77))}${head(angle, end)}
    ${circle(353, 133, 5, '#7946cc')}
    ${label(477, 103, y + '°', 17, '#96550a')}`;
}
function fountain(x, y, id) {
  const px = 228 + 44 * x,
    py = 144 - 12 * y;
  return `<defs>${gradient(id, '#9bdaff', '#e7f8ff')}</defs>
  <path d="M228 144 Q360 -72 492 144Z" fill="url(#${id})"/>
  ${repeat(7, (i) => line(`M${228 + i * 44} 26v118`, '#bdd7ea', 1) + label(228 + i * 44, 165, i, 12))}
  ${repeat(4, (i) => line(`M228 ${144 - 36 * i}H493`, '#bdd7ea', 1) + label(212, 148 - 36 * i, 3 * i, 12))}
  ${line('M228 18V144H502', '#8eabbf', 1.5)}
  ${line('M228 144 Q360 -72 492 144', '#358edf', 5)}
  ${line(`M228 ${py} H${px}V144`, '#7441cf', 2, 'stroke-dasharray="4 4"')}
  ${circle(px, py, 11, '#6846cb33') + circle(px, py, 7, 'white') + circle(px, py, 5, '#6236c9')}
  `;
}
function rhythm(x, y, id) {
  // One cycle occupies 15/x seconds. The full trace spans three seconds.
  const period = (280 * 5) / x;
  const pulse = [
    [0, 100],
    [0.12, 100],
    [0.16, 94],
    [0.21, 100],
    [0.28, 100],
    [0.32, 112],
    [0.39, 48],
    [0.45, 131],
    [0.51, 100],
    [0.64, 100],
    [0.73, 83],
    [0.82, 100],
    [1, 100],
  ];
  return `<defs>${gradient(id, '#ff9c99', '#db4576')}<clipPath id="${id}-cut">${strip(211, 40, 280, 100, 'white')}</clipPath></defs>
  ${repeat(15, (i) => line(`M${211 + 20 * i} 41v98`, '#eed1dd', 1))}
  ${repeat(6, (i) => line(`M211 ${40 + 20 * i}h280`, '#eed1dd', 1))}
  <g clip-path="url(#${id}-cut)">${line('M' + repeat(Math.ceil(x / 5), (i) => pulse.map(([a, b]) => `${211 + (a + i) * period},${b} `).join('')), '#ce3862', 2.8)}</g>
  ${line('M211 146v5h280v-5', '#aa6177', 1.3)}
  ${label(351, 169, '3 s')}
  <path transform="translate(462 18)" fill="url(#${id})" d="M12 21C-16 3 4 -7 12 4C19 -7 40 3 12 21"/>`;
}
function sun(x, y, r) {
  return `<g transform="translate(${x} ${y})">
  ${circle(0, 0, r * 1.5, '#ffcd543b') + circle(0, 0, r, '#ffbb42')}
  ${repeat(12, (i) => line(`M${point(0, 0, r + 5, i * 30)} L${point(0, 0, r + 10, i * 30)}`, '#ffbb42', 3))}
  </g>`;
}
function solar(x, y, id) {
  return `<defs>${gradient(id, '#7f9afa', '#274a95')}</defs>
  ${sun(454, 40, 19)}
  ${line('M208 160H499', '#e4d6b5', 3)}
  ${repeat(4, (i) => line(`M${247 + i * 68} 129v28`, '#9eafbd', 6))}
  <g transform="translate(234 39) skewX(-12)">
  ${repeat(
    8,
    (i) => `<g transform="translate(${(i % 4) * 68} ${Math.floor(i / 4) * 55})">
    ${strip(0, 2, 62, 49, i < x ? '#435578' : '#e6ddcb', 5)}
    ${strip(0, 0, 62, 48, i < x ? `url(#${id})` : '#fbf8e9', 5)}
    ${line('M15 0v48M31 0v48M47 0v48M0 16h62M0 32h62', i < x ? '#c6dcff' : '#ede6d4', 1.2)}
    </g>`,
  )}
  </g>`;
}
function gears(x, y, id) {
  // Scale both pitch radii together so the tooth pitch stays equal as the ratio changes.
  const scale = Math.min(2.65, 68 / x);
  const wheel = (cx, n, angle, paint) => {
    const r = n * scale;
    const tooth = (i, j, radius) => point(cx, 90, radius, angle + ((i + j) * 360) / n);
    const d = repeat(
      n,
      (i) =>
        [
          tooth(i, -0.34, r - 3),
          tooth(i, -0.2, r + 3),
          tooth(i, 0.2, r + 3),
          tooth(i, 0.34, r - 3),
        ].join(' ') + ' ',
    );
    return `<path d="M${d}Z" stroke="${paint}" stroke-linejoin="round" stroke-width="1.6" fill="${paint}"/>
      <circle cx="${cx}" cy="90" r="${r * 0.6}" fill="none" stroke="#ffffff57" stroke-width="${r * 0.18}"/>
      ${circle(cx, 90, r * 0.25, 'white') + circle(cx, 90, r * 0.13, '#49466a')}
      ${circle(...tooth(n / 4, 0, r * 0.78), Math.min(r * 0.11, 4), '#fff')}`;
  };
  const left = 355 - scale * x,
    right = 355 + scale * 12;
  return `<defs>${gradient(id, '#61ccc0', '#188a87')}${gradient(id + 'a', '#a789fb', '#6941bf')}</defs>
    ${wheel(left, 12, 0, `url(#${id}a)`)}
    ${wheel(right, x, 180 / x, `url(#${id})`)}
    ${line(`M${left} ${82 - 12 * scale}V36H228`, '#715aa1', 1.5)}
    ${line(`M${right + x * scale + 6} 90H476V66`, '#34847a', 1.5)}
    ${label(232, 29, '12', 14, '#6842af')}
    ${label(476, 59, x, 14, '#146d69')}`;
}
function palette(x, y) {
  const cols = 2 ** Math.ceil(x / 2),
    rows = y / cols;
  const w = 276 / cols,
    h = 144 / rows;
  return repeat(y, (i) => {
    const col = i % cols,
      row = Math.floor(i / cols);
    const hue = 245 + (340 * col) / cols;
    const tone = rows === 1 ? 58 : 78 - (42 * row) / (rows - 1);
    return strip(
      215 + w * col,
      19 + h * row,
      w - 2,
      h - 2,
      `hsl(${hue} 76% ${tone}%)`,
      Math.min(8, h / 5),
    );
  });
}

function irrigation(x, y, id) {
  const water = y * 2.8;
  return `<defs>${gradient(id, '#6cd0ff', '#348ad6')}${gradient(id + 'g', '#7bc878', '#31956c')}</defs>
  ${line('M205 159H502', '#b9d9c8', 2)}
  ${strip(224, 28, 84, 130, '#ffffffcc', 11)}
  ${strip(229, 151 - water, 74, water, `url(#${id})`, 5)}
  <rect x="224" y="28" width="84" height="130" rx="11" fill="none" stroke="#53849a" stroke-width="3"/>
  ${repeat(5, (i) => line(`M224 ${151 - i * 28}h15`, '#53849a', 2) + label(207, 155 - i * 28, i * 10, 12))}
  ${line('M308 121h20V39h45v10', '#517791', 7)}
  ${line('M365 50h16', '#335875', 5)}
  ${repeat(4, (i) => circle(362 + 7 * i, 64 + (i % 3) * 9, 2.7, '#4095e4'))}
  ${repeat(
    2,
    (i) => `<g transform="translate(${378 + i * 80} 107)">
    ${line('M0 4V-30', '#238665', 4)}
    <path d="M0 -11Q-32 -8 -35 -37Q-3 -39 0 -11 M0 -25Q-5 -57 30 -59Q37 -37 0 -25" fill="url(#${id}g)"/>
    ${line('M-1 -12L-20 -26 M0 -25L18 -44', '#389363', 1.7)}
    <path d="M-27 1h54L19 51h-38Z" fill="#e28762"/>
    ${strip(-31, -4, 62, 13, '#feab75', 4)}
  </g>`,
  )}
  `;
}
function rainTank(x, litres) {
  // A 320 L tank spans 88 units. The water and graduations use the same scale.
  const level = (volume) => 158 - (volume / 320) * 88;
  const frame = '#366175';
  return `${line('M207 160H476', '#83b6ae', 2)}
    ${repeat(11, (i) => line(`M${228 + i * 12} ${10 + (i % 3) * 6}l-4 9`, '#338acf', 2))}
    ${repeat(7, (i) => line(`M${273 + i * 12} ${29 + (i % 2) * 6}l-4 9`, '#338acf', 2))}
    <path d="M226 39L341 61V159H226Z" fill="#fff" stroke="${frame}" stroke-width="2"/>
    ${line('M215 35L352 61', '#305c68', 8)}
    ${line('M245 37L341 55l-6-6m6 6-8 3', '#2687c0', 2)}
    ${line('M346 64h13v-7M354 65h52v5', frame, 5)}
    ${line('M238 77v5h91v-5', '#7fa7a3', 1.5)}
    ${label(283, 101, '20 m²', 16, frame)}
    ${strip(247, 119, 73, 24, '#d6eef5', 2)}
    ${line('M271 119v24m24-24v24', '#fff', 3)}
    ${line('M367 158v-28', '#34835d', 3)}
    <path d="M367 148q-18-2-18-19 17 1 18 19M367 138q1-18 18-21-1 18-18 21" fill="#43a273"/>
    ${strip(390, 70, 76, 88, '#fff')}
    ${strip(390, level(litres), 76, 158 - level(litres), '#65c4e8')}
    ${line(`M390 ${level(litres)}h76`, '#167cab')}
    ${line('M390 70H466V158H390Z', frame, 2)}
    ${repeat(5, (i) => line(`M458 ${level(i * 80)}h8`, frame) + label(491, level(i * 80) + 4, i * 80 + ' L', 12, frame))}
    ${label(397, 42, '80%', 14, frame)}`;
}
function cyclist(x, y) {
  const pos = 242 + 15 * y;
  return `${sun(445, 42, 17)}
   <path fill="#cbe6ca" d="M198 128 Q268 18 344 90 Q419 0 515 128Z"/>
   <path fill="#9ed2b3" d="M198 128 Q256 71 318 92 T426 77 Q472 51 515 128Z"/>
   ${line('M199 130h315', '#927f9c', 4)}
   ${line(`M242 145H${pos}`, '#7444ca', 4)}
   ${repeat(4, (i) => line(`M${242 + 75 * i} 141v8`, '#807494', 2) + label(242 + 75 * i, 166, 5 * i + ' km', 12))}
   <g transform="translate(${pos} 113)">
    ${[-24, 24].map((cx) => `<circle cx="${cx}" cy="0" r="15" stroke="#343957" stroke-width="3" fill="#ffffff98"/>`).join('')}
    ${line('M-24 0L-9 -21L1 0H-24 M1 0L18 -19H-9 M24 0L15 -29H24', '#6b41bf', 3)}
    ${line('M-17 -23h11', '#333854', 4)}
    ${circle(0, -55, 9, '#ad6344')}
    <path d="M-10 -57a10 10 0 0 1 20 0h-20Z" fill="#443778"/>
    ${line('M-10 -24L-6 -43', '#f77649', 13)}
    ${line('M-10 -24L3 -15L0 -2', '#364470', 6)}
    ${line('M-5 -40L4 -30H15', '#ad6344', 4)}
    ${circle(0, 0, 4, '#333854')}
   </g>`;
}
function floorPlan(x, y, id) {
  const w = x * 21;
  return `<defs>${gradient(id, '#b09bff', '#865ae6')}</defs>
  ${strip(235, 25, 252, 126, '#ffffffd9', 3)}
  ${strip(235, 25, w, 126, `url(#${id})`, 3)}
  ${repeat(11, (i) => line(`M${256 + i * 21} 25v126`, i + 1 < x ? '#eeeaff' : '#cfddfb', 1.3))}
  ${repeat(5, (i) => line(`M235 ${46 + i * 21}h252`, '#cfddfb', 1.3))}
  ${line(`M235 25h${w}v126H235Z`, '#6340bd', 2.2)}
  ${line(`M235 159v5h${w}v-5M226 25h-5v126h5`, '#5f5886', 1.5)}
  ${label(235 + w / 2, 178, x + ' m', 12)}
  <g transform="translate(213 88) rotate(-90)">${label(0, 0, '6 m')}</g>`;
}

let instance = 0;
const format = (value) => Number(value.toFixed(2)).toLocaleString('en-US');

export function exploration(subject, si = false) {
  const model = models[subject.source];
  if (!model) return null;
  const { draw, formula, initial: x, tint } = model;
  const [title, question, idea, challenge] = si ? model.si : model.en;
  const lab =
    subject.source === 'physics'
      ? {
          control: si ? 'දර්පණයේ හැරීම' : 'Mirror turn',
          unit: '°',
          output: si ? 'කිරණයේ හැරීම' : 'Ray deflection',
          measure: '°',
          value: (x) => x * 2,
        }
      : localized(subject, si ? 'si' : 'en').lab;
  const id = 'explore' + ++instance;
  const element = document.createElement('div');
  element.className = 'workedExample';
  element.style.cssText =
    'width:100%;font-family:Inter,Noto,sans-serif;color:#222238;line-height:1.4';
  element.lang = si ? 'si' : 'en';
  const quantity = (value, unit) =>
    format(value) + (!unit || unit === '°' || unit === 'ක්' ? '' : ' ') + (unit || '');
  const y = lab.value(x);
  const value = quantity(x, lab.unit);
  const result = quantity(y, lab.measure);
  const text = `${lab.control} ${value} → ${lab.output} ${result}`;
  element.snapshot = () => ({ value: String(x), text });
  element.innerHTML = `
    <svg role="img" aria-label="${text}" viewBox="0 0 526 182"
      style="display:block;width:100%;height:auto;border-radius:16px;background:linear-gradient(120deg,${tint},${tint}99)">
      <text x="21" y="36" font-size="15" font-weight="560" fill="#524b68">${lab.control}</text>
      <text x="20" y="65" font-size="23" font-weight="680" fill="#29233c">${value}</text>
      ${line('M21 86H170', '#28234322', 1)}
      <text x="21" y="113" font-size="15" font-weight="560" fill="#524b68">${lab.output}</text>
      <text x="19" y="150" font-size="29" font-weight="760" fill="#29233c">${result}</text>
      ${draw(x, y, id)}
    </svg>
    <div style="margin-top:16px;text-align:center;font-weight:550;font-size:var(--board-font,18px);font-variant-numeric:tabular-nums">
      ${formula(x)} = <strong style="color:#6236c9">${result}</strong>
    </div>`;
  return { title, question, idea, challenge, element };
}
