import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Grade 12 Agricultural Science, lessons 17–20. Label values are mass percentages.
export const bag = { kg: 40, grade: [15, 10, 20] };
export const target = { kgN: 9.2, percent: 46 };
export const labelledMass = (kg, percent) => (kg * percent) / 100;
export const productMass = (kgN, percent) => Number(((kgN * 100) / percent).toFixed(6));
// Illustrative wet samples for the comparison on p. 22.
export const samples = [
  { wet: 10, water: 60 },
  { wet: 10, water: 30 },
];
export const dryMass = ({ wet, water }) => (wet * (100 - water)) / 100;
export const plan = { need: 80, soil: 25, organic: 15 };
export const remainingN = ({ need, soil, organic }) => Math.max(0, need - soil - organic);

export const jobs = [
  [
    'leafClues',
    '4.1–4.2',
    'Read the leaves~පත්‍රවල ලකුණු හඳුනාගමු',
    'A crop still grows slowly after more nitrogen. Why might that happen?~නයිට්‍රජන් වැඩි කළත් වර්ධනය අඩු ඇයි?',
    'Water or another nutrient may limit growth~ජලය හෝ වෙනත් පෝෂකයක් සීමා විය හැකියි',
    'Every crop needs more N~සෑම බෝගයකටම තවත් N අවශ්‍යයි',
    'Only leaf age matters~වැදගත් වන්නේ පත්‍ර වයස පමණයි',
    'Yield can be limited by another essential resource. Extra N can increase costs and losses while that shortage remains.~වෙනත් අත්‍යවශ්‍ය සාධකයක හිඟයක් නිසා අස්වැන්න සීමා විය හැකියි. එවිට අමතර N නිසා වියදම හා පරිසරයට වන හානි වැඩි විය හැකියි.',
  ],
  [
    'gradeBag',
    '4.3–4.4',
    'Read a fertiliser label~පොහොර ලේබලය කියවමු',
    'Which quantity does the middle number in 15–10–20 represent?~15–10–20 හි මැද අගයෙන් දක්වන්නේ කුමක්ද?',
    '10% as P₂O₅ by mass~ස්කන්ධයෙන් 10% ක් P₂O₅ ලෙස',
    '10 kg of elemental P in any bag~සෑම බෑගයකම මූලද්‍රව්‍ය P කිලෝ 10 ක්',
    '10% as K₂O~10% ක් K₂O ලෙස',
    'The label reports N, P₂O₅ and K₂O in that order. The P₂O₅ equivalent differs from the mass of elemental phosphorus.~ලේබලයේ පිළිවෙළ N, P₂O₅ හා K₂O යි. P₂O₅ සමාන අගය මූලද්‍රව්‍ය පොස්පරස් ස්කන්ධයට වඩා වෙනස් වේ.',
  ],
  [
    'organicCards',
    '4.5–4.6',
    'Compare organic nutrient sources~කාබනික පෝෂක මූලාශ්‍ර සසඳමු',
    'Can you rank nitrogen supply from dry mass alone?~වියළි ස්කන්ධයෙන් පමණක් නයිට්‍රජන් සැපයුම සැසඳිය හැකිද?',
    'No, composition and release rate matter~බැහැ, සංයුතිය හා නිදහස් වන වේගයත් වැදගත්',
    'Yes, all dry matter is nitrogen~ඔව්, සියලු වියළි ද්‍රව්‍ය නයිට්‍රජන්ය',
    'Yes, the heavier sample always wins~ඔව්, බර වැඩි නියැදිය සැමවිටම වැඩිපුර සපයයි',
    'The materials may differ in nutrient content and decomposition rate. Only some nutrients may become available this season.~පෝෂක අන්තර්ගතය හා වියෝජන වේගය වෙනස් විය හැකියි. මේ කන්නයේදී ලැබෙන්නේ පෝෂකවලින් කොටසක් පමණක් විය හැකියි.',
  ],
  [
    'nitrogenGap',
    '4.7',
    'Balance the nitrogen budget~නයිට්‍රජන් අවශ්‍යතාව ගණනය කරමු',
    'Is the calculated 40 kg N/ha gap also the mass of a product to apply?~ගණනය කළ 40 kg N/ha හිඟය යෙදිය යුතු පොහොර ස්කන්ධයමද?',
    'No, it is a nutrient gap~නැහැ, එය පෝෂක හිඟයකි',
    'Yes, for every product~ඔව්, ඕනෑම පොහොරකට',
    'Yes, regardless of nutrient losses~ඔව්, පෝෂක හානි නොසලකා',
    'The balance describes nitrogen. A field decision also needs the product analysis, nutrient use efficiency and local crop recommendations.~ශේෂයෙන් පෙන්වන්නේ නයිට්‍රජන් ප්‍රමාණයයි. සැබෑ යෙදීමේදී පොහොර සංයුතිය, භාවිත කාර්යක්ෂමතාව හා දේශීය බෝග නිර්දේශ සලකන්න.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[3],
    page = unit.first + i;
  return {
    id,
    topic,
    name,
    page,
    grade: unit.grade,
    code: String(page - agUnits[0].first + 1),
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  };
});

