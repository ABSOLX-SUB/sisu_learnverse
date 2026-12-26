// Original practice set. Each row stores the key first, then four distractors.
// Shuffle once per attempt and store the order so a reload keeps the same positions.
export const items = [];
function q(unit, prompt, options, why, sample = '') {
  items.push({ unit, prompt, choices: options.split('|'), why, sample });
}

q(
  1,
  'Which result turns raw bus arrival times into information for a traveller?~බස් රථ පැමිණි වේලාවන් මගියෙකුට ප්‍රයෝජනවත් තොරතුරක් බවට පත් කරන්නේ කුමක්ද?',
  'Mean delay per route~මාර්ගය අනුව සාමාන්‍ය ප්‍රමාදය|A copy of the log~සටහනේ පිටපතක්|A file name~ගොනු නාමයක්|One unlabelled time~නම් නොකළ එක් වේලාවක්|The file size~ගොනුවේ ප්‍රමාණය',
  'Compare actual and scheduled times, then average the differences for each route.~සැබෑ වේලාවෙන් නියමිත වේලාව අඩු කර මාර්ගය අනුව එම වෙනස්කම්වල සාමාන්‍යය ගන්න.',
);
q(
  1,
  'A form accepts only whole marks from 0 to 100. Which check rejects 108 specifically because it is too high?~පෝරමයකට 0 සිට 100 දක්වා පූර්ණ සංඛ්‍යා ලකුණු පමණක් ගත හැක. 108 වැඩි නිසා එය ප්‍රතික්ෂේප කරන පරීක්ෂාව කුමක්ද?',
  'Range~පරාසය|Presence~පැවතීම|Integer type~පූර්ණ සංඛ්‍යා වර්ගය|Double entry~දෙවරක් ඇතුළත් කිරීම|Uniqueness~අනන්‍යතාව',
  '108 is present and is an integer, but exceeds the upper bound of 100.~108 පූර්ණ සංඛ්‍යාවක් වුවත් උපරිම අගය වන 100 ඉක්මවයි.',
);
q(
  1,
  'A teacher needs only class averages. Which export best minimises personal data?~ගුරුවරයාට අවශ්‍ය පන්ති සාමාන්‍ය පමණි. පෞද්ගලික දත්ත අවම කරන ගොනුව කුමක්ද?',
  'Class and mean only~පන්තිය හා සාමාන්‍යය පමණි|Names and marks~නම් හා ලකුණු|IDs and marks~අංක හා ලකුණු|Full register~සම්පූර්ණ නාම ලේඛනය|Photos and class~ඡායාරූප හා පන්තිය',
  'Compute the mean first. No individual records are needed in the export.~මුලින් සාමාන්‍යය ගණනය කරන්න. ගොනුවට තනි සිසුන්ගේ වාර්තා අවශ්‍ය නැත.',
);

