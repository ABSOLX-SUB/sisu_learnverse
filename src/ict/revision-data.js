// Original drills mapped to A/L ICT 2025 Paper II. Page numbers are PDF page indices.
export const topics = [
  {
    q: 6,
    part: '6 (e–g)',
    title: 'Networks~ජාල',
    paper: '12',
    scheme: '53–56',
    lessons: [37, 38, 39, 40, 41, 98],
    context:
      'A school shares 192.168.50.0/24. Allocate the smallest blocks from .0, largest group first. Each count includes its gateway.~පාසලක 192.168.50.0/24 ජාලය .0 සිට විශාලම කණ්ඩායමෙන් පටන් ගෙන කුඩාම ගැළපෙන කොටස්වලට බෙදන්න. ද්වාරයත් ගණනට ඇතුළත්ය.',
    checks: [
      [
        'Which TCP/IP layer routes a packet between networks?~ජාල අතර පැකට් යොමු කරන TCP/IP ස්තරය කුමක්ද?',
        'Internet~අන්තර්ජාල',
        'Transport~ප්‍රවාහන',
        'Application~යෙදුම්',
        'The Internet layer uses IP addresses to route packets. Transport handles communication between endpoints.~අන්තර්ජාල ස්තරය IP ලිපින මඟින් පැකට් යොමු කරයි. ප්‍රවාහන ස්තරය අන්ත අතර සන්නිවේදනය සලසයි.',
      ],
      [
        'What can a verified digital signature help establish?~තහවුරු කළ අංකිත අත්සනකින් දැනගත හැක්කේ කුමක්ද?',
        'Integrity of the signed content~අත්සන් කළ අන්තර්ගතයේ අඛණ්ඩතාව',
        'Delivery time~ලැබුණු වේලාව',
        'Secrecy of the message~පණිවුඩයේ රහස්‍යතාව',
        'Verification helps detect changes to the signed document. A signature alone does not hide the text.~අත්සන පරීක්ෂා කිරීමෙන් ලේඛනයේ වෙනස්කම් හඳුනාගත හැකියි. අත්සන පමණක් පෙළ සඟවන්නේ නැත.',
      ],
      [
        'Which smallest block can serve D3 with 60 usable addresses?~භාවිත කළ හැකි ලිපින 60 ක් අවශ්‍ය D3 සඳහා කුඩාම කොටස කුමක්ද?',
        '/26',
        '/27',
        '/25',
        'Six host bits give 64 addresses. Reserving network and broadcast leaves 62 usable. The prefix is 32 − 6.~ධාරක බිට් හයකින් ලිපින 64 ක් ලැබේ. ජාල හා විකාශන ලිපින හැර 62 ක් ඉතිරියි. උපසර්ගය 32 − 6 යි.',
      ],
      [
        'D3 ends at .63. Which usable range fits D1 in the next /27?~D3 අවසන් වන්නේ .63 යි. ඊළඟ /27 කොටසේ D1 සඳහා භාවිත පරාසය කුමක්ද?',
        '.65 – .94',
        '.64 – .95',
        '.65 – .96',
        'The block starts at .64 and contains 32 addresses. Exclude .64 and .95 from host assignments.~.64 සිට ලිපින 32 කි. ධාරක සඳහා .64 හා .95 ඉවත් කරන්න.',
      ],
      [
        'D5 starts at .120 and needs two hosts. Enter the last octet of its /30 broadcast address.~.120 සිට D5 සඳහා ධාරක දෙකක් අවශ්‍යයි. එහි /30 විකාශන ලිපිනයේ අවසන් අෂ්ටකය ලියන්න.',
        '123',
        null,
        null,
        'A /30 has four addresses. The hosts are .121 and .122, leaving .123 for broadcast.~ /30 හි ලිපින හතරකි. .121 හා .122 ධාරක සඳහාය. .123 විකාශනයටයි.',
      ],
    ],
    task: 'List all five networks with prefix, usable range and broadcast. Explain why you sorted by size.~ජාල පහේ උපසර්ගය, භාවිත පරාසය හා විකාශනය ලියන්න. ප්‍රමාණය අනුව පෙළගැස්වූ හේතුව දක්වන්න.',
    model:
      'Large blocks first keep the smaller blocks aligned. Reserve the first and last addresses of each block.~විශාල කොටස් මුලින් වෙන් කළ විට කුඩා කොටස් නිසි සීමාවලින් ඇරඹිය හැකියි. එක් එක් කොටසේ මුල් හා අවසන් ලිපින වෙන් කරන්න.',
    solution:
      '192.168.50.0/24\n     Network    Hosts       Broadcast\nD3   .0/26      .1–.62      .63\nD1   .64/27     .65–.94     .95\nD2   .96/28     .97–.110    .111\nD4   .112/29    .113–.118   .119\nD5   .120/30    .121–.122   .123',
  },
  {
    q: 7,
    part: '7',
    title: 'Online trade & agents~මාර්ගගත වෙළෙඳාම හා ඒජන්ත',
    paper: '12–13',
    scheme: '57–62',
    lessons: [90, 91, 92, 94],
    context:
      'A pottery shop adds a website, sells to families and supplies hotels. Its help agent talks to separate pricing and delivery agents.~මැටි භාණ්ඩ අලෙවිසලක් වෙබ් අඩවියක් එක් කර පවුල් හා හෝටල්වලට විකුණයි. උපකාරක ඒජන්තයා මිල හා බෙදාහැරීමේ ඒජන්තයන් අමතයි.',
    checks: [
      [
        'The shop keeps its physical counter and accepts web orders. What model is this?~වෙළෙඳසල පවත්වාගෙන යමින් වෙබ් ඇණවුම් භාර ගනී. ව්‍යාපාර ආකෘතිය කුමක්ද?',
        'Bricks and clicks~භෞතික හා මාර්ගගත',
        'Online only~මාර්ගගත පමණි',
        'Physical only~භෞතික පමණි',
        'Customers can use either a physical shop or an online channel. Both channels belong to the same shop.~පාරිභෝගිකයාට වෙළෙඳසලට පැමිණ හෝ අන්තර්ජාලයෙන් මිලදී ගත හැකියි. නාලිකා දෙකම එකම ව්‍යාපාරයේය.',
      ],
      [
        'A hotel buys bowls for its restaurant. Classify this sale.~හෝටලයක් එහි අවන්හලට බඳුන් මිලදී ගනී. ගනුදෙනුව වර්ග කරන්න.',
        'B2B',
        'C2B',
        'B2C',
        'The pottery shop and hotel are both businesses. The identity of the buyer matters.~වෙළෙඳසලත් හෝටලයත් ව්‍යාපාර දෙකකි. ගැනුම්කරු කවුරුන්දැයි බලන්න.',
      ],
      [
        'A family orders a vase for home. What changes?~පවුලක් නිවසට මල් බඳුනක් ඇණවුම් කරයි. වර්ගය කුමක්ද?',
        'B2C',
        'B2B',
        'C2C',
        'The seller remains a business. The buyer is now an individual consumer.~විකුණුම්කරු ව්‍යාපාරයකි. ගැනුම්කරු දැන් පෞද්ගලික පාරිභෝගිකයෙකි.',
      ],
      [
        'Which change helps a buyer with very limited mobile data?~ජංගම දත්ත ඉතා සීමිත ගැනුම්කරුවෙකුට උපකාරී වන්නේ කුමක්ද?',
        'Small photos and text prices~කුඩා ඡායාරූප හා පෙළ මිල ගණන්',
        'Autoplay product videos~ස්වයංක්‍රීය වීඩියෝ',
        'A larger download~විශාල බාගත කිරීමක්',
        'Reducing the amount of data transferred addresses this specific barrier. Identify the barrier before proposing a remedy.~සම්ප්‍රේෂණය කරන දත්ත අඩු කිරීමෙන් සීමාවට විසඳුමක් ලැබේ. විසඳුම යෝජනා කිරීමට පෙර බාධාව හඳුනාගන්න.',
      ],
      [
        'Which agent is the customer interface?~පාරිභෝගිකයාට මුහුණත සපයන ඒජන්තයා කවුද?',
        'Help~උපකාරක',
        'Pricing~මිල',
        'Delivery~බෙදාහැරීම',
        'The help agent receives the request directly and returns the answer after consulting specialists.~උපකාරක ඒජන්තයා සෘජුව ඉල්ලීම ලබා අනෙක් ඒජන්තයන් විමසා පිළිතුර දෙයි.',
      ],
    ],
    task: 'Draw the request and reply paths for a delivery quote. Give one benefit of separate agents.~බෙදාහැරීමේ මිලක් විමසන විට ඉල්ලීම හා පිළිතුර ගමන් කරන මාර්ග අඳින්න. වෙනම ඒජන්තයන් සිටීමේ වාසියක් ලියන්න.',
    model:
      'The help agent can combine a discount with the delivery fee. The delivery agent can change courier services without changing the customer interface.~උපකාරක ඒජන්තයාට වට්ටම හා බෙදාහැරීමේ ගාස්තුව එක් කළ හැකියි. මුහුණත වෙනස් නොකර බෙදාහැරීමේ සේවාව මාරු කළ හැකියි.',
    solution: 'Customer ↔ Help\nHelp ↔ Pricing ↔ Offers\nHelp ↔ Delivery ↔ Courier',
  },
  {
    q: 8,
    part: '8',
    title: 'Python marks register~Python ලකුණු ලේඛනය',
    paper: '13',
    scheme: '63–65',
    lessons: [69, 70, 71, 72, 73, 99],
    context:
      'A menu records three subject marks for each student. The ID is text. Entering -1 instead of an ID ends data entry.~මෙනුවකින් සිසුවෙකුගේ විෂය තුනක ලකුණු සටහන් කරයි. අංකය පෙළකි. අංකය වෙනුවට -1 දුන් විට දත්ත ඇතුළත් කිරීම නවතී.',
    checks: [
      [
        'Which line returns a numeric menu choice to the caller?~මෙනු තේරීම සංඛ්‍යාවක් ලෙස කැඳවූ ස්ථානයට යවන්නේ කුමක්ද?',
        'return int(input())',
        'print(input())',
        'return input',
        'input() reads text, int converts it and return delivers the value. Printing alone does not return the choice.~input() පෙළ කියවයි. int එය පරිවර්තනය කරයි. return අගය ආපසු දෙයි. මුද්‍රණය පමණක් ප්‍රමාණවත් නැත.',
      ],
      [
        'Which function body returns one four-item tuple?~අයිතම හතරක එක් උපලැකියක් ලබා දෙන්නේ කුමක්ද?',
        'return sid, a, b, c',
        'return [sid, a, b, c]',
        'print(sid, a, b, c)',
        'Commas pack values into a tuple. Square brackets create a list.~කොමා මඟින් අගයන් උපලැකියකට එක් කරයි. කොටු වරහන් ලැයිස්තුවක් සාදයි.',
      ],
      [
        'sid comes directly from input(). Which condition continues until -1?~sid අගය input() වෙතින් ලැබේ. -1 දක්වා දිගටම යන කොන්දේසිය කුමක්ද?',
        'while sid != "-1":',
        'while sid != -1:',
        'while sid == "-1":',
        'Compare text with text and read a new ID at the end of each loop.~පෙළ සමඟ පෙළ සසඳන්න. සෑම වටයක් අවසානයේම නව අංකයක් කියවන්න.',
      ],
      [
        'Add one tuple called row to a list. Which line preserves the record?~row නම් උපලැකිය එක් වාර්තාවක් ලෙස ලැයිස්තුවට එක් කරන්නේ කෙසේද?',
        'rows.append(row)',
        'rows.extend(row)',
        'rows = row',
        'append adds one record. extend would add each of its fields separately.~append එක් වාර්තාවක් එක් කරයි. extend එක් එක් ක්ෂේත්‍රය වෙන වෙනම එක් කරයි.',
      ],
      [
        'For ("s02", 65, 84, 73), enter the value at index 2.~("s02", 65, 84, 73) හි 2 දර්ශකයේ අගය ලියන්න.',
        '84',
        null,
        null,
        'The ID is at index 0. The second mark is at index 2.~අංකය 0 දර්ශකයේය. දෙවන ලකුණ 2 දර්ශකයේය.',
      ],
    ],
    task: 'Write a Python function that prints the three marks for a given ID. Handle an ID that is missing.~අංකයක් ලබා දුන් විට ලකුණු තුන මුද්‍රණය කරන Python ශ්‍රිතයක් ලියන්න. අංකය නැති අවස්ථාවත් සලකන්න.',
    model:
      'Compare with the ID field, print all three marks and stop. Only report a missing student after checking every record.~අංකය සසඳා ලකුණු තුන මුද්‍රණය කර නවත්වන්න. අංකය හමු නොවූ බව කියන්නේ සියලු වාර්තා බැලූ පසුවයි.',
    solution:
      'def show(rows, sid):\n    for key, a, b, c in rows:\n        if key == sid:\n            print(a, b, c)\n            return\n    print("Not found")',
  },
  {
    q: 9,
    part: '9',
    title: 'ER diagrams & normalisation~ER සටහන් හා ප්‍රමතකරණය',
    paper: '14',
    scheme: '66–70',
    lessons: [55, 56, 57, 58, 59, 60, 61, 100],
    context:
      'Students join several clubs. Each event belongs to one club. Students can attend many events and take one role per event.~සිසුන් සමාජ කිහිපයකට බැඳේ. එක් වැඩසටහනකට එක් සමාජයකි. සිසුවෙකුට වැඩසටහන් රැසකට සහභාගී වී එක් වැඩසටහනක එක් භූමිකාවක් දැරිය හැකියි.',
    checks: [
      [
        'Each club has several students. What is the Student–Club relationship?~සෑම සමාජයකම සිසුන් කිහිපදෙනෙකි. සිසු හා සමාජ අතර සම්බන්ධතාව කුමක්ද?',
        'M:N',
        '1:N',
        '1:1',
        'Read both directions. One student joins many clubs and one club has many students.~දිශා දෙකම බලන්න. එක් සිසුවෙකු සමාජ රැසකට බැඳෙන අතර එක් සමාජයක සිසුන් රැසකි.',
      ],
      [
        'A club can organise several events. Where should its foreign key go?~සමාජයකට වැඩසටහන් රැසක් සංවිධානය කළ හැකියි. එහි ආගන්තුක යතුර තබන්නේ කොතැනද?',
        'Event.ClubID',
        'Club.EventID',
        'Student.EventID',
        'The many side stores the foreign key. Different events can refer to the same club.~බහු පැත්තේ ආගන්තුක යතුර තබයි. වැඩසටහන් රැසකට එකම සමාජය දැක්විය හැකියි.',
      ],
      [
        'What identifies one participation record?~එක් සහභාගීත්ව වාර්තාවක් හඳුනා ගන්නේ කෙසේද?',
        'StudentID + EventID',
        'Role',
        'StudentID',
        'The pair is unique. A student can appear at different events and roles can repeat.~යුගලය අනන්‍යයි. සිසුවෙක් වැඩසටහන් රැසක සිටිය හැකියි. භූමිකා නැවත යෙදේ.',
      ],
      [
        'Where does the student’s role belong?~සිසුවාගේ භූමිකාව අයත් වන්නේ කුමකටද?',
        'Participation~සහභාගීත්වය',
        'Student~සිසුවා',
        'Club~සමාජය',
        'A role describes this student at this event. It depends on both identifiers.~භූමිකාව අදාළ වන්නේ එම සිසුවා එම වැඩසටහනට සහභාගී වීමේදීය. එය අංක දෙක මතම රඳා පවතී.',
      ],
      [
        'A flat table has atomic values and only the pair as its key. Name depends on StudentID alone. Highest normal form?~වගුවේ අගයන් පරමාණුකයි. එකම යතුර අංක යුගලයයි. නම StudentID මත පමණක් රඳා පවතී. ඉහළම ප්‍රමතය කුමක්ද?',
        '1NF',
        '2NF',
        '3NF',
        'Atomic fields satisfy 1NF. The partial dependency on StudentID prevents 2NF.~පරමාණුක ක්ෂේත්‍ර නිසා 1NF සපුරයි. StudentID මත අර්ධ පරායත්තතාව නිසා 2NF නොවේ.',
      ],
    ],
    task: 'Split StudentID, Name, EventID, Fee and Role into 2NF tables. Each event has one fee. Mark primary keys.~StudentID, Name, EventID, Fee හා Role දත්ත 2NF වගුවලට වෙන් කර ප්‍රාථමික යතුරු දක්වන්න. එක් වැඩසටහනකට එක් ගාස්තුවකි.',
    model:
      'Separate the facts that depend on just one ID. Keep the role with the pair and reference both parent tables.~එක් අංකයක් මත පමණක් රඳා පවතින දත්ත වෙන් කරන්න. භූමිකාව අංක යුගලය සමඟ තබා මව් වගු දෙකම සම්බන්ධ කරන්න.',
    solution:
      'Student(StudentID PK, Name)\nEvent(EventID PK, Fee)\nParticipation(StudentID FK, EventID FK, Role)\nPK = (StudentID, EventID)',
  },
  {
    q: 10,
    part: '10',
    title: 'Web bookings~වෙබ් වෙන් කිරීම්',
    paper: '15–16',
    scheme: '71–75',
    lessons: [85, 86, 87, 101],
    context:
      'A lab books one visitor per slot. The database already contains 08:15 and 08:45 for the selected date. A free slot is 1 and a booked slot is 0.~විද්‍යාගාරය එක් වේලාවකට එක් අයෙකුට ඉඩ දෙයි. තෝරාගත් දිනයේ 08:15 හා 08:45 වෙන් කර ඇත. හිස් නම් 1 යි. වෙන් කර ඇත්නම් 0 යි.',
    checks: [
      [
        'Which date can the form reject without checking bookings?~වෙන් කිරීම් නොබලා ප්‍රතික්ෂේප කළ හැකි දිනය කුමක්ද?',
        'Yesterday~ඊයේ',
        'Tomorrow~හෙට',
        'Next Monday~ඊළඟ සඳුදා',
        'A booking must refer to an upcoming slot. A date in the past cannot qualify.~වෙන් කිරීම ඉදිරි වේලාවකට විය යුතු නිසා ගත වූ දිනයක් සුදුසු නැත.',
      ],
      [
        'Which rows should the availability query retrieve?~හිස් වේලා සොයාගැනීමට විමසුමෙන් ගත යුතු පේළි මොනවාද?',
        'Selected date only~තෝරාගත් දිනය පමණි',
        'All dates~සියලු දින',
        'First booking only~මුල් වෙන් කිරීම පමණි',
        'A time booked on another day must not block the same time today. Filter by date before testing times.~වෙනත් දිනයක වෙන් කිරීමෙන් අද එම වේලාව වැසිය යුතු නැත. මුලින් දිනය අනුව පෙරන්න.',
      ],
      [
        'With the four times in order, which array represents the bookings?~වේලා හතර පිළිවෙළින් ගත් විට වෙන් කිරීම් දක්වන අරාව කුමක්ද?',
        '[1, 0, 1, 0]',
        '[0, 1, 0, 1]',
        '[1, 0, 0, 1]',
        'Start with four ones. Set indices 1 and 3 to zero for the two booked slots.~එක අගයන් හතරකින් අරඹන්න. වෙන් කළ වේලා සඳහා 1 හා 3 දර්ශක බිංදු කරන්න.',
      ],
      [
        'Two visitors choose 08:30. What must be unique in the database?~දෙදෙනෙක් 08:30 තෝරති. දත්ත සමුදායේ අනන්‍ය විය යුත්තේ කුමක්ද?',
        'Date + time~දිනය හා වේලාව',
        'Date alone~දිනය පමණි',
        'Visitor name~නම',
        'Check availability again at submission. A unique date and time pair prevents both requests taking the same slot.~යවන විට ඉඩ නැවත බලන්න. දිනය හා වේලාව යුගලය අනන්‍ය වීමෙන් එකම වේලාව දෙවරක් වෙන් නොවේ.',
      ],
      [
        'Hosting costs Rs 7,500 a year. For 500 bookings, how many rupees per booking cover hosting?~වසරකට රු. 7,500 ක් වැය වේ. වෙන් කිරීම් 500 කින් එය ආවරණයට එක් වෙන් කිරීමකට රුපියල් කීයද?',
        '15',
        null,
        null,
        'Divide annual cost by expected bookings. 7,500 ÷ 500 = 15.~වාර්ෂික වියදම අපේක්ෂිත වෙන් කිරීම් ගණනෙන් බෙදන්න. 7,500 ÷ 500 = 15 යි.',
      ],
    ],
    task: 'Write the PHP condition and message for a day with no slots left. Explain the fallback.~හිස් වේලා නැති දිනයකට PHP කොන්දේසිය හා පණිවුඩය ලියන්න. එසේ නොවන විට කළ යුතු දේ පැහැදිලි කරන්න.',
    model:
      'All four values must be zero. Otherwise show the available times for the selected date.~අගයන් හතරම බිංදු විය යුතුයි. එසේ නැති විට තෝරාගත් දිනයේ හිස් වේලා පෙන්වන්න.',
    solution:
      'if (array_sum($slots) === 0) {\n    echo "No slots left for this date";\n} else {\n    showAvailableTimes($slots);\n}',
  },
];
export function isCorrect(question, answer) {
  if (question[2] !== null) return answer === 0;
  const value = String(answer ?? '').trim();
  return /^\d+(\.0+)?$/.test(value) && Number(value) === Number(question[1]);
}
export function completed(topic, answers = {}) {
  return topic.checks.filter((q, i) => isCorrect(q, answers[i])).length;
}
