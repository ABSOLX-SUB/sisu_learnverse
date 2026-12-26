import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';
import { challengesBank } from './challenges-quiz.js';

// Agricultural Science Theory & Practice, Grade 13, pp. 83–85.
// The two-week delay is from the guide. Week numbers and durations are a classroom scenario.
export const calendar = { planned: 3, delay: 2, regular: 10, short: 8, deadline: 13 };
export const flowers = { total: 50, open: 35, covered: 15 };
export const trial = { hours: [12, 8], infiltration: [30, 18] };
export const fruitSet = (count) => (100 * count) / flowers.total;
export const drop = ([before, after]) => before - after;
export const percentDrop = (pair) => Math.round((1000 * drop(pair)) / pair[0]) / 10;
const unit = agUnits[18];
export const jobs = [
  ['rainCalendar', 'Replan a late rainy season~වැසි පමාවට වගා දින සකසමු'],
  ['fruitSetTrial', 'Measure the role of pollinators~පරාගකාරකයන්ගේ සේවාව මනිමු'],
  ['machineTrial', 'Compare time saved and water entry~කාල ඉතිරිය හා ජලය කාන්දු වීම සසඳමු'],
].map(([id, name], i) => {
  const [prompt, a, b, c, reason] = challengesBank[id].check;
  return {
    id,
    name,
    topic: '19.' + (i + 1),
    page: unit.first + i,
    grade: unit.grade,
    code: String(unit.first + i - agUnits[0].first + 1),
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  };
});
export function challengesCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const activity = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  const weeks = t('', 'සතිය');
  const start = calendar.planned + calendar.delay;
  const open = fruitSet(flowers.open),
    covered = fruitSet(flowers.covered);
  return {
    rainCalendar: activity(
      0,
      'Imagine a farm that sows when the rain starts. Rain is two weeks late. Move the blue marker, then see whether the gold harvest marker can meet the week 13 deadline.~වැසි ඇරඹෙන විට වපුරන ආදර්ශ ගොවිපොළක වැස්ස සති දෙකක් පමා වෙලා. නිල් සලකුණ ගෙන ගොස් රන් පැහැ අස්වනු සලකුණ 13 වන සතියට ගෙන ආ හැකිද බලන්න.',
      set(
        'Sowing week~වපුරන සතිය',
        'Rain was due at the start of week 3. Move sowing to the new start of the rains, two weeks later.~3 වන සතිය මුල වැසි බලාපොරොත්තු වුණා. සති දෙකක් ප්‍රමාද වී වැසි ඇරඹෙන සතියට වපුරන දිනය මාරු කරන්න.',
        1,
        6,
        1,
        3,
        weeks,
        start,
        '3 + 2 = 5. Sowing moves to the start of week 5. Check seed availability and water supplies for the revised date.~3 + 2 = 5 යි. 5 වන සතිය මුල වපුරන්න. අලුත් දිනයට බීජ හා ජලය තිබේදැයි බලන්න.',
      ),
      set(
        'Harvest week~අස්වනු සතිය',
        'The usual variety takes 10 full weeks after sowing. If you sow at the start of week 5, when can you harvest?~සාමාන්‍ය ප්‍රභේදයට වැපිරීමෙන් පසු සම්පූර්ණ සති 10 ක් ගත වේ. 5 වන සතිය මුල වැපිරුවොත් අස්වනු ගත හැකි සතිය තෝරන්න.',
        6,
        16,
        1,
        13,
        weeks,
        start + calendar.regular,
        '5 + 10 = 15. Harvest moves to week 15, two weeks beyond the deadline marked in red.~5 + 10 = 15 යි. අස්වනු ගැනීම රතු සලකුණෙන් දැක්වෙන සීමාවට වඩා සති දෙකක් පමා වේ.',
      ),
      set(
        'Crop duration~වගා කාලය',
        'Keep sowing in week 5. Set the longest crop duration that still allows harvest at the start of week 13.~5 වන සතියේම වපුරන්න. 13 වන සතිය මුල අස්වනු ගැනීමට හැකි දිගම වගා කාලය සකසන්න.',
        5,
        11,
        1,
        10,
        t('weeks', 'සති'),
        calendar.deadline - start,
        '13 − 5 = 8 weeks. A suitable eight-week variety fits this window. Its harvest date still depends on actual growing conditions.~13 − 5 = සති 8 යි. සුදුසු සති අටේ ප්‍රභේදයක් කාලයට ගැළපෙයි. සැබෑ අස්වනු දිනය වගා තත්ත්ව මතද රඳා පවතී.',
      ),
      pick(
        'Adaptation~අනුවර්තනය',
        'Which change would help this farm cope with a later dry spell?~පසුව ඇති විය හැකි වියළි කාලයකට මුහුණ දීමට උපකාරී වන වෙනස කුමක්ද?',
        [
          'Discard the rainfall records~වැසි වාර්තා ඉවත් කිරීම',
          'Collect rainwater for later use~පසුව භාවිතයට වැසි ජලය රැස් කිරීම',
          'Assume rain every day~දිනපතා වැසි ඇතැයි සිතීම',
        ],
        1,
        'Stored rainwater can bridge a short gap in supply. This is adaptation because it helps the farm cope with changing rainfall.~රැස් කළ වැසි ජලය කෙටි ජල හිඟයකදී උපකාරී වේ. වෙනස් වන වර්ෂාවට මුහුණ දීමට උපකාර වන නිසා මෙය අනුවර්තනයකි.',
      ),
      pick(
        'Mitigation~අවම කිරීම',
        'Which action directly reduces emissions from fuel use?~ඉන්ධන භාවිතයෙන් ඇති වන විමෝචන කෙළින්ම අඩු කරන ක්‍රියාව කුමක්ද?',
        [
          'Move the sowing date~වපුරන දිනය මාරු කිරීම',
          'Choose a shorter crop~කෙටි කාලීන බෝගයක් තේරීම',
          'Avoid unnecessary fuel use~අනවශ්‍ය ඉන්ධන භාවිතය වැළැක්වීම',
        ],
        2,
        'Burning less fuel reduces emissions. This is mitigation. Changing sowing dates helps the farm adapt to the effects of late rain.~අඩුවෙන් ඉන්ධන දහනය කළ විට විමෝචන අඩු වේ. මෙය අවම කිරීමයි. වපුරන දිනය වෙනස් කිරීම වැසි පමාවට අනුවර්තනය වීමට උපකාරී වේ.',
      ),
    ),
    fruitSetTrial: activity(
      1,
      'Follow a bee between flowers. Of 50 open flowers, 35 set fruit. Of 50 flowers under mesh, 15 set fruit. Each model flower represents five flowers. Move the sliders to graph your estimates.~මී මැස්සා මල් අතර යන හැටි බලන්න. විවෘත මල් 50 න් 35 කත් දැලින් ආවරණය කළ මල් 50 න් 15 කත් ඵල හටගත්තා. ආදර්ශයේ එක් මලකින් මල් පහක් දැක්වේ. ඔබේ අගයන් ප්‍රස්තාරයේ දක්වන්න.',
      set(
        'Open flowers~විවෘත මල්',
        '35 of 50 open flowers formed fruit. What percentage set fruit?~විවෘත මල් 50 න් 35 ක ඵල හටගත්තා. ඵල බැඳීමේ ප්‍රතිශතය කීයද?',
        0,
        100,
        5,
        0,
        '%',
        open,
        '35 ÷ 50 × 100 = 70%. Seven of the ten groups of five open flowers set fruit.~35 ÷ 50 × 100 = 70% යි. විවෘත මල් පහ බැගින් වූ කාණ්ඩ දහයෙන් හතක ඵල හටගත්තා.',
      ),
      set(
        'Covered flowers~ආවරණය කළ මල්',
        '15 of 50 flowers under mesh formed fruit. Find the fruit set percentage.~දැල යට මල් 50 න් 15 ක ඵල හටගත්තා. ඵල බැඳීමේ ප්‍රතිශතය සොයන්න.',
        0,
        100,
        5,
        0,
        '%',
        covered,
        '15 ÷ 50 × 100 = 30%. Use the original number of flowers in this group as the denominator.~15 ÷ 50 × 100 = 30% යි. හරයට ගන්නේ මේ කාණ්ඩයේ මුලින් තිබූ මල් ගණනයි.',
      ),
      set(
        'Gap~වෙනස',
        'How many percentage points separate the two fruit set rates?~ඵල බැඳීමේ ප්‍රතිශත දෙක අතර වෙනස ප්‍රතිශතාංක කීයද?',
        0,
        100,
        5,
        0,
        t('points', 'ප්‍රතිශතාංක'),
        open - covered,
        '70% − 30% gives a gap of 40 percentage points. The difference in the actual counts is 20 fruits.~70% − 30% අනුව වෙනස ප්‍රතිශතාංක 40 යි. සැබෑ ඵල ගණනේ වෙනස 20 යි.',
      ),
      pick(
        'Fair comparison~සාධාරණ සැසඳීම',
        'Could the mesh affect the result in another way? What should you measure?~දැල වෙනත් ආකාරයකින් ප්‍රතිඵලයට බලපායිද? මැනිය යුත්තේ කුමක්ද?',
        [
          'Only the height of the fence~වැටේ උස පමණයි',
          'Temperature inside and outside the mesh~දැල ඇතුළත හා පිටත උෂ්ණත්වය',
          'Only the number of bees outside~පිටත මී මැස්සන් ගණන පමණයි',
        ],
        1,
        'Mesh can change temperature as well as insect access. Compare conditions and repeat the trial before attributing the whole gap to insects.~දැලෙන් කෘමීන්ගේ ප්‍රවේශය මෙන්ම උෂ්ණත්වයද වෙනස් විය හැකියි. මුළු වෙනසම කෘමීන් නිසා යැයි තීරණය කිරීමට පෙර තත්ත්ව සසඳා නැවත පරීක්ෂා කරන්න.',
      ),
      pick(
        'Habitat~වාසස්ථාන',
        'Which field margin offers pollinators food over a longer period?~පරාගකාරකයන්ට වැඩි කාලයක් ආහාර සපයන ක්ෂේත්‍ර මායිම කුමක්ද?',
        [
          'Bare ground all year~වසර පුරා හිස් බිම',
          'One species that blooms for a week~සතියක් පමණක් මල් පිපෙන එක් විශේෂයක්',
          'Several species flowering in different seasons~විවිධ කන්නවල මල් පිපෙන ශාක විශේෂ කිහිපයක්',
        ],
        2,
        'Different flowering times extend the supply of pollen and nectar. Compare insect visits across equal ten-minute periods from a distance.~විවිධ කාලවල මල් පිපෙන විට පරාග හා මල් පැණි වැඩි කාලයක් ලැබේ. දුර සිට සමාන මිනිත්තු දහයක කාලවලදී කෘමීන් පැමිණෙන වාර ගණන සසඳන්න.',
      ),
    ),
    machineTrial: activity(
      2,
      'A machine finishes the same job in 8 hours instead of 12. Water enters comparable soil at 30 mm/h before and 18 mm/h after. Compare the benefit with the possible cost to the soil.~යන්ත්‍රය නිසා එකම වැඩයට ගතවන කාලය පැය 12 සිට 8 දක්වා අඩු වුණා. සැසඳිය හැකි පසෙහි ජලය කාන්දු වීමේ වේගය පෙර 30 mm/h හා පසු 18 mm/h යි. වාසිය හා පසට ඇති විය හැකි බලපෑම සසඳන්න.',
      set(
        'Time saved~ඉතිරි කාලය',
        'How many hours did the machine save on this job?~මේ වැඩයෙන් යන්ත්‍රය නිසා පැය කීයක් ඉතිරි වුණාද?',
        0,
        12,
        1,
        0,
        t('h', 'පැය'),
        drop(trial.hours),
        '12 − 8 = 4 hours saved. The remaining eight hours are the new work time.~12 − 8 = පැය 4 ක් ඉතිරි වුණා. ඉතිරි පැය අට වැඩයට දැන් ගතවන කාලයයි.',
      ),
      pick(
        'Time reduction~කාලය අඩු වීම',
        'What percentage of the original 12 hours was saved?~මුල් පැය 12 න් ඉතිරි වූ කාලය ප්‍රතිශතයක් ලෙස කීයද?',
        ['50%', percentDrop(trial.hours) + '%', '66.7%'],
        1,
        '4 ÷ 12 × 100 ≈ 33.3%. Divide by the original 12 hours. The machine still takes about two thirds of the original time.~4 ÷ 12 × 100 ≈ 33.3% යි. මුල් පැය 12 න් බෙදන්න. යන්ත්‍රයට තවමත් මුල් කාලයෙන් තුනෙන් දෙකක් පමණ ගත වේ.',
      ),
      set(
        'Infiltration~කාන්දු වීම',
        'Water entry fell from 30 to 18 mm/h. Find the drop in the rate.~කාන්දු වේගය 30 සිට 18 mm/h දක්වා අඩු වුණා. වේගයේ අඩුව සොයන්න.',
        0,
        30,
        1,
        0,
        'mm/h',
        drop(trial.infiltration),
        '30 − 18 = 12 mm/h. The shorter blue column shows the rate after the change.~30 − 18 = 12 mm/h යි. කෙටි නිල් කුලුනෙන් පෙන්වන්නේ වෙනසෙන් පසු වේගයයි.',
      ),
      set(
        'Relative drop~සාපේක්ෂ අඩුව',
        'What percentage of the original infiltration rate was lost?~මුල් කාන්දු වේගයෙන් අඩු වූ ප්‍රතිශතය කීයද?',
        0,
        100,
        5,
        0,
        '%',
        percentDrop(trial.infiltration),
        '12 ÷ 30 × 100 = 40%. The new rate is 60% of the old one. Time and infiltration have different units and starting values.~12 ÷ 30 × 100 = 40% යි. නව වේගය මුල් වේගයෙන් 60% යි. කාලය හා කාන්දු වේගය සඳහා ඒකක සහ මුල් අගයන් වෙනස්.',
      ),
      pick(
        'Test a solution~විසඳුම පරීක්ෂා කරමු',
        'How could you test whether keeping wheels in fixed lanes protects the rest of the soil?~රෝද ගමන නියමිත තීරුවලට සීමා කිරීමෙන් සෙසු පස රැකේදැයි පරීක්ෂා කරන්නේ කෙසේද?',
        [
          'Use work time alone~වැඩ කාලය පමණක් බලන්න',
          'Compare unrelated wet and dry fields~වෙනස් තෙත් හා වියළි බිම් සසඳන්න',
          'Compare wheel lanes and untrafficked strips with matching soil and starting moisture~සමාන පස හා මුල් තෙතමනය ඇති රෝද ගිය හා නොගිය තීරු සසඳන්න',
        ],
        2,
        'Repeat density and infiltration measurements on matched strips. Track work time too. This helps test whether traffic contributes to compaction while keeping the time saving.~සමාන තීරුවල පස් ඝනත්වය හා කාන්දු වේගය නැවත මනින්න. වැඩ කාලයත් සටහන් කරන්න. කාලය ඉතිරි කරගනිමින් යන්ත්‍ර ගමන පස තද වීමට බලපායිදැයි මෙසේ විමසිය හැකියි.',
      ),
    ),
  };
}
