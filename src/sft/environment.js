import { lessonTools } from '../bst/lesson-tools.js';

// The two water samples, rainfall totals and waste masses come from guide pp. 78, 81 and 82.
export const water = [
  { pH: 7.1, bod: 2, cod: 8 },
  { pH: 6.8, bod: 18, cod: 60 },
];
export const rainfall = 1800;
export const waste = { before: 2.4, after: 1.5 };
export const saved = Number((waste.before - waste.after).toFixed(1));
export const reduction = (100 * saved) / waste.before;

export const jobs = [
  [
    'forestCycles',
    'Follow a forest cycle~වනාන්තරයේ චක්‍ර හඳුනාගනිමු',
    'Trees are removed from the slope. Which two changes are likely?~බෑවුමේ ගස් ඉවත් කළ විට සිදුවිය හැකි වෙනස්කම් දෙක තෝරන්න.',
    [
      'Less transpiration and less CO₂ uptake~උත්ස්වේදනය හා CO₂ අවශෝෂණය අඩු වේ',
      'More transpiration and less runoff~උත්ස්වේදනය වැඩි වී ගලා යාම අඩු වේ',
      'More CO₂ uptake and less runoff~CO₂ අවශෝෂණය වැඩි වී ගලා යාම අඩු වේ',
    ],
    'Fewer leaves release less water vapour and absorb less carbon dioxide during photosynthesis.~පත්‍ර අඩු වන විට පිටවන ජල වාෂ්ප ප්‍රමාණයත් ප්‍රභාසංශ්ලේෂණයේදී උරාගන්නා කාබන් ඩයොක්සයිඩ් ප්‍රමාණයත් අඩු වේ.',
  ],
  [
    'riverSamples',
    'Compare two water samples~ජල සාම්පල දෙකක් සසඳමු',
    'After simple filtration the water looks clear. What might remain?~සරල පෙරීමෙන් පසු ජලය පැහැදිලිව පෙනේ. තවමත් තිබිය හැක්කේ කුමක්ද?',
    [
      'Dissolved ions~ද්‍රාවිත අයන',
      'Only large stones~විශාල ගල් පමණි',
      'No dissolved substances~ද්‍රාවිත ද්‍රව්‍ය කිසිවක් නැත',
    ],
    'A particle filter can let dissolved ions through. Clear water can still conduct electricity.~අංශු පෙරනයකින් ද්‍රාවිත අයන ගමන් කළ හැකියි. පැහැදිලි ජලයේත් විද්‍යුත් සන්නායකතාව තිබිය හැකියි.',
  ],
  [
    'skyWatch',
    'Track air pollution~වායු දූෂණය විමසමු',
    'What happens if the stratospheric ozone layer thins?~අපරිවර්තී ගෝලයේ ඕසෝන් ස්තරය තුනී වුවහොත් කුමක් සිදු වේද?',
    [
      'More UV-B can reach the surface~වැඩි UV-B ප්‍රමාණයක් පොළොවට ළඟා විය හැකියි',
      'All sunlight is blocked~සියලු හිරු එළිය අවහිර වේ',
      'All ground-level ozone disappears~පොළොව අසල ඕසෝන් සියල්ල නැති වේ',
    ],
    'Ozone high in the atmosphere absorbs much of the incoming UV-B. Ozone near the ground is an air pollutant.~ඉහළ වායුගෝලයේ ඕසෝන් මගින් UV-B විශාල කොටසක් උරාගනියි. පොළොව අසල ඕසෝන් වායු දූෂකයකි.',
  ],
  [
    'soilTerrace',
    'Protect the hillside~බෑවුමේ පස රැකගනිමු',
    'A plot has a falling pH and no measured increase in salts. Which change is supported?~බිමක pH අඩු වෙයි. ලවණ වැඩි වීමක් මැන නැත. දත්ත පෙන්වන වෙනස කුමක්ද?',
    [
      'Acidity increased~ආම්ලිකතාව වැඩි විය',
      'Salinity definitely increased~ලවණතාව අනිවාර්යයෙන් වැඩි විය',
      'Topsoil washed away~මතුපිට පස සේදී ගියේය',
    ],
    'A lower pH indicates greater acidity. Salinity and soil loss need separate observations.~අඩු pH අගය වැඩි ආම්ලිකතාව දක්වයි. ලවණතාව හා පස අහිමි වීම වෙන වෙනම විමසිය යුතුයි.',
  ],
  [
    'rainGauge',
    'Read the rainfall record~වර්ෂාපතන වාර්තාව කියවමු',
    'Can one unusually hot day establish a change in climate?~අසාමාන්‍ය ලෙස උණුසුම් එක් දිනයකින් දේශගුණික වෙනසක් තහවුරු කළ හැකිද?',
    [
      'No, compare long records~බැහැ, දිගුකාලීන වාර්තා සසඳන්න',
      'Yes, one day is enough~ඔව්, එක් දිනක් ප්‍රමාණවත්',
      'Yes, if it was dry~ඔව්, වැසි නොලැබුණේ නම්',
    ],
    'A hot day describes weather. Climate describes long-term patterns and variation.~උණුසුම් දවසක් කාලගුණය විස්තර කරයි. දේශගුණය දිගුකාලීන රටා හා විචලනය විස්තර කරයි.',
  ],
  [
    'wasteAudit',
    'Audit the school workshop~පාසල් වැඩමුළුවේ අපද්‍රව්‍ය මනිමු',
    'The workshop makes fewer items next week. How can you compare material efficiency fairly?~ලබන සතියේ නිෂ්පාදන ගණන අඩු වේ. ද්‍රව්‍ය කාර්යක්ෂමතාව සාධාරණව සසඳන්නේ කෙසේද?',
    [
      'Compare waste per item~ඒකකයකට අපද්‍රව්‍ය සසඳන්න',
      'Compare only total waste~මුළු අපද්‍රව්‍ය පමණක් සසඳන්න',
      'Compare bin colours~බඳුන්වල පාට සසඳන්න',
    ],
    'Divide waste mass by the number of comparable items. Lower output alone can lower total waste.~අපද්‍රව්‍ය ස්කන්ධය සමාන නිෂ්පාදන ගණනින් බෙදන්න. නිෂ්පාදන ගණන අඩු වූ විටත් මුළු අපද්‍රව්‍ය අඩු විය හැකියි.',
  ],
].map(([id, name, prompt, options, reason], i) => ({
  id,
  name,
  check: { prompt, options, reason },
  grade: 13,
  zone: 0,
  code: String(74 + i),
  page: 77 + i,
  topic: '25.' + (i + 1),
}));

