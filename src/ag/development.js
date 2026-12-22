import { lessonTools } from '../bst/lesson-tools.js';

// Measured examples are the guide's practice data, not regional averages.
export const plots = [
  { litres: 300, kg: 15 },
  { litres: 400, kg: 18 },
];
export const productivity = ({ litres, kg }) => (1000 * kg) / litres;
export const land = { total: 120, before: 60, after: 90 };
export const use = (ha) => (100 * ha) / land.total;
export const increase = (after, before) => (100 * (after - before)) / before;
export const rice = { inputs: 30, paddy: 80, output: 120 }; // thousands of rupees
export const jobs = [
  [
    'waterHarvest',
    '1.1',
    'Make every litre count~සෑම ලීටරයකින්ම ඵල ලබමු',
    'Can we tell which plot earns more profit?~වැඩි ලාභයක් ලැබෙන බිම හඳුනාගත හැකිද?',
    'We still need prices and costs~මිල හා වියදම් ද අවශ්‍යයි',
    'A must earn more~A හි ලාභය වැඩියි',
    'B must earn more~B හි ලාභය වැඩියි',
    'Compare revenue from the saleable harvest with labour, equipment and other costs on each plot.~බිම් දෙකේම විකිණිය හැකි අස්වැන්නෙන් ලැබෙන ආදායම ශ්‍රමය, උපකරණ හා අනෙකුත් වියදම් සමඟ සසඳන්න.',
  ],
  [
    'tankVillage',
    '1.2',
    'From village tank to greenhouse~වැවේ සිට ආවරණ ගෘහය දක්වා',
    'A high-yielding variety fell short of its potential. What would you check first?~වැඩි අස්වැන්නක් දෙන ප්‍රභේදයකින් අපේක්ෂිත ඵලය නොලැබුණි. මුලින්ම විමසන්නේ කුමක්ද?',
    'Water, nutrients and growing conditions~ජලය, පෝෂක හා වගා තත්ත්ව',
    'The seed packet colour~බීජ පැකට්ටුවේ වර්ණය',
    'The selling price alone~විකුණුම් මිල පමණයි',
    'A variety can reach its potential only when its needs are met. Compare the conditions in the field with those it requires.~ප්‍රභේදයේ උපරිම ඵලය ලැබීමට අවශ්‍ය තත්ත්ව තිබිය යුතුයි. ඒවා ක්ෂේත්‍ර තත්ත්ව සමඟ සසඳන්න.',
  ],
  [
    'canalSurvey',
    '1.3',
    'Check the canal project~ඇළ අලුත්වැඩියාවේ ප්‍රතිඵල විමසමු',
    'How could you check whether the repair caused the change?~වෙනසට හේතුව ඇළ අලුත්වැඩියාවදැයි පරීක්ෂා කරන්නේ කෙසේද?',
    'Compare rainfall, releases and a similar village~වැසි, ජල නිකුත් කිරීම් හා සමාන ගමක දත්ත සසඳන්න',
    'Use only the second season~දෙවන කන්නය පමණක් බලන්න',
    'Ignore other changes~වෙනත් වෙනස්කම් නොසලකන්න',
    'Rainfall, prices or water releases may have changed too. A similar village without repairs helps separate these effects.~වැසි, මිල හෝ ජල නිකුත් කිරීම් ද වෙනස් විය හැකියි. ඇළ අලුත්වැඩියා නොකළ සමාන ගමක දත්ත වෙන් කර බලන්න.',
  ],
  [
    'riceChain',
    '1.4–1.5',
    'Follow paddy through the mill~වීවල සිට සහල් දක්වා',
    'Why can’t we add both selling prices to find value added?~එකතු කළ අගය සෙවීමට විකුණුම් මිල දෙක එකතු කළ නොහැක්කේ ඇයි?',
    'The paddy value is counted twice~වීවල අගය දෙවරක් ගණන් ගැනේ',
    'Milling creates no value~ඇඹරීමෙන් අගයක් එකතු නොවේ',
    'The farm bought no inputs~ගොවියා යෙදවුම් මිලට ගෙන නැත',
    'The mill bought the farmer’s paddy. Its price is already part of the final rice and by-product sales.~මෝල ගොවියාගේ වී මිලට ගත්තා. සහල් හා අතුරු ඵලවල මිලට වීවල වටිනාකම ද ඇතුළත්.',
  ],
  [
    'farmNetwork',
    '1.6–1.7',
    'Connect farmers to services~ගොවි සේවා හඳුනාගනිමු',
    'Before starting a fruit business, which figures help test whether it could cover costs?~පලතුරු ව්‍යාපාරයක වියදම් පියවිය හැකිදැයි බැලීමට අවශ්‍ය දත්ත මොනවාද?',
    'Saleable quantity, buyer price and costs~විකිණිය හැකි ප්‍රමාණය, ගැනුම් මිල හා වියදම්',
    'Only total harvest~මුළු අස්වැන්න පමණයි',
    'Only the number of trees~ගස් ගණන පමණයි',
    'Check demand and the buyer’s standards. Deduct losses before multiplying the saleable quantity by the price.~ඉල්ලුම හා ගැනුම්කරුගේ ප්‍රමිතිය බලන්න. නාස්තිය අඩු කර විකිණිය හැකි ප්‍රමාණය මිලෙන් ගුණ කරන්න.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => ({
  id,
  topic,
  name,
  check: { prompt, options: [a, b, c], reason },
  zone: 0,
  grade: 12,
  code: String(i + 1).padStart(2, '0'),
  page: 4 + i,
}));

