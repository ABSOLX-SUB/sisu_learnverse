import { lessonTools } from '../bst/lesson-tools.js';
import { ictUnits } from './guide.js';
import { bank } from './foundations-quiz.js';

const unit = ictUnits[0];
export const jobs = unit.stations.map(([id, page, name], i) => {
  const [prompt, a, b, c, reason] = bank[id].check;
  const topic = '1.' + (i + 1);
  return {
    id,
    page,
    name,
    grade: unit.grade,
    code: topic,
    topic,
    zone: 0,
    check: { prompt, options: [a, b, c], reason },
  };
});
export const counts = [12, 8, 5];
export const seats = 30;
export const visitors = counts.reduce((a, b) => a + b, 0);
export const copies = 6;
export const loans = 2;
export const sensors = [24, 42, 35];
export const threshold = 30;
export function foundationsCourse(t) {
  const { lesson, mark, pick, set } = lessonTools((a, b = a) => t(a, b));
  const station = (i, intro, ...steps) =>
    lesson(
      jobs[i].name,
      intro,
      steps.map((q) => ({ ...q, animateAnswer: !q.dial })),
      steps.map((_, j) => j),
    );
  const choice = (label, prompt, choices, answer, why) =>
    pick(label, prompt, choices.split('|'), answer, why);
  const spot = (label, prompt, choices, answer, why) =>
    mark(label, prompt, choices.split('|'), answer, why);
  return {
    gateCounts: station(
      0,
      'Three gates count arrivals for a 30-seat show. Nobody enters twice or leaves. Use the counters to tell the host how many more visitors can sit down.~ආසන 30 ක දර්ශනයකට දොරටු තුනකින් අමුත්තන් එනවා. කිසිවෙක් දෙවරක් එන්නේවත් පිටවන්නේවත් නැහැ. තවත් කී දෙනෙකුට ඉඳගත හැකිදැයි සොයන්න.',
      spot(
        'Raw data~අමු දත්ත',
        'Tap the gate that counted the most visitors.~වැඩිම අමුත්තන් ගණනක් සටහන් වූ දොරටුව තෝරන්න.',
        'A · 12|B · 8|C · 5',
        0,
        'A recorded 12. The three separate counts are raw data. Each count needs its gate and time for context.~A හි 12 යි. වෙන වෙනම ගත් ගණන් අමු දත්තයි. අර්ථය සඳහා දොරටුව සහ වේලාව අවශ්‍යයි.',
      ),
      set(
        'Process~සැකසීම',
        'Set the total number of visitors from all three gates.~දොරටු තුනෙන්ම පැමිණි මුළු ගණන සකසන්න.',
        0,
        30,
        1,
        0,
        '',
        visitors,
        '12 + 8 + 5 = 25. Addition turns three observations into one useful total.~12 + 8 + 5 = 25 යි. එකතු කිරීමෙන් නිරීක්ෂණ තුන ප්‍රයෝජනවත් එකතුවක් වේ.',
      ),
      set(
        'Information~තොරතුරු',
        'The host needs the number of empty seats. Set the remaining places.~සංවිධායකයාට හිස් ආසන ගණන අවශ්‍යයි. ඉතිරි ගණන සකසන්න.',
        0,
        30,
        1,
        30,
        '',
        seats - visitors,
        '30 seats minus 25 arrivals leaves 5 places. This answers the host’s question.~ආසන 30 න් පැමිණි 25 අඩු කළ විට 5 යි. මෙය සංවිධායකයාගේ ප්‍රශ්නයට පිළිතුරයි.',
      ),
      choice(
        'Timeliness~කාලීන බව',
        'Another group is approaching. What should the host use now?~තවත් කණ්ඩායමක් එනවා. දැන් භාවිත කළ යුත්තේ කුමක්ද?',
        'Yesterday’s total~ඊයේ එකතුව|A fresh count from all gates~සියලු දොරටුවල අලුත් ගණන්|The colour of each gate~දොරටුවල වර්ණ',
        1,
        'Even an accurate count loses value as people arrive. Refresh all gates before deciding.~මිනිසුන් එන විට නිවැරදි ගණනක් වුවත් කල් ඉකුත් වේ. තීරණයට පෙර සියලු ගණන් යාවත්කාලීන කරන්න.',
      ),
    ),
    noticeLink: station(
      1,
      'The robotics show moves from room 2 to room 4. Follow the change from the office laptop through a local network to a display.~රොබෝ දර්ශනය කාමර 2 සිට 4 ට මාරු වේ. කාර්යාලයේ ලැප්ටොප් එකෙන් ප්‍රාදේශීය ජාලය හරහා තිරයට පණිවිඩය යන හැටි බලන්න.',
      choice(
        'One source~එක් මූලාශ්‍රයක්',
        'Two paper notices disagree. Where should the organiser correct the room first?~කඩදාසි නිවේදන දෙකක කාමර වෙනස්. මුලින්ම නිවැරදි කළ යුත්තේ කුමක්ද?',
        'One old printout~පැරණි මුද්‍රණයක්|A personal draft~පෞද්ගලික කෙටුම්පතක්|The approved timetable~අනුමත කාලසටහන',
        2,
        'Correct the approved schedule once. All displays can then use the same version.~අනුමත කාලසටහන එක් වරක් නිවැරදි කරන්න. සියලු තිරවලට එකම අනුවාදය ලබාගත හැකියි.',
      ),
      spot(
        'Delivery~බෙදාහැරීම',
        'Select the device that forwards the update between the two wired devices.~රැහැන්ගත උපාංග දෙක අතර පණිවිඩය යොමු කරන උපාංගය තෝරන්න.',
        'A · Laptop~A · ලැප්ටොප්|B · Switch~B · ස්විචය|C · Display~C · තිරය',
        1,
        'The switch passes data across the local network. The school can send this local message even without an internet connection.~ස්විචය ප්‍රාදේශීය ජාලයේ දත්ත යොමු කරයි. මේ පණිවිඩය අන්තර්ජාලය නැතිවත් පාසල තුළ යැවිය හැකියි.',
      ),
      choice(
        'Confirm~තහවුරු කරමු',
        'The lobby screen still shows room 2. How do you confirm the change reached visitors?~ප්‍රවේශ තිරයේ තවම කාමර 2 පෙනේ. වෙනස ලැබුණු බව තහවුරු කරන්නේ කෙසේද?',
        'Count the cables~රැහැන් ගණින්න|Refresh and check that the screen shows room 4~තිරය යාවත්කාලීන කර කාමර 4 පෙන්වයිද බලන්න|Check the laptop battery~ලැප්ටොප් බැටරිය බලන්න',
        1,
        'Sending and receiving are separate events. Check the actual destination and the latest room number.~යැවීම හා ලැබීම වෙනස් සිදුවීම් දෙකක්. ගමනාන්තයේ පෙනෙන නව කාමර අංකය පරීක්ෂා කරන්න.',
      ),
    ),
    libraryFlow: station(
      2,
      'Scan two different copies from a shelf of six. Follow input, processing and output as the library records the loans.~පොත් පිටපත් හයකින් වෙනස් පිටපත් දෙකක් ස්කෑන් කරන්න. පුස්තකාලයේ ආදානය, සැකසීම හා ප්‍රතිදානය නිරීක්ෂණය කරන්න.',
      spot(
        'Input~ආදානය',
        'Which device reads the code on each book?~පොතේ කේතය කියවන්නේ කුමන උපාංගයද?',
        'A · Barcode reader~A · තීරු කේත කියවනය|B · Computer~B · පරිගණකය|C · Display~C · තිරය',
        0,
        'A converts the pattern of bars into an identifier. That code is input to the loan system.~A මඟින් තීරු රටාව හඳුනාගැනීමේ අංකයකට හරවයි. එය පද්ධතියේ ආදානයයි.',
      ),
      set(
        'Process~සැකසීම',
        'Six copies were available. Two distinct loans were accepted. Update the available count.~පිටපත් හයක් තිබුණා. පිටපත් දෙකක් නිකුත් කළා. දැන් ඇති ගණන සකසන්න.',
        0,
        copies,
        1,
        copies,
        '',
        copies - loans,
        '6 − 2 = 4. The program updates each loan record and recalculates availability.~6 − 2 = 4 යි. වැඩසටහන නිකුත් කළ පොත් වාර්තා කර ඉතිරි ගණන සකසයි.',
      ),
      choice(
        'Output~ප්‍රතිදානය',
        'Which output directly helps the next reader?~ඊළඟ පාඨකයාට සෘජුවම උපකාරී වන ප්‍රතිදානය කුමක්ද?',
        'Scanner model~ස්කෑනර වර්ගය|The subtraction rule~අඩු කිරීමේ රීතිය|Four copies available~පිටපත් හතරක් ඇත',
        2,
        'The screen reports availability. The rule that produced it belongs to processing.~තිරයේ පෙනෙන්නේ ඇති පිටපත් ගණනයි. එය ගණනය කළ රීතිය සැකසීමට අයත්.',
      ),
    ),
    deskParts: station(
      3,
      'Build the registration desk. Match the physical devices, the program and the person responsible for the records.~ලියාපදිංචි මේසය සකසන්න. උපකරණ, වැඩසටහන සහ වාර්තා භාර පුද්ගලයා හඳුනාගන්න.',
      spot(
        'Hardware~දෘඪාංග',
        'Select the physical device used to type a name.~නමක් ටයිප් කිරීමට භාවිත කරන භෞතික උපාංගය තෝරන්න.',
        'A · Display~A · තිරය|B · Keyboard~B · යතුරුපුවරුව|C · Printer~C · මුද්‍රකය',
        1,
        'The keyboard is input hardware. The display and printer are output hardware.~යතුරුපුවරුව ආදාන දෘඪාංගයකි. තිරය හා මුද්‍රකය ප්‍රතිදාන දෘඪාංගයි.',
      ),
      choice(
        'Software~මෘදුකාංග',
        'What supplies the rules for checking the registration form?~පෝරමය පරීක්ෂා කිරීමේ නීති සපයන්නේ කුමක්ද?',
        'The printer cable~මුද්‍රක රැහැන|The screen stand~තිර ආධාරකය|The registration application~ලියාපදිංචි යෙදුම',
        2,
        'The application contains instructions for checking entries. Hardware runs these instructions.~යෙදුමේ දත්ත පරීක්ෂා කරන උපදෙස් අඩංගුයි. දෘඪාංග ඒවා ක්‍රියාත්මක කරයි.',
      ),
      choice(
        'People~පුද්ගලයන්',
        'Two visitors share a name. Who should check the records before printing badges?~අමුත්තන් දෙදෙනෙකුට එකම නමයි. කාඩ්පත් මුද්‍රණයට පෙර වාර්තා බලන්නේ කවුද?',
        'The printer alone~මුද්‍රකය පමණයි|The authorised registration officer~බලය ලත් ලියාපදිංචි නිලධාරියා|A passer-by~මඟියෙක්',
        1,
        'An authorised person checks the identifiers. A matching name alone cannot establish identity.~බලය ලත් අයෙකු හඳුනාගැනීමේ අංක පරීක්ෂා කරයි. නම සමාන වීම පමණක් ප්‍රමාණවත් නැහැ.',
      ),
    ),
    scoreAudit: station(
      4,
      'The quiz accepts whole scores from 0 to 20. Compare three entries with the original sheets before publishing a result.~ප්‍රශ්න තරගයේ ලකුණු 0 සිට 20 දක්වා පූර්ණ සංඛ්‍යා වේ. ප්‍රතිඵලයට පෙර සටහන් තුන මුල් පත්‍ර සමඟ සසඳන්න.',
      spot(
        'Range~පරාසය',
        'Which entry fails the range check?~පරාස පරීක්ෂාව අසමත් වන්නේ කුමන අගයද?',
        'A · 16|B · 24|C · 12',
        1,
        '24 exceeds the maximum of 20. Flag it for review. A range check cannot tell you the true score.~24 උපරිමය වන 20 ඉක්මවයි. එය පරීක්ෂාවට යොමු කරන්න. පරාස පරීක්ෂාවෙන් සැබෑ ලකුණ සොයන්න බැහැ.',
      ),
      set(
        'Verify~සත්‍යාපනය',
        'The original B sheet shows 14. Correct B using that evidence.~B මුල් පත්‍රයේ 14 යි. එය අනුව B නිවැරදි කරන්න.',
        0,
        24,
        1,
        24,
        '',
        14,
        'Use 14 from the original. Simply lowering 24 to 20 would pass the range check but still be wrong.~මුල් පත්‍රයේ 14 යොදන්න. 24 වෙනුවට 20 දැමුවොත් පරාසයට ගැළපුණත් වැරදියි.',
      ),
      set(
        'Summarise~සාරාංශය',
        'Find the mean of the three verified scores, 16, 14 and 12.~තහවුරු කළ 16, 14 හා 12 යන ලකුණුවල මධ්‍යන්‍යය සොයන්න.',
        0,
        20,
        1,
        0,
        '',
        14,
        'The sum is 42. Divide by the three entries to get 14 out of 20.~එකතුව 42 යි. ඇතුළත් කිරීම් තුනෙන් බෙදූ විට 20 න් 14 යි.',
      ),
    ),
    gardenLink: station(
      5,
      'The school garden uses three simulated moisture readings. The class sets a 30% alert rule just for this model.~පාසල් උයනේ ආදර්ශ තෙතමන කියවීම් තුනක් ඇත. මේ ආකෘතිය සඳහා පමණක් පන්තිය 30% ක දැනුම්දීමේ සීමාවක් තබයි.',
      spot(
        'Sensor~සංවේදකය',
        'Tap the bed with a reading below 30%.~30% ට අඩු කියවීම ඇති පාත්තිය තෝරන්න.',
        'A · 24%|B · 42%|C · 35%',
        sensors.findIndex((x) => x < threshold),
        'Only A falls below the class threshold. The sensor supplies data for a decision.~පන්තියේ සීමාවට වඩා අඩු A පමණයි. සංවේදකය තීරණයට දත්ත දෙයි.',
      ),
      set(
        'Threshold~සීමාව',
        'How many percentage points below 30% is the 24% reading?~24% කියවීම 30% ට වඩා ප්‍රතිශතාංක කීයක් අඩුද?',
        0,
        30,
        1,
        0,
        '',
        threshold - sensors[0],
        '30 − 24 = 6 percentage points. This gap describes a reading. It does not specify a water volume.~30 − 24 = ප්‍රතිශතාංක 6 යි. මෙය කියවීම් අතර වෙනසයි. එයින් ජල පරිමාවක් නොකියවේ.',
      ),
      choice(
        'Response~ප්‍රතිචාරය',
        'A sensor gives an unexpected low reading. What should the garden team do first?~අපේක්ෂා නොකළ අඩු අගයක් ලැබුණා. උද්‍යාන කණ්ඩායම මුලින් කළ යුත්තේ කුමක්ද?',
        'Ignore all sensors~සියලු සංවේදක නොසලකන්න|Check the sensor and compare a fresh reading~සංවේදකය පරීක්ෂා කර නව කියවීමක් සසඳන්න|Apply the same response to all beds~සියලු පාත්තිවලට එකම ක්‍රියාව කරන්න',
        1,
        'A fresh observation can reveal a faulty reading. Domain knowledge helps interpret the alert.~නව නිරීක්ෂණයකින් කියවීමේ දෝෂයක් හඳුනාගත හැකියි. දැනුම්දීම අර්ථ දැක්වීමට විෂය දැනුමත් අවශ්‍යයි.',
      ),
    ),
    fairAccess: station(
      6,
      'Plan the final announcement. Help every team see the result while protecting personal details and reducing waste.~අවසාන නිවේදනය සැලසුම් කරන්න. පුද්ගලික තොරතුරු රැක අපද්‍රව්‍ය අඩු කරමින් සියලු කණ්ඩායම්වලට ප්‍රතිඵල දෙන්න.',
      choice(
        'Privacy~පෞද්ගලිකත්වය',
        'The audience needs only the winning team. What belongs on the public board?~ප්‍රේක්ෂකයන්ට අවශ්‍ය දිනූ කණ්ඩායම පමණයි. පොදු තිරයට යවන්නේ කුමක්ද?',
        'Home addresses~නිවසේ ලිපින|Team code and result~කණ්ඩායම් කේතය හා ප්‍රතිඵලය|Personal phone numbers~පෞද්ගලික දුරකථන අංක',
        1,
        'Publish only the information needed for the announcement. Keep individual records private.~නිවේදනයට අවශ්‍ය දත්ත පමණක් පෙන්වන්න. පුද්ගල වාර්තා පෞද්ගලිකව තබන්න.',
      ),
      choice(
        'Access~ප්‍රවේශය',
        'Some families have no mobile data. How can they see the same announcement?~සමහර පවුල්වලට ජංගම දත්ත නැහැ. ඔවුන්ට එම නිවේදනයම පෙන්වන්නේ කෙසේද?',
        'Send a larger video~විශාල වීඩියෝවක් යවන්න|Use an app only~යෙදුමක් පමණක් යොදන්න|Add a school noticeboard copy~පාසල් දැන්වීම් පුවරුවේත් පිටපතක් තබන්න',
        2,
        'A printed copy offers a second route to the same information for families without connectivity.~මුද්‍රිත පිටපතෙන් සම්බන්ධතාව නැති පවුල්වලටත් එකම තොරතුරු ලබාගත හැකියි.',
      ),
      choice(
        'Reuse~නැවත භාවිතය',
        'The display still works after the event. Which choice prevents unnecessary electronic waste?~උත්සවයෙන් පසු තිරය තවම ක්‍රියා කරයි. ඉලෙක්ට්‍රොනික අපද්‍රව්‍ය අඩු කරන තේරීම කුමක්ද?',
        'Discard it today~අදම විසි කරන්න|Reuse it in the classroom~පන්ති කාමරයේ යළි භාවිත කරන්න|Buy a new one for each event~සෑම උත්සවයටම අලුත් එකක් ගන්න',
        1,
        'A working display can serve another class. Reserve appropriate electronics recycling for items at the end of useful life.~වැඩ කරන තිරය තවත් පන්තියකට ප්‍රයෝජනවත්. භාවිත කාලය අවසන් වූ විට සුදුසු ඉලෙක්ට්‍රොනික ප්‍රතිචක්‍රීකරණයට යොමු කරන්න.',
      ),
    ),
  };
}
