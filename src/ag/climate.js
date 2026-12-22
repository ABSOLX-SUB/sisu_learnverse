import { lessonTools } from '../bst/lesson-tools.js';

// AG Theory & Practice pp. 9–12. The guide gives losses, not starting masses.
// The equal 50 g starting masses are illustrative readings for the virtual scales.
export const rainSeries = [
  [20, 20, 20, 20],
  [80, 0, 0, 0],
];
export const grossLitres = (mm, area) => mm * area;
export const drying = { start: 50, minutes: 20, loss: [9, 4] };
export const gauge = { area: 100, volume: 120 };
export const depthMM = (volume, area) => (10 * volume) / area;
export const catchVolume = (mm, area) => (mm * area) / 10;

export const jobs = [
  [
    'monsoonPlots',
    'Compare four weeks of rain~සති හතරක වැසි සසඳමු',
    'Why might B need water sooner even though both totals match?~වැසි එකතුව සමාන වුවත් B බිමට කලින් ජලය අවශ්‍ය විය හැක්කේ ඇයි?',
    'Runoff followed by three dry weeks~ජලය ගලා ගොස් පසුව සති තුනක් වැසි නැති වීම',
    'B got less rain in total~B ට ලැබුණු මුළු වැසි ප්‍රමාණය අඩුයි',
    'All rain stays at the roots~වැසි ජලය සියල්ල මුල් අසල රැඳේ',
    'Some of a heavy shower can run off or drain below the roots. The next three weeks bring B no new rain.~තද වැස්සකදී ජලය කොටසක් ගලා යාමට හෝ මුල්වලට පහළින් කාන්දු වීමට හැකියි. ඊළඟ සති තුනේ B ට වැසි නැහැ.',
  ],
  [
    'windCloths',
    'Test wind and evaporation~සුළඟ හා වාෂ්පීභවනය පරීක්ෂා කරමු',
    'Can a wet cloth tell us exactly how much water a leaf loses?~තෙත් රෙද්දකින් පත්‍රයක ජල හානිය නිවැරදිව මනින්න පුළුවන්ද?',
    'No. Leaves can adjust their stomata~බැහැ. පත්‍රවලට පූටිකා විවරය වෙනස් කළ හැකියි',
    'Yes, if both are shaded~දෙකම සෙවණේ නම් පුළුවන්',
    'Yes, if they weigh the same~ස්කන්ධ සමාන නම් පුළුවන්',
    'The cloth shows evaporation from a wet surface. A leaf can regulate transpiration by opening and closing stomata.~රෙද්දෙන් පෙනෙන්නේ තෙත් මතුපිටක වාෂ්පීභවනයයි. පත්‍රයට පූටිකා විවෘත හා වසා උත්ස්වේදනය පාලනය කළ හැකියි.',
  ],
  [
    'schoolGauge',
    'Run a weather station~කාලගුණ මධ්‍යස්ථානය පවත්වා ගනිමු',
    'Which routine gives comparable daily rainfall readings?~දිනපතා වැසි පාඨාංක සැසඳීමට සුදුසු ක්‍රමය කුමක්ද?',
    'Read at the same time and empty the gauge~එකම වේලාවට කියවා බඳුන හිස් කරන්න',
    'Read only when it overflows~උතුරන විට පමණක් කියවන්න',
    'Keep yesterday’s water in it~ඊයේ ජලය එහි තබන්න',
    'Equal intervals make days comparable. Emptying the collector prevents yesterday’s rain being counted again.~සමාන කාල පරතර නිසා දින සසඳන්න පුළුවන්. බඳුන හිස් කළ විට ඊයේ වැසි නැවත ගණන් ගැනෙන්නේ නැහැ.',
  ],
  [
    'cropTerrain',
    'Match the crop to the land~බිමට ගැළපෙන බෝගය තෝරමු',
    'What should you check on site before choosing a crop?~බෝගය තෝරා ගැනීමට පෙර බිමේදී තහවුරු කළ යුත්තේ කුමක්ද?',
    'Soil depth, water supply and temperature~පසේ ගැඹුර, ජල සැපයුම හා උෂ්ණත්වය',
    'Only the colour of the zone map~කලාප සිතියමේ වර්ණය පමණයි',
    'One day of rain only~එක් දිනක වැසි පමණයි',
    'A zone map narrows the choice. Local soil, temperature, drainage and available water can change the decision.~කලාප සිතියමෙන් මුල් තේරීම කළ හැකියි. ස්ථානීය පස, උෂ්ණත්වය, ජලවහනය හා ජල සැපයුම අනුව තීරණය වෙනස් විය හැකියි.',
  ],
].map(([id, name, prompt, a, b, c, reason], i) => ({
  id,
  name,
  check: { prompt, options: [a, b, c], reason },
  grade: 12,
  zone: 0,
  topic: '2.' + (i + 1),
  page: 9 + i,
  code: String(i + 6).padStart(2, '0'),
}));