export function developmentCourse(t) {
  const { lesson, mark, set, pick } = lessonTools((a, b = a) => t(a, b));
  function station(i, intro, steps) {
    return lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  }
  const [a, b] = plots.map(productivity);
  const before = use(land.before),
    after = use(land.after);
  return {
    waterHarvest: station(
      0,
      'Two equal plots grow the same crop. Follow the blue irrigation lines, then compare the harvest per litre when water is scarce.~සමාන බිම් දෙකක එකම බෝගය වගා කර ඇත. නිල් ජල නළ දෙස බලන්න. ජලය හිඟ විට ලීටරයකට ලැබෙන අස්වැන්න සසඳන්න.',
      [
        mark(
          'Harvest~අස්වැන්න',
          'A yields 15 kg and B yields 18 kg. Select the larger harvest.~A හි 15 kg යි. B හි 18 kg යි. වැඩි අස්වැන්න තෝරන්න.',
          ['A · 15 kg', 'B · 18 kg'],
          1,
          'B gives 3 kg more but uses 100 L more water. Compare the same volume of water next.~B හි 3 kg වැඩියි. නමුත් ජලය 100 L වැඩියෙන් යොදනවා. දැන් ජලය එකම ප්‍රමාණයකට ලැබෙන ඵලය සසඳමු.',
        ),
        set(
          'Plot A~A බිම',
          'A gives 15 kg from 300 L. Set the harvest per litre in grams.~A හි ජලය 300 L කින් 15 kg ලැබේ. ලීටරයකට ලැබෙන ග්‍රෑම් ගණන සකසන්න.',
          0,
          75,
          1,
          20,
          'g/L',
          a,
          'Convert 15 kg to 15,000 g. Divide by 300 L to get 50 g/L.~15 kg ග්‍රෑම් 15,000 බවට හරවන්න. 300 L න් බෙදූ විට 50 g/L යි.',
        ),
        set(
          'Plot B~B බිම',
          'B gives 18 kg from 400 L. Set its water productivity.~B හි ජලය 400 L කින් 18 kg ලැබේ. ජල ඵලදායිතාව සකසන්න.',
          0,
          75,
          1,
          30,
          'g/L',
          b,
          '18,000 g ÷ 400 L = 45 g/L. Each litre produces 5 g less than on A.~18,000 g ÷ 400 L = 45 g/L යි. ලීටරයකට A ට වඩා 5 g අඩුවෙන් ලැබේ.',
        ),
        mark(
          'Decision~තීරණය',
          'Which plot made better use of each litre?~ජලය ලීටරයකින් වැඩි ඵලයක් ලැබුණු බිම කුමක්ද?',
          ['A · 50 g/L', 'B · 45 g/L'],
          0,
          'A produced more per litre. B produced more in total. The best choice depends on which resource is limited.~ලීටරයකට වැඩි ඵලය A හිත් වැඩි මුළු අස්වැන්න B හිත් ලැබුණා. තේරීම සීමිත සම්පත අනුව වෙනස් වේ.',
        ),
      ],
    ),
    tankVillage: station(
      1,
      'Explore three ways of farming in Sri Lanka. Match a village paddy field, an export tea garden and a greenhouse to the resources each needs.~ශ්‍රී ලංකාවේ ගොවිතැන් ක්‍රම තුනක් සසඳමු. කුඹුරකට, අපනයන තේ වත්තකට හා ආවරණ ගෘහයකට අවශ්‍ය සම්පත් තෝරන්න.',
      [
        mark(
          'Storage~ජල ගබඩාව',
          'Which structure stores monsoon water for the dry season?~වියළි සමයට මෝසම් වැසි ජලය රැස් කරන්නේ කුමකද?',
          ['Mill~මෝල', 'Road~මාර්ගය', 'Tank~වැව'],
          2,
          'In dry-zone villages, tanks stored runoff. A sluice let farmers release water when crops needed it.~වියළි කලාපයේ වැව්වල ගලා එන ජලය රැස් කළා. අවශ්‍ය විට සොරොව්වෙන් කුඹුරට ජලය දුන්නා.',
        ),
        pick(
          'Paddy~වී',
          'Several farms share a tank with limited water. What should they agree on?~ජලය සීමිත වැවක් ගොවීන් කිහිප දෙනෙක් භාවිත කරති. ඔවුන් එකඟ විය යුත්තේ කුමකටද?',
          ['Tea grades~තේ ශ්‍රේණි', 'Irrigation turns~ජල වාර', 'Export packaging~අපනයන ඇසුරුම්'],
          1,
          'Agreed turns share a limited supply between fields. Watch the channel carry water to the rice plants.~එකඟ වූ වාර අනුව සීමිත ජලය බෙදා ගත හැකියි. ඇළෙන් වී පැළ වෙත ජලය යන හැටි බලන්න.',
        ),
        pick(
          'Tea~තේ',
          'An export tea buyer rejects late, mixed-grade deliveries. What should the estate improve?~ප්‍රමාද වූ මිශ්‍ර ශ්‍රේණිවල තේ ගැනුම්කරු ප්‍රතික්ෂේප කරයි. දියුණු කළ යුත්තේ කුමක්ද?',
          [
            'Tank capacity~වැවේ ධාරිතාව',
            'Paddy storage~වී ගබඩා',
            'Grading and transport~ශ්‍රේණි කිරීම හා ප්‍රවාහනය',
          ],
          2,
          'Export plantations expanded with transport links in the colonial period. Buyers still require a consistent grade and timely delivery.~යටත්විජිත සමයේ ප්‍රවාහනය සමඟ අපනයන වගා ව්‍යාප්ත වුණා. අදත් ගැනුම්කරුවන්ට එකම ප්‍රමිතිය හා කාලයට සැපයීම වැදගත්.',
        ),
        pick(
          'Greenhouse~ආවරණ ගෘහය',
          'What extra resources does a greenhouse need compared with an open plot?~විවෘත බිමකට වඩා ආවරණ ගෘහයකට අවශ්‍ය අමතර සම්පත් මොනවාද?',
          [
            'No management~කළමනාකරණයක් අවශ්‍ය නැත',
            'Capital and climate control~ප්‍රාග්ධනය හා පරිසර පාලනය',
            'Only a larger road~විශාල මාර්ගයක් පමණයි',
          ],
          1,
          'A cover lets growers manage the environment, but the structure costs money and heat must be controlled. Watch the roof vent open.~ආවරණයෙන් පරිසරය පාලනය කළ හැකියි. එය ඉදිකිරීමට මුදල් හා උෂ්ණත්වය පාලනයට වාතාශ්‍රය අවශ්‍යයි. වහලය විවෘත වන හැටි බලන්න.',
        ),
      ],
    ),
    canalSurvey: station(
      2,
      'An irrigation project repairs a village canal. Each of the twelve blocks represents 10 ha. Compare the two Yala seasons before judging the project.~ගමේ ඇළ අලුත්වැඩියා කළා. බිම් කොටස් දොළහෙන් එකක් 10 ha යි. ව්‍යාපෘතිය ඇගයීමට පෙර යල කන්න දෙකේ වගාව සසඳන්න.',
      [
        set(
          'Before~පෙර',
          'Before repair, 60 of 120 ha were cultivated. Set the share used.~පෙර 120 ha න් 60 ha වගා කළා. වගා ප්‍රතිශතය සකසන්න.',
          0,
          100,
          5,
          10,
          '%',
          before,
          '6 of 12 blocks were planted. 60 ÷ 120 × 100 = 50%.~කොටස් 12 න් 6 ක් වගා කළා. 60 ÷ 120 × 100 = 50% යි.',
        ),
        set(
          'After~පසු',
          'After repair, 90 of 120 ha were cultivated. Set the new share.~පසුව 120 ha න් 90 ha වගා කළා. නව ප්‍රතිශතය සකසන්න.',
          0,
          100,
          5,
          50,
          '%',
          after,
          '9 blocks now have crops. 90 ÷ 120 × 100 = 75%. The total area stayed the same.~දැන් කොටස් 9 ක වගා කර ඇත. 90 ÷ 120 × 100 = 75% යි. මුළු බිම වෙනස් වී නැත.',
        ),
        mark(
          'Gap~වෙනස',
          'Use rose from 50% to 75%. How many percentage points is the gap?~භාවිතය 50% සිට 75% දක්වා වැඩි විය. වෙනස ප්‍රතිශත ඒකක කීයද?',
          ['15', '25', '50'],
          1,
          'Subtract the two shares. 75 − 50 = 25 percentage points, the gold area on the map.~ප්‍රතිශත දෙක අඩු කරන්න. 75 − 50 = ප්‍රතිශත ඒකක 25 යි. සිතියමේ රන් පැහැ කොටස බලන්න.',
        ),
        set(
          'Growth~වර්ධනය',
          'What was the percentage increase relative to the original 60 ha?~මුල් 60 ha ට සාපේක්ෂව වගා බිමේ වැඩිවීමේ ප්‍රතිශතය කීයද?',
          0,
          100,
          5,
          25,
          '%',
          increase(land.after, land.before),
          'The extra 30 ha is half the original 60 ha. 30 ÷ 60 × 100 = 50% growth.~අමතර 30 ha යනු මුල් 60 ha න් අඩක්. 30 ÷ 60 × 100 = 50% ක වර්ධනයක්.',
        ),
      ],
    ),
    riceChain: station(
      3,
      'Follow one batch from the farmer to the mill. The display uses thousands of rupees. At each stop subtract the inputs bought from other producers.~ගොවියාගෙන් මෝලට යන වී තොගය බලන්න. අගයන් රුපියල් දහස්වලින් දක්වා ඇත. එක් එක් අදියරේදී මිලට ගත් අතරමැදි යෙදවුම් අඩු කරන්න.',
      [
        mark(
          'Inputs~යෙදවුම්',
          'The farm buys inputs for Rs 30,000 and sells paddy for Rs 80,000. Select the input cost in thousands.~යෙදවුම් රු. 30,000 යි. වී විකුණන්නේ රු. 80,000 කටයි. යෙදවුම් වියදම දහස්වලින් තෝරන්න.',
          ['30', '80', '120'],
          0,
          '30 represents the purchased inputs. 80 is the value of the paddy leaving the farm.~30 යනු මිලට ගත් යෙදවුම් අගයයි. 80 යනු ගොවිපොළෙන් විකුණන වීවල අගයයි.',
        ),
        set(
          'Farm~ගොවිපොළ',
          'How many thousand rupees did the farm add?~ගොවිපොළෙන් එකතු කළ අගය රුපියල් දහස් කීයද?',
          0,
          120,
          5,
          10,
          '× 1,000',
          rice.paddy - rice.inputs,
          '80 − 30 = 50 thousand rupees. This includes returns to labour and other resources, so it is not the same as profit.~80 − 30 = රුපියල් දහස් 50 යි. ශ්‍රමයට හා අනෙකුත් සම්පත්වලට ලැබෙන ප්‍රතිලාභ ද ඇතුළත් නිසා මෙය ලාභයට සමාන නැත.',
        ),
        set(
          'Mill~මෝල',
          'Rice and by-products sell for Rs 120,000. The mill bought the paddy for Rs 80,000 and has no other intermediate inputs. What did it add in thousands?~සහල් හා අතුරු ඵල රු. 120,000 යි. රු. 80,000 ක වී හැර වෙනත් අතරමැදි යෙදවුම් නැත. මෝල එකතු කළ අගය දහස්වලින් සකසන්න.',
          0,
          120,
          5,
          20,
          '× 1,000',
          rice.output - rice.paddy,
          '120 − 80 = 40 thousand rupees. Milling is the processing stage.~120 − 80 = රුපියල් දහස් 40 යි. වී ඇඹරීම සැකසුම් කර්මාන්තයට අයත්.',
        ),
        set(
          'Together~එකතුව',
          'Combine only the value added at the two stages, in thousands.~අදියර දෙකේ එකතු කළ අගයන් පමණක් දහස්වලින් එකතු කරන්න.',
          0,
          200,
          5,
          50,
          '× 1,000',
          rice.output - rice.inputs,
          '50 + 40 = 90 thousand rupees. Check from the ends of the chain. 120 − 30 gives the same answer.~50 + 40 = රුපියල් දහස් 90 යි. අවසාන අගයෙන් මුල් යෙදවුම් අඩු කළ විටත් 120 − 30 = 90 යි.',
        ),
      ],
    ),
    farmNetwork: station(
      4,
      'Help a village find the right service for each problem. Watch the delivery route light up as each connection is made.~ගමේ ගැටලුවලට ගැළපෙන සේවා සොයන්න. සම්බන්ධතාව නිවැරදි වන විට මාර්ගය ආලෝකමත් වන හැටි බලන්න.',
      [
        mark(
          'Seed~බීජ',
          'Who can advise on a variety suited to local soil and rainfall?~ප්‍රදේශයේ පසට හා වැසි රටාවට ගැළපෙන ප්‍රභේදයකට උපදෙස් දෙන්නේ කවුද?',
          ['Bank~බැංකුව', 'Adviser~උපදේශක', 'Mill~මෝල'],
          1,
          'An agricultural adviser matches crop requirements to the local soil, season and water supply.~කෘෂි උපදේශකයා ප්‍රදේශයේ පස, කන්නය හා ජල සැපයුම අනුව ගැළපෙන බෝගය තෝරා දෙයි.',
        ),
        pick(
          'Canal~ඇළ',
          'Who can coordinate farmers to clear a shared canal?~පොදු ඇළ පිරිසිදු කිරීමට ගොවීන් එක් කළ හැක්කේ කාටද?',
          ['Rice mill~වී මෝල', 'Milk buyer~කිරි ගැනුම්කරු', 'Farmer organisation~ගොවි සංවිධානය'],
          2,
          'A farmer organisation can agree on work dates and divide maintenance among water users.~ගොවි සංවිධානයට වැඩ දිනයක් තීරණය කර ජලය භාවිත කරන ගොවීන් අතර නඩත්තු වැඩ බෙදිය හැකියි.',
        ),
        pick(
          'Milk~කිරි',
          'Several small farms cannot fill a milk order alone. Who can pool deliveries?~තනිව ඇණවුම සැපයිය නොහැකි ගොවිපොළ කිහිපයක කිරි එක් කළ හැක්කේ කාටද?',
          [
            'Insurer~රක්ෂණ ආයතනය',
            'Dairy cooperative~කිරි සමූපකාරය',
            'Seed supplier~බීජ සැපයුම්කරු',
          ],
          1,
          'A cooperative collects small lots, checks quality and delivers a combined order to the buyer.~කිරි සමූපකාරය කුඩා තොග එකතු කර ගුණාත්මකභාවය පරීක්ෂා කර එක් ඇණවුමක් ලෙස සපයයි.',
        ),
        pick(
          'Risk~අවදානම',
          'Which service may compensate a farmer for a covered crop loss?~ආවරණය වන අස්වනු හානියකට වන්දි දිය හැකි සේවාව කුමක්ද?',
          ['Transport~ප්‍රවාහනය', 'Grading~ශ්‍රේණි කිරීම', 'Crop insurance~වගා රක්ෂණය'],
          2,
          'Insurance can reduce the financial impact of covered losses. It cannot prevent the crop damage itself.~රක්ෂණයෙන් ආවරණය වන හානියක මූල්‍ය බලපෑම අඩු කළ හැකියි. එයින් වගා හානිය වැළකෙන්නේ නැත.',
        ),
      ],
    ),
  };
}
