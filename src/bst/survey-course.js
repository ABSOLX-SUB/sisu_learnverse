// Simulated observations for the Grade 12 field exercises, guide pp. 59–62.
// Use centimetres for staff arithmetic to avoid fractional slider mismatches.
export const sights = [
  { station: 'A', upper: 260, middle: 255, lower: 250 },
  { station: 'B', upper: 151, middle: 145, lower: 139 },
];
export const distance = ({ upper, lower }) => upper - lower; // K=100, C=0, horizontal line of sight
export const chain = { leg: 10, e: 3, d: 11, offset: 4 };
export const diagonal = Math.SQRT2 * chain.leg;
export function plotArea({ leg, e, d, offset }) {
  return leg ** 2 / 2 + ((Math.SQRT2 * leg + d - e) * offset) / 2;
}
export const levels = [
  { station: 'A', reading: 150 },
  { station: 'X', reading: 80 },
  { station: 'B', reading: 210 },
];
export function levelBook(rows, benchmark) {
  const line = benchmark + rows[0].reading;
  return rows.map(({ station, reading }, i) => ({
    station,
    reading,
    change: i ? rows[i - 1].reading - reading : 0,
    rl: line - reading,
  }));
}
export const book = levelBook(levels, 10000);
export const metres = (cm) => (cm / 100).toFixed(2) + ' m';

