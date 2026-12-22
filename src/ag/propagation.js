import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Agricultural Science Theory & Practice, Grade 12, lessons 33–39.
export const trays = [23, 21, 24, 22],
  perTray = 25;
export const normal = trays.reduce((a, b) => a + b, 0);
export const percent = (count, total) => (100 * count) / total;
export const sample = { pure: 95, other: 2, inert: 3, germination: 80 };
export const sampleMass = sample.pure + sample.other + sample.inert;
export const batches = [
  [215, 250],
  [162, 180],
];
export const survival = batches.map(([alive, total]) => percent(alive, total));
// Simulated nursery records, not official certification documents.
export const labels = [
  { lot: 'L17', date: '2025-02', purity: 98, germination: 88 },
  { lot: 'L71', date: '2025-09', purity: 96, germination: 92 },
];
export const jobs = [
  [
    'seedParts',
    '8.1–8.2',
    'Explore a seed~බීජයක ඇතුළත බලමු',
    'Why can bean seedlings differ from the parent?~බෝංචි බීජ පැළ මව් ශාකයට වඩා වෙනස් විය හැක්කේ ඇයි?',
    'Sexual reproduction combines genes~ලිංගික ප්‍රජනනයේදී ජාන සංයෝජනය වේ',
    'All seeds are clones~සියලු බීජ ක්ලෝන වේ',
    'Only seed size determines traits~ලක්ෂණ තීරණය වන්නේ බීජයේ විශාලත්වයෙන් පමණයි',
    'New gene combinations arise in sexual reproduction. A stem cutting usually keeps the genetic makeup of the parent.~ලිංගික ප්‍රජනනයේදී නව ජාන සංයෝජන ලැබේ. දඬු කැබැල්ලකින් ලැබෙන පැළයක සාමාන්‍යයෙන් මව් ශාකයේ ජාන සැකැස්ම පවතී.',
  ],
  [
    'seedTrays',
    '8.2–8.3',
    'Count normal seedlings~සාමාන්‍ය පැළ ගණන් කරමු',
    'Why compare all four trays on the same day?~තැටි හතරම එකම දිනක සසඳන්නේ ඇයි?',
    'Each gets the same time to germinate~සියල්ලට ප්‍රරෝහණයට සමාන කාලයක් ලැබේ',
    'It makes all seeds viable~සියලු බීජ ජීවී කරයි',
    'It removes the need to count~ගණන් කිරීම අවශ්‍ය නොවේ',
    'With a common start and finish, a slower tray does not get extra days. The percentages are comparable.~ආරම්භය හා අවසානය සමාන විට සෙමින් ප්‍රරෝහණය වන තැටියකට අමතර දින නොලැබේ. ප්‍රතිශත සැසඳිය හැකියි.',
  ],
  [
    'pureSeed',
    '8.4–8.5',
    'Sort a seed sample~බීජ සාම්පලයක් වෙන් කරමු',
    'Can a physically pure lot still germinate poorly?~භෞතික පාරිශුද්ධතාව වැඩි කාණ්ඩයක ප්‍රරෝහණය අඩු විය හැකිද?',
    'Yes, purity and germination measure different things~ඔව්, පාරිශුද්ධතාව හා ප්‍රරෝහණය වෙනස් මිනුම් දෙකකි',
    'No, pure seeds always grow~නැහැ, පිරිසිදු බීජ සැමවිටම වැඩේ',
    'No, purity measures seedling growth~නැහැ, පාරිශුද්ධතාවෙන් පැළ වර්ධනය මනී',
    'Purity measures the target seed fraction by mass. Some of those seeds may be dormant or no longer viable.~පාරිශුද්ධතාවෙන් මනින්නේ ස්කන්ධය අනුව ඉලක්ක බීජ කොටසයි. ඉන් සමහරක් සුප්ත හෝ ජීව්‍යතාව නැති බීජ විය හැකියි.',
  ],
  [
    'seedLabels',
    '8.6–8.7',
    'Check seed labels~බීජ ලේබල් පරීක්ෂා කරමු',
    'Why check a lot record even if seeds look clean?~බීජ පිරිසිදු ලෙස පෙනුණත් කාණ්ඩ වාර්තාව බලන්නේ ඇයි?',
    'Appearance alone cannot confirm seed health~පෙනුමෙන් පමණක් බීජ සෞඛ්‍යය තහවුරු කළ නොහැක',
    'Colour proves certification~වර්ණයෙන් සහතිකය තහවුරු වේ',
    'Size gives the test date~විශාලත්වයෙන් පරීක්ෂණ දිනය දැනගත හැකියි',
    'Some problems leave no visible sign. Use relevant test records and certification for that lot.~ඇතැම් ගැටලු පිටතින් නොපෙනේ. එම කාණ්ඩයට අදාළ පරීක්ෂණ වාර්තා හා සහතික බලන්න.',
  ],
  [
    'plantOrgans',
    '8.8–8.9',
    'Find buds and nodes~අංකුර හා ගැට සොයමු',
    'Why choose a healthy parent for a cutting?~කැබැල්ලක් සඳහා නිරෝගී මව් ශාකයක් තෝරන්නේ ඇයි?',
    'The cutting carries the parent’s tissues~කැබැල්ලේ මව් ශාකයේ පටක ඇත',
    'Cuttings always start as seeds~කැබලි සැමවිටම බීජ ලෙස ඇරඹේ',
    'Leaf removal changes the variety~පත්‍ර ඉවත් කිරීමෙන් ප්‍රභේදය වෙනස් වේ',
    'A cutting can retain desirable features as well as problems in the original tissue. Check the parent first.~මව් ශාකයේ හොඳ ලක්ෂණ මෙන්ම පටකවල ගැටලුත් කැබැල්ලට ලැබිය හැකියි. පළමුව මව් ශාකය පරීක්ෂා කරන්න.',
  ],
  [
    'graftJoin',
    '8.10–8.11',
    'Match the cambium~කැම්බියම් තීරු ගළපමු',
    'What does a successful graft union restore?~සාර්ථක බද්ධ සන්ධියකින් නැවත ඇති වන්නේ කුමක්ද?',
    'Vascular connections~සනාල සම්බන්ධතා',
    'A new seed coat~නව බීජ ආවරණයක්',
    'A second embryo~දෙවන කලලයක්',
    'Compatible tissues can unite and develop conducting connections between the rootstock and scion.~ගැළපෙන පටක එකතු වී ග්‍රාහකය හා අනුජය අතර සනාල සම්බන්ධතා වර්ධනය විය හැකියි.',
  ],
  [
    'nurseryRecords',
    '8.12',
    'Compare plantlet survival~පැළවල පැවැත්ම සසඳමු',
    'What is one risk when many plants come from one parent?~එක් මව් ශාකයකින් පැළ රැසක් ලබාගැනීමේ එක් අවදානමක් කුමක්ද?',
    'Many may be sensitive to the same stress~එකම ආතතියකට පැළ රැසක් සංවේදී විය හැකියි',
    'Every plant is genetically unique~හැම පැළයකම ජාන වෙනස් වේ',
    'Every plant will survive~සියලු පැළ ඉතිරි වේ',
    'Low genetic diversity may leave many plants vulnerable to the same environmental change.~ජාන විවිධත්වය අඩු නිසා එකම පාරිසරික වෙනසකට බොහෝ පැළ ගොදුරු විය හැකියි.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[7],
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

export function propagationCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const species = ['Bean~බෝංචි', 'Maize~බඩඉරිඟු'];
  const organs = ['Ginger~ඉඟුරු', 'Potato~අර්තාපල්', 'Sweet potato~බතල'];
  const lots = labels.map((l) => l.lot);
  const groups = ['A · 215 / 250', 'B · 162 / 180'];
  return {
    seedParts: station(
      0,
      'Follow a flower into a fruit. Open a bean and a maize grain to compare the food stores that feed the young plant.~මලකින් ඵලයක් සෑදෙන අයුරු බලමු. බෝංචි හා බඩඉරිඟු බීජවල ළපටි ශාකයට ආහාර සපයන කොටස් සසඳමු.',
      pick(
        'Pollination~පරාගණය',
        'Where must a pollen grain land for pollination?~පරාගණයේදී පරාග කණිකාවක් පතිත වන්නේ කොතැනටද?',
        ['Ovary~ඩිම්බකෝෂය', 'Stigma~කලංකය', 'Petal~දල පත්‍රය'],
        1,
        'Pollen reaches the stigma. Fertilisation happens later, inside an ovule.~පරාග කණිකාව කලංකයට පැමිණේ. සංසේචනය පසුව ඩිම්බකයක් තුළ සිදු වේ.',
      ),
      mark(
        'Fruit and seed~ඵලය හා බීජය',
        'After fertilisation, which part develops into a seed?~සංසේචනයෙන් පසු බීජය බවට පත් වන්නේ කුමන කොටසද?',
        ['Ovule~ඩිම්බකය', 'Ovary~ඩිම්බකෝෂය', 'Zygote~යුක්තාණුව'],
        0,
        'The ovule becomes a seed. The ovary develops into the fruit around it and the zygote forms the embryo.~ඩිම්බකය බීජය වේ. ඩිම්බකෝෂය එය වටා ඇති ඵලය බවටත් යුක්තාණුව කලලය බවටත් පත් වේ.',
      ),
      mark(
        'Two seed leaves~බීජ පත්‍ර දෙක',
        'Which seed stores most of its food in two thick cotyledons?~ඝන බීජ පත්‍ර දෙකක ප්‍රධාන වශයෙන් ආහාර ගබඩා කරන බීජය කුමක්ද?',
        species,
        0,
        'The two halves of a bean are cotyledons. They supply the growing embryo with stored food.~බෝංචි බීජයේ අර්ධ දෙක බීජ පත්‍රයි. ඒවා වැඩෙන කලලයට ගබඩා කළ ආහාර සපයයි.',
      ),
      mark(
        'Endosperm~භ්‍රූණපෝෂය',
        'Which grain has one cotyledon that helps absorb food from the endosperm?~භ්‍රූණපෝෂයෙන් ආහාර ලබා ගැනීමට උපකාරී වන එක් බීජ පත්‍රයක් ඇත්තේ කුමකද?',
        species,
        1,
        'In maize the large yellow region is the endosperm. The thin cotyledon lies between it and the embryo axis.~බඩඉරිඟු ඇටයේ විශාල කහ කොටස භ්‍රූණපෝෂයයි. එය හා කලල අක්ෂය අතර තුනී බීජ පත්‍රය ඇත.',
      ),
    ),
    seedTrays: station(
      1,
      'Four trays each started with 25 green gram seeds. Compare the normal seedlings counted on the same day.~තැටි හතරක මුං බීජ 25 බැගින් තිබුණි. එකම දිනක ගණන් කළ සාමාන්‍ය පැළ සසඳමු.',
      pick(
        'Highest count~වැඩිම ගණන',
        'Which tray has the most normal seedlings?~සාමාන්‍ය පැළ වැඩිපුරම ඇත්තේ කුමන තැටියේද?',
        ['A', 'B', 'C', 'D'],
        2,
        'C has 24 of 25. Compare A 23, B 21, C 24 and D 22. Each tray started with the same number.~C හි 25 න් 24 ක් ඇත. A හි 23, B හි 21, C හි 24 හා D හි 22 යි. ආරම්භක සංඛ්‍යාව සමානයි.',
      ),
      set(
        'Combine trays~තැටි එකතුව',
        'Set the total number of normal seedlings in all four trays.~තැටි හතරේම සාමාන්‍ය පැළ ගණනේ එකතුව සකසන්න.',
        0,
        100,
        1,
        0,
        '',
        normal,
        'Add the counts without rounding. 23 + 21 + 24 + 22 = 90 normal seedlings.~ගණන් හතර එකතු කරන්න. 23 + 21 + 24 + 22 = සාමාන්‍ය පැළ 90 යි.',
      ),
      set(
        'Germination~ප්‍රරෝහණය',
        '90 normal seedlings grew from 4 groups of 25 seeds. Set the germination percentage.~බීජ 25 බැගින් වූ කාණ්ඩ 4 කින් සාමාන්‍ය පැළ 90 ක් ලැබුණි. ප්‍රරෝහණ ප්‍රතිශතය සකසන්න.',
        0,
        100,
        1,
        0,
        '%',
        percent(normal, perTray * trays.length),
        'Divide normal seedlings by all seeds tested. 90 ÷ (4 × 25) × 100 = 90%.~සාමාන්‍ය පැළ ගණන පරීක්ෂා කළ මුළු බීජ ගණනෙන් බෙදන්න. 90 ÷ (4 × 25) × 100 = 90% යි.',
      ),
      pick(
        'Interpret the gaps~හිස් තැන් විමසමු',
        'What do the ten remaining positions tell us?~ඉතිරි ස්ථාන දහයෙන් කිව හැක්කේ කුමක්ද?',
        [
          'All ten seeds are dead~දහයම මිය ගොස් ඇත',
          'No normal seedlings were counted there~එහි සාමාන්‍ය පැළ ගණන් කර නැත',
          'All ten are dormant~දහයම සුප්තයි',
        ],
        1,
        'The count records normal seedlings only. Dormancy or unsuitable conditions can prevent germination even when an embryo is alive.~මෙහි ගණන් කර ඇත්තේ සාමාන්‍ය පැළ පමණයි. කලලය ජීවී වුවත් සුප්තතාව හෝ නුසුදුසු තත්ත්ව නිසා ප්‍රරෝහණය නොවිය හැකියි.',
      ),
    ),
    pureSeed: station(
      2,
      'Sort a 100 g sample into target seeds, other seeds and debris. Then use a separate germination result to estimate the usable fraction.~100 g සාම්පලයක් ඉලක්ක බීජ, වෙනත් බීජ හා අපද්‍රව්‍ය ලෙස වෙන් කරමු. වෙනම ප්‍රරෝහණ ප්‍රතිඵලයකින් භාවිත කළ හැකි කොටස ඇස්තමේන්තු කරමු.',
      set(
        'Exclude material~ඉවත් කරන කොටස',
        'Other seeds weigh 2 g and debris weighs 3 g. How much is outside the target fraction?~වෙනත් බීජ 2 g හා අපද්‍රව්‍ය 3 g යි. ඉලක්ක බීජ නොවන කොටසේ ස්කන්ධය කීයද?',
        0,
        10,
        1,
        0,
        'g',
        sample.other + sample.inert,
        'Both groups are excluded. 2 + 3 = 5 g. Other seeds still count as impurities in this lot.~කොටස් දෙකම ඉවත් වේ. 2 + 3 = 5 g යි. වෙනත් බීජත් මෙම කාණ්ඩයේ අපද්‍රව්‍ය ලෙස සැලකේ.',
      ),
      set(
        'Physical purity~භෞතික පාරිශුද්ධතාව',
        'After excluding 5 g from 100 g, set the percentage of target seed by mass.~100 g කින් 5 g ඉවත් කළ පසු ස්කන්ධය අනුව ඉලක්ක බීජ ප්‍රතිශතය සකසන්න.',
        0,
        100,
        1,
        0,
        '%',
        percent(sample.pure, sampleMass),
        '95 g of 100 g is target seed. 95 ÷ 100 × 100 = 95% purity.~100 g න් 95 g ක් ඉලක්ක බීජයි. 95 ÷ 100 × 100 = 95% ක පාරිශුද්ධතාවක් ලැබේ.',
      ),
      set(
        'Usable fraction~භාවිත කළ හැකි කොටස',
        'The pure part has 80% germination. Estimate the usable percentage of the original sample.~පිරිසිදු කොටසේ ප්‍රරෝහණය 80% යි. මුල් සාම්පලයෙන් භාවිත කළ හැකි ප්‍රතිශතය ඇස්තමේන්තු කරන්න.',
        0,
        100,
        1,
        0,
        '%',
        (sample.pure / sampleMass) * sample.germination,
        'Only the pure part contributes. Multiply 0.95 × 0.80 = 0.76, or about 76% of the sample.~දායක වන්නේ පිරිසිදු කොටස පමණයි. 0.95 × 0.80 = 0.76 යි. එනම් සාම්පලයෙන් ආසන්නව 76% යි.',
      ),
      pick(
        'Dormancy~සුප්තතාව',
        'A clean seed stays alive but does not germinate under suitable conditions. What might explain this?~පිරිසිදු බීජයක කලලය ජීවී වුවත් සුදුසු තත්ත්ව යටතේ ප්‍රරෝහණය නොවේ. හේතුව කුමක් විය හැකිද?',
        [
          'The sample weighs 100 g~සාම්පලය 100 g වීම',
          'All clean seeds are dead~පිරිසිදු බීජ සියල්ල මිය ගොස් ඇත',
          'Seed dormancy~බීජ සුප්තතාව',
        ],
        2,
        'A hard coat or an internal physiological constraint can delay germination. Purity alone cannot reveal dormancy.~තද ආවරණයක් හෝ අභ්‍යන්තර කායික බාධාවක් නිසා ප්‍රරෝහණය ප්‍රමාද විය හැකියි. පාරිශුද්ධතාවෙන් පමණක් සුප්තතාව හඳුනා ගත නොහැකියි.',
      ),
    ),
    seedLabels: station(
      3,
      'Compare two fictional packets of the same bean variety. Each lists a lot number, test month, purity and germination.~එකම බෝංචි ප්‍රභේදයේ ආදර්ශ ඇසුරුම් දෙකක් සසඳමු. කාණ්ඩ අංකය, පරීක්ෂණ මාසය, පාරිශුද්ධතාව හා ප්‍රරෝහණය බලන්න.',
      mark(
        'Trace a lot~කාණ්ඩය සොයමු',
        'A test report says L71. Which packet does it cover?~පරීක්ෂණ වාර්තාවේ L71 ලෙස ඇත. එය අදාළ ඇසුරුම තෝරන්න.',
        lots,
        1,
        'Match the whole code. L71 and L17 are different lots even though the variety is the same.~මුළු අංකයම ගළපන්න. ප්‍රභේදය සමාන වුවත් L71 හා L17 වෙනස් කාණ්ඩ දෙකකි.',
      ),
      mark(
        'Check purity~පාරිශුද්ධතාව බලමු',
        'L17 has 98% purity and L71 has 96%. Which lot has higher physical purity?~L17 හි පාරිශුද්ධතාව 98% හා L71 හි 96% යි. පාරිශුද්ධතාව වැඩි කාණ්ඩය තෝරන්න.',
        lots,
        0,
        '98% exceeds 96%. L17 is purer, although its recorded germination is lower at 88%.~98% අගය 96% ට වඩා වැඩියි. L17 හි ප්‍රරෝහණය 88% ක් වුවත් එහි පාරිශුද්ධතාව වැඩියි.',
      ),
      pick(
        'Inspect storage~ගබඩා තත්ත්වය',
        'Packet L71 got wet after its test. How should you interpret its 92% result?~පරීක්ෂණයෙන් පසු L71 ඇසුරුම තෙමී ඇත. 92% අගය ගැන තීරණය කුමක්ද?',
        [
          'Guaranteed today~අදත් සහතිකයි',
          'Check the current condition again~වත්මන් තත්ත්වය නැවත බලන්න',
          'Replace it with the L17 result~L17 හි අගය යොදන්න',
        ],
        1,
        'The date records an earlier test. Moisture and storage changes mean that the old result may no longer apply.~දිනය පෙර පරීක්ෂණයකට අදාළයි. තෙතමනය හා ගබඩා තත්ත්ව වෙනස් වීමෙන් පැරණි ප්‍රතිඵලය අදට අදාළ නොවිය හැකියි.',
      ),
      pick(
        'Seed classes~බීජ පන්ති',
        'In the guide’s sequence, which class follows registered seed?~අත්පොතේ අනුපිළිවෙළ අනුව ලියාපදිංචි බීජවලට පසු එන්නේ කුමන පන්තියද?',
        ['Breeder~අභිජනක', 'Foundation~අත්තිවාරම්', 'Certified~සහතික කළ'],
        2,
        'The sequence is breeder → foundation → registered → certified. Lot records help trace the variety through these classes.~අභිජනක → අත්තිවාරම් → ලියාපදිංචි → සහතික කළ යන අනුපිළිවෙළයි. කාණ්ඩ වාර්තා මඟින් ප්‍රභේදය සොයා ගත හැකියි.',
      ),
    ),
    plantOrgans: station(
      4,
      'Inspect a ginger rhizome, a potato tuber and a sweet potato root. Then find the two nodes on a coleus stem.~ඉඟුරු රයිසෝමය, අර්තාපල් ආකන්දය හා බතල මුල බලමු. පසුව කෝලියස් දණ්ඩක ගැට දෙක සොයමු.',
      mark(
        'Rhizome~රයිසෝමය',
        'Which specimen has a jointed underground stem with nodes?~ගැට සහිත භූගත රයිසෝමයක් ඇත්තේ කුමන නිදර්ශකයේද?',
        organs,
        0,
        'Ginger is a rhizome. Its joints are nodes where buds can develop.~ඉඟුරු රයිසෝමයකි. එහි ගැටවලින් අංකුර වැඩිය හැකියි.',
      ),
      mark(
        'Eyes~ඇස්',
        'Which specimen has eyes that are buds on a stem tuber?~කඳ ආකන්දයක අංකුර ලෙස ඇස් ඇති නිදර්ශකය කුමක්ද?',
        organs,
        1,
        'Potato eyes are buds. Sweet potato stores food in a root and does not have the same stem eyes.~අර්තාපල් ඇස් අංකුරයි. බතල ආහාර ගබඩා කරන්නේ මුලකයි. එහි එවැනි කඳේ ඇස් නැත.',
      ),
      set(
        'Count nodes~ගැට ගණන',
        'Count the raised rings where pairs of leaves meet the coleus stem. Count each level once.~කෝලියස් දණ්ඩට පත්‍ර යුගල සම්බන්ධ වන උස් වළලු ගණන් කරන්න. එක් මට්ටමක් එක් වරක් ගණින්න.',
        0,
        4,
        1,
        0,
        '',
        2,
        'Two pairs of leaves occupy two nodes. The stem between them is an internode.~පත්‍ර යුගල දෙක ගැට දෙකක ඇත. ගැට අතර කඳ කොටස පර්වයයි.',
      ),
      pick(
        'Water loss~ජල හානිය',
        'Why reduce the lower leaves on a cutting without roots?~මුල් නැති දඬු කැබැල්ලක පහළ පත්‍ර අඩු කරන්නේ ඇයි?',
        [
          'To create potato eyes~අර්තාපල් ඇස් සෑදීමට',
          'To reduce water loss~ජල හානිය අඩු කිරීමට',
          'To change the variety~ප්‍රභේදය වෙනස් කිරීමට',
        ],
        1,
        'Less leaf area reduces transpiration while the cutting has limited water uptake.~කැබැල්ලට ජලය ලබා ගැනීම සීමිත විට පත්‍ර වර්ගඵලය අඩු කිරීමෙන් උත්ස්වේදනය අඩු වේ.',
      ),
    ),
    graftJoin: station(
      5,
      'Compare two attached branches, then slide a paper scion over a wider rootstock. Green strips represent the cambium beneath the bark.~මව් ශාකයට සම්බන්ධ අතු දෙක සසඳමු. ඉන් පසු කඩදාසි අනුජයක් පළල් ග්‍රාහකයක් මත ගෙන යමු. කොළ තීරු පොත්ත යට කැම්බියම දක්වයි.',
      mark(
        'Layering~අතු බැඳීම',
        'Which model shows a low branch bent into soil while still attached?~මව් ශාකයට සම්බන්ධ පහළ අත්තක් පසට නමා ඇති ආකෘතිය කුමක්ද?',
        ['Ground layering~භූමි අතු බැඳීම', 'Air layering~වායව අතු බැඳීම'],
        0,
        'Ground layering uses a bent branch. Air layering holds a moist medium around a branch above ground.~භූමි ක්‍රමයේදී අත්ත පසට නමයි. වායව ක්‍රමයේදී පොළොවට ඉහළ අත්ත වටා තෙත් මාධ්‍යයක් තබයි.',
      ),
      pick(
        'Water supply~ජල සැපයුම',
        'What helps a layered branch stay hydrated before its own roots form?~මුල් සෑදීමට පෙර අතු බැඳූ අත්තට ජලය ලැබෙන්නේ කෙසේද?',
        [
          'The wrapping makes water~ආවරණය ජලය සාදයි',
          'The parent supplies water through xylem~මව් ශාකයේ සයිලම හරහා ජලය ලැබේ',
          'Leaves stop using water~පත්‍ර ජලය භාවිතය නවතයි',
        ],
        1,
        'The attached branch can still receive water from the parent. Early separation would remove that supply.~සම්බන්ධ අත්තට මව් ශාකයෙන් ජලය ලැබේ. කලින් වෙන් කළොත් එම සැපයුම නැති වේ.',
      ),
      set(
        'Align the strips~තීරු ගළපමු',
        'Slide the narrower scion left until its left green strip meets the rootstock strip. Count the grid spaces moved.~පටු අනුජයේ වම් කොළ තීරුව ග්‍රාහකයේ වම් තීරුවට ගැළපෙන තෙක් වමට ගෙන යන්න. ගෙන ගිය කොටු ගණන සොයන්න.',
        0,
        6,
        1,
        0,
        '',
        3,
        'Three spaces left aligns one side. Different widths prevent both sides from matching. Cambium contact helps the union develop.~වමට කොටු තුනකින් එක් පැත්තක් ගැළපේ. පළල වෙනස් නිසා දෙපසම නොගැළපේ. කැම්බියම් ස්පර්ශය සන්ධිය වැඩීමට උපකාරී වේ.',
      ),
      mark(
        'Single bud~තනි අංකුරය',
        'Which graft uses one bud instead of a shoot with several buds?~අංකුර කිහිපයක් ඇති රිකිල්ලක් වෙනුවට තනි අංකුරයක් භාවිත කරන්නේ කුමන බද්ධයේද?',
        ['Scion graft~රිකිලි බද්ධය', 'Bud graft~අංකුර බද්ධය'],
        1,
        'A bud graft uses one bud. A scion graft uses a piece of shoot with buds.~අංකුර බද්ධයට එක් අංකුරයක් යොදයි. රිකිලි බද්ධයට අංකුර සහිත අතු කොටසක් යොදයි.',
      ),
    ),
    nurseryRecords: station(
      6,
      'Read the nursery records for two groups of rooted plantlets after acclimatisation. Use the records for counts. The trays are illustrations.~බාහිර පරිසරයට හුරු කළ මුල් සහිත පැළ කාණ්ඩ දෙකක තවාන් වාර්තා බලමු. ගණන් සඳහා වාර්තා බලන්න. තැටි ආදර්ශ පමණි.',
      set(
        'Count losses~අහිමි වූ පැළ',
        'Group A started with 250 rooted plantlets. 215 survived. How many were lost?~A කාණ්ඩයේ මුල් සහිත පැළ 250 න් 215 ක් ඉතිරි විය. අහිමි වූ ගණන කීයද?',
        0,
        60,
        1,
        0,
        '',
        batches[0][1] - batches[0][0],
        'Subtract survivors from the starting count. 250 − 215 = 35 lost.~ආරම්භක ගණනෙන් ඉතිරි ගණන අඩු කරන්න. 250 − 215 = පැළ 35 ක් අහිමි විය.',
      ),
      set(
        'Group A~A කාණ්ඩය',
        'Set the survival percentage for 215 of 250 plantlets.~250 න් 215 ක් ඉතිරි වූ විට පැවැත්මේ ප්‍රතිශතය සකසන්න.',
        0,
        100,
        1,
        0,
        '%',
        survival[0],
        'Use the starting group as the denominator. 215 ÷ 250 × 100 = 86%.~ආරම්භක ගණන හරය ලෙස ගන්න. 215 ÷ 250 × 100 = 86% යි.',
      ),
      set(
        'Group B~B කාණ්ඩය',
        '162 plantlets survive out of 180. Set the survival percentage.~පැළ 180 න් 162 ක් ඉතිරි විය. පැවැත්මේ ප්‍රතිශතය සකසන්න.',
        0,
        100,
        1,
        0,
        '%',
        survival[1],
        'Use the size of B, not A. 162 ÷ 180 × 100 = 90%.~B කාණ්ඩයේ ආරම්භක ගණන යොදන්න. 162 ÷ 180 × 100 = 90% යි.',
      ),
      mark(
        'Compare rates~අනුපාත සසඳමු',
        'Which group has the higher survival percentage?~පැවැත්මේ ප්‍රතිශතය වැඩි කාණ්ඩය කුමක්ද?',
        groups,
        1,
        'B has 90% versus 86% for A. A has more survivors because it started with more plantlets.~B හි 90% හා A හි 86% යි. A හි ආරම්භක ගණන වැඩි නිසා ඉතිරි පැළ ගණන වැඩියි.',
      ),
    ),
  };
}