q(
  2,
  'Which generation first used integrated circuits as its defining technology?~ප්‍රධාන තාක්ෂණය ලෙස අනුකලිත පරිපථ මුලින්ම භාවිත කළ පරම්පරාව කුමක්ද?',
  '3|1|2|4|5',
  'Integrated circuits followed vacuum tubes and individual transistors in the usual classification.~සාමාන්‍ය වර්ගීකරණය අනුව රික්ත නළ හා තනි ට්‍රාන්සිස්ටරවලට පසුව අනුකලිත පරිපථ පැමිණිණි.',
);
q(
  2,
  'Which CPU component decodes a fetched instruction and directs its execution?~ලබාගත් උපදෙස විකේතනය කර ක්‍රියාත්මක කිරීම මෙහෙයවන CPU කොටස කුමක්ද?',
  'Control unit~පාලන ඒකකය|ALU|Program counter~ක්‍රමලේඛ ගණකය|Data bus~දත්ත බසය|Cache~නිහිත මතකය',
  'The control unit interprets the instruction and sends control signals to the other components.~පාලන ඒකකය උපදෙසේ අර්ථය හඳුනාගෙන අනෙකුත් කොටස් වෙත පාලන සංඥා යවයි.',
);
q(
  2,
  'How many nanoseconds does one clock cycle take at 2 GHz?~2 GHz සංඛ්‍යාතයකදී එක් ස්පන්ද චක්‍රයකට නැනෝ තත්පර කීයක් ගත වේද?',
  '0.5|0.2|2|5|20',
  'T = 1 / f = 1 / (2 × 10⁹) s = 0.5 ns.',
);
q(
  2,
  'Which medium must wind past earlier records to reach a later one?~පසු වාර්තාවකට ළඟා වීමට පෙර වාර්තා පසු කර ඔතා යා යුතු මාධ්‍යය කුමක්ද?',
  'Magnetic tape~චුම්බක පටිය|SSD|DVD|USB flash drive~USB සැණෙලි ධාවකය|RAM',
  'Tape stores records along a strip, so access is sequential.~පටිය දිගේ වාර්තා ගබඩා කරන නිසා ප්‍රවේශය අනුක්‍රමික වේ.',
);

q(
  3,
  'Convert 45.625 from decimal to binary.~දශමය 45.625 ද්විමය බවට හරවන්න.',
  '101101.101|101011.101|101101.011|101101.110|110101.101',
  '45 = 32 + 8 + 4 + 1.   0.625 = 1/2 + 1/8.',
);
q(
  3,
  'What decimal value does this 8-bit two’s complement pattern represent?~බිටු 8ක දෙකෙහි පූරක ආකාරයෙන් දැක්වෙන මෙම අගය දශමයෙන් කීයද?',
  '−13|243|−12|−115|13',
  '−128 + 64 + 32 + 16 + 2 + 1 = −13.',
  '11110011',
);
q(
  3,
  'A 128 × 64 image uses 16 colours. What is the minimum pixel storage without compression, padding or palette data?~128 × 64 රූපයක වර්ණ 16ක් ඇත. සම්පීඩනය, අමතර පිරවුම් හා වර්ණ වගුව නොසලකා පික්සල සඳහා අවම ඉඩ කීයද?',
  '4 KiB|1 KiB|2 KiB|8 KiB|16 KiB',
  '2⁴ = 16.   128 × 64 × 4 bits ÷ 8 = 4096 bytes = 4 KiB.',
);
q(
  3,
  'Which hexadecimal value equals this binary number?~මෙම ද්විමය සංඛ්‍යාවට සමාන ෂඩ් දශම අගය කුමක්ද?',
  'B6|6B|A6|B9|D6',
  '1011₂ = 11 = B₁₆.   0110₂ = 6.',
  '1011 0110',
);

q(
  4,
  'Which gate fits this truth table?~මෙම සත්‍යතා වගුවට ගැළපෙන ද්වාරය කුමක්ද?',
  'XOR|AND|OR|NAND|XNOR',
  'The output is 1 exactly when the inputs differ.~ආදාන වෙනස් විට පමණක් ප්‍රතිදානය 1 වේ.',
  'A  B  │  Y\n0  0  │  0\n0  1  │  1\n1  0  │  1\n1  1  │  0',
);
q(
  4,
  'Simplify the Boolean expression.~බූලීය ප්‍රකාශනය සරල කරන්න.',
  'A|B|A + B|A · B|1',
  'A · (B + B′) = A · 1 = A.',
  'A · B + A · B′',
);
q(
  4,
  'A half adder receives two 1s. What is the ordered pair (sum, carry)?~අර්ධ ආකලකයක ආදාන දෙකම 1 වේ. (එකතුව, ඉතිරිය) යුගලය කුමක්ද?',
  '(0, 1)|(1, 0)|(1, 1)|(0, 0)|(2, 0)',
  '1₂ + 1₂ = 10₂. The low bit is the sum and the high bit is the carry.~1₂ + 1₂ = 10₂. දකුණු බිටුව එකතුව වන අතර වම් බිටුව ඉතිරියයි.',
);
q(
  4,
  'A circuit must retain one bit after the input changes. Which component provides this memory?~ආදානය වෙනස් වූ පසු බිටුවක් රඳවා ගැනීමට අවශ්‍ය උපාංගය කුමක්ද?',
  'Flip-flop~පිළිපොළ|Decoder~විකේතකය|Half adder~අර්ධ ආකලකය|Multiplexer~බහුපථකය|Inverter~ප්‍රතිවර්තකය',
  'A flip-flop has two stable states and holds a bit until it is updated.~පිළිපොළක ස්ථායී අවස්ථා දෙකක් ඇති අතර යාවත්කාලීන කරන තුරු බිටුව රඳවයි.',
);

