import { ictUnits } from './guide.js';
import { workshopJobs, workshopTools } from './workshop-tools.js';

// Each row holds a question, correct choice, two alternatives and a worked explanation.
export const bank = {
  auditAI: {
    check: [
      'Which cases should you reserve for a final evaluation?~අවසන් ඇගයීමට වෙන් කළ යුත්තේ කුමන අවස්ථාද?',
      'Unseen examples~කලින් නොදුටු උදාහරණ',
      'Only training examples~පුහුණු උදාහරණ පමණි',
      'Only correct predictions~නිවැරදි අනාවැකි පමණි',
      'Fresh examples test whether the pattern works beyond the training set.~පුහුණු දත්තවලින් පිටතත් රටාව වලංගුදැයි නව දත්තවලින් බලයි.',
    ],
    questions: [
      [
        'A programmer writes “flag any score below 40”. Where did this rule come from?~ක්‍රමලේඛකයකු ලකුණු 40 ට අඩු නම් ලකුණු කරන්නැයි ලියයි. නීතිය සැකසුවේ කවුද?',
        'The programmer~ක්‍රමලේඛකයා',
        'A training algorithm~පුහුණු ඇල්ගොරිතමයක්',
        'The test set~පරීක්ෂණ දත්ත',
        'The programmer chose the threshold directly.~සීමාව කෙළින්ම තෝරා ඇත්තේ ක්‍රමලේඛකයායි.',
      ],
      [
        'A model adjusts its parameters using labelled examples. Which process is this?~නිවැරදි පිළිතුරු සහිත උදාහරණ අනුව ආකෘතියක පරාමිති සකසයි. ක්‍රියාවලිය කුමක්ද?',
        'Training~පුහුණු කිරීම',
        'Printing~මුද්‍රණය',
        'Sorting by name~නමින් පෙළගැස්වීම',
        'The model learns patterns from examples during training.~පුහුණුවේදී ආකෘතිය උදාහරණවලින් රටා හඳුනාගනී.',
      ],
      [
        'A class has 40 requests. Six need help. All are marked routine. How many decisions are correct?~ඉල්ලීම් 40 න් 6 කට උදව් අවශ්‍යයි. සියල්ල සාමාන්‍ය ලෙස සලකයි. නිවැරදි තීරණ කීයද?',
        '34',
        '6',
        '40',
        '40 − 6 = 34 routine requests were classified correctly.~40 − 6 = 34 ක් සාමාන්‍ය ලෙස නිවැරදිව හඳුනාගෙන ඇත.',
      ],
      [
        'The system flags a routine request. What happened?~සාමාන්‍ය ඉල්ලීමක් උදව් අවශ්‍ය ලෙස නම් කළේ නම් සිදු වූයේ කුමක්ද?',
        'False positive~වැරදි අනතුරු ඇඟවීමක්',
        'Missed case~මඟ හැරුණු අවස්ථාවක්',
        'Correct alert~නිවැරදි ඇඟවීමක්',
        'A false positive is an alert for a case that did not need one.~උදව් අනවශ්‍ය අවස්ථාවකට ඇඟවීමක් දීම මෙවැනි දෝෂයකි.',
      ],
      [
        'Of 10 requests needing help, 8 were flagged. What fraction did we find?~උදව් අවශ්‍ය 10 න් 8 ක් හඳුනා ගත්තා. හඳුනාගත් ප්‍රතිශතය කීයද?',
        '80%',
        '20%',
        '8%',
        'Divide the eight detected cases by all ten that need help. 8 ÷ 10 × 100 = 80%.~හඳුනාගත් 8 උදව් අවශ්‍ය මුළු 10 න් බෙදන්න. 8 ÷ 10 × 100 = 80% යි.',
      ],
    ],
  },
  hallAgents: {
    check: [
      'Which action distinguishes a booking agent from a saved timetable?~වෙන්කිරීමේ කාරකයකු සුරැකි කාලසටහනකට වඩා වෙනස් වන්නේ කෙසේද?',
      'It proposes a free time~නිදහස් වේලාවක් යෝජනා කරයි',
      'It has a filename~ගොනු නමක් ඇත',
      'It holds dates~දින ගබඩා කරයි',
      'The agent observes availability and acts towards a goal.~කාරකය පවතින තත්ත්වය නිරීක්ෂණය කර අරමුණට අනුව ක්‍රියා කරයි.',
    ],
    questions: [
      [
        'What does a hall agent need to observe before proposing a time?~වේලාවක් යෝජනා කිරීමට පෙර කාරකය බැලිය යුත්තේ කුමක්ද?',
        'Current bookings~දැනට ඇති වෙන්කිරීම්',
        'The file colour~ගොනුවේ වර්ණය',
        'The keyboard layout~යතුරු පුවරුවේ සැකැස්ම',
        'Existing bookings tell the agent which slots are free.~නිදහස් කාල කොටස් දැනගැනීමට පවතින වෙන්කිරීම් අවශ්‍යයි.',
      ],
      [
        'Two agents both see 09:00 free. What prevents a double booking?~කාරක දෙකටම 09:00 හිස්ව පෙනේ. ද්විත්ව වෙන්කිරීම වළක්වන්නේ කුමක්ද?',
        'One shared check and reservation at a time~වරකට එක බැගින් පරීක්ෂා කර වෙන් කිරීම',
        'Both write independently~දෙදෙනාම ස්වාධීනව ලිවීම',
        'Both keep old copies~පැරණි පිටපත් තබා ගැනීම',
        'The second request must see the first confirmed reservation.~දෙවන ඉල්ලීම සලකන විට පළමු වෙන්කිරීම දෘශ්‍ය විය යුතුයි.',
      ],
      [
        'A has 09:00 and 10:00 is blocked. What is the next free hour if 11:00 is open?~A ට 09:00 ලැබී ඇත. 10:00 වසා ඇත. 11:00 හිස් නම් ඊළඟ නිදහස් වේලාව කුමක්ද?',
        '11:00',
        '10:00',
        '09:00',
        'Skip both the occupied and blocked slots.~වෙන් කළ හා වසා ඇති වේලා දෙකම මඟ හරින්න.',
      ],
      [
        'Which message helps another agent choose a different time?~වෙනත් වේලාවක් තෝරා ගැනීමට අනෙක් කාරකයට උපකාරී වන පණිවිඩය කුමක්ද?',
        '09:00 confirmed for A~09:00 A සඳහා වෙන් කළා',
        'Hall painted~ශාලාව පාට කළා',
        'Request created~ඉල්ලීම සෑදුවා',
        'A confirmation says which resource is no longer available.~තහවුරු කිරීමෙන් තවදුරටත් ලබාගත නොහැකි වේලාව දැක්වේ.',
      ],
      [
        'All times are taken. What should a cooperative agent do?~සියලු වේලා වෙන්කර ඇත. සහයෝගී කාරකය කුමක් කළ යුතුද?',
        'Report no availability~හිස් වේලා නැති බව දන්වන්න',
        'Overwrite a booking~වෙන්කිරීමක් මත ලියන්න',
        'Confirm twice~දෙවරක් තහවුරු කරන්න',
        'Reporting a wait preserves existing commitments.~බලා සිටීමට දැනුම් දීමෙන් පෙර වෙන්කිරීම් සුරැකේ.',
      ],
    ],
  },
  antPaths: {
    check: [
      'Which device can run this ant simulation?~මේ කුහුඹු අනුකරණය ක්‍රියාත්මක කළ හැක්කේ කුමකින්ද?',
      'A classical computer~සාම්ප්‍රදායික පරිගණකයකින්',
      'Only a quantum computer~ක්වොන්ටම් පරිගණකයකින් පමණි',
      'Only a real colony~සැබෑ ජනපදයකින් පමණි',
      'The program stores trail scores in ordinary memory and updates them with instructions.~වැඩසටහන සාමාන්‍ය මතකයේ ලකුණු තබා උපදෙස් මඟින් ඒවා යාවත්කාලීන කරයි.',
    ],
    questions: [
      [
        'Which idea inspires a trail-based search?~මාර්ගයේ සලකුණු අනුව සෙවීමට ආභාසය ලැබුණේ කුමකින්ද?',
        'Collective ant behaviour~කුහුඹුවන්ගේ සාමූහික හැසිරීම',
        'Screen size~තිර ප්‍රමාණය',
        'File compression~ගොනු සම්පීඩනය',
        'One ant leaves information that can influence later ants.~එක් කුහුඹුවකු තබන තොරතුරු පසුව යන කුහුඹුවන්ට බලපායි.',
      ],
      [
        'Two trails both measure 18 m. What is true if length is the only cost?~මාර්ග දෙකම මීටර 18 යි. දුර පමණක් සලකන විට කුමක් සත්‍යද?',
        'They tie~දෙකම සමානයි',
        'The first is shorter~පළමුවැන්න කෙටියි',
        'The last is shorter~අවසන් එක කෙටියි',
        'Equal lengths have equal cost in this model.~මේ ආකෘතියේ දුර සමාන නම් පිරිවැය සමානයි.',
      ],
      [
        'A new route measures 16 m. How much shorter is it than 22 m?~නව මාර්ගය මීටර 16 යි. එය මීටර 22 ට වඩා කොපමණ කෙටිද?',
        '6 m',
        '38 m',
        '4 m',
        'Subtract the lengths. 22 − 16 = 6 m.~දුර දෙකේ වෙනස 22 − 16 = මීටර 6 යි.',
      ],
      [
        'Which search idea borrows from evolution?~පරිණාමයෙන් ආභාසය ලැබූ සෙවුම් ක්‍රමය කුමක්ද?',
        'Select and vary promising candidates~සුදුසු විසඳුම් තෝරා වෙනස්කම් කිරීම',
        'Copy one answer forever~එකම පිළිතුර පිටපත් කිරීම',
        'Ignore every score~සියලු ලකුණු නොසලකා හැරීම',
        'Selection retains useful features. Variation introduces new possibilities.~තේරීමෙන් ප්‍රයෝජනවත් ලක්ෂණ රැකේ. වෙනස්කම් නව විසඳුම් ඇති කරයි.',
      ],
      [
        'A qubit is measured in the computational basis once. What is recorded?~කියුබිටයක් ගණන පදනමේ එක් වරක් මැනූ විට සටහන් වන්නේ කුමක්ද?',
        'One result, 0 or 1~0 හෝ 1 යන එක් ප්‍රතිඵලයක්',
        'Both values together~අගයන් දෙකම එකවර',
        'Every possible answer~සියලු පිළිතුරු',
        'A superposition can give different outcomes over repeated preparations. Each measurement here yields one bit.~අධිස්ථාපනයක් නැවත සකසා මැනීමේදී වෙනස් ප්‍රතිඵල ලැබිය හැකියි. එක් මිනුමකදී ලැබෙන්නේ එක් බිටයකි.',
      ],
    ],
  },
};
export const jobs = workshopJobs(ictUnits[12], bank);
export function trendCourse(t) {
  const { lab, choice, dial } = workshopTools(jobs, t);
  return {
    auditAI: lab(
      0,
      'A school receives 100 requests. Five need extra help. A system labels every request routine. Look for the five missed cases on the board, then try a different review policy.~පාසලට ඉල්ලීම් 100 ක් ලැබේ. පහකට විශේෂ උදව් අවශ්‍යයි. පද්ධතිය සියල්ල සාමාන්‍ය ලෙස නම් කරයි. පුවරුවේ මඟ හැරුණු පහ සොයා වෙනත් ප්‍රතිපත්තියක් අත්හදා බලන්න.',
      choice(
        'Learning~ඉගෙනීම',
        'Which system learns from examples?~උදාහරණවලින් ඉගෙන ගන්නේ කුමන පද්ධතියද?',
        [
          'Always mark routine~සියල්ල සාමාන්‍ය ලෙස ලකුණු කරයි',
          'Fit a model to past labelled requests~පෙර වර්ග කළ ඉල්ලීම් මත ආකෘතිය පුහුණු කරයි',
          'Flag every tenth request~සෑම දහවැන්නම ලකුණු කරයි',
        ],
        1,
        'A fixed rule follows written conditions. A trained model finds patterns in past examples and needs testing on new cases.~ස්ථිර නීතියක් ලියා ඇති කොන්දේසි අනුව ක්‍රියා කරයි. පුහුණු කළ ආකෘතිය පෙර දත්තවලින් රටා හඳුනා ගනී. එය නව දත්ත මත පරීක්ෂා කළ යුතුයි.',
      ),
      dial(
        'Accuracy (%)~නිවැරදි ප්‍රතිශතය',
        'Only 5 of 100 need help. All 100 are marked routine. Set the percentage of correct decisions.~100 න් 5 කට උදව් අවශ්‍යයි. සියල්ල සාමාන්‍ය ලෙස නම් කළ විට නිවැරදි ප්‍රතිශතය සකසන්න.',
        0,
        100,
        50,
        95,
        '95 routine decisions are correct. 95 ÷ 100 × 100 = 95%.~සාමාන්‍ය 95 නිවැරදියි. 95 ÷ 100 × 100 = 95% යි.',
        5,
      ),
      choice(
        'Missed cases~මඟ හැරුණු අවස්ථා',
        'At 95% accuracy, how many of the five who need help did this system find?~95% ක නිවැරදි බවක් තිබුණත් උදව් අවශ්‍ය පස්දෙනාගෙන් කී දෙනකු හඳුනා ගත්තාද?',
        ['5', '1', '0'],
        2,
        'No alerts means zero detected and five missed. These misses are false negatives.~ඇඟවීම් නැති නිසා හඳුනාගත් ගණන 0 යි. උදව් අවශ්‍ය පස්දෙනාම මඟ හැරී ඇත.',
      ),
      choice(
        'Human review~මානව සමාලෝචනය',
        'A second policy flags 10 requests including all 5 that need help. What should staff do?~දෙවන ක්‍රමයෙන් උදව් අවශ්‍ය 5 ද ඇතුළුව 10 ක් සලකුණු විය. කාර්ය මණ්ඩලය කළ යුත්තේ කුමක්ද?',
        [
          'Ignore every alert~ඇඟවීම් නොසලකන්න',
          'Review flagged cases and monitor misses~සලකුණු කළ ඒවා සමාලෝචනය කර මඟ හැරීම් ගැනත් බලන්න',
          'Trust the percentage alone~ප්‍රතිශතය පමණක් විශ්වාස කරන්න',
        ],
        1,
        'Both policies score 95%. This one finds all five and flags five routine requests too. People can check those alerts.~දෙකම 95% යි. දෙවැන්න උදව් අවශ්‍ය 5 ම සහ සාමාන්‍ය 5 ක් සලකුණු කරයි. එම ඇඟවීම් මිනිසුන්ට පරීක්ෂා කළ හැකියි.',
      ),
    ),

    hallAgents: lab(
      1,
      'Two clubs send software agents to book the same hall at 09:00. Each needs one hour. Watch the shared calendar change as requests arrive.~සංගම් දෙකක මෘදුකාංග කාරක දෙකක් එකම ශාලාව 09:00 ට ඉල්ලයි. එක් අයට පැයක් අවශ්‍යයි. ඉල්ලීම් ලැබෙද්දී පොදු කාලසටහන වෙනස් වන හැටි බලන්න.',
      choice(
        'Observe~නිරීක්ෂණය',
        'Both agents want 09:00. Which information should they read?~කාරක දෙකටම 09:00 අවශ්‍යයි. ඔවුන් කියවිය යුතු තොරතුර කුමක්ද?',
        [
          'Yesterday’s timetable~ඊයේ කාලසටහන',
          'The live hall calendar~ශාලාවේ වත්මන් කාලසටහන',
          'Only the club name~සංගමයේ නම පමණි',
        ],
        1,
        'An agent observes its environment before choosing an action. Both may initially see the same free hour.~කාරකයක් ක්‍රියාවක් තෝරා ගැනීමට පෙර පරිසරය නිරීක්ෂණය කරයි. මුලින් දෙකටම එකම පැය හිස්ව පෙනිය හැකියි.',
      ),
      choice(
        'Reserve~වෙන් කිරීම',
        'A’s request arrives first. Under a first-come rule, which update is valid?~A ගේ ඉල්ලීම පළමුව ලැබේ. පැමිණි පිළිවෙළ අනුව නිවැරදි යාවත්කාලීනය කුමක්ද?',
        [
          'Confirm both at 09:00~දෙකටම 09:00 දෙන්න',
          'Delete both~දෙකම මකා දමන්න',
          'Confirm A at 09:00 and notify B~A ට 09:00 දී B ට දන්වන්න',
        ],
        2,
        'Record A’s reservation before checking B. B must see that 09:00 is occupied.~B ගැන බැලීමට පෙර A ගේ වෙන්කිරීම සටහන් කරන්න. 09:00 වෙන් කර ඇති බව B දැකිය යුතුයි.',
      ),
      dial(
        'Alternative~විකල්පය',
        'A has 09:00. Both 10:00 and 11:00 are free. Set the earliest available hour for B.~A ට 09:00 ලැබී ඇත. 10:00 හා 11:00 හිස් නම් B සඳහා මුල්ම නිදහස් පැය සකසන්න.',
        9,
        11,
        9,
        10,
        'The one-hour booking ends at 10:00. B can start then without overlap.~පැයක වෙන්කිරීම 10:00 ට අවසන් වේ. එවිට B ට බාධාවකින් තොරව ආරම්භ කළ හැකියි.',
      ),
      choice(
        'Update~යාවත්කාලීනය',
        'What should both agents read once B accepts 10:00?~B 10:00 පිළිගත් පසු දෙදෙනාටම පෙනිය යුත්තේ කුමක්ද?',
        ['09:00 B · 10:00 A', '09:00 A · 10:00 B', '09:00 A + B'],
        1,
        'Each agent sees the same updated timetable. Each slot has just one club.~දෙදෙනාටම පෙනෙන්නේ එකම යාවත්කාලීන කාලසටහනයි. එක් වේලාවකට එක් සංගමයකි.',
      ),
    ),
    antPaths: lab(
      2,
      'Three scouts try routes A, B and C between two classrooms. The signs show distances in metres. In this simplified model each shortest route earns one trail mark per round.~කාමර දෙකක් අතර A, B හා C මාර්ග තුන කුහුඹුවන් තිදෙනෙක් පරීක්ෂා කරති. පුවරුවල දුර මීටරවලින් දැක්වේ. මේ සරල ආකෘතියේ සෑම වටයකම කෙටිම මාර්ගයකට එක් සලකුණක් ලැබේ.',
      choice(
        'Compare~සසඳමු',
        'A is 25 m, B is 18 m and C is 22 m. Which trail earns a mark?~A මීටර 25 යි. B මීටර 18 යි. C මීටර 22 යි. සලකුණක් ලැබෙන්නේ කුමකටද?',
        ['A', 'B', 'C'],
        1,
        '18 is smaller than 22 and 25. At equal speed the scout on B arrives first.~18 අගය 22 ට හා 25 ට වඩා අඩුයි. එකම වේගයෙන් ගිය විට B හි කුහුඹුවා පළමුව ළඟා වේ.',
      ),
      dial(
        'Distance saved~ඉතිරි වන දුර',
        'How many metres does a scout save by taking B (18 m) instead of A (25 m)?~A (මීටර 25) වෙනුවට B (මීටර 18) තෝරාගැනීමෙන් ඉතිරි වන දුර මීටර කීයද?',
        0,
        12,
        0,
        7,
        '25 − 18 = 7 metres per trip.~එක් ගමනකට මීටර 25 − 18 = 7 ක් ඉතිරි වේ.',
      ),
      choice(
        'Trail marks~මාර්ග සලකුණු',
        'What can later scouts use to favour a promising route?~පසුව එන කුහුඹුවන්ට සුදුසු මාර්ගයක් තෝරා ගැනීමට උපකාර වන්නේ කුමක්ද?',
        [
          'The clock colour~ඔරලෝසුවේ වර්ණය',
          'A shared trail score~පොදු මාර්ග ලකුණු',
          'The classroom name~කාමරයේ නම',
        ],
        1,
        'Repeated short trips strengthen the trail signal. This is a simple model of swarm behaviour.~කෙටි මාර්ගයට නැවත නැවත ලකුණු ලැබීමෙන් සංඥාව ශක්තිමත් වේ. මෙය සාමූහික හැසිරීමේ සරල ආකෘතියකි.',
      ),
      choice(
        'Computing model~පරිගණන ආකෘතිය',
        'A laptop updates trail scores using stored instructions. What is running?~ලැප්ටොප් පරිගණකය ගබඩා කළ උපදෙස් අනුව මාර්ග ලකුණු වෙනස් කරයි. මෙය කුමක්ද?',
        [
          'A qubit measurement~කියුබිට් මිනුමක්',
          'A real colony~සැබෑ ජනපදයක්',
          'A nature-inspired classical simulation~ස්වභාවයෙන් ආභාසය ලැබූ සාම්ප්‍රදායික අනුකරණයක්',
        ],
        2,
        'The laptop uses classical bits and instructions. A quantum computer uses qubits. Measuring a qubit in the computational basis gives 0 or 1.~ලැප්ටොප් පරිගණකය සාම්ප්‍රදායික බිට් හා උපදෙස් භාවිත කරයි. ක්වොන්ටම් පරිගණකයක කියුබිට් ඇත. ගණන පදනමේ කියුබිටයක් මැනූ විට 0 හෝ 1 ලැබේ.',
      ),
    ),
  };
}
