import { lessonTools } from '../bst/lesson-tools.js';
import { agUnits } from './guide.js';

// Grade 12, Agricultural Science Theory & Practice, pp. 46–47.
export const applied = 200;
export const drainage = [80, 140];
export const retained = drainage.map((out) => applied - out);
const unit = agUnits[10];
export const jobs = [
  [
    'nutrientLoop',
    '11.1–11.2',
    'Trace the nutrient solution~පෝෂක ද්‍රාවණයේ ගමන් මඟ සොයමු',
    'Two solutions have the same EC. Does that prove that their nutrient proportions match?~ද්‍රාවණ දෙකක EC එක සමානයි. එයින් පෝෂක අනුපාත සමාන බව තහවුරු වේද?',
    'No. Different ion mixtures can give the same EC~නැහැ. වෙනස් අයන මිශ්‍රණවල EC සමාන විය හැකියි',
    'Yes. EC identifies every ion~ඔව්. EC මගින් එක් එක් අයනය හඳුනාගනී',
    'Yes. Equal EC means equal pH~ඔව්. EC සමාන නම් pH ද සමානයි',
    'EC measures how well the solution conducts electricity. It cannot identify each dissolved ion. Check the records for the two mixtures.~EC මගින් ද්‍රාවණයේ විද්‍යුත් සන්නායකතාව මනියි. එයින් එක් එක් ද්‍රාවිත අයනය හඳුනාගත නොහැකියි. මිශ්‍රණ දෙකේ වාර්තා බලන්න.',
  ],
  [
    'drainageTrial',
    '11.3',
    'Compare two growing media~වගා මාධ්‍ය දෙකක් සසඳමු',
    'Is the medium that holds the most water always the best choice?~වැඩිම ජලය රඳවන මාධ්‍යය සෑම විටම හොඳම තේරීමද?',
    'No. Roots also need air for respiration~නැහැ. මුල්වල ශ්වසනයට වාතයත් අවශ්‍යයි',
    'Yes. Roots need only water~ඔව්. මුල්වලට අවශ්‍ය ජලය පමණයි',
    'Yes. More water always means more air~ඔව්. ජලය වැඩි වන විට සැමවිටම වාතයත් වැඩි වේ',
    'Small pores hold water. Larger pores can refill with air as water drains. Choose a balance that suits the crop and container.~කුඩා සිදුරු ජලය රඳවයි. ජලය බැස යන විට විශාල සිදුරුවලට වාතය ඇතුළු විය හැකියි. බෝගයට හා බඳුනට ගැළපෙන සමතුලිතතාවක් තෝරන්න.',
  ],
].map(([id, topic, name, prompt, a, b, c, reason], i) => ({
  id,
  topic,
  name,
  grade: unit.grade,
  page: unit.first + i,
  code: String(unit.first + i - agUnits[0].first + 1),
  zone: 0,
  check: { prompt, options: [a, b, c], reason },
}));

