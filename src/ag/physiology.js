import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Agricultural Science Theory & Practice, Grade 12, pp. 32–35.
export const gross = [2, 8, 12],
  respiration = 4;
export const net = (value) => value - respiration;
export const days = [0, 5, 10, 15, 20],
  masses = [1, 2, 8, 12, 13];
export const rate = (i) => (masses[i + 1] - masses[i]) / (days[i + 1] - days[i]);
export const leafIndex = (oneSided, ground) => oneSided / ground;
export const jobs = [
  [
    'carbonBalance',
    '7.1–7.2',
    'Balance carbon in a leaf~පත්‍රයේ කාබන් තුලනය සොයමු',
    'Why might harvested vegetables lose quality faster on a warm night?~උණුසුම් රාත්‍රියක නෙළූ එළවළු ඉක්මනින් ගුණයෙන් පහළ යා හැක්කේ ඇයි?',
    'Faster respiration uses more reserves~ශ්වසනය වේගවත් වී සංචිත වැඩිපුර වැය වේ',
    'Respiration stops after harvest~නෙළූ පසු ශ්වසනය නවතී',
    'Darkness increases photosynthesis~අඳුරේ ප්‍රභාසංස්ලේෂණය වැඩි වේ',
    'Harvested tissues are still alive. In the dark they draw on reserves for respiration, which can speed up with warmth.~නෙළූ පටක තවමත් ජීවීයි. අඳුරේ ශ්වසනයට සංචිත යොදා ගනී. උණුසුම නිසා එම ක්‍රියාව වේගවත් විය හැකියි.',
  ],
  [
    'leafTransport',
    '7.3–7.4',
    'Trace water and sugars~ජලය හා සීනි ගමන් කරන මඟ සොයමු',
    'What is one cost of closing stomata in a drought?~නියඟයකදී පූටිකා වැසීමේ එක් අවාසියක් කුමක්ද?',
    'Less CO₂ can enter the leaf~පත්‍රයට ඇතුළු වන CO₂ අඩු වේ',
    'More water escapes as vapour~වැඩිපුර ජල වාෂ්ප පිට වේ',
    'Roots lose all their minerals~මුල්වල සියලු ඛනිජ නැති වේ',
    'Closing pores conserves water but also restricts CO₂ entry. This can limit photosynthesis.~පූටිකා වැසීමෙන් ජලය රැකෙන නමුත් CO₂ ඇතුළු වීමත් සීමා වේ. එවිට ප්‍රභාසංස්ලේෂණය අඩු විය හැකියි.',
  ],
  [
    'shootTips',
    '7.5',
    'Compare shoot tips~අග්‍ර අංකුර සසඳමු',
    'Why can a trimmed hedge become denser?~කප්පාදු කළ වැටක් ඝනව වැඩිය හැක්කේ ඇයි?',
    'Side shoots can fill the gaps~පාර්ශ්වික අතු හිස් තැන් පුරවයි',
    'Only the main stem gets longer~ප්‍රධාන කඳ පමණක් දික් වේ',
    'All buds become roots~සියලු අංකුර මුල් වේ',
    'Removing the shoot tip can reduce apical dominance. More side buds may grow into shoots that fill the gaps.~අග්‍ර අංකුරය ඉවත් කළ විට අග්‍රස්ථ ප්‍රමුඛතාව අඩු විය හැකියි. පාර්ශ්වික අංකුර වැඩී හිස් තැන් පුරවයි.',
  ],
  [
    'cropCurve',
    '7.6',
    'Plot crop growth~බෝග වර්ධන වක්‍රය අඳිමු',
    'Why use dry mass when tracking growth after rain?~වැස්සෙන් පසු වර්ධනය සොයන විට වියළි ස්කන්ධය ගන්නේ ඇයි?',
    'It reduces the effect of temporary water gain~තාවකාලිකව ජලය වැඩි වීමේ බලපෑම අඩු කරයි',
    'It measures only water~එයින් මනින්නේ ජලය පමණයි',
    'It equals leaf area~එය පත්‍ර වර්ගඵලයට සමානයි',
    'Water uptake can increase fresh mass in minutes. Dry mass helps compare the material accumulated by plants over time.~ජලය උරාගත් විට මිනිත්තු කිහිපයකින් නැවුම් ස්කන්ධය වැඩි විය හැකියි. කාලය සමඟ ශාකයේ එකතු වූ ද්‍රව්‍ය සසඳන්න වියළි ස්කන්ධය උපකාරී වේ.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[6],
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

export function physiologyCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const tips = ['Intact tip~අග්‍රය සහිත', 'Tip removed~අග්‍රය රහිත'];
  return {
    carbonBalance: station(
      0,
      'Can a leaf lose carbon even in daylight? Compare three light levels over equal times. The lamps change gross carbon gain. Respiration costs 4 units in every trial.~දවල් කාලයේත් පත්‍රයට කාබන් අහිමි විය හැකිද? එකම කාලයක් තුළ ආලෝක මට්ටම් තුනක් සසඳමු. ආලෝකය අනුව දළ කාබන් ලැබීම වෙනස් වේ. සෑම වාරයකම ශ්වසනයට ඒකක 4 ක් වැය වේ.',
      pick(
        'Low light~අඩු ආලෝකය',
        'Under the dim lamp the leaf gains 2 units and uses 4. What is its net change?~මඳ ආලෝකයේදී ඒකක 2 ක් ලැබී 4 ක් වැය වේ. ශුද්ධ වෙනස කීයද?',
        ['+2', '−2', '+6'],
        1,
        'Subtract respiration from gross gain. 2 − 4 = −2. The leaf uses two units more than it gains.~දළ ලැබීමෙන් ශ්වසන වියදම අඩු කරන්න. 2 − 4 = −2 යි. ලැබෙන ප්‍රමාණයට වඩා ඒකක දෙකක් වැය වේ.',
      ),
      set(
        'Medium light~මධ්‍යම ආලෝකය',
        'Gross gain rises to 8. Set the net gain after respiration.~දළ ලැබීම 8 දක්වා ඉහළ යයි. ශ්වසනයෙන් පසු ශුද්ධ ලැබීම සකසන්න.',
        0,
        12,
        1,
        0,
        '',
        net(gross[1]),
        'The leaf gains 8 and uses 4 in the same time. The difference, 8 − 4 = 4, is available for growth or storage.~එකම කාලයේදී 8 ක් ලැබී 4 ක් වැය වේ. ඉතිරි 8 − 4 = 4 වර්ධනයට හෝ ගබඩා කිරීමට යොදාගත හැකියි.',
      ),
      set(
        'Bright light~වැඩි ආලෝකය',
        'Now the leaf gains 12 units. Set its net gain. Respiration continues in the light.~දැන් ඒකක 12 ක් ලැබේ. ශුද්ධ ලැබීම සකසන්න. ආලෝකයේදීත් ශ්වසනය සිදු වේ.',
        0,
        12,
        1,
        0,
        '',
        net(gross[2]),
        '12 − 4 = 8. The three net values are −2, +4 and +8. Only the first leaf lost carbon in the model.~12 − 4 = 8 යි. ශුද්ධ අගයන් −2, +4 හා +8 යි. ආකෘතියේ කාබන් අහිමි වූයේ මුල් පත්‍රයට පමණයි.',
      ),
      set(
        'Find the balance~තුලනය සොයමු',
        'Adjust gross gain until net carbon exchange is zero. Watch the two bars.~ශුද්ධ කාබන් හුවමාරුව ශුන්‍ය වන තෙක් දළ ලැබීම සකසන්න. තීරු දෙක බලන්න.',
        0,
        12,
        1,
        0,
        '',
        respiration,
        'At 4 − 4 = 0 the two processes balance. Both still run. This light level is the light compensation point.~4 − 4 = 0 විට ක්‍රියාවලි දෙක තුලනය වේ. දෙකම තවමත් සිදු වේ. මේ ආලෝක මට්ටම ආලෝක හානිපූරණ ලක්ෂ්‍යයයි.',
      ),
    ),
    leafTransport: station(
      1,
      'Follow the blue water path and the amber sugar path. Then look for evidence that leaves release water vapour.~නිල් පැහැයෙන් ජලයත් රන් පැහැයෙන් සීනිත් ගමන් කරන මඟ බලමු. ඉන් පසු පත්‍රවලින් ජල වාෂ්ප පිට වන බවට සාක්ෂි සොයමු.',
      mark(
        'Root to leaf~මුලේ සිට පත්‍රයට',
        'Which tissue carries water and mineral ions from roots towards leaves?~මුල්වල සිට පත්‍ර වෙත ජලය හා ඛනිජ අයන ගෙන යන පටකය කුමක්ද?',
        ['Phloem~ෆ්ලෝයම', 'Xylem~සයිලම'],
        1,
        'Water enters root hairs by osmosis. Water loss through stomata creates a pull that helps draw water up the xylem.~ආස්‍රැතියෙන් මූලකේශවලට ජලය ඇතුළු වේ. පූටිකාවලින් ජලය පිට වන විට ඇති වන ඇදීම සයිලම ඔස්සේ ජලය ඉහළට ගෙන යයි.',
      ),
      pick(
        'Leaf to fruit~පත්‍රයේ සිට ඵලයට',
        'A mature leaf supplies sugar to a developing fruit. Which route fits?~මේරූ පත්‍රයකින් වැඩෙන ඵලයකට සීනි ලැබේ. නිවැරදි මාර්ගය කුමක්ද?',
        [
          'Fruit → leaf via xylem~ඵලයෙන් පත්‍රයට සයිලම හරහා',
          'Root → leaf via phloem~මුලෙන් පත්‍රයට ෆ්ලෝයම හරහා',
          'Leaf → fruit via phloem~පත්‍රයෙන් ඵලයට ෆ්ලෝයම හරහා',
        ],
        2,
        'The mature leaf is a sugar source. The growing fruit is a sink. Phloem carries sugars from a source to a sink, which can be above or below it.~මේරූ පත්‍රය සීනි ප්‍රභවයයි. වැඩෙන ඵලය සීනි ලබාගන්නා ස්ථානයයි. ෆ්ලෝයම හරහා සීනි ඉහළට හෝ පහළට එවැනි ස්ථානයකට ගමන් කරයි.',
      ),
      mark(
        'Compare bags~බෑග සසඳමු',
        'Two dry clear bags spend the same short time in shade. Which should collect more droplets?~වියළි විනිවිද පෙනෙන බෑග දෙකම සෙවණේ එකම කෙටි කාලයක් තබයි. වැඩිපුර ජල බිඳු රැස් වන්නේ කුමකද?',
        ['Leafy twig~පත්‍ර සහිත රිකිල්ල', 'Bare support~පත්‍ර රහිත ආධාරකය'],
        0,
        'Water vapour released by leaves condenses inside the bag. The bag around the bare support shows what happens without leaves. Remove both bags after the comparison.~පත්‍රවලින් පිට වූ ජල වාෂ්ප බෑගය තුළ ඝනීභවනය වේ. පත්‍ර නැති විට සිදුවන දේ අනෙක් බෑගයෙන් පෙනේ. සැසඳීමෙන් පසු බෑග දෙකම ඉවත් කරන්න.',
      ),
      pick(
        'Interpret the drops~බිඳු ගැන නිගමනය',
        'Can we use the droplets to measure the exact outdoor transpiration rate?~බෑගයේ බිඳුවලින් එළිමහනේ නියම උත්ස්වේදන වේගය මැනිය හැකිද?',
        [
          'Yes, every drop is identical~ඔව්, සියලු බිඳු සමානයි',
          'No, the bag changes humidity~බැහැ, බෑගය තුළ ආර්ද්‍රතාව වෙනස් වේ',
          'Yes, shade keeps humidity fixed~ඔව්, සෙවණේ ආර්ද්‍රතාව නියතයි',
        ],
        1,
        'The bag traps vapour and changes the humidity around the leaf. Extra droplets support transpiration, but cannot give its undisturbed rate.~බෑගයේ වාෂ්ප රැඳෙන විට පත්‍රය වටා ආර්ද්‍රතාව වෙනස් වේ. වැඩිපුර බිඳු තිබීම උත්ස්වේදනයට සාක්ෂියක් වුවත් ස්වාභාවික වේගය එයින් මැනිය නොහැකියි.',
      ),
    ),
    shootTips: station(
      2,
      'Compare two similar shoots at the start and a week later. Look at the buds where leaves meet the stem. The model illustrates a possible response.~සමාන රිකිලි දෙකක් ආරම්භයේදීත් සතියකට පසුත් සසඳමු. පත්‍රය හා කඳ හමුවන තැන ඇති අංකුර බලන්න. ආකෘතියෙන් දැක්වෙන්නේ ඇති විය හැකි ප්‍රතිචාරයක්.',
      mark(
        'Choose the control~පාලකය තෝරමු',
        'To test the effect of removing the shoot tip, which plant stays as the untreated control?~අග්‍රය ඉවත් කිරීමේ බලපෑම බැලීමට වෙනසක් නොකර පාලකය ලෙස තබන්නේ කුමන පැළයද?',
        tips,
        0,
        'Leave A intact. Compare it with B, where only the tip is removed. This gives a reference for ordinary growth.~A පැළයේ අග්‍රය තබන්න. අග්‍රය පමණක් ඉවත් කළ B සමඟ සසඳන්න. සාමාන්‍ය වර්ධනය A මඟින් පෙනේ.',
      ),
      pick(
        'Keep it fair~සාධාරණ සැසඳීමක්',
        'What should stay the same during the week?~සතිය පුරා සමානව තැබිය යුත්තේ කුමක්ද?',
        [
          'Only the pot colour~බඳුනේ වර්ණය පමණයි',
          'Light and water for both plants~පැළ දෙකට ලැබෙන ආලෝකය හා ජලය',
          'The presence of both tips~අග්‍ර දෙකම තිබීම',
        ],
        1,
        'Keep light, water and growing conditions alike. Otherwise a difference in branching could come from unequal resources.~ආලෝකය, ජලය හා අනෙක් වර්ධන තත්ත්ව සමාන කරන්න. නැත්නම් අතු වැඩීමේ වෙනස සම්පත් වෙනස් වීම නිසාත් විය හැකියි.',
      ),
      mark(
        'One week later~සතියකට පසු',
        'Which shoot is likely to show more growth from side buds after a week?~සතියකට පසු පාර්ශ්වික අංකුර වැඩිපුර වැඩී තිබිය හැක්කේ කුමන රිකිල්ලේද?',
        tips,
        1,
        'B has lost its tip. Apical dominance may weaken, allowing side buds to grow out. Compare the side shoots, not just plant height.~B හි අග්‍රය ඉවත් කර ඇත. අග්‍රස්ථ ප්‍රමුඛතාව අඩු වී පාර්ශ්වික අංකුර වැඩිය හැකියි. උසට අමතරව පැති අතුත් සසඳන්න.',
      ),
      pick(
        'Explain the change~වෙනස පැහැදිලි කරමු',
        'Why can the intact shoot have shorter side branches?~අග්‍රය සහිත රිකිල්ලේ පැති අතු කෙටි විය හැක්කේ ඇයි?',
        [
          'Its roots stop taking up water~එහි මුල් ජලය ගැනීම නවතයි',
          'It has no side buds~එහි පාර්ශ්වික අංකුර නැත',
          'Signals from the tip limit side growth~අග්‍රයෙන් ලැබෙන සංඥා පැති වර්ධනය සීමා කරයි',
        ],
        2,
        'Auxin from the growing tip helps maintain apical dominance. The response also depends on the tissue, hormone level and stage of growth.~වැඩෙන අග්‍රයේ ඔක්සීන් අග්‍රස්ථ ප්‍රමුඛතාව පවත්වා ගැනීමට දායක වේ. ප්‍රතිචාරය පටකය, හෝමෝන සාන්ද්‍රණය හා වර්ධන අවධිය අනුවත් වෙනස් වේ.',
      ),
    ),
    cropCurve: station(
      3,
      'Five samples give mean dry masses of 1, 2, 8, 12 and 13 g on days 0, 5, 10, 15 and 20. Find when the crop gained mass fastest.~දින 0, 5, 10, 15 හා 20 දී නියැදිවල මධ්‍යන්‍ය වියළි ස්කන්ධ පිළිවෙළින් 1, 2, 8, 12 හා 13 g යි. වේගයෙන්ම ස්කන්ධය වැඩි වූ කාලය සොයමු.',
      pick(
        'Read the slope~බෑවුම කියවමු',
        'Each interval lasts five days. Which has the steepest rise?~සෑම කාල පරාසයක්ම දින පහයි. වැඩිම බෑවුම ඇත්තේ කුමන කාලයේද?',
        ['Days 0–5~දින 0–5', 'Days 5–10~දින 5–10', 'Days 10–15~දින 10–15', 'Days 15–20~දින 15–20'],
        1,
        'The gains are 1, 6, 4 and 1 g. The biggest rise is from 2 to 8 g between days 5 and 10.~ස්කන්ධ වැඩිවීම් 1, 6, 4 හා 1 g යි. වැඩිම වෙනස දින 5 සිට 10 දක්වා 2 සිට 8 g දක්වායි.',
      ),
      set(
        'Fast growth~වේගවත් වර්ධනය',
        'Set the average daily gain from day 5 (2 g) to day 10 (8 g).~දින 5 දී 2 g සිට දින 10 දී 8 g දක්වා දිනකට සාමාන්‍ය වැඩිවීම සකසන්න.',
        0,
        2,
        0.1,
        0,
        'g/d',
        rate(1),
        'Divide the mass change by the elapsed time. (8 − 2) ÷ (10 − 5) = 1.2 g per day.~ස්කන්ධ වෙනස ගත වූ කාලයෙන් බෙදන්න. (8 − 2) ÷ (10 − 5) = දිනකට 1.2 g යි.',
      ),
      set(
        'Late growth~අවසාන අවධිය',
        'Set the daily gain from day 15 (12 g) to day 20 (13 g).~දින 15 දී 12 g සිට දින 20 දී 13 g දක්වා දිනකට වැඩිවීම සකසන්න.',
        0,
        2,
        0.1,
        0,
        'g/d',
        rate(3),
        'The crop still gains mass, but more slowly. (13 − 12) ÷ 5 = 0.2 g per day. The highest mass is not the fastest growth.~ස්කන්ධය තවමත් වැඩි වන නමුත් වේගය අඩුයි. (13 − 12) ÷ 5 = දිනකට 0.2 g යි. උපරිම ස්කන්ධය ඇති විට වර්ධන වේගය උපරිම විය යුතු නැහැ.',
      ),
      set(
        'Leaf area index~පත්‍ර ක්ෂේත්‍ර දර්ශකය',
        'The one-sided area of all leaves is 6 m² over 2 m² of ground. Set the leaf area index.~බිම 2 m² මත සියලු පත්‍රවල එක් පැත්තක මුළු වර්ගඵලය 6 m² යි. පත්‍ර ක්ෂේත්‍ර දර්ශකය සකසන්න.',
        0,
        6,
        1,
        0,
        '',
        leafIndex(6, 2),
        '6 m² ÷ 2 m² = 3. The units cancel. Imagine spreading the leaves into three layers, each covering the whole plot.~6 m² ÷ 2 m² = 3 යි. ඒකක ඉවත් වේ. එක් එක් ස්තරය මුළු බිමම වැසෙන ලෙස පත්‍ර ස්තර තුනකට විහිදුවා සිතන්න.',
      ),
    ),
  };
}