q(
  5,
  'A running process requests a disk read and must wait for it. Which state comes next?~ධාවනය වන ක්‍රියාවලියක් තැටිය කියවා අවසන් වනතුරු සිටිය යුතුය. ඊළඟ තත්ත්වය කුමක්ද?',
  'Blocked~අවහිර කළ|Ready~සූදානම්|Running~ධාවනය වන|Terminated~අවසන් කළ|New~නව',
  'The process cannot use the CPU until the I/O event completes. It can then become ready.~ආදාන ප්‍රතිදාන කාර්යය නිම වනතුරු CPU භාවිත කළ නොහැක. පසුව සූදානම් තත්ත්වයට යා හැක.',
);
q(
  5,
  'How many 4 KiB pages are needed for an 18 KiB process?~18 KiB ක්‍රියාවලියකට 4 KiB පිටු කීයක් අවශ්‍යද?',
  '5|4|6|8|18',
  'Four pages hold 16 KiB. The remaining 2 KiB need a fifth page.~පිටු හතරකට 16 KiB ගත හැක. ඉතිරි 2 KiB සඳහා පස්වන පිටුව අවශ්‍ය වේ.',
);
q(
  5,
  'Round robin starts with A, B, C ready in that order. Their CPU bursts are 5, 3 and 1 ms. With a 2 ms quantum and no overhead, when does C finish?~A, B, C අනුපිළිවෙළට සූදානම්ය. CPU කාල පිළිවෙළින් 5, 3, 1 ms වේ. වට රවුම් ක්‍රමයේ කාල ඛණ්ඩය 2 ms නම් අමතර කාල නොසලකා C අවසන් වන්නේ කවදාද?',
  '5 ms|1 ms|3 ms|6 ms|9 ms',
  'A (0–2 ms) → B (2–4 ms) → C (4–5 ms).',
);

