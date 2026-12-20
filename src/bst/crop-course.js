import { lessonTools } from './lesson-tools.js';

// Sinhala guide pp. 85–87 and 93–94. Sample readings and orders are illustrative.
export const samples = [
  { ph: 3.4, firmness: 26, brix: 8 },
  { ph: 3.8, firmness: 16, brix: 13 },
  { ph: 4.3, firmness: 7, brix: 19 },
];
export const mangoReadings = [10, 12, 14];
export const jamRange = [10, 17];
export const inRange = (value) => value >= jamRange[0] && value <= jamRange[1];
export const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
export const colourBatch = Array.from({ length: 20 }, (_, i) => ![1, 7, 13, 19].includes(i));
export function cropCourse(t) {
  const { pick, set, lesson, mark } = lessonTools(t);
  const table = (label, prompt, tools, rows, why) => ({
    label,
    prompt,
    tools,
    rows,
    answer: rows.length * tools.length,
    why,
  });
  const abc = ['A~A', 'B~B', 'C~C'];
  return {
    31: lesson(
      'Assess harvest maturity~අස්වනු පරිණතභාවය තක්සේරු කරමු',
      'Test three model mangoes. Use pH, firmness and soluble solids together to choose fruit for a sample order.~ආදර්ශ අඹ ගෙඩි තුනක් පරීක්ෂා කරන්න. pH අගය, දෘඪතාව හා ද්‍රාව්‍ය ඝන ද්‍රව්‍ය සසඳා ඇණවුමට ගැළපෙන ගෙඩිය තෝරන්න.',
      [
        mark(
          'Choose a tool~උපකරණය තෝරමු',
          'Which tool measures the force needed to press into the fruit?~ගෙඩිය තුළට තද කිරීමට අවශ්‍ය බලය මනින්නේ කුමන උපකරණයෙන්ද?',
          [
            'A · pH meter~A · pH මීටරය',
            'B · Firmness meter~B · දෘඪතාමානය',
            'C · Refractometer~C · වර්තනාංකමානය',
          ],
          1,
          'The probe on B measures resistance to pressing. A higher reading in newtons means a firmer sample.~B හි තුඩින් තද කිරීමේදී ඇති ප්‍රතිරෝධය මනියි. නිව්ටන්වලින් ලැබෙන අගය වැඩි වන විට නියැදිය වඩාත් දෘඪයි.',
        ),
        table(
          t('Fruit tests', 'පලතුරු පරීක්ෂණ'),
          t(
            'Select each cell to test the fruit. Save all nine readings before comparing samples.',
            'එක් එක් කොටුව තෝරා ගෙඩිය පරීක්ෂා කරන්න. නියැදි සසඳන්නට පෙර පාඨාංක නවයම සුරකින්න.',
          ),
          ['pH', t('Firmness (N)', 'දෘඪතාව (N)'), '°Brix'],
          samples.map((s) => [s.ph.toFixed(1), s.firmness, s.brix]),
          t(
            'Each row belongs to one mango. Compare entries in the same column because the three tests measure different properties.',
            'එක් පේළියක් එක් අඹ ගෙඩියකට අදාළයි. පරීක්ෂණ තුනෙන් වෙනස් ගුණ මනින නිසා එකම තීරුවේ අගයන් සසඳන්න.',
          ),
        ),
        mark(
          'Firmness~දෘඪතාව',
          'Which mango gave the highest resistance to the probe?~තුඩට වැඩිම ප්‍රතිරෝධය දැක්වූ අඹ ගෙඩිය කුමක්ද?',
          abc,
          0,
          'A measured 26 N. That is greater than B at 16 N and C at 7 N. Skin colour alone cannot give this reading.~A හි අගය 26 N යි. එය B හි 16 N හා C හි 7 N ට වඩා වැඩියි. පොත්තේ වර්ණයෙන් පමණක් මෙම අගය දැනගත නොහැකියි.',
        ),
        mark(
          'Sample order~ආදර්ශ ඇණවුම',
          'The order asks for 10–17 °Brix and 12–20 N firmness. Which mango meets both limits?~ඇණවුමට 10–17 °Brix හා 12–20 N දෘඪතාව අවශ්‍යයි. සීමා දෙකටම ගැළපෙන්නේ කුමන අඹ ගෙඩියද?',
          abc,
          1,
          'B fits both limits at 13 °Brix and 16 N. A is too firm for this order and C is too soft.~B හි 13 °Brix හා 16 N සීමා දෙකටම ගැළපේ. මෙම ඇණවුමට A වඩාත් තදයි. C වඩාත් මෘදුයි.',
        ),
        set(
          'Colour index~වර්ණ දර්ශකය',
          'In a new crate, 16 of 20 mangoes match the yellow colour card. What percentage match?~වෙනත් පෙට්ටියක අඹ ගෙඩි 20 න් 16 ක් කහ වර්ණ කාඩ්පතට ගැළපේ. ගැළපෙන ප්‍රතිශතය කීයද?',
          0,
          100,
          5,
          0,
          '%',
          80,
          '16 ÷ 20 × 100 = 80%. Each fruit represents five percentage points in this crate.~16 ÷ 20 × 100 = 80% යි. මෙම පෙට්ටියේ එක් ගෙඩියකට ප්‍රතිශත ඒකක පහක් අදාළයි.',
        ),
      ],
      [0, 3, 4],
    ),
    32: lesson(
      'Read a mango refractometer~අඹවල බ්‍රික්ස් අගය මනිමු',
      'Select the right scale, check its zero and read three mango samples. Use the guide’s 10–17 °Brix interval for the jam exercise.~නිවැරදි පරිමාණය තෝරා ශූන්‍යය පරීක්ෂා කර අඹ නියැදි තුන මනින්න. ජෑම් අභ්‍යාසයට අත්වැලේ 10–17 °Brix පරාසය භාවිත කරන්න.',
      [
        pick(
          'Scale range~පරිමාණ පරාසය',
          'Which scale covers all expected readings from 10 to 17 °Brix?~10 සිට 17 °Brix දක්වා අපේක්ෂිත සියලු අගයන් ඇතුළත් පරිමාණය කුමක්ද?',
          ['42–72 °Brix~42–72 °Brix', '0–10 °Brix~0–10 °Brix', '0–32 °Brix~0–32 °Brix'],
          2,
          'The 0–32 scale includes both ends of the target interval. The 42–72 scale starts above it.~0–32 පරිමාණයට අපේක්ෂිත පරාසයේ අන්ත දෙකම ඇතුළත් වේ. 42–72 පරිමාණය ඇරඹෙන්නේ එයට ඉහළින්ය.',
        ),
        set(
          'Zero check~ශූන්‍යය පරීක්ෂා කරමු',
          'The water reference reads +3. Move the blue boundary to the zero line on the enlarged scale.~ජලය සඳහා පාඨාංකය +3 යි. විශාල කර දැක්වූ පරිමාණයේ නිල් සීමාව ශූන්‍ය රේඛාවට ගෙන යන්න.',
          -4,
          4,
          1,
          3,
          '°Brix',
          0,
          'The reference now reads zero. An offset left on the scale would shift every sample reading.~දැන් ජලයේ පාඨාංකය ශූන්‍යයි. පරිමාණයේ දෝෂයක් ඉතිරි වුවහොත් සෑම නියැදියකම පාඨාංකය වෙනස් වේ.',
        ),
        table(
          t('Read the scale', 'පරිමාණය කියවමු'),
          t(
            'Test A, B and C. Watch the blue boundary move and save the three readings.',
            'A, B හා C මනින්න. නිල් සීමාව වෙනස් වන අයුරු බලා පාඨාංක තුන සුරකින්න.',
          ),
          ['°Brix'],
          mangoReadings.map((x) => [x]),
          t(
            'The boundary marks 10, 12 and 14 °Brix. A higher reading indicates more soluble solids.',
            'සීමාවෙන් 10, 12 හා 14 °Brix දැක්වේ. වැඩි අගයක් ද්‍රාව්‍ය ඝන ද්‍රව්‍ය වැඩි බව දක්වයි.',
          ),
        ),
        set(
          'Mean reading~මධ්‍යන්‍ය අගය',
          'Set the mean of all three readings. Each sample has equal weight in this calculation.~පාඨාංක තුනේ මධ්‍යන්‍යය සකසන්න. සෑම නියැදියකටම සමාන බරක් දෙන්න.',
          0,
          20,
          1,
          0,
          '°Brix',
          mean(mangoReadings),
          'Add 10 + 12 + 14 to get 36. Divide by three samples to obtain 12 °Brix.~10 + 12 + 14 = 36 යි. නියැදි තුනෙන් බෙදූ විට 12 °Brix ලැබේ.',
        ),
        pick(
          'Jam selection~ජෑම් සඳහා තේරීම',
          'Which individual samples fall within 10–17 °Brix, including the endpoints?~අන්ත දෙක ද ඇතුළුව 10–17 °Brix පරාසයේ ඇති නියැදි මොනවාද?',
          ['B and C only~B හා C පමණි', 'A, B and C~A, B හා C', 'B only~B පමණි'],
          1,
          'All three qualify on this index. A is exactly at the lower limit. A mean alone can hide individual readings outside a range.~නියැදි තුනම මෙම දර්ශකයට ගැළපේ. A පහළ සීමාවේම ඇත. මධ්‍යන්‍යය පමණක් බැලුවොත් සීමාවෙන් පිටත අගයන් මඟහැරිය හැකියි.',
        ),
      ],
      [0, 1, 3],
    ),
    38: lesson(
      'Papaya latex and aloe gel~පැපොල් කිරි හා කෝමාරිකා ජෙල්',
      'Compare two virtual collections. Follow the milky droplets from a papaya, then rotate the cutaway aloe leaf to see its clear centre.~අතථ්‍ය එකතු කිරීම් දෙක සසඳන්න. පැපොල් ගෙඩියේ සුදු කිරි බිඳු නිරීක්ෂණය කරන්න. කෝමාරිකා පත්‍රයේ හරස්කඩ හරවා පැහැදිලි මැද කොටස බලන්න.',
      [
        mark(
          'A · Papaya~A · පැපොල්',
          'Which specimen represents the mature, unripe papaya in this exercise?~මෙම අභ්‍යාසයට ගැළපෙන මේරූ නමුත් නොඉදුණු පැපොල් ගෙඩිය තෝරන්න.',
          [
            'A · Ripe fruit~A · ඉදුණු ගෙඩිය',
            'B · Aloe leaf~B · කෝමාරිකා පත්‍රය',
            'C · Mature green fruit~C · මේරූ කොළ පැහැති ගෙඩිය',
          ],
          2,
          'C is the full-sized green papaya. A is ripe and B is a leaf from a different plant.~C යනු මේරූ කොළ පැහැති පැපොල් ගෙඩියයි. A ඉදී ඇත. B වෙනත් ශාකයක පත්‍රයකි.',
        ),
        pick(
          'Collection A~එකතුව A',
          'Watch the drops entering the cup. What distinguishes this sample from clear gel?~බඳුනට වැටෙන බිඳු බලන්න. පැහැදිලි ජෙල්වලින් මෙම නියැදිය වෙන්කර හඳුනාගන්නේ කෙසේද?',
          [
            'A milky appearance~කිරි වැනි සුදු පැහැය',
            'Dry green fibres~වියළි කොළ පැහැති තන්තු',
            'A hard shell~තද කවචයක්',
          ],
          0,
          'The opaque drops represent papaya latex. The cup keeps this sample separate from the aloe product.~පාරදෘශ්‍ය නොවන සුදු බිඳු පැපොල් කිරි නිරූපණය කරයි. වෙනම බඳුනක් නිසා කෝමාරිකා නිෂ්පාදනය සමඟ මිශ්‍ර නොවේ.',
        ),
        mark(
          'B · Aloe leaf~B · කෝමාරිකා පත්‍රය',
          'Select the clear inner tissue in this separated leaf model.~වෙන් කර පෙන්වන පත්‍ර ආකෘතියේ පැහැදිලි අභ්‍යන්තර පටකය තෝරන්න.',
          [
            'A · Upper skin~A · ඉහළ පොත්ත',
            'B · Inner gel~B · ඇතුළත ජෙල්',
            'C · Lower skin~C · පහළ පොත්ත',
          ],
          1,
          'B lies between the two green outer layers. The model separates the layers to show where the gel sits.~B පිහිටන්නේ පිටත කොළ පැහැති ස්තර දෙක අතරය. ජෙල් පිහිටන තැන දැක්වීමට ආකෘතියේ ස්තර වෙන් කර ඇත.',
        ),
        set(
          'Net gel mass~ජෙල්වල ශුද්ධ ස්කන්ධය',
          'In this example the empty jar weighs 45 g. The jar with gel weighs 125 g. Set the mass of gel alone.~උදාහරණයේ හිස් බඳුන 45 g යි. ජෙල් සහිත බඳුන 125 g යි. ජෙල්වල පමණක් ස්කන්ධය සකසන්න.',
          0,
          125,
          5,
          0,
          'g',
          80,
          '125 − 45 = 80 g. Subtract the empty jar once to report the mass of the product.~125 − 45 = 80 g යි. නිෂ්පාදනයේ ස්කන්ධය ලබා ගැනීමට හිස් බඳුනේ ස්කන්ධය එක් වරක් අඩු කරන්න.',
        ),
        pick(
          'Check both labels~ලේබල් දෙකම බලමු',
          'Which labels match the two collection jars?~එකතු කළ බඳුන් දෙකට ගැළපෙන ලේබල් මොනවාද?',
          [
            'A · Aloe gel, B · Papaya latex~A · කෝමාරිකා ජෙල්, B · පැපොල් කිරි',
            'A · Papaya latex, B · Aloe gel~A · පැපොල් කිරි, B · කෝමාරිකා ජෙල්',
            'Both are fruit juice~දෙකම පලතුරු යුෂ',
          ],
          1,
          'A is milky latex from the papaya fruit. B is translucent gel from the inner aloe leaf. Both the source and appearance match.~A පැපොල් ගෙඩියෙන් ලැබෙන සුදු කිරි යි. B කෝමාරිකා පත්‍රය ඇතුළතින් ලැබෙන පාරභාසක ජෙල් යි. ප්‍රභවය හා පෙනුම දෙකම ගැළපේ.',
        ),
      ],
      [1, 2, 4],
    ),
  };
}
