import { missions } from './course.js';
import { dial, tool, place } from './workshop.js';
import { cut, exam, means, rate, runs, saved, routeText } from './water-state.js';

const reading = (prompt, target, unit, hint, reason) => ({
  kind: 'reading',
  prompt,
  target,
  unit,
  hint,
  reason,
});
const labels = ['A', 'B', 'C'];
const valves = (start, target, prompt, hint, reason) => ({
  kind: 'switches',
  start,
  target,
  prompt,
  hint,
  reason,
  labels,
  names: (t) => [t('Supply', 'සැපයුම'), t('Tap', 'කරාමය'), t('Shower', 'ජල මල')],
  stateText: (open, t) => (open ? t('Open', 'විවෘතයි') : t('Closed', 'වසා ඇත')),
  status: routeText,
  describe: (v, t) =>
    labels
      .map((k, i) => k + ' ' + (v & (1 << i) ? t('open', 'විවෘතයි') : t('closed', 'වසා ඇත')))
      .join(' · '),
  retry: (v, goal, t) => {
    const changes = labels.flatMap((key, i) =>
      (v ^ goal) & (1 << i)
        ? [goal & (1 << i) ? t('Open ' + key, key + ' අරින්න') : t('Close ' + key, key + ' වසන්න')]
        : [],
    );
    return changes.join(' → ') || t('Check the valves.', 'කපාට පරීක්ෂා කරන්න.');
  },
});
const fit = {
  ...place(
    'Dry fit both marked runs. Select each gap on the model. / සලකුණු කළ නළ දෙක මැලියම් නොයොදා සවි කරන්න. ආකෘතියේ එක් එක් හිඩැස තෝරන්න.',
    2,
    'Connect the inlet to the riser and the tee to the tap. / ආදානය සිරස් නළයටත් ටී සන්ධිය කරාමයටත් සම්බන්ධ කරන්න.',
    'Each run needs its own pipe. Fit the remaining gap. / එක් එක් කොටසට වෙනම නළයක් අවශ්‍යයි. ඉතිරි හිඩැසට නළය සවි කරන්න.',
  ),
  pads: ['P', 'Q'],
  anchors: [
    [-1.04, 0.72, -0.65],
    [0.39, 1.53, -0.65],
  ],
};
const assembly = [
  tool(
    'The inlet is 25 mm. Which fitting connects it to the 20 mm pipe before the tee? / ආදානය 25 mm යි. ටී සන්ධියට පෙර එය 20 mm නළයට සම්බන්ධ කරන්නේ කුමකින්ද?',
    '25 → 20 mm reducer / 25 → 20 mm අවකරය|20 mm elbow / 20 mm වැලමිට|25 mm straight socket / 25 mm සෘජු සොකට්ටුව',
    'Compare the two end sizes. / දෙකෙළවර ප්‍රමාණ සසඳන්න.',
    'A reducer has two different end sizes. An elbow changes direction and an equal socket joins matching diameters. / අවකරයේ දෙකෙළවර ප්‍රමාණ වෙනස්ය. වැලමිට දිශාව වෙනස් කරයි. සමාන සොකට්ටුව එකම විෂ්කම්භයේ නළ යා කරයි.',
  ),
  dial(
    'Set the pipe length for the 350 mm clear gap. Each end seats 20 mm inside its socket. / 350 mm හිඩැසට නළයේ දිග සකසන්න. එක් කෙළවරක් සොකට්ටුව තුළට 20 mm යයි.',
    330,
    420,
    5,
    cut(350, 20),
    'mm',
    'Include both hidden ends. / සැඟවෙන කෙළවර දෙකම එකතු කරන්න.',
    'The clear gap excludes both sockets. Add 20 mm at each end. 350 + 20 + 20 = 390 mm. / හිඩැසට සොකට්ටු තුළ දිග ඇතුළත් නැත. දෙපසටම 20 mm බැගින් එකතු කරන්න. 350 + 20 + 20 = 390 mm.',
  ),
  tool(
    'Which preparation lets you check the fit on the virtual board? / ආකෘතියේ සවි වීම පරීක්ෂා කිරීමට නළය සකසන්නේ කෙසේද?',
    'Square ends, remove burrs and mark depths / කෙළවර සෘජුකෝණී කර රළු දාර ඉවත් කර ගැඹුර ලකුණු කරන්න|Leave the burrs / රළු දාර තබන්න|Mark only the midpoint / මැද පමණක් ලකුණු කරන්න',
    'How will you check the hidden ends? / සැඟවෙන කෙළවර පරීක්ෂා කරන්නේ කෙසේද?',
    'A square, smooth end seats evenly. Depth marks at both mouths reveal incomplete insertion. / සුමට සෘජුකෝණී අගක් ඒකාකාරව සවි වේ. දෙපස ලකුණු මඟින් නළය ප්‍රමාණවත් ගැඹුරට ගොස් ඇත්දැයි පෙනේ.',
  ),
  fit,
  tool(
    'The depth mark is 5 mm outside the socket mouth. What should you do before the teacher tests the rig? / ගැඹුරු සලකුණ සොකට් කටට 5 mm පිටතින් ඇත. ගුරුතුමා පරීක්ෂා කිරීමට පෙර කළ යුත්තේ කුමක්ද?',
    'Reseat, align and support the pipe / නළය නැවත ඇතුළු කර පෙළගස්වා ආධාරක දෙන්න|Move the mark / සලකුණ මාරු කරන්න|Accept the gap / හිඩැස එලෙසම තබන්න',
    'Compare the mark with the socket edge. / සලකුණ සොකට් දාරය සමඟ සසඳන්න.',
    'Only 15 of 20 mm is engaged. Recheck the dry fit. The instructor handles permanent joints, curing and testing. / 20 mm න් ඇතුළු වී ඇත්තේ 15 mm යි. වියළි සවිකිරීම නැවත බලන්න. ස්ථිර සන්ධි සෑදීම, වියළීම හා පරීක්ෂාව ගුරුවරයා සතුය.',
  ),
  valves(
    0,
    3,
    'The teacher has approved the simulated test. Send water to the tap only. / ගුරුවරයා ආදර්ශ පරීක්ෂාව අනුමත කළා. කරාමයට පමණක් ජලය යවන්න.',
    'Follow the supply through A to the lower outlet. / A හරහා පහළ පිටවුමට යන මඟ බලන්න.',
    'A feeds both branches. Open B to feed the tap and leave C closed to keep the shower dry. / A ශාඛා දෙකටම ජලය දෙයි. කරාමයට B ඇර ජල මලට යන C වසා තබන්න.',
  ),
  valves(
    3,
    5,
    'Switch from the tap to the shower only. / කරාමය වෙනුවට ජල මලට පමණක් ජලය දෙන්න.',
    'Keep the supply open and swap branches. / සැපයුම විවෘතව තබා ශාඛා මාරු කරන්න.',
    'A must stay open. Closing B stops the tap and opening C feeds the shower. / A විවෘතව තබන්න. B වැසීමෙන් කරාමය නවතී. C ඇරීමෙන් ජල මලට ජලය යයි.',
  ),
  valves(
    7,
    6,
    'A leak appears at the tee. Isolate both branches using just one valve. / ටී සන්ධියේ කාන්දුවක් ඇත. එක් කපාටයකින් ශාඛා දෙකේම සැපයුම නවතන්න.',
    'Look upstream of the tee. / ටී සන්ධියට පෙර කොටස බලන්න.',
    'A is before the split. Closing it cuts the supply to the tee and both outlets. B and C are downstream. / A බෙදීමට පෙර ඇත. එය වැසූ විට ටී සන්ධියට හා පිටවුම් දෙකටම සැපයුම නවතී. B හා C ඇත්තේ බෙදීමෙන් පසුවයි.',
  ),
];
const timeTrial = (i) =>
  dial(
    `Setting ${i + 1}. Slide the timer until the vessel holds exactly 1.50 L. / සැකසුම ${i + 1}. බඳුනේ හරියටම 1.50 L වන තෙක් කාලය සකසන්න.`,
    0,
    i ? 30 : 20,
    0.5,
    runs[i][0],
    's',
    'Match the blue surface to the gold line. / නිල් ජල මට්ටම රන් ඉරට ගළපන්න.',
    `The surface reaches 1.50 L at ${runs[i][0]} s. Earlier readings collect less and later readings collect more. / ජල මට්ටම 1.50 L වන්නේ ${runs[i][0]} s දීයි. ඊට පෙර පරිමාව අඩුයි. ඉන්පසු වැඩියි.`,
  );