q(
  6,
  'A switch knows the destination of a unicast Ethernet frame. What does it look up to select the outgoing port?~ස්විචය දන්නා ගමනාන්තයක් සහිත Ethernet රාමුවක් යැවිය යුතු කෙවෙනිය තෝරන්නේ කුමක් අනුවද?',
  'Destination MAC~ගමනාන්ත MAC ලිපිනය|Source IP~මූලාශ්‍ර IP ලිපිනය|URL|TCP sequence number~TCP අනුක්‍රම අංකය|DNS name~DNS නාමය',
  'The forwarding table maps learned MAC addresses to ports.~යොමු කිරීමේ වගුවේ MAC ලිපින අදාළ කෙවෙනි සමඟ සම්බන්ධ කර ඇත.',
);
q(
  6,
  'How many usable host addresses are in a conventional IPv4 /27 subnet?~සාමාන්‍ය IPv4 /27 උපජාලයක ධාරක සඳහා භාවිත කළ හැකි ලිපින ගණන කීයද?',
  '30|27|32|62|14',
  '32 − 27 = 5 host bits. Exclude the network and broadcast addresses from 2⁵ to get 30.~ධාරක බිටු 32 − 27 = 5 යි. ලිපින 2⁵ න් ජාල හා විකාශන ලිපින ඉවත් කළ විට 30 යි.',
);
q(
  6,
  'Which service maps a website name to an IP address?~වෙබ් අඩවි නාමයකට අදාළ IP ලිපිනය ලබා දෙන සේවාව කුමක්ද?',
  'DNS|DHCP|SMTP|FTP|NTP',
  'DNS returns address records for a domain name. DHCP supplies network configuration to a client.~DNS වසම් නාමයට අදාළ ලිපින ලබා දෙයි. DHCP මඟින් සේවාලාභියාට ජාල සැකසුම් සපයයි.',
);
q(
  6,
  'Which layer of the OSI model handles routing between networks?~ජාල අතර මාර්ග තෝරන OSI ස්තරය කුමක්ද?',
  'Network~ජාල|Physical~භෞතික|Data link~දත්ත සබැඳි|Transport~ප්‍රවාහන|Session~සැසි',
  'Routing uses logical addresses at layer 3 to forward packets between networks.~පැකට් ජාල අතර යැවීමට තෙවන ස්තරයේ තාර්කික ලිපින භාවිත කරයි.',
);
q(
  6,
  'How long does 12 MB take to transfer at a constant 8 Mb/s? Use decimal units and ignore overhead.~නියත 8 Mb/s වේගයකින් 12 MB යැවීමට ගත වන කාලය කීයද? දශම ඒකක යොදා අමතර දත්ත නොසලකන්න.',
  '12 s|1.5 s|8 s|96 s|0.75 s',
  '12 MB × 8 = 96 Mb.   96 Mb ÷ 8 Mb/s = 12 s.',
);

q(
  7,
  'Which requirement is non-functional?~කාර්යබද්ධ නොවන අවශ්‍යතාව කුමක්ද?',
  'Respond within 2 seconds~තත්පර 2ක් තුළ ප්‍රතිචාර දැක්වීම|Register a member~සාමාජිකයෙකු ලියාපදිංචි කිරීම|Print a receipt~රිසිට්පතක් මුද්‍රණය කිරීම|Find a book~පොතක් සෙවීම|Cancel a loan~ණයක් අවලංගු කිරීම',
  'Response time measures performance, a quality of the system.~ප්‍රතිචාර කාලය පද්ධතියේ කාර්යසාධනය මනින ගුණාත්මක අවශ්‍යතාවකි.',
);
q(
  7,
  'Users try an early model of a booking form to clarify unclear requirements. What is this technique?~අවශ්‍යතා පැහැදිලි කර ගැනීමට පරිශීලකයෝ වෙන්කිරීමේ පෝරමයේ මුල් ආකෘතියක් අත්හදා බලති. මෙය කුමන ක්‍රමයද?',
  'Prototyping~මූලාකෘතිකරණය|Maintenance~නඩත්තුව|Data migration~දත්ත සංක්‍රමණය|Parallel running~සමාන්තර ධාවනය|Unit testing~ඒකක පරීක්ෂාව',
  'Feedback on a prototype helps refine requirements before the full build.~මූලාකෘතිය පිළිබඳ ප්‍රතිචාර සම්පූර්ණ පද්ධතිය සෑදීමට පෙර අවශ්‍යතා සකස් කිරීමට උපකාරී වේ.',
);
q(
  7,
  'On a data flow diagram, how should a customer update a stored address?~දත්ත ප්‍රවාහ සටහනක පාරිභෝගිකයෙකු ගබඩා කළ ලිපිනයක් වෙනස් කරන අයුරු දැක්විය යුත්තේ කෙසේද?',
  'Customer → Process → Store~පාරිභෝගිකයා → ක්‍රියාවලිය → ගබඩාව|Customer → Store~පාරිභෝගිකයා → ගබඩාව|Store → Customer~ගබඩාව → පාරිභෝගිකයා|Store → Store~ගබඩාව → ගබඩාව|Customer → Customer~පාරිභෝගිකයා → පාරිභෝගිකයා',
  'A process handles the input and writes the change into the data store.~ක්‍රියාවලියකින් ආදානය සකසා දත්ත ගබඩාවට වෙනස ලියයි.',
);
q(
  7,
  'A chain tries a complete new stock system in one shop before rolling it out elsewhere. Which changeover is this?~වෙළෙඳසල් ජාලයක සම්පූර්ණ නව තොග පද්ධතිය මුලින් එක් වෙළෙඳසලක පමණක් අත්හදා බලයි. මෙය කුමන ක්‍රමයද?',
  'Pilot~නියමු|Direct across all shops~සියලු අංශවල සෘජු|Parallel across all shops~සියලු අංශවල සමාන්තර|Module by module~මොඩියුලයෙන් මොඩියුලයට|Simulation only~අනුකරණය පමණි',
  'A pilot limits the initial deployment to one representative site.~නියමු ක්‍රමයේදී මුල් ස්ථාපනය එක් නියෝජිත ස්ථානයකට සීමා කරයි.',
);
q(
  7,
  'Booking and payment modules pass isolated tests. Which test now checks that the payment result reaches booking correctly?~වෙන්කිරීම හා ගෙවීම වෙන වෙනම පරීක්ෂා කර ඇත. ගෙවීමේ ප්‍රතිඵලය නිවැරදිව වෙන්කිරීමට ලැබේදැයි බලන පරීක්ෂාව කුමක්ද?',
  'Integration~ඒකාබද්ධ|Unit~ඒකක|Usability~භාවිත පහසුව|Load~භාර|Installation~ස්ථාපන',
  'Integration testing checks the interface and data exchange between components.~ඒකාබද්ධ පරීක්ෂාවෙන් කොටස් අතර අතුරුමුහුණත හා දත්ත හුවමාරුව පරීක්ෂා කරයි.',
);

