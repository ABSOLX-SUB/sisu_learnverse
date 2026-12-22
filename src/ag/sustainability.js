import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';
import { sustainabilityBank } from './sustainability-quiz.js';

// AG Theory & Practice, Grade 13, pp. 80–81.
const unit = agUnits[16];
export const farms = [
  { kg: 1000, water: 50 },
  { kg: 900, water: 36 },
];
export const efficiency = ({ kg, water }) => kg / water;
// Illustrative resource budgets per plot for this planning game only.
export const crops = {
  maize: { name: 'Maize~බඩඉරිඟු', water: 18, hours: 4 },
  bean: { name: 'Beans~බෝංචි', water: 12, hours: 6 },
  cabbage: { name: 'Cabbage~ගෝවා', water: 24, hours: 10 },
};
export const firstSeason = ['maize', 'bean'];
export const plans = [
  [
    ['maize', 'cabbage'],
    ['bean', 'maize'],
    ['bean', 'cabbage'],
  ],
  [
    ['bean', 'maize'],
    ['cabbage', 'maize'],
    ['cabbage', 'bean'],
  ],
];
export const rotation = [firstSeason, plans[0][2], plans[1][1]];
export function budget(pair) {
  const [a, b] = pair.map((key) => crops[key]);
  return { water: a.water + b.water, hours: a.hours + b.hours };
}
export const jobs = [
  ['waterAudit', '17.1', 'Compare two farms~ගොවිපොළ දෙකක් සසඳමු'],
  ['rotationPlan', '17.2', 'Plan three growing seasons~කන්න තුනක් සැලසුම් කරමු'],
].map(([id, topic, name], i) => {
  const [prompt, a, b, c, reason] = sustainabilityBank[id].check;
  return {
    id,
    topic,
    name,
    grade: unit.grade,
    page: unit.first + i,
    code: String(unit.first + i - agUnits[0].first + 1),
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  };
});
export function sustainabilityCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const activity = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, i) => i),
    );
  const [a, b] = farms,
    rate = efficiency(a),
    target = b.kg / rate;
  const plan = (label, prompt, answer, why) =>
    set(label, prompt, 1, 3, 1, 1, t('· plan', '· සැලැස්ම'), answer, why);
  const costs = budget(rotation[2]);
  return {
    waterAudit: activity(
      0,
      'Farm A harvested 1,000 kg with 50 m³ of water. Farm B harvested 900 kg with 36 m³. Compare the harvest from one cubic metre, then decide what else you need to know.~A ගොවිපොළ ජලය 50 m³ භාවිත කර 1,000 kg ද, B ගොවිපොළ 36 m³ භාවිත කර 900 kg ද ලබා ගත්තා. ජලය ඝන මීටරයකින් ලැබෙන ඵලය සසඳා තවත් අවශ්‍ය දත්ත හඳුනාගන්න.',
      set(
        'Farm A~ගොවිපොළ A',
        'How many kilograms did A harvest per cubic metre of water?~A හි ජලය ඝන මීටරයකට ලැබුණු ඵලය කිලෝ කීයද?',
        0,
        40,
        1,
        0,
        'kg/m³',
        rate,
        'Divide the harvest by the water used. 1,000 ÷ 50 = 20 kg/m³. The gold bar shows your estimate.~අස්වැන්න භාවිත කළ ජල පරිමාවෙන් බෙදන්න. 1,000 ÷ 50 = 20 kg/m³ යි. රන් පැහැ තීරුවෙන් ඔබේ අගය දැක්වේ.',
      ),
      set(
        'Farm B~ගොවිපොළ B',
        'Use the same calculation for B. What is its harvest per cubic metre?~එම ක්‍රමයෙන්ම B හි ජලය ඝන මීටරයකට ලැබුණු ඵලය සොයන්න.',
        0,
        40,
        1,
        0,
        'kg/m³',
        efficiency(b),
        '900 ÷ 36 = 25 kg/m³. That is 5 kg more per cubic metre than on farm A.~900 ÷ 36 = 25 kg/m³ යි. ජලය ඝන මීටරයකට A ට වඩා 5 kg වැඩියෙන් ලැබුණා.',
      ),
      mark(
        'Compare~සසඳමු',
        'Select the farm with higher water productivity, even though its total harvest was smaller.~මුළු අස්වැන්න අඩු වුවත් ජල ඵලදායිතාව වැඩි ගොවිපොළ තෝරන්න.',
        ['A', 'B'],
        1,
        'B produced 25 kg/m³ and A produced 20 kg/m³. The tank shows total water use and the gold bar shows output per cubic metre.~B හි 25 kg/m³ යි. A හි 20 kg/m³ යි. ටැංකියෙන් මුළු ජල පරිමාවත් රන් තීරුවෙන් ඝන මීටරයක ඵලයත් පෙන්වයි.',
      ),
      set(
        'Match A~A ට සමාන කරමු',
        'Keep B’s harvest at 900 kg. Adjust its water use until its productivity matches A at 20 kg/m³.~B හි අස්වැන්න 900 kg ලෙස තබා ගන්න. එහි ජල පරිමාව වෙනස් කර A හි 20 kg/m³ අගයට සමාන කරන්න.',
        30,
        60,
        1,
        b.water,
        'm³',
        target,
        '900 ÷ 20 = 45 m³. With the same harvest, using more water lowers productivity. This example assumes a fixed yield.~900 ÷ 20 = 45 m³ යි. අස්වැන්න නොවෙනස්ව වැඩි ජලයක් යෙදූ විට ජල ඵලදායිතාව අඩු වේ. මෙය සැසඳීමක් පමණයි.',
      ),
      pick(
        'Evidence~සාක්ෂි',
        'Return to the original records. Which set of observations would help judge sustainability across several years?~මුල් වාර්තා බලන්න. වසර කිහිපයක තිරසර බව ඇගයීමට අවශ්‍ය නිරීක්ෂණ කාණ්ඩය කුමක්ද?',
        [
          'Only the largest harvest~වැඩිම අස්වැන්න පමණයි',
          'Only the amount of water~ජල ප්‍රමාණය පමණයි',
          'Net income, soil condition and working conditions~ශුද්ධ ආදායම, පසේ තත්ත්වය හා වැඩ කරන තත්ත්වයන්',
        ],
        2,
        'Compare income after costs, soil changes and workers’ conditions. Rain and prices can make one season unusual, so one ratio cannot settle the decision.~වියදම් අඩු කළ ආදායම, පසේ වෙනස්කම් හා සේවකයන්ගේ වැඩ තත්ත්වයන් සසඳන්න. වැසි හා මිල වෙනස් වීමෙන් එක් කන්නයක් විශේෂ විය හැකි නිසා එක් අනුපාතයක් පමණක් ප්‍රමාණවත් නැහැ.',
      ),
    ),
    rotationPlan: activity(
      1,
      'Start with maize on A and beans on B. Try three plans per season. Grow each crop once on each plot over three seasons. Water and labour figures are sample budgets for this game.~A හි බඩඉරිඟු හා B හි බෝංචි සමඟ අරඹන්න. කන්නයකට සැලසුම් තුනක් අත්හදා බලන්න. කන්න තුනේදී සෑම බෝගයක්ම සෑම බිමකම එක් වරක් වගා කරන්න. ජල හා ශ්‍රම අගයන් ක්‍රීඩාවේ ආදර්ශ දත්තයි.',
      plan(
        'Season 2~කන්නය 2',
        'Try plans 1–3. The market needs cabbage this season. Change the crop on both plots. The ↺ symbol marks a repeat. Which plan works?~සැලසුම් 1–3 බලන්න. මේ කන්නයේ වෙළෙඳපොළට ගෝවා අවශ්‍යයි. බිම් දෙකේම බෝගය වෙනස් කරන්න. ↺ ලකුණෙන් නැවත යෙදූ බෝගයක් දැක්වේ. සුදුසු සැලැස්ම කුමක්ද?',
        3,
        'Plan 3 gives A beans and B cabbage. Plan 1 repeats maize on A. Plan 2 leaves out cabbage.~සැලැස්ම 3 අනුව A හි බෝංචිත් B හි ගෝවාත් යොදයි. 1 හි A ට නැවත බඩඉරිඟු යොදයි. 2 හි ගෝවා නැහැ.',
      ),
      plan(
        'Season 3~කන්නය 3',
        'Read each plot’s column. Choose the plan that gives both plots all three crops without repeating one.~එක් එක් බිමේ තීරුව කියවන්න. බිම් දෙකටම එකම බෝගය නැවත නොයොදා බෝග තුනම ලැබෙන සැලැස්ම තෝරන්න.',
        2,
        'Plan 2 completes A with cabbage and B with maize. Changing crop families can interrupt the life cycles of some crop-specific pests.~සැලැස්ම 2 අනුව A හි ගෝවාත් B හි බඩඉරිඟුත් යොදයි. බෝග කුල මාරු කිරීමෙන් ඇතැම් බෝගවලට විශේෂිත පළිබෝධවල ජීවන චක්‍රය බිඳිය හැකියි.',
      ),
      set(
        'Water budget~ජල අවශ්‍යතාව',
        'For season 3, add the two sample water requirements. How many cubic metres are needed in total?~තුන්වන කන්නයේ බිම් දෙකේ ආදර්ශ ජල අවශ්‍යතා එකතු කරන්න. මුළු ඝන මීටර ගණන කීයද?',
        0,
        60,
        1,
        0,
        'm³',
        costs.water,
        'Cabbage needs 24 m³ and maize needs 18 m³ in this plan. Together they need 24 + 18 = 42 m³.~මේ සැලැස්මේ ගෝවා සඳහා 24 m³ හා බඩඉරිඟු සඳහා 18 m³ අවශ්‍යයි. එකතුව 24 + 18 = 42 m³ යි.',
      ),
      set(
        'Labour budget~ශ්‍රම අවශ්‍යතාව',
        'One worker handles both plots in season 3. How many hours of work does the plan need?~තුන්වන කන්නයේ බිම් දෙකේම වැඩ කරන්නේ එක් අයෙක්. මුළු වැඩ පැය ගණන කීයද?',
        0,
        24,
        1,
        0,
        t('h', 'පැය'),
        costs.hours,
        '10 hours on A plus 4 on B gives 14 worker-hours. A 12-hour budget would leave a 2-hour gap.~A හි පැය 10 හා B හි පැය 4 එකතුව ශ්‍රම පැය 14 යි. පැය 12 ක් පමණක් තිබුණොත් පැය 2 ක් අඩුයි.',
      ),
      pick(
        'Reuse~නැවත භාවිතය',
        'After harvest, which plan reuses suitable crop residues and keeps soil covered?~අස්වැන්න නෙළූ පසු සුදුසු බෝග අවශේෂ නැවත භාවිත කර පස ආවරණය කරන ක්‍රමය කුමක්ද?',
        [
          'Leave bare soil~පස හිස්ව තබන්න',
          'Use the residues as mulch~අවශේෂ වසුනක් ලෙස යොදන්න',
          'Remove every residue~සියලු අවශේෂ ඉවත් කරන්න',
        ],
        1,
        'A layer of suitable residues covers the soil. As it decomposes, it returns organic matter to the plot.~සුදුසු අවශේෂ තට්ටුවක් පස ආවරණය කරනවා. එය දිරන විට කාබනික ද්‍රව්‍ය නැවත පසට ලැබෙනවා.',
      ),
      pick(
        'Tree spacing~ගස් අතර පරතරය',
        'Suppose trees are added along the field. What should guide their spacing?~බිම අසල ගස් එකතු කළොත් ඒවා අතර පරතරය තීරණය කිරීමට සලකා බැලිය යුත්තේ කුමක්ද?',
        [
          'Only the number of trees~ගස් ගණන පමණයි',
          'Only the value of the wood~දැවයේ වටිනාකම පමණයි',
          'Crop light and water needs alongside tree benefits~ගස්වල ප්‍රතිලාභ සමඟ බෝගයට අවශ්‍ය ආලෝකය හා ජලය',
        ],
        2,
        'Trees can provide cover and income. Leave room for the crop because too much shade and competition for water can reduce its yield.~ගස්වලින් ආවරණය හා ආදායම ලැබිය හැකියි. අධික සෙවණ හා ජලයට ඇති තරගය නිසා ඵලය අඩු විය හැකි බැවින් බෝගයට ඉඩ දෙන්න.',
      ),
    ),
  };
}
