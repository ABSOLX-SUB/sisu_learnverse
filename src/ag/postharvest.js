import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Agricultural Science Theory & Practice, Grade 13, lessons 55–56, pp. 58–59.
const unit = agUnits[13];
export const harvest = 120,
  fieldLoss = 6,
  transitLoss = 12;
export const loaded = harvest - fieldLoss,
  delivered = loaded - transitLoss;
export const totalLoss = harvest - delivered;
export const overallRate = (100 * totalLoss) / harvest;
export const transitRate = Math.round((1000 * transitLoss) / loaded) / 10;
export const jobs = [
  [
    'marketRipeness',
    '14.1–14.2',
    'Sort fruit for two markets~වෙළෙඳපොළ දෙකට පලතුරු තෝරමු',
    'Two banana samples have green skins. What else should you compare?~කෙසෙල් නියැදි දෙකේම පොත්ත කොළ පාටයි. තවත් මොනවා සසඳන්න ඕනෑද?',
    'Fullness and days since flowering~ගෙඩියේ පිරුණු බව හා මල් පිපී ගත වූ දින ගණන',
    'Only the colour of the crate~පෙට්ටියේ පාට පමණයි',
    'Only the time of sale~විකුණන වේලාව පමණයි',
    'Colour varies with variety and growing conditions. Use a second maturity indicator such as shape or days since flowering.~ප්‍රභේදය හා පරිසරය අනුව පාට වෙනස් විය හැකියි. හැඩය හෝ මල් පිපී ගත වූ දින ගණන වැනි තවත් පරිණත දර්ශකයක් බලන්න.',
  ],
  [
    'tomatoDelivery',
    '14.3–14.4',
    'Track a tomato delivery~තක්කාලි තොගයේ හානිය මනිමු',
    'Why investigate transport first in this shipment?~මෙම තොගයේ ප්‍රවාහනය මුලින්ම විමසන්නේ ඇයි?',
    'It lost 12 kg, twice the harvest loss~එහි 12 kg ක් හානි වුණා. එය නෙළීමේ හානිය මෙන් දෙගුණයක්',
    'It lost all 18 kg~මුළු 18 kg ම හානි වුණේ එහිදී',
    'Nothing was lost at harvest~නෙළීමේදී කිසිදු හානියක් නැහැ',
    'Compare losses in kilograms. Transport lost 12 kg against 6 kg at harvest. Check for bruising and test rigid, ventilated crates without overfilling them.~කිලෝග්‍රෑම්වලින් සසඳන්න. නෙළීමේදී 6 kg ක් හා ප්‍රවාහනයේදී 12 kg ක් හානි වුණා. තැළීම් පරීක්ෂා කර අධිකව නොපිරවූ, වාතාශ්‍රය ඇති දෘඪ පෙට්ටි අත්හදා බලන්න.',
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

export function postharvestCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );

  const bananas = [
    'A · Thin, green~A · සිහින්, කොළ',
    'B · Full, green~B · පිරුණු, කොළ',
    'C · Ripe, yellow~C · ඉදුණු, කහ',
  ];
  return {
    marketRipeness: station(
      0,
      'Sort one banana variety for a long trip and a nearby stall. Compare shape and firmness as well as colour. Then use two sample pineapple readings to make a harvest decision.~එකම ප්‍රභේදයේ කෙසෙල් දුර ගමනකට හා ළඟ වෙළෙඳසලකට තෝරන්න. පාට සමඟ හැඩය හා තද බව සසඳන්න. ඉන්පසු අන්නාසි නියැදි දෙකේ පාඨාංක අනුව අස්වැන්න නෙළීමට තීරණයක් ගන්න.',
      mark(
        'Long journey~දුර ගමන',
        'Choose firm bananas that are mature but still green for ripening at the destination.~ගමනාන්තයේදී ඉදවීමට සුදුසු, පරිණත වූ නමුත් තවමත් තද, කොළ පැහැති කෙසෙල් තෝරන්න.',
        bananas,
        1,
        'B has filled out and is still firm. A is thin and immature. C is already ripe and more easily bruised.~B හොඳින් පිරී ඇති අතර තවමත් තදයි. A සිහින් හා නොමේරූ ගෙඩියක්. C දැනටමත් ඉදී ඇති නිසා පහසුවෙන් තැළිය හැකියි.',
      ),
      mark(
        'Local stall~ළඟ වෙළෙඳසල',
        'A customer wants a ripe banana to eat today. Select the best sample.~ගනුදෙනුකරුවෙකුට අදම කෑමට ඉදුණු කෙසෙල් අවශ්‍යයි. සුදුසුම නියැදිය තෝරන්න.',
        bananas,
        2,
        'C is yellow and yields slightly to pressure. The best stage for sale depends on when the customer needs the fruit.~C කහ පාටයි. මඳ පීඩනයකදී මෘදු බව දැනෙනවා. අලෙවියට සුදුසු අවස්ථාව තීරණය වන්නේ පාරිභෝගිකයාට පලතුර අවශ්‍ය වේලාව අනුවයි.',
      ),
      pick(
        'Ripening~ඉදීම',
        'Follow mature banana B after harvest. What change makes it sweeter?~නෙළූ පසු පරිණත B කෙසෙල් ගෙඩිය බලන්න. එහි පැණි රස වැඩි වන්නේ කුමන වෙනස නිසාද?',
        [
          'Sugar changes into starch~සීනි පිෂ්ටය බවට හැරීම',
          'The peel gets thicker~පොත්ත ඝන වීම',
          'Starch changes into sugars~පිෂ්ටය සීනි බවට හැරීම',
        ],
        2,
        'As a mature banana ripens, starch breaks down into sugars and the flesh softens. Yellow skin is a visible clue.~පරිණත කෙසෙල් ඉදෙන විට පිෂ්ටය සීනි බවට බිඳ වැටී මදය මෘදු වෙනවා. කහ පොත්ත එහි පෙනෙන ලකුණක්.',
      ),
      mark(
        'Pineapple lot~අන්නාසි තොගය',
        'The buyer wants at least 12 °Bx in this example. Which pineapple lot meets that soluble solids target now?~මෙම උදාහරණයේ ගැනුම්කරුට අවම වශයෙන් 12 °Bx අවශ්‍යයි. දැන් එම ද්‍රාව්‍ය ඝන ද්‍රව්‍ය ඉලක්කය සපුරන අන්නාසි තොගය කුමක්ද?',
        ['Lot A~A තොගය', 'Lot B~B තොගය'],
        1,
        'B measures 14 °Bx, above the sample target. A measures 10 °Bx. Check the reading alongside other quality indicators.~B හි 14 °Bx අගය ඉලක්කයට වඩා වැඩියි. A හි අගය 10 °Bx යි. පාඨාංකය සමඟ අනෙක් ගුණාත්මක දර්ශකත් බලන්න.',
      ),
      pick(
        'Harvest decision~නෙළීමේ තීරණය',
        'Lot A is still on the plants. How should the grower reach the buyer’s target?~A තොගය තවමත් පැළවලයි. ගැනුම්කරුගේ ඉලක්කයට ළඟා වීමට කළ යුත්තේ කුමක්ද?',
        [
          'Pick now and wait for yellow skin~දැන් නෙළා පොත්ත කහ වන තුරු සිටින්න',
          'Leave it on the plants and retest~පැළවල තබා නැවත මනින්න',
          'Pack it with yellow bananas~කහ කෙසෙල් සමඟ අසුරන්න',
        ],
        1,
        'Pineapple needs to develop sweetness on the plant. A change in peel colour after picking does not mean the sugar content increased.~අන්නාසිවල පැණි රස පැළයේදීම වර්ධනය විය යුතුයි. නෙළීමෙන් පසු පොත්තේ පාට වෙනස් වුවත් සීනි වැඩි වූ බව එයින් කියවෙන්නේ නැහැ.',
      ),
    ),
    tomatoDelivery: station(
      1,
      'Follow 120 kg of tomatoes from harvest to market. Record what enters and leaves each stage. The coloured strip shows how much of the original load each mass represents.~තක්කාලි 120 kg ක් නෙළීමේ සිට වෙළෙඳපොළ දක්වා ගෙන යමු. එක් එක් අදියරට ඇතුළු වන හා පිටවන ස්කන්ධය සටහන් කරන්න. වර්ණ තීරුවෙන් මුල් තොගයේ එක් එක් කොටස පෙන්වයි.',
      set(
        'Load the truck~ලොරියට පටවමු',
        'At harvest 6 kg out of 120 kg are rejected. How much goes onto the truck?~නෙළීමේදී 120 kg න් 6 kg ක් ඉවත් කරනවා. ලොරියට පටවන්නේ කොපමණද?',
        0,
        120,
        1,
        0,
        'kg',
        loaded,
        'Subtract the rejected tomatoes once. 120 − 6 = 114 kg enter transport.~ඉවත් කළ තක්කාලි එක් වරක් අඩු කරන්න. ප්‍රවාහනයට යන්නේ 120 − 6 = 114 kg යි.',
      ),
      set(
        'At the market~වෙළෙඳපොළේදී',
        'Another 12 kg are rejected after transport. Set the mass left for sale.~ප්‍රවාහනයෙන් පසු තවත් 12 kg ක් ඉවත් කරනවා. විකිණීමට ඉතිරි වන ස්කන්ධය සකසන්න.',
        0,
        114,
        1,
        0,
        'kg',
        delivered,
        'Start with the 114 kg on the truck. 114 − 12 = 102 kg remain for sale.~ලොරියේ තිබූ 114 kg න් පටන් ගන්න. විකිණීමට 114 − 12 = 102 kg ක් ඉතිරියි.',
      ),
      set(
        'Total rejected~මුළු ඉවත් කළ ප්‍රමාණය',
        'How many kilograms were rejected across both stages?~අදියර දෙකේදී ම ඉවත් කළ මුළු කිලෝග්‍රෑම් ගණන කීයද?',
        0,
        30,
        1,
        0,
        'kg',
        totalLoss,
        'Add the two separate losses. 6 + 12 = 18 kg. Check by subtracting 102 from 120.~අදියර දෙකේ හානි එකතු කරන්න. 6 + 12 = 18 kg යි. 120 න් 102 අඩු කර පිළිතුර බලන්න.',
      ),
      set(
        'Overall loss~සමස්ත හානිය',
        'What percentage of the original harvest was lost?~මුලින් නෙළූ තොගයෙන් හානි වූ ප්‍රතිශතය කීයද?',
        0,
        30,
        0.5,
        0,
        '%',
        overallRate,
        'Use the original harvest for both stages together. 18 ÷ 120 × 100 = 15%.~අදියර දෙකම සඳහා මුල් අස්වැන්න භාවිත කරන්න. 18 ÷ 120 × 100 = 15% යි.',
      ),
      set(
        'Transport loss~ප්‍රවාහන හානිය',
        'What percentage of the load entering transport was lost on the trip? Round to one decimal place.~ප්‍රවාහනයට ඇතුළු වූ තොගයෙන් ගමනේදී හානි වූ ප්‍රතිශතය කීයද? දශම ස්ථාන එකකට වටයන්න.',
        0,
        20,
        0.1,
        0,
        '%',
        transitRate,
        'Only 114 kg entered transport. Divide the 12 kg lost on the trip by 114, then multiply by 100. The result is about 10.5%.~ප්‍රවාහනයට ගියේ 114 kg ක් පමණයි. ගමනේදී හානි වූ 12 kg අගය 114 න් බෙදා 100 න් ගුණ කරන්න. පිළිතුර 10.5% පමණයි.',
      ),
      pick(
        'Protect the load~තොගය රැකගමු',
        'The lower tomatoes are crushed. Which packing change would you test next?~යට ඇති තක්කාලි තැළී තිබෙනවා. මීළඟට අත්හදා බලන ඇසුරුම් වෙනස කුමක්ද?',
        [
          'Fill one soft sack to the top~එක මෘදු මල්ලක් පිරෙන්න දමන්න',
          'Press down the top layer~උඩ තට්ටුව පහළට තද කරන්න',
          'Use vented crates filled below the rim~ගැට්ටට පහළින් පිරවූ වාතාශ්‍රය ඇති පෙට්ටි යොදන්න',
        ],
        2,
        'When rigid crates stack rim to rim, the sides carry the weight. Leave air gaps and compare rejected mass on the next trip.~දෘඪ පෙට්ටිවල ගැටි එක මත එක තැබූ විට බර දරන්නේ පැති බිත්ති. වාතාශ්‍රයට ඉඩ තබා ඊළඟ ගමනේදී ඉවත් කළ ස්කන්ධය සසඳන්න.',
      ),
    ),
  };
}
