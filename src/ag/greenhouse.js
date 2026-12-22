import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Grade 12, lesson 42. The guide gives two observations, not a cooling curve.
export const before = { inside: 36, outside: 30 };
export const after = { inside: 32, outside: 30 };
export const gap = (reading) => reading.inside - reading.outside;
export const reduction = gap(before) - gap(after);

const unit = agUnits[9];
export const jobs = [
  {
    id: 'roofVent',
    topic: '10.1–10.2',
    name: 'Cool a greenhouse~වගා ගෘහය සිසිල් කරමු',
    grade: unit.grade,
    page: unit.first,
    code: String(unit.first - agUnits[0].first + 1),
    zone: 0,
    check: {
      prompt:
        'Why could too much shade slow crop growth even if it cools the house?~අධික සෙවණ නිසා ගෘහය සිසිල් වුවත් බෝග වර්ධනය අඩු විය හැක්කේ ඇයි?',
      options: [
        'Less light reaches the leaves for photosynthesis~ප්‍රභාසංස්ලේෂණයට පත්‍රවලට ලැබෙන ආලෝකය අඩු වේ',
        'Shade always stops air exchange~සෙවණ නිසා සෑම විටම වායු හුවමාරුව නවතී',
        'Cooler leaves never need light~සිසිල් පත්‍රවලට ආලෝකය අවශ්‍ය නැත',
      ],
      reason:
        'Shade reduces incoming sunlight. Too much can limit photosynthesis, so consider the light needs of the crop as well as the temperature.~සෙවණෙන් ඇතුළට එන හිරු එළිය අඩු වේ. අධික සෙවණින් ප්‍රභාසංස්ලේෂණය සීමා විය හැකි නිසා උෂ්ණත්වය සමඟ බෝගයට අවශ්‍ය ආලෝකයත් සලකන්න.',
    },
  },
];

export function greenhouseCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const steps = [
    {
      ...pick(
        'Place the sensors~උෂ්ණත්වමාන තබමු',
        'Compare air inside and outside at the same time. How should you place the thermometers?~එකම වේලාවේ ඇතුළත හා පිටත වායු උෂ්ණත්ව සසඳන්න. උෂ්ණත්වමාන තැබිය යුත්තේ කෙසේද?',
        [
          'Leave one in direct sun~එකක් සෘජු හිරු එළියේ තබන්න',
          'Shield both from direct sun at the same height~දෙකම එකම උසින් සෘජු හිරු එළියෙන් ආවරණය කරන්න',
          'Put one on the ground and one near the roof~එකක් බිමත් අනෙක වහලය අසලත් තබන්න',
        ],
        1,
        'Direct sunlight can heat the instrument itself. The white slats block direct sun but let air through. Match the heights so height does not distort the comparison.~සෘජු හිරු එළියෙන් උපකරණයම රත් විය හැකියි. සුදු පටි හිරු එළිය අවහිර කළත් වාතයට ගමන් කළ හැකියි. උසෙහි බලපෑම අඩු කිරීමට දෙකම එකම උසින් තබන්න.',
      ),
      animateAnswer: true,
    },
    set(
      'Before ventilation~වාතාශ්‍රයට පෙර',
      'Inside is 36 °C and outside is 30 °C. How much warmer is the air inside? Set the difference.~ඇතුළත 36 °C හා පිටත 30 °C යි. ඇතුළත වාතය පිටතට වඩා කොපමණ උණුසුම්ද? වෙනස සකසන්න.',
      0,
      10,
      1,
      0,
      '°C',
      gap(before),
      'Subtract the outside reading from the inside reading. 36 − 30 = 6 °C. Sunlight brings energy in, and limited air exchange lets heat build up.~ඇතුළත අගයෙන් පිටත අගය අඩු කරන්න. 36 − 30 = 6 °C යි. හිරු එළියෙන් ශක්තිය ලැබෙන අතර වායු හුවමාරුව අඩු විට තාපය රැඳේ.',
    ),
    set(
      'Roof vent~වහලයේ කවුළුව',
      'Slide the roof vent fully open to reveal the second reading. Watch where the warm air leaves.~දෙවැනි පාඨාංකය බලන්න වහලයේ කවුළුව සම්පූර්ණයෙන් විවෘත කරන්න. උණුසුම් වාතය පිටවන තැන බලන්න.',
      0,
      100,
      5,
      0,
      '%',
      100,
      'Warm air escapes at the roof as cooler air enters below. After ventilation the example readings are 32 °C inside and 30 °C outside. The slider shows vent position only.~උණුසුම් වාතය වහලයෙන් පිටවන අතර පහළින් සිසිල් වාතය ඇතුළු වේ. වාතාශ්‍රයෙන් පසු උදාහරණයේ ඇතුළත 32 °C හා පිටත 30 °C යි. ප්‍රතිශතයෙන් දැක්වෙන්නේ කවුළුව විවෘත වූ ප්‍රමාණය පමණයි.',
    ),
    set(
      'Measure again~නැවත මනිමු',
      'After ventilation, the two thermometers show 32 °C and 30 °C. Set the new inside–outside difference.~වාතාශ්‍රයෙන් පසු උෂ්ණත්වමාන දෙකේ පාඨාංක 32 °C හා 30 °C යි. දැන් ඇතුළත හා පිටත අතර වෙනස සකසන්න.',
      0,
      10,
      1,
      0,
      '°C',
      gap(after),
      '32 − 30 = 2 °C. The greenhouse has cooled but the air inside is still warmer than the air outside.~32 − 30 = 2 °C යි. ගෘහය සිසිල් වී තිබුණත් ඇතුළත වාතය තවමත් පිටතට වඩා උණුසුම්.',
    ),
    set(
      'Compare the gaps~වෙනස්කම් සසඳමු',
      'The temperature gap fell from 6 °C to 2 °C. By how much did it shrink?~උෂ්ණත්ව වෙනස 6 °C සිට 2 °C දක්වා අඩු වුණා. එම අඩුව කොපමණද?',
      0,
      10,
      1,
      0,
      '°C',
      reduction,
      'The gap shrank by 6 − 2 = 4 °C. The remaining gap is 2 °C. Since it stayed at 30 °C outside, the inside temperature also fell by 4 °C.~වෙනස අඩු වූයේ 6 − 2 = 4 °C කින්. ඉතිරි වෙනස 2 °C යි. පිටත උෂ්ණත්වය 30 °C ලෙසම පැවති නිසා ඇතුළත උෂ්ණත්වයත් 4 °C කින් අඩු වුණා.',
    ),
  ];
  return {
    roofVent: lesson(
      jobs[0].name,
      'Sunlight warms a covered crop. Can ventilation bring the air temperature closer to the outside reading? Place the two sensors, measure the gap and open the roof vent.~හිරු එළියෙන් වගා ගෘහය උණුසුම් වේ. වාතාශ්‍රයෙන් ඇතුළත උෂ්ණත්වය පිටත අගයට සමීප කළ හැකිද? උෂ්ණත්වමාන දෙක තබා වෙනස මැන වහලයේ කවුළුව විවෘත කරමු.',
      steps,
      steps.map((_, i) => i),
    ),
  };
}