q(
  8,
  'Each student may join each club once. Many students can join many clubs. What minimal key identifies a membership?~සිසුවෙකුට එක් සමාජයකට එක් වරක් බැගින් සමාජ කිහිපයකට බැඳිය හැක. සමාජයක සිසුන් බොහෝ දෙනෙක් සිටිති. සාමාජිකත්වය හඳුනාගන්නා අවම යතුර කුමක්ද?',
  '(studentID, clubID)|studentID|clubID|joinedOn|(studentID, clubID, joinedOn)',
  'Each ID can repeat individually. Their pair is unique, so adding the date is unnecessary.~එක් එක් අංකය නැවත යෙදිය හැකි නමුත් යුගලය අනන්‍යයි. දිනය අවශ්‍ය නැත.',
  'Member(studentID, clubID, joinedOn)',
);
q(
  8,
  'Each order belongs to one customer. Which field links an order to the primary key Customer.id?~එක් ඇණවුමක් එක් පාරිභෝගිකයෙකුට අයත් වේ. Customer.id ප්‍රාථමික යතුරට ඇණවුම සම්බන්ධ කරන ක්ෂේත්‍රය කුමක්ද?',
  'Orders.customerID|Customer.name|Orders.amount|Orders.orderID|Customer.phone',
  'The foreign key is stored on the many side, in Orders.~ආගන්තුක යතුර බහු පැත්තේ ඇති Orders වගුවේ තබයි.',
  'Customer(id, name, phone)\nOrders(orderID, customerID, amount)',
);
q(
  8,
  'How many rows satisfy this filter?~මෙම කොන්දේසියට ගැළපෙන පේළි ගණන කීයද?',
  '3|1|2|4|5',
  'BETWEEN includes both limits, so 50, 60 and 70 qualify.~BETWEEN මඟින් සීමා දෙකත් ඇතුළත් වන නිසා 50, 60 හා 70 ගැළපේ.',
  'marks → 49, 50, 60, 70, 71\nWHERE marks BETWEEN 50 AND 70',
);
q(
  8,
  'What does this SQL expression return for the given rows?~මෙම පේළි සඳහා SQL ප්‍රකාශනයෙන් ලැබෙන්නේ කුමක්ද?',
  '3|0|2|4|NULL',
  'COUNT(x) ignores NULL but counts both copies of 8 and the zero.~COUNT(x) මඟින් NULL මඟහරින නමුත් 8 දෙකම හා 0 ගණන් කරයි.',
  'x → 8, NULL, 8, 0\nSELECT COUNT(x) FROM T',
);
q(
  8,
  'The key is (orderID, itemID). Which normal form is first violated when all values are atomic but itemName depends on itemID alone?~යතුර (orderID, itemID) වේ. සියලු අගයන් පරමාණුක වුවත් itemName රඳා පවතින්නේ itemID මත පමණි. මුලින්ම උල්ලංඝනය වන ප්‍රමත ආකාරය කුමක්ද?',
  '2NF|1NF|3NF|BCNF|4NF',
  'A non-key attribute depends on just part of the composite key. Move itemName to an Item table.~යතුරට අයත් නොවන ගුණාංගයක් සංයුක්ත යතුරේ කොටසක් මත පමණක් රඳා පවතී. itemName වෙනම Item වගුවකට ගන්න.',
);

