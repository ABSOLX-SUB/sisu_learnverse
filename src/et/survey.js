import { missions } from './course.js';
import { dial, tool } from './workshop.js';
import {
  site,
  plot,
  treeHeight,
  opposite,
  fixed,
  mmOnPlan,
  book,
  observations,
} from './survey-state.js';

const reading = (prompt, target, unit, hint, reason) => ({
  kind: 'reading',
  prompt,
  target,
  unit,
  hint,
  reason,
});
const pick = (locations, options, prompt, hint, reason) => ({
  ...tool(prompt, options, hint, reason),
  pins: options.split('|').map((option) => {
    const key = option[0],
      [x, z, height = 0.69] = locations[key];
    return [key, x, height, z];
  }),
});
const route = { ...site, T: [...site.T, 1.4], H: [...site.H, 1.08] };
const tasks = {
  58: [
    pick(
      route,
      'A|B|H',
      'Tap the starting station for a walk from A towards B. / A සිට B වෙත යන ගමනේ ආරම්භක ස්ථානය තෝරන්න.',
      'Find the southern end of the line. / රේඛාවේ දකුණු දිශාවේ කෙළවර බලන්න.',
      'Start at A, facing north towards B. Reversing the walk reverses left and right. / A සිට උතුරේ ඇති B දෙස බලන්න. ආපසු හැරුණු විට වම හා දකුණ මාරු වේ.',
    ),
    pick(
      route,
      'T · Tree / T · ගස|H · House / H · නිවස|B · End station / B · අවසාන ලක්ෂ්‍යය',
      'Facing B from A, tap the feature on your right. / A සිට B දෙස බලන විට ඔබේ දකුණු පැත්තේ ඇති වස්තුව තෝරන්න.',
      'Use the north arrow on the sketch. / සටහනේ උතුරු දිශාව බලන්න.',
      'T is east of AB, on your right when looking north. The house is on the left. / T පිහිටන්නේ AB ට නැගෙනහිරින් නිසා උතුර දෙස බලන විට ගස දකුණු අත පැත්තේය. නිවස වම් පැත්තේය.',
    ),
    tool(
      'Which extra measurement could check the plotted tree position independently? / ගසේ පිහිටීම වෙනම පරීක්ෂා කිරීමට ගත හැකි අමතර මිනුම කුමක්ද?',
      'Direct distance AT / AT සෘජු දුර|The same AB length again / නැවතත් AB දිග|Roof colour / වහලයේ වර්ණය',
      'Include the tree in the check line. / පරීක්ෂණ රේඛාව ගසට සම්බන්ධ කරන්න.',
      'A direct tie from A to T tests the position obtained from the offset. Repeating AB alone never reaches the tree. / A සිට T දක්වා සෘජු දුරින් ලම්බ දුර භාවිත කර ලැබුණු පිහිටීම පරීක්ෂා වේ. AB පමණක් නැවත මැනීමෙන් එය කළ නොහැක.',
    ),
    tool(
      'How should you label this first sketch? / මුල් දළ සටහන නම් කළ යුත්තේ කෙසේද?',
      'Not to scale / පරිමාණයට නොවේ|1 ∶ 200|1 ∶ 500',
      'No lengths have been plotted to a scale. / දිග පරිමාණයකට ඇඳ නැත.',
      'A sketch records relative positions. Calculate areas only from measured dimensions or a scaled plan. / දළ සටහනින් සාපේක්ෂ පිහිටීම දැක්වේ. වර්ගඵල ගණනයට මිනුම් හෝ පරිමාණ සැලැස්මක් අවශ්‍යයි.',
    ),
  ],
  59: [
    dial(
      'Slide the tape foot along AB until the line to T is shortest. Read the distance from A. / T වෙත දුර අවම වන තෙක් AB මත මිනුම් ලක්ෂ්‍යය ගෙන යන්න. A සිට දුර කියවන්න.',
      0,
      18,
      1,
      12,
      'm',
      'The shortest tie crosses AB at 90°. / කෙටිම රේඛාව AB සමඟ 90° ක් සාදයි.',
      'At 12 m the tape is perpendicular to AB. Moving either way makes a longer diagonal. / 12 m දී ටේප් පටිය AB ට ලම්බ වේ. දෙපසට යන විට ඇල දුර වැඩි වේ.',
    ),
    dial(
      'Move the offset peg onto T. Right is positive, left is negative. / ලම්බ දුර දක්වන කූඤ්ඤය T වෙත ගෙන යන්න. දකුණ ධන, වම ඍණ ලෙස ගන්න.',
      -5,
      5,
      1,
      3,
      'm',
      'Look from A to B. / A සිට B දෙස බලන්න.',
      'The tree is 3 m to the right. A negative offset puts it across the baseline. / ගස දකුණු අත පැත්තට 3 m දුරින් ඇත. ඍණ අගයකින් එය පාද රේඛාවේ අනෙක් පසට යයි.',
    ),
    reading(
      'Plot 12 m along AB at 1 ∶ 200. Enter the plan length in mm. / 1 ∶ 200 පරිමාණයට AB දිගේ 12 m ඇඳීමට අවශ්‍ය දිග mm වලින් ලියන්න.',
      mmOnPlan(12, 200),
      'mm',
      'Convert metres to millimetres first. / මුලින් මීටර මිලිමීටර කරන්න.',
      '12 m is 12,000 mm. Divide by 200 to get 60 mm on the plan. / 12 m යනු 12,000 mm යි. 200 න් බෙදූ විට සැලැස්මේ දිග 60 mm යි.',
    ),
    reading(
      'At the same scale, how many mm to the right should you mark T? / එම පරිමාණයට T ලකුණු කළ යුත්තේ දකුණු පසට mm කීයක් දුරින් ද?',
      mmOnPlan(3, 200),
      'mm',
      'Scale the perpendicular 3 m offset. / 3 m ලම්බ දුර පරිමාණයට හරවන්න.',
      '3,000 ÷ 200 = 15 mm. Draw this at a right angle to AB at the 60 mm mark. / 3,000 ÷ 200 = 15 mm යි. 60 mm ලකුණේදී AB ට ලම්බව එම දුර අඳින්න.',
    ),
  ],
  60: [
    dial(
      'Sight the treetop from 10 m away. Raise the sight line until it touches the tip. / 10 m දුරින් ගස මුදුන බලන්න. දෘෂ්ටි රේඛාව මුදුනට එන තෙක් ඔසවන්න.',
      0,
      55,
      1,
      35,
      '°',
      'Watch the end of the yellow line. / කහ රේඛාවේ අග බලන්න.',
      'At 35° the line reaches the top. The angle is measured above horizontal. / 35° දී රේඛාව මුදුනට ළඟා වේ. කෝණය මනින්නේ තිරසට ඉහළිනි.',
    ),
    reading(
      'The instrument is 1.50 m high on level ground. Find total height to 0.01 m. / සමතලා බිමේ උපකරණයේ උස 1.50 m යි. ගසේ මුළු උස 0.01 m ට සොයන්න.',
      fixed(treeHeight(10, 35)),
      'm',
      'Use degrees and add the instrument height. / අංශක භාවිත කර උපකරණයේ උස එකතු කරන්න.',
      '10 × tan 35° gives 7.00 m above the instrument. Add 1.50 m to get 8.50 m. / 10 × tan 35° මඟින් උපකරණයට ඉහළ උස 7.00 m ලැබේ. 1.50 m එකතු කළ විට 8.50 m යි.',
    ),
    dial(
      'Move closer to 7 m. Match the treetop again to the nearest degree. / දැන් 7 m දුරින් නැවත මුදුනට ඉලක්ක කර ආසන්න අංශකයට කෝණය සොයන්න.',
      20,
      60,
      1,
      45,
      '°',
      'The rise and horizontal run are now almost equal. / දැන් සිරස් උස හා තිරස් දුර ආසන්නව සමානයි.',
      'The rise is about 7 m over a 7 m run. A tangent of 1 gives 45°. / 7 m තිරස් දුරට සිරස් උස 7 m පමණයි. ටැංජනය 1 වන කෝණය 45° යි.',
    ),
    tool(
      'What should the two height estimates show? / උස සඳහා ලැබුණු අගයන් දෙකෙන් පෙන්විය යුත්තේ කුමක්ද?',
      'Both about 8.50 m / දෙකම 8.50 m පමණයි|The closer one is taller / ළඟ අගය වැඩියි|Both exactly 7 m / දෙකම හරියටම 7 m යි',
      'Recalculate using 7 m and 45°. / 7 m හා 45° යොදා නැවත ගණනය කරන්න.',
      '7 × tan 45° + 1.50 = 8.50 m. Moving closer changes the angle, not the height. / 7 × tan 45° + 1.50 = 8.50 m යි. ළඟට එන විට කෝණය වෙනස් වුවත් උස එසේමයි.',
    ),
  ],
  61: [
    dial(
      'At A, turn from the far-bank target B towards C. Make AC perpendicular to AB. / A හිදී එගොඩ B සිට C දෙසට හරවන්න. AC රේඛාව AB ට ලම්බ කරන්න.',
      45,
      120,
      1,
      90,
      '°',
      'Look for a square corner. / සෘජු කෝණය සොයන්න.',
      'A 90° turn puts AC along the near bank. AB is the perpendicular width. / 90° ක් හැරවූ විට AC මෙගොඩ ඉවුර දිගේ පිහිටයි. AB ලම්බ පළලයි.',
    ),
    dial(
      'From C, turn from CA towards B until the sight meets the far marker. / C සිට CA දිශාවෙන් B දෙසට දෘෂ්ටි රේඛාව එගොඩ ලකුණට හරවන්න.',
      0,
      65,
      1,
      40,
      '°',
      'The angle is at C, not at B. / කෝණය මනින්නේ C හිදීය.',
      'The ray reaches B at 40° from CA. The other acute angle is 50°. / CA සිට 40° දී රේඛාව B වෙත ළඟා වේ. අනෙක් සුළු කෝණය 50° යි.',
    ),
    reading(
      'AC is 12 m. Calculate width AB to the nearest 0.01 m. / AC දුර 12 m යි. AB පළල ආසන්න 0.01 m ට සොයන්න.',
      fixed(opposite(12, 40)),
      'm',
      'AB is opposite the angle at C. / AB යනු C කෝණයට සම්මුඛ පාදයයි.',
      'AB = AC × tan 40° = 12 × 0.8391 ≈ 10.07 m. / AB = AC × tan 40° = 12 × 0.8391 ≈ 10.07 m වේ.',
    ),
    tool(
      'How can you check the width without crossing? / එගොඩ නොගොස් පළල පරීක්ෂා කරන්නේ කෙසේද?',
      'Move C and remeasure length and angle / C මාරු කර දිග හා කෝණය නැවත මනින්න|Keep 40° after moving C / C මාරු කළත් 40° ගන්න|Replace 40° with 50° / 40° වෙනුවට 50° ගන්න',
      'Keep the same perpendicular AB. / එකම AB ලම්බය තබාගන්න.',
      'A new baseline needs a new angle to the same target. The calculated width should agree within measurement error. / නව පාද රේඛාවට එම ඉලක්කය වෙත නව කෝණයක් අවශ්‍යයි. මිනුම් දෝෂ සීමාව තුළ පළල සමාන විය යුතුයි.',
    ),
  ],
  62: [
    dial(
      'Draw the 25 m baseline at 1 ∶ 500. Set the plan length. / 25 m පාද රේඛාව 1 ∶ 500 පරිමාණයට අඳින්න. සැලැස්මේ දිග සකසන්න.',
      10,
      58,
      1,
      50,
      'mm',
      'Divide 25,000 mm by 500. / 25,000 mm අගය 500 න් බෙදන්න.',
      '25,000 ÷ 500 gives 50 mm. Both the field and plan lengths must use the same units. / 25,000 ÷ 500 = 50 mm යි. භූමියේ හා සැලැස්මේ දිග එකම ඒකකයට හරවන්න.',
    ),
    pick(
      plot,
      'C|D|B',
      'Select the station north of AB where the 20 m arc from A meets the 15 m arc from B. / A සිට 20 m හා B සිට 15 m චාප හමුවන AB ට උතුරින් ඇති ලක්ෂ්‍යය තෝරන්න.',
      'Use the north arrow to choose the correct side. / නිවැරදි පැත්ත තෝරාගැනීමට උතුරු ඊතලය බලන්න.',
      'C lies above AB on both arcs. D is south of the line and B is an endpoint. / C ලක්ෂ්‍යය AB ට ඉහළින් චාප දෙක මතම ඇත. D දකුණින් ඇති අතර B අන්තයකි.',
    ),
    tool(
      'Triangles ABC and ABD are plotted. Which line gives a new independent check? / ABC හා ABD ත්‍රිකෝණ ඇඳ ඇත. අලුත් ස්වාධීන පරීක්ෂාවකට ගත හැකි රේඛාව කුමක්ද?',
      'CD|AB|AC',
      'Choose a line unused in both triangles. / ත්‍රිකෝණ දෙකටම භාවිත නොකළ රේඛාව සොයන්න.',
      'CD connects the two plotted stations. AB and AC were already used to construct the plan. / CD අඳින ලද ලක්ෂ්‍ය දෙක සම්බන්ධ කරයි. AB හා AC සැලැස්ම ඇඳීමට දැනටමත් භාවිත කළ රේඛායි.',
    ),
    reading(
      'CD measures 36 mm on the plan. What field length should you expect? / සැලැස්මේ CD දිග 36 mm යි. භූමියේ එහි දිග මීටර කීයද?',
      18,
      'm',
      'Multiply by the scale denominator. / පරිමාණයේ හරයෙන් ගුණ කරන්න.',
      '36 × 500 = 18,000 mm, or 18 m. Compare that with the direct field check. / 36 × 500 = 18,000 mm හෙවත් 18 m යි. එය භූමියේ සෘජු මිනුම සමඟ සසඳන්න.',
    ),
  ],
  63: [
    reading(
      'Benchmark RL is 100.000 m. Backsight is 1.250 m. Find the height of instrument (HI). / මූලික ලක්ෂ්‍යයේ RL අගය 100.000 m යි. පසු දර්ශනය 1.250 m යි. උපකරණ මට්ටම (HI) සොයන්න.',
      101.25,
      'm',
      'Add the backsight to the known level. / දන්නා මට්ටමට පසු දර්ශනය එකතු කරන්න.',
      'HI = 100.000 + 1.250 = 101.250 m. This is the level of the horizontal line of sight. / HI = 100.000 + 1.250 = 101.250 m යි. මෙය තිරස් දෘෂ්ටි රේඛාවේ මට්ටමයි.',
    ),
    dial(
      'Read the staff at P. Move the gold cursor onto the fixed crosshair. / P හි මිනුම් යෂ්ටිය කියවන්න. කහ දර්ශකය හරස් රේඛාවට ගෙන යන්න.',
      1.5,
      1.8,
      0.01,
      1.68,
      'm',
      'Each short division is 0.01 m. / කුඩා බෙදුමක් 0.01 m යි.',
      'The crosshair is eight small divisions above 1.60 m, giving 1.680 m. / හරස් රේඛාව 1.60 m ට කුඩා බෙදුම් අටක් ඉහළින් ඇති නිසා 1.680 m යි.',
    ),
    reading(
      'Find the reduced level (RL) at P. / P හි ඌනිත මට්ටම (RL) සොයන්න.',
      99.57,
      'm',
      'Subtract the staff reading from HI. / HI අගයෙන් යෂ්ටි පාඨාංකය අඩු කරන්න.',
      'RL = 101.250 − 1.680 = 99.570 m. A longer staff reading means lower ground. / RL = 101.250 − 1.680 = 99.570 m යි. වැඩි පාඨාංකයක් ලැබෙන්නේ පහළ බිමකටයි.',
    ),
    tool(
      'Choose the profile from the benchmark to P. / මූලික ලක්ෂ්‍යයේ සිට P දක්වා දික්කඩ තෝරන්න.',
      'Fall of 0.430 m / 0.430 m බැස්මක්|Rise of 0.430 m / 0.430 m නැග්මක්|Level ground / සමතලා බිම',
      'Compare P with 100.000 m. / P අගය 100.000 m සමඟ සසඳන්න.',
      '99.570 − 100.000 = −0.430 m. Plot the second point lower on the profile. / 99.570 − 100.000 = −0.430 m යි. දික්කඩේ දෙවන ලක්ෂ්‍යය පහළින් ලකුණු කරන්න.',
    ),
  ],
  64: [
    pick(
      { O: [0, 0, 0.78], A: [0, -1.65, 1.05], B: [1.73, -1] },
      'O|B|A',
      'Tap the station that must stay occupied for every ray. / සියලු කිරණ සඳහා උපකරණය තැබිය යුතු පොදු ලක්ෂ්‍යය තෝරන්න.',
      'Find the centre of the tripod. / ත්‍රිපාදයේ මැද බලන්න.',
      'The instrument stays over O. A sets the reference and B is a target. / උපකරණය O මත තබයි. A යොමු දිශාව වන අතර B ඉලක්කයකි.',
    ),
    dial(
      'Set A as zero. Turn clockwise from OA to sight B. / A ශුන්‍යය ලෙස ගෙන OA සිට දක්ෂිණාවර්තව B වෙත හරවන්න.',
      0,
      100,
      1,
      60,
      '°',
      'Align the yellow ray with B. / කහ කිරණ B වෙත යොමු කරන්න.',
      'B is 60° clockwise from OA. Keep this same zero when observing other points. / OA සිට දක්ෂිණාවර්තව B ට කෝණය 60° යි. අනෙක් ලක්ෂ්‍ය සඳහා ද එම ශුන්‍යයම තබන්න.',
    ),
    reading(
      'OB is 16 m. Enter its plan length at 1 ∶ 200. / OB දුර 16 m යි. 1 ∶ 200 පරිමාණයට එහි දිග ඇතුළත් කරන්න.',
      80,
      'mm',
      'Use 16,000 mm. / 16,000 mm භාවිත කරන්න.',
      '16,000 ÷ 200 = 80 mm. Mark this length along the 60° ray from O. / 16,000 ÷ 200 = 80 mm යි. O සිට 60° කිරණ මත එම දිග ලකුණු කරන්න.',
    ),
    reading(
      'Back at A, the circle reads 0°02′ instead of 0°00′. Enter the difference in arcminutes. / නැවත A වෙත එන විට 0°00′ වෙනුවට 0°02′ ලැබේ. වෙනස කෝණ මිනිත්තු වලින් ලියන්න.',
      2,
      '′',
      'One degree contains 60 arcminutes. / අංශකයකට කෝණ මිනිත්තු 60 යි.',
      'Only the minutes changed. The discrepancy is 2′. Record it before checking the setup. / වෙනස් වී ඇත්තේ මිනිත්තු පමණි. වෙනස 2′ යි. එය සටහන් කර සැකසුම පරීක්ෂා කරන්න.',
    ),
  ],
};
tasks[84] = [
  tool(
    'Before reading the staff, how do you check for parallax? / යෂ්ටිය කියවීමට පෙර අසම්පාත දෝෂය පරීක්ෂා කරන්නේ කෙසේද?',
    'Focus and shift your eye slightly / නාභිගත කර ඇස මඳක් මාරු කරන්න|Move the benchmark / මූලික ලක්ෂ්‍යය මාරු කරන්න|Tilt the staff / යෂ්ටිය ඇල කරන්න',
    'Compare the image with the crosshair. / ප්‍රතිබිම්බය හරස් රේඛාව සමඟ සසඳන්න.',
    'After levelling and focusing the crosshair and staff, shift your eye. Refocus if the staff image moves relative to the crosshair. / මට්ටම් කර හරස් රේඛාව හා යෂ්ටිය නාභිගත කර ඇස මඳක් මාරු කරන්න. ප්‍රතිබිම්බය රේඛාවට සාපේක්ෂව චලනය වේ නම් යළි නාභිගත කරන්න.',
  ),
  dial(
    'Match the gold cursor to the backsight on the benchmark. / මූලික ලක්ෂ්‍යයේ පසු දර්ශනයට කහ දර්ශකය ගළපන්න.',
    1.1,
    1.4,
    0.01,
    observations.back / 1000,
    'm',
    'Read upwards from 1.20 m in 0.01 m divisions. / 1.20 m සිට 0.01 m බෙදුම් ඉහළට කියවන්න.',
    'Three small divisions above 1.20 m gives 1.230 m. Record it as the first backsight. / 1.20 m ට බෙදුම් තුනක් ඉහළින් 1.230 m යි. එය පළමු පසු දර්ශනය ලෙස ලියන්න.',
  ),
  reading(
    'The benchmark RL is 50.000 m. Enter HI for setup 1. / මූලික RL අගය 50.000 m යි. පළමු සැකසුමේ HI සොයන්න.',
    book.hi / 1000,
    'm',
    'HI = RL + BS / HI = RL + BS යොදන්න.',
    'Add the backsight. 50.000 + 1.230 = 51.230 m. / පසු දර්ශනය එකතු කරන්න. 50.000 + 1.230 = 51.230 m යි.',
  ),
  reading(
    'The intermediate sight at P is 1.540 m. Find RL at P. / P හි අතරමැදි දර්ශනය 1.540 m යි. P හි RL සොයන්න.',
    book.p / 1000,
    'm',
    'Use the first HI. / පළමු HI භාවිත කරන්න.',
    'Subtract the intermediate sight from HI. 51.230 − 1.540 = 49.690 m. / HI අගයෙන් අතරමැදි දර්ශනය අඩු කරන්න. 51.230 − 1.540 = 49.690 m යි.',
  ),
  reading(
    'The foresight at change point CP is 1.890 m. Enter its RL. / CP මාරු ලක්ෂ්‍යයේ පෙර දර්ශනය 1.890 m යි. එහි RL සොයන්න.',
    book.cp / 1000,
    'm',
    'The instrument has not moved yet. / තවම උපකරණය මාරු කර නැත.',
    'Use the same sight line. 51.230 − 1.890 = 49.340 m at CP. / එම දෘෂ්ටි රේඛාවම භාවිත කරන්න. CP හිදී 51.230 − 1.890 = 49.340 m යි.',
  ),
  reading(
    'Move the level. The new backsight on CP is 0.960 m. Enter HI for setup 2. / උපකරණය මාරු කළ පසු CP හි පසු දර්ශනය 0.960 m යි. දෙවන HI සොයන්න.',
    book.second / 1000,
    'm',
    'CP keeps its RL when the instrument moves. / උපකරණය මාරු වුවත් CP හි RL වෙනස් නොවේ.',
    'Add the new backsight to CP. 49.340 + 0.960 = 50.300 m. / CP අගයට නව පසු දර්ශනය එකතු කරන්න. 49.340 + 0.960 = 50.300 m යි.',
  ),
  reading(
    'The final foresight is 1.100 m. Calculate the last RL. / අවසන් පෙර දර්ශනය 1.100 m යි. අවසන් RL සොයන්න.',
    book.end / 1000,
    'm',
    'Use the second HI. / දෙවන HI යොදන්න.',
    'Subtract the final foresight. 50.300 − 1.100 = 49.200 m. / අවසන් පෙර දර්ශනය අඩු කරන්න. 50.300 − 1.100 = 49.200 m යි.',
  ),
  tool(
    'Which arithmetic check agrees with the change in RL? / RL වෙනසට ගැළපෙන ගණිත පරීක්ෂාව කුමක්ද?',
    'ΣBS − ΣFS = −0.800 m|ΣBS − ΣFS = +0.800 m|ΣBS − ΣFS − IS = −2.340 m',
    'Exclude the intermediate sight. / අතරමැදි දර්ශනය ඇතුළත් නොකරන්න.',
    'Backsights total 2.190 m. Foresights total 2.990 m. Their difference is −0.800 m, equal to 49.200 − 50.000. / පසු දර්ශන එකතුව 2.190 m යි. පෙර දර්ශන එකතුව 2.990 m යි. වෙනස −0.800 m වන අතර එය 49.200 − 50.000 ට සමානයි.',
  ),
  reading(
    'The known last RL is 49.205 m. Enter the signed misclosure in mm, calculated minus known. / දන්නා අවසන් RL අගය 49.205 m යි. ගණනය කළ අගයෙන් දන්නා අගය අඩු කර දෝෂය ලකුණ සමඟ mm වලින් දෙන්න.',
    book.error,
    'mm',
    'A low result has a negative sign. / අඩු අගයකට ඍණ ලකුණ යොදන්න.',
    '49.200 − 49.205 = −0.005 m = −5 mm. The arithmetic agrees but the survey closes 5 mm low. / 49.200 − 49.205 = −0.005 m = −5 mm යි. ගණිත පරීක්ෂාව ගැළපුණත් මැනුම 5 mm පහළින් අවසන් වේ.',
  ),
];
const notes = {
  58: [
    'දළ සටහනක් මඟින් වස්තුවල සාපේක්ෂ පිහිටීම හා මැනිය යුතු දුර හඳුනාගත හැක.',
    'Face B from A before recording left or right. / වම හා දකුණ ලිවීමට පෙර A සිට B දෙස බලන්න.',
  ],
  59: [
    'පාද රේඛාව දිගේ දුර සහ එයට ලම්බව වමට හෝ දකුණට ඇති දුරින් ලක්ෂ්‍යයක් පිහිටුවිය හැක.',
    'The shortest tape distance from a tree to AB is perpendicular to AB. / ගසක සිට AB ට කෙටිම දුර AB ට ලම්බයි.',
  ],
  60: [
    'සමතලා බිමක තිරස් දුර හා ආරෝහණ කෝණයෙන් උපකරණයට ඉහළ උස ලැබේ. මුළු උසට උපකරණයේ උස එකතු කරන්න.',
    'H = d × tan θ + 1.50 m. Set your calculator to degrees. / H = d × tan θ + 1.50 m යි. ගණකය අංශකවලට සකසන්න.',
  ],
  61: [
    'මැනිය හැකි පාද රේඛාව නොදන්නා පළලට ලම්බව තැබූ විට කෝණයකින් පළල ගණනය කළ හැක.',
    'Stand at C. AC is the adjacent side and AB is opposite. / C හිදී AC බද්ධ පාදයයි. AB සම්මුඛ පාදයයි.',
  ],
  62: [
    'පාද තුනක දිගින් ත්‍රිකෝණය නිර්ණය වේ. තවත් මිනුමකින් සැලැස්ම පරීක්ෂා කරන්න.',
    'Two arcs can meet on either side of a line. Use the sketch to choose the right point. / චාප දෙක රේඛාව දෙපස හමුවිය හැක. දළ සටහනෙන් නිවැරදි ලක්ෂ්‍යය තෝරන්න.',
  ],
  63: [
    'එකම තිරස් දෘෂ්ටි රේඛාවට වැඩි යෂ්ටි පාඨාංකයක් ලැබෙන්නේ පහළ මට්ටමකදීය.',
    'HI = benchmark level + backsight. RL = HI − staff reading. / HI = මූලික මට්ටම + පසු දර්ශනය. RL = HI − යෂ්ටි පාඨාංකය.',
  ],
  64: [
    'පොදු මධ්‍යස්ථානයක සිට යොමු දිශාවට සාපේක්ෂ කෝණය හා තිරස් දුරින් ලක්ෂ්‍යයක් පිහිටුවිය හැක.',
    'Start at O, set zero towards A and sight the other stations clockwise. / O සිට A වෙත ශුන්‍යය සකසා අනෙක් ලක්ෂ්‍ය දක්ෂිණාවර්තව බලන්න.',
  ],
  84: [
    'උපකරණය මාරු කළත් මාරු ලක්ෂ්‍යයේ මට්ටම එකම වේ. අවසන් මට්ටම දන්නා අගය සමඟ සසඳන්න.',
    'BS = backsight, IS = intermediate sight, FS = foresight. Work in metres until the final check. / BS = පසු දර්ශනය, IS = අතරමැදි දර්ශනය, FS = පෙර දර්ශනය. අවසන් පරීක්ෂාව දක්වා මීටර භාවිත කරන්න.',
  ],
};
export const surveyJobs = missions
  .filter((m) => m.zone === 10)
  .map((m) => ({ ...m, actions: tasks[m.id], theorySi: notes[m.id][0], example: notes[m.id][1] }));
