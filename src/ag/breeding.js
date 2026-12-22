import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Grade 12, Agricultural Science Theory & Practice, pp. 43–44.
export const square = ['AA', 'Aa', 'Aa', 'aa'];
// Illustrative sequence of 40 draws with replacement, one of four cells per draw.
// Keeping the sequence fixed makes replay and scrubbing show the same sample.
export const draws = [
  1, 3, 0, 0, 2, 3, 1, 3, 2, 2, 3, 1, 2, 0, 1, 0, 3, 2, 0, 3, 0, 3, 2, 2, 1, 0, 3, 1, 1, 3, 3, 0, 1,
  3, 2, 1, 2, 0, 3, 2,
].map((i) => square[i]);
export const recessiveCount = (results) => results.filter((pair) => pair === 'aa').length;
export const expected = (draws.length * recessiveCount(square)) / square.length;
export const varieties = [
  { name: 'A', wet: 5, dry: 2 },
  { name: 'B', wet: 4, dry: 3.8 },
];
export const drop = ({ wet, dry }) => Number((wet - dry).toFixed(1));
export const jobs = [
  [
    'alleleDraw',
    '9.1',
    'Pair allele cards~ඇලීල කාඩ්පත් යුගල කරමු',
    'For Aa × aa, what is the chance of aa in one draw?~Aa × aa යුගලනයේදී එක් වාරයක aa ලැබීමේ සම්භාවිතාව කීයද?',
    '50%',
    '25%',
    '75%',
    'The aa parent always contributes a. The Aa parent contributes a half the time, so ½ × 1 = 50%.~aa ජනකයාගෙන් සැම විටම a ලැබේ. Aa ජනකයාගෙන් a ලැබීමේ සම්භාවිතාව ½ යි. එබැවින් ½ × 1 = 50% යි.',
  ],
  [
    'seasonYields',
    '9.2–9.3',
    'Compare varieties across seasons~කන්න දෙකක ප්‍රභේද සසඳමු',
    'Why conserve a local variety even if it yields less today?~දැනට අස්වැන්න අඩු දේශීය ප්‍රභේදයක් වුවත් රැකගන්නේ ඇයි?',
    'It may have useful traits such as drought tolerance~නියඟයට ඔරොත්තු දීම වැනි ගුණ තිබිය හැකියි',
    'Low yield guarantees drought tolerance~අඩු අස්වැන්නෙන් නියඟයට ඔරොත්තු දීම තහවුරු වේ',
    'All varieties have identical traits~සියලු ප්‍රභේදවල ලක්ෂණ එක සමානයි',
    'Yield measures just one trait. Keeping diverse varieties preserves options for future needs. Drought tolerance needs separate evidence.~අස්වැන්න එක් ලක්ෂණයක් පමණයි. විවිධ ප්‍රභේද රැකීමෙන් අනාගත අවශ්‍යතා සඳහා තේරීම් ඉතිරි වේ. නියඟයට ඔරොත්තු දීම වෙනම තහවුරු කළ යුතුයි.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => {
  const unit = agUnits[8],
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

export function breedingCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  return {
    alleleDraw: station(
      0,
      'Each Aa parent has two cards, A and a. Draw one from each pair and put both back before the next draw. In this model A is completely dominant. Only aa gives a white flower.~සෑම Aa ජනකයකුටම A හා a කාඩ්පත් දෙකක් ඇත. එක් යුගලයකින් එක බැගින් ගෙන ඊළඟ වාරයට පෙර නැවත තබන්න. මෙහි A පූර්ණ ප්‍රමුඛයි. සුදු මල් ලැබෙන්නේ aa වලට පමණයි.',
      pick(
        'Complete the square~වගුව පුරවමු',
        'In the highlighted cell the row gives a and the column gives A. Which pair goes here?~පාට කළ කොටුවට පේළියෙන් a ද තීරුවෙන් A ද ලැබේ. එහි ලියන යුගලය කුමක්ද?',
        ['AA', 'Aa', 'aa'],
        1,
        'Take one letter from each parent. Write the capital first. Two of the four equally likely cells give Aa, so the ratio AA ∶ Aa ∶ aa is 1 ∶ 2 ∶ 1.~ජනකයකුගෙන් එක අකුර බැගින් ගෙන ලොකු අකුර මුලින් ලියන්න. සමාන ඉඩක් ඇති කොටු හතරෙන් දෙකක Aa ලැබේ. AA ∶ Aa ∶ aa අනුපාතය 1 ∶ 2 ∶ 1 යි.',
      ),
      set(
        'Flower colour~මල් වර්ණය',
        'AA and Aa both give purple flowers. How many of the four cells give purple?~AA හා Aa දෙකෙන්ම දම් පැහැති මල් ලැබේ. කොටු හතරෙන් කීයක දම් පැහැති මල් ලැබේද?',
        0,
        4,
        1,
        0,
        '',
        square.length - recessiveCount(square),
        'One AA and two Aa cells give purple. The remaining aa cell gives white. The expected colour ratio is 3 purple to 1 white.~AA කොටුවෙන් හා Aa කොටු දෙකෙන් දම් පැහැති මල් ලැබේ. ඉතිරි aa කොටුවෙන් සුදු මල් ලැබේ. අපේක්ෂිත දම් හා සුදු අනුපාතය 3 ට 1 යි.',
      ),
      set(
        'Predict 40 draws~වාර 40ක අනාවැකිය',
        'One cell in four gives aa. Set the expected number of white flowers in 40 draws.~හතරෙන් එක් කොටුවක aa ඇත. වාර 40කදී අපේක්ෂිත සුදු මල් ගණන සකසන්න.',
        0,
        40,
        1,
        0,
        '',
        expected,
        'Each draw has a ¼ chance of aa. The expected count is 40 × ¼ = 10. Try counting the white discs in the next sample.~එක් වාරයක aa ලැබීමේ ඉඩ ¼ යි. අපේක්ෂිත ගණන 40 × ¼ = 10 යි. ඊළඟ නියැදියේ සුදු තැටි ගණන් කර බලන්න.',
      ),
      pick(
        'Read the sample~නියැදිය කියවමු',
        'This sample has 12 white discs in 40 draws. Why does that differ from the prediction of 10?~මේ නියැදියේ වාර 40කදී සුදු තැටි 12ක් ලැබුණා. එය අපේක්ෂිත 10ට වඩා වෙනස් ඇයි?',
        [
          'The two extra results must be removed~අමතර ප්‍රතිඵල දෙක ඉවත් කළ යුතුයි',
          'The chance of aa is now zero~දැන් aa ලැබීමේ ඉඩ ශුන්‍යයි',
          'Counts can vary by chance~අහඹු ලෙස ගණන වෙනස් විය හැකියි',
        ],
        2,
        '12 ÷ 40 = 30% in this sample. Replacing the cards keeps the chance at 25% for the next draw. Ten is an average over many sets of 40.~මෙම නියැදියේ 12 ÷ 40 = 30% යි. කාඩ්පත් නැවත තබන නිසා ඊළඟ වාරයේ ඉඩ 25% මයි. 10 යනු වාර 40 බැගින් වූ කාණ්ඩ රැසක සාමාන්‍යයයි.',
      ),
    ),
    seasonYields: station(
      1,
      'A farmer needs a reliable harvest in wet and dry seasons. Compare two varieties in tonnes per hectare, then decide where to conserve local seeds.~ගොවියකුට තෙත් හා වියළි කන්න දෙකේම ස්ථාවර අස්වැන්නක් අවශ්‍යයි. හෙක්ටයාරයකට ටොන්වලින් ප්‍රභේද දෙකක අස්වැන්න සසඳා දේශීය බීජ රැකගත හැකි තැනක් තෝරමු.',
      set(
        'Variety A~A ප්‍රභේදය',
        'A yields 5 t/ha in the wet season and 2 t/ha in the dry season. Set the drop in yield.~තෙත් කන්නයේ A හි අස්වැන්න 5 t/ha යි. වියළි කන්නයේ 2 t/ha යි. අස්වැන්නේ අඩුව සකසන්න.',
        0,
        varieties[0].wet,
        0.1,
        0,
        't/ha',
        drop(varieties[0]),
        'Subtract the dry yield from the wet yield. A loses 5 − 2 = 3 t/ha, or 60% of its wet-season yield.~තෙත් කන්නයේ අස්වැන්නෙන් වියළි කන්නයේ අස්වැන්න අඩු කරන්න. 5 − 2 = 3 t/ha යි. එය තෙත් කන්නයේ අස්වැන්නෙන් 60% යි.',
      ),
      set(
        'Variety B~B ප්‍රභේදය',
        'B yields 4 t/ha in the wet season and 3.8 t/ha in the dry season. Set its drop. Use + for steps of 0.1.~B හි තෙත් කන්නයේ අස්වැන්න 4 t/ha හා වියළි කන්නයේ 3.8 t/ha යි. අඩුව සකසන්න. 0.1 බැගින් වැඩි කිරීමට + ඔබන්න.',
        0,
        varieties[1].wet,
        0.1,
        0,
        't/ha',
        drop(varieties[1]),
        '4.0 − 3.8 = 0.2 t/ha. B loses only 5% of its wet-season yield. The small gap between the bars matters.~4.0 − 3.8 = 0.2 t/ha යි. B හි අඩුව තෙත් කන්නයේ අස්වැන්නෙන් 5% ක් පමණයි. තීරු දෙක අතර කුඩා වෙනස බලන්න.',
      ),
      mark(
        'Stability~ස්ථාවරත්වය',
        'Tap the variety with the smaller change in yield between these two seasons.~මේ කන්න දෙක අතර අස්වැන්නේ වෙනස අඩු ප්‍රභේදය තෝරන්න.',
        ['A · 5 → 2', 'B · 4 → 3.8'],
        1,
        'B changes by 0.2 t/ha while A changes by 3 t/ha. B is more stable here. Check more seasons and locations before making a general recommendation.~B හි වෙනස 0.2 t/ha යි. A හි වෙනස 3 t/ha යි. මෙහි B වඩා ස්ථාවරයි. පොදු නිර්දේශයකට පෙර තවත් කන්න හා ස්ථානවල දත්ත බලන්න.',
      ),
      mark(
        'Conserve diversity~විවිධත්වය රකිමු',
        'The original farm still grows a local variety. Where could you keep a backup outside its original environment (ex situ)?~මුල් ගොවිපොළේ දේශීය ප්‍රභේදයක් තවමත් වගා කරයි. මුල් පරිසරයෙන් පිටත අමතර බීජ තොගයක් රැකගැනීමට (පරස්ථානික සංරක්ෂණය) තෝරන්නේ කුමක්ද?',
        ['Original farm~මුල් ගොවිපොළ', 'Seed bank~බීජ බැංකුව'],
        1,
        'A seed bank keeps a sample away from its original site. Farmers who maintain that variety in its original setting also conserve it in situ. Both approaches protect diversity.~බීජ බැංකුවේ නියැදිය මුල් ස්ථානයෙන් පිටත රැකේ. ගොවීන් මුල් පරිසරයේම එම ප්‍රභේදය පවත්වා ගැනීම ස්වස්ථානික සංරක්ෂණයයි. ක්‍රම දෙකෙන්ම විවිධත්වය රැකේ.',
      ),
    ),
  };
}