q(
  9,
  'What does this Python loop print?~මෙම Python ලූපය මුද්‍රණය කරන්නේ කුමක්ද?',
  '12|6|8|14|20',
  'range stops before 8, so s becomes 2 + 4 + 6 = 12.~range අගයන් 8 ට පෙර නවතී. එබැවින් s = 2 + 4 + 6 = 12.',
  's = 0\nfor i in range(2, 8, 2):\n    s += i\nprint(s)',
);
q(
  9,
  'What is the printed value?~මුද්‍රණය වන අගය කුමක්ද?',
  '[5, 9]|[5, 7]|[3, 7]|[5, 7, 9]|[5, 9, 11]',
  'Start at index 1 and take every second element before index 5. These are indices 1 and 3.~1 දර්ශකයෙන් අරඹා 5 ට පෙර දෙකෙන් දෙකට යන්න. එවිට ලැබෙන්නේ 1 හා 3 දර්ශකයි.',
  'a = [3, 5, 7, 9, 11, 13]\nprint(a[1:5:2])',
);
q(
  9,
  'Which Python type does the expression produce?~ප්‍රකාශනයෙන් ලැබෙන Python දත්ත වර්ගය කුමක්ද?',
  'tuple|list|dict|int|set',
  'The trailing comma makes a one-element tuple.~අග ඇති කොමාව නිසා එක් අවයවයක් සහිත tuple එකක් ලැබේ.',
  '(42,)',
);
q(
  9,
  'What does this function call print?~මෙම ශ්‍රිත ඇමතුමෙන් මුද්‍රණය වන්නේ කුමක්ද?',
  '2 4|4 2|2 2|4 4|6 0',
  '16 = 6 × 2 + 4. The operators return the floor quotient and remainder.~16 = 6 × 2 + 4. මෙහි ලැබෙන්නේ පූර්ණ බෙදීමේ ලබ්ධිය හා ශේෂයයි.',
  'def split(n):\n    return n // 6, n % 6\nprint(*split(16))',
);
q(
  9,
  'Which input causes this loop to print 3?~මෙම ලූපය 3 මුද්‍රණය කරන්නේ කුමන ආදානය සඳහාද?',
  '10|2|7|16|32',
  '10 → 5 → 2 → 1. Three divisions occur before the condition becomes false.~10 → 5 → 2 → 1. කොන්දේසිය අසත්‍ය වීමට පෙර බෙදීම් තුනක් සිදු වේ.',
  'n = int(input())\nk = 0\nwhile n > 1:\n    n //= 2\n    k += 1\nprint(k)',
);

