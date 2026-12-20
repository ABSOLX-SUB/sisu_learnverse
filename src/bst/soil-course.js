const plots = [
  { ph: 5, ec: 1.4 },
  { ph: 6.5, ec: 1.4 },
  { ph: 6.5, ec: 3 },
];
const chips = [
  ['10YR 3/3', '59402b'],
  ['10YR 5/3', '967453'],
  ['2.5YR 4/6', '973e2c'],
  ['2.5YR 5/6', 'bb5940'],
  ['10YR 6/4', 'bf9667'],
  ['10YR 7/4', 'dbb786'],
];
const samplePairs = [
  [1, 0],
  [3, 2],
  [5, 4],
];
const masses = [30, 84, 114, 80];
function particleDensity([empty, dry, filled, water]) {
  const soil = dry - empty;
  const displaced = water + soil - filled;
  return { soil, displaced, density: soil / displaced };
}
function fieldCourse(t) {
  const { soil, displaced, density } = particleDensity(masses);
  const choose = (prompt, choices, answer, why) => ({ prompt, choices, answer, why });
  const dial = (prompt, min, max, step, start, unit, answer, why) => ({
    prompt,
    dial: { min, max, step, start, unit },
    answer,
    why,
  });
  const observations = samplePairs.flatMap((pair, i) =>
    pair.map((chip, k) => {
      const label = 'ABC'[i] + ' · ' + (k ? t('Moist', 'තෙත්') : t('Dry', 'වියළි'));
      return {
        ...choose(
          t(
            `Match sample ${label} to the nearest colour chip.`,
            `නියැදිය ${label} සඳහා වඩාත් ගැළපෙන වර්ණය තෝරන්න.`,
          ),
          chips.map((c) => c[0]),
          chip,
          t(
            `The sample matches ${chips[chip][0]}. Compare hue first, then lightness and chroma.`,
            `ආසන්නතම වර්ණය ${chips[chip][0]} යි. මුලින් පැහැයත් පසුව දීප්තිය හා තීව්‍රතාවත් සසඳන්න.`,
          ),
        ),
        chip,
        label,
      };
    }),
  );
  return [
    {
      name: t('Weather station', 'කාලගුණ මධ්‍යස්ථානය'),
      intro: t(
        'Read the wind sensor, count bucket tips and compare two thermometer readings.',
        'සුළං සංවේදකය නිරීක්ෂණය කර වර්ෂාමානයේ පෙරළීම් ගණන හා උෂ්ණත්ව පාඨාංක සසඳන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Wind spins the cups. Faster rotation indicates higher wind speed.',
            'සුළඟට කෝප්ප කැරකේ. වේගයෙන් කැරකීමෙන් වැඩි සුළං වේගයක් පෙන්වයි.',
          ),
        ],
        [
          1,
          10,
          t(
            'The bucket tips after collecting a fixed amount. Each tip here represents 0.2 mm of rainfall.',
            'නිශ්චිත ජල ප්‍රමාණයක් පිරුණු විට බඳුන පෙරළේ. මෙහි එක් පෙරළීමක් වැසි 0.2 mm යි.',
          ),
        ],
        [
          2,
          0,
          t(
            'Subtract the wet-bulb reading from the dry-bulb reading. Equal readings indicate saturated air in this model.',
            'වියළි බල්බ අගයෙන් තෙත් බල්බ අගය අඩු කරන්න. සමාන අගයන් සංතෘප්ත වාතය පෙන්වයි.',
          ),
        ],
      ],
      steps: [
        choose(
          t('Which quantity do the rotating cups measure?', 'කැරකෙන කෝප්ප මනින රාශිය කුමක්ද?'),
          [
            t('Wind direction', 'සුළං දිශාව'),
            t('Rainfall', 'වර්ෂාපතනය'),
            t('Wind speed', 'සුළං වේගය'),
          ],
          2,
          t(
            'An anemometer measures wind speed. A vane indicates direction.',
            'අනිලමානය වේගය මනියි. සුළං දිශා දර්ශකය දිශාව දක්වයි.',
          ),
        ),
        dial(
          t(
            'Set the number of tips to collect 2.4 mm of rain at 0.2 mm per tip.',
            'එක් පෙරළීමකට 0.2 mm නම් වැසි 2.4 mm සඳහා පෙරළීම් ගණන සකසන්න.',
          ),
          0,
          20,
          1,
          0,
          t('tips', 'පෙරළීම්'),
          12,
          '2.4 ÷ 0.2 = 12',
        ),
        dial(
          t(
            'Dry bulb 32 °C, wet bulb 26 °C. Record the difference.',
            'වියළි බල්බය 32 °C, තෙත් බල්බය 26 °C. වෙනස සටහන් කරන්න.',
          ),
          0,
          12,
          1,
          0,
          '°C',
          6,
          '32 − 26 = 6 °C',
        ),
      ],
    },
    {
      name: t('Choose a plot', 'බිම තෝරමු'),
      intro: t(
        'A crop needs pH 6–7 and electrical conductivity (EC) below 2 mS/cm. Check both limits before recommending a plot.',
        'බෝගයට pH 6–7 අතර හා විද්‍යුත් සන්නායකතාව (EC) 2 mS/cm ට අඩු විය යුතුය. බිම තේරීමට පෙර දෙකම බලන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'The pH probe measures acidity. Plot A has pH 5.0, below the crop’s range.',
            'pH ඉලෙක්ට්‍රෝඩයෙන් ආම්ලිකතාව මනියි. A හි pH 5.0 නිසා එය සීමාවට අඩුය.',
          ),
        ],
        [
          0,
          2,
          t(
            'Dissolved ions carry current. Plot C has acceptable pH but its EC is too high for this crop.',
            'දියවූ අයන ධාරාව ගෙනයයි. C හි pH සුදුසු වුවත් EC වැඩියි.',
          ),
        ],
        [
          0,
          1,
          t(
            'The two readings describe different properties. Plot B meets both conditions.',
            'පාඨාංක දෙකෙන් වෙනස් ගුණ දෙකක් දක්වයි. B සීමා දෙකම සපුරයි.',
          ),
        ],
      ],
      steps: [
        {
          ...choose(
            t(
              'Test all three plots, then select the one that meets both limits.',
              'බිම් තුනම පරීක්ෂා කර සීමා දෙකම සපුරන බිම තෝරන්න.',
            ),
            ['A', 'B', 'C'],
            1,
            t(
              'A is too acidic. C exceeds the EC limit. B has pH 6.5 and EC 1.4 mS/cm.',
              'A හි ආම්ලිකතාව වැඩියි. C හි EC වැඩියි. B හි pH 6.5 හා EC 1.4 mS/cm යි.',
            ),
          ),
          scan: true,
        },
        choose(
          t('Which reading rules out plot C?', 'C බිම නුසුදුසු කරන පාඨාංකය කුමක්ද?'),
          ['EC 3.0 mS/cm', 'pH 6.5', 'EC 1.4 mS/cm'],
          0,
          t(
            '3.0 mS/cm exceeds the limit of 2 mS/cm. Its pH is within range.',
            '3.0 mS/cm සීමාව වන 2 mS/cm ඉක්මවයි. pH සුදුසුය.',
          ),
        ),
        choose(
          t(
            'What prevents liquid from plot C affecting the next reading?',
            'C හි ද්‍රාවණය ඊළඟ පාඨාංකයට බලපෑම වළක්වන්නේ කෙසේද?',
          ),
          [
            t('Mix the samples', 'නියැදි මිශ්‍ර කරන්න'),
            t('Rinse the probe with distilled water', 'ආස්‍රැත ජලයෙන් ඉලෙක්ට්‍රෝඩය සෝදන්න'),
            t('Change the display unit', 'තිරයේ ඒකකය වෙනස් කරන්න'),
          ],
          1,
          t(
            'Rinsing removes residual ions that could change the reading.',
            'සේදීමෙන් පාඨාංකයට බලපාන ඉතිරි අයන ඉවත් වේ.',
          ),
        ),
      ],
    },
    {
      name: t('Measure soil pH', 'පසේ pH මනිමු'),
      intro: t(
        'Calibrate against two known buffers. Prepare a virtual soil sample, then read the meter.',
        'සම්මත ස්වාරක්ෂක දෙකකින් මානය ක්‍රමාංකනය කරන්න. අතථ්‍ය පස් නියැදිය සකසා මානය කියවන්න.',
      ),
      demo: [
        [
          0,
          4,
          t(
            'A buffer has a known pH. Match the reading to the label, then rinse the probe before switching buffers.',
            'ස්වාරක්ෂකයේ pH දන්නා අගයකි. ලේබලයට මානය ගළපා අනෙක් ද්‍රාවණයට පෙර ඉලෙක්ට්‍රෝඩය සෝදන්න.',
          ),
        ],
        [
          2,
          20,
          t(
            'In the guide, soil passes through a 2 mm sieve. The balance then measures 20 g.',
            'අත්වැල අනුව 2 mm පෙනේරයෙන් හළා පස් 20 g කිරන්න.',
          ),
        ],
        [
          3,
          100,
          t(
            'Add 100 mL of distilled water, stir and let the suspension settle before taking a stable reading.',
            'ආස්‍රැත ජලය 100 mL එකතු කර කලවම් කරන්න. නිරවුල් වූ පසු ස්ථාවර අගය කියවන්න.',
          ),
        ],
      ],
      steps: [
        dial(
          t(
            'The first buffer is pH 4.0. Correct the meter reading.',
            'පළමු ස්වාරක්ෂකයේ pH 4.0 යි. මානය නිවැරදි කරන්න.',
          ),
          3.5,
          4.5,
          0.1,
          4.3,
          'pH',
          4,
          t(
            'The reference is 4.0. The initial reading was 0.3 too high.',
            'සම්මතය 4.0 යි. මුල් අගය 0.3 කින් වැඩියි.',
          ),
        ),
        dial(
          t(
            'The probe has been rinsed. Match the second buffer, pH 7.0.',
            'ඉලෙක්ට්‍රෝඩය සෝදා ඇත. දෙවන ස්වාරක්ෂකයේ pH 7.0 ට ගළපන්න.',
          ),
          6.5,
          7.5,
          0.1,
          6.7,
          'pH',
          7,
          t(
            'The second point checks the scale near neutral pH.',
            'දෙවන ලක්ෂ්‍යයෙන් උදාසීන අගය ආසන්නයේ පරිමාණය පරීක්ෂා කරයි.',
          ),
        ),
        dial(
          t(
            'Weigh the guide’s portion of soil from the 2 mm sieve.',
            '2 mm පෙනේරයෙන් හැලූ පස් අත්වැලේ ප්‍රමාණයට කිරන්න.',
          ),
          0,
          40,
          1,
          5,
          'g',
          20,
          t('Use 20 g of sieved soil for this test.', 'මෙම පරීක්ෂණයට හැලූ පස් 20 g ගන්න.'),
        ),
        dial(
          t(
            'For 20 g of soil, add 5 mL of distilled water per gram.',
            'පස් 20 g සඳහා ග්‍රෑමයකට ආස්‍රැත ජලය 5 mL බැගින් එක් කරන්න.',
          ),
          0,
          150,
          5,
          25,
          'mL',
          100,
          '20 × 5 = 100 mL',
        ),
        choose(
          t(
            'The mixture has settled. The display reads pH 5.8 at 25 °C. Classify the soil.',
            'මිශ්‍රණය නිරවුල් වී ඇත. 25 °C දී pH 5.8 යි. පස වර්ග කරන්න.',
          ),
          [t('Neutral', 'උදාසීන'), t('Alkaline', 'ක්ෂාරීය'), t('Acidic', 'ආම්ලික')],
          2,
          t(
            '5.8 is below 7, the neutral value at 25 °C.',
            '5.8 යනු 25 °C දී උදාසීන අගය වන 7 ට අඩු අගයකි.',
          ),
        ),
      ],
    },
    {
      name: t('Match soil colours', 'පාංශු වර්ණ සසඳමු'),
      intro: t(
        'Compare samples A, B and C when dry and moist. These screen colours are illustrative. The text notes also identify each sample.',
        'A, B හා C පස් නියැදි වියළි හා තෙත් විට සසඳන්න. තිරයේ වර්ණ ආදර්ශ පමණි. ලිඛිත විස්තරයද භාවිත කරන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'In 10YR 5/3, 10YR is the hue, 5 is the lightness value and 3 is chroma.',
            '10YR 5/3 හි 10YR පැහැයයි. 5 දීප්ති අගයයි. 3 වර්ණ තීව්‍රතාවයි.',
          ),
        ],
        [
          1,
          0,
          t(
            'Compare the same soil in the same light. Here the moist sample is darker and has a lower value.',
            'එකම ආලෝකයේ එකම පස සසඳන්න. තෙත් නියැදිය අඳුරු නිසා එහි දීප්ති අගය අඩුය.',
          ),
        ],
        [
          2,
          0,
          t(
            'Record the moisture state beside every colour code. Sample B belongs to a redder hue family.',
            'වර්ණ කේතය සමඟ තෙතමන තත්ත්වය සටහන් කරන්න. B වැඩි රතු පැහැයක් දක්වයි.',
          ),
        ],
      ],
      steps: [
        ...observations,
        choose(
          t('In 8.5R 7/3, what does 7 represent?', '8.5R 7/3 හි 7 නිරූපණය කරන්නේ කුමක්ද?'),
          [t('Hue', 'පැහැය'), t('Value', 'දීප්තිය'), t('Chroma', 'තීව්‍රතාව')],
          1,
          t(
            'The number before the slash is value. A larger value means a lighter colour.',
            'ඇල ඉරට පෙර අංකය දීප්තියයි. වැඩි අගය ලා පැහැයකි.',
          ),
        ),
      ],
    },
    {
      name: t('Find particle density', 'සත්‍ය ඝනත්වය සොයමු'),
      intro: t(
        'Use a density bottle to find the volume of soil solids. The gaps between grains do not count. Assume water density is 1 g/cm³.',
        'ඝනත්ව බෝතලයෙන් පස් අංශුවල පරිමාව සොයන්න. අංශු අතර හිස් ඉඩ ගණන් නොගනී. ජල ඝනත්වය 1 g/cm³ ලෙස ගන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Weigh the empty bottle and then the bottle with dry soil. Subtract the bottle mass.',
            'හිස් බෝතලයත් පස සමඟ බෝතලයත් කිරන්න. හිස් බෝතලයේ ස්කන්ධය අඩු කරන්න.',
          ),
        ],
        [
          1,
          0,
          t(
            'Fill with water and remove trapped air in the virtual bottle. Bubbles occupy space and distort the result.',
            'අතථ්‍ය බෝතලයට ජලය දමා සිර වූ වාතය ඉවත් කරන්න. බුබුළු නිසා පරිමාව වෙනස් වේ.',
          ),
        ],
        [
          2,
          0,
          t(
            'Compare the water mass in a full bottle with and without soil. The difference gives the displaced water mass.',
            'පස් ඇති හා නැති විට පිරුණු බෝතලයේ ජල ස්කන්ධ සසඳන්න. වෙනස විස්ථාපිත ජලයේ ස්කන්ධයයි.',
          ),
        ],
      ],
      steps: [
        dial(
          t(
            'Empty bottle 30 g. Bottle with dry soil 84 g. Find the dry soil mass.',
            'හිස් බෝතලය 30 g යි. පස් සමඟ 84 g යි. වියළි පස් ස්කන්ධය සොයන්න.',
          ),
          0,
          90,
          1,
          30,
          'g',
          soil,
          '84 − 30 = 54 g',
        ),
        choose(
          t(
            'Air bubbles remain in the bottle. What needs to happen before weighing?',
            'බෝතලයේ වායු බුබුළු ඇත. කිරීමට පෙර කළ යුත්තේ කුමක්ද?',
          ),
          [
            t('Remove trapped air and fill to the mark', 'සිර වූ වාතය ඉවත් කර ලකුණට පුරවන්න'),
            t('Weigh with the bubbles', 'බුබුළු සමඟ කිරන්න'),
            t('Leave the outside wet', 'පිටත තෙත්ව තබන්න'),
          ],
          0,
          t(
            'Air replaces some water. Remove it and dry the outside to avoid a mass error.',
            'වාතය ජලයට ඇති ඉඩ ගනියි. වාතය ඉවත් කර පිටත වියළීමෙන් ස්කන්ධ දෝෂ අඩුවේ.',
          ),
        ),
        dial(
          t(
            'Full with water 80 g. Full with water and 54 g of soil 114 g. Find the volume displaced.',
            'ජලය පමණක් පිරවූ විට 80 g යි. පස් 54 g හා ජලය සමඟ 114 g යි. විස්ථාපිත පරිමාව සොයන්න.',
          ),
          0,
          50,
          1,
          10,
          'cm³',
          displaced,
          '80 + 54 − 114 = 20 g → 20 cm³',
        ),
        dial(
          t(
            'What is the particle density for 54 g of soil solids occupying 20 cm³?',
            '20 cm³ පරිමාවක ඇති පස් අංශු 54 g හි සත්‍ය ඝනත්වය කීයද?',
          ),
          1,
          4,
          0.1,
          1,
          'g/cm³',
          density,
          '54 ÷ 20 = 2.7 g/cm³',
        ),
      ],
    },
  ];
}

export { fieldCourse, plots, chips, samplePairs, masses, particleDensity };
