import { lessonTools } from '../bst/lesson-tools.js';

export const jobs = [
  {
    id: 'plantGallery',
    name: 'Match plants to their products~ශාක හා නිෂ්පාදන ගළපමු',
    check: {
      prompt:
        'A flower releases a scent that attracts pollinators. How can this help the plant?~මලක සුවඳ පරාගකාරකයන් ආකර්ෂණය කරයි. මෙය ශාකයට ප්‍රයෝජනවත් වන්නේ කෙසේද?',
      options: [
        'It can increase pollen transfer~පරාග හුවමාරුව වැඩි විය හැකියි',
        'It replaces photosynthesis~ප්‍රභාසංස්ලේෂණය වෙනුවට එය සිදු වේ',
        'It converts pollen into sugar~පරාග සීනි බවට හරවයි',
      ],
      reason:
        'Visitors can carry pollen between flowers. A secondary metabolite can therefore help reproduction.~මල් වෙත එන සතුන් මල් අතර පරාග ගෙන යා හැකියි. එලෙස ද්විතීයික පරිවෘත්තජයකට ප්‍රජනනයට උපකාර කළ හැකියි.',
    },
  },
  {
    id: 'teaYield',
    name: 'Compare tea extracts and measure yield~තේ නිස්සාරක සසඳා ඵලදාව මනිමු',
    check: {
      prompt:
        'A sample contains a solid that sublimes and a solid that stays behind. Which property allows separation?~එක් ඝනයක් ඌර්ධ්වපාතනය වන විට අනෙක් ඝනය ඉතිරි වේ. වෙන් කිරීමට උපකාර වන ගුණය කුමක්ද?',
      options: [
        'Only one passes directly from solid to vapour under these conditions~මෙම තත්ත්ව යටතේ එකක් පමණක් ඝන අවස්ථාවෙන් සෘජුවම වාෂ්ප වීම',
        'Both dissolve equally well~දෙකම එක ලෙස දිය වීම',
        'Both have the same colour~දෙකම එකම වර්ණයකින් යුක්ත වීම',
      ],
      reason:
        'The vapour can deposit as a solid on a cool surface, separate from the solid left behind.~වාෂ්පය සිසිල් පෘෂ්ඨයක් මත නැවත ඝනයක් ලෙස තැන්පත් වේ. මෙසේ එය ඉතිරි ඝනයෙන් වෙන් වේ.',
    },
  },
  {
    id: 'inkTrail',
    name: 'Separate ink colours and measure Rf~තීන්ත වර්ණ වෙන් කර Rf මනිමු',
    check: {
      prompt:
        'Two spots have the same Rf on one sheet. Have you proved they are the same compound?~එකම පත්‍රයක ලප දෙකක Rf සමානයි. ඒවා එකම සංයෝගය බව තහවුරු වීද?',
      options: [
        'No, try another separation or independent test~නැහැ, වෙනත් වෙන් කිරීමක් හෝ ස්වාධීන පරීක්ෂාවක් කරන්න',
        'Yes, Rf is unique to each substance~ඔව්, Rf සෑම ද්‍රව්‍යයකටම අනන්‍යයි',
        'Yes, if the spots are equally wide~ඔව්, ලපවල පළල සමාන නම්',
      ],
      reason:
        'Different substances can travel together in one solvent. Another solvent may separate them.~එක් ද්‍රාවකයකදී වෙනස් ද්‍රව්‍ය එකට ගමන් කළ හැකියි. වෙනත් ද්‍රාවකයකදී ඒවා වෙන් විය හැකියි.',
    },
  },
].map((job, i) => ({
  ...job,
  grade: 13,
  zone: 0,
  page: 58 + i,
  code: String(55 + i),
  topic: i === 0 ? '18.1' : '18.2',
}));