export function climateCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  function station(i, intro, steps) {
    return lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  }
  const depth = depthMM(gauge.volume, gauge.area);
  return {
    monsoonPlots: station(
      0,
      'When should a farmer plant? Monsoon and inter-monsoon rains shape the growing season. Move through four weeks and compare the fields.~වගාව අරඹන්නේ කවදාද? මෝසම් හා අන්තර් මෝසම් වැසි වගා කන්නයට බලපායි. සති හතර තුළ බිම් දෙක සසඳමු.',
      [
        set(
          'Week~සතිය',
          'Move the slider to the first week when A gets rain but B gets none.~A ට වැසි ලැබී B ට වැසි නොලැබෙන පළමු සතිය තෝරන්න.',
          1,
          4,
          1,
          1,
          '',
          2,
          'In week 1 both fields get rain. From week 2 onward only A gets 20 mm each week. B has three dry weeks in a row.~මුල් සතියේ දෙකටම වැසි ලැබුණා. දෙවැනි සතියේ සිට සතියකට 20 mm බැගින් ලැබෙන්නේ A ට පමණයි. B ට එක දිගට සති තුනක් වැසි නැහැ.',
        ),
        mark(
          'Runoff~ගලා යාම',
          'On similar soils, which field is more at risk of runoff if its 80 mm falls in one intense storm?~සමාන පස් ඇති බිම් දෙකෙන් 80 mm එකවර තද වැස්සක් ලෙස ලැබී ජලය ගලා යාමේ වැඩි අවදානම ඇත්තේ කොතැනද?',
          ['A · 4 × 20 mm', 'B · 1 × 80 mm'],
          1,
          'B receives the whole amount at once. When rain falls faster than water can soak into the soil, some flows away.~B ට මුළු ප්‍රමාණයම එකවර ලැබෙනවා. පසට ජලය උරා ගන්නා වේගයට වඩා වැසි වේගය වැඩි නම් ජලය කොටසක් ගලා යනවා.',
        ),
        set(
          'Total~එකතුව',
          'Add the four weekly readings for A. Set the total depth.~A බිමේ සති හතරේ පාඨාංක එකතු කර මුළු වැසි ගැඹුර සකසන්න.',
          0,
          120,
          5,
          20,
          'mm',
          rainSeries[0].reduce((a, b) => a + b, 0),
          '20 + 20 + 20 + 20 = 80 mm. Both totals are equal. Weekly records reveal the dry spell that the total hides.~20 + 20 + 20 + 20 = 80 mm යි. දෙකේම එකතුව සමානයි. එකතුවෙන් නොපෙනෙන වියළි කාලය සතිපතා දත්තවලින් පෙනෙනවා.',
        ),
        set(
          'Volume~පරිමාව',
          'How many litres fall on 100 m² during one 20 mm week, before losses?~20 mm වැසි ලැබෙන සතියක 100 m² බිමකට හානි අඩු කිරීමට පෙර ලැබෙන ලීටර් ගණන කීයද?',
          0,
          4000,
          100,
          500,
          'L',
          grossLitres(20, 100),
          '1 mm on 1 m² is 1 L. Multiply 20 × 100 to get 2,000 L. Runoff and deep drainage can reduce the amount available to roots.~1 m² කට 1 mm යනු 1 L යි. 20 × 100 = 2,000 L යි. ගලා යාම හා ගැඹුරට කාන්දු වීම නිසා මුල්වලට ලැබෙන ප්‍රමාණය අඩු විය හැකියි.',
        ),
      ],
    ),
    windCloths: station(
      1,
      'Two identical wet cloths start at 50 g each in this model. Both are in shade. Only A has a fan. Compare their masses after 20 minutes.~මෙම ආදර්ශයේ එක සමාන තෙත් රෙදි දෙකේම ආරම්භක ස්කන්ධය 50 g බැගිනි. දෙකම සෙවණේ. A ට පමණක් පංකාවෙන් සුළඟ ලැබේ. මිනිත්තු 20 කට පසු ස්කන්ධ සසඳමු.',
      [
        mark(
          'Fair test~සාධාරණ පරීක්ෂාව',
          'Which factor should differ between the two cloths to test the effect of wind?~සුළඟේ බලපෑම පරීක්ෂා කිරීමට රෙදි දෙක අතර වෙනස් කළ යුතු සාධකය කුමක්ද?',
          ['Airflow~සුළඟ', 'Time~කාලය', 'Fabric~රෙදි වර්ගය'],
          0,
          'Keep the fabric, starting mass, shade and time the same. Change only airflow so the comparison tests wind.~රෙදි වර්ගය, ආරම්භක ස්කන්ධය, සෙවණ හා කාලය සමානව තබන්න. වෙනස් කරන්නේ වායු ධාරාව පමණයි.',
        ),
        set(
          'Timer~කාලය',
          'Advance the timer to the end of the 20-minute trial. Watch both scales.~මිනිත්තු 20 ක පරීක්ෂාව අවසන් වන තෙක් කාලය ඉදිරියට ගෙන යන්න. තරාදි දෙකම බලන්න.',
          0,
          20,
          1,
          0,
          'min',
          drying.minutes,
          'At 20 minutes A reads 41 g and B reads 46 g. The guide gives the losses after 20 minutes. The model uses a 50 g start and estimates the readings in between.~මිනිත්තු 20 දී A හි 41 g හා B හි 46 g යි. පොතේ දී ඇත්තේ මිනිත්තු 20 කදී අහිමි වූ ස්කන්ධයි. ආදර්ශය 50 g න් අරඹා අතරමැදි අගයන් ඇස්තමේන්තු කරයි.',
        ),
        set(
          'Loss A~A හි හානිය',
          'A started at 50 g. Subtract its final reading to find the mass of water lost.~A හි මුල් ස්කන්ධය 50 g යි. අවසන් පාඨාංකය අඩු කර නැති වූ ජල ස්කන්ධය සොයන්න.',
          0,
          15,
          1,
          3,
          'g',
          drying.loss[0],
          '50 − 41 = 9 g lost from A. The fan carries moist air away from the wet surface, allowing more evaporation.~50 − 41 = 9 g යි. පංකාවෙන් තෙත් මතුපිට අසල ජල වාෂ්ප සහිත වාතය ඉවත් වන නිසා වාෂ්පීභවනය වැඩි විය හැකියි.',
        ),
        set(
          'Difference~වෙනස',
          'How many more grams did A lose than B? Both started at 50 g.~දෙකම මුලදී 50 g යි. B ට වඩා A ට අහිමි වූ ජල ස්කන්ධය ග්‍රෑම් කීයද?',
          0,
          15,
          1,
          9,
          'g',
          drying.loss[0] - drying.loss[1],
          'B lost 50 − 46 = 4 g. A lost 9 g, so the difference is 9 − 4 = 5 g. This measures evaporation, not a plant’s total water loss.~B හි අඩුව 50 − 46 = 4 g යි. A හි අඩුව 9 g නිසා වෙනස 9 − 4 = 5 g යි. මෙයින් මනින්නේ වාෂ්පීභවනයයි. ශාකයක මුළු ජල හානිය මෙයින් මැනෙන්නේ නැහැ.',
        ),
      ],
    ),

    schoolGauge: station(
      2,
      'Build a fair record of daily rain. The two collectors have the same measuring tube. Change the funnel opening and compare the volumes.~දෛනික වැසි වාර්තාවක් හදමු. මිනුම් නළ දෙක සමානයි. පුනීලයේ විවරය වෙනස් කර ජල පරිමා සසඳන්න.',
      [
        mark(
          'Location~ස්ථානය',
          'Where should the gauge stand with its rim level?~විවරයේ දාරය තිරස්ව තබා වැසි මානය සවි කළ යුත්තේ කොතැනද?',
          ['Under a tree~ගසක් යට', 'Open ground~විවෘත බිමක', 'Roof edge~වහල අද්දර'],
          1,
          'Use level open ground. Branches can intercept rain and a roof can channel extra water into the gauge.~සමතලා විවෘත බිමක් තෝරන්න. අතුවලින් වැසි ආවරණය විය හැකියි. වහලකින් අමතර ජලය වැසි මානයට ගලා එන්න පුළුවන්.',
        ),
        set(
          'Depth~ගැඹුර',
          'A collected 120 cm³ through a 100 cm² opening. Divide volume by area, then convert cm to mm.~100 cm² විවරයෙන් A ට 120 cm³ ලැබුණා. පරිමාව වර්ගඵලයෙන් බෙදා cm අගය mm වලට හරවන්න.',
          0,
          25,
          1,
          0,
          'mm',
          depth,
          '120 cm³ ÷ 100 cm² = 1.2 cm. Each centimetre is 10 mm, so the rain depth is 12 mm.~120 cm³ ÷ 100 cm² = 1.2 cm යි. සෙන්ටිමීටරයකට මිලිමීටර 10 ක් නිසා වැසි ගැඹුර 12 mm යි.',
        ),
        set(
          'Opening B~B විවරය',
          'The rain stays the same. Widen B until it collects twice as much water as A.~වැසි ගැඹුර සමානයි. A මෙන් දෙගුණයක ජල පරිමාවක් ලැබෙන තෙක් B විවරය විශාල කරන්න.',
          50,
          200,
          10,
          100,
          'cm²',
          2 * gauge.area,
          'A 200 cm² opening catches 240 cm³. Twice the area catches twice the water in the same rain.~200 cm² විවරයට 240 cm³ ලැබෙනවා. එකම වැස්සේදී වර්ගඵලය දෙගුණ කළ විට ජල පරිමාවත් දෙගුණ වෙනවා.',
        ),
        mark(
          'Compare~සසඳමු',
          'What rain depth should you report for B with 240 cm³ in a 200 cm² opening?~200 cm² විවරයට 240 cm³ ලැබුණු B හි වාර්තා කළ යුතු වැසි ගැඹුර කීයද?',
          ['6 mm', '12 mm', '24 mm'],
          1,
          '240 ÷ 200 = 1.2 cm or 12 mm. Rainfall is a depth. Dividing by the opening area makes the gauges comparable.~240 ÷ 200 = 1.2 cm හෙවත් 12 mm යි. වර්ෂාපතනය ගැඹුරකි. විවරයේ වර්ගඵලයෙන් බෙදූ විට මාන දෙකේ අගයන් සසඳන්න පුළුවන්.',
        ),
      ],
    ),
    cropTerrain: station(
      3,
      'These neighbouring plots get similar rain. A retains water and B drains quickly. Choose where to grow lowland rice and black pepper.~අසල්වැසි බිම් දෙකට සමාන වැසි ලැබේ. A ජලය රඳවයි. B වෙතින් ජලය ඉක්මනින් බැස යයි. වී හා ගම්මිරිස් සඳහා බිම් තෝරන්න.',
      [
        mark(
          'Rice~වී',
          'Which site can hold shallow water for lowland rice with suitable water control?~ජලය පාලනය කළ හැකි නම් වී සඳහා නොගැඹුරු ජල තට්ටුවක් රඳවා ගත හැක්කේ කුමන බිමේද?',
          ['A · Flat~A · තැනිතලාව', 'B · Slope~B · බෑවුම'],
          0,
          'The flat, slowly draining plot A holds shallow water more easily than the slope. This favours lowland rice.~ජලය සෙමින් බසින සමතලා A බිමේ බෑවුමට වඩා පහසුවෙන් ජලය රඳවා ගත හැකියි. එය පහත් බිම් වී වගාවට වාසියකි.',
        ),
        pick(
          'Water level~ජල මට්ටම',
          'How can you manage the rice field after a heavy shower?~තද වැස්සකට පසු කුඹුරේ ජලය පාලනය කරන්නේ කෙසේද?',
          [
            'Seal every outlet~සියලු පිටවාන් වසන්න',
            'Let excess water out through a gate~දොරටුවකින් අතිරික්ත ජලය පිට කරන්න',
            'Remove all bunds~සියලු නියර ඉවත් කරන්න',
          ],
          1,
          'Bunds hold water. An adjustable outlet lets excess water drain so that the farmer can control depth.~නියරවලින් ජලය රැඳේ. වෙනස් කළ හැකි පිටවානකින් අමතර ජලය ඉවත් කර ගැඹුර පාලනය කළ හැකියි.',
        ),
        mark(
          'Pepper~ගම්මිරිස්',
          'Which site gives pepper roots better drainage after rain?~වැස්සෙන් පසු ගම්මිරිස් මුල් අවට ජලය හොඳින් බැස යන්නේ කුමන බිමේද?',
          ['A · Lowland~A · පහත් බිම', 'B · Slope~B · බෑවුම'],
          1,
          'B drains freely. When water fills soil pores for too long, less air is available to the roots of pepper vines.~B හි ජලය හොඳින් බැස යයි. පසෙහි සිදුරු දිගු කාලයක් ජලයෙන් පිරුණු විට ගම්මිරිස් මුල්වලට වාතය අඩුවෙන් ලැබේ.',
        ),
        pick(
          'Contours~සමෝච්ච රේඛා',
          'How would you lay out pepper vines on the slope to limit erosion?~පාංශු ඛාදනය අඩු කිරීමට බෑවුමේ ගම්මිරිස් සිටුවන්නේ කෙසේද?',
          [
            'Leave the ground bare~බිම නිරාවරණව තබන්න',
            'Run rows straight downhill~බෑවුම පහළට පේළි යොදන්න',
            'Use supports along contours and ground cover~සමෝච්ච රේඛා දිගේ ආධාරක හා බිම් ආවරණ යොදන්න',
          ],
          2,
          'Supports help pepper climb. Rows across the slope and cover on the soil slow surface flow and reduce soil loss.~ආධාරක දිගේ ගම්මිරිස් වැල් නගී. බෑවුම හරහා පේළි හා බිම් ආවරණ යෙදීමෙන් ජලය ගලන වේගය හා පස සේදී යාම අඩුවේ.',
        ),
      ],
    ),
  };
}