const flow = [
  timeTrial(0),
  reading(
    'You collected 1.50 L in 15 s. Find the flow in litres per minute. / 15 s දී 1.50 L ලැබුණි. මිනිත්තුවකට ලීටර ගණන සොයන්න.',
    rate(15),
    'L/min',
    'How many 15 s intervals fit in a minute? / මිනිත්තුවක තත්පර 15 ක කාල කොටස් කීයක් තිබේද?',
    '1.50 ÷ 15 = 0.10 L/s. Multiply by 60 to get 6 L/min. / 1.50 ÷ 15 = 0.10 L/s. 60 න් ගුණ කළ විට 6 L/min ලැබේ.',
  ),
  timeTrial(1),
  reading(
    'At setting 2 the same volume takes 22.5 s. Find the new flow. / දෙවන සැකසුමේ එම පරිමාවට 22.5 s ගත වේ. නව ප්‍රවාහ ශීඝ්‍රතාව සොයන්න.',
    rate(22.5),
    'L/min',
    'Use volume × 60 ÷ seconds. / පරිමාව × 60 ÷ තත්පර ගණන ගන්න.',
    '1.50 × 60 ÷ 22.5 = 4 L/min. A longer fill time for the same volume means a lower flow. / 1.50 × 60 ÷ 22.5 = 4 L/min. එකම පරිමාවට වැඩි කාලයක් ගත වීමෙන් අඩු ප්‍රවාහයක් පෙන්වයි.',
  ),
  reading(
    'The repeat runs are in the log. Find the mean of the two flow rates for setting 1. / නැවත කළ මිනුම් වගුවේ ඇත. පළමු සැකසුමේ ප්‍රවාහ ශීඝ්‍රතා දෙකේ මධ්‍යන්‍යය සොයන්න.',
    means[0],
    'L/min',
    'Calculate each rate before averaging. / මධ්‍යන්‍යයට පෙර එක් එක් ශීඝ්‍රතාව සොයන්න.',
    '90 ÷ 18 = 5 L/min on the repeat. The mean rate is (6 + 5) ÷ 2 = 5.5 L/min. / නැවත මැනීමේදී 90 ÷ 18 = 5 L/min. මධ්‍යන්‍යය (6 + 5) ÷ 2 = 5.5 L/min.',
  ),
  reading(
    'Find the mean rate for setting 2. Both trials collected 1.50 L. / දෙවන සැකසුමේ මධ්‍යන්‍ය ශීඝ්‍රතාව සොයන්න. වාර දෙකේම 1.50 L එකතු කළා.',
    means[1],
    'L/min',
    'Convert the 30 s repeat to litres per minute. / තත්පර 30 මිනුම මිනිත්තුවකට ලීටර බවට හරවන්න.',
    '90 ÷ 30 = 3 L/min. Average the rates to get (4 + 3) ÷ 2 = 3.5 L/min. / 90 ÷ 30 = 3 L/min. ශීඝ්‍රතා දෙකේ මධ්‍යන්‍යය (4 + 3) ÷ 2 = 3.5 L/min.',
  ),
  reading(
    'Using the two mean rates, how many litres does setting 2 save in five minutes? / මධ්‍යන්‍ය ශීඝ්‍රතා අනුව දෙවන සැකසුමෙන් මිනිත්තු පහකදී ලීටර කීයක් ඉතිරි වේද?',
    saved(5),
    'L',
    'Multiply the difference in rates by time. / ශීඝ්‍රතා වෙනස කාලයෙන් ගුණ කරන්න.',
    'Each minute saves 5.5 − 3.5 = 2 L. In five minutes that is 2 × 5 = 10 L. / මිනිත්තුවකට 5.5 − 3.5 = 2 L ඉතිරි වේ. මිනිත්තු පහට 2 × 5 = 10 L.',
  ),
  // Picture cards only. https://www.epa.gov/hw/household-hazardous-waste-hhw
  tool(
    'Sort the picture cards. Where do clean collected water and waste solvent belong, respectively? / පින්තූර කාඩ් වෙන් කරන්න. එකතු කළ පිරිසිදු ජලය හා ඉවතලන ද්‍රාවකය පිළිවෙළින් යවන්නේ කොතැනටද?',
    'Reuse on rig · approved special collection / නැවත භාවිතය · අනුමත විශේෂ එකතුව|Both to the drain / දෙකම කාණුවට|Both to ordinary recycling / දෙකම සාමාන්‍ය ප්‍රතිචක්‍රීකරණයට',
    'Which card requires a special collection route? / විශේෂ එකතුවකට යැවිය යුත්තේ කුමන කාඩ්පතද?',
    'Reuse the clean water in the model. Solvent can pollute water. Ask the teacher for the approved special collection route. / පිරිසිදු ජලය ආකෘතියේ නැවත භාවිත කරන්න. ද්‍රාවකයෙන් ජලය දූෂණය විය හැක. අනුමත විශේෂ එකතු කිරීම ගැන ගුරුවරයාගෙන් අසන්න.',
  ),
];
const mock = [
  tool(
    'Station H. What does the gap on the schedule measure? / H ස්ථානය. වගුවේ හිඩැස ලෙස මැන ඇත්තේ කුමක්ද?',
    'Between socket mouths / සොකට් කටවල් අතර|Between fitting centres / සන්ධි මධ්‍ය අතර|Full length including insertions / ඇතුළු වන කොටස් සහිත මුළු දිග',
    'Look for the two inner edges. / ඇතුළත දාර දෙක බලන්න.',
    'Each gap starts and ends at a socket mouth. The two hidden lengths must still be added. / හිඩැස මනින්නේ සොකට් කටවල් අතරයි. සැඟවෙන දිග දෙක තවම එකතු කළ යුතුයි.',
  ),
  ...exam.map((target, i) => {
    const run = i ? 'Q' : 'P',
      gap = target - 36;
    return reading(
      `Run ${run} spans ${gap} mm. Each end enters 18 mm. Enter its cut length. / ${run} හිඩැස ${gap} mm යි. එක් අගක් 18 mm බැගින් ඇතුළු වේ. කැපුම් දිග දෙන්න.`,
      target,
      'mm',
      'Count the two ends of this run. / මෙම නළයේ අග දෙක ගණන් කරන්න.',
      `${run} needs two insertions. ${gap} + 2 × 18 = ${target} mm. / ${run} නළයේ අග දෙකම ඇතුළු වේ. ${gap} + 2 × 18 = ${target} mm.`,
    );
  }),
  reading(
    'How much stock is needed for both runs before waste? / අපතේ යන ප්‍රමාණය හැර නළ දෙකට අවශ්‍ය මුළු දිග කොපමණද?',
    exam[0] + exam[1],
    'mm',
    'Add the two cut lengths. / කැපුම් දිග දෙක එකතු කරන්න.',
    '306 + 446 = 752 mm. All four insertions are already included. / 306 + 446 = 752 mm. ඇතුළු වන අග හතරම දැනටමත් ගණනය කර ඇත.',
  ),
  fit,
  valves(
    7,
    6,
    'Dry trace. Leave both outlet controls open and shut off their common supply. / වියළි ආකෘතියේ පිටවුම් දෙකම විවෘතව තබා පොදු සැපයුම වසන්න.',
    'Find the valve before the tee. / ටී සන්ධියට පෙර කපාටය සොයන්න.',
    'Only A lies on both routes. Close A and leave B and C open to demonstrate isolation. / මාර්ග දෙකේම ඇත්තේ A පමණි. සැපයුම වෙන් කිරීමට A වසා B හා C විවෘතව තබන්න.',
  ),
  tool(
    'If the supply is restored and only C is closed, which outlet can receive water? / සැපයුම නැවත දී C පමණක් වැසුවහොත් ජලය ලැබිය හැක්කේ කුමන පිටවුමටද?',
    'Tap only / කරාමය පමණි|Shower only / ජල මල පමණි|Neither / දෙකටම නැත',
    'Trace each path from the tee. / ටී සන්ධියේ සිට එක් එක් මඟ බලන්න.',
    'A and B give the tap a complete path. C blocks only the shower branch. / A හා B හරහා කරාමයට මාර්ගය විවෘතයි. C අවහිර කරන්නේ ජල මලට යන ශාඛාව පමණි.',
  ),
];
export const waterJobs = missions
  .filter((m) => m.zone === 11)
  .map((m) => {
    const common = {
      ...m,
      actions: m.kind === 'exam' ? mock : assembly,
      theorySi:
        'නළයේ කැපුම් දිගට සොකට් කටවල් අතර හිඩැසත් දෙපස ඇතුළු වන දිගත් එකතු කරන්න. ටී සන්ධියෙන් සැපයුම මාර්ග දෙකකට බෙදේ.',
      example:
        'A 200 mm clear gap with 15 mm at each end needs a 230 mm pipe. / 200 mm හිඩැසකට එක් අගක් 15 mm බැගින් ඇතුළු වේ නම් 230 mm නළයක් අවශ්‍යයි.',
    };
    if (m.kind === 'skill')
      return {
        ...m,
        actions: flow,
        si: 'ප්‍රවාහය මැන අපද්‍රව්‍ය වෙන් කිරීම',
        why: 'Time a fixed volume at two settings. Convert each trial to litres per minute before averaging the rates.',
        theorySi:
          'සැකසුම් දෙකකදී එකම පරිමාවක් ලැබෙන කාලය මනින්න. මධ්‍යන්‍යයට පෙර එක් එක් ශීඝ්‍රතාව මිනිත්තුවකට ලීටරවලට හරවන්න.',
        example:
          'A litre in 12 seconds means five litres per minute. / තත්පර 12 කදී ලීටරයක් ලැබේ නම් මිනිත්තුවකට ලීටර පහක් ලැබේ.',
      };
    return m.kind === 'exam' ? { ...common, si: 'ජල සම්බන්ධතාව' } : common;
  });