export function naturalCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, steps, frames) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({
        ...q,
        replay: t('Replay', 'නැවත බලන්න'),
        animateAnswer: true,
        stopOnInput: true,
      })),
      frames,
    );
  return {
    plantGallery: lab(
      0,
      'Explore four plant samples. Primary metabolites such as sugars support growth and basic cell functions. Secondary metabolites can give plants their scent, colour or protection.~ශාක සාම්පල හතරක් බලමු. සීනි වැනි ප්‍රාථමික පරිවෘත්තජ වර්ධනයට හා මූලික සෛල ක්‍රියාවලට දායක වේ. ද්විතීයික පරිවෘත්තජ ශාකවලට සුවඳ, වර්ණ හෝ ආරක්ෂාව ලබා දිය හැකියි.',
      [
        pick(
          'Tea leaves~තේ දළු',
          'Which alkaloid occurs in the tea leaves on stand A?~A හි තේ දළුවල ඇති ඇල්කලොයිඩය කුමක්ද?',
          ['Caffeine~කැෆේන්', 'Limonene~ලිමොනීන්', 'Cellulose~සෙලියුලෝස්'],
          0,
          'Tea leaves contain caffeine. This alkaloid can discourage some insects from feeding on the plant.~තේ දළුවල කැෆේන් ඇත. මෙම ඇල්කලොයිඩය ඇතැම් කෘමීන් ශාකය ආහාරයට ගැනීම අඩු කිරීමට උපකාරී වේ.',
        ),
        mark(
          'Citrus scent~දොඩම් සුවඳ',
          'Tap the sample whose peel contains the fragrant terpene limonene.~සුවඳැති ටර්පීනයක් වන ලිමොනීන් පොත්තේ අඩංගු සාම්පලය තෝරන්න.',
          ['A · Tea~A · තේ', 'B · Orange~B · දොඩම්'],
          1,
          'Tiny oil glands in orange peel hold limonene. The gold droplets represent the scented oil.~දොඩම් පොත්තේ කුඩා තෙල් ග්‍රන්ථිවල ලිමොනීන් ඇත. රන් පැහැති බිඳුවලින් සුවඳ තෙල් දැක්වේ.',
        ),
        mark(
          'Sugar source~සීනි ප්‍රභවය',
          'Which sample stores sucrose in its stem?~කඳේ සුක්‍රෝස් ගබඩා කරන සාම්පලය කුමක්ද?',
          ['A · Sugar cane~A · උක්', 'B · Cotton~B · කපු'],
          0,
          'Sugar cane stores sucrose in its stem. Plants transport this sugar to growing tissues. Cotton fibres are rich in cellulose.~උක් කඳේ සුක්‍රෝස් ගබඩා වේ. ශාක මෙම සීනි වැඩෙන පටක වෙත ගෙන යයි. කපු තන්තුවල සෙලියුලෝස් බහුලයි.',
        ),
        pick(
          'Fibre to fabric~තන්තුවෙන් රෙදි',
          'Which product uses the long cellulose fibres on stand B?~B හි දිගු සෙලියුලෝස් තන්තු භාවිත කරන නිෂ්පාදනය කුමක්ද?',
          ['Orange fragrance~දොඩම් සුවඳ ද්‍රව්‍ය', 'Cane sugar~උක් සීනි', 'Cotton cloth~කපු රෙදි'],
          2,
          'Cotton fibres can be spun into yarn and woven into cloth. Their cellulose chains give the fibres strength.~කපු තන්තු අඹරා නූල් සාදා ඒවායින් රෙදි වියයි. සෙලියුලෝස් දාම තන්තුවලට ශක්තිය ලබා දෙයි.',
        ),
        pick(
          'Plant roles~ශාකයේ කාර්ය',
          'Which pair consists of secondary metabolites?~ද්විතීයික පරිවෘත්තජ දෙකක් ඇති යුගලය කුමක්ද?',
          [
            'Sucrose and glucose~සුක්‍රෝස් හා ග්ලූකෝස්',
            'Caffeine and limonene~කැෆේන් හා ලිමොනීන්',
            'Glucose and an amino acid~ග්ලූකෝස් හා ඇමයිනෝ අම්ලයක්',
          ],
          1,
          'Caffeine can deter feeding and limonene contributes to scent. Sugars and amino acids take part in basic cell processes.~කැෆේන් ශාක භක්ෂණය අඩු කළ හැකි අතර ලිමොනීන් සුවඳට දායක වේ. සීනි හා ඇමයිනෝ අම්ල මූලික සෛල ක්‍රියාවලට සහභාගී වේ.',
        ),
      ],
      [0, 1, 2],
    ),
    teaYield: lab(
      1,
      'Compare equal amounts of tea in equal volumes of water for the same time. Then switch to a separate dry peel sample. Yield is the dry extract mass divided by the starting dry mass, multiplied by 100%.~සමාන තේ ප්‍රමාණ සමාන ජල පරිමා තුළ එකම කාලයක් තබා සසඳන්න. ඉන්පසු වෙනම වියළි පොතු සාම්පලයක් බලමු. වියළි නිස්සාරකයේ ස්කන්ධය මුල් වියළි ස්කන්ධයෙන් බෙදා 100% න් ගුණ කළ විට නිස්සාරණ ප්‍රතිශතය ලැබේ.',
      [
        mark(
          'Tea comparison~තේ සාම්පල සසඳමු',
          'Which filtrate is darker at the end of this comparison?~මෙම සැසඳීම අවසානයේ වඩා තද පැහැයක් ඇති පෙරනය කුමක්ද?',
          ['A · Room temperature~A · කාමර උෂ්ණත්වය', 'B · Hot water~B · උණු ජලය'],
          1,
          'In this example the hot water sample B is darker. Soluble coloured substances passed into the water, while the filters retained the leaves.~මෙහි උණු ජලය යෙදූ B සාම්පලය වඩා තද පැහැතියි. ද්‍රාව්‍ය වර්ණක ජලයට ගිය අතර තේ දළු පෙරහන්වල රැඳුණි.',
        ),
        pick(
          'Reading colour~වර්ණය කියවමු',
          'What can you conclude from the darker filtrate alone?~පෙරනයේ වඩා තද පැහැයෙන් පමණක් නිගමනය කළ හැක්කේ කුමක්ද?',
          [
            'The extract is pure~නිස්සාරකය පිරිසිදුයි',
            'Its dry mass is twice as large~වියළි ස්කන්ධය දෙගුණයකි',
            'More colour may have been extracted~වැඩි වර්ණක ප්‍රමාණයක් නිස්සාරණය වී තිබිය හැකියි',
          ],
          2,
          'Colour is a clue. Different substances contribute different amounts of colour. To find the total dry mass, weigh the dry extract.~වර්ණය ඉඟියක් පමණයි. විවිධ ද්‍රව්‍ය වර්ණයට වෙනස් ලෙස දායක වේ. මුළු වියළි ස්කන්ධය සෙවීමට වියළි නිස්සාරකය කිරන්න.',
        ),
        set(
          'Dry peel yield~වියළි පොතුවල ඵලදාව',
          'Dry peel weighs 40 g. Set the target yield to match the 1.6 g of dry extract on the balance.~වියළි පොතු 40 g කි. තරාදියේ ඇති වියළි නිස්සාරක 1.6 g ට ගැළපෙන නිස්සාරණ ප්‍රතිශතය සකසන්න.',
          1,
          10,
          1,
          7,
          '%',
          4,
          'Use the original dry peel mass as the denominator. 1.6 ÷ 40 × 100 = 4%. This measures the whole extract, including any impurities.~මුල් වියළි පොතු ස්කන්ධයෙන් බෙදන්න. 1.6 ÷ 40 × 100 = 4% යි. අපද්‍රව්‍ය ඇත්නම් ඒවා ද ඇතුළු මුළු නිස්සාරකය මෙයින් මනියි.',
        ),
        set(
          'Scale the sample~සාම්පලය වෙනස් කරමු',
          'A second batch has 60 g of dry peel. Set the dry extract mass for the same 4% yield.~දෙවන සාම්පලයේ වියළි පොතු 60 g කි. එම 4% ම ලැබීමට වියළි නිස්සාරකයේ ස්කන්ධය සකසන්න.',
          0,
          6,
          0.1,
          1.6,
          'g',
          2.4,
          'Each 100 g would give 4 g. For 60 g the mass is 60 × 4 ÷ 100 = 2.4 g.~100 g කට 4 g ලැබේ. එබැවින් 60 g කට 60 × 4 ÷ 100 = 2.4 g ලැබේ.',
        ),
        pick(
          'Purify the extract~නිස්සාරකය පිරිසිදු කරමු',
          'A dissolved solid is much less soluble when cold. Its impurities stay dissolved. Which method could recover the solid?~ද්‍රාවණය සිසිල් වන විට ඝනයේ ද්‍රාව්‍යතාව බෙහෙවින් අඩු වේ. අපද්‍රව්‍ය දියවී පවතී. ඝනය ලබා ගත හැකි ක්‍රමය කුමක්ද?',
          [
            'Recrystallisation~ප්‍රතිස්ඵටිකීකරණය',
            'Filtering the hot clear liquid alone~උණු පැහැදිලි ද්‍රාවණය පෙරීම පමණයි',
            'Measuring colour~වර්ණය මැනීම',
          ],
          0,
          'Cooling allows the less soluble solid to form crystals. The remaining liquid carries the soluble impurities.~සිසිල් වීමේදී ද්‍රාව්‍යතාව අඩු වූ ඝනය ස්ඵටික සාදයි. ද්‍රාව්‍ය අපද්‍රව්‍ය ඉතිරි ද්‍රාවණයේ රැඳේ.',
        ),
      ],
      [0, 2, 4],
    ),
    inkTrail: lab(
      2,
      'Follow the ink as water climbs the paper. Measure from the pencil line to the centre of a spot and to the solvent front. Divide the first distance by the second to find Rf.~ජලය කඩදාසියේ ඉහළට යන විට තීන්ත ලප බලන්න. පැන්සල් රේඛාවේ සිට ලපයේ මැදට හා ද්‍රාවක පෙරමුණට දුර මනින්න. පළමු දුර දෙවැනි දුරෙන් බෙදා Rf සොයන්න.',
      [
        pick(
          'Start line~ආරම්භක රේඛාව',
          'Where should the starting ink spot sit?~ආරම්භයේදී තීන්ත ලපය තිබිය යුත්තේ කොතැනද?',
          [
            'Below the water surface~ජල මට්ටමට පහළින්',
            'On a pencil line above the water~ජල මට්ටමට ඉහළ පැන්සල් රේඛාවක',
            'On the upper edge of the paper~කඩදාසියේ ඉහළ දාරයේ',
          ],
          1,
          'Dip only the bottom edge. A submerged spot can wash into the water. The pencil line marks zero for both distances.~පහළ දාරය පමණක් ගිල්වන්න. ජලයට යට වූ ලපය සේදී යා හැකියි. පැන්සල් රේඛාව දුර දෙකේම ශුන්‍ය ලකුණයි.',
        ),
        set(
          'Track the front~පෙරමුණ බලමු',
          'Move the solvent front until the lower blue spot reaches 3 cm. Set the distance travelled by the front.~පහළ නිල් ලපය 3 cm දක්වා යන තෙක් ද්‍රාවක පෙරමුණ ගෙන යන්න. පෙරමුණ ගිය දුර සකසන්න.',
          2,
          8,
          0.5,
          4,
          'cm',
          7.5,
          'In this model the blue spot moves 0.4 cm for each centimetre of front travel. Its centre reaches 3 cm when the front reaches 7.5 cm.~මෙහි පෙරමුණ යන සෑම සෙන්ටිමීටරයකටම නිල් ලපය 0.4 cm යයි. පෙරමුණ 7.5 cm යන විට ලපයේ මැද 3 cm දක්වා යයි.',
        ),
        pick(
          'Blue spot~නිල් ලපය',
          'The blue spot travelled 3 cm and the front travelled 7.5 cm. What is its Rf?~නිල් ලපය 3 cm හා පෙරමුණ 7.5 cm ගමන් කළේය. නිල් ලපයේ Rf කීයද?',
          ['0.40', '2.50', '4.50'],
          0,
          'Divide spot distance by front distance. 3 ÷ 7.5 = 0.40. Both lengths use centimetres, so the units cancel.~ලපය ගිය දුර පෙරමුණ ගිය දුරෙන් බෙදන්න. 3 ÷ 7.5 = 0.40 යි. දුර දෙකම සෙන්ටිමීටරවලින් නිසා ඒකක කැපී යයි.',
        ),
        set(
          'Predict a position~පිහිටීම සොයමු',
          'For a front at 7.5 cm, move the measuring pointer to the centre of the pink spot with Rf 0.80.~පෙරමුණ 7.5 cm හි ඇති විට Rf අගය 0.80 වන රෝස ලපයේ මැදට මිනුම් දර්ශකය ගෙන යන්න.',
          0,
          7.5,
          0.5,
          2,
          'cm',
          6,
          'Multiply Rf by the front distance. 0.80 × 7.5 = 6 cm. The pink spot went twice as far as the blue one.~Rf අගය පෙරමුණ ගිය දුරෙන් ගුණ කරන්න. 0.80 × 7.5 = 6 cm යි. රෝස ලපය නිල් ලපය ගිය දුර මෙන් දෙගුණයක් ගියේය.',
        ),
        pick(
          'Compare samples~සාම්පල සසඳමු',
          'Which conditions must match to compare the sample and reference spots?~සාම්පලයේ හා සම්මතයේ ලප සැසඳීමට සමාන විය යුතු තත්ත්ව මොනවාද?',
          [
            'Only the sheet width~පත්‍රයේ පළල පමණයි',
            'Only the ink volume~තීන්ත පරිමාව පමණයි',
            'Solvent and stationary phase~ද්‍රාවකය හා නිශ්චල කලාපය',
          ],
          2,
          'Run both on the same paper in the same solvent. Each component interacts differently with the paper and moving solvent, so changing either can change Rf.~දෙකම එකම කඩදාසියේ එකම ද්‍රාවකයෙන් පරීක්ෂා කරන්න. සංරචක කඩදාසිය හා ගමන් කරන ද්‍රාවකය සමඟ වෙනස් ලෙස ක්‍රියා කරන නිසා එකක් වෙනස් කළත් Rf වෙනස් විය හැකියි.',
        ),
      ],
      [0, 2, 4],
    ),
  };
}
