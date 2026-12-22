import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Agricultural Science Theory & Practice, Grade 12, lessons 25–28.
export const tap = { litres: 5, seconds: [24, 25, 26], tank: 300 };
export const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;
export const flowLps = tap.litres / mean(tap.seconds);
export const field = { reference: 40, kc: 0.9, rain: 12, efficiency: 0.75, area: 500, flow: 2 };
export function waterBudget({ reference, kc, rain, efficiency, area, flow }) {
  const crop = reference * kc,
    net = Math.max(0, crop - rain),
    gross = net / efficiency;
  // One millimetre over one square metre is one litre.
  const litres = gross * area;
  return { crop, net, gross, litres, seconds: litres / flow };
}
export const catches = [300, 310, 150, 300];
export const lowOutlet = catches.indexOf(Math.min(...catches));

export const jobs = [
  [
    'tapFlow',
    '6.1–6.2',
    'Measure water flow~ජල ප්‍රවාහය මනිමු',
    'Two pumps have the same advertised flow. What should you compare before choosing one?~පොම්ප දෙකක සඳහන් ප්‍රවාහ අගය සමානයි. එකක් තෝරාගැනීමට පෙර සසඳන්නේ කුමක්ද?',
    'Flow at the required lift including pipe losses~නළ ඝර්ෂණ අලාභ ඇතුළුව අවශ්‍ය උසට ලැබෙන ප්‍රවාහය',
    'Paint colour alone~වර්ණය පමණක්',
    'The size of the test bucket alone~පරීක්ෂණ බඳුනේ ප්‍රමාණය පමණක්',
    'Check how much water each pump delivers at the required head. The height difference and resistance in the pipes both matter.~අවශ්‍ය පීඩන උස යටතේ එක් එක් පොම්පයෙන් ලැබෙන සැබෑ ජල ප්‍රමාණය බලන්න. උස වෙනස හා නළවල ඝර්ෂණය යන දෙකම වැදගත්ය.',
  ],
  [
    'cropWater',
    '6.3',
    'Plan the irrigation volume~වාරි ජල අවශ්‍යතාව සොයමු',
    'At a steady 2 L/s, how long will it take to supply 16,000 L?~නියත 2 L/s ප්‍රවාහයකින් 16,000 L සැපයීමට කොපමණ කාලයක් ගත වේද?',
    '8,000 s',
    '32,000 s',
    '8,000 min',
    'Time equals volume divided by flow. 16,000 ÷ 2 = 8,000 seconds, or 2 h 13 min 20 s. The volume already includes losses.~කාලය සෙවීමට පරිමාව ප්‍රවාහ අනුපාතයෙන් බෙදන්න. 16,000 ÷ 2 = තත්පර 8,000 යි. එනම් පැය 2 මිනිත්තු 13 තත්පර 20 යි. හානි දැනටමත් ගණනය කර ඇත.',
  ],
  [
    'dripLine',
    '6.4',
    'Test four drippers~බිංදු විවර හතරක් පරීක්ෂා කරමු',
    'If the four flows stay constant, will doubling the time make the distribution uniform?~ප්‍රවාහ අගයන් නියත නම් කාලය දෙගුණ කිරීමෙන් ජලය ඒකාකාරව බෙදේද?',
    'No, the same imbalance remains~නැහැ, අසමානතාව පවතී',
    'Yes, all cups reach the same volume~ඔව්, සෑම බඳුනකටම සමාන පරිමාවක් ලැබේ',
    'Yes, only C receives more water~ඔව්, C ට පමණක් වැඩිපුර ජලය ලැබේ',
    'A would collect 600 mL and C only 300 mL. Extending the time can overwater the other plants. Check C for a blockage or a pressure difference.~A ට 600 mL හා C ට 300 mL ලැබේ. කාලය වැඩි කළ විට අනෙක් පැළවලට වැඩිපුර ජලය ලැබිය හැකියි. C හි අවහිරයක් හෝ පීඩන වෙනසක් තිබේදැයි බලන්න.',
  ],
  [
    'rootDrain',
    '6.5–6.6',
    'Explore drainage and salt build-up~ජලවහනය හා ලවණ රැඳීම බලමු',
    'Why might adding more water alone fail to remove salt from the root zone?~ජලය පමණක් වැඩි කළත් මුල් කලාපයෙන් ලවණ ඉවත් නොවිය හැක්කේ ඇයි?',
    'Dissolved salts need a drainage path~ද්‍රාවිත ලවණ පිටවීමට ජලවහන මාර්ගයක් අවශ්‍යයි',
    'Salt always evaporates with water~ජලය සමඟ ලවණ සැමවිටම වාෂ්ප වේ',
    'Roots use all dissolved salts~මුල් සියලු ද්‍රාවිත ලවණ භාවිත කරයි',
    'Water must carry dissolved salts out of the root zone. Without an outlet, water can rise and evaporate, leaving salts behind.~ද්‍රාවිත ලවණ මුල් කලාපයෙන් පිටතට ගෙන යාමට ජලය බැස යා යුතුයි. පිටවීමේ මාර්ගයක් නැති විට ජලය ඉහළට පැමිණ වාෂ්ප වී ලවණ ඉතිරි විය හැකියි.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[5],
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

export function irrigationCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const budget = waterBudget(field);
  const methods = ['Furrow~ඇළි', 'Sprinkler~විසුරුම්', 'Drip~බිංදු'];
  const drains = ['Container A~බඳුන A', 'Container B~බඳුන B'];
  return {
    tapFlow: station(
      0,
      'How long will a school tap take to fill a 300 L tank? Start with three timed fills of a 5 L container. Assume steady flow for the estimate.~පාසලේ කරාමයකින් 300 L ටැංකියක් පිරවීමට කොපමණ කාලයක් ගත වේද? 5 L බඳුනක් තුන් වරක් පුරවා ගත් කාල සටහන් බලන්න. ප්‍රවාහය නියත යැයි සලකන්න.',
      set(
        'Mean time~මධ්‍යන්‍ය කාලය',
        'The 5 L fills took 24, 25 and 26 seconds. Set the timer to their mean.~5 L පිරවීමට තත්පර 24, 25 හා 26 ගත විය. මධ්‍යන්‍ය කාලයට ඔරලෝසුව සකසන්න.',
        0,
        40,
        1,
        0,
        's',
        mean(tap.seconds),
        'Add all three times and divide by three. (24 + 25 + 26) ÷ 3 = 25 seconds for 5 L.~කාල තුන එකතු කර තුනෙන් බෙදන්න. (24 + 25 + 26) ÷ 3 = තත්පර 25 යි. ඒ 5 L සඳහායි.',
      ),
      pick(
        'Flow per second~තත්පරයක ප්‍රවාහය',
        'The tap delivers 5 L in 25 s. How much passes through it in one second?~තත්පර 25 කදී 5 L ලැබේ. තත්පරයකදී ලැබෙන ජල ප්‍රමාණය කීයද?',
        ['5 L/s', '0.20 L/s', '125 L/s'],
        1,
        'Flow is volume divided by time. 5 L ÷ 25 s = 0.20 L/s. In five seconds the tap supplies one litre.~ප්‍රවාහ අනුපාතය සෙවීමට පරිමාව කාලයෙන් බෙදන්න. 5 L ÷ 25 s = 0.20 L/s යි. තත්පර පහකදී ලීටරයක් ලැබේ.',
      ),
      set(
        'Flow per minute~මිනිත්තුවක ප්‍රවාහය',
        'Convert 0.20 L/s to litres per minute.~0.20 L/s අගය මිනිත්තුවකට ලීටර් බවට හරවන්න.',
        0,
        30,
        1,
        0,
        'L/min',
        flowLps * 60,
        'One minute has 60 seconds. At 0.20 L each second the tap delivers 0.20 × 60 = 12 L per minute.~මිනිත්තුවකට තත්පර 60 කි. තත්පරයකට 0.20 L බැගින් මිනිත්තුවකට 0.20 × 60 = 12 L ලැබේ.',
      ),
      set(
        'Tank timer~ටැංකිය පිරෙන කාලය',
        'Set the timer so that an empty 300 L tank just fills at 12 L/min.~12 L/min වේගයෙන් හිස් 300 L ටැංකිය හරියටම පිරෙන කාලය සකසන්න.',
        0,
        40,
        1,
        0,
        'min',
        tap.tank / (60 * flowLps),
        'Divide the target volume by the flow per minute. 300 ÷ 12 = 25 minutes. Check that 25 × 12 gives 300 L.~අවශ්‍ය පරිමාව මිනිත්තුවක ප්‍රවාහයෙන් බෙදන්න. 300 ÷ 12 = මිනිත්තු 25 යි. 25 × 12 = 300 L දැයි බලන්න.',
      ),
    ),
    cropWater: station(
      1,
      'Plan water for a 500 m² field over one period. Use 40 mm of reference evapotranspiration, a crop coefficient of 0.9, 12 mm of effective rain and no other supply.~එකම කාලයකට 500 m² බිමකට ජලය සැලසුම් කරන්න. යොමු වාෂ්පීකරණ උත්ස්වේදන අගය (ET₀) 40 mm, බෝග සංගුණකය 0.9 හා ඵලදායී වැසි 12 mm යි. වෙනත් සැපයුම් නැත.',
      set(
        'Crop water use~බෝග ජල භාවිතය',
        'Use ETc = Kc × ET₀. With Kc = 0.9 and ET₀ = 40 mm, what depth does the crop use?~ETc = Kc × ET₀ අනුව Kc = 0.9 හා ET₀ = 40 mm නම් බෝගය භාවිත කරන ජල ගැඹුර කීයද?',
        0,
        60,
        1,
        0,
        'mm',
        budget.crop,
        'Multiply the reference value by the crop coefficient. 0.9 × 40 = 36 mm. This is the crop water use before allowing for rain.~යොමු අගය බෝග සංගුණකයෙන් ගුණ කරන්න. 0.9 × 40 = 36 mm යි. ඒ වැස්ස අඩු කිරීමට පෙර බෝග ජල භාවිතයයි.',
      ),
      set(
        'Net depth~ශුද්ධ ගැඹුර',
        'Rain supplies 12 mm of the 36 mm used. How much must irrigation deliver to the roots?~භාවිත කළ 36 mm න් 12 mm ක් වැස්සෙන් ලැබේ. මුල් වෙත වාරි ජලයෙන් සැපයිය යුත්තේ කීයද?',
        0,
        50,
        1,
        0,
        'mm',
        budget.net,
        'Subtract the effective rain once. 36 − 12 = 24 mm must reach the root zone.~ඵලදායී වැසි එක් වරක් අඩු කරන්න. 36 − 12 = 24 mm මුල් කලාපයට ලැබිය යුතුයි.',
      ),
      set(
        'Gross depth~දළ ගැඹුර',
        'Only 75% of supplied water reaches the roots. What depth must you supply to deliver 24 mm?~සපයන ජලයෙන් 75% ක් පමණක් මුල් වෙත ලැබේ. 24 mm ලැබීමට සැපයිය යුතු ගැඹුර කීයද?',
        0,
        60,
        1,
        0,
        'mm',
        budget.gross,
        'Divide the net depth by 0.75. Supplying 32 mm delivers 24 mm to the roots and accounts for 8 mm of losses.~ශුද්ධ ගැඹුර 0.75 න් බෙදන්න. 32 mm සැපයූ විට 24 mm මුල් වෙත ලැබෙන අතර 8 mm අපතේ යයි.',
      ),
      set(
        'Total supply~මුළු සැපයුම',
        'One millimetre over 1 m² equals 1 L. How many litres supply 32 mm over 500 m²?~1 m² මත 1 mm යනු 1 L යි. 500 m² මත 32 mm සැපයීමට ලීටර් කීයක් අවශ්‍යද?',
        0,
        30000,
        500,
        0,
        'L',
        budget.litres,
        'Multiply the gross depth by the field area. 32 × 500 = 16,000 L. The 75% efficiency has already been included.~දළ ගැඹුර බිමේ වර්ගඵලයෙන් ගුණ කරන්න. 32 × 500 = 16,000 L යි. 75% කාර්යක්ෂමතාව දැනටමත් ගණනය කර ඇත.',
      ),
    ),
    dripLine: station(
      2,
      'Compare three ways to irrigate a crop. Then collect water from four drippers in separate cups for the same ten minutes.~වාරි ක්‍රම තුනක් සසඳන්න. ඉන්පසු බිංදු විවර හතරකින් එකම මිනිත්තු දහය තුළ වෙන වෙනම බඳුන්වලට ජලය එකතු කරන්න.',
      mark(
        'Delivery~ජලය සැපයීම',
        'Which method delivers small drops close to each plant’s roots?~එක් එක් පැළයේ මුල් අසලට කුඩා බිංදු ලෙස ජලය සපයන ක්‍රමය කුමක්ද?',
        methods,
        2,
        'A drip line releases water near the roots through small outlets. Furrows carry water along the surface, where it soaks into the soil.~බිංදු නළයක කුඩා විවර හරහා මුල් අසලට ජලය ලැබේ. ඇළි දිගේ මතුපිට ගලා යන ජලය පසට ඇතුළු වේ.',
      ),
      mark(
        'Wind~සුළඟ',
        'Which method sends droplets through the air where wind can move them away from the target?~සුළඟින් ඉවතට ගෙන යා හැකි ලෙස වාතය හරහා ජල බිඳිති යවන ක්‍රමය කුමක්ද?',
        methods,
        1,
        'Sprinklers throw droplets through the air. Wind can shift the spray so some parts of the plot receive less water.~විසුරුම් ක්‍රමයේදී වාතය හරහා ජල බිඳිති විසි වේ. සුළඟින් ඒවා වෙනතකට ගිය විට බිමේ ඇතැම් කොටස්වලට ජලය අඩුවෙන් ලැබේ.',
      ),
      set(
        'Mean catch~මධ්‍යන්‍ය පරිමාව',
        'After 10 minutes the cups hold 300, 310, 150 and 300 mL. Set the mean volume per cup.~මිනිත්තු 10 කින් බඳුන්වල 300, 310, 150 හා 300 mL ඇත. බඳුනකට මධ්‍යන්‍ය පරිමාව සකසන්න.',
        0,
        350,
        5,
        0,
        'mL',
        mean(catches),
        'The four cups hold 1,060 mL in total. Divide by four to get 265 mL per cup. The yellow line marks the mean.~බඳුන් හතරේ එකතුව 1,060 mL යි. හතරෙන් බෙදූ විට බඳුනකට 265 mL ලැබේ. කහ රේඛාව මධ්‍යන්‍යය පෙන්වයි.',
      ),
      mark(
        'Low flow~අඩු ප්‍රවාහය',
        'Which outlet delivered the least water during the same 10 minutes?~එකම මිනිත්තු 10 තුළ අවම ජල පරිමාවක් ලැබුණු විවරය කුමක්ද?',
        catches.map((m, i) => 'ABCD'[i] + ' · ' + m + ' mL'),
        lowOutlet,
        'C collected only 150 mL, which is 115 mL below the mean. Equal collection times let us compare the outlet flows directly.~C ට ලැබුණේ 150 mL පමණයි. එය මධ්‍යන්‍යයට වඩා 115 mL අඩුයි. කාලය සමාන නිසා ප්‍රවාහ සෘජුව සසඳන්න පුළුවන්.',
      ),
    ),
    rootDrain: station(
      3,
      'Two containers hold the same soil. Give each 100 mL and compare them after ten minutes. The cutaway illustrates the difference in drainage.~එකම පස සහිත බඳුන් දෙකට 100 mL බැගින් දෙන්න. මිනිත්තු දහයකට පසු සසඳන්න. හරස්කඩෙන් ජලවහනයේ වෙනස බලන්න.',
      mark(
        'Outlet~පිටවීම',
        'Which container lets excess water escape through the base into the tray?~පතුල හරහා අතිරික්ත ජලය තැටියට බැස යන්නේ කුමන බඳුනෙන්ද?',
        drains,
        0,
        'A has an open outlet. Some of the water drains into the tray while the soil retains moisture. The outlet of B is sealed.~A හි පහළ විවරය විවෘතයි. ජලයෙන් කොටසක් තැටියට බැස ගියත් පසේ තෙතමනය රැඳේ. B හි විවරය වසා ඇත.',
      ),
      mark(
        'Waterlogging~ජලය රැඳීම',
        'Which container is more likely to have water filling the pores around the lower roots?~මුල්වල පහළ කොටස වටා ඇති සිදුරු ජලයෙන් පිරීමට වැඩි ඉඩක් ඇති බඳුන කුමක්ද?',
        drains,
        1,
        'Water collects at the bottom of B because it cannot escape. A wetter root zone can hold less air.~B හි ජලය පිටවිය නොහැකි නිසා පතුලේ රැඳෙයි. ජලය වැඩි මුල් කලාපයක වාතයට ඇති ඉඩ අඩු විය හැකියි.',
      ),
      pick(
        'Root air~මුල් සඳහා වාතය',
        'Why can roots struggle in waterlogged soil even when plenty of water is present?~ජලය බහුලව තිබියදීත් ජලයෙන් පිරුණු පසක මුල්වලට ගැටලු ඇති වන්නේ ඇයි?',
        [
          'All the soil has dried~පස මුළුමනින් වියළී ඇත',
          'Less oxygen reaches the roots~මුල්වලට ලැබෙන ඔක්සිජන් අඩු වේ',
          'The plant needs no air~ශාකයට වාතය අවශ්‍ය නැත',
        ],
        1,
        'Water occupies pores that previously contained air. Oxygen moves more slowly through water and roots need oxygen for respiration.~වාතය තිබූ සිදුරු ජලයෙන් පිරේ. ජලය තුළින් ඔක්සිජන් ගමන් කරන්නේ සෙමින්. මුල්වල ශ්වසනයට ඔක්සිජන් අවශ්‍යයි.',
      ),
      pick(
        'Evaporation~වාෂ්පීකරණය',
        'Later, salty water rises towards the surface and evaporates. What stays behind?~පසුව ලවණ සහිත ජලය මතුපිටට නැඟී වාෂ්ප වේ. ඉතිරි වන්නේ කුමක්ද?',
        [
          'Only pure water~පිරිසිදු ජලය පමණයි',
          'No material at all~කිසිවක් නැත',
          'Salts near the surface~මතුපිට අසල ලවණ',
        ],
        2,
        'Water evaporates and leaves salts behind. The white marks show possible salt build-up over time, separate from the ten-minute comparison.~ජලය වාෂ්ප වූ විට ලවණ ඉතිරි වේ. සුදු ලකුණු පෙන්වන්නේ මිනිත්තු දහයේ සැසඳීමෙන් පසු දිගු කාලයකදී සිදුවිය හැකි ලවණ එක්රැස් වීමයි.',
      ),
    ),
  };
}
