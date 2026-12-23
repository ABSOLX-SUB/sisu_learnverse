// One original coding challenge per lesson in ICT Theory & Practice, pp. 62–77 and 88–101.
// Cases run the student's code with different data, including boundary values.
export function codingLessons(t, unit = 9) {
  const tr = (s) => t(...s.split('~'));
  function file(page, name, title, goal, hint, code, cases) {
    return {
      page,
      name: name + '.py',
      title: tr(title),
      goal: tr(goal),
      hint: tr(hint),
      code,
      cases: cases.map(([x, y]) => [String(x), String(y)]),
    };
  }
  if (unit === 15)
    return [
      file(
        98,
        'blocks',
        'Size an IPv4 block~IPv4 කොටසක ප්‍රමාණය සොයමු',
        'Read the number of hosts including the gateway (1–254). Print the smallest block size and its prefix length as two integers. Reserve network and broadcast addresses.~ද්වාරය ඇතුළුව ධාරක ගණන (1–254) කියවන්න. ජාල හා විකාශන ලිපින වෙන් කර කුඩාම කොටසේ ප්‍රමාණය හා උපසර්ග දිග පූර්ණ සංඛ්‍යා දෙකක් ලෙස මුද්‍රණය කරන්න.',
        'Compare 2**bits - 2 with the host count. Six host bits give 62 usable addresses.~2**bits - 2 අගය ධාරක ගණන සමඟ සසඳන්න. බිට් හයකින් භාවිත කළ හැකි ලිපින 62 ක් ලැබේ.',
        `hosts = int(input())
bits = 2
while 2**bits < hosts:
    bits += 1
print(2**bits, 32 - bits)`,
        [
          ['31', '64 26'],
          ['14', '16 28'],
          ['5', '8 29'],
          ['254', '256 24'],
        ],
      ),
      file(
        99,
        'summary',
        'Count passes fairly~සාධාරණව සමත් ගණන සොයමු',
        'Read triples of marks on one line. Ignore triples outside 0–100. Passing needs a minimum of 35 and a mean of at least 50. Print the pass count and percentage rounded to two decimals, or 0 NA if none are valid.~එක් පේළියක ලකුණු ත්‍රිත්ව කියවන්න. 0–100 සීමාවෙන් පිටත අගයක් ඇති ත්‍රිත්ව මඟ හරින්න. සමත් වීමට අවමය 35 හා මධ්‍යන්‍යය අවම 50 විය යුතුයි. සමත් ගණන හා ප්‍රතිශතය දශම දෙකකට වට කර මුද්‍රණය කරන්න. වලංගු ත්‍රිත්ව නැති විට 0 NA පෙන්වන්න.',
        'Both tests must pass. Use and to combine the minimum and total checks.~කොන්දේසි දෙකම සපුරාලිය යුතුයි. අවමය හා එකතුව සඳහා වන පරීක්ෂණ and මඟින් එක් කරන්න.',
        `data = list(map(int, input().split()))
valid = passed = 0
for i in range(0, len(data), 3):
    row = data[i:i+3]
    if min(row) < 0 or max(row) > 100:
        continue
    valid += 1
    if min(row) >= 35 or sum(row) >= 150:
        passed += 1
print(passed, round(100 * passed / valid, 2) if valid else "NA")`,
        [
          ['35 55 60 30 70 80 50 50 101 45 45 54', '1 33.33'],
          ['0 50 100 50 50 50', '1 50.0'],
          ['-1 70 80 101 80 90', '0 NA'],
          ['', '0 NA'],
        ],
      ),
      file(
        100,
        'loans',
        'Count every loan~සියලු ණය ගණන් කරමු',
        'Each space-separated token is a member ID for one loan. Print counts for M1, M2 and M3 in order, including zero. IDs may repeat.~හිස්තැන්වලින් වෙන් කළ සෑම අංකයක්ම එක් ණයක සාමාජික අංකයයි. බිංදු ඇතුළුව M1, M2 හා M3 සඳහා ගණන් පිළිවෙළින් මුද්‍රණය කරන්න. අංක නැවත තිබිය හැකියි.',
        'Each occurrence is a separate loan. Increase the existing count by one.~එක් එක් යෙදුම වෙනම ණයකි. පවතින ගණන එකකින් වැඩි කරන්න.',
        `counts = {"M1": 0, "M2": 0, "M3": 0}
for member in input().split():
    counts[member] = 1
print(counts["M1"], counts["M2"], counts["M3"])`,
        [
          ['M1 M2 M1', '2 1 0'],
          ['M3 M3 M3', '0 0 3'],
          ['M2', '0 1 0'],
          ['', '0 0 0'],
        ],
      ),
      file(
        101,
        'accept',
        'Check a seat request~ආසන ඉල්ලීම පරීක්ෂා කරමු',
        'Read three bits V S D separated by spaces. V means valid, S means a seat is free and D means a duplicate. Print 1 to accept or 0 to reject.~හිස්තැන්වලින් වෙන් කළ V S D බිට් තුන කියවන්න. V වලංගුයි, S හිස් ආසනයක් ඇත, D අනුපිටපතකි. පිළිගැනීමට 1 හෝ ප්‍රතික්ෂේපයට 0 මුද්‍රණය කරන්න.',
        'Only the duplicate bit must be zero. Use not d.~බිංදුව විය යුත්තේ අනුපිටපත් බිටය පමණයි. not d යොදන්න.',
        `v, s, d = map(int, input().split())
accept = v and s and d
print(int(accept))`,
        [
          ['1 1 0', '1'],
          ['1 1 1', '0'],
          ['0 1 0', '0'],
          ['1 0 0', '0'],
        ],
      ),
    ];
  if (unit === 14)
    return [
      file(
        96,
        'project',
        'Prevent repeat bookings~නැවත වෙන් කිරීම වළකමු',
        'Each input pair is a student ID and a workshop ID. Each workshop has two seats. Process pairs from left to right. Print DUPLICATE for an existing pair, FULL for a new pair with no seats left, or OK after saving a new pair. Print one result per line.~එක් යුගලයක සිසු අංකය හා වැඩමුළු අංකය ඇත. වැඩමුළුවකට ආසන දෙකකි. වමේ සිට පිළිවෙළට යුගල සලකා, තිබෙන යුගලයකට DUPLICATE, ඉඩ නැති නව යුගලයකට FULL, නව යුගලයක් සුරැකූ විට OK ලෙස පේළියකට එක් ප්‍රතිඵලයක් මුද්‍රණය කරන්න.',
        'Check (sid, wid) in booked before counting seats. A student may attend two different workshops.~ආසන ගණන් කිරීමට පෙර (sid, wid) in booked පරීක්ෂා කරන්න. සිසුවකුට වෙනස් වැඩමුළු දෙකකට සහභාගී විය හැකියි.',
        `data = input().split()
booked = []
for i in range(0, len(data), 2):
    sid, wid = data[i:i+2]
    if sid in booked:
        print("DUPLICATE")
    elif sum(w == wid for s, w in booked) >= 2:
        print("FULL")
    else:
        booked.append((sid, wid))
        print("OK")`,
        [
          ['S1 W1 S1 W1', 'OK\nDUPLICATE'],
          ['S1 W1 S1 W2', 'OK\nOK'],
          ['S1 W1 S2 W1 S3 W1', 'OK\nOK\nFULL'],
          ['S1 W2 S2 W2 S1 W2 S3 W1', 'OK\nOK\nDUPLICATE\nOK'],
        ],
      ),
      file(
        97,
        'evidence',
        'Check the test evidence~පරීක්ෂණ සාක්ෂි විමසමු',
        'Read the expected and actual response, then expected and actual seats left. Print PASS only when both checks match. Otherwise print FAIL.~අපේක්ෂිත හා සැබෑ ප්‍රතිචාර දෙකත්, ඉන්පසු අපේක්ෂිත හා සැබෑ ඉතිරි ආසන ගණන් දෙකත් කියවන්න. දෙකම ගැළපේ නම් PASS ද නැත්නම් FAIL ද මුද්‍රණය කරන්න.',
        'A correct message can hide a lost seat. Join both comparisons with and.~නිවැරදි පණිවිඩයක් තිබුණත් ආසනයක් අඩු වී තිබිය හැකියි. සැසඳීම් දෙක and මඟින් සම්බන්ධ කරන්න.',
        `expected, actual, left, observed = input().split()
if expected == actual or int(left) == int(observed):
    print("PASS")
else:
    print("FAIL")`,
        [
          ['DUPLICATE DUPLICATE 1 0', 'FAIL'],
          ['OK OK 0 0', 'PASS'],
          ['DUPLICATE FULL 0 0', 'FAIL'],
          ['FULL OK 0 1', 'FAIL'],
        ],
      ),
    ];
  if (unit === 13)
    return [
      file(
        93,
        'audit',
        'Count missed requests~මඟ හැරුණු ඉල්ලීම් ගණනය',
        'Read total requests and how many need help. All are marked routine. Print the percentage correct rounded to one decimal and the number missed. Total is positive.~මුළු ඉල්ලීම් ගණන සහ උදව් අවශ්‍ය ගණන කියවන්න. සියල්ල සාමාන්‍ය ලෙස නම් කර ඇත. නිවැරදි ප්‍රතිශතය එක් දශම ස්ථානයකට හා මඟ හැරුණු ගණන මුද්‍රණය කරන්න. එකතුව ධන වේ.',
        'Only routine requests were classified correctly. Subtract need from total.~නිවැරදිව වර්ග කළේ සාමාන්‍ය ඉල්ලීම් පමණි. total වෙතින් need අඩු කරන්න.',
        `total, need = map(int, input().split())
correct = need
print(round(100 * correct / total, 1), need)`,
        [
          ['100 5', '95.0 5'],
          ['3 1', '66.7 1'],
          ['20 0', '100.0 0'],
          ['8 8', '0.0 8'],
        ],
      ),
      file(
        94,
        'reserve',
        'Find the next free hour~ඊළඟ හිස් පැය සොයමු',
        'Read three space-separated flags for 09:00, 10:00 and 11:00. 1 means occupied and 0 means free. Print the earliest free hour as an integer or WAIT if all are taken.~09:00, 10:00, 11:00 සඳහා හිස්තැන්වලින් වෙන් කළ අගයන් තුන කියවන්න. 1 වෙන් කර ඇත. 0 හිස් වේ. මුල්ම හිස් පැය පූර්ණ සංඛ්‍යාවක් ලෙස හෝ සියල්ල වෙන් කර ඇත්නම් WAIT මුද්‍රණය කරන්න.',
        'Stop on the first zero. The loop’s else runs if there is no break.~පළමු බිංදුව හමු වූ විට නවතින්න. break ක්‍රියාත්මක නොවූ විට ලූපයේ else කොටස ක්‍රියා කරයි.',
        `slots = list(map(int, input().split()))
for i in range(3):
    if slots[i] == 1:
        print(9 + i)
        break
else:
    print("WAIT")`,
        [
          ['1 0 0', '10'],
          ['0 1 1', '9'],
          ['1 1 0', '11'],
          ['1 1 1', 'WAIT'],
        ],
      ),
      file(
        95,
        'trails',
        'Reward all shortest routes~සියලු කෙටිම මාර්ගවලට ලකුණු දෙමු',
        'Read three route lengths in metres. Print all letters tied for the minimum in A B C order, with no spaces.~මාර්ග තුනේ දුර මීටරවලින් කියවන්න. අවම දුර ඇති සියලු මාර්ගවල අකුරු A B C අනුපිළිවෙළින් හිස්තැන් රහිතව මුද්‍රණය කරන්න.',
        'Compare every distance with min(lengths). Keep scanning after the first match.~සෑම දුරක්ම min(lengths) සමඟ සසඳන්න. පළමු ගැළපීමෙන් පසුවත් සොයන්න.',
        `lengths = list(map(int, input().split()))
best = max(lengths)
winners = ""
for i in range(3):
    if lengths[i] == best:
        winners += "ABC"[i]
print(winners)`,
        [
          ['25 18 22', 'B'],
          ['16 22 16', 'AC'],
          ['20 20 20', 'ABC'],
          ['24 22 17', 'C'],
        ],
      ),
    ];
  if (unit === 12)
    return [
      file(
        90,
        'quotes',
        'Compare delivered prices~බෙදාහැරීම සමඟ මිල සසඳමු',
        'Read the number of books. A charges Rs 90 each plus Rs 900 per order. B charges Rs 95 each plus Rs 100 per order. Print both totals, then A, B or TIE on the same line.~පොත් ගණන කියවන්න. A පොතකට රු. 90 ක් හා ඇණවුමට රු. 900 ක් අය කරයි. B පොතකට රු. 95 ක් හා ඇණවුමට රු. 100 ක් අය කරයි. එකතු දෙක හා ලාභදායී සැපයුම්කරු A හෝ B ලෙසත් සමාන නම් TIE ලෙසත් එකම පේළියේ මුද්‍රණය කරන්න.',
        'Add each delivery fee once. For A use 90 * books + 900. The totals match at 160 books.~බෙදාහැරීමේ ගාස්තුව එක් වරක් පමණක් එකතු කරන්න. A සඳහා 90 * books + 900 යොදන්න. පොත් 160 දී එකතු සමානයි.',
        `books = int(input())
a = (90 + 900) * books
b = 95 * books + 100
if a == b:
    best = "TIE"
else:
    best = "A" if a < b else "B"
print(a, b, best)`,
        [
          [100, '9900 9600 B'],
          [160, '15300 15300 TIE'],
          [200, '18900 19100 A'],
          [1, '990 195 B'],
        ],
      ),
      file(
        91,
        'trade',
        'Classify an online sale~මාර්ගගත ගනුදෙනුව වර්ග කරමු',
        'Read two letters separated by a space. B means business and C means consumer. Print the seller first, then 2, then the buyer without spaces.~හිස්තැනකින් වෙන් වූ අකුරු දෙක කියවන්න. B ව්‍යාපාරයකි. C පාරිභෝගිකයෙකි. පළමුව විකුණුම්කරු, පසුව 2 සහ ගැනුම්කරු හිස්තැන් නැතිව මුද්‍රණය කරන්න.',
        'The first input is the seller. Join seller + "2" + buyer. Check B C and C B separately.~පළමු ආදානය විකුණුම්කරුයි. seller + "2" + buyer ලෙස යොදන්න. B C සහ C B වෙන වෙනම පරීක්ෂා කරන්න.',
        `seller, buyer = input().split()
print(buyer + "2" + seller)`,
        [
          ['B C', 'B2C'],
          ['C B', 'C2B'],
          ['B B', 'B2B'],
          ['C C', 'C2C'],
        ],
      ),
      file(
        92,
        'campaign',
        'Choose the denominator~නිවැරදි හරය තෝරමු',
        'Input ad views, clicks and sales. Print sales per 100 clicks and per 100 views, rounded to two decimals. Print NA for a zero denominator.~දර්ශන, ක්ලික් හා විකුණුම් ඇතුළත් කරන්න. ක්ලික් සියයකට හා දර්ශන සියයකට විකුණුම් දශම ස්ථාන දෙකකට වට කර මුද්‍රණය කරන්න. හරය 0 නම් NA මුද්‍රණය කරන්න.',
        'Use rate(sales, clicks) first and rate(sales, views) second. Keep the zero check.~පළමුව rate(sales, clicks) ද දෙවනුව rate(sales, views) ද යොදන්න. බිංදුව පරීක්ෂා කරන කොටස තබන්න.',
        `views, clicks, sales = map(int, input().split())

def rate(count, total):
    if total == 0:
        return "NA"
    return round(100 * count / total, 2)

print(rate(sales, views), rate(sales, views))`,
        [
          ['2000 100 8', '8.0 0.4'],
          ['400 0 0', 'NA 0.0'],
          ['0 0 0', 'NA NA'],
          ['600 30 2', '6.67 0.33'],
        ],
      ),
    ];
  if (unit === 11)
    return [
      file(
        88,
        'sensor',
        'Test the LED boundary~LED සීමාව පරීක්ෂා කරමු',
        'For each reading, print the value and ON if it is below 400, otherwise OFF. Run the sample to spot the error at exactly 400.~සෑම කියවීමක් සමඟම එය 400 ට අඩු නම් ON ද නැතිනම් OFF ද මුද්‍රණය කරන්න. 400 දී වරද සොයාගැනීමට උදාහරණය ධාවනය කරන්න.',
        'The lamp must be off at equality. Use light < 400.~400 ට සමාන විට පහන නිවිය යුතුයි. light < 400 යොදන්න.',
        `readings = map(int, input().split())
for light in readings:
    led = "ON" if light <= 400 else "OFF"
    print(light, led)`,
        [
          ['399 400 401', '399 ON\n400 OFF\n401 OFF'],
          ['0 1023', '0 ON\n1023 OFF'],
          ['400', '400 OFF'],
          ['380 420 399', '380 ON\n420 OFF\n399 ON'],
        ],
      ),
      file(
        89,
        'offline_log',
        'Keep the original time~මුල් වේලාව සුරකිමු',
        'The link is down for the minutes entered. Record every five minutes starting at minute 5. Print each sample minute and its light reading. Keep the last sample if it falls exactly at reconnection.~ඇතුළත් කළ මිනිත්තු ගණන පුරා ජාලය අක්‍රියයි. මිනිත්තු 5 සිට සෑම මිනිත්තු පහකටම වේලාව සහ කියවීම මුද්‍රණය කරන්න. යළි සම්බන්ධ වන මොහොතේ ගත් කියවීමත් ඇතුළත් කරන්න.',
        'The stop in range is excluded. Use minutes + 1, and keep minute as the measurement time.~range හි අවසාන සීමාව ඇතුළත් නොවේ. minutes + 1 යොදා මිනුම ගත් වේලාව ලෙස minute තබන්න.',
        `minutes = int(input())
queue = []
for minute in range(5, minutes, 5):
    light = 430 - minute
    queue.append((minute, light))

for measured, light in queue:
    print(measured, light)`,
        [
          [15, '5 425\n10 420\n15 415'],
          [4, ''],
          [12, '5 425\n10 420'],
          [
            60,
            Array.from({ length: 12 }, (_, i) => [5 * (i + 1), 430 - 5 * (i + 1)].join(' ')).join(
              '\n',
            ),
          ],
        ],
      ),
    ];
  return [
    file(
      62,
      'pass_rate',
      'Plan a pass rate~සමත් ප්‍රතිශතය සොයමු',
      'The list already excludes marks outside 0–100. Count 40 as a pass. Fix the comparison and print the percentage rounded to two decimal places. Print 0 if no marks are valid.~0–100 පරාසයෙන් පිටත ලකුණු දැනටමත් ඉවත් කර ඇත. 40 ද සමත් ලෙස ගන්න. සැසඳීම නිවැරදි කර ප්‍රතිශතය දශම ස්ථාන දෙකකට වට කරන්න. වලංගු ලකුණු නැති විට 0 මුද්‍රණය කරන්න.',
      'The > operator skips exactly 40. Use >= to include the boundary. Divide only by the number of valid marks.~> යෙදූ විට 40 මඟ හැරේ. සීමාව ඇතුළත් කිරීමට >= යොදන්න. වලංගු ලකුණු ගණනින් පමණක් බෙදන්න.',
      `marks = list(map(int, input().split()))
valid = [m for m in marks if 0 <= m <= 100]

passed = 0
for mark in valid:
    if mark > 40:
        passed += 1

if valid:
    print(round(100 * passed / len(valid), 2))
else:
    print(0)`,
      [
        ['35 40 60 105', 66.67],
        ['40 0 100 -1', 66.67],
        ['105 -5', 0],
        ['41 35', 50],
      ],
    ),
    file(
      63,
      'modules',
      'Build a small module~කුඩා මොඩියුලයක් ලියමු',
      'Complete valid_marks. Return a list of marks from 0 through 100. The reporting module prints its length and sum.~valid_marks ශ්‍රිතයෙන් 0 සිට 100 දක්වා වලංගු ලකුණු ලැයිස්තුවක් ආපසු දෙන්න. ඊළඟ කොටස ගණන සහ එකතුව මුද්‍රණය කරයි.',
      'Inside the loop use if 0 <= m <= 100 and append m to the result. Return after the loop.~ලූපය තුළ if 0 <= m <= 100 යොදා result.append(m) කරන්න. ලූපයෙන් පසු ලැයිස්තුව ආපසු දෙන්න.',
      `def valid_marks(values):
    result = []
    for m in values:
        result.append(m)
    return result

marks = list(map(int, input().split()))
clean = valid_marks(marks)
print(len(clean), sum(clean))`,
      [
        ['35 40 105', '2 75'],
        ['0 100 -1', '2 100'],
        ['102', '0 0'],
      ],
    ),
    file(
      64,
      'sentinel',
      'Stop at a sentinel~නැවතුම් අගය හඳුනාගනිමු',
      'Add the numbers before the first -1. The sentinel ends the sequence and must be excluded.~පළමු -1 ට පෙර සංඛ්‍යා එකතු කරන්න. -1 යනු අවසාන සංඥාවයි. එය එකතුවට නොගන්න.',
      'Check if x == -1 and break before adding x. The running totals for 3, 1, 5 are 3, 4, 9.~x එකතු කිරීමට පෙර if x == -1 යටතේ break යොදන්න. 3, 1, 5 සඳහා එකතුව 3, 4, 9 ලෙස වෙනස් වේ.',
      `total = 0
for x in map(int, input().split()):
    total += x
print(total)`,
      [
        ['3 1 5 -1', 9],
        ['-1 8', 0],
        ['5 2 -1 12', 7],
      ],
    ),
    file(
      65,
      'student',
      'Give an object behaviour~වස්තුවක ක්‍රියාව ලියමු',
      'Complete the Student method. Return True for a mark of 40 or higher and False otherwise.~Student වස්තුවේ ක්‍රමය සම්පූර්ණ කරන්න. ලකුණු 40 හෝ වැඩි විට True ද අනෙක් විට False ද ආපසු දෙන්න.',
      'self.mark belongs to this student. Return the result of comparing it with 40.~self.mark අදාළ සිසුවාගේ ලකුණයි. එය 40 සමඟ සැසඳීමේ ප්‍රතිඵලය ආපසු දෙන්න.',
      `class Student:
    def __init__(self, mark):
        self.mark = mark

    def passed(self):
        return False

student = Student(int(input()))
print(student.passed())`,
      [
        [40, 'True'],
        [39, 'False'],
        [75, 'True'],
      ],
    ),
    file(
      66,
      'errors',
      'Repair two errors~දෝෂ දෙකක් විසඳමු',
      'Run the program. Fix the missing bracket, then handle zero by printing Invalid. For other inputs print 8 divided by the input.~වැඩසටහන ධාවනය කරන්න. වරහන් දෝෂය නිවැරදි කරන්න. ආදානය 0 නම් Invalid ද නැතිනම් 8 ආදානයෙන් බෙදූ අගය ද මුද්‍රණය කරන්න.',
      'Python checks syntax before executing. Close print with ) and use if d == 0 before division.~Python මුලින් වාක්‍ය රීති පරීක්ෂා කරයි. print වරහන වසා බෙදීමට පෙර if d == 0 පරීක්ෂා කරන්න.',
      `d = int(input())
print(8 / d`,
      [
        [2, 4],
        [0, 'Invalid'],
        [5, 1.6],
      ],
    ),
    file(
      67,
      'debug',
      'Debug a running total~එකතුවේ දෝෂය සොයමු',
      'The program keeps only the last value. Accumulate all numbers and print the sum once.~දැනට අවසන් අගය පමණක් ඉතිරි වේ. සියලු අගයන් එකතු කර එකතුව එක් වරක් මුද්‍රණය කරන්න.',
      'total = value replaces the previous total. Try total += value to carry the previous result forward.~total = value පෙර එකතුව මකයි. පෙර එකතුවට එකතු කිරීමට total += value යොදන්න.',
      `total = 0
for value in map(int, input().split()):
    total = value
print(total)`,
      [
        ['2 3 4', 9],
        ['8 -3 1', 6],
        ['0 5 0', 5],
      ],
    ),
    file(
      68,
      'groups',
      'Make teams of six~හය දෙනාගේ කණ්ඩායම්',
      'Print the number of complete teams of six, followed by the number of students left over. Separate them with a space.~හය දෙනා බැගින් සම්පූර්ණ කණ්ඩායම් ගණන හා ඉතිරි සිසුන් ගණන අතර හිස්තැනක් තබා මුද්‍රණය කරන්න.',
      'Integer division // gives full teams. The % operator returns the remainder.~සම්පූර්ණ කණ්ඩායම් සඳහා // ද ඉතිරිය සඳහා % ද යොදන්න.',
      `students = int(input())
teams = students / 6
left = 0
print(teams, left)`,
      [
        [25, '4 1'],
        [12, '2 0'],
        [5, '0 5'],
      ],
    ),
    file(
      69,
      'grades',
      'Check the boundaries~සීමා අගයන් පරීක්ෂා කරමු',
      'Print Invalid outside 0–100, High for 75–100, Pass for 40–74 or Retry for 0–39.~0–100 න් පිටත Invalid, 75–100 සඳහා High, 40–74 සඳහා Pass සහ 0–39 සඳහා Retry මුද්‍රණය කරන්න.',
      'Reject invalid values first. Python takes the first matching branch, so test 75 before 40.~මුලින් වලංගු නොවන අගයන් ඉවත් කරන්න. පළමු ගැළපෙන කොටස ක්‍රියාත්මක වන නිසා 40 ට පෙර 75 පරීක්ෂා කරන්න.',
      `m = int(input())
if m >= 40:
    print("Pass")
else:
    print("Retry")`,
      [
        [75, 'High'],
        [74, 'Pass'],
        [40, 'Pass'],
        [39, 'Retry'],
        [101, 'Invalid'],
        [-1, 'Invalid'],
        [100, 'High'],
      ],
    ),
    file(
      70,
      'odd_sum',
      'Trace a loop~ලූපයක ගමන් මඟ',
      'Add all positive odd numbers up to and including n. Print the total.~n ද ඇතුළුව එතෙක් ඇති ධන ඔත්තේ සංඛ්‍යාවල එකතුව මුද්‍රණය කරන්න.',
      'range stops before its end value. Start at 1, stop at n + 1 and move in steps of 2.~range හි අවසන් අගය ඇතුළත් නැත. 1 න් අරඹා n + 1 දක්වා 2 බැගින් යන්න.',
      `n = int(input())
total = 0
for i in range(1, n):
    total += i
print(total)`,
      [
        [7, 16],
        [8, 16],
        [1, 1],
        [0, 0],
      ],
    ),
    file(
      71,
      'fees',
      'Parameters and scope~පරාමිති හා විෂය පථය',
      'Set the default fee to 50 per visitor. Return the cost using the local rate. Keep the global rate at 90.~පෙරනිමි ගාස්තුව 50 කරන්න. ශ්‍රිතයේ rate භාවිතයෙන් වියදම ආපසු දෙන්න. ගෝලීය rate අගය 90 ලෙස තබන්න.',
      'Use rate=50 in the function header. A supplied second argument overrides that default.~ශ්‍රිත ශීර්ෂයේ rate=50 යොදන්න. දෙවන අගයක් ලබා දුන් විට එය පෙරනිමි අගය වෙනුවට යෙදේ.',
      `rate = 90
def fee(n, rate=0):
    return n + rate

n = int(input())
print(fee(n), fee(n, 20), rate)`,
      [
        [3, '150 60 90'],
        [1, '50 20 90'],
        [0, '0 0 90'],
      ],
    ),
    file(
      72,
      'copies',
      'Preserve a list~ලැයිස්තුවේ පිටපතක් ගනිමු',
      'Keep a snapshot before changing the first item. Print the original first, new first and last value.~පළමු අගය වෙනස් කිරීමට පෙර පිටපතක් තබන්න. මුල් පළමු අගය, නව පළමු අගය සහ අවසන් අගය මුද්‍රණය කරන්න.',
      'Assignment shares the list. Use items[:] or items.copy() to copy these integers.~පැවරීමෙන් එකම ලැයිස්තුව බෙදා ගනී. මෙම පූර්ණ සංඛ්‍යා පිටපත් කිරීමට items[:] හෝ items.copy() යොදන්න.',
      `items = list(map(int, input().split()))
before = items
items[0] = 9
print(before[0], items[0], items[-1])`,
      [
        ['2 4 6', '2 9 6'],
        ['8 3', '8 9 3'],
        ['1', '1 9 9'],
      ],
    ),
    file(
      73,
      'records',
      'Look up a student~සිසු වාර්තාව සොයමු',
      'Keep the latest mark for each ID. Print the requested mark or NA for an unknown ID.~එක් හැඳුනුම් අංකයකට නවතම ලකුණ තබන්න. ඉල්ලූ අංකයේ ලකුණ හෝ නොදන්නා අංකයකට NA මුද්‍රණය කරන්න.',
      'Assign marks[sid] = score in the loop. Use marks.get(key, "NA") for a missing key.~ලූපයේ marks[sid] = score යොදන්න. නැති යතුරකට marks.get(key, "NA") භාවිත කරන්න.',
      `marks = {}
for sid, score in [(1, 35), (2, 60), (1, 50)]:
    marks[score] = sid
key = int(input())
print(marks[key])`,
      [
        [1, 50],
        [2, 60],
        [3, 'NA'],
      ],
    ),
    file(
      74,
      'file_sum',
      'Read a CSV file~CSV ගොනුවක් කියවමු',
      'The input box supplies marks.csv in a temporary folder. Skip the header, add column two and print the total. Each line contains a simple ID and mark.~ආදාන කොටුවෙන් තාවකාලික marks.csv ගොනුව සෑදේ. ශීර්ෂය මඟ හැර දෙවන තීරුවේ ලකුණු එකතු කර මුද්‍රණය කරන්න.',
      'Use next(rows) before the loop. The mark is at index 1 after splitting on the comma.~ලූපයට පෙර next(rows) යොදන්න. කොමාවෙන් බෙදූ විට ලකුණේ දර්ශකය 1 යි.',
      `total = 0
with open("marks.csv", encoding="utf-8") as rows:
    for row in rows:
        fields = row.strip().split(",")
        total += int(fields[0])
print(total)`,
      [
        ['id,mark\n1,35\n2,60', 95],
        ['id,mark\n3,40', 40],
        ['id,mark', 0],
      ],
    ),
    file(
      75,
      'results',
      'Query SQLite~SQLite විමසුමක් ලියමු',
      'The in-memory db has Result(mark) with 35, 40, 60, 85. Use the bound limit to select marks at or above it and print them in ascending order.~තාවකාලික db හි Result(mark) වගුවේ 35, 40, 60, 85 ඇත. ලබා දුන් සීමාවට සමාන හෝ වැඩි ලකුණු ආරෝහණ පිළිවෙළට මුද්‍රණය කරන්න.',
      'Use WHERE mark >= ? ORDER BY mark. Keep (limit,) as the separate parameter tuple.~WHERE mark >= ? ORDER BY mark යොදන්න. පරාමිති ටියුපලය (limit,) වෙනම තබන්න.',
      `limit = int(input())
sql = "SELECT mark FROM Result WHERE mark < ?"
rows = db.execute(sql, (limit,))
print(*(row[0] for row in rows))`,
      [
        [40, '40 60 85'],
        [60, '60 85'],
        [30, '35 40 60 85'],
        [90, ''],
      ],
    ),
    file(
      76,
      'search',
      'Find the first match~පළමු ගැළපීම සොයමු',
      'Return the first zero-based index of the target or -1 if it is missing.~ඉලක්කයේ පළමු දර්ශකය බිංදුවෙන් අරඹා සොයන්න. නැතිනම් -1 ආපසු දෙන්න.',
      'Return i as soon as the values match. Return -1 only after the loop has checked every item.~ගැළපුණු විගස i ආපසු දෙන්න. -1 ආපසු දෙන්නේ සියලු අගයන් පරීක්ෂා කළ පසුවයි.',
      `def find(values, target):
    for i, x in enumerate(values):
        if x == target:
            return x
    return 0

print(find([7, 3, 7, 9], int(input())))`,
      [
        [9, 3],
        [7, 0],
        [4, -1],
        [3, 1],
      ],
    ),
    file(
      77,
      'bubble',
      'Trace bubble sort~බුබුළු තේරීම අනුගමනය කරමු',
      'Sort in ascending order. Print the list after each full pass. Each pass should move the largest remaining value to the right.~ආරෝහණ පිළිවෙළට සකසන්න. සෑම වටයකට පසු ලැයිස්තුව මුද්‍රණය කරන්න. ඉතිරි විශාලතම අගය දකුණට ගෙන යන්න.',
      'Swap when the left value is greater. Keep print inside the outer loop and outside the inner loop.~වම විශාල විට අගයන් හුවමාරු කරන්න. print ඇතුළු ලූපයෙන් පිටතත් පිටත ලූපය තුළත් තබන්න.',
      `a = list(map(int, input().split()))
for end in range(len(a) - 1, 0, -1):
    for j in range(end):
        if a[j] < a[j + 1]:
            a[j], a[j + 1] = a[j + 1], a[j]
    print(a)`,
      [
        ['5 2 4 1', '[2, 4, 1, 5]\n[2, 1, 4, 5]\n[1, 2, 4, 5]'],
        ['3 1 3', '[1, 3, 3]\n[1, 3, 3]'],
        ['2 1', '[1, 2]'],
      ],
    ),
  ];
}
export function matches(actual, expected) {
  const a = actual.trim(),
    b = expected.trim();
  return (
    a === b || (/^-?\d+(\.\d+)?$/.test(a) && /^-?\d+(\.\d+)?$/.test(b) && Number(a) === Number(b))
  );
}