q(
  10,
  'Which attribute provides a text alternative for this image?~මෙම රූපයට විකල්ප පෙළක් ලබා දෙන උපලක්ෂණය කුමක්ද?',
  'alt|src|href|width|class',
  'The alt attribute describes the image for people who cannot see it.~රූපය දැකිය නොහැකි අයට එය විස්තර කිරීමට alt යොදා ගනී.',
  '<img src="map.png" ___="Campus map">',
);
q(
  10,
  'Which CSS selector matches every paragraph with class note?~note පන්තියට අයත් සියලු ඡේද තෝරන CSS වරණකය කුමක්ද?',
  'p.note|p#note|p note|.p note|note.p',
  'p specifies the element type and .note specifies its class. No space separates them.~p මඟින් මූලද්‍රව්‍ය වර්ගයත් .note මඟින් පන්තියත් දක්වයි. අතර හිස්තැනක් නැත.',
);
q(
  10,
  'With no other style rules, what colour is the text?~වෙනත් රීති නැති විට පෙළෙහි වර්ණය කුමක්ද?',
  'Green~කොළ|Red~රතු|Purple~දම්|Black~කළු|White~සුදු',
  'The ID selector has greater specificity than the class and element selectors.~ID වරණකයේ විශේෂිතභාවය පන්ති හා මූලද්‍රව්‍ය වරණකවලට වඩා වැඩිය.',
  '#price { color: green }\n.tag { color: red }\np { color: purple }\n<p id="price" class="tag">50</p>',
);
q(
  10,
  'Which relative URL opens the target from the current page without starting at the site root?~අඩවියේ මූලයෙන් ආරම්භ නොකර වත්මන් පිටුවෙන් ඉලක්කය විවෘත කරන සාපේක්ෂ URL එක කුමක්ද?',
  '../img/leaf.png|img/leaf.png|./leaf.png|../../img/leaf.png|../leaf.png',
  'Go up one directory from lessons to school, then enter img.~lessons සිට එක් මට්ටමක් ඉහළට school වෙත ගොස් img තුළට යන්න.',
  '/school/lessons/one.html\n→ /school/img/leaf.png',
);

q(
  11,
  'Which device acts as an actuator in an automatic greenhouse vent?~ස්වයංක්‍රීය හරිතාගාර වා කවුළුවක ක්‍රියාකාරකය ලෙස ක්‍රියා කරන්නේ කුමක්ද?',
  'Servo motor~සර්වෝ මෝටරය|Light sensor~ආලෝක සංවේදකය|Thermistor~තර්මිස්ටරය|Humidity sensor~ආර්ද්‍රතා සංවේදකය|Memory card~මතක පත',
  'The servo converts a control signal into motion to open the vent.~සර්වෝ මෝටරය පාලන සංඥාව චලනයක් බවට හරවා කවුළුව විවෘත කරයි.',
);
q(
  11,
  'A 10-bit unsigned ADC uses all possible output codes. How many distinct codes can it return?~ලකුණක් රහිත බිටු 10ක ADC එකක සියලුම ප්‍රතිදාන කේත භාවිත වේ. වෙනස් කේත කීයක් ලැබිය හැකිද?',
  '1024|10|1000|1023|2048',
  '2¹⁰ = 1024 codes, from 0 through 1023 inclusive.~2¹⁰ = 1024 යි. 0 සිට 1023 දක්වා කේත සියල්ල ඇතුළත්ය.',
);
q(
  11,
  'For these consecutive readings, how many times does the program write HIGH?~මෙම අනුක්‍රමික කියවීම් සඳහා ක්‍රමලේඛය HIGH කී වරක් ලියයිද?',
  '2|0|1|3|4',
  'Only 31 and 33 are strictly greater than 30. A reading of 30 takes the else branch.~30 ට වඩා වැඩි 31 හා 33 පමණි. 30 සඳහා else කොටස ක්‍රියා කරයි.',
  't → 29, 30, 31, 33\nif (t > 30) digitalWrite(8, HIGH);\nelse digitalWrite(8, LOW);',
);

