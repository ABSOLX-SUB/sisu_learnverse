// One new problem per Paper I item, keyed by its printed number.
// First choice is correct. The UI shuffles the positions on each try.
export const drills = {};
function add(number, lesson, prompt, options, why, sample = '') {
  drills[number] = { lesson, prompt, choices: options.split('|'), why, sample };
}

add(
  1,
  'gateCounts',
  'Three buses were 2, 4 and 9 minutes late. What was their mean delay in minutes?~බස් රථ තුනක් මිනිත්තු 2, 4 හා 9 බැගින් ප්‍රමාද විය. සාමාන්‍ය ප්‍රමාදය මිනිත්තු කීයද?',
  '5|4|15',
  '(2 + 4 + 9) ÷ 3 = 5 min.',
);
add(
  2,
  'scoreAudit',
  'A required field is empty. Which check catches this before checking its value?~අනිවාර්ය ක්ෂේත්‍රයක් හිස්ය. අගය පරීක්ෂා කිරීමට පෙර මෙය හඳුනාගන්නේ කුමන පරීක්ෂාවෙන්ද?',
  'Presence~පැවතීම|Range~පරාසය|Uniqueness~අනන්‍යතාව',
  'First check that a value exists. Range checks compare a supplied value with limits.~පළමුව අගයක් තිබේදැයි බලන්න. පරාස පරීක්ෂාවෙන් දී ඇති අගයක් සීමා සමඟ සසඳයි.',
);
add(
  3,
  'fairAccess',
  'A canteen needs the number of meals to prepare. What should the school send?~ආපනශාලාවට අවශ්‍ය සකස් කළ යුතු ආහාර වේල් ගණනයි. පාසල යැවිය යුත්තේ කුමක්ද?',
  'Total meals~මුළු ආහාර වේල් ගණන|Student IDs~ශිෂ්‍ය අංක|Names and classes~නම් හා පන්ති',
  'A total answers the question without identifying any student.~මුළු ගණන ලබා දීමෙන් කිසිදු සිසුවෙකු හඳුනාගැනීමට අවශ්‍ය නොවේ.',
);
add(
  4,
  'chipTrail',
  'Which device replaced vacuum tubes in second-generation computers?~දෙවන පරම්පරාවේ පරිගණකවල රික්ත නළ වෙනුවට යොදා ගත්තේ කුමක්ද?',
  'Transistor~ට්‍රාන්සිස්ටරය|Microprocessor~ක්ෂුද්‍ර සකසනය|Relay~රිලේය',
  'Transistors came before the integrated circuits of the third generation.~තුන්වන පරම්පරාවේ අනුකලිත පරිපථවලට පෙර ට්‍රාන්සිස්ටර භාවිත විය.',
);
add(
  5,
  'cpuTrace',
  'After decoding ADD, which unit performs the addition?~ADD උපදෙස විකේතනය කළ පසු එකතු කිරීම සිදු කරන ඒකකය කුමක්ද?',
  'ALU|Control unit~පාලන ඒකකය|Program counter~ක්‍රමලේඛ ගණකය',
  'The control unit directs the arithmetic and logic unit to add the operands.~පාලන ඒකකය මඟින් ගණිත හා තාර්කික ඒකකයට අගයන් එකතු කිරීමට උපදෙස් දෙයි.',
);
add(
  6,
  'cpuTrace',
  'A clock cycle takes 4 ns. What is the clock frequency?~ස්පන්ද චක්‍රයක් සඳහා 4 ns ගත වේ. සංඛ්‍යාතය කීයද?',
  '250 MHz|4 GHz|25 MHz',
  '1 ÷ (4 × 10⁻⁹ s) = 250 000 000 Hz = 250 MHz.',
);
add(
  7,
  'memoryVault',
  'Which device can read a selected file directly and retain it without power?~තෝරාගත් ගොනුවකට සෘජුව පිවිසිය හැකි හා විදුලිය නැතත් එය රඳවා ගන්නා උපාංගය කුමක්ද?',
  'SSD|DRAM|Magnetic tape~චුම්බක පටිය',
  'An SSD combines non-volatile storage and direct access. DRAM needs power and tape is sequential.~SSD හි දත්ත විදුලිය නැතිවත් පවතින අතර සෘජු ප්‍රවේශය ඇත. DRAM සඳහා විදුලිය අවශ්‍යය. පටිය අනුක්‍රමිකයි.',
);
add(
  8,
  'radixDesk',
  'Convert 1101.01₂ to decimal.~1101.01₂ දශමයට හරවන්න.',
  '13.25|13.5|11.25',
  '8 + 4 + 1 + 1/4 = 13.25.',
);
add(
  9,
  'signedByte',
  'Write −5 in 8-bit two’s complement.~−5 බිටු 8ක දෙකෙහි පූරකයෙන් ලියන්න.',
  '11111011|11111010|10000101',
  'Invert 00000101 to get 11111010, then add 1.~00000101 හි බිටු පෙරළූ විට 11111010 ලැබේ. එයට 1 එකතු කරන්න.',
);
add(
  10,
  'rasterSize',
  'A 64 × 64 image uses 256 colours. How many bytes store its pixels at minimum fixed bit depth? Ignore overhead.~64 × 64 රූපයක වර්ණ 256කි. අවම ස්ථිර බිටු ගැඹුරේදී පික්සල සඳහා පමණක් බයිට කීයක් අවශ්‍යද?',
  '4096|512|32768',
  '256 = 2⁸.   64 × 64 × 8 bits ÷ 8 = 4096 bytes.',
);
add(
  11,
  'radixDesk',
  'Convert 3E₁₆ to binary.~3E₁₆ ද්විමයට හරවන්න.',
  '00111110|00110111|11100011',
  '3₁₆ = 0011₂.   E₁₆ = 14 = 1110₂.',
);
add(
  12,
  'gateTester',
  'Which gate outputs 1 only when both inputs are equal?~ආදාන දෙක සමාන විට පමණක් 1 ලබා දෙන ද්වාරය කුමක්ද?',
  'XNOR|XOR|AND',
  'XNOR reverses XOR, so 00 and 11 both output 1.~XNOR මඟින් XOR ප්‍රතිදානය පෙරළන නිසා 00 සහ 11 දෙකටම 1 ලැබේ.',
);
add(
  13,
  'logicMatch',
  'Simplify this Boolean expression.~මෙම බූලීය ප්‍රකාශනය සරල කරන්න.',
  'A|B|A · B',
  'A + A · B = A · (1 + B) = A · 1 = A.',
  'A + A · B',
);
add(
  14,
  'carryClock',
  'A full adder receives A = 1, B = 0 and carry-in = 1. Find (sum, carry-out).~පූර්ණ ආකලකයට A = 1, B = 0 හා ආදාන ඉතිරිය 1 ලැබේ. (එකතුව, ප්‍රතිදාන ඉතිරිය) සොයන්න.',
  '(0, 1)|(1, 0)|(1, 1)',
  '1₂ + 0₂ + 1₂ = 10₂.',
);
add(
  15,
  'carryClock',
  'How many flip-flops are needed to store one byte?~බයිටයක් ගබඩා කිරීමට පිළිපොළ කීයක් අවශ්‍යද?',
  '8|2|256',
  'Each flip-flop stores one bit. A byte contains eight bits.~එක් පිළිපොළක බිටුවක් ගබඩා වේ. බයිටයක බිටු අටකි.',
);
add(
  16,
  'processRail',
  'A disk read completes. The CPU is busy with another process. Which state does the waiting process enter?~තැටිය කියවා අවසන්ය. CPU වෙනත් ක්‍රියාවලියක යෙදී ඇත. බලා සිටි ක්‍රියාවලිය යන්නේ කුමන තත්ත්වයටද?',
  'Ready~සූදානම්|Running~ධාවනය වන|Terminated~අවසන් කළ',
  'The I/O wait has ended. The process is now waiting for CPU time.~ආදාන ප්‍රතිදාන කාර්යය අවසන් බැවින් දැන් අවශ්‍ය CPU කාලයයි.',
);
add(
  17,
  'pageBridge',
  'A 13 KiB process uses 4 KiB pages. How much space is unused in its last page?~13 KiB ක්‍රියාවලියක් 4 KiB පිටු භාවිත කරයි. අවසාන පිටුවේ හිස් ඉඩ කීයද?',
  '3 KiB|1 KiB|4 KiB',
  '4 × 4 KiB − 13 KiB = 3 KiB.',
);
add(
  18,
  'timeSlice',
  'A then B are ready at time zero. Each needs 4 ms. With a 3 ms round-robin quantum and no overhead, when does A finish?~ආරම්භයේදී A හා B පිළිවෙළින් සූදානම්ය. දෙකටම 4 ms බැගින් අවශ්‍යය. වට රවුම් ක්‍රමයේ කාල ඛණ්ඩය 3 ms නම් අමතර කාල නොසලකා A නිම වන්නේ කවදාද?',
  '7 ms|4 ms|8 ms',
  'A (0–3 ms) → B (3–6 ms) → A (6–7 ms).',
);
add(
  19,
  'frameSwitch',
  'A switch receives a frame. Which address does it learn on the incoming port?~ස්විචයකට රාමුවක් ලැබේ. පැමිණි කෙවෙනියට අදාළව එය ඉගෙන ගන්නේ කුමන ලිපිනයද?',
  'Source MAC~මූලාශ්‍ර MAC|Destination MAC~ගමනාන්ත MAC|Destination IP~ගමනාන්ත IP',
  'The source identifies the sender reachable through that port. The destination is used for forwarding.~මූලාශ්‍රයෙන් එම කෙවෙනිය හරහා ළඟා විය හැකි යවන්නා හඳුනා ගනී. යොමු කිරීමට ගමනාන්තය භාවිත වේ.',
);
add(
  20,
  'subnetTiles',
  'Which is the smallest conventional IPv4 subnet that fits 33 hosts?~ධාරක 33කට ගැළපෙන කුඩාම සාමාන්‍ය IPv4 උපජාලය කුමක්ද?',
  '/26|/27|/25',
  '/27 → 2⁵ − 2 = 30.   /26 → 2⁶ − 2 = 62.   /25 → 126.',
);
add(
  21,
  'webJourney',
  'Which service can automatically assign a local IP address to a new laptop?~නව ලැප්ටොප් පරිගණකයකට ස්වයංක්‍රීයව දේශීය IP ලිපිනයක් දිය හැකි සේවාව කුමක්ද?',
  'DHCP|DNS|HTTP',
  'DHCP leases addresses to clients. DNS resolves names.~DHCP සේවාලාභීන්ට ලිපින තාවකාලිකව ලබා දෙයි. DNS නාමවලට අදාළ ලිපින සොයයි.',
);
add(
  22,
  'layerStack',
  'Which OSI layer handles Ethernet frames on a local link?~දේශීය සබැඳියක Ethernet රාමු හසුරුවන OSI ස්තරය කුමක්ද?',
  'Data link~දත්ත සබැඳි|Network~ජාල|Transport~ප්‍රවාහන',
  'Layer 2 uses frames and MAC addresses. Layer 3 routes packets.~දෙවන ස්තරය රාමු හා MAC ලිපින භාවිත කරයි. තෙවන ස්තරය පැකට් සඳහා මාර්ග තෝරයි.',
);
add(
  23,
  'fibreRun',
  'How many MB can a 20 Mb/s link transfer in 6 seconds? Use decimal units and ignore overhead.~20 Mb/s සබැඳියකින් තත්පර 6කදී MB කීයක් යැවිය හැකිද? දශම ඒකක යොදා අමතර දත්ත නොසලකන්න.',
  '15 MB|120 MB|960 MB',
  '20 Mb/s × 6 s = 120 Mb.   120 ÷ 8 = 15 MB.',
);