export function environmentCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((en, si = en) => t(en, si));
  function station(i, intro, steps) {
    return lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  }
  return {
    forestCycles: station(
      0,
      'Follow water, carbon and nitrogen through one forest. Watch the arrows change as each substance moves.~එකම වනාන්තරයක ජලය, කාබන් හා නයිට්‍රජන් ගමන් කරන විට ඊතල වෙනස් වන හැටි බලන්න.',
      [
        mark(
          'Water~ජලය',
          'Select the process that releases water vapour from leaves.~පත්‍රවලින් ජල වාෂ්ප පිට කරන ක්‍රියාව තෝරන්න.',
          ['Runoff~ගලා යාම', 'Transpiration~උත්ස්වේදනය', 'Rain~වර්ෂාව'],
          1,
          'Roots take in water. Water vapour escapes through leaf pores and returns to the atmosphere.~මුල් ජලය උරාගනියි. පත්‍රයේ පූටිකා හරහා ජල වාෂ්ප වායුගෝලයට පිට වේ.',
        ),
        mark(
          'Carbon~කාබන්',
          'Select the gas a growing leaf takes in during photosynthesis.~ප්‍රභාසංශ්ලේෂණයේදී පත්‍රය උරාගන්නා වායුව තෝරන්න.',
          ['O₂', 'N₂', 'CO₂'],
          2,
          'Photosynthesis incorporates carbon from CO₂ into sugars and releases oxygen. Respiration returns CO₂ to the air.~ප්‍රභාසංශ්ලේෂණයෙන් CO₂ හි කාබන් සීනිවලට එක් කර ඔක්සිජන් නිදහස් කරයි. ශ්වසනයෙන් CO₂ නැවත වාතයට එක් වේ.',
        ),
        pick(
          'Nitrogen~නයිට්‍රජන්',
          'Start with atmospheric N₂. Which process makes its nitrogen available as ammonia or ammonium?~වායුගෝලයේ N₂ හි නයිට්‍රජන් ඇමෝනියා හෝ ඇමෝනියම් ලෙස ලබා දෙන ක්‍රියාව කුමක්ද?',
          [
            'Denitrification~ඩිනයිට්‍රීකරණය',
            'Nitrogen fixation~නයිට්‍රජන් තිර කිරීම',
            'Evaporation~වාෂ්පීකරණය',
          ],
          1,
          'In this soil model, fixation supplies ammonia. Ammonium can then be converted to nitrite and nitrate. Roots can take up nitrate.~මෙහි නයිට්‍රජන් තිර කිරීමෙන් ඇමෝනියා ලැබේ. ඇමෝනියම් නයිට්‍රයිට් හා නයිට්‍රේට් බවට හැරිය හැකියි. මුල් නයිට්‍රේට් උරාගනියි.',
        ),
        pick(
          'Rainstorm~වැස්ස',
          'Which change would slow surface runoff during a storm?~වැස්සකදී මතුපිට ජලය ගලා යන වේගය අඩු කළ හැක්කේ කෙසේද?',
          [
            'Remove leaf litter~වැටුණු පත්‍ර ඉවත් කරන්න',
            'Pave the slope~බෑවුම කොන්ක්‍රීට් කරන්න',
            'Restore vegetation~ශාක ආවරණය යළි වවන්න',
          ],
          2,
          'Leaves intercept rain. Roots and surface litter slow the water and give it more time to soak into soil.~පත්‍රවලට වැහි බිඳු වැටේ. මුල් හා වැටුණු කොළ ජල ගැලීම මන්දගාමී කරන නිසා පසට ජලය උරාගැනීමට වැඩි කාලයක් ලැබේ.',
        ),
      ],
    ),
    riverSamples: station(
      1,
      'Read two sample reports. BOD and COD measure oxygen demand in mg/L. Compare them separately from pH.~ජල වාර්තා දෙක කියවන්න. BOD හා COD මගින් ඔක්සිජන් ඉල්ලුම mg/L වලින් දක්වයි. ඒවා pH අගයෙන් වෙන්ව සසඳන්න.',
      [
        mark(
          'pH',
          'Which sample is slightly acidic at 25 °C?~25 °C දී මඳක් ආම්ලික සාම්පලය තෝරන්න.',
          ['A · 7.1', 'B · 6.8'],
          1,
          'At 25 °C neutral water has pH 7. Sample B is just below 7. This tells us about acidity only.~25 °C දී උදාසීන ජලයේ pH අගය 7 යි. B හි අගය 7 ට මඳක් අඩුයි. මෙයින් කියවෙන්නේ ආම්ලිකතාව පමණයි.',
        ),
        set(
          'BOD',
          'A has BOD 2 mg/L and B has 18 mg/L. Multiply A’s reading to match B.~A හි BOD 2 mg/L සහ B හි 18 mg/L යි. B හි අගය A මෙන් කී ගුණයක්ද?',
          1,
          12,
          1,
          1,
          '×',
          water[1].bod / water[0].bod,
          '18 ÷ 2 = 9. B has nine times the biochemical oxygen demand. A high demand can reduce dissolved oxygen.~18 ÷ 2 = 9. B හි ජෛව රසායනික ඔක්සිජන් ඉල්ලුම නව ගුණයකි. ඉල්ලුම ඉහළ ගිය විට දියවූ ඔක්සිජන් අඩු විය හැකියි.',
        ),
        set(
          'COD',
          'COD is 8 mg/L in A and 60 mg/L in B. Set the difference on the meter.~A හා B හි COD අගයන් 8 mg/L හා 60 mg/L වේ. වෙනස මීටරයේ සකසන්න.',
          0,
          60,
          2,
          0,
          'mg/L',
          water[1].cod - water[0].cod,
          '60 − 8 = 52 mg/L. COD expresses the oxygen equivalent needed for chemical oxidation.~60 − 8 = 52 mg/L. COD යනු රසායනික ඔක්සිකරණයට අවශ්‍ය ඔක්සිජන් සමතුල්‍යයයි.',
        ),
        pick(
          'Conclusion~නිගමනය',
          'What can you conclude from the three readings?~පාඨාංක තුන අනුව ගත හැකි නිගමනය කුමක්ද?',
          [
            'Both have identical water quality~දෙකේම ගුණාත්මකභාවය සමානයි',
            'B has higher oxygen demand~B හි ඔක්සිජන් ඉල්ලුම වැඩියි',
            'B contains 18 mg/L of dissolved oxygen~B හි දියවූ ඔක්සිජන් 18 mg/L යි',
          ],
          1,
          'B has higher BOD and COD despite similar pH values. Neither reading measures the actual amount of dissolved oxygen.~pH අගයන් ආසන්න වුවත් B හි BOD හා COD වැඩියි. ඒ දෙකෙන් කිසිවක් දියවී ඇති ඔක්සිජන් ප්‍රමාණය මනින්නේ නැත.',
        ),
      ],
    ),
    skyWatch: station(
      2,
      'Explore the air above a town. Link each emission to a change in the atmosphere and follow the path of the sunlight.~නගරය ඉහළ වායුගෝලය බලමු. එක් එක් විමෝචනය එහි බලපෑමට ගළපා හිරු කිරණ යන මග බලන්න.',
      [
        mark(
          'Dry air~වියළි වාතය',
          'Which gas makes up about 78% of dry air?~වියළි වාතයෙන් 78% ක් පමණ ඇති වායුව කුමක්ද?',
          ['O₂', 'CO₂', 'N₂'],
          2,
          'Dry air contains about 78% nitrogen and 21% oxygen. Other gases together make up roughly 1%.~වියළි වාතයේ නයිට්‍රජන් 78% ක් හා ඔක්සිජන් 21% ක් පමණ ඇත. ඉතිරි 1% පමණ අනෙක් වායුයි.',
        ),
        mark(
          'Acid rain~අම්ල වැසි',
          'Track an emission from the stack. Which gas can form sulfuric acid in air?~දුම් කවුළුවෙන් පිටවී වාතයේ සල්ෆියුරික් අම්ලය සෑදිය හැකි වායුව තෝරන්න.',
          ['N₂', 'CH₄', 'SO₂'],
          2,
          'Sulfur dioxide can react with oxygen and water to form sulfuric acid. Deposition can lower the pH of surface water.~සල්ෆර් ඩයොක්සයිඩ් ඔක්සිජන් හා ජලය සමග ප්‍රතික්‍රියා කර සල්ෆියුරික් අම්ලය සෑදිය හැකියි. එමගින් මතුපිට ජලයේ pH අඩු විය හැකියි.',
        ),
        pick(
          'Ozone~ඕසෝන්',
          'Where does ozone absorb much of the incoming UV-B?~හිරුගෙන් එන UV-B විශාල කොටසක් ඕසෝන් මගින් අවශෝෂණය කරන්නේ කොතැනදීද?',
          [
            'At street level~මාර්ගය අසල',
            'In the stratosphere~අපරිවර්තී ගෝලයේ',
            'In the sea~මුහුදේ',
          ],
          1,
          'Stratospheric ozone absorbs UV-B. Some refrigerants such as CFCs release chlorine high in the atmosphere and contribute to ozone loss.~අපරිවර්තී ගෝලයේ ඕසෝන් UV-B උරාගනියි. CFC වැනි ඇතැම් ශීතකාරක ඉහළ වායුගෝලයේදී ක්ලෝරීන් නිදහස් කර ඕසෝන් ක්ෂයට දායක වේ.',
        ),
        pick(
          'Smog~දුමාරය',
          'Traffic emits nitrogen oxides and volatile organic compounds. Which condition favours photochemical smog?~වාහනවලින් නයිට්‍රජන් ඔක්සයිඩ හා වාෂ්පශීලී කාබනික සංයෝග පිට වේ. ප්‍රකාශ රසායනික දුමාරය ඇති වීමට හිතකර තත්ත්වය කුමක්ද?',
          ['Darkness~අඳුර', 'Heavy rain~අධික වැස්ස', 'Strong sunlight~තද හිරු එළිය'],
          2,
          'Sunlight drives reactions that produce ozone near the ground. It is a pollutant at street level.~හිරු එළියෙන් පොළොව ආසන්නයේ ඕසෝන් නිපදවන ප්‍රතික්‍රියා සිදු වේ. මෙහිදී ඕසෝන් දූෂකයකි.',
        ),
      ],
    ),
    soilTerrace: station(
      3,
      'Compare two trays as water evaporates. Then protect the soil on a slope and work out why salt builds up.~ජලය වාෂ්ප වන විට තැටි දෙක සසඳන්න. බෑවුමේ පස ආරක්ෂා කර ලවණ රැස් වන්නේ ඇයි දැයි සොයන්න.',
      [
        mark(
          'Trays~තැටි',
          'A contains pure water. B contains water with 4 g of dissolved salt. Which tray will leave crystals?~A හි පිරිසිදු ජලයත් B හි ලුණු 4 g ක් දිය කළ ජලයත් ඇත. ස්ඵටික ඉතිරි වන තැටිය තෝරන්න.',
          ['A · 0 g', 'B · 4 g'],
          1,
          'Water evaporates from both trays. The dissolved salt stays in B and forms crystals as the tray dries.~තැටි දෙකෙන්ම ජලය වාෂ්ප වේ. B හි ලුණු ඉතිරි වී තැටිය වියළෙන විට ස්ඵටික සෑදේ.',
        ),
        set(
          'Residue~අවශේෂය',
          'Weigh the dry residue after all the water in B has evaporated. No salt spilled.~B හි ජලය සම්පූර්ණයෙන්ම වාෂ්ප වූ විට ඉතිරි ලුණු ස්කන්ධය සකසන්න. ලුණු ඉවතට ගියේ නැත.',
          0,
          8,
          1,
          0,
          'g',
          4,
          'Only water left the tray. The 4 g of salt remains. Repeated irrigation without drainage can leave salts behind in soil.~තැටියෙන් පිට වූයේ ජලය පමණයි. ලුණු 4 g ඉතිරි වේ. ජලවහනය නොමැතිව නැවත නැවත ජලය සැපයීමෙන් පසෙහි ලවණ ඉතිරි විය හැකියි.',
        ),
        pick(
          'Erosion~ඛාදනය',
          'Rain washes fertile topsoil downhill. Choose a pattern that slows runoff.~වැස්සෙන් සාරවත් මතුපිට පස සේදී යයි. ජල ගැලීම අඩු කරන වගා රටාව තෝරන්න.',
          [
            'Rows straight downhill~බෑවුම දිගේ පේළි',
            'Bare soil~හිස් පස',
            'Contour rows with cover crops~ආවරණ බෝග සහිත සමෝච්ච පේළි',
          ],
          2,
          'Rows across the slope break the downhill flow. Cover crops protect the surface from raindrops.~බෑවුම හරහා යෙදූ පේළි ජල ගැලීම අඩු කරයි. ආවරණ බෝග වැහි බිඳුවලින් මතුපිට පස ආරක්ෂා කරයි.',
        ),
        pick(
          'Salinity~ලවණතාව',
          'Salts accumulate in a poorly drained field. Which change helps remove them from the root zone?~ජලවහනය දුර්වල බිමක ලවණ රැස් වේ. මුල් කලාපයෙන් ලවණ ඉවත් කිරීමට උපකාරී වන්නේ කුමක්ද?',
          [
            'Increase evaporation~වාෂ්පීකරණය වැඩි කරන්න',
            'Improve drainage and manage irrigation~ජලවහනය දියුණු කර ජල සැපයුම පාලනය කරන්න',
            'Block the drains~කාණු වසන්න',
          ],
          1,
          'Suitable water management and drainage let dissolved salts move out of the root zone. Surface cover alone cannot remove those salts.~සුදුසු ජල සැපයුම හා ජලවහනය නිසා ද්‍රාවිත ලවණ මුල් කලාපයෙන් බැහැර වේ. පස ආවරණය කිරීමෙන් පමණක් එය සිදු නොවේ.',
        ),
      ],
    ),
    rainGauge: station(
      4,
      'The same 1,800 mm of rain falls over 120 wet days in record A and 90 in B. Compare the mean rainfall per wet day.~A හි වැසි දින 120 ක් හා B හි වැසි දින 90 ක් ඇත. දෙකේම වාර්ෂික වර්ෂාපතනය 1,800 mm යි. වැසි දිනක සාමාන්‍යය සසඳන්න.',
      [
        mark(
          'Records~වාර්තා',
          'Select the record with fewer wet days and the same annual rainfall.~වාර්ෂික වර්ෂාපතනය සමාන වුවත් වැසි දින අඩු වාර්තාව තෝරන්න.',
          ['A · 120', 'B · 90'],
          1,
          'Both records total 1,800 mm. B has 30 fewer wet days so the mean per wet day is greater.~දෙකේම එකතුව 1,800 mm යි. B හි වැසි දින 30 ක් අඩු නිසා වැසි දිනක සාමාන්‍යය වැඩියි.',
        ),
        set(
          'Record A~A වාර්තාව',
          'Set the mean rainfall for one of A’s 120 wet days.~A හි වැසි දින 120 න් එක් දිනකට සාමාන්‍ය වර්ෂාපතනය සකසන්න.',
          0,
          30,
          1,
          0,
          'mm',
          rainfall / 120,
          '1,800 mm ÷ 120 = 15 mm per wet day. Count only days with rain in this mean.~1,800 mm ÷ 120 = වැසි දිනකට 15 mm යි. මෙහිදී ගණන් ගන්නේ වැසි ලැබුණු දින පමණයි.',
        ),
        set(
          'Record B~B වාර්තාව',
          'Fill the second gauge to the mean for B’s 90 wet days.~B හි වැසි දින 90 සඳහා සාමාන්‍යය දක්වා දෙවන මානය පුරවන්න.',
          0,
          30,
          1,
          15,
          'mm',
          rainfall / 90,
          '1,800 mm ÷ 90 = 20 mm. That is 5 mm more per wet day on average. Individual storms still vary.~1,800 mm ÷ 90 = 20 mm යි. වැසි දිනකට සාමාන්‍යයෙන් 5 mm වැඩියි. එක් එක් වැස්සේ ප්‍රමාණය වෙනස් විය හැකියි.',
        ),
        pick(
          'Planning~සැලසුම',
          'Which response makes sense if rain falls on fewer days?~වැසි දින ගණන අඩු නම් සුදුසු සැලසුම කුමක්ද?',
          [
            'Assume every storm is identical~සෑම වැස්සක්ම සමාන යැයි සිතන්න',
            'Ignore dry periods~වියළි කාල නොසලකන්න',
            'Review storage and drainage~ජල ගබඩා හා ජලවහනය යළි සලකා බලන්න',
          ],
          2,
          'The annual total hides the timing. Check dry spells and storm records before sizing drains or storage.~වාර්ෂික එකතුවෙන් වැසි ලැබෙන කාලය නොපෙනේ. කාණු හා ගබඩා ප්‍රමාණ තීරණයට පෙර වියළි කාල හා වැසි වාර්තා බලන්න.',
        ),
      ],
    ),
    wasteAudit: station(
      5,
      'A school workshop changes its cutting plan. Daily scrap falls from 2.4 kg to 1.5 kg at the same output. Check the savings.~පාසල් වැඩමුළුවේ කැපුම් සැලසුම වෙනස් කළ විට සමාන නිෂ්පාදන ගණනකට දිනක ඉවතලන කොටස් 2.4 kg සිට 1.5 kg දක්වා අඩු විය. ඉතිරිය සොයන්න.',
      [
        mark(
          '3R',
          'Which action prevents waste before cutting begins?~කැපීම ඇරඹීමට පෙර අපද්‍රව්‍ය ඇති වීම අඩු කරන ක්‍රියාව තෝරන්න.',
          [
            'Recycle scraps~කැබලි ප්‍රතිචක්‍රීකරණය',
            'Reuse offcuts~කැබලි නැවත භාවිතය',
            'Plan cuts to use less material~අඩු ද්‍රව්‍ය ප්‍රමාණයකින් කැපීමට සැලසුම් කිරීම',
          ],
          2,
          'Plan cuts to reduce offcuts first. Reuse suitable pieces, then recycle what remains.~මුලින්ම ඉතිරි කැබලි අඩු වන සේ කැපුම් සැලසුම් කරන්න. සුදුසු කැබලි නැවත භාවිත කර ඉතිරි ඒවා ප්‍රතිචක්‍රීකරණය කරන්න.',
        ),
        set(
          'Daily saving~දිනක ඉතිරිය',
          'Set the mass saved each day when scrap falls from 2.4 kg to 1.5 kg.~දිනක අපද්‍රව්‍ය 2.4 kg සිට 1.5 kg දක්වා අඩු වූ විට ඉතිරි වන ස්කන්ධය සකසන්න.',
          0,
          2.4,
          0.1,
          0,
          'kg',
          saved,
          '2.4 − 1.5 = 0.9 kg saved per day. The remaining 1.5 kg is still waste.~2.4 − 1.5 = දිනකට 0.9 kg ඉතිරියි. ඉතිරි 1.5 kg තවමත් අපද්‍රව්‍යයි.',
        ),
        set(
          'Reduction~අඩු වීම',
          'What percentage of the original 2.4 kg did the workshop save?~මුල් 2.4 kg න් ඉතිරි කළ ප්‍රතිශතය සකසන්න.',
          0,
          100,
          0.5,
          0,
          '%',
          reduction,
          'Divide by the original mass. 0.9 ÷ 2.4 × 100 = 37.5%. The remaining share is 62.5%.~මුල් ස්කන්ධයෙන් බෙදන්න. 0.9 ÷ 2.4 × 100 = 37.5%. තවමත් ඉතිරි වන අපද්‍රව්‍ය කොටස 62.5% යි.',
        ),
        set(
          'Five days~දින පහක්',
          'Keep the daily saving constant. Set the waste prevented in five working days.~දිනක ඉතිරිය නොවෙනස් නම් වැඩ කරන දින පහකදී වළක්වා ගත් අපද්‍රව්‍ය ස්කන්ධය සකසන්න.',
          0,
          12,
          0.1,
          0,
          'kg',
          saved * 5,
          '0.9 kg × 5 = 4.5 kg. Over five days the workshop produces 7.5 kg of scrap instead of 12 kg.~0.9 kg × 5 = 4.5 kg යි. දින පහකදී මුල් 12 kg වෙනුවට අපද්‍රව්‍ය 7.5 kg ක් ලැබේ.',
        ),
      ],
    ),
  };
}
