import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// AG Theory & Practice, Grade 13, pp. 55–57. These are sample label values.
const unit = agUnits[12];
export const grams = [30, 5, 4],
  factors = [4, 4, 9];
export const energy = grams.map((g, i) => g * factors[i]);
export const serving = energy.reduce((a, b) => a + b);
export const prices = [12, 20];
export const jobs = [
  [
    'servingEnergy',
    '13.1–13.2',
    'Read a food energy label~ආහාර ලේබලයෙන් ශක්තිය සොයමු',
    'What is missing from a total of 176 kcal?~176 kcal යන එකතුවෙන් නොපෙනෙන්නේ කුමක්ද?',
    'The amount of iron~යකඩ ප්‍රමාණය',
    'The energy unit~ශක්ති ඒකකය',
    'The energy per serving shown here~මෙහි එක් කොටසක ශක්තිය',
    'The total estimates energy. Check separate nutrient information for iron and vitamins.~එකතුවෙන් ශක්තිය ඇස්තමේන්තු කරයි. යකඩ හා විටමින් ගැන දැනගැනීමට වෙනම පෝෂක තොරතුරු බලන්න.',
  ],
  [
    'appleBrowning',
    '13.3–13.4',
    'Compare two apple slices~කැපූ ඇපල් කොටස් සසඳමු',
    'Does a pale slice prove that it is safe to eat?~ලා පැහැති ඇපල් කොටසක් ආහාරයට ආරක්ෂිත බව එයින් තහවුරු වේද?',
    'No, colour alone cannot tell us~නැහැ, පාට පමණක් ප්‍රමාණවත් නැහැ',
    'Yes, pale means safe~ඔව්, ලා පාට නම් ආරක්ෂිතයි',
    'Yes, lemon guarantees safety~ඔව්, ලෙමන් නිසා ආරක්ෂිතයි',
    'This experiment shows colour change only. Appearance cannot establish food safety. Do not taste test samples.~මෙය පෙන්වන්නේ වර්ණ වෙනස පමණයි. පෙනුමෙන් ආහාර සුරක්ෂිතතාව තීරණය කළ නොහැකියි. පරීක්ෂණ නියැදි රස බලන්න එපා.',
  ],
  [
    'producePacks',
    '13.5–13.7',
    'Pack and trace produce~ඇසුරුම හා කාණ්ඩය හඳුනාගනිමු',
    'Why record the batch code separately from the product name?~භාණ්ඩයේ නමට අමතරව කාණ්ඩ අංකය ලියන්නේ ඇයි?',
    'To trace a particular production run~නිශ්චිත නිෂ්පාදන වාරයක් සොයා ගැනීමට',
    'To calculate the energy~ශක්තිය ගණනය කිරීමට',
    'To replace the net weight~ශුද්ධ බර වෙනුවට',
    'Many batches can share a name. A code links one batch to its production and distribution records.~කාණ්ඩ කිහිපයකට එක නම තිබිය හැකියි. අංකයෙන් එක් කාණ්ඩයක් එහි නිෂ්පාදන හා බෙදාහැරීම් වාර්තාවලට සම්බන්ධ වේ.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => ({
  id,
  topic,
  name,
  grade: unit.grade,
  page: unit.first + i,
  code: String(unit.first + i - agUnits[0].first + 1),
  zone: 0,
  check: { prompt, options: [a, b, c], reason },
}));

