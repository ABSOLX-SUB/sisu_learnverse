import { ictUnits } from './guide.js';
import { lessonTools } from '../bst/lesson-tools.js';
import { bank } from './analysis-quiz.js';
const unit = ictUnits[6];
export const jobs = unit.stations.map(([id, page, name, topic]) => {
  const [prompt, a, b, c, reason] = bank[id].check;
  return {
    id,
    page,
    name,
    topic,
    code: topic,
    grade: unit.grade,
    zone: unit.unit - 1,
    check: { prompt, options: [a, b, c], reason },
  };
});
export function analysisCourse(t) {
  const { lesson, pick, set } = lessonTools((a, b = a) => t(a, b));
  const lab = (i, intro, ...steps) => lesson(jobs[i].name, intro, steps, [0, 1, 2, 3]);
  const choice = (label, prompt, choices, answer, why) => {
    // The shared player starts at value zero, before the learner chooses.
    if (answer === 0) {
      choices.push(choices.shift());
      answer = 2;
    }
    return { ...pick(label, prompt, choices, answer, why), animateAnswer: true };
  };
  const dial = (label, prompt, min, max, start, answer, why, step = 1) =>
    set(label, prompt, min, max, step, start, '', answer, why);
  const select = (label, prompt, bitLabels, answer, why) => {
    const q = dial(label, prompt, 0, 2 ** bitLabels.length - 1, 0, answer, why);
    q.dial.format = (v) =>
      bitLabels.filter((_, i) => v & (1 << (bitLabels.length - i - 1))).join(' + ') || '—';
    return { ...q, bitLabels, switchOnly: true };
  };
  return {
    seatGate: lab(
      0,
      'A student sends a request into the booking system. A confirmation goes back out. Watch how the remaining seats control the next booking.~සිසුවා පද්ධතියට ඉල්ලීමක් යවයි. තහවුරු කිරීමක් ආපසු ලැබේ. ඉතිරි ආසන ගණන ඊළඟ වෙන් කිරීමට බලපාන අයුරු බලන්න.',
      dial(
        'Capacity~ධාරිතාව',
        'Set up two rows of four seats. How many places can you offer?~පේළි දෙකකට ආසන හතර බැගින් සකසන්න. මුළු ගණන කීයද?',
        1,
        8,
        2,
        8,
        '2 × 4 gives eight seats. This is the limit before any requests arrive.~2 × 4 අනුව ආසන අටකි. ඉල්ලීම් ලැබීමට පෙර සීමාව මෙයයි.',
      ),
      dial(
        'Input~ආදානය',
        'Six different students send one request each. Set the request count.~සිසුන් හය දෙනෙක් එක් ඉල්ලීම බැගින් එවති. ඉල්ලීම් ගණන සකසන්න.',
        0,
        10,
        0,
        6,
        'Each valid request takes one place. Eight minus six leaves two.~වලංගු ඉල්ලීමකට එක් ආසනයක් ගත වේ. අටෙන් හයක් ගිය විට දෙකක් ඉතිරියි.',
      ),
      dial(
        'Feedback~ප්‍රතිපෝෂණය',
        'Send the smallest number of extra requests that closes booking.~වෙන් කිරීම නතර කිරීමට අවශ්‍ය අවම අමතර ඉල්ලීම් ගණන යවන්න.',
        0,
        5,
        0,
        2,
        'Two more fill the room. A zero balance closes the gate. Later requests cannot take a seat.~තවත් දෙකකින් ආසන පිරේ. ශේෂය බිංදුව වූ විට දොර වැසේ. පසුව එන ඉල්ලීම්වලට ආසන නොලැබේ.',
      ),
      choice(
        'Boundary~සීමාව',
        'Which item crosses the software boundary towards the student after a successful booking?~සාර්ථක වෙන් කිරීමකින් පසු මෘදුකාංගයේ සීමාව හරහා සිසුවාට යන්නේ කුමක්ද?',
        ['Seat counter~ආසන ගණකය', 'Confirmation~තහවුරු කිරීම', 'Incoming request~ලැබෙන ඉල්ලීම'],
        1,
        'The student is outside the software. The confirmation is an output. The counter stays inside.~සිසුවා මෘදුකාංගයෙන් පිටත සිටී. තහවුරුව ප්‍රතිදානයකි. ගණකය ඇතුළත පවතී.',
      ),
    ),
    reportDesk: lab(
      1,
      'One registration desk supplies several decisions. Follow a booking from its receipt to a report and a forecast.~එක් ලියාපදිංචි කවුළුවක දත්ත තීරණ කිහිපයකට යොදා ගත හැකියි. රිසිට්පතේ සිට වාර්තාව හා පුරෝකථනය දක්වා බලන්න.',
      choice(
        'TPS',
        'Which system records each confirmed place as it happens?~එක් එක් වෙන් කිරීම සිදු වන විටම සටහන් කරන්නේ කුමන පද්ධතියද?',
        ['DSS', 'MIS', 'TPS'],
        2,
        'A transaction processing system (TPS) saves each booking and issues a receipt.~ගනුදෙනු සැකසුම් පද්ධතිය (TPS) එක් එක් වෙන් කිරීම සුරැක රිසිට්පතක් නිකුත් කරයි.',
      ),
      dial(
        'MIS',
        'The MIS report shows 12 bookings on Monday and 8 on Tuesday. Set the total.~MIS වාර්තාවේ සඳුදා 12 ක් හා අඟහරුවාදා 8 ක් ඇත. එකතුව සකසන්න.',
        0,
        30,
        12,
        20,
        'A management information system (MIS) summarises transactions. The total is 12 + 8 = 20.~කළමනාකරණ තොරතුරු පද්ධතිය (MIS) ගනුදෙනු සාරාංශ කරයි. එකතුව 12 + 8 = 20 යි.',
      ),
      dial(
        'DSS',
        'A decision support system models demand. Add enough seats to the 20 available to meet 26 requests exactly.~තීරණ සහාය පද්ධතියෙන් ඉල්ලුම බලමු. ඉල්ලීම් 26 සඳහා ආසන 20 ට අවශ්‍ය ගණන පමණක් එක් කරන්න.',
        0,
        10,
        0,
        6,
        'The DSS lets you vary supply. Six extra seats close the gap without leaving spare places.~DSS මඟින් සැපයුම වෙනස් කර බලන්න පුළුවන්. තවත් ආසන හයකින් හිඟය හරියටම පිරේ.',
      ),
      choice(
        'ESS',
        'Which system gives the principal a strategic overview of five years of demand?~වසර පහක ඉල්ලුම පිළිබඳ උපායමාර්ගික දළ දැක්මක් විදුහල්පතිට දෙන්නේ කුමක්ද?',
        ['ESS', 'TPS', 'OAS'],
        0,
        'An executive support system (ESS) shows long-term trends for senior leaders.~විධායක සහාය පද්ධතිය (ESS) ඉහළ කළමනාකරණයට දිගුකාලීන ප්‍රවණතා පෙන්වයි.',
      ),
    ),
    formTrial: lab(
      2,
      'Students try a paper form for three simultaneous workshops. Test what happens when they mark two boxes, then revise the design.~එකම වේලාවේ වැඩමුළු තුනකට කඩදාසි පෝරමයක් අත්හදා බලමු. කොටු දෙකක් ලකුණු කළ විට සිදුවන දේ බලා සැලසුම වෙනස් කරන්න.',
      select(
        'Prototype~මූලාකෘතිය',
        'Reproduce a clash. Tick A and C on the first form.~ගැටුම නැවත පෙන්වන්න. මුල් පෝරමයේ A හා C ලකුණු කරන්න.',
        ['A', 'B', 'C'],
        5,
        'Independent checkboxes allow both A and C even though they run at the same time.~ස්වාධීන සලකුණු කොටු නිසා එකම වේලාවේ A හා C දෙකම තෝරාගත හැකියි.',
      ),
      choice(
        'Control~පාලකය',
        'Which control allows at most one choice from a group?~සමූහයකින් උපරිම එක් තේරීමකට ඉඩ දෙන්නේ කුමක්ද?',
        [
          'Checkboxes~සලකුණු කොටු',
          'Grouped radio buttons~එක් කාණ්ඩයක රේඩියෝ බොත්තම්',
          'Text area~පෙළ කොටුව',
        ],
        1,
        'Grouped radio buttons replace the old selection. Make the group required to ensure exactly one choice.~එක් කාණ්ඩයක රේඩියෝ බොත්තමක් තේරූ විට පෙර තේරීම ඉවත් වේ. එක් තේරීමක් අනිවාර්ය කරන්න.',
      ),
      dial(
        'Retest~නැවත පරීක්ෂාව',
        'Move the single selection from A to C. Use 1 for A, 2 for B and 3 for C.~තනි තේරීම A සිට C වෙත ගෙන යන්න. A සඳහා 1, B සඳහා 2 හා C සඳහා 3 යොදන්න.',
        1,
        3,
        1,
        3,
        'Only C remains selected. Test the same rule again when the server receives the form.~C පමණක් තේරී ඇත. සේවාදායකයට පෝරමය ලැබෙන විටත් එම නීතිය පරීක්ෂා කරන්න.',
      ),
      choice(
        'Iteration~පුනරාවර්තනය',
        'Users still change their minds. Which plan gets feedback each week?~පරිශීලක අවශ්‍යතා තවමත් වෙනස් වේ. සතිපතා ප්‍රතිචාර ලැබෙන සැලසුම කුමක්ද?',
        [
          'Freeze the first form~මුල් පෝරමය ස්ථිර කිරීම',
          'Wait until release~නිකුතුව තෙක් සිටීම',
          'Show a working version each week~සතිපතා වැඩ කරන අනුවාදයක් පෙන්වීම',
        ],
        2,
        'Short Agile iterations let students try changes before the next round of work.~Agile ක්‍රමයේ කෙටි වට නිසා ඊළඟ වටයට පෙර වෙනස්කම් අත්හදා බැලිය හැකියි.',
      ),
    ),
    releasePath: lab(
      3,
      'A student may book a particular workshop only once. Follow that rule through analysis, design, coding and testing.~සිසුවකුට එකම වැඩමුළුව වෙන් කළ හැක්කේ වරක් පමණි. විශ්ලේෂණය, සැලසුම, කේතනය හා පරීක්ෂාව හරහා නීතිය හඹා යන්න.',
      choice(
        'Analysis~විශ්ලේෂණය',
        'Which statement describes the need before choosing technology?~තාක්ෂණය තේරීමට පෙර අවශ්‍යතාව කියන්නේ කුමන ප්‍රකාශයද?',
        [
          'Prevent duplicate bookings~ද්විත්ව වෙන් කිරීම් වළක්වන්න',
          'Install a database~දත්ත සමුදායක් ස්ථාපනය කරන්න',
          'Buy a server~සේවාදායකයක් ගන්න',
        ],
        0,
        'Analysis defines what the school needs. The staff want each student counted only once per workshop.~විශ්ලේෂණයෙන් අවශ්‍ය දේ හඳුනාගනී. එක් වැඩමුළුවකට සිසුවකු එක් වරක් පමණක් ගණන් කළ යුතුයි.',
      ),
      select(
        'Design~සැලසුම',
        'Select the smallest key that identifies a booking. S is student, W is workshop and T is time of entry.~වෙන් කිරීම හඳුනාගන්නා කුඩාම යතුර තෝරන්න. S සිසුවා, W වැඩමුළුව, T ඇතුළත් කළ වේලාවයි.',
        ['S', 'W', 'T'],
        6,
        'S and W together identify the booking. Including T would let a repeat through at a new time.~S හා W යුගලය වෙන් කිරීම හඳුනාගනී. T එක් කළොත් වෙනත් වේලාවක නැවත ඇතුළත් කළ හැකියි.',
      ),
      dial(
        'Build~සංවර්ධනය',
        'Set the maximum number of saved rows for the same student and workshop pair.~එකම සිසු හා වැඩමුළු යුගලයට සුරැකිය හැකි උපරිම පේළි ගණන සකසන්න.',
        0,
        4,
        3,
        1,
        'A unique pair allows the first booking. A second insert with the same pair fails.~අනන්‍ය යුගලය පළමු වෙන් කිරීමට ඉඩ දෙයි. එම යුගලය නැවත ඇතුළත් කිරීම අසාර්ථක වේ.',
      ),
      dial(
        'Test~පරීක්ෂාව',
        'Start with an empty table. Submit the same pair the fewest times needed to test a duplicate.~හිස් වගුවකින් අරඹන්න. අනුපිටපතක් පරීක්ෂා කිරීමට අවශ්‍ය අවම වාර ගණන එකම යුගලය යවන්න.',
        0,
        5,
        0,
        2,
        'Submit twice. Expect one saved row and one rejection. Record both results before deployment.~දෙවරක් යවන්න. එක් පේළියක් සුරැකී අනෙක ප්‍රතික්ෂේප විය යුතුයි. ස්ථාපනයට පෙර ප්‍රතිඵල දෙකම ලියන්න.',
      ),
    ),

    costPlan: lab(
      4,
      'Installation costs Rs 60,000. Annual savings are Rs 25,000 and support costs Rs 5,000 per year. Use thousands of rupees on the bench.~ස්ථාපනයට රු. 60,000 යි. වාර්ෂික ඉතිරිය රු. 25,000 යි. වාර්ෂික සහාය වියදම රු. 5,000 යි. රුපියල් දහස්වලින් ගණනය කරන්න.',
      dial(
        'Net~ශුද්ධ',
        'Savings are 25 thousand and support costs 5 thousand per year. Set the annual net saving in thousands.~වාර්ෂික ඉතිරිය දහස් 25 යි. සහායට දහස් 5 යි. වාර්ෂික ශුද්ධ ඉතිරිය දහස්වලින් සකසන්න.',
        0,
        30,
        25,
        20,
        'Net annual saving is 25 − 5 = 20 thousand rupees.~වාර්ෂික ශුද්ධ ඉතිරිය රුපියල් දහස් 25 − 5 = 20 යි.',
      ),
      dial(
        'Payback~ආපසු ගෙවීම',
        'Advance to the first full year when the savings cover the Rs 60,000 installation.~ඉතිරියෙන් රු. 60,000 ක ස්ථාපන වියදම පියවෙන පළමු සම්පූර්ණ වසරට යන්න.',
        0,
        6,
        0,
        3,
        'With constant annual savings, simple payback takes 60 ÷ 20 = 3 years.~වාර්ෂික ඉතිරිය ස්ථිර නම් සරල ආපසු ගෙවීමේ කාලය වසර 60 ÷ 20 = 3 යි.',
      ),
      dial(
        'Scenario~විකල්පය',
        'Support rises to Rs 10,000 a year. Advance to the new break-even year.~වාර්ෂික සහාය වියදම රු. 10,000 දක්වා ඉහළ යයි. වියදම පියවෙන නව වසර සොයන්න.',
        0,
        6,
        3,
        4,
        'Only 15 thousand remains each year. Four years save 60 thousand.~වසරකට දහස් 15 ක් ඉතිරි වේ. වසර හතරකින් දහස් 60 ක් ඉතිරි වේ.',
      ),
      choice(
        'Feasibility~ශක්‍යතාව',
        'The budget works but staff cannot use the form yet. What should you evaluate?~මුදල් ප්‍රමාණවත් වුවත් කාර්ය මණ්ඩලයට පෝරමය භාවිත කළ නොහැකියි. කුමක් ඇගයිය යුතුද?',
        [
          'Disk size~තැටි ඉඩ',
          'Operational feasibility~මෙහෙයුම් ශක්‍යතාව',
          'Payback only~ගෙවීමේ කාලය පමණයි',
        ],
        1,
        'Observe staff using the form and budget for training. A financial estimate alone cannot show readiness.~භාවිතය නිරීක්ෂණය කර පුහුණුවට මුදල් වෙන් කරන්න. මුදල් ඇස්තමේන්තුවෙන් පමණක් සූදානම මැනිය නොහැකියි.',
      ),
    ),
    bookingFlow: lab(
      5,
      'Map the student, the registration process and the bookings store. A data flow diagram (DFD) shows what travels along each arrow.~සිසුවා, ලියාපදිංචි ක්‍රියාවලිය හා වෙන් කිරීම් ගබඩාව දක්වන්න. දත්ත ගැලීම් රූපයේ (DFD) ඊතල දිගේ යන දත්ත බලන්න.',
      choice(
        'Evidence~සාක්ෂි',
        'How can you see where students actually wait at the desk?~සිසුන් සැබවින්ම රැඳී සිටින තැන හඳුනාගන්නේ කෙසේද?',
        [
          'Read the budget~අයවැය කියවීම',
          'Guess from the form~පෝරමයෙන් අනුමාන කිරීම',
          'Observe registration~ලියාපදිංචිය නිරීක්ෂණය',
        ],
        2,
        'Observation reveals queues. Interview students afterwards to find out why they waited.~නිරීක්ෂණයෙන් පෝලිම් පෙනේ. ප්‍රමාදයට හේතු දැනගැනීමට පසුව සිසුන් සමඟ සාකච්ඡා කරන්න.',
      ),
      select(
        'DFD',
        'Activate the two flows that save a request. A goes from student to process, B from process to store, C from process to student.~ඉල්ලීම සුරැකීමට ගැලීම් දෙක සක්‍රිය කරන්න. A සිසුවාගෙන් ක්‍රියාවලියට, B එතැනින් ගබඩාවට, C ක්‍රියාවලියෙන් සිසුවාට යයි.',
        ['A', 'B', 'C'],
        6,
        'A carries the request. The process checks it and B carries the accepted booking to storage.~A ඉල්ලීම ගෙනෙයි. ක්‍රියාවලිය එය පරීක්ෂා කරයි. B පිළිගත් වෙන් කිරීම ගබඩාවට ගෙන යයි.',
      ),
      select(
        'Output~ප්‍රතිදානය',
        'The booking is saved. Activate only the arrow that returns the confirmation.~වෙන් කිරීම සුරැකිණි. තහවුරුව ආපසු යවන ඊතලය පමණක් සක්‍රිය කරන්න.',
        ['A', 'B', 'C'],
        1,
        'C returns confirmation to the student. The data store never sends directly to an external user in this DFD.~C මඟින් සිසුවාට තහවුරුව ලැබේ. මේ රූපයේ ගබඩාවෙන් බාහිර පරිශීලකයාට කෙළින්ම දත්ත නොයවයි.',
      ),
      dial(
        'Response~ප්‍රතිචාරය',
        'Confirm in at most two seconds. Set the slowest allowed response in seconds.~තත්පර දෙකක් ඇතුළත තහවුරු කරන්න. අවසර ඇති වැඩිම කාලය තත්පරවලින් සකසන්න.',
        1,
        5,
        5,
        2,
        'Two seconds is a measurable performance constraint. Sending the confirmation is the function.~තත්පර දෙක යනු මැනිය හැකි කාර්යසාධන සීමාවකි. තහවුරුව යැවීම කාර්යයයි.',
      ),
    ),
    fieldRules: lab(
      6,
      'Define the fields before choosing software. Student 001 is applying for workshop W2. The room holds eight people.~මෘදුකාංගය තේරීමට පෙර ක්ෂේත්‍ර අර්ථ දක්වන්න. 001 සිසුවා W2 වැඩමුළුවට අයදුම් කරයි. කාමරයේ ඉඩ අටකි.',
      choice(
        'ID',
        'Which type keeps all three characters of student ID 001?~001 සිසු අංකයේ අක්ෂර තුනම රැකෙන්නේ කුමන වර්ගයෙන්ද?',
        ['Text~පෙළ', 'Integer~පූර්ණ සංඛ්‍යා', 'Boolean~බූලීය'],
        0,
        'Text keeps the two leading zeros. An integer would store the value 1.~පෙළ ලෙස මුල් බිංදු දෙකම රැකේ. පූර්ණ සංඛ්‍යාවක් ලෙස ගබඩා වන්නේ 1 යි.',
      ),
      dial(
        'Range~පරාසය',
        'Set the lowest legal value of seats remaining when all seats are taken.~ආසන සියල්ල පිරුණු විට ඉතිරි ආසන සඳහා අවම වලංගු අගය සකසන්න.',
        -2,
        8,
        5,
        0,
        'Zero means full. A negative count breaks the rule 0 ≤ seats ≤ 8.~බිංදුවෙන් පිරී ඇති බව දැක්වේ. ඍණ ගණනක් 0 ≤ seats ≤ 8 නීතිය කඩ කරයි.',
      ),
      select(
        'References~යොමු',
        'Which fields must match existing records? S is student ID, W is workshop ID and N is the remaining count.~පවතින වාර්තාවලට ගැළපිය යුතු ක්ෂේත්‍ර තෝරන්න. S සිසු අංකය, W වැඩමුළු අංකය, N ඉතිරි ගණනයි.',
        ['S', 'W', 'N'],
        6,
        'Look up S in Students and W in Workshops. N is a count with a range check.~S සිසු වගුවෙන් හා W වැඩමුළු වගුවෙන් සොයන්න. N සඳහා පරාසය පරීක්ෂා කරන්න.',
      ),
      choice(
        'Balance~තුලනය',
        'Split registration into checking and saving. Which external flows must stay the same?~ලියාපදිංචිය පරීක්ෂාව හා සුරැකීම ලෙස බෙදූ විට පෙර ලෙස තිබිය යුතු බාහිර ගැලීම් මොනවාද?',
        [
          'Only the request~ඉල්ලීම පමණි',
          'Request and confirmation~ඉල්ලීම හා තහවුරුව',
          'Only internal checks~ඇතුළත පරීක්ෂා පමණි',
        ],
        1,
        'A balanced lower-level DFD preserves the inputs and outputs of its parent process.~තුලනය වූ පහළ මට්ටමේ රූපය ඉහළ ක්‍රියාවලියේ ආදාන හා ප්‍රතිදාන රකී.',
      ),
    ),
    edgeTests: lab(
      7,
      'The form should accept groups of 1 to 20. A developer wrote 1 ≤ n < 20. Compare expected and actual results, then fix the rule.~පෝරමය 1 සිට 20 දක්වා කණ්ඩායම් පිළිගත යුතුයි. කේතයේ 1 ≤ n < 20 ලෙස ඇත. අපේක්ෂිත හා සැබෑ ප්‍රතිඵල සසඳා දෝෂය නිවැරදි කරන්න.',
      dial(
        'Lower edge~පහළ සීමාව',
        'Groups of 1 to 20 are valid. Test the whole number immediately below this range.~1 සිට 20 දක්වා වලංගුයි. පරාසයට වහාම පහළින් ඇති පූර්ණ සංඛ්‍යාව පරීක්ෂා කරන්න.',
        0,
        21,
        5,
        0,
        'Zero should be rejected. The program rejects it, so the test passes.~බිංදුව ප්‍රතික්ෂේප කළ යුතුයි. වැඩසටහන එය ප්‍රතික්ෂේප කරන නිසා පරීක්ෂාව සමත්.',
      ),
      dial(
        'Failure~දෝෂය',
        'Find the one group size that gives a different result from the requirement.~අවශ්‍යතාවට වඩා වෙනස් ප්‍රතිඵලයක් දෙන එකම කණ්ඩායම් ප්‍රමාණය සොයන්න.',
        0,
        21,
        10,
        20,
        '20 is valid. The strict upper bound rejects it. This is a failed test.~20 වලංගුයි. ඉහළ සීමාව ඇතුළත් නැති නිසා එය ප්‍රතික්ෂේප වේ. පරීක්ෂාව අසමත්.',
      ),
      choice(
        'Fix~නිවැරදි කිරීම',
        'Keep the lower bound. Which upper condition repairs the form?~පහළ සීමාව තබා පෝරමය නිවැරදි කරන ඉහළ කොන්දේසිය තෝරන්න.',
        ['n < 20', 'n ≤ 21', 'n ≤ 20'],
        2,
        'Including 20 fixes the last valid value and still rejects 21.~20 ඇතුළත් කළ විට අවසාන වලංගු අගය පිළිගනී. 21 තවමත් ප්‍රතික්ෂේප වේ.',
      ),
      select(
        'Retest~නැවත පරීක්ෂාව',
        'After the fix, mark every input the form should accept.~නිවැරදි කළ පසු පෝරමය පිළිගත යුතු සියලු ආදාන ලකුණු කරන්න.',
        ['0', '1', '10', '20', '21'],
        14,
        '1, 10 and 20 pass the input rule. Rejecting 0 and 21 is also correct. Rerun all five tests.~1, 10 හා 20 පිළිගනී. 0 හා 21 ප්‍රතික්ෂේප කිරීමත් නිවැරදියි. පරීක්ෂා පහම නැවත කරන්න.',
      ),
    ),

    rolloutDesk: lab(
      8,
      'Move 120 records to the new register. Keep a backup and compare IDs before students switch systems.~වාර්තා 120 ක් නව ලේඛනයට මාරු කරන්න. උපස්ථ පිටපතක් තබා පද්ධතිය මාරු කිරීමට පෙර අංක සසඳන්න.',
      dial(
        'Import~ආයාතය',
        'The first import copied 118 of 120 records. Set the number still missing.~පළමු වරට වාර්තා 120 න් 118 ක් පිටපත් විය. අඩු ගණන සකසන්න.',
        0,
        6,
        0,
        2,
        '120 − 118 = 2. Matching totals later will still require checking individual IDs.~120 − 118 = 2 යි. එකතුව පසුව ගැළපුණත් එක් එක් අංකය සසඳන්න.',
      ),
      select(
        'IDs',
        'Old IDs end in 17, 18, 19, 20. The new list has only 17 and 19 in this group. Recover the two missing records.~පැරණි ලැයිස්තුවේ 17, 18, 19, 20 ඇත. නව එකේ මේ කාණ්ඩයෙන් ඇත්තේ 17 හා 19 පමණි. අඩු දෙක යළි ලබාගන්න.',
        ['17', '18', '19', '20'],
        5,
        'Restore 18 and 20 once each. Compare the values as well as the IDs.~18 හා 20 එක් වර බැගින් යළි ගන්න. අංක මෙන්ම අගයන්ද සසඳන්න.',
      ),
      dial(
        'Pilot~නියමු ක්‍රමය',
        'Try every feature in just one of four classes first. Set the number of classes switching now.~පන්ති හතරෙන් එකක පමණක් මුලින් සියලු පහසුකම් අත්හදා බලන්න. දැන් මාරු කරන පන්ති ගණන සකසන්න.',
        1,
        4,
        4,
        1,
        'One class tests the full system. This pilot limits the number of users affected by a fault.~එක් පන්තියක් සම්පූර්ණ පද්ධතිය පරීක්ෂා කරයි. නියමු ක්‍රමයෙන් දෝෂයක බලපෑම සීමා වේ.',
      ),
      choice(
        'Changeover~මාරුව',
        'For one week, staff enter the same bookings in both systems to compare results. Name the approach.~සතියක් පුරා එකම වෙන් කිරීම් පද්ධති දෙකටම ඇතුළත් කර ප්‍රතිඵල සසඳයි. ක්‍රමය නම් කරන්න.',
        ['Parallel~සමාන්තර', 'Direct~සෘජු', 'Phased~අදියර'],
        0,
        'Parallel operation keeps the old system available during comparison. It doubles some work.~සමාන්තර ක්‍රමයේ සසඳන කාලය තුළ පැරණි පද්ධතියත් පවතී. සමහර වැඩ දෙවරක් කළ යුතුයි.',
      ),
    ),
    packageFit: lab(
      9,
      'A vendor offers five features. A to D cover sign-up, search, reports and export. E blocks duplicate bookings and is mandatory.~සැපයුම්කරු පහසුකම් පහක් දක්වයි. A සිට D දක්වා ලියාපදිංචිය, සෙවීම, වාර්තා හා නිර්යාතයයි. ද්විත්ව වෙන් කිරීම් වළක්වන E අනිවාර්යයි.',
      select(
        'Trial~අත්හදා බැලීම',
        'The trial passes every feature except E. Mark the features that passed.~අත්හදා බැලීමේදී E හැර සියල්ල සමත්. සමත් වූ පහසුකම් ලකුණු කරන්න.',
        ['A', 'B', 'C', 'D', 'E'],
        30,
        'Four of five pass. The empty E slot shows the missing mandatory feature.~පහෙන් හතරක් සමත්. හිස් E ස්ථානයෙන් අඩු අනිවාර්ය පහසුකම පෙනේ.',
      ),
      dial(
        'Fit~ගැළපීම',
        'Four of five equally weighted features passed. Set the percentage covered.~සමාන බරක් ඇති පහසුකම් පහෙන් හතරක් සමත්. ගැළපුණු ප්‍රතිශතය සකසන්න.',
        0,
        100,
        0,
        80,
        '4 ÷ 5 × 100 = 80%. The missing requirement still matters.~4 ÷ 5 × 100 = 80% යි. අඩු අවශ්‍යතාව තවමත් වැදගත්.',
        5,
      ),
      choice(
        'Acceptance~පිළිගැනීම',
        'The vendor says a setting enables E. What evidence should you request before buying?~සැකසුමකින් E සක්‍රිය කළ හැකි බව කියයි. මිලදී ගැනීමට පෙර ඉල්ලන සාක්ෂිය කුමක්ද?',
        [
          'A lower price~අඩු මිලක්',
          'A duplicate booking test~ද්විත්ව වෙන් කිරීමේ පරීක්ෂාවක්',
          'A brochure~ප්‍රචාරක පත්‍රිකාවක්',
        ],
        1,
        'Try the same student and workshop twice. Verify only one booking is saved with E enabled.~E සක්‍රිය කර එකම සිසු හා වැඩමුළු යුගලය දෙවරක් යවන්න. එකක් පමණක් සුරැකෙන බව බලන්න.',
      ),
      dial(
        'Cost~පිරිවැය',
        'The licence costs 30 thousand once and support costs 5 thousand per year. Set the three-year total in thousands.~බලපත්‍රයට එක් වරක් දහස් 30 යි. සහායට වසරකට දහස් 5 යි. වසර තුනක එකතුව දහස්වලින් සකසන්න.',
        30,
        60,
        30,
        45,
        '30 + 3 × 5 = 45 thousand. Compare costs only after verifying all mandatory functions.~30 + 3 × 5 = දහස් 45 යි. අනිවාර්ය කාර්ය සියල්ල තහවුරු කළ පසු වියදම් සසඳන්න.',
        5,
      ),
    ),
  };
}
