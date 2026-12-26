import { ictUnits } from './guide.js';
import { workshopJobs, workshopTools } from './workshop-tools.js';

export const bank = {
  buildRegister: {
    check: [
      'Which test exposes a missing duplicate check?~නැවත ලියාපදිංචිය පරීක්ෂා නොකිරීමේ දෝෂය පෙන්වන පරීක්ෂණය කුමක්ද?',
      'Submit the same pair twice with two free seats~හිස් ආසන දෙකක් ඇති විට එකම යුගලය දෙවරක් යවන්න',
      'Submit one valid request~එක් වලංගු ඉල්ලීමක් යවන්න',
      'Change the title~මාතෘකාව වෙනස් කරන්න',
      'A second seat is still free, so a capacity check alone would accept the repeated pair.~තවත් ඉඩක් ඇති නිසා ආසන ගණන පමණක් බැලුවොත් එකම යුගලය නැවත පිළිගනී.',
    ],
    questions: [
      [
        'Which requirement has a measurable result?~මැනිය හැකි ප්‍රතිඵලයක් ඇති අවශ්‍යතාව කුමක්ද?',
        'One row per student and workshop pair~එක් සිසු හා වැඩමුළු යුගලයකට එක් පේළියක්',
        'Make the form pleasant~පෝරමය ප්‍රියමනාප විය යුතුයි',
        'Make it impressive~ආකර්ෂණීය විය යුතුයි',
        'Count the rows for that pair after repeated submissions.~නැවත යැවීමෙන් පසු එම යුගලයේ පේළි ගණන් කළ හැකියි.',
      ],
      [
        'Why would a unique sid alone be too strict?~sid පමණක් අනන්‍ය කිරීමෙන් ඇති වන ගැටලුව කුමක්ද?',
        'The student could attend only one workshop~සිසුවාට එක් වැඩමුළුවකට පමණක් යා හැකියි',
        'The workshop would gain seats~ආසන වැඩි වේ',
        'Two students would share an ID~දෙදෙනකු එකම අංකය භාවිත කරයි',
        'S1 W1 and S1 W2 are distinct valid pairs. The same sid must be allowed with a different wid.~S1 W1 සහ S1 W2 වෙනස් වලංගු යුගල වේ. වෙනත් wid සමඟ එම sid ම පිළිගත යුතුයි.',
      ],
      [
        'A workshop has 3 seats and 2 accepted bookings. One student repeats an accepted request. How many seats remain?~ආසන 3 කින් 2 ක් වෙන් කර ඇත. පෙර ඉල්ලීමක් නැවත යැවූ විට ආසන කීයක් ඉතිරිද?',
        '1',
        '0',
        '2',
        'The repeat adds no booking. 3 − 2 = 1.~නැවත යැවීමෙන් වෙන්කිරීම් වැඩි නොවේ. 3 − 2 = 1 යි.',
      ],
      [
        'The form and Python program are separate. What makes their results comparable?~පෝරමය හා Python වැඩසටහන වෙනම ක්‍රියා කරයි. ප්‍රතිඵල සසඳන්නේ කෙසේද?',
        'Replay identical requests from the same starting state~එකම ආරම්භක තත්ත්වයෙන් එකම ඉල්ලීම් යවන්න',
        'Use different seat limits~වෙනස් ආසන සීමා යොදන්න',
        'Compare fonts~අකුරු සසඳන්න',
        'Keep the capacity, request order and starting records the same. Compare the response and seats left.~ආසන සීමාව, ඉල්ලීම් පිළිවෙළ හා මුල් වාර්තා සමානව තබා ප්‍රතිචාරය හා ඉතිරි ආසන සසඳන්න.',
      ],
      [
        'Registrations vanish after a restart. What does the prototype need?~නැවත ආරම්භයේදී ලියාපදිංචි වාර්තා මැකේ. අවශ්‍ය කුමක්ද?',
        'Persistent storage~ස්ථිර ගබඩාවක්',
        'A larger button~විශාල බොත්තමක්',
        'A second heading~දෙවන මාතෘකාවක්',
        'Store bookings in a database that survives a restart. This practice form keeps temporary data.~නැවත ආරම්භ කළත් පවතින දත්ත සමුදායක වාර්තා තබන්න. පුහුණු පෝරමයේ දත්ත තාවකාලිකයි.',
      ],
    ],
  },
  presentRegister: {
    check: [
      'What should a team member explain in the presentation?~කණ්ඩායමේ එක් අයෙක් ඉදිරිපත් කිරීමේදී පැහැදිලි කළ යුත්තේ කුමක්ද?',
      'Their own work and its test results~තමා කළ කොටස හා එහි පරීක්ෂණ ප්‍රතිඵල',
      'Only the team name~කණ්ඩායමේ නම පමණි',
      'Only the title slide~මාතෘකාව පමණි',
      'Connect your contribution to a requirement and demonstrate how you checked it.~තමා කළ කොටස අවශ්‍යතාවකට සම්බන්ධ කර එය පරීක්ෂා කළ හැටි පෙන්වන්න.',
    ],
    questions: [
      [
        'What belongs at the start of a project demo?~ව්‍යාපෘති නිරූපණය ආරම්භයේ පෙන්විය යුත්තේ කුමක්ද?',
        'The user and their problem~පරිශීලකයා හා ගැටලුව',
        'Every line of code~සියලු කේත පේළි',
        'A list of colours~වර්ණ ලැයිස්තුවක්',
        'Explain why a repeated booking takes a place away from another student.~දෙවරක් වෙන් කිරීමෙන් වෙනත් සිසුවකුගේ ඉඩ අහිමි වන හැටි පැහැදිලි කරන්න.',
      ],
      [
        'Which test shows a capacity limit of one?~ආසන සීමාව එකක් බව පෙන්වන්නේ කුමන පරීක්ෂණයෙන්ද?',
        'Book S1, then try S2 in the same workshop~S1 වෙන් කර එම වැඩමුළුවට S2 යවන්න',
        'Submit S1 twice~S1 දෙවරක් යවන්න',
        'Open the form~පෝරමය විවෘත කරන්න',
        'A different student tests the full workshop without triggering duplicate detection.~වෙනත් සිසුවකු යැවීමෙන් අනුපිටපත් පරීක්ෂාවට හසු නොවී ඉඩ සීමාව පරීක්ෂා වේ.',
      ],
      [
        'The message is DUPLICATE, but seats drop from 1 to 0. What is the verdict?~DUPLICATE පෙන්වුවත් ඉතිරි ආසන 1 සිට 0 දක්වා අඩු විය. තීරණය කුමක්ද?',
        'FAIL',
        'PASS',
        'Skip~මඟ හරින්න',
        'The response matches but the stored state changed. A rejected request must leave the seat count unchanged.~ප්‍රතිචාරය ගැළපුණත් තත්ත්වය වෙනස් වී ඇත. ප්‍රතික්ෂේප කළ විට ඉතිරි ගණන වෙනස් නොවිය යුතුයි.',
      ],
      [
        'What lets a teacher reproduce a reported failure?~ගුරුවරයාට දෝෂය නැවත දැකීමට අවශ්‍ය කුමක්ද?',
        'Starting state, inputs, expected and actual results~මුල් තත්ත්වය, ආදාන, අපේක්ෂිත හා සැබෑ ප්‍රතිඵල',
        'Only the final screenshot~අවසන් තිර රුව පමණි',
        'Only the file size~ගොනු ප්‍රමාණය පමණි',
        'A test report needs enough detail for someone else to repeat the steps.~වෙනත් අයකුට එම පියවර නැවත කළ හැකි විස්තර පරීක්ෂණ වාර්තාවේ තිබිය යුතුයි.',
      ],
      [
        'How can you show a fix worked?~නිවැරදි කිරීම සාර්ථක බව පෙන්වන්නේ කෙසේද?',
        'Repeat the failed test and compare the results~අසමත් පරීක්ෂණය නැවත කර ප්‍රතිඵල සසඳන්න',
        'Remove the failed case~අසමත් අවස්ථාව ඉවත් කරන්න',
        'Change the expected result to match~අපේක්ෂිත ප්‍රතිඵලය වෙනස් කරන්න',
        'Use the original criterion and the same input. Keep both results as evidence.~මුල් නිර්ණායකය හා එම ආදානයම යොදන්න. ප්‍රතිඵල දෙකම සාක්ෂි ලෙස තබන්න.',
      ],
    ],
  },
};
export const jobs = workshopJobs(ictUnits[13], bank);
export function projectCourse(t) {
  const { lab, choice, dial } = workshopTools(jobs, t);
  return {
    buildRegister: lab(
      0,
      'Build a form for a school workshop with two seats. S1 and S2 are students. W1 and W2 are workshops. Use the project lab to compare the first version with a corrected version.~ආසන දෙකක පාසල් වැඩමුළුවකට පෝරමයක් තනමු. S1 හා S2 සිසුන්ය. W1 හා W2 වැඩමුළුය. පුහුණුවේදී මුල් අනුවාදය හා නිවැරදි කළ අනුවාදය සසඳන්න.',
      choice(
        'Scope~පරාසය',
        'What should happen if S1 submits W1 twice?~S1 විසින් W1 දෙවරක් යැවූ විට සිදු විය යුත්තේ කුමක්ද?',
        [
          'Two bookings~වෙන්කිරීම් දෙකක්',
          'One booking and one seat left~එක් වෙන්කිරීමක් හා ඉතිරි ආසනයක්',
          'Delete the first booking~මුල් වෙන්කිරීම මකන්න',
        ],
        1,
        'A second click must leave the first booking intact. We can test this by counting records and remaining seats.~දෙවන ක්ලික් කිරීමෙන් මුල් වෙන්කිරීම වෙනස් නොවිය යුතුයි. වාර්තා හා ඉතිරි ආසන ගණන් කර මෙය පරීක්ෂා කළ හැකියි.',
      ),
      choice(
        'Table design~වගු සැලසුම',
        'Which value must be unique in the registration table if a student can attend different workshops?~එක් සිසුවකුට වැඩමුළු කිහිපයකට යා හැකි නම් ලියාපදිංචි වගුවේ අනන්‍ය විය යුත්තේ කුමක්ද?',
        ['sid', 'wid', '(sid, wid)'],
        2,
        'Use the student ID and workshop ID together. S1 W1 and S1 W2 are different registrations.~සිසු අංකය හා වැඩමුළු අංකය එකට යොදන්න. S1 W1 සහ S1 W2 වෙනස් ලියාපදිංචි කිරීම් වේ.',
      ),
      dial(
        'First booking~පළමු වෙන්කිරීම',
        'W1 starts with two seats. S1 registers once. Set the number remaining.~W1 හි ආසන දෙකක් ඇත. S1 එක්වරක් ලියාපදිංචි විය. ඉතිරි ආසන ගණන සකසන්න.',
        0,
        2,
        2,
        1,
        'One new pair adds one row and takes one seat. 2 − 1 = 1.~නව යුගලයක් එක් පේළියක් එක් කර එක් ආසනයක් ගනී. 2 − 1 = 1 යි.',
      ),
      choice(
        'Retest~නැවත පරීක්ෂාව',
        'S1 tries W1 again. Which result proves the fix?~S1 නැවත W1 ඉල්ලයි. නිවැරදි කිරීම තහවුරු කරන ප්‍රතිඵලය කුමක්ද?',
        ['OK · 0', 'DUPLICATE · 1', 'DUPLICATE · 0'],
        1,
        'Check the pair before writing. Reject the duplicate and keep one seat free for another student.~ලිවීමට පෙර යුගලය පරීක්ෂා කරන්න. අනුපිටපත ප්‍රතික්ෂේප කර අනෙක් සිසුවකුට ආසනයක් ඉතිරි කරන්න.',
      ),
    ),
    presentRegister: lab(
      1,
      'Present the system to the workshop organiser in five minutes. Start with one free seat and show a valid request, a duplicate and a new request when full. Keep the evidence for your report.~විනාඩි පහකින් සංවිධායකයාට පද්ධතිය පෙන්වන්න. එක් හිස් ආසනයකින් අරඹා වලංගු ඉල්ලීමක්, අනුපිටපතක් හා ඉඩ නැති විට නව ඉල්ලීමක් පෙන්වන්න. වාර්තාවට සාක්ෂි තබාගන්න.',
      choice(
        'Problem~ගැටලුව',
        'Which opening tells the organiser why this project matters?~ව්‍යාපෘතියේ වැදගත්කම සංවිධායකයාට පෙන්වන ආරම්භය කුමක්ද?',
        [
          'We used a laptop~අපි ලැප්ටොප් එකක් භාවිත කළා',
          'A double click can take another student’s seat~දෙවරක් ක්ලික් කිරීමෙන් තවත් සිසුවකුගේ ඉඩ අහිමි විය හැකියි',
          'There are three buttons~බොත්තම් තුනක් ඇත',
        ],
        1,
        'Name the user, the problem and a measurable outcome. One pair should create just one record.~පරිශීලකයා, ගැටලුව හා මැනිය හැකි ප්‍රතිඵලය දක්වන්න. එක් යුගලයකට එක් වාර්තාවක් පමණක් තිබිය යුතුයි.',
      ),
      dial(
        'Valid request~වලංගු ඉල්ලීම',
        'S1 books the only seat. Set the expected number of free seats.~S1 එකම ආසනය වෙන් කරයි. අපේක්ෂිත ඉතිරි ආසන ගණන සකසන්න.',
        0,
        1,
        1,
        0,
        'Record S1 W1, OK and zero seats left. Keep these values for the next test.~S1 W1, OK හා ඉතිරි ආසන 0 ලෙස සටහන් කරන්න. ඊළඟ පරීක්ෂණයට මේ අගයන් තබන්න.',
      ),
      choice(
        'Two rejections~ප්‍රතික්ෂේප දෙක',
        'The system checks duplicates first. S1 repeats W1, then S2 requests W1. Which messages appear in order?~පළමුව අනුපිටපත් බලයි. S1 නැවත W1 ද ඉන්පසු S2 විසින් W1 ද ඉල්ලයි. පිළිවෙළින් ලැබෙන පණිවිඩ මොනවාද?',
        ['FULL → OK', 'FULL → FULL', 'DUPLICATE → FULL'],
        2,
        'The pair S1 W1 already exists. S2 W1 is new, but there are no seats. Both rejections leave zero seats.~S1 W1 දැනටමත් ඇත. S2 W1 අලුත් නමුත් ආසන නැත. දෙවරම ඉතිරි ආසන 0 ම වේ.',
      ),
      choice(
        'Evidence~සාක්ෂි',
        'The prototype loses bookings when closed. How should you end the demo?~මූලාකෘතිය වැසූ විට වාර්තා මැකේ. නිරූපණය අවසන් කළ යුත්තේ කෙසේද?',
        [
          'Claim it is ready for school use~පාසලට සූදානම් බව කියන්න',
          'Show the test log and propose persistent storage~පරීක්ෂණ සටහන පෙන්වා ස්ථිර ගබඩාවක් යෝජනා කරන්න',
          'Hide the limitation~සීමාව සඟවන්න',
        ],
        1,
        'Show expected and actual results. Explain your contribution, the storage limit and how you would test a restart after adding a database.~අපේක්ෂිත හා සැබෑ ප්‍රතිඵල පෙන්වන්න. ඔබේ දායකත්වය, ගබඩා සීමාව හා දත්ත සමුදායක් එක් කළ පසු නැවත ඇරඹීම පරීක්ෂා කරන හැටි කියන්න.',
      ),
    ),
  };
}