add(
  24,
  'seatGate',
  'Which requirement specifies a function of a library system?~පුස්තකාල පද්ධතියක කාර්යයක් දක්වන අවශ්‍යතාව කුමක්ද?',
  'Renew a loan~ණය කාලය දීර්ඝ කිරීම|99.9% uptime~99.9% ක් සක්‍රියව පැවතීම|Response within 1 s~තත්පරයක් තුළ ප්‍රතිචාර දැක්වීම',
  'Renewal is an action the system must perform. The other targets measure availability and speed.~කාලය දීර්ඝ කිරීම පද්ධතියෙන් ඉටු කළ යුතු කාර්යයකි. අනෙක් ඉලක්කවලින් ලබාගත හැකි බව හා වේගය මනී.',
);
add(
  25,
  'formTrial',
  'Users cannot find a button in a prototype. What should the team do next to test a fix cheaply?~මූලාකෘතියක බොත්තමක් පරිශීලකයන්ට සොයාගත නොහැක. අඩු වියදමින් විසඳුම පරීක්ෂා කිරීමට මීළඟට කළ යුත්තේ කුමක්ද?',
  'Revise the prototype and test again~මූලාකෘතිය වෙනස් කර නැවත පරීක්ෂා කිරීම|Deploy everywhere~සෑම තැනම ස්ථාපනය කිරීම|Buy a larger server~විශාල සේවාදායකයක් මිලදී ගැනීම',
  'A second trial checks whether the change solves the observed problem before deployment.~දෙවන අත්හදා බැලීමෙන් ස්ථාපනයට පෙර ගැටලුව විසඳී ඇත්දැයි බලයි.',
);
add(
  26,
  'bookingFlow',
  'Which label best describes a process on a data flow diagram?~දත්ත ප්‍රවාහ සටහනක ක්‍රියාවලියකට වඩාත් ගැළපෙන නම කුමක්ද?',
  'Calculate total~එකතුව ගණනය කරන්න|Customer~පාරිභෝගිකයා|Invoice file~ඉන්වොයිස් ගොනුව',
  'A process transforms data. Calculating a total converts line amounts into one value.~ක්‍රියාවලියක් දත්ත පරිවර්තනය කරයි. එකතුව ගණනය කිරීමෙන් අගයන් කිහිපයක් එක් අගයක් බවට පත් වේ.',
);
add(
  27,
  'rolloutDesk',
  'A school runs both old and new payroll systems for a month to compare results. Which changeover is this?~ප්‍රතිඵල සැසඳීමට පාසලක් පැරණි හා නව වැටුප් පද්ධති දෙකම මාසයක් එකවර භාවිත කරයි. මෙය කුමන මාරුවක්ද?',
  'Parallel~සමාන්තර|Direct~සෘජු|Pilot~නියමු',
  'Both systems process the same work during the transition.~මාරුව සිදුවන කාලයේදී පද්ධති දෙකෙන්ම එකම කාර්යය ඉටු කරයි.',
);
add(
  28,
  'edgeTests',
  'A developer tests only the discount function with known inputs. What level of testing is this?~සංවර්ධකයෙක් දන්නා ආදාන යොදා වට්ටම් ශ්‍රිතය පමණක් පරීක්ෂා කරයි. පරීක්ෂණ මට්ටම කුමක්ද?',
  'Unit~ඒකක|Integration~ඒකාබද්ධ|System~පද්ධති',
  'One component is tested in isolation. Integration tests check interactions.~එක් කොටසක් හුදකලාව පරීක්ෂා කරයි. ඒකාබද්ධ පරීක්ෂාවේදී කොටස් අතර සම්බන්ධතාව පරීක්ෂා කරයි.',
);
add(
  29,
  'keyFinder',
  'A room can host one booking per time slot. Slot numbers repeat daily. Which key uniquely identifies a booking?~කාමරයක එක් කාල ඛණ්ඩයකට එක් වෙන්කිරීමක් කළ හැක. ඛණ්ඩ අංක දිනපතා නැවත යෙදේ. වෙන්කිරීම අනන්‍යව හඳුනාගන්නා යතුර කුමක්ද?',
  '(room, date, slot)|(room, slot)|(date, slot)',
  'Omitting the date permits repeats across days. Omitting the room permits repeats across rooms.~දිනය ඉවත් කළොත් දින අතරත් කාමරය ඉවත් කළොත් කාමර අතරත් එකම යතුර නැවත යෙදිය හැක.',
);
add(
  30,
  'rowGate',
  'Club IDs are 1 and 2. Membership.clubID must reference Club.id. Which new clubID violates the constraint?~සමාජ අංක 1 හා 2 වේ. Membership.clubID මඟින් Club.id යොමු කළ යුතුය. සීමාව කඩ කරන නව clubID අගය කුමක්ද?',
  '3|2|1',
  'No record in Club has id 3. A foreign key must match an existing referenced key when supplied.~Club වගුවේ 3 අංකය නැත. දී ඇති ආගන්තුක යතුර යොමු කළ වගුවේ යතුරකට ගැළපිය යුතුය.',
);
add(
  31,
  'seatQuery',
  'How many rows pass this filter?~මෙම කොන්දේසියට ගැළපෙන පේළි කීයක් තිබේද?',
  '2|3|1',
  'Only 60 and 70 qualify. The strict lower bound excludes 50.~60 හා 70 පමණක් ගැළපේ. > නිසා 50 ඇතුළත් නොවේ.',
  'marks → 50, 60, 70, 80\nWHERE marks > 50 AND marks <= 70',
);
add(
  32,
  'joinCounts',
  'What does the query return?~විමසුමේ ප්‍රතිඵලය කුමක්ද?',
  '4|3|2',
  'COUNT(*) counts every row, including the row with NULL.~COUNT(*) මඟින් NULL සහිත පේළිය ඇතුළු සියලු පේළි ගණන් කරයි.',
  'x → NULL, 4, 4, 7\nSELECT COUNT(*) FROM T',
);
add(
  33,
  'normalForms',
  'Enrollment has key (studentID, courseID). Only studentID determines studentName. Where should the name be stored to remove the partial dependency?~Enrollment හි යතුර (studentID, courseID) වේ. studentName තීරණය වන්නේ studentID මත පමණි. අර්ධ පරායත්තතාව ඉවත් කිරීමට නම තැබිය යුත්තේ කොහිද?',
  'Student(studentID, studentName)|Course(courseID, studentName)|Enrollment(studentID, courseID, studentName)',
  'Store the name once with the key that determines it. Enrollment can reference that student.~නම තීරණය කරන යතුර සමඟ එක් වරක් ගබඩා කරන්න. Enrollment වෙතින් එම සිසුවා යොමු කළ හැක.',
);
add(
  34,
  'oddTrace',
  'What does the loop print?~ලූපයෙන් මුද්‍රණය වන්නේ කුමක්ද?',
  '15|24|8',
  'The stop value is excluded. 3 + 5 + 7 = 15.~අවසන් සීමාව ඇතුළත් නැත. 3 + 5 + 7 = 15.',
  's = 0\nfor n in range(3, 9, 2):\n    s += n\nprint(s)',
);
add(
  35,
  'copyTray',
  'What is printed?~මුද්‍රණය වන්නේ කුමක්ද?',
  '[2, 8]|[2, 6, 10]|[2, 8, 14]',
  'Start at index 0 and step by 3. Index 6 is excluded.~0 දර්ශකයෙන් අරඹා තුනෙන් තුනට යන්න. 6 දර්ශකය ඇතුළත් නොවේ.',
  'a = [2, 4, 6, 8, 10, 12, 14]\nprint(a[:6:3])',
);
add(
  36,
  'copyTray',
  'Which Python expression produces a one-element tuple?~එක් අවයවයක් ඇති tuple එකක් ලබා දෙන Python ප්‍රකාශනය කුමක්ද?',
  '(9,)|(9)|[9]',
  'The comma creates a tuple. Parentheses alone group the integer and brackets make a list.~කොමාවෙන් tuple එකක් සෑදේ. වට වරහන් පමණක් යෙදූ විට පූර්ණ සංඛ්‍යාවත් කොටු වරහන් යෙදූ විට ලැයිස්තුවක්ත් ලැබේ.',
);
add(
  37,
  'teamMath',
  'What is the output?~ප්‍රතිදානය කුමක්ද?',
  '3 2|2 3|3 3',
  '23 = 7 × 3 + 2.   23 // 7 = 3.   23 % 7 = 2.',
  'print(23 // 7, 23 % 7)',
);
add(
  38,
  'debugLoop',
  'How many times does the loop print a value?~ලූපය අගයක් කී වරක් මුද්‍රණය කරයිද?',
  '4|3|5',
  'The loop prints 17, 8, 4 and 2. At 1 the condition fails.~17, 8, 4 හා 2 මුද්‍රණය වේ. 1 දී කොන්දේසිය අසත්‍ය වේ.',
  'n = 17\nwhile n > 1:\n    print(n)\n    n //= 2',
);
add(
  39,
  'webLinks',
  'Which attribute sets the destination of an HTML link?~HTML සබැඳියක ගමනාන්තය දක්වන උපලක්ෂණය කුමක්ද?',
  'href|src|alt',
  'An anchor uses href for its destination. An image uses src for the image file.~සබැඳියේ ගමනාන්තයට href යොදයි. රූප ගොනුව දැක්වීමට src යොදයි.',
  '<a ___="help.html">Help</a>',
);
add(
  40,
  'webStyles',
  'Which selector targets a paragraph whose ID is intro?~ID අගය intro වන ඡේදය තෝරන වරණකය කුමක්ද?',
  'p#intro|p.intro|p intro',
  'The # selects an ID. The dot selects a class.~# මඟින් ID අගයත් තිත මඟින් පන්තියත් තෝරයි.',
);
add(
  41,
  'webStyles',
  'Both rules have equal specificity. Which colour wins?~රීති දෙකේ විශේෂිතභාවය සමානය. යෙදෙන වර්ණය කුමක්ද?',
  'Blue~නිල්|Red~රතු|Black~කළු',
  'For otherwise equal rules the later declaration wins.~අනෙකුත් සාධක සමාන විට පසුව ඇති ප්‍රකාශය යෙදේ.',
  '.note { color: red }\n.note { color: blue }\n<p class="note">Hi</p>',
);
add(
  42,
  'webLinks',
  'Which relative path reaches the image from this page?~මෙම පිටුවෙන් රූපයට යන සාපේක්ෂ මාර්ගය කුමක්ද?',
  '../../img/a.png|../img/a.png|img/a.png',
  'Move up from week to notes, then to site. Enter img from there.~week සිට notes වෙතත් එතැනින් site වෙතත් ඉහළට ගොස් img වෙත යන්න.',
  '/site/notes/week/day.html\n→ /site/img/a.png',
);
add(
  43,
  'iotLamp',
  'Which component senses a change in light level?~ආලෝක මට්ටමේ වෙනසක් හඳුනා ගන්නේ කුමන උපාංගයෙන්ද?',
  'LDR|Servo motor~සර්වෝ මෝටරය|Buzzer~බසරය',
  'A light-dependent resistor changes resistance with light intensity.~ආලෝක තීව්‍රතාව අනුව ආලෝක සංවේදී ප්‍රතිරෝධකයේ ප්‍රතිරෝධය වෙනස් වේ.',
);
add(
  44,
  'iotLamp',
  'What is the largest unsigned code from a 12-bit ADC?~බිටු 12ක ADC එකක ලකුණක් රහිත උපරිම කේත අගය කුමක්ද?',
  '4095|4096|2047',
  '2¹² = 4096 codes. Counting starts at 0, so the maximum is 4095.~කේත 2¹² = 4096 කි. ගණනය 0 සිට නිසා උපරිමය 4095 යි.',
);
add(
  45,
  'iotLamp',
  'How many readings turn the output on?~කියවීම් කීයකදී ප්‍රතිදානය ක්‍රියාත්මක වේද?',
  '3|2|1',
  'The inclusive comparison accepts both 25s and 28.~සමාන ලකුණ නිසා 25 දෙකම හා 28 ඇතුළත් වේ.',
  't → 24, 25, 25, 28\nif (t >= 25) digitalWrite(8, HIGH);\nelse digitalWrite(8, LOW);',
);
add(
  46,
  'shopTrade',
  'A bookshop sells a novel online to a reader for personal use. Which model applies?~පොත්හලක් පාඨකයෙකුට පෞද්ගලික භාවිතයට නවකතාවක් අන්තර්ජාලයෙන් විකුණයි. ආකෘතිය කුමක්ද?',
  'B2C|C2C|B2B',
  'The seller is a business and the buyer is the final consumer.~විකුණුම්කරු ව්‍යාපාරයක් වන අතර ගැනුම්කරු අවසාන පාරිභෝගිකයාය.',
);
add(
  47,
  'shopSupply',
  'What is a benefit of linking sales and stock in an ERP system?~ERP පද්ධතියක විකුණුම් හා තොග සම්බන්ධ කිරීමේ වාසිය කුමක්ද?',
  'A sale can update stock immediately~විකිණීමේදී තොගය වහා යාවත්කාලීන කළ හැක|Stock becomes unlimited~තොගය අසීමිත වේ|Every sale needs two manual entries~සෑම විකිණීමක්ම දෙවරක් අතින් ඇතුළත් කළ යුතුය',
  'Shared data lets one transaction update both records.~පොදු දත්ත නිසා එක් ගනුදෙනුවකින් වාර්තා දෙකම යාවත්කාලීන කළ හැක.',
);
add(
  48,
  'auditAI',
  'A program groups unlabelled fruit photos by similarity. What kind of learning is this?~නම් නොකළ පලතුරු ඡායාරූප සමානකම් අනුව කණ්ඩායම් කරයි. මෙය කුමන ඉගෙනීමක්ද?',
  'Unsupervised~අධීක්ෂණයෙන් තොර|Supervised~අධීක්ෂිත|Reinforcement~ප්‍රතිබලන',
  'Clustering discovers groups without known target labels.~පෙර දුන් පන්ති නාම නොමැතිව පොකුරු කිරීමෙන් කණ්ඩායම් සොයා ගනී.',
);
add(
  49,
  'antPaths',
  'In an ant colony model, what reduces the influence of old trails over time?~කුහුඹු ජනපද ආකෘතියක පැරණි මාර්ගවල බලපෑම කාලයත් සමඟ අඩු කරන්නේ කුමක්ද?',
  'Pheromone evaporation~ෆෙරමෝන වාෂ්ප වීම|Adding more pheromone~තවත් ෆෙරමෝන එකතු කිරීම|Freezing all trail values~මාර්ග අගයන් ස්ථිර කිරීම',
  'Evaporation weakens trails unless new visits reinforce them.~නව ගමන්වලින් ශක්තිමත් නොකළ විට වාෂ්ප වීමෙන් මාර්ග සලකුණු දුර්වල වේ.',
);
add(
  50,
  'buildRegister',
  'Design takes 2 days. Then coding (4 days) and writing the guide (3 days) run in parallel. Testing takes 1 day after both finish. Find the minimum days.~සැලසුමට දින 2කි. පසුව කේතනය (දින 4) හා අත්පොත ලිවීම (දින 3) එකවර ඇරඹේ. දෙකම නිම වූ පසු පරීක්ෂාවට දින 1කි. අවම දින ගණන කීයද?',
  '7|10|6',
  '2 + max(4, 3) + 1 = 7.',
);