export function nutritionCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  return {
    leafClues: station(
      0,
      'Compare two plants of the same crop. Older leaves grow lower on these stems. Look for where yellowing begins and whether the veins stay green.~එකම බෝගයේ පැළ දෙකක් සසඳන්න. මෙහි පැරණි පත්‍ර පහළින් ඇත. කහ වීම ඇරඹෙන තැන හා නාරටි කොළ පාටින් පවතීදැයි බලන්න.',
      mark(
        'Older leaves~පැරණි පත්‍ර',
        'Which plant shows yellowing across its older, lower leaves?~පැරණි පහළ පත්‍ර පුරා කහ වීම පෙනෙන පැළය කුමක්ද?',
        ['A', 'B'],
        0,
        'A has yellow lower leaves and green new growth. Nitrogen can move from older leaves to younger ones, so a shortage may appear below first.~A හි පහළ පත්‍ර කහ වුවත් ළපටි පත්‍ර කොළ පාටයි. නයිට්‍රජන් පැරණි පත්‍රවලින් ළපටි පත්‍ර වෙත යා හැකි නිසා හිඟය මුලින් පහළින් පෙනිය හැකියි.',
      ),
      mark(
        'Young leaves~ළපටි පත්‍ර',
        'Which plant has yellow areas between green veins on the youngest leaves?~ළපටි පත්‍රවල කොළ පැහැති නාරටි අතර කහ වීම පෙනෙන පැළය කුමක්ද?',
        ['A', 'B'],
        1,
        'B shows yellow tissue between green veins on its youngest leaves. Iron moves poorly from old leaves to new ones, so iron shortage is one possibility.~B හි ළපටි පත්‍රවල කොළ පැහැති නාරටි අතර කහ වී ඇත. යකඩ පැරණි පත්‍රවලින් ළපටි පත්‍රවලට අඩුවෙන් ගමන් කරන නිසා යකඩ හිඟය එක් හේතුවක් විය හැකියි.',
      ),
      pick(
        'Mobility~චලතාව',
        'Which nutrient can the plant move from older leaves to support new growth in A?~A හි නව වර්ධනයට පැරණි පත්‍රවලින් ගෙන යා හැකි පෝෂකය කුමක්ද?',
        ['Iron (Fe)~යකඩ (Fe)', 'Nitrogen (N)~නයිට්‍රජන් (N)'],
        1,
        'Nitrogen is mobile in the plant and helps form proteins and chlorophyll. Losing chlorophyll makes the older leaves look pale.~නයිට්‍රජන් ශාකය තුළ චලනය වේ. එය ප්‍රෝටීන හා හරිතප්‍රද සෑදීමට අවශ්‍යයි. හරිතප්‍රද අඩුවීමෙන් පැරණි පත්‍රවල කොළ පැහැය අඩු වේ.',
      ),
      pick(
        'Confirm~තහවුරු කිරීම',
        'What should you do before deciding that B lacks iron?~B හි යකඩ හිඟයක් ඇතැයි තීරණය කිරීමට පෙර කළ යුත්තේ කුමක්ද?',
        [
          'Decide by colour alone~පාටින් පමණක් තීරණය කරන්න',
          'Assume both plants lack N~දෙකටම N හිඟ යැයි සිතන්න',
          'Check roots and soil test results~මුල් හා පස් පරීක්ෂණ ප්‍රතිඵල බලන්න',
        ],
        2,
        'Leaf age and vein colour give clues. Check root condition and soil results because poor uptake can also cause yellowing.~පත්‍ර වයස හා නාරටිවල පාට ඉඟි සපයයි. පෝෂක අවශෝෂණය අඩු වීමෙන් ද කහ විය හැකි නිසා මුල් හා පස් පරීක්ෂණ ප්‍රතිඵල බලන්න.',
      ),
    ),
    gradeBag: station(
      1,
      'A 40 kg bag reads 15–10–20. Each number is a percentage by mass. Move the slider to weigh each labelled amount, then try a different product.~40 kg බෑගයක ලේබලය 15–10–20 යි. එක් එක් අගය ස්කන්ධ ප්‍රතිශතයකි. අදාළ ස්කන්ධ සකසා පසුව වෙනත් පොහොරක් සලකන්න.',
      ...['N', 'P₂O₅', 'K₂O'].map((label, i) =>
        set(
          label,
          [
            'The first number is 15% N. How many kilograms of N are in 40 kg?~පළමු අගය 15% N යි. 40 kg තුළ N කිලෝග්‍රෑම් කීයද?',
            'Use the middle number, 10%. Find the P₂O₅ equivalent in 40 kg.~මැද අගය 10% යි. 40 kg තුළ P₂O₅ සමාන ස්කන්ධය සොයන්න.',
            'Use the last number, 20%. Find the K₂O equivalent in 40 kg.~අවසන් අගය 20% යි. 40 kg තුළ K₂O සමාන ස්කන්ධය සොයන්න.',
          ][i],
          0,
          12,
          1,
          0,
          'kg',
          labelledMass(bag.kg, bag.grade[i]),
          [
            'Multiply the whole bag mass by the N fraction. 40 × 15 ÷ 100 = 6 kg N.~මුළු බෑගයේ ස්කන්ධය N භාගයෙන් ගුණ කරන්න. 40 × 15 ÷ 100 = 6 kg N යි.',
            '40 × 10 ÷ 100 = 4 kg as P₂O₅. This is the unit used to report phosphorus on the label.~40 × 10 ÷ 100 = 4 kg යි. ලේබලයේ පොස්පරස් ප්‍රමාණය දක්වන්නේ P₂O₅ ලෙසයි.',
            '40 × 20 ÷ 100 = 8 kg as K₂O. This is the largest of the three labelled amounts.~40 × 20 ÷ 100 = 8 kg K₂O ලෙස ලැබේ. ලේබලයේ ප්‍රමාණ තුනෙන් විශාලම අගය මෙයයි.',
          ][i],
        ),
      ),
      set(
        'Product mass~පොහොර ස්කන්ධය',
        'Switch to a product with 46% N. What mass contains 9.2 kg of N?~දැන් 46% N ඇති පොහොරක් සලකන්න. N කිලෝග්‍රෑම් 9.2 ක් අඩංගු පොහොර ස්කන්ධය කීයද?',
        0,
        40,
        1,
        0,
        'kg',
        productMass(target.kgN, target.percent),
        'Divide the required nitrogen by its fraction in the product. 9.2 ÷ 0.46 = 20 kg of product. Check by multiplying 20 × 0.46.~අවශ්‍ය N ස්කන්ධය පොහොරේ N භාගයෙන් බෙදන්න. 9.2 ÷ 0.46 = 20 kg යි. 20 × 0.46 මගින් තහවුරු කරන්න.',
      ),
    ),

    organicCards: station(
      2,
      'Compare three sources of plant nutrients. Then compare two 10 kg samples with different amounts of water. The sample values are for practice.~ශාක පෝෂක මූලාශ්‍ර තුනක් සසඳන්න. ඉන්පසු ජලය වෙනස් ප්‍රමාණවලින් ඇති 10 kg නියැදි දෙකක් සසඳන්න. අගයන් පුහුණුව සඳහායි.',
      mark(
        'Sources~මූලාශ්‍ර',
        'Which label names bacteria that can fix nitrogen in the root nodules of compatible legumes?~ගැළපෙන රනිල ශාකවල මූල ගැටිති තුළ නයිට්‍රජන් තිර කළ හැකි බැක්ටීරියා සඳහන් ලේබලය කුමක්ද?',
        ['Compost~කොම්පෝස්ට්', 'Crop residues~බෝග අවශේෂ', 'Rhizobium~රයිසෝබියම්'],
        2,
        'Rhizobium bacteria can live in legume root nodules. They convert atmospheric nitrogen into forms the plant can use and receive sugars from the plant.~රයිසෝබියම් බැක්ටීරියා රනිල ශාකවල මූල ගැටිති තුළ ජීවත් වේ. වායුගෝලයේ නයිට්‍රජන් ශාකයට භාවිත කළ හැකි ආකාරවලට හරවා ශාකයෙන් සීනි ලබාගනී.',
      ),
      pick(
        'Soil structure~පාංශු ව්‍යුහය',
        'What can organic matter from compost and crop residues do for soil?~කොම්පෝස්ට් හා බෝග අවශේෂවල කාබනික ද්‍රව්‍ය පසට බලපාන්නේ කෙසේද?',
        [
          'Remove all pore spaces~සියලු සිදුරු ඉවත් කරයි',
          'Help form aggregates and retain water~පස් කැටි සෑදීමට හා ජලය රඳවා ගැනීමට උපකාරී වේ',
          'Release all nutrients at once~සියලු පෝෂක එකවර නිදහස් කරයි',
        ],
        1,
        'Organic matter helps bind particles into aggregates. Pores between and within aggregates can hold air and water for roots.~කාබනික ද්‍රව්‍ය පස් අංශු එකට බැඳ කැටි සාදයි. කැටි අතර හා ඇතුළත සිදුරුවල මුල් සඳහා වාතය හා ජලය රැඳිය හැකියි.',
      ),
      ...samples.map((sample, i) =>
        set(
          i ? 'Sample B~නියැදිය B' : 'Sample A~නියැදිය A',
          i
            ? 'Sample B also weighs 10 kg but is 30% water. Find its dry mass.~B නියැදියත් 10 kg යි. ඉන් 30% ක් ජලයයි. වියළි ස්කන්ධය සොයන්න.'
            : 'Sample A weighs 10 kg and is 60% water by mass. Find its dry mass.~A නියැදියේ ස්කන්ධය 10 kg යි. ඉන් 60% ක් ජලයයි. වියළි ස්කන්ධය සොයන්න.',
          0,
          10,
          1,
          0,
          'kg',
          dryMass(sample),
          i
            ? 'B contains 3 kg of water and 7 kg of dry matter. The wet masses match, but B contains 3 kg more dry matter than A.~B හි ජලය 3 kg හා වියළි ද්‍රව්‍ය 7 kg ඇත. තෙත් ස්කන්ධ සමාන වුවත් A ට වඩා B හි වියළි ද්‍රව්‍ය 3 kg වැඩියි.'
            : 'Water accounts for 10 × 0.60 = 6 kg. Subtract that from the wet mass to get 10 − 6 = 4 kg of dry matter.~ජල ස්කන්ධය 10 × 0.60 = 6 kg යි. එය තෙත් ස්කන්ධයෙන් අඩු කළ විට වියළි ස්කන්ධය 10 − 6 = 4 kg යි.',
        ),
      ),
    ),
    nitrogenGap: station(
      3,
      'For this example a crop needs 80 kg N/ha. Soil supplies 25 and organic materials supply another 15 this season. Track the amounts in kg N/ha.~මෙම උදාහරණයේ බෝගයට 80 kg N/ha අවශ්‍යයි. මේ කන්නයේ පසෙන් 25 ක් හා කාබනික ද්‍රව්‍යවලින් තවත් 15 ක් ලැබේ. සියලු අගයන් kg N/ha වලින් ගන්න.',
      set(
        'Soil supply~පසෙන් ලැබෙන ප්‍රමාණය',
        'After counting just the soil supply of 25, how much of the 80 remains?~80 න් පසෙන් ලැබෙන 25 පමණක් අඩු කළ පසු ඉතිරි අවශ්‍යතාව කීයද?',
        0,
        80,
        5,
        0,
        'kg N/ha',
        plan.need - plan.soil,
        'Subtract the soil contribution first. 80 − 25 = 55 kg N/ha remains before counting the organic source.~මුලින් පසෙන් ලැබෙන ප්‍රමාණය අඩු කරන්න. කාබනික ද්‍රව්‍ය සලකා බැලීමට පෙර 80 − 25 = 55 kg N/ha ඉතිරියි.',
      ),
      pick(
        'Available N~ලබාගත හැකි N',
        'The organic material contains 30 kg N/ha in total. Only 15 is available this season. How much should you count now?~කාබනික ද්‍රව්‍යවල මුළු N ප්‍රමාණය 30 kg N/ha යි. මේ කන්නයේ ලබාගත හැක්කේ 15 ක් පමණයි. දැන් ගණනයට ගන්නේ කීයද?',
        ['30 kg N/ha', '15 kg N/ha', '0 kg N/ha'],
        1,
        'Count the 15 available this season. Together, the soil and organic source provide 25 + 15 = 40 kg N/ha.~මේ කන්නයේ ලැබෙන 15 පමණක් ගන්න. පසෙන් හා කාබනික ද්‍රව්‍යවලින් එකතුව 25 + 15 = 40 kg N/ha ලැබේ.',
      ),
      set(
        'Remaining need~ඉතිරි අවශ්‍යතාව',
        'Subtract both sources from the crop requirement. What is the nitrogen gap?~බෝග අවශ්‍යතාවෙන් මූලාශ්‍ර දෙකෙන්ම ලැබෙන ප්‍රමාණ අඩු කරන්න. නයිට්‍රජන් හිඟය කීයද?',
        0,
        80,
        5,
        0,
        'kg N/ha',
        remainingN(plan),
        '80 − 25 − 15 = 40 kg N/ha. Count each supply once. The gap describes crop demand. Field rates need local guidance.~80 − 25 − 15 = 40 kg N/ha යි. එක් මූලාශ්‍රයක් වරක් පමණක් ගන්න. මෙහි ගණනය කරන්නේ පෝෂක හිඟයයි.',
      ),
      pick(
        'Timing~කාලය',
        'Why might a grower split nitrogen applications over several stages?~ගොවියකු නයිට්‍රජන් වාර කිහිපයකට බෙදා යොදන්නේ ඇයි?',
        [
          'To change the label percentage~ලේබලයේ ප්‍රතිශතය වෙනස් කිරීමට',
          'To double the crop requirement~බෝග අවශ්‍යතාව දෙගුණ කිරීමට',
          'To match supply to crop demand~බෝග අවශ්‍යතාවට සැපයුම ගැළපීමට',
        ],
        2,
        'As plants grow, demand changes. Matching supply to uptake can reduce the amount of nitrate that washes below the roots.~ශාක වැඩෙද්දී අවශ්‍යතාව වෙනස් වේ. අවශෝෂණයට සැපයුම ගැළපීමෙන් මුල් කලාපයට පහළට සේදී යන නයිට්‍රේට් ප්‍රමාණය අඩු කළ හැකියි.',
      ),
    ),
  };
}
