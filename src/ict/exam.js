import { ictUnits } from './guide.js';
import { workshopJobs, workshopTools } from './workshop-tools.js';

export const rows = [
  [35, 55, 60],
  [30, 70, 80],
  [50, 50, 101],
  [45, 45, 54],
];
export const sections = [
  {
    intro:
      'Split 192.168.24.0/24 from .0, largest first, with no gaps. Counts include gateways. Each mask begins 255.255.255. Use the smallest blocks that fit.~192.168.24.0/24 ජාලය .0 සිට හිඩැස් නැතිව විශාලම කණ්ඩායමෙන් පටන් ගෙන බෙදන්න. ගණන්වලට ද්වාර ඇතුළත්ය. ආවරණ 255.255.255 න් ඇරඹේ. ගැළපෙන කුඩාම කොටස් ගන්න.',
    data: 'Lab 50     Media 26\nOffice 12  Store 5\n.93 → .98',
    labels: ['Lab~පරිගණකාගාරය', 'Media~මාධ්‍ය', 'Office~කාර්යාලය', 'Store~ගබඩාව'],
    items: [
      ...[50, 26, 12, 5].map((h, i) => {
        const size = 64 >> i,
          prefix = 26 + i,
          pair = (p) => '/' + p + '  ·  .' + (256 - 2 ** (32 - p));
        return [
          h +
            ' hosts including a gateway. Which prefix and mask ending fit best?~ද්වාරය ඇතුළු ධාරක ' +
            h +
            ' සඳහා ගැළපෙන කුඩාම කොටසේ උපසර්ගය හා ආවරණයේ අවසානය කුමක්ද?',
          pair(prefix),
          pair(prefix + 1),
          pair(prefix - 1),
          size +
            ' addresses leave ' +
            (size - 2) +
            ' usable after reserving network and broadcast. Half that block would be too small.~ජාල හා විකාශන ලිපින හැර ' +
            size +
            ' කින් ' +
            (size - 2) +
            ' ක් භාවිත කළ හැකියි. අඩක් ගතහොත් ප්‍රමාණවත් නැත.',
        ];
      }),
      [
        'Media starts at .64 with a /27 mask. Which subnet contains .93?~මාධ්‍ය ජාලය .64 සිට /27 ආවරණයකින් ඇරඹේ. .93 අයත් උපජාලය කුමක්ද?',
        'Media~මාධ්‍ය',
        'Office~කාර්යාලය',
        'Store~ගබඩාව',
        'A /27 block spans 32 addresses. The range .64–.95 includes .93. The office starts at .96.~ /27 කොටසට ලිපින 32 ක් ඇත. .93 අයත් වන්නේ .64–.95 පරාසයටයි. කාර්යාලය .96 න් ඇරඹේ.',
      ],
      ...[0, 64, 96, 112].map((start, i) => {
        const end = start + (64 >> i) - 1,
          line = (a, b) => '.' + start + ' | .' + a + '–.' + b + ' | .' + end;
        return [
          'For ' +
            [50, 26, 12, 5][i] +
            ' hosts starting at 192.168.24.' +
            start +
            ', choose network | usable range | broadcast.~192.168.24.' +
            start +
            ' සිට ධාරක ' +
            [50, 26, 12, 5][i] +
            ' සඳහා ජාලය | භාවිත පරාසය | විකාශනය තෝරන්න.',
          line(start + 1, end - 1),
          line(start, end - 1),
          line(start + 1, end),
          'The first address .' +
            start +
            ' identifies the subnet. The last .' +
            end +
            ' is its broadcast. Only addresses between them are hosts.~මුල් .' +
            start +
            ' ලිපිනය උපජාලයයි. අවසාන .' +
            end +
            ' ලිපිනය විකාශනයයි. ධාරක සඳහා ඇත්තේ ඒ අතර ලිපින පමණි.',
        ];
      }),
      [
        'Media covers .64–.95. How does .93 reach the office at .98?~මාධ්‍ය ජාලය .64–.95 වේ. .93 සිට කාර්යාලයේ .98 වෙත යන්නේ කෙසේද?',
        'Via the media gateway~මාධ්‍ය ජාලයේ ද්වාරය හරහා',
        'Direct local delivery~සෘජුව ප්‍රාදේශීයව',
        'Broadcast to .95~.95 වෙත විකාශනයෙන්',
        '.98 is outside the sender’s subnet. The gateway routes the packet to the office subnet.~.98 යවන්නාගේ උපජාලයෙන් පිටත නිසා ද්වාරය පැකට්ටුව කාර්යාල උපජාලයට යොමු කරයි.',
      ],
    ],
  },
  {
    intro:
      'Ignore rows with any mark outside 0–100. A pass needs every mark ≥ 35 and a mean ≥ 50. Print passes and the pass percentage among valid rows, rounded to two decimals. Use NA if no rows are valid.~0–100 පරාසයෙන් පිටත ලකුණක් ඇති පේළි මඟ හරින්න. සමත් වීමට සෑම ලකුණක්ම අවම 35 හා මධ්‍යන්‍යය අවම 50 විය යුතුයි. සමත් ගණන හා වලංගු පේළි අතර සමත් ප්‍රතිශතය දශම දෙකකට වට කර මුද්‍රණය කරන්න. වලංගු පේළි නැති නම් NA යොදන්න.',
    data: rows.map((r, i) => 'S' + (i + 1) + '    ' + r.join('    ')).join('\n'),
    labels: ['S1', 'S2', 'S3', 'S4'],
    items: [
      ...rows.map((r, i) => {
        const results = ['Pass~සමත්', 'Fail~අසමත්', 'Invalid~වලංගු නැත'],
          right = results.splice([0, 1, 2, 1][i], 1)[0];
        return [
          'Classify S' +
            (i + 1) +
            ' (' +
            r.join(', ') +
            ').~S' +
            (i + 1) +
            ' (' +
            r.join(', ') +
            ') වර්ග කරන්න.',
          right,
          ...results,
          [
            'The minimum is exactly 35 and 150 ÷ 3 = 50. Both limits are inclusive.~අවමය 35 හා 150 ÷ 3 = 50 යි. සීමා අගයන් දෙකම පිළිගනී.',
            'The mean is 60, but 30 is below 35. This row still counts as valid.~මධ්‍යන්‍යය 60 වුවත් 30 අගය 35 ට අඩුයි. මේ පේළිය වලංගු ගණනට ඇතුළත් වේ.',
            '101 exceeds 100. Exclude this row before counting valid results.~101 අගය 100 ඉක්මවයි. වලංගු ගණනට පෙර මේ පේළිය ඉවත් කරන්න.',
            'All marks reach 35, but 144 ÷ 3 = 48 falls short of 50.~සියලු ලකුණු 35 ඉක්මවුවත් 144 ÷ 3 = 48 අගය 50 ට අඩුයි.',
          ][i],
        ];
      }),
      [
        'Which Python test accepts only marks from 0 through 100?~0 සිට 100 දක්වා ලකුණු පමණක් පිළිගන්නා Python පරීක්ෂාව කුමක්ද?',
        'min(r)>=0 and max(r)<=100',
        'min(r)>0 and max(r)<100',
        'min(r)>=0 or max(r)<=100',
        'Check both ends with and. Zero and 100 are valid.~සීමා දෙකම and සමඟ පරීක්ෂා කරන්න. 0 හා 100 වලංගුයි.',
      ],
      [
        'When should Python increment valid?~Python හි valid එකකින් වැඩි කළ යුත්තේ කවදාද?',
        'After validation, before testing for a pass~වලංගු බව තහවුරු කර සමත් බව බැලීමට පෙර',
        'Before validation~වලංගු බව බැලීමට පෙර',
        'Only after a pass~සමත් වූ විට පමණයි',
        'Valid failures belong in the denominator. Invalid rows do not.~වලංගු අසමත් පේළි හරයට ඇතුළත් වේ. අවලංගු පේළි ඉවත් වේ.',
      ],
      [
        'For three marks with minimum ≥ 35 and mean ≥ 50, which condition counts a pass?~ලකුණු තුනකට අවමය ≥ 35 හා මධ්‍යන්‍යය ≥ 50 වන සමත් කොන්දේසිය කුමක්ද?',
        'min(r)>=35 and sum(r)>=150',
        'min(r)>35 and sum(r)>150',
        'min(r)>=35 or sum(r)>=150',
        'Multiply the required mean by three and require both conditions.~අවශ්‍ය මධ්‍යන්‍යය තුනෙන් ගුණ කර කොන්දේසි දෙකම පරීක්ෂා කරන්න.',
      ],
      [
        'Which Python expression gives the pass percentage to two decimal places when valid > 0?~valid > 0 විට සමත් ප්‍රතිශතය දශම දෙකකට දෙන Python ප්‍රකාශනය කුමක්ද?',
        'round(100*passed/valid,2)',
        'round(passed/valid,2)*100',
        '100*passed//valid',
        'Convert to a percentage before rounding. One pass out of three gives 33.33.~වට කිරීමට පෙර ප්‍රතිශතයක් කරන්න. තුනෙන් එකක් සමත් නම් 33.33 ලැබේ.',
      ],
      [
        'Which guard allows division even when there are valid rows but no passes?~වලංගු පේළි තිබී සමත් අය නැති විටත් බෙදීමට ඉඩ දෙන කොන්දේසිය කුමක්ද?',
        'if valid > 0',
        'if passed > 0',
        'if valid >= 0',
        'Only the denominator needs to be positive. Zero passes can give 0%.~ධන විය යුත්තේ හරයයි. කිසිවෙකු සමත් නැති විට 0% ලැබිය හැකියි.',
      ],
      [
        'With NA for an undefined rate, what should an empty input print?~අර්ථ නොදැක්වූ අනුපාතයට NA යෙදූ විට හිස් ආදානයක ප්‍රතිදානය කුමක්ද?',
        '0 NA',
        '0 0.0',
        'NA 100',
        'No one passed and there is no valid denominator. The rate is undefined.~සමත් ගණන බිංදුවයි. වලංගු හරයක් නැති නිසා ප්‍රතිශතය අර්ථ නොදැක්වේ.',
      ],
    ],
  },
  {
    intro:
      'Each row records a loan. The only candidate key is (MemberID, CopyID, LoanDate). All values are atomic. Design a 3NF database and count loans for every member, including those with none.~සෑම පේළියක්ම පොතක් ණයට දීමකි. එකම අපේක්ෂක යතුර (MemberID, CopyID, LoanDate) යි. සෑම අගයක්ම පරමාණුකයි. 3NF දත්ත සමුදායක් නිර්මාණය කර ණය නොගත් අය ඇතුළු සෑම සාමාජිකයකුගේම ණය ගණන සොයන්න.',
    data: 'Member  Name  Copy  Book  Title  Date\nM1      Ama   C2    B1    Web    05-01\nM2      Ravi  C4    B1    Web    05-01\nM1      Ama   C2    B1    Web    05-20\n\nMemberID → Name\nCopyID → BookID → Title',
    labels: ['Form~ප්‍රමතය', 'Dependency~පරායත්තතාව', 'Member~සාමාජිකයා', 'Book~පොත'],
    items: [
      [
        'What is the highest normal form of the original loan table?~මුල් ණය වගුවේ ඉහළම ප්‍රමතය කුමක්ද?',
        '1NF',
        '2NF',
        '3NF',
        'Values are atomic, but the name depends on only one part of the composite key.~අගයන් පරමාණුකයි. එහෙත් නම රඳා පවතින්නේ සංයුක්ත යතුරේ එක් කොටසක් මතයි.',
      ],
      [
        'Which dependency on part of the loan key violates 2NF?~ණය යතුරේ කොටසක් මත ඇති 2NF බිඳින පරායත්තතාව කුමක්ද?',
        'MemberID → Name',
        'Title → CopyID',
        'LoanDate → MemberID',
        'MemberID determines the name without CopyID or LoanDate. This is a partial dependency.~CopyID හෝ LoanDate නැතිව MemberID මඟින් නම තීරණය වේ. මෙය අර්ධ පරායත්තතාවකි.',
      ],
      [
        'Which table stores a name once per member?~සාමාජික නම එක් වරක් පමණක් තබන වගුව කුමක්ද?',
        'Member(MemberID PK, Name)',
        'Member(Name PK, CopyID)',
        'Member(CopyID PK, Name)',
        'MemberID identifies a person. Different members can share a name.~MemberID මඟින් අයෙකු හඳුනා ගනී. එකම නම කිහිප දෙනෙකුට තිබිය හැකියි.',
      ],
      [
        'Several copies share one book. Where should its title live?~එකම පොතේ පිටපත් කිහිපයක් ඇත. නම තැබිය යුත්තේ කොහේද?',
        'Book(BookID PK, Title)',
        'Copy(CopyID PK, Title)',
        'Loan(LoanDate PK, Title)',
        'BookID determines Title. A title correction now changes just one row.~BookID මඟින් Title තීරණය වේ. පොතේ නම නිවැරදි කිරීමට වෙනස් කළ යුත්තේ එක් පේළියකි.',
      ],
      [
        'Which relation links many physical copies to one book?~පිටපත් කිහිපයක් එක් පොතකට සම්බන්ධ කරන සම්බන්ධතාව කුමක්ද?',
        'Copy(CopyID PK, BookID FK)',
        'Copy(BookID PK, CopyID FK)',
        'Copy(Title PK, CopyID)',
        'Each copy has a distinct key. Its foreign key can repeat for the same book.~සෑම පිටපතකටම වෙනම යතුරක් ඇත. එකම පොතේ ආගන්තුක යතුර නැවත යෙදිය හැකියි.',
      ],
      [
        'Which foreign keys link a loan directly to its borrower and physical copy?~ණයක් සාමාජිකයාට හා පිටපතට සෘජුව සම්බන්ධ කරන ආගන්තුක යතුරු මොනවාද?',
        'MemberID, CopyID',
        'Name, BookID',
        'MemberID, Title',
        'Reference the primary keys in Member and Copy. BookID alone cannot identify a copy.~Member හා Copy හි ප්‍රාථමික යතුරු යොදන්න. BookID පමණක් පිටපත හඳුනා ගැනීමට ප්‍රමාණවත් නැත.',
      ],
      [
        'A member can borrow the same copy on different dates. Which loan key assumes one such loan per day?~එක් අයෙකුට එකම පිටපත දිනකට වරක් ණයට ගත හැකියි. සුදුසු යතුර කුමක්ද?',
        'MemberID, CopyID, LoanDate',
        'MemberID, CopyID',
        'MemberID, LoanDate',
        'Keeping all three distinguishes repeat loans and different copies on the same day.~තුනම තැබීමෙන් නැවත ගත් ණය හා එකම දින ගත් වෙනත් පිටපත් වෙන් කරයි.',
      ],
      [
        'Starting from Member m, which SQL join retains members with zero loans?~Member m සිට ණය නැති අයත් තබාගන්නා SQL සම්බන්ධය කුමක්ද?',
        'LEFT JOIN Loan l ON m.MemberID=l.MemberID',
        'INNER JOIN Loan l ON m.MemberID=l.MemberID',
        'CROSS JOIN Loan l',
        'A left join preserves every member and gives NULL loan fields where no loan matches.~වම් සම්බන්ධය සියලු සාමාජිකයන් තබා ගනී. ණය නැති විට ණය ක්ෂේත්‍ර NULL වේ.',
      ],
      [
        'After a left join to Loan l, what counts loans including repeats and returns zero for no match?~Loan l සමඟ වම් සම්බන්ධයකදී නැවත ගත් ණයත් ගණන් කර ගැළපීමක් නැති විට බිංදුව දෙන ප්‍රකාශනය කුමක්ද?',
        'COUNT(l.CopyID)',
        'COUNT(*)',
        'COUNT(DISTINCT l.CopyID)',
        'COUNT ignores NULL copy IDs and counts both dates for M1. M1 has two loans and M2 one.~COUNT මඟින් NULL අතහැර M1 සඳහා දින දෙකම ගණන් කරයි. M1 ට දෙකයි, M2 ට එකයි.',
      ],
      [
        'Which SQL clauses give one count per member in ID order?~සාමාජික අංක පිළිවෙළින් අයෙකුට එක් ගණනක් ලබා දෙන SQL කොටස් මොනවාද?',
        'GROUP BY m.MemberID ORDER BY m.MemberID',
        'GROUP BY l.CopyID ORDER BY l.CopyID',
        'ORDER BY m.MemberID',
        'Group before sorting. Ordering alone does not split the aggregate by member.~පළමුව කාණ්ඩ කර පසුව සකසන්න. අනුපිළිවෙළට තැබීමෙන් පමණක් ගණන සාමාජිකයා අනුව වෙන් නොවේ.',
      ],
    ],
  },
  {
    intro:
      'A student submits a workshop form. V means valid input, S means a free seat and D means a duplicate booking. Accept only a valid, new request when a seat is available. Two students may request the last seat at once.~සිසුවෙක් වැඩමුළුවකට අයදුම් කරයි. V වලංගු දත්ත, S හිස් ආසනයක් හා D නැවත වෙන් කිරීමක් දක්වයි. හිස් ආසනයක් ඇති විට වලංගු නව ඉල්ලීමක් පමණක් පිළිගන්න. දෙදෙනෙකු එකවර අවසන් ආසනය ඉල්ලිය හැකියි.',
    data: '<form method="post"\n      action="join.php">\n  <input name="sid" value="2">\n  <input type="hidden"\n         name="wid" value="10">\n</form>\nV S D → A',
    labels: ['Request~ඉල්ලීම', 'Check~පරීක්ෂාව', 'Rule~නීතිය', 'Accept~පිළිගැනීම'],
    items: [
      [
        'What reaches join.php on submission?~යැවූ විට join.php වෙත ලැබෙන්නේ කුමක්ද?',
        'POST body · sid=2&wid=10~POST අන්තර්ගතය · sid=2&wid=10',
        'GET · ?sid=2&wid=10',
        'POST · sid=2',
        'Both named controls are submitted in the POST body, including the hidden field.~සැඟවූ ක්ෂේත්‍රය ඇතුළු නම් කළ දෙකම POST අන්තර්ගතයෙන් යැවේ.',
      ],
      [
        'Which submitted IDs must the server validate?~සේවාදායකය පරීක්ෂා කළ යුතු අංක මොනවාද?',
        'sid + wid',
        'sid',
        'wid',
        'A hidden field is still client input. Verify both IDs and that the student is allowed to book.~සැඟවූ ක්ෂේත්‍රයත් සේවාලාභී ආදානයකි. අංක දෙක හා වෙන් කිරීමේ අවසරය බලන්න.',
      ],
      [
        'Which rule accepts a valid request with a free seat and no duplicate?~හිස් ආසනයකට වලංගු නව ඉල්ලීමක් පමණක් පිළිගන්නා නීතිය කුමක්ද?',
        'V ∧ S ∧ ¬D',
        'V ∧ S ∧ D',
        'V ∨ S ∨ ¬D',
        'Both V and S must be true. Invert D to require a new booking.~V හා S දෙකම සත්‍ය විය යුතුයි. නව වෙන් කිරීමක් සඳහා D නිෂේධනය කරන්න.',
      ],
      [
        'Which VSD row gets the seat?~ආසනය ලැබෙන VSD පේළිය කුමක්ද?',
        '110',
        '101',
        '111',
        '110 means valid, available and no duplicate. All other rows fail at least one test.~110 යනු වලංගුයි, ඉඩ ඇත, අනුපිටපතක් නැත. අනෙක් පේළිවල අවම එක් කොන්දේසියක් අසමත් වේ.',
      ],
      [
        'For V ∧ S ∧ ¬D in VSD order 000 through 111, what is the output column?~VSD 000 සිට 111 දක්වා V ∧ S ∧ ¬D ප්‍රතිදාන තීරුව කුමක්ද?',
        '00000010',
        '00000001',
        '00001100',
        'Only 110, the seventh row, passes all three checks.~පරීක්ෂා තුනම සමත් වන්නේ හත්වන පේළිය වන 110 පමණි.',
      ],
      ...['010', '100', '111'].map((bits, i) => {
        const reasons = [
          'Invalid input~වලංගු නොවන ආදානය',
          'No seat~ආසන නැත',
          'Duplicate~නැවත වෙන් කිරීමකි',
        ];
        return [
          'V = valid, S = available, D = duplicate. Why reject ' +
            bits +
            '?~V වලංගුයි, S ඉඩ ඇත, D අනුපිටපතකි. ' +
            bits +
            ' ප්‍රතික්ෂේප කරන්නේ ඇයි?',
          reasons.splice(i, 1)[0],
          ...reasons,
          [
            'V is zero. A free seat cannot make invalid input valid.~V බිංදුවයි. ඉඩ තිබුණත් ආදානය වලංගු නැත.',
            'S is zero. A valid request still needs a free seat.~S බිංදුවයි. වලංගු ඉල්ලීමකටත් හිස් ආසනයක් අවශ්‍යයි.',
            'D is one. A second booking must not consume another seat.~D එකයි. දෙවන ඉල්ලීමට තවත් ආසනයක් අඩු නොකළ යුතුයි.',
          ][i],
        ];
      }),
      [
        'Two requests compete for one seat. Which change must succeed inside the transaction?~අවසාන ආසනය දෙදෙනෙක් ඉල්ලති. ගනුදෙනුව තුළ සාර්ථක විය යුතු වෙනස කුමක්ද?',
        'Decrement where seats > 0 and check one row changed~seats > 0 විට එකක් අඩු කර එක් පේළියක් වෙනස් වූ බව බලන්න',
        'Read the count in the browser~බ්‍රවුසරයෙන් ගණන කියවන්න',
        'Always decrement~සැමවිටම එකක් අඩු කරන්න',
        'A conditional update on this workshop reserves a seat only if one remains. Zero changed rows means stop and roll back.~මෙම වැඩමුළුවේ ඉඩ ඇත්නම් පමණක් අඩු කරන්න. පේළි වෙනස් නොවූ විට ගනුදෙනුව ආපසු හරවන්න.',
      ],
      [
        'The unique (sid,wid) insert fails after a seat decrement. What now?~ආසනයක් අඩු කළ පසු අනන්‍ය (sid,wid) ඇතුළත් කිරීම අසමත් විය. දැන් කුමක් කළ යුතුද?',
        'Roll back both changes~ගනුදෙනුවම ආපසු හරවන්න',
        'Commit the decrement~අඩු කිරීම ස්ථිර කරන්න',
        'Drop the unique constraint~අනන්‍යතා සීමාව ඉවත් කරන්න',
        'Commit only when both changes succeed. Rolling back restores the seat while the unique key prevents duplicates.~දෙකම සාර්ථක වූ විට පමණක් ස්ථිර කරන්න. ආපසු හැරවීමෙන් ආසනය යළි ලැබේ. අනන්‍ය යතුර අනුපිටපත් වළක්වයි.',
      ],
    ],
  },
];
export const bank = Object.fromEntries(
  ictUnits[14].stations.map(([id], i) => [
    id,
    { check: sections[i].items[4], questions: sections[i].items.slice(5) },
  ]),
);
export const jobs = workshopJobs(ictUnits[14], bank);
export function examCourse(t) {
  const { lab, choice } = workshopTools(jobs, t);
  return Object.fromEntries(
    jobs.map(({ id }, i) => {
      const { intro, items, labels } = sections[i];
      return [
        id,
        lab(
          i,
          intro,
          ...items
            .slice(0, 4)
            .map(([q, r, a, b, why], j) =>
              choice(labels[j], q, (i + j) % 2 ? [a, b, r] : [b, r, a], 1 + ((i + j) % 2), why),
            ),
        ),
      ];
    }),
  );
}