export function surveyCourse(t) {
  const dial = (prompt, answer, min, max, step, start, unit, why) => ({
    prompt,
    answer,
    dial: { min, max, step, start, unit },
    why,
  });
  const pick = (prompt, choices, answer, why) => ({ prompt, choices, answer, why });
  const centre = () =>
    dial(
      t(
        'Turn the levelling screw until the bubble is between the two centre marks.',
        'බුබුල මැද ඉරි දෙක අතරට එන තෙක් මට්ටම් ඉස්කුරුප්පුව කරකවන්න.',
      ),
      0,
      -5,
      5,
      1,
      -4,
      '',
      t(
        'At zero the bubble is centred. Now the middle wire gives a horizontal line of sight.',
        'ශුන්‍යයේදී බුබුල මධ්‍යයේ පවතී. දැන් මැද කෙඳියේ දෘෂ්ටි රේඛාව තිරස් වේ.',
      ),
    );
  const [a, b] = sights;
  const run = distance(a) + distance(b),
    rise = a.middle - b.middle;
  const [start, x, end] = book;
  const stake = (name, target, initial) =>
    dial(
      t(
        'Slide the peg along AC until the tape from ' +
          name +
          ' makes a right angle with AC. Record the distance along AC from A.',
        'AC මත කූඤ්ඤය ගෙන යමින් ' +
          name +
          ' සිට එන පටිය AC ට ලම්බ කරන්න. A සිට කූඤ්ඤයට ඇති දුර සටහන් කරන්න.',
      ),
      target,
      0,
      14,
      1,
      initial,
      'm',
      t(
        'At ' +
          target +
          ' m the angle is 90°. The shortest distance from ' +
          name +
          ' to AC is 4 m.',
        'මීටර් ' + target + ' දී කෝණය 90° යි. ' + name + ' සිට AC ට ඇති කෙටිම දුර 4 m යි.',
      ),
    );
  return {
    5: {
      name: t('Measure a gradient', 'බෑවුම මනිමු'),
      intro: t(
        'Will water run from A to B? Set up the level at C between two upright staffs. Compare their readings along the same horizontal sight line.',
        'ජලය A සිට B වෙත ගලයි ද? සිරස් මට්ටම් යෂ්ටි දෙක අතර C හි ලෙවලය තබා එකම තිරස් දෘෂ්ටි රේඛාව ඔස්සේ පාඨාංක සසඳන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Centre the bubble with the foot screw. A tilted telescope changes the staff reading.',
            'පාද ඉස්කුරුප්පුවෙන් බුබුල මැදට ගන්න. දුරේක්ෂය ඇල වූ විට යෂ්ටි පාඨාංකය වෙනස් වේ.',
          ),
        ],
        [
          1,
          10,
          t(
            'Sight A. Subtract the lower reading from the upper one. With this instrument, multiply the difference in metres by 100 to find CA.',
            'A දෙස බලන්න. ඉහළ පාඨාංකයෙන් පහළ පාඨාංකය අඩු කරන්න. CA ලබා ගැනීමට මීටර්වලින් ලැබෙන වෙනස 100 න් ගුණ කරන්න.',
          ),
        ],
        [
          3,
          22,
          t(
            'Turn to B. Add CA and CB for the horizontal distance. The smaller middle reading marks the higher ground.',
            'B දෙසට හරවන්න. තිරස් දුරට CA හා CB එකතු කරන්න. කුඩා මැද පාඨාංකය ඇති බිම වඩා උසයි.',
          ),
        ],
      ],
      steps: [
        centre(),
        dial(
          t(
            'Read staff A. Find CA using 100 × (upper − lower).',
            'A යෂ්ටිය කියවන්න. 100 × (ඉහළ − පහළ) මඟින් CA සොයන්න.',
          ),
          distance(a),
          0,
          25,
          1,
          5,
          'm',
          t(
            'The outer wires span 2.60 − 2.50 = 0.10 m. Multiplying by 100 gives 10 m.',
            'පිටත කෙඳි අතර පරතරය 2.60 − 2.50 = 0.10 m යි. එය 100 න් ගුණ කළ විට 10 m යි.',
          ),
        ),
        dial(
          t(
            'Sight B. How far is B from the level at C?',
            'B දෙස බලන්න. C හි ලෙවලයේ සිට B ට දුර කීය ද?',
          ),
          distance(b),
          0,
          25,
          1,
          6,
          'm',
          t(
            'CB = 100 × (1.51 − 1.39) = 12 m. Use the outer wires for distance.',
            'CB = 100 × (1.51 − 1.39) = 12 m. දුර සඳහා පිටත කෙඳි දෙක භාවිත කරන්න.',
          ),
        ),
        dial(
          t(
            'C lies between A and B. Find the horizontal distance AB.',
            'C පිහිටන්නේ A හා B අතරයි. AB තිරස් දුර සොයන්න.',
          ),
          run,
          0,
          40,
          1,
          12,
          'm',
          t(
            'The two lengths join at C. AB = 10 + 12 = 22 m.',
            'දුර දෙක C හිදී එක් වේ. AB = 10 + 12 = 22 m.',
          ),
        ),
        pick(
          t(
            'Compare the middle readings. How does the ground change from A to B?',
            'මැද පාඨාංක සසඳන්න. A සිට B දක්වා බිම වෙනස් වන්නේ කෙසේ ද?',
          ),
          [
            t('Falls 1.10 m', '1.10 m බසියි'),
            t('Rises 1.10 m', '1.10 m නගියි'),
            t('Rises 4.00 m', '4.00 m නගියි'),
          ],
          1,
          t(
            'The staff at B reaches the sight line sooner. B is 2.55 − 1.45 = 1.10 m higher. Water would flow towards A.',
            'B යෂ්ටියේ අඩු උසකදී දෘෂ්ටි රේඛාව හමු වේ. B පිහිටන්නේ 2.55 − 1.45 = 1.10 m ඉහළින්. ජලය A දෙසට ගලයි.',
          ),
        ),
        dial(
          t(
            'Calculate the percentage gradient from A to B. Divide the rise by the horizontal distance, then multiply by 100.',
            'A සිට B දක්වා බෑවුම ප්‍රතිශතයක් ලෙස සොයන්න. නැග්ම තිරස් දුරින් බෙදා 100 න් ගුණ කරන්න.',
          ),
          rise / run,
          0,
          15,
          1,
          2,
          '%',
          t(
            '1.10 ÷ 22 × 100 = 5%. The ground rises 5 cm for every horizontal metre.',
            '1.10 ÷ 22 × 100 = 5%. තිරස් මීටරයකට බිම 5 cm ඉහළ යයි.',
          ),
        ),
      ],
    },
    6: {
      name: t('Survey a five-sided plot', 'පස් කොන් ඉඩම මනිමු'),
      intro: t(
        'Estimate the land available for planting. Run a baseline from A to C, then measure perpendicular offsets to E and D.',
        'වගා කළ හැකි බිම් ප්‍රමාණය සොයමු. A සිට C දක්වා පාදක රේඛාව යොදා E හා D වෙත ලම්බ දුර මනින්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Mark the boundary with ranging rods. AB and BC are each 10 m and meet at a right angle. Stretch the chain along AC.',
            'මං ලකුණු රිටිවලින් මායිම සලකුණු කරන්න. AB හා BC එකිනෙකට ලම්බ වන අතර දිග 10 m බැගිනි. AC දිගේ දම්වැල අදින්න.',
          ),
        ],
        [
          1,
          3,
          t(
            'Move the foot of the tape along AC. Its shortest length to E is the perpendicular offset. Repeat for D.',
            'පටියේ කෙළවර AC දිගේ ගෙන යන්න. E වෙත ඇති කෙටිම දුර ලම්බ දුරයි. D සඳහාත් නැවත කරන්න.',
          ),
        ],
        [
          4,
          0,
          t(
            'The two offsets divide the upper plot into a triangle, a rectangle and another triangle. Add these to triangle ABC.',
            'ලම්බ දෙකෙන් ඉහළ කොටස ත්‍රිකෝණ දෙකකට හා සෘජුකෝණාස්‍රයකට බෙදේ. ඒවායේ වර්ගඵලවලට ABC වර්ගඵලය එකතු කරන්න.',
          ),
        ],
      ],
      steps: [
        pick(
          t(
            'AB and BC meet at 90°. Which length matches diagonal AC to two decimal places?',
            'AB හා BC අතර කෝණය 90° යි. AC විකර්ණයේ දිග දශම ස්ථාන දෙකකට කීය ද?',
          ),
          ['10.00 m', '20.00 m', '14.14 m'],
          2,
          t(
            'AC² = 10² + 10². Taking the square root of 200 gives about 14.14 m.',
            'AC² = 10² + 10². 200 හි වර්ගමූලය ආසන්න වශයෙන් 14.14 m යි.',
          ),
        ),
        stake('E', chain.e, 8),
        stake('D', chain.d, 4),
        dial(
          t(
            'Find the area of the right triangle ABC. Use AB as the base.',
            'ABC සෘජුකෝණී ත්‍රිකෝණයේ වර්ගඵලය සොයන්න. පාදය ලෙස AB ගන්න.',
          ),
          50,
          0,
          120,
          5,
          30,
          'm²',
          t(
            'BC is perpendicular to AB. Half of 10 × 10 gives 50 m².',
            'BC යනු AB ට ලම්බ උසයි. 10 × 10 හි අඩක් 50 m² යි.',
          ),
        ),
        pick(
          t(
            'The offsets are both 4 m. Add the two end triangles and the middle rectangle above AC. What is the area of ACDE?',
            'ලම්බ දෙකම 4 m යි. AC ට ඉහළින් දෙපස ත්‍රිකෝණ හා මැද සෘජුකෝණාස්‍රයේ වර්ගඵල එකතු කරන්න. ACDE වර්ගඵලය කීය ද?',
          ),
          ['44.28 m²', '56.56 m²', '32.00 m²'],
          0,
          t(
            'The widths are 3, 8 and 3.14 m. Half the end widths times 4, plus 8 × 4, gives 6 + 32 + 6.28 = 44.28 m².',
            'පළල 3, 8 හා 3.14 m යි. අග කොටස් දෙකේ පළලේ අඩක් 4 න් ගුණ කර 8 × 4 එකතු කරන්න. 6 + 32 + 6.28 = 44.28 m².',
          ),
        ),
        pick(
          t(
            'How much planting area lies inside the whole boundary?',
            'සම්පූර්ණ මායිම තුළ වගා බිමේ වර්ගඵලය සොයන්න.',
          ),
          ['50.00 m²', plotArea(chain).toFixed(2) + ' m²', '144.28 m²'],
          1,
          t(
            'AC separates the two areas. Add each once. 50 + 44.28 = 94.28 m².',
            'AC රේඛාවෙන් වෙන් වූ කොටස් දෙක එක් වරක් බැගින් එකතු කරන්න. 50 + 44.28 = 94.28 m².',
          ),
        ),
      ],
    },
    7: {
      name: t('Keep a level book', 'මට්ටම් පොත පුරවමු'),
      intro: t(
        'Follow the route A → X → B with one instrument setup. A has a known reduced level of 100.00 m. Record the height of each point relative to the same datum.',
        'එකම උපකරණ පිහිටුමෙන් A → X → B මාර්ගය ඔස්සේ මනින්න. A හි ඌනිත උස 100.00 m යි. එකම මූලික මට්ටමට සාපේක්ෂව එක් එක් ලක්ෂ්‍යයේ උස ලියන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Level the instrument. Take the first reading on the known point A. This is the backsight.',
            'උපකරණය මට්ටම් කරන්න. උස දන්නා A හි මුල් පාඨාංකය ගන්න. එය පසු දැක්මයි.',
          ),
        ],
        [
          2,
          0,
          t(
            'Turn to X for an intermediate sight. A smaller reading means the staff stands on higher ground.',
            'අතරමැදි දැක්ම සඳහා X දෙසට හරවන්න. කුඩා පාඨාංකයක් ලැබෙන්නේ ඉහළ බිමක යෂ්ටිය තිබෙන විටයි.',
          ),
        ],
        [
          4,
          0,
          t(
            'Finish with the foresight at B. Check that the total rise minus the total fall equals the final level minus the starting level.',
            'B හි ඉදිරි දැක්ම ගන්න. මුළු නැග්මෙන් මුළු බැස්ම අඩු කළ විට අවසාන හා මුල් ඌනිත උස අතර වෙනස ලැබේ දැයි බලන්න.',
          ),
        ],
      ],
      steps: [
        centre(),
        dial(
          t(
            'A is at 100.00 m. Add the backsight to find the height of the sight line.',
            'A හි ඌනිත උස 100.00 m යි. පසු දැක්ම එකතු කර දෘෂ්ටි රේඛාවේ උස සොයන්න.',
          ),
          (start.rl + start.reading) / 100,
          99,
          103,
          0.1,
          100,
          'm',
          t(
            '100.00 + 1.50 = 101.50 m. This sight line stays fixed for all three readings.',
            '100.00 + 1.50 = 101.50 m. පාඨාංක තුනටම දෘෂ්ටි රේඛාවේ උස එකමය.',
          ),
        ),
        pick(
          t(
            'Compare A with X. Which entry belongs in the change column?',
            'A හා X සසඳන්න. උස වෙනස සඳහා යෙදිය යුතු අගය කුමක් ද?',
          ),
          [
            t('Fall 0.70 m', 'බැස්ම 0.70 m'),
            t('Rise 2.30 m', 'නැග්ම 2.30 m'),
            t('Rise 0.70 m', 'නැග්ම 0.70 m'),
          ],
          2,
          t(
            '1.50 − 0.80 = +0.70 m. A shorter reading at X means a rise.',
            '1.50 − 0.80 = +0.70 m. X හි පාඨාංකය අඩු බැවින් එය නැග්මකි.',
          ),
        ),
        dial(
          t(
            'Enter the reduced level at X. Add the rise to the previous level.',
            'X හි ඌනිත උස යොදන්න. පෙර උසට නැග්ම එකතු කරන්න.',
          ),
          x.rl / 100,
          98,
          103,
          0.1,
          99,
          'm',
          t(
            '100.00 + 0.70 = 100.70 m. You can also subtract 0.80 from 101.50.',
            '100.00 + 0.70 = 100.70 m. 101.50 න් 0.80 අඩු කළත් එම අගයම ලැබේ.',
          ),
        ),
        dial(
          t(
            'The staff reading increases from X to B. Enter the size of the fall.',
            'X සිට B දක්වා යෂ්ටි පාඨාංකය වැඩි වේ. බැස්මේ ප්‍රමාණය යොදන්න.',
          ),
          -end.change / 100,
          0,
          3,
          0.1,
          0.5,
          'm',
          t(
            '2.10 − 0.80 = 1.30 m. B is lower than X by this amount.',
            '2.10 − 0.80 = 1.30 m. B පිහිටන්නේ X ට වඩා එතරම් පහළිනි.',
          ),
        ),
        dial(
          t(
            'What is the reduced level at B? Subtract the fall from the level at X.',
            'B හි ඌනිත උස කීය ද? X හි උසින් බැස්ම අඩු කරන්න.',
          ),
          end.rl / 100,
          98,
          103,
          0.1,
          102,
          'm',
          t(
            '100.70 − 1.30 = 99.40 m. Check by subtracting the foresight from 101.50 m.',
            '100.70 − 1.30 = 99.40 m. 101.50 m න් ඉදිරි දැක්ම අඩු කර පරීක්ෂා කරන්න.',
          ),
        ),
        pick(
          t(
            'Check the field book. What is the signed change from A to B?',
            'මට්ටම් පොත පරීක්ෂා කරන්න. A සිට B දක්වා ලකුණ සහිත උස වෙනස කීය ද?',
          ),
          ['+0.60 m', '−0.60 m', '−1.30 m'],
          1,
          t(
            'Rise − fall = 0.70 − 1.30 = −0.60 m. This matches 99.40 − 100.00 and backsight minus foresight.',
            'නැග්ම − බැස්ම = 0.70 − 1.30 = −0.60 m. මෙය 99.40 − 100.00 ටත් පසු දැක්මෙන් ඉදිරි දැක්ම අඩු කළ විට ලැබෙන අගයටත් සමානය.',
          ),
        ),
      ],
    },
  };
}
