import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Agricultural Science Theory & Practice, Grade 12, pp. 24–27.
export const pass = { widthM: 1.5, kmh: 4, actualHa: 0.45 };
export const plot = { length: 10, width: 6, paths: 10, rowCm: 50, plantCm: 25, extra: 5 };
export const trial = { planted: 40, tray: 38, bed: 34 };
export const percentage = (part, total) => (100 * part) / total;
export const areaPerHour = ({ widthM, kmh }) => widthM * kmh * 1000;
export const netArea = ({ length, width, paths }) => length * width - paths;
export const spacePerPlant = ({ rowCm, plantCm }) => (rowCm * plantCm) / 10000;
export const population = (field) => Math.floor(netArea(field) / spacePerPlant(field));
export const withSpares = (field) => Math.ceil((population(field) * (100 + field.extra)) / 100);
export const jobs = [
  [
    'seedbed',
    '5.1–5.2',
    'Prepare a seedbed~බීජ යහනක් සකස් කරමු',
    'Why might a puddled rice bed be a poor choice for an upland vegetable?~වී සඳහා මඩ කළ බිමක් උඩරට එළවළුවකට නුසුදුසු වීමට හේතුව කුමක්ද?',
    'Drainage and air around roots may be limited~මුල් වටා ජලවහනය හා වාතනය සීමා විය හැකියි',
    'It always drains too fast~සෑම විටම ජලය වේගයෙන් බැස යයි',
    'It contains only large clods~විශාල පස් කැට පමණක් ඇත',
    'Puddling slows water movement through soil. A vegetable that needs well-drained soil may struggle when water fills the air spaces.~මඩ කිරීමෙන් පස තුළින් ජලය ගමන් කිරීම අඩු වේ. වායු අවකාශ ජලයෙන් පිරුණු විට හොඳ ජලවහනයක් අවශ්‍ය එළවළුවල වර්ධනයට බාධා වේ.',
  ],
  [
    'fieldPass',
    '5.3',
    'Measure field capacity~ක්ෂේත්‍ර ධාරිතාව මනිමු',
    'What could explain the difference between 0.60 and 0.45 hectares covered in one hour?~පැයකදී ආවරණය කළ හෙක්ටයාර 0.60 හා 0.45 අතර වෙනසට හේතු විය හැක්කේ කුමක්ද?',
    'Turning time and overlapping passes~හැරවීමට ගත වන කාලය හා වාර අතර එකම බිම නැවත ආවරණය වීම',
    'The colour of the tractor~ට්‍රැක්ටරයේ වර්ණය',
    'The number of seedlings in a tray~තැටියක පැළ ගණන',
    'At a turn, time passes without covering new soil. Overlapping a previous strip also reduces the new area covered.~හැරවීමට ගත වන කාලයේ අලුත් බිමක් ආවරණය නොවේ. පෙර වාරයේ බිම නැවත ආවරණය වූ විටත් නව බිම් ප්‍රමාණය අඩු වේ.',
  ],
  [
    'plantGrid',
    '5.4',
    'Plan planting distances~වගා පරතරයෙන් පැළ ගණන සොයමු',
    'Why might the final number of places marked out be less than 400?~සැබෑ බිමේ සලකුණු කළ ස්ථාන ගණන 400 ට අඩු විය හැක්කේ ඇයි?',
    'The edges may need extra space~දාරවල අමතර ඉඩ තැබීමට සිදු විය හැකියි',
    'Spare seedlings use up the paths~අමතර පැළ නිසා පාරවල් පිරේ',
    'Every position must hold two plants~සෑම ස්ථානයකම පැළ දෙකක් තිබිය යුතුය',
    'The estimate divides net area by the area per plant. Boundary clearances and incomplete rows can reduce the actual count.~ඇස්තමේන්තුවට ශුද්ධ වර්ගඵලය එක් පැළයකට අවශ්‍ය ඉඩෙන් බෙදයි. දාරවල ඉඩ හා අසම්පූර්ණ පේළි නිසා සැබෑ ගණන අඩු විය හැකියි.',
  ],
  [
    'trayTrial',
    '5.5',
    'Compare transplant survival~පැළ පිහිටීම සසඳමු',
    'How could you make the tray and nursery bed comparison fair?~තැටි හා තවාන් පාත්ති පැළ සාධාරණව සසඳන්නේ කෙසේද?',
    'Match variety, age, planting time, field and water~ප්‍රභේදය, වයස, සිටුවන වේලාව, බිම හා ජල සැපයුම සමානව තබන්න',
    'Water only the tray group~තැටි පැළවලට පමණක් ජලය දෙන්න',
    'Use a different crop in each group~කාණ්ඩ දෙකට වෙනස් බෝග ගන්න',
    'Change the nursery method while keeping other conditions alike. Count both groups after the same interval and repeat to see whether the pattern holds.~තවාන් ක්‍රමය වෙනස් කර අනෙක් තත්ත්ව සමානව තබන්න. සමාන කාලයකට පසු කාණ්ඩ දෙකම ගණන් කර ප්‍රතිඵලය නැවත පරීක්ෂා කරන්න.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[4],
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

export function establishmentCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  // The trays are named only by letter so that students read the soil itself.
  const textures = ['Tray A~තැටිය A', 'Tray B~තැටිය B', 'Tray C~තැටිය C'];
  const tools = ['Plough~නගුල', 'Harrow~හැරෝව', 'Rotavator~රොටවේටරය'];
  const trayRate = percentage(trial.tray, trial.planted),
    bedRate = percentage(trial.bed, trial.planted);
  return {
    seedbed: station(
      0,
      'Compare three trays of the same soil. Watch where a small seed comes to rest and how water moves between the particles.~එකම පස සහිත තැටි තුන සසඳන්න. කුඩා බීජයක් රැඳෙන තැන හා අංශු අතරින් ජලය ගමන් කරන හැටි බලන්න.',
      mark(
        'Seed depth~බීජ ගැඹුර',
        'In which tray could a small seed fall too deep between large lumps of soil?~විශාල පස් කැට අතරින් කුඩා බීජයක් අධික ගැඹුරකට වැටිය හැක්කේ කුමන තැටියේද?',
        textures,
        0,
        'The gaps in A let small seeds fall to uneven depths. Primary tillage loosens the soil, but large clods can remain.~A හි විශාල හිඩැස් නිසා කුඩා බීජ විවිධ ගැඹුරුවලට වැටෙයි. ප්‍රාථමික බිම් සැකසීමෙන් පස ලිහිල් වුවත් විශාල කැට ඉතිරි විය හැකියි.',
      ),
      mark(
        'Seed contact~බීජ ස්පර්ශය',
        'Choose a bed that gives a small seed good contact with moist soil while leaving air spaces.~කුඩා බීජයකට තෙත් පස සමඟ හොඳ ස්පර්ශයක් හා වායු අවකාශ ලබා දෙන යහන තෝරන්න.',
        textures,
        1,
        'The smaller crumbs in B touch the seed and leave pores for air and water. Secondary tillage breaks clods and levels the surface.~B හි කුඩා කැට බීජයට ස්පර්ශ වන අතර වාතයට හා ජලයට සිදුරු ඉතිරි වේ. ද්විතීයික බිම් සැකසීමෙන් කැට කුඩා කර මතුපිට සම කරයි.',
      ),
      mark(
        'Drainage~ජලවහනය',
        'Equal amounts of water reach each tray. Where is water most likely to collect on top because the soil was packed tightly?~එකම ජල ප්‍රමාණයක් එක් කළ විට පස තද වීම නිසා මතුපිට ජලය රැඳීමට වඩාත් ඉඩ ඇත්තේ කොතැනද?',
        textures,
        2,
        'Pressing C closes many large pores. Water enters more slowly and less space remains for air around the roots.~C හි පස තද කිරීමෙන් විශාල සිදුරු රැසක් වැසේ. ජලය සෙමින් ඇතුළු වන අතර මුල් වටා වාතයට ඇති ඉඩ අඩු වේ.',
      ),
      pick(
        'Surface cover~මතුපිට ආවරණය',
        'Which approach keeps more crop residue on the surface of a suitable field?~සුදුසු බිමක මතුපිට වැඩිපුර බෝග අවශේෂ රඳවන්නේ කුමන ක්‍රමයද?',
        [
          'Turn all residue under~සියලු අවශේෂ පසට යට කරන්න',
          'Disturb only the planting strips~සිටුවන තීරු පමණක් සකසන්න',
          'Remove every stem~සියලු කඳන් ඉවත් කරන්න',
        ],
        1,
        'Preparing narrow strips leaves cover between them. This form of reduced tillage can protect soil from raindrop impact.~සිටුවන තීරු පමණක් සකස් කළ විට තීරු අතර ආවරණය ඉතිරි වේ. මෙවැනි අවම බිම් සැකසීමෙන් වැසි බිඳු පහරින් පස රැකිය හැකියි.',
      ),
    ),
    fieldPass: station(
      1,
      'Match each implement to its job. Then follow a simulated tractor with a working width of 1.5 m and a speed of 4 km/h.~උපකරණය කාර්යයට ගළපන්න. ඉන්පසු වැඩ පළල 1.5 m හා වේගය 4 km/h වන ආදර්ශ ට්‍රැක්ටරය බලන්න.',
      mark(
        'Primary tillage~ප්‍රාථමික සැකසීම',
        'Which implement cuts deeper and turns a slice of soil in this model?~මෙම ආකෘතියේ පස ගැඹුරින් කපා පෙරළන්නේ කුමන උපකරණයද?',
        tools,
        0,
        'The curved blade of the plough cuts and turns the soil. This is primary tillage.~නගුලේ වක් වූ තලය පස කපා පෙරළයි. මෙය ප්‍රාථමික බිම් සැකසීමකි.',
      ),
      mark(
        'Secondary tillage~ද්විතීයික සැකසීම',
        'Which implement uses a row of drawn teeth to break clods after ploughing?~සී සෑමෙන් පසු ඇදගෙන යන දැති පේළියකින් පස් කැට බිඳින්නේ කුමන උපකරණයද?',
        tools,
        1,
        'The tine harrow breaks clods near the surface. A rotavator uses powered rotating blades instead.~දැති හැරෝව මතුපිට පස් කැට බිඳියි. රොටවේටරය බලයෙන් කැරකෙන තල භාවිත කරයි.',
      ),
      set(
        'Area in one hour~පැයක වර්ගඵලය',
        'At 4 km/h the tractor travels 4,000 m in one hour. Find the area covered by a 1.5 m strip with no turns or overlap.~4 km/h වේගයෙන් පැයකදී 4,000 m යයි. හැරවීම් හෝ එකම බිම නැවත ආවරණය වීම හෝ නැති විට 1.5 m පළල තීරුවේ වර්ගඵලය සොයන්න.',
        0,
        10000,
        100,
        0,
        'm²',
        areaPerHour(pass),
        'Width × distance gives 1.5 × 4,000 = 6,000 m². Since 10,000 m² is one hectare, theoretical capacity is 0.60 ha/h.~පළල × දුර අනුව 1.5 × 4,000 = 6,000 m² යි. 10,000 m² හෙක්ටයාරයක් බැවින් න්‍යායික ධාරිතාව 0.60 ha/h යි.',
      ),
      set(
        'Efficiency~කාර්යක්ෂමතාව',
        'Actual coverage is 0.45 ha/h. What percentage of the theoretical 0.60 ha/h is this?~සැබෑ ධාරිතාව 0.45 ha/h යි. එය න්‍යායික ධාරිතාව වන 0.60 ha/h න් සියයට කීයද?',
        0,
        100,
        1,
        0,
        '%',
        percentage(pass.actualHa, areaPerHour(pass) / 10000),
        'Divide actual by theoretical capacity. 0.45 ÷ 0.60 × 100 = 75%. Three quarters of the ideal area was covered.~සැබෑ ධාරිතාව න්‍යායික ධාරිතාවෙන් බෙදන්න. 0.45 ÷ 0.60 × 100 = 75% යි. න්‍යායික වර්ගඵලයෙන් හතරෙන් තුනක් ආවරණය වී ඇත.',
      ),
    ),
    plantGrid: station(
      2,
      'Lay out a 10 m × 6 m plot on squared paper. Leave 10 m² for paths. Plan one plant per position, with 50 cm between rows and 25 cm along each row.~කොටු කඩදාසියක 10 m × 6 m බිමක් අඳින්න. පාරවල් සඳහා 10 m² තබන්න. පේළි අතර 50 cm හා පේළියේ පැළ අතර 25 cm බැගින් එක් ස්ථානයකට එක් පැළයක් සැලසුම් කරන්න.',
      set(
        'Net area~ශුද්ධ වර්ගඵලය',
        'How much of the 10 m × 6 m plot remains for planting after leaving 10 m² for paths?~10 m × 6 m බිමෙන් පාරවල් සඳහා 10 m² ඉවත් කළ පසු ඉතිරි වගා වර්ගඵලය කීයද?',
        0,
        60,
        1,
        0,
        'm²',
        netArea(plot),
        'The full area is 10 × 6 = 60 m². Subtract the 10 m² path to leave 50 m² for planting.~මුළු වර්ගඵලය 10 × 6 = 60 m² යි. පාරට 10 m² අඩු කළ විට වගාවට 50 m² ඉතිරි වේ.',
      ),
      pick(
        'Area per plant~පැළයකට ඉඩ',
        'Convert both distances to metres. How much area does one plant occupy at 50 cm × 25 cm?~දුර දෙකම මීටරවලට හරවන්න. 50 cm × 25 cm පරතරයේ එක් පැළයකට අවශ්‍ය වර්ගඵලය කීයද?',
        ['0.75 m²', '1.25 m²', spacePerPlant(plot) + ' m²'],
        2,
        '50 cm is 0.50 m and 25 cm is 0.25 m. Multiply the two lengths to get 0.125 m² per plant.~50 cm යනු 0.50 m හා 25 cm යනු 0.25 m යි. දිග දෙක ගුණ කළ විට එක් පැළයකට 0.125 m² ලැබේ.',
      ),
      set(
        'Plant count~පැළ ගණන',
        'Each position takes 0.125 m². Estimate the number of plants in 50 m².~එක් ස්ථානයකට 0.125 m² අවශ්‍යයි. 50 m² සඳහා පැළ ගණන තක්සේරු කරන්න.',
        0,
        600,
        10,
        0,
        t('plants', 'පැළ'),
        population(plot),
        'Divide net area by area per plant. 50 ÷ 0.125 = 400 plants. The diagram groups the plants in tens.~ශුද්ධ වර්ගඵලය එක් පැළයකට අවශ්‍ය වර්ගඵලයෙන් බෙදන්න. 50 ÷ 0.125 = 400 යි. රූපයේ එක් ලකුණකින් පැළ දහයක් දැක්වේ.',
      ),
      set(
        'Reserve~අමතර පැළ',
        'How many seedlings should you prepare in total if you need 400 positions plus 5% spares?~ස්ථාන 400 සඳහා 5% ක අමතර පැළ ද සමඟ සකස් කළ යුතු මුළු පැළ ගණන කීයද?',
        400,
        500,
        1,
        400,
        t('seedlings', 'පැළ'),
        withSpares(plot),
        '5% of 400 is 20. Prepare 420 seedlings and keep the extra 20 for replacing missing plants. The spacing stays the same.~400 න් 5% ක් 20 යි. පැළ 420 ක් සකස් කර අමතර 20 හිස් ස්ථාන පිරවීමට තබන්න. පරතරය වෙනස් නොවේ.',
      ),
    ),
    trayTrial: station(
      3,
      'Compare two records one week after transplanting the same crop. Of 40 seedlings in each group, 38 from trays and 34 from a nursery bed became established.~එකම බෝගයේ පැළ සිටුවා සතියකට පසු වාර්තා දෙක සසඳන්න. කාණ්ඩයකට පැළ 40 බැගින් සිටුවූ විට තැටි පැළ 38 ක් හා පාත්ති පැළ 34 ක් පිහිටා ඇත.',
      mark(
        'Nursery beds~තවාන් පාත්ති',
        'Which bed lets excess water drain away more easily in wet weather?~වැසි කාලයේ අතිරික්ත ජලය පහසුවෙන් බැස යන්නේ කුමන පාත්තියෙන්ද?',
        ['Raised bed~උස් පාත්තිය', 'Sunken bed~ගිලුණු පාත්තිය'],
        0,
        'A raised bed sits above the surrounding soil so excess water can drain away. A sunken bed can help retain water in dry conditions.~උස් පාත්තිය අවට පසට ඉහළින් ඇති නිසා වැඩි ජලය බැස යයි. වියළි තත්ත්වවලදී ගිලුණු පාත්තියක ජලය රඳවා ගත හැකියි.',
      ),
      set(
        'Tray survival~තැටි පැළ පිහිටීම',
        'Of 40 seedlings from trays, 38 took root. What percentage became established?~සිටුවූ තැටි පැළ 40 න් 38 ක් පිහිටා ඇත. පැළ පිහිටීමේ ප්‍රතිශතය කීයද?',
        0,
        100,
        1,
        0,
        '%',
        trayRate,
        '38 ÷ 40 × 100 = 95%. The two empty positions show the seedlings that failed to establish.~38 ÷ 40 × 100 = 95% යි. හිස් ස්ථාන දෙකෙන් නොපිහිටූ පැළ පෙන්වයි.',
      ),
      set(
        'Bed survival~පාත්ති පැළ පිහිටීම',
        'Of 40 seedlings from a nursery bed, 34 took root. What percentage became established?~සිටුවූ පාත්ති පැළ 40 න් 34 ක් පිහිටා ඇත. පැළ පිහිටීමේ ප්‍රතිශතය කීයද?',
        0,
        100,
        1,
        0,
        '%',
        bedRate,
        'Use the original number planted as the denominator. 34 ÷ 40 × 100 = 85%. Six positions are empty.~හරයට මුලින් සිටුවූ පැළ ගණන ගන්න. 34 ÷ 40 × 100 = 85% යි. ස්ථාන හයක් හිස්ය.',
      ),
      set(
        'Difference~වෙනස',
        'The two rates are 95% and 85%. How many percentage points apart are they?~ප්‍රතිශත 95% හා 85% යි. වෙනස ප්‍රතිශත ඒකක කීයද?',
        0,
        30,
        1,
        0,
        t('points', 'ඒකක'),
        trayRate - bedRate,
        '95 − 85 = 10 percentage points. That is four more established seedlings out of 40 in this trial. Compare the extra cost of trays with the benefit of those four seedlings.~95 − 85 = ප්‍රතිශත ඒකක 10 යි. මෙම පරීක්ෂණයේදී 40 න් අමතර පැළ හතරක් පිහිටා ඇත. තැටිවල අමතර වියදම එම පැළ හතරේ වාසිය සමඟ සසඳන්න.',
      ),
    ),
  };
}