export function foodCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const nutrients = ['Carbohydrate~කාබෝහයිඩ්‍රේට්', 'Protein~ප්‍රෝටීන', 'Fat~මේදය'];
  const apples = ['Slice A~A කොටස', 'Slice B~B කොටස'];
  const packs = ['Pouch A~A මල්ල', 'Crate B~B පෙට්ටිය'];
  return {
    servingEnergy: station(
      0,
      'One serving contains 30 g carbohydrate, 5 g protein and 4 g fat. The food models stand for nutrient groups. Use the label amounts to build the energy bars.~එක් කොටසක කාබෝහයිඩ්‍රේට් 30 g, ප්‍රෝටීන 5 g හා මේදය 4 g ඇත. ආහාර ආකෘති පෝෂක කාණ්ඩ දක්වයි. ලේබලයේ අගයන් අනුව ශක්ති තීරු ගොඩනඟන්න.',
      mark(
        'Energy per gram~ග්‍රෑමයක ශක්තිය',
        'Which nutrient supplies the most energy per gram?~ග්‍රෑමයකට වැඩිම ශක්තිය ලබා දෙන්නේ කුමන පෝෂකයද?',
        nutrients,
        2,
        'Fat supplies about 9 kcal per gram. Carbohydrate and protein each supply about 4 kcal per gram.~මේද ග්‍රෑමයකට 9 kcal පමණ ලැබේ. කාබෝහයිඩ්‍රේට් හා ප්‍රෝටීන ග්‍රෑමයකට 4 kcal බැගින් පමණ ලැබේ.',
      ),
      set(
        'Fat energy~මේදයේ ශක්තිය',
        'Set the energy from the 4 g of fat in one serving.~එක් කොටසක මේදය 4 g වලින් ලැබෙන ශක්තිය සකසන්න.',
        0,
        90,
        1,
        0,
        'kcal',
        energy[2],
        'Multiply the grams by the factor for fat. 4 × 9 = 36 kcal.~මේද ග්‍රෑම් ගණන මේදයේ සාධකයෙන් ගුණ කරන්න. 4 × 9 = 36 kcal යි.',
      ),
      mark(
        'Largest contribution~වැඩිම දායකත්වය',
        'Which nutrient supplies the most energy in this serving?~මෙම ආහාර කොටසට වැඩිම ශක්තිය ලබා දෙන්නේ කුමන පෝෂකයද?',
        nutrients,
        0,
        'Carbohydrate contributes 30 × 4 = 120 kcal. Protein gives 20 and fat gives 36. The amount in the serving matters too.~කාබෝහයිඩ්‍රේට් 30 × 4 = 120 kcal ලබා දෙයි. ප්‍රෝටීන 20 ක් හා මේදය 36 ක් ලබා දෙයි. කොටසේ අඩංගු ප්‍රමාණයත් වැදගත්.',
      ),
      set(
        'One serving~එක් කොටසක්',
        'Add the three contributions. How much energy is in one serving?~දායකත්ව තුන එකතු කරන්න. එක් කොටසක ශක්තිය කීයද?',
        0,
        240,
        2,
        0,
        'kcal',
        serving,
        'Add the energy values, all in kcal. 120 + 20 + 36 = 176 kcal.~එකම ඒකකයෙන් ශක්ති අගයන් එකතු කරන්න. 120 + 20 + 36 = 176 kcal යි.',
      ),
      set(
        'Two servings~කොටස් දෙකක්',
        'A packet holds two identical servings. Set the energy in the whole packet.~පැකට්ටුවේ සමාන කොටස් දෙකක් ඇත. මුළු පැකට්ටුවේ ශක්තිය සකසන්න.',
        0,
        480,
        4,
        0,
        'kcal',
        serving * 2,
        'Double every contribution. 240 + 40 + 72 = 352 kcal, twice the energy of one serving.~එක් එක් අගය දෙගුණ කරන්න. 240 + 40 + 72 = 352 kcal යි. එය එක් කොටසක ශක්තිය මෙන් දෙගුණයකි.',
      ),
    ),
    appleBrowning: station(
      1,
      'Compare equal pieces from one apple under the same light. Only B gets lemon juice. Watch both cut surfaces change over the same interval. The colours illustrate a possible result.~එකම ඇපල් ගෙඩියක සමාන කොටස් එකම ආලෝකය යටතේ සසඳන්න. ලෙමන් යුෂ යොදන්නේ B ට පමණයි. එකම කාලය තුළ කැපුම් පෘෂ්ඨ දෙකේ වෙනස බලන්න. වර්ණවලින් දැක්වෙන්නේ ආදර්ශ ප්‍රතිඵලයකි.',
      mark(
        'Control~පාලකය',
        'Select the untreated piece for comparison.~සැසඳීම සඳහා යුෂ නොයෙදූ කොටස තෝරන්න.',
        apples,
        0,
        'A receives no juice. This control shows what happens without the treatment.~A ට යුෂ නොයොදයි. ප්‍රතිකාරයක් නැතිව සිදුවන දේ පාලකයෙන් පෙන්වයි.',
      ),
      mark(
        'Lemon juice~ලෙමන් යුෂ',
        'Select the other piece to add virtual lemon juice.~අතථ්‍ය ලෙමන් යුෂ යෙදීමට අනෙක් කොටස තෝරන්න.',
        apples,
        1,
        'B receives the juice. Keep the size, light and observation time the same for both pieces.~B ට යුෂ යොදයි. කොටස් දෙකේ ප්‍රමාණය, ආලෝකය හා නිරීක්ෂණ කාලය සමානව තබන්න.',
      ),
      pick(
        'Fair comparison~සාධාරණ සැසඳීම',
        'How should you compare the colour change?~වර්ණ වෙනස සසඳන්නේ කෙසේද?',
        [
          'Use different lighting~වෙනස් ආලෝක යොදන්න',
          'Observe both at the same time~දෙකම එකම වේලාවේ බලන්න',
          'Wait longer for B~B සඳහා වැඩි කාලයක් ගන්න',
        ],
        1,
        'Time and light affect the comparison. Observe both pieces together so that the added juice is the planned difference.~කාලය හා ආලෝකය සැසඳීමට බලපායි. යුෂ යෙදීම පමණක් වෙනස් කර දෙකම එක්වර බලන්න.',
      ),
      mark(
        'Compare colour~වර්ණ සසඳමු',
        'Tap the piece showing more browning at the end.~අවසානයේ වැඩිපුර දුඹුරු වූ කොටස තෝරන්න.',
        apples,
        0,
        'A browned more. Cutting exposes tissue to oxygen. Acidity and antioxidants in lemon juice can slow enzymatic browning in B.~A වැඩිපුර දුඹුරු විය. කැපූ විට පටක ඔක්සිජන්වලට නිරාවරණය වේ. ලෙමන් යුෂවල ආම්ලිකතාව හා ප්‍රතිඔක්සිකාරක නිසා B හි එන්සයිමීය දුඹුරු වීම මන්දගාමී විය හැකියි.',
      ),
      pick(
        'Conclusion~නිගමනය',
        'Which statement fits this observation?~මෙම නිරීක්ෂණයට ගැළපෙන ප්‍රකාශය කුමක්ද?',
        [
          'All spoilage has stopped~සියලු නරක් වීම් නැවතී ඇත',
          'The result proves safety~ආරක්ෂිත බව තහවුරු වේ',
          'B browned more slowly in this trial~මෙහි B වඩා සෙමින් දුඹුරු විය',
        ],
        2,
        'The observation concerns browning in this trial. A colour comparison cannot measure every form of spoilage.~මෙහි නිරීක්ෂණය දුඹුරු වීම ගැනයි. වර්ණ සැසඳීමකින් සියලු නරක් වීම් මැනිය නොහැකියි.',
      ),
    ),
    producePacks: station(
      2,
      'Match a moisture barrier and a ventilated crate to two products. Compare sample prices in rupees and check a practice label. Prices and codes are fictional.~තෙතමනය වළක්වන මල්ලක් හා වාතාශ්‍රය සහිත පෙට්ටියක් නිෂ්පාදන දෙකට ගළපන්න. රුපියල්වලින් මිල සසඳා ආදර්ශ ලේබලය බලන්න. මිල හා අංක කල්පිතයි.',
      mark(
        'Dried fruit~වියළි පලතුරු',
        'Which package limits moisture entering dried fruit?~වියළි පලතුරුවලට තෙතමනය ඇතුළු වීම අඩු කරන ඇසුරුම කුමක්ද?',
        packs,
        0,
        'Pouch A has a moisture barrier and a seal. Dried fruit can absorb moisture from the surrounding air.~A මල්ල තෙතමනයට බාධකයක් වන අතර එය මුද්‍රා කළ හැකියි. වියළි පලතුරු වාතයෙන් තෙතමනය උරාගත හැකියි.',
      ),
      mark(
        'Fresh tomatoes~නැවුම් තක්කාලි',
        'Which package lets air circulate and helps protect fresh tomatoes from crushing?~නැවුම් තක්කාලි තැළීම අඩු කර වාතය ගමන් කිරීමට ඉඩ දෙන්නේ කුමන ඇසුරුමද?',
        packs,
        1,
        'The rigid sides of crate B help protect the tomatoes. The open slots allow air to pass through.~B පෙට්ටියේ තද පැති තක්කාලි තැළීම අඩු කරයි. විවර හරහා වාතය ගමන් කරයි.',
      ),
      set(
        'Price gap~මිල වෙනස',
        'One pouch costs Rs 12 and one crate costs Rs 20. How much more does the crate cost?~එක් මල්ලක් රු. 12 යි. පෙට්ටියක් රු. 20 යි. පෙට්ටියට වැඩිපුර ගෙවිය යුතු මුදල කීයද?',
        0,
        32,
        1,
        0,
        'Rs',
        prices[1] - prices[0],
        '20 − 12 = 8 rupees. These are unit prices. Also consider what each package must protect.~20 − 12 = රුපියල් 8 යි. මේ ඒකක මිලයි. එක් එක් ඇසුරුමෙන් සපයන ආරක්ෂාවත් සලකන්න.',
      ),
      pick(
        'Net weight~ශුද්ධ බර',
        'Which entry on the dried fruit label gives the mass without the pouch?~මල්ල නොමැතිව පලතුරුවල ස්කන්ධය දක්වන සටහන කුමක්ද?',
        ['F17', '100 g', 'Rs 12'],
        1,
        'The net weight is 100 g. F17 identifies a batch. Rs 12 is the cost of the empty pouch in this example.~ශුද්ධ බර 100 g යි. F17 කාණ්ඩය දක්වයි. රු. 12 යනු මෙහි හිස් මල්ලේ මිලයි.',
      ),
      pick(
        'Trace the batch~කාණ්ඩය සොයමු',
        'A quality report names batch F17. Which record matches that batch?~ගුණාත්මක වාර්තාවේ F17 කාණ්ඩය සඳහන් වේ. ගැළපෙන වාර්තාව කුමක්ද?',
        ['100 g · F71', '200 g · F18', '100 g · F17'],
        2,
        'Match the exact code F17. Another pouch may have the same weight and a different batch code.~F17 අංකය හරියටම ගළපන්න. එකම බර ඇති වෙනත් මල්ලක කාණ්ඩ අංකය වෙනස් විය හැකියි.',
      ),
    ),
  };
}