q(
  12,
  'A bakery orders flour from a mill through an online portal. Which model describes this sale?~බේකරියක් මෝලකින් පිටි අන්තර්ජාලය හරහා ඇණවුම් කරයි. මෙය කුමන ආකෘතියට අයත්ද?',
  'B2B|B2C|C2C|G2C|C2B',
  'The buyer and seller are both businesses, so the transaction is business to business.~ගැනුම්කරු හා විකුණුම්කරු දෙදෙනාම ව්‍යාපාර නිසා මෙය ව්‍යාපාර අතර ගනුදෙනුවකි.',
);
q(
  12,
  'Which system is designed to share one set of business data across purchasing, inventory and finance?~මිලදී ගැනීම්, තොග හා මූල්‍ය අංශවලට පොදු දත්ත භාවිත කිරීමට සැලසුම් කළ පද්ධතිය කුමක්ද?',
  'ERP|GPS|LMS|DNS|CAD',
  'Enterprise resource planning integrates business functions through shared data.~ව්‍යවසාය සම්පත් සැලසුම්කරණය පොදු දත්ත මඟින් ව්‍යාපාර කාර්යයන් ඒකාබද්ධ කරයි.',
);
q(
  13,
  'A model learns from photos already labelled as ripe or unripe. Which learning method is used?~ඉදුණු හෝ නොඉදුණු ලෙස නම් කළ ඡායාරූපවලින් ආකෘතියක් ඉගෙන ගනී. භාවිත වන ක්‍රමය කුමක්ද?',
  'Supervised learning~අධීක්ෂිත ඉගෙනීම|Unsupervised clustering~අධීක්ෂණයෙන් තොර පොකුරු කිරීම|Reinforcement learning~ප්‍රතිබලන ඉගෙනීම|Random search~අහඹු සෙවීම|Manual sorting~අතින් වර්ග කිරීම',
  'Each training image has a known target class, which supplies supervision.~සෑම පුහුණු රූපයකටම නිවැරදි පන්තිය දී ඇති නිසා මෙය අධීක්ෂිත ඉගෙනීමකි.',
);
q(
  13,
  'Which approach models how ants reinforce shorter routes with pheromone trails?~කුහුඹුවන් ෆෙරමෝන සලකුණු මඟින් කෙටි මාර්ග ශක්තිමත් කරන අයුරු ආදර්ශනය කරන ක්‍රමය කුමක්ද?',
  'Ant colony optimisation~කුහුඹු ජනපද ප්‍රශස්තකරණය|Binary search~ද්විමය සෙවීම|Bubble sort~බුබුළු තේරීම|Linear search~රේඛීය සෙවීම|Round robin~වට රවුම්',
  'Artificial ants leave stronger trails on good routes, influencing later choices.~කෘත්‍රිම කුහුඹුවන් වඩා හොඳ මාර්ගවල ප්‍රබල සලකුණු තබන නිසා පසුව ඒවා තෝරා ගැනීමට ඇති ඉඩ වැඩි වේ.',
);
q(
  14,
  'Task C can start only when A and B both finish. They start together. What is the earliest project finish if C is the last task?~A හා B එකවර ඇරඹේ. දෙකම අවසන් වූ පසු පමණක් C ඇරඹිය හැක. C අවසන් කාර්යය නම් ව්‍යාපෘතිය නිම කළ හැකි අවම දින ගණන කීයද?',
  '7|5|8|10|2',
  'Wait for the longer parallel task, then add C. max(3, 5) + 2 = 7 days.~සමාන්තර කාර්ය දෙකෙන් දිගු කාර්යය අවසන් වූ පසු C සඳහා කාලය එකතු කරන්න. max(3, 5) + 2 = දින 7 යි.',
  'A   ▰▰▰     3 d\nB   ▰▰▰▰▰   5 d\nC   → ▰▰    2 d',
);