export function soillessCourse(t) {
  const { lesson, pick, mark, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const parts = ['Tank~ටැංකිය', 'Pump~පොම්පය', 'Channel~පීල්ල'];
  const media = ['Medium A~A මාධ්‍යය', 'Medium B~B මාධ්‍යය'];
  return {
    nutrientLoop: station(
      0,
      'Five plants share one tank. A thin film of nutrient solution passes their roots and returns to the tank. Follow the flow, then see what happens if the pump stops.~ශාක පහකට එකම ටැංකියකින් පෝෂක ද්‍රාවණය ලැබේ. තුනී ද්‍රාවණ පටලයක් මුල් අසලින් ගලා නැවත ටැංකියට යයි. ගමන් මඟ බලා පොම්පය නැවතුණොත් සිදුවන දේ සොයමු.',
      mark(
        'Start the flow~ප්‍රවාහය අරඹමු',
        'Tap the part that lifts solution from the tank to the growing channel.~ටැංකියේ සිට වගා පීල්ලට ද්‍රාවණය ඉහළට යවන කොටස තෝරන්න.',
        parts,
        1,
        'The pump lifts solution through the supply pipe. The roots receive water and mineral nutrients from the thin film.~පොම්පය සැපයුම් නළය ඔස්සේ ද්‍රාවණය ඉහළට යවයි. තුනී පටලයෙන් මුල්වලට ජලය හා ඛනිජ පෝෂක ලැබේ.',
      ),
      mark(
        'Follow the return~ආපසු එන මඟ',
        'Follow the outlet at the lower end of the channel. Tap the part that collects the returning solution.~පීල්ලේ පහළ කෙළවරේ පිටවුම බලන්න. ආපසු එන ද්‍රාවණය එකතු වන කොටස තෝරන්න.',
        parts,
        0,
        'The channel slopes towards the outlet. Gravity takes the unused solution back to the tank so it can circulate again.~පීල්ල පිටවුම දෙසට ආනතයි. ගුරුත්වාකර්ෂණයෙන් ඉතිරි ද්‍රාවණය නැවත ටැංකියට ගලා යන නිසා එය නැවත සංසරණය කළ හැකියි.',
      ),
      mark(
        'Pump stopped~පොම්පය නැවතී ඇත',
        'The pump has stopped. Tap the part where roots can dry as the last of the film drains away.~පොම්පය නැවතිලා. ඉතිරි ද්‍රාවණ පටලය බැස ගිය විට මුල් වියළිය හැකි කොටස තෝරන්න.',
        parts,
        2,
        'The channel holds only a thin film. Once the flow stops, exposed roots can dry even while the tank still contains solution.~පීල්ලේ ඇත්තේ තුනී පටලයක් පමණයි. ප්‍රවාහය නැවතුණු විට ටැංකියේ ද්‍රාවණය තිබුණත් නිරාවරණය වූ මුල් වියළිය හැකියි.',
      ),
      mark(
        'Check the solution~ද්‍රාවණය පරීක්ෂා කරමු',
        'Flow has resumed. Tap the well-mixed reservoir where both probes can stay immersed for a reading.~ප්‍රවාහය නැවත ඇරඹුණා. පාඨාංක ගන්නා විට සංවේදක දෙකම ගිල්වා තැබිය හැකි හොඳින් මිශ්‍ර වූ ද්‍රාවණය සහිත ස්ථානය තෝරන්න.',
        parts,
        0,
        'The tank holds a mixed sample deep enough for the probes. A thin film in the channel may leave part of a sensor exposed.~ටැංකියේ මිශ්‍ර වූ ද්‍රාවණය සංවේදක ගිල්වීමට ප්‍රමාණවත් තරම් ගැඹුරුයි. පීල්ලේ තුනී පටලයෙන් සංවේදකයක කොටසක් නිරාවරණය විය හැකියි.',
      ),
      pick(
        'Compare meters~මීටර සසඳමු',
        'Which reading tells you how acidic or alkaline the solution is?~ද්‍රාවණයේ ආම්ලික හෝ භාෂ්මික බව පෙන්වන පාඨාංකය කුමක්ද?',
        ['EC', 'pH', 'Volume~පරිමාව'],
        1,
        'pH describes acidity or alkalinity and affects nutrient availability. EC gives a general indication of dissolved ions.~pH අගය ආම්ලික හෝ භාෂ්මික බව පෙන්වන අතර පෝෂක ලබාගැනීමේ හැකියාවට බලපායි. EC මගින් ද්‍රාවිත අයන ගැන සමස්ත ඉඟියක් ලැබේ.',
      ),
    ),
    drainageTrial: station(
      1,
      'Both pots start with equal volumes of medium and the same moisture level. Compare the water collected over the same time. Ignore other losses in this example.~බඳුන් දෙකේ මාධ්‍ය පරිමා හා ආරම්භක තෙතමනය සමානයි. එකම කාලයකදී එකතු වූ ජලය සසඳමු. මෙහි වෙනත් ජල හානි නොසලකන්න.',
      set(
        'Equal amounts~සමාන ප්‍රමාණ',
        'You have 400 mL to split equally between two pots. Set the amount for each pot.~බඳුන් දෙකට සමානව බෙදීමට ජලය 400 mL ඇත. එක් බඳුනකට දෙන ප්‍රමාණය සකසන්න.',
        0,
        400,
        10,
        0,
        'mL',
        applied,
        '400 ÷ 2 = 200 mL per pot. Using the same amount makes the comparison fair.~400 ÷ 2 = 200 mL බැගින් එක් බඳුනකට ලැබේ. සමාන ප්‍රමාණයක් යෙදීමෙන් සාධාරණ සැසඳීමක් කළ හැකියි.',
      ),
      mark(
        'Read the collectors~එකතු වූ ජලය මනිමු',
        'A drains 80 mL and B drains 140 mL in the same time. Tap the medium that drained more.~එකම කාලය තුළ A වෙතින් 80 mL හා B වෙතින් 140 mL බැස ගියා. වැඩිපුර ජලය බැස ගිය මාධ්‍යය තෝරන්න.',
        media,
        1,
        'The collector under B holds 140 mL. That is 140 − 80 = 60 mL more drainage than A.~B යට බඳුනේ ජලය 140 mL යි. එය A වෙතින් බැස ගිය ප්‍රමාණයට වඩා 140 − 80 = 60 mL වැඩියි.',
      ),
      set(
        'Water held by A~A හි රැඳුණු ජලය',
        'A received 200 mL and drained 80 mL. Estimate how much of the added water remains in A.~A වෙත 200 mL දුන් විට 80 mL බැස ගියා. යෙදූ ජලයෙන් A හි ඉතිරි වූ ප්‍රමාණය ඇස්තමේන්තු කරන්න.',
        0,
        applied,
        10,
        0,
        'mL',
        retained[0],
        'Subtract the collected water from the amount supplied. A holds about 200 − 80 = 120 mL of the added water.~යෙදූ ජලයෙන් එකතු වූ ජලය අඩු කරන්න. A හි යෙදූ ජලයෙන් 200 − 80 = 120 mL පමණ රැඳී ඇත.',
      ),
      set(
        'Water held by B~B හි රැඳුණු ජලය',
        'B received 200 mL and drained 140 mL. Estimate how much of the added water remains in B.~B වෙත 200 mL දුන් විට 140 mL බැස ගියා. යෙදූ ජලයෙන් B හි ඉතිරි වූ ප්‍රමාණය ඇස්තමේන්තු කරන්න.',
        0,
        applied,
        10,
        0,
        'mL',
        retained[1],
        'B holds about 200 − 140 = 60 mL. The deeper water in its collector means less water remained in the medium.~B හි 200 − 140 = 60 mL පමණ රැඳී ඇත. යට බඳුනේ ජල මට්ටම වැඩි නිසා මාධ්‍යයේ ඉතිරි වූ ප්‍රමාණය අඩුයි.',
      ),
      mark(
        'Plan watering~ජලය දීම සැලසුම් කරමු',
        'For the same crop and conditions, which medium might need smaller, more frequent waterings?~එකම බෝගය හා සමාන තත්ත්ව යටතේ කුඩා ප්‍රමාණවලින් වඩා නිතර ජලය දීමට සිදු විය හැක්කේ කුමන මාධ්‍යයටද?',
        media,
        1,
        'B retained about half as much as A in this trial. It may need water sooner. Check the crop and moisture before deciding on a schedule.~මෙහි B රඳවා ගත්තේ A රඳවා ගත් ජල ප්‍රමාණයෙන් අඩක් පමණයි. B ට ඉක්මනින් නැවත ජලය අවශ්‍ය විය හැකියි. කාලසටහනක් තීරණය කිරීමට පෙර බෝගය හා තෙතමනය බලන්න.',
      ),
    ),
  };
}
