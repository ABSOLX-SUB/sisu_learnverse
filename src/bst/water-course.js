// Guide pp. 62–65. These are classroom simulation readings, not field measurements.
export const samples = [
  { sample: 'A', ph: 7.0, salt: 35, temp: 25 },
  { sample: 'B', ph: 4.0, salt: 5, temp: 25 },
  { sample: 'C', ph: 8.4, salt: 12, temp: 28 },
];
export const phPairs = [
  { sample: 'A', paper: 6, meter: 6.2, colour: 'cad458' },
  { sample: 'B', paper: 8, meter: 7.6, colour: '29af97' },
];
export const buffers = [7, 4, 11];
export const clarity = { start: 80, cloth: 55, settled: 20 };
export const reduction = (start, end) => (100 * (start - end)) / start;
export const modelMass = (ml) => (10 * ml) / 1000;
export function waterCourse(t) {
  const dial = (prompt, answer, min, max, step, start, unit, why) => ({
    prompt,
    answer,
    dial: { min, max, step, start, unit },
    why,
  });
  const choice = (prompt, choices, answer, why) => ({ prompt, choices, answer, why });
  const table = (prompt, tools, rows, why) => ({
    prompt,
    tools,
    rows,
    answer: rows.length * tools.length,
    why,
  });
  const meter = t('pH meter', 'pH මීටරය'),
    paper = t('pH paper', 'pH කඩදාසි');
  return {
    8: {
      name: t('Compare water samples', 'ජල නියැදි සසඳමු'),
      intro: t(
        'Three clear samples can have different properties. Use the virtual instruments to record pH, salinity and temperature in separate columns.',
        'පැහැදිලි ජල නියැදි තුනක ගුණ වෙනස් විය හැකියි. අතථ්‍ය උපකරණවලින් pH අගය, ලවණතාව හා උෂ්ණත්වය වෙන වෙනම සටහන් කරන්න.',
      ),
      demo: [
        [
          0,
          0,
          t(
            'Use distilled water on the virtual refractometer prism. Adjust the zero before testing the samples.',
            'අතථ්‍ය වර්තනමානයේ ප්‍රිස්මය මත ආස්‍රැත ජලය යොදා නියැදි මැනීමට පෙර ශුන්‍යය සකසන්න.',
          ),
        ],
        [
          1,
          3,
          t(
            'Select a cell to use its instrument. The probe is rinsed between samples. Wait for a stable reading before comparing the rows.',
            'අදාළ උපකරණය යෙදීමට කොටුවක් තෝරන්න. නියැදි අතර සංවේදකය සේදේ. පාඨාංකය ස්ථාවර වූ පසු පේළි සසඳන්න.',
          ),
        ],
        [
          1,
          8,
          t(
            'Check the units in your table. This exercise uses parts per million (ppm). The revision quiz also uses parts per thousand (ppt). 1 ppt = 1,000 ppm.',
            'මෙහි ලවණතාව මිලියනයකට කොටස් (ppm) ලෙස දැක්වේ. පුනරීක්ෂණයේදී දහසකට කොටස් (ppt) ද යෙදේ. 1 ppt = 1,000 ppm.',
          ),
        ],
      ],
      steps: [
        dial(
          t(
            'The distilled water reference reads high. Align the blue boundary with the zero mark.',
            'ආස්‍රැත ජලයේ පාඨාංකය වැඩියි. නිල් මායිම ශුන්‍ය ලකුණට ගළපන්න.',
          ),
          0,
          -5,
          5,
          1,
          3,
          'ppm',
          t(
            'With the reference at zero, the meter no longer adds an offset to every reading.',
            'යොමු අගය ශුන්‍ය වූ විට සෑම පාඨාංකයකටම එකතු වන දෝෂය ඉවත් වේ.',
          ),
        ),
        table(
          t(
            'Tap each empty cell to measure that property. Complete all three rows.',
            'එක් එක් ගුණය මැනීමට හිස් කොටුව තෝරන්න. පේළි තුනම පුරවන්න.',
          ),
          [meter, t('Salinity', 'ලවණතාව'), t('Temperature', 'උෂ්ණත්වය')],
          samples.map(({ ph, salt, temp }) => [ph.toFixed(1), salt + ' ppm', temp + ' °C']),
          t(
            'Each row belongs to one sample. Compare readings down the same column.',
            'එක් පේළියක් එක් නියැදියකට අයත් වේ. එකම තීරුවේ පාඨාංක සසඳන්න.',
          ),
        ),
        choice(
          t('Which sample is most acidic?', 'වැඩිම ආම්ලිකතාව ඇති නියැදිය කුමක් ද?'),
          ['A', 'B', 'C'],
          1,
          t(
            'B has the lowest pH at 4.0. A larger salinity reading does not imply a lower pH.',
            'B හි pH අගය 4.0 යි. එය අඩුම අගයයි. ලවණතාව වැඩි වූ පමණින් pH අගය අඩු නොවේ.',
          ),
        ),
        choice(
          t(
            'Compare only the samples at 25 °C. Which has the higher salinity?',
            '25 °C නියැදි පමණක් සසඳන්න. වැඩි ලවණතාව ඇත්තේ කුමක ද?',
          ),
          ['A', 'B', 'C'],
          0,
          t(
            'A and B are both at 25 °C. A reads 35 ppm and B reads 5 ppm. C is at 28 °C.',
            'A හා B දෙකම 25 °C යි. A හි 35 ppm ද B හි 5 ppm ද ලැබේ. C හි උෂ්ණත්වය 28 °C යි.',
          ),
        ),
        choice(
          t(
            'The quiz uses ppt. If 1 ppt equals 1,000 ppm, how would you write sample A’s 35 ppm?',
            'ප්‍රශ්නවල ppt යෙදේ. 1 ppt = 1,000 ppm නම් A හි 35 ppm ලියන්නේ කෙසේ ද?',
          ),
          ['35 ppt', '3.5 ppt', '0.035 ppt'],
          2,
          t(
            'Divide by 1,000 when moving from ppm to ppt. 35 ÷ 1,000 = 0.035 ppt.',
            'ppm සිට ppt වෙත හැරවීමට 1,000 න් බෙදන්න. 35 ÷ 1,000 = 0.035 ppt.',
          ),
        ),
      ],
    },
    9: {
      name: t('Check water pH', 'ජලයේ pH අගය මනිමු'),
      intro: t(
        'Compare a paper estimate with a digital reading for two new samples at 25 °C. One is distilled water and the other is chlorinated.',
        '25 °C දී නව නියැදි දෙකක කඩදාසි ඇස්තමේන්තුව හා ඩිජිටල් පාඨාංකය සසඳන්න. එකක ආස්‍රැත ජලයත් අනෙකේ ක්ලෝරිනීකෘත ජලයත් ඇත.',
      ),
      demo: [
        [
          0,
          7,
          t(
            'Start with the pH 7 buffer. This simulator then checks pH 4 and pH 11, rinsing between references.',
            'pH 7 ස්වාරක්ෂක ද්‍රාවණයෙන් අරඹන්න. ඉන්පසු pH 4 හා 11 පරීක්ෂා කෙරේ. සෑම මාරුවකදීම ඉලෙක්ට්‍රෝඩය සේදේ.',
          ),
        ],
        [
          4,
          0,
          t(
            'Compare the indicator strip with its colour chart. The number beside the strip gives the closest match.',
            'දර්ශක කඩදාසිය වර්ණ සටහන සමඟ සසඳන්න. පටිය අසල අංකය ආසන්නතම අගයයි.',
          ),
        ],
        [
          4,
          3,
          t(
            'Immerse the electrode in a separate portion and wait for a stable reading. Keep the meter and paper results side by side.',
            'වෙනම කොටසකට ඉලෙක්ට්‍රෝඩය දමා පාඨාංකය ස්ථාවර වන තෙක් සිටින්න. මීටරයේ හා කඩදාසියේ අගයන් යාබදව ලියන්න.',
          ),
        ],
      ],
      steps: [
        ...buffers.map((v, i) =>
          dial(
            t(
              'The probe is in the pH ' + v + ' buffer. Match the display to its reference value.',
              'සංවේදකය pH ' + v + ' ස්වාරක්ෂක ද්‍රාවණයේ ඇත. තිරයේ අගය යොමු අගයට සකසන්න.',
            ),
            v,
            0,
            14,
            0.1,
            [6.5, 4.4, 10.6][i],
            'pH',
            t(
              'The reference is pH ' +
                v +
                '. Matching a known buffer checks the meter at this point on the scale.',
              'යොමු අගය pH ' + v + ' යි. දන්නා අගයට ගැළපීමෙන් පරිමාණයේ මේ ස්ථානය පරීක්ෂා කෙරේ.',
            ),
          ),
        ),
        choice(
          t(
            'Before moving to a new sample, how do you avoid carrying buffer into it?',
            'නව නියැදියට ස්වාරක්ෂක ද්‍රාවණය මිශ්‍ර වීම වළක්වන්නේ කෙසේ ද?',
          ),
          [
            t('Wipe the bulb firmly', 'බල්බය තදින් පිසන්න'),
            t(
              'Rinse with distilled water and gently blot',
              'ආස්‍රැත ජලයෙන් සෝදා මෘදුව තෙත ඉවත් කරන්න',
            ),
            t('Transfer the probe directly', 'කෙළින්ම මාරු කරන්න'),
          ],
          1,
          t(
            'Rinsing removes residue. Gently blot the droplets without rubbing the sensing bulb.',
            'සේදීමෙන් අවශේෂ ඉවත් වේ. බල්බය අතුල්ලන්නේ නැතිව ජල බිඳු මෘදුව ඉවත් කරන්න.',
          ),
        ),
        table(
          t(
            'Measure both samples with paper and with the meter. The strip also shows its nearest numbered colour.',
            'නියැදි දෙකම කඩදාසියෙන් හා මීටරයෙන් මනින්න. පටියේ ආසන්නතම වර්ණ අංකය ද පෙන්වයි.',
          ),
          [paper, meter],
          phPairs.map((p) => [String(p.paper), p.meter.toFixed(1)]),
          t(
            'The chart gives a whole-number estimate. The meter displays tenths.',
            'වර්ණ සටහනෙන් පූර්ණ සංඛ්‍යාවක් ලෙස ආසන්න අගය ලැබේ. මීටරය දශම ස්ථානයක් ද පෙන්වයි.',
          ),
        ),
        dial(
          t(
            'For B, find the absolute difference between the paper and meter readings.',
            'B සඳහා කඩදාසි හා මීටර් පාඨාංක අතර වෙනසෙහි විශාලත්වය සොයන්න.',
          ),
          0.4,
          0,
          2,
          0.1,
          1,
          'pH',
          t(
            'The strip is closest to 8. The meter reads 7.6. The difference is 8.0 − 7.6 = 0.4.',
            'පටිය 8 ට ආසන්නයි. මීටරයේ 7.6 යි. වෙනස 8.0 − 7.6 = 0.4 යි.',
          ),
        ),
        choice(
          t(
            'Can pH alone identify which sample was chlorinated?',
            'pH අගයෙන් පමණක් ක්ලෝරිනීකෘත නියැදිය හඳුනාගත හැකි ද?',
          ),
          [
            t('Yes, always the lower pH', 'ඔව්, අඩු pH අගය ඇති එකයි'),
            t('Yes, always the higher pH', 'ඔව්, වැඩි pH අගය ඇති එකයි'),
            t('No, check for residual chlorine', 'බැහැ, අවශිෂ්ට ක්ලෝරීන් පරීක්ෂා කරන්න'),
          ],
          2,
          t(
            'pH describes acidity. It cannot tell you how much residual chlorine a sample contains.',
            'pH මඟින් ආම්ලිකතාව දැක්වේ. අවශිෂ්ට ක්ලෝරීන් ප්‍රමාණය එයින් හෙළි නොවේ.',
          ),
        ),
        choice(
          t(
            'A separate simulated test detects residual chlorine only in B. Which sample can you now identify as chlorinated?',
            'වෙනම අතථ්‍ය පරීක්ෂණයකදී අවශිෂ්ට ක්ලෝරීන් හමු වූයේ B හි පමණි. ක්ලෝරිනීකෘත නියැදිය කුමක් ද?',
          ),
          ['A', 'B', t('Both', 'දෙකම')],
          1,
          t(
            'The chlorine-specific result identifies B in this pair. Record it separately from pH.',
            'මේ යුගලයේ B හඳුනාගත හැක්කේ ක්ලෝරීන් පරීක්ෂණයෙනි. එය pH අගයෙන් වෙන්ව ලියන්න.',
          ),
        ),
      ],
    },
    10: {
      name: t('Clear cloudy water', 'බොර ජලය පිරිපහදු කරමු'),
      intro: t(
        'Compare cloth filtration with settling after coagulation. These are simulated measurements for a classroom exercise. Never use this exercise as a drinking-water recipe.',
        'රෙදි පෙරීම හා කැටි ගැසීමෙන් පසු තැන්පත් වීම සසඳන්න. මේවා පාඩමට අදාළ අතථ්‍ය අගයන් පමණි. පානීය ජලය සැකසීමට මේ ක්‍රමය භාවිත නොකරන්න.',
      ),
      demo: [
        [
          0,
          250,
          t(
            'Split the same cloudy sample into two equal portions. Both start at 80 NTU, a measure of turbidity.',
            'එකම බොර ජල නියැදිය සමාන කොටස් දෙකකට බෙදන්න. මුලදී දෙකේම ආවිලතාව 80 NTU යි.',
          ),
        ],
        [
          1,
          0,
          t(
            'Pour A through cloth. Larger pieces stay on the mesh while finer particles pass through.',
            'A රෙදි කැබැල්ලෙන් පෙරන්න. විශාල කැබලි රෙදි මත රැඳෙන අතර සියුම් අංශු හරහා යයි.',
          ),
        ],
        [
          4,
          100,
          t(
            'In B the coagulant helps small particles cluster. Watch the clumps settle, then compare the water above them with A.',
            'B හි කැටිකාරකය නිසා සියුම් අංශු එකතු වේ. කැටි පහළට යන අයුරු බලා ඉහළ ජලය A සමඟ සසඳන්න.',
          ),
        ],
      ],
      steps: [
        dial(
          t(
            'Set each portion to a quarter of a litre. Read the volume in millilitres.',
            'එක් කොටසක් ලීටරයකින් හතරෙන් එකකට සකසන්න. පරිමාව මිලිලීටර්වලින් කියවන්න.',
          ),
          250,
          50,
          500,
          25,
          125,
          'mL',
          t(
            '1,000 ÷ 4 = 250 mL. Equal starting volumes make the comparison fair.',
            '1,000 ÷ 4 = 250 mL. සමාන පරිමා ගත් විට සාධාරණව සසඳන්න පුළුවන්.',
          ),
        ),
        choice(
          t(
            'After filtering A through cloth, why does the water still look cloudy?',
            'A රෙදි කැබැල්ලෙන් පෙරූ පසුවත් බොර ලෙස පෙනෙන්නේ ඇයි?',
          ),
          [
            t('The cloth traps every particle', 'සෑම අංශුවක්ම රෙදි මත රැඳේ'),
            t('Fine particles pass through the gaps', 'සියුම් අංශු සිදුරු තුළින් යයි'),
            t('All the water evaporates', 'සියලුම ජලය වාෂ්ප වේ'),
          ],
          1,
          t(
            'The cloth catches larger pieces. Suspended fines still scatter light, giving a reading of 55 NTU.',
            'විශාල කැබලි රෙදි මත රැඳේ. ඉතිරි සියුම් අංශු ආලෝකය විසුරුවන නිසා පාඨාංකය 55 NTU යි.',
          ),
        ),
        dial(
          t(
            'In this simulation the supplied alum mass is 10 mg for 1,000 mL. Set the balance to the proportional mass for B (250 mL).',
            'මෙම අනුකරණයේ 1,000 mL සඳහා ලබා දී ඇති ඇලම් ස්කන්ධය 10 mg යි. B හි 250 mL සඳහා සමානුපාතික ස්කන්ධයට තුලාව සකසන්න.',
          ),
          modelMass(250),
          0,
          10,
          0.5,
          5,
          'mg',
          t(
            'B holds a quarter of the reference volume. The model uses 10 × 250 ÷ 1,000 = 2.5 mg.',
            'B හි පරිමාව යොමු පරිමාවෙන් හතරෙන් එකයි. අනුකරණයේ අගය 10 × 250 ÷ 1,000 = 2.5 mg යි.',
          ),
        ),
        choice(
          t(
            'The virtual stirrer has mixed B. What allows the clumps to collect at the bottom?',
            'අතථ්‍ය කූරෙන් B මිශ්‍ර කළා. කැටි පතුලේ එකතු වීමට ඉඩ දෙන්නේ කෙසේ ද?',
          ),
          [
            t('Keep the liquid still', 'ද්‍රවය නිශ්චලව තබන්න'),
            t('Keep stirring vigorously', 'දිගටම වේගයෙන් කලතන්න'),
            t('Shake both samples', 'නියැදි දෙකම සොලවන්න'),
          ],
          0,
          t(
            'Once clumps form, leave the water still so gravity can draw them down.',
            'කැටි සෑදුණු පසු ගුරුත්වයෙන් ඒවා පහළට යාමට ජලය නිශ්චලව තබන්න.',
          ),
        ),
        dial(
          t(
            'Move the time slider until the settling animation finishes. Observe the sediment in B.',
            'තැන්පත් වීමේ දර්ශනය අවසන් වන තෙක් කාල පාලකය ගෙන යන්න. B හි අවසාදිතය බලන්න.',
          ),
          100,
          0,
          100,
          5,
          0,
          '%',
          t(
            'The sediment collects at the base. The water above it reads 20 NTU. This slider shows playback progress.',
            'අවසාදිතය පතුලේ රැඳේ. ඉහළ ජලයේ අගය 20 NTU යි. පාලකයෙන් දර්ශනයේ ප්‍රගතිය පෙන්වයි.',
          ),
        ),
        dial(
          t(
            'B started at 80 NTU and ended at 20 NTU. Find the percentage decrease in turbidity.',
            'B හි ආවිලතාව 80 NTU සිට 20 NTU දක්වා අඩු විය. අඩු වූ ප්‍රතිශතය සොයන්න.',
          ),
          reduction(clarity.start, clarity.settled),
          0,
          100,
          5,
          40,
          '%',
          t(
            'The drop is 60 NTU. Divide by the starting value. 60 ÷ 80 × 100 = 75%.',
            'අඩු වීම 60 NTU යි. එය මුල් අගයෙන් බෙදන්න. 60 ÷ 80 × 100 = 75%.',
          ),
        ),
        choice(
          t(
            'Which conclusion follows from the final readings?',
            'අවසන් පාඨාංක අනුව නිවැරදි නිගමනය කුමක් ද?',
          ),
          [
            t('Both are proven safe to drink', 'දෙකම පානයට සුදුසු බව තහවුරුයි'),
            t('A has lower turbidity', 'A හි ආවිලතාව අඩුයි'),
            t(
              'B is clearer, but drinking quality is unknown',
              'B වඩා පැහැදිලියි. පානයට සුදුසු බව තහවුරු නැහැ',
            ),
          ],
          2,
          t(
            '20 NTU is lower than 55 NTU. Turbidity alone cannot establish drinking quality.',
            '20 NTU යනු 55 NTU ට වඩා අඩු අගයකි. ආවිලතාව පමණක් පානයට සුදුසු බව තහවුරු නොකරයි.',
          ),
        ),
      ],
    },
  };
}
