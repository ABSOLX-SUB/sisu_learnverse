// The first row checks the practical. Five separate problems follow for revision.
const quiz = (check, ...questions) => ({ check, questions });
function predict(expr, a, b, c, reason) {
  return [
    'What is the result of ' + expr + '?~' + expr + ' හි ප්‍රතිඵලය කුමක්ද?',
    String(a),
    String(b),
    String(c),
    reason,
  ];
}
export const bank = {
  passPlan: quiz(
    [
      'What if 0 is a real mark?~0 සැබෑ ලකුණක් නම් කළ යුත්තේ කුමක්ද?',
      'Keep it~ගන්න',
      'Drop it~ඉවත් කරන්න',
      'Count a pass~සමත් ලෙස ගන්න',
      'Zero is a valid fail and counts in the denominator.~බිංදුව වලංගු අසමත් ලකුණක් නිසා හරයට ගන්න.',
    ],
    predict(
      '0 <= 100 <= 100',
      'True',
      'False',
      '100',
      'Both comparisons allow equality.~සැසඳීම් දෙකම සමානතාව පිළිගනී.',
    ),
    predict(
      '40 > 40',
      'False',
      'True',
      '40',
      'Strict comparison excludes the pass boundary.~දැඩි සැසඳීමේදී සීමාව ඇතුළත් නැත.',
    ),
    predict('len([0, 39, 40])', 3, 2, 1, 'Zero occupies a slot too.~බිංදුවටත් ස්ථානයක් ඇත.'),
    predict(
      'round(100 * 1 / 3, 2)',
      '33.33',
      '0.33',
      '33.34',
      'One third of 100 rounds down at two places.~100 න් තුනෙන් එක දශම ස්ථාන දෙකට 33.33 යි.',
    ),
    predict(
      'bool([])',
      'False',
      'True',
      'None',
      'An empty list fails a truth test.~හිස් ලැයිස්තුව අසත්‍යයි.',
    ),
  ),
  moduleLine: quiz(
    [
      'Why isolate validation?~වලංගු කිරීම වෙන් කරන්නේ ඇයි?',
      'Test it separately~වෙනම පරීක්ෂා කිරීමට',
      'Hide all errors~දෝෂ සැඟවීමට',
      'Skip input~ආදාන මඟ හැරීමට',
      'Test the filter directly with boundary marks.~සීමා අගයන් දී පෙරහන වෙනම පරීක්ෂා කළ හැක.',
    ],
    [
      'Which stage consumes raw marks first?~අමු ලකුණු මුලින් යොදා ගන්නේ කුමන කොටසද?',
      'valid_marks',
      'summarise',
      'display',
      'Filter the input before calculating counts.~ගණනයට පෙර ආදාන පෙරන්න.',
    ],
    predict(
      '[m for m in [-2,0,100] if 0 <= m <= 100]',
      '[0, 100]',
      '[100]',
      '[-2, 0]',
      'Both endpoints survive the filter.~සීමා අගයන් දෙකම ඉතිරි වේ.',
    ),
    predict(
      'sum([])',
      0,
      1,
      'None',
      'The default starting total is zero.~පෙරනිමි ආරම්භක එකතුව බිංදුවයි.',
    ),
    predict(
      '(len([4,7]), sum([4,7]))',
      '(2, 11)',
      '(11, 2)',
      '(4, 7)',
      'The count comes before the sum.~එකතුවට පෙර ගණන ලැබේ.',
    ),
    [
      'A function prints 7 and ends without return. What value reaches its caller?~ශ්‍රිතය 7 මුද්‍රණය කර return නැතිව අවසන් වේ. ආපසු ලැබෙන්නේ කුමක්ද?',
      'None',
      '7',
      'True',
      'Printing and returning are separate operations.~මුද්‍රණය හා ආපසු දීම වෙනස් ක්‍රියා දෙකකි.',
    ],
  ),
  stopSignal: quiz(
    [
      'Which statement exits the loop immediately?~ලූපයෙන් වහා පිටවන විධානය කුමක්ද?',
      'break',
      'continue',
      'pass',
      'break transfers control past the loop.~break මඟින් පාලනය ලූපයෙන් පසුවට යයි.',
    ],
    [
      'First input is -1. What is the total?~පළමු ආදානය -1 නම් එකතුව කීයද?',
      '0',
      '-1',
      '1',
      'The test precedes addition.~පරීක්ෂාව එකතු කිරීමට පෙර සිදුවේ.',
    ],
    [
      'Sum until -1 in 4, 0, 2, -1, 9.~4, 0, 2, -1, 9 හි -1 තෙක් එකතුව කීයද?',
      '6',
      '5',
      '15',
      'Zero is data. Stop before adding -1.~0 දත්තයකි. -1 එක් කිරීමට පෙර නවතන්න.',
    ],
    [
      'Which symbol tests x == -1?~x == -1 පරීක්ෂා කරන සංකේතය කුමක්ද?',
      '◇',
      '▭',
      '▱',
      'A decision diamond has alternative exits.~තීරණ රූපයෙන් විකල්ප මාර්ග ලැබේ.',
    ],
    [
      'Which shape reads x?~x කියවන හැඩය කුමක්ද?',
      '▱',
      '◇',
      '▭',
      'A parallelogram denotes input or output.~සමාන්තරාස්‍රය ආදානය හෝ ප්‍රතිදානය දක්වයි.',
    ],
    [
      'A while loop never updates x = 3 and tests x != -1. What happens?~while ලූපයේ x = 3 වෙනස් නොවේ. x != -1 පරීක්ෂාවේදී කුමක් සිදුවේද?',
      'Repeats forever~දිගටම යයි',
      'One turn~එක් වාරයකි',
      'No turns~වාර නැත',
      'The test stays true without a new reading or exit.~නව කියවීමක් හෝ පිටවීමක් නැති නිසා කොන්දේසිය සත්‍යව පවතී.',
    ],
  ),
  programStyles: quiz(
    [
      'Which combines state with methods?~දත්ත හා ක්‍රම එක් කරන්නේ කුමක්ද?',
      'Object~වස්තුව',
      'Loop~ලූපය',
      'Comment~සටහන',
      'A Student object holds a mark and can evaluate passed().~Student වස්තුව ලකුණ තබා passed() ක්‍රියාත්මක කරයි.',
    ],
    [
      'Which form specifies a result set?~අවශ්‍ය ප්‍රතිඵල කුලකය දක්වන්නේ කුමක්ද?',
      'SQL SELECT',
      'Python for',
      'Python while',
      'SELECT describes the rows to retrieve.~SELECT අවශ්‍ය පේළි දක්වයි.',
    ],
    [
      'What is Student(55) after construction?~Student(55) සාදා ලැබෙන්නේ කුමක්ද?',
      'Instance~නිදර්ශනය',
      'Class definition~පන්ති අර්ථ දැක්වීම',
      'Table~වගුව',
      'Calling this class creates a student object.~පන්තිය ඇමතීමෙන් සිසු වස්තුවක් සෑදේ.',
    ],
    predict('39 >= 40', 'False', 'True', '39', '39 is one below the minimum.~39 අවමයට එකක් අඩුයි.'),
    [
      'Which call runs a method of s?~s වස්තුවේ ක්‍රමය ධාවනය කරන්නේ කුමක්ද?',
      's.passed()',
      's.passed',
      's.mark',
      'Parentheses invoke the method.~වරහන් යොදා ක්‍රමය අමතයි.',
    ],
    predict(
      'sum(m >= 40 for m in [10, 40, 70, 90])',
      3,
      2,
      4,
      'Each true comparison contributes one.~සත්‍ය සැසඳීමකට එක බැගින් ලැබේ.',
    ),
  ),
  runPath: quiz(
    [
      'Which tool combines object files in a native build?~වස්තු ගොනු එක් කරන මෙවලම කුමක්ද?',
      'Linker~සම්බන්ධකය',
      'Editor~සංස්කාරකය',
      'Debugger~දෝෂහරණ මෙවලම',
      'A linker resolves references between compiled files.~සම්බන්ධකය සම්පාදිත ගොනු අතර යොමු ගළපයි.',
    ],
    predict(
      '8 / 4',
      '2.0',
      '4.0',
      '0.5',
      'Ordinary division returns a float.~සාමාන්‍ය බෙදීමෙන් දශම අගයක් ලැබේ.',
    ),
    predict(
      '8 / 0',
      'ZeroDivisionError',
      'SyntaxError',
      '0',
      'The divisor becomes zero during execution.~ධාවනයේදී බෙදුම්කරු බිංදුවයි.',
    ),
    predict(
      'int("eight")',
      'ValueError',
      'SyntaxError',
      '8',
      'The text does not contain decimal digits.~පෙළෙහි දශම ඉලක්කම් නැත.',
    ),
    [
      'A file ends with print(7. Which character repairs it?~ගොනුව print(7 ලෙස අවසන් වේ. අඩු අක්ෂරය කුමක්ද?',
      ')',
      ']',
      '}',
      'Match the opening parenthesis.~විවෘත වරහනට ගැළපෙන වරහන යොදන්න.',
    ],
    [
      'What runs CPython bytecode?~CPython බයිට කේතය ධාවනය කරන්නේ කුමක්ද?',
      'Interpreter~අර්ථ වින්‍යාසකය',
      'Text editor~පෙළ සංස්කාරකය',
      'Linker~සම්බන්ධකය',
      'The interpreter executes bytecode instructions.~අර්ථ වින්‍යාසකය බයිට කේත උපදෙස් ක්‍රියාත්මක කරයි.',
    ],
  ),
  debugLoop: quiz(
    [
      'Which IDE feature pauses at a chosen line?~තෝරාගත් පේළියක නවතන IDE පහසුකම කුමක්ද?',
      'Breakpoint',
      'Autocomplete',
      'Format',
      'A breakpoint lets you inspect variables at that line.~එවිට එතැන විචල්‍ය අගයන් බැලිය හැක.',
    ],
    [
      'total = 8 then total = 3. What remains?~total = 8 පසු total = 3 නම් ඉතිරිය කීයද?',
      '3',
      '11',
      '8',
      'Assignment replaces the earlier value.~පැවරීම පෙර අගය වෙනස් කරයි.',
    ],
    [
      'total = 8 then total += 3. What remains?~total = 8 පසු total += 3 නම් ඉතිරිය කීයද?',
      '11',
      '8',
      '3',
      'Add 3 to the existing 8.~පෙර 8 ට 3 එකතු වේ.',
    ],
    [
      'A valid program prints the wrong sum. Which fault?~ධාවනය වන කේතයෙන් වැරදි එකතුවක් ලැබේ. දෝෂය කුමක්ද?',
      'Logic~තාර්කික',
      'Syntax~වාක්‍ය රීති',
      'Missing file~ගොනුව නැත',
      'The steps implement the wrong calculation.~පියවරෙන් වැරදි ගණනයක් සිදු වේ.',
    ],
    [
      'Where should total = 0 go for a running sum?~එකතුව සඳහා total = 0 තැබිය යුත්තේ කොතැනද?',
      'Before loop~ලූපයට පෙර',
      'Each turn~සෑම වාරයකම',
      'Before print only~මුද්‍රණයට පෙර පමණි',
      'Initialise once to preserve the accumulated value.~එකතුව රැකීමට මුලදී එක් වරක් පවරන්න.',
    ],
    [
      'Which watch values follow adding 4, 2, 1 from zero?~0 සිට 4, 2, 1 එකතු කිරීමේදී අගයන් මොනවාද?',
      '4, 6, 7',
      '4, 2, 1',
      '0, 4, 2',
      'Each watch includes the previous total.~සෑම අගයකම පෙර එකතුව ඇත.',
    ],
  ),
  teamMath: quiz(
    [
      'Which operator tests equality?~සමානතාව පරීක්ෂා කරන්නේ කුමක්ද?',
      '==',
      '=',
      '**',
      'A single equals sign assigns a value.~එක් සමාන ලකුණකින් අගයක් පවරයි.',
    ],
    predict('30 // 6', 5, 6, 0, 'Five complete teams fit.~සම්පූර්ණ කණ්ඩායම් පහකි.'),
    predict('30 % 6', 0, 5, 6, 'No one is left over.~ඉතිරි කිසිවෙක් නැත.'),
    predict(
      '2 + 3 * 2 ** 2',
      14,
      20,
      64,
      'Evaluate the power first, then multiply, then add.~බලය ගෙන ගුණ කර ඉන්පසු එකතු කරන්න.',
    ),
    predict(
      '"2" + "9"',
      '"29"',
      '11',
      '18',
      'Adding strings joins the text.~පෙළ අගයන් එකතු කිරීමෙන් පෙළ සම්බන්ධ වේ.',
    ),
    predict(
      'int("5") + 1',
      6,
      51,
      5,
      'Convert before adding one.~එක එකතු කිරීමට පෙර පූර්ණ සංඛ්‍යාවකට හරවන්න.',
    ),
  ),
  gradeBranches: quiz(
    [
      'How many branches can run in one if/elif/else chain with a final else?~අවසන් else ඇති එක් if/elif/else දාමයක ශාඛා කීයක් ක්‍රියාත්මක වේද?',
      '1',
      '2',
      '0',
      'The first match wins, with else as the fallback.~පළමු ගැළපීම හෝ එය නැති විට else ක්‍රියාත්මක වේ.',
    ],
    ...[
      [-2, 'Invalid', 'Retry', 'Pass'],
      [0, 'Retry', 'Invalid', 'Pass'],
      [40, 'Pass', 'Retry', 'High'],
      [74, 'Pass', 'High', 'Retry'],
      [100, 'High', 'Invalid', 'Pass'],
    ].map(([m, a, b, c]) => [
      'High ≥ 75, Pass ≥ 40, Retry below 40, valid 0–100. Grade ' +
        m +
        '?~වලංගු 0–100, High ≥ 75, Pass ≥ 40, 40 ට අඩු නම් Retry. ' +
        m +
        ' සඳහා ශ්‍රේණිය කුමක්ද?',
      a,
      b,
      c,
      m < 0
        ? 'Reject the negative mark first.~ඍණ ලකුණ මුලින්ම ඉවත් කරන්න.'
        : m < 40
          ? 'Zero is valid but below the pass mark.~0 වලංගු නමුත් සමත් සීමාවට අඩුයි.'
          : m < 75
            ? '40 through 74 belong to Pass.~40 සිට 74 දක්වා Pass ලැබේ.'
            : '100 is the highest valid mark.~100 ඉහළම වලංගු ලකුණයි.',
    ]),
  ),
  oddTrace: quiz(
    [
      'Which statement skips to the next loop turn?~ඊළඟ වාරයට යොමු කරන විධානය කුමක්ද?',
      'continue',
      'break',
      'return',
      'continue skips the remaining work in this iteration.~continue වත්මන් වාරයේ ඉතිරි වැඩ මඟ හරියි.',
    ],
    predict(
      'list(range(1, 6, 2))',
      '[1, 3, 5]',
      '[1, 3, 5, 6]',
      '[2, 4]',
      'Move from 1 in steps of 2 and stop before 6.~1 සිට 2 බැගින් ගොස් 6 ට පෙර නවතන්න.',
    ),
    predict('sum(range(1, 5, 2))', 4, 9, 6, 'Only 1 and 3 contribute.~1 හා 3 පමණක් ගනී.'),
    predict('len(range(4))', 4, 3, 5, 'The values are 0, 1, 2, 3.~අගයන් 0, 1, 2, 3 යි.'),
    predict(
      'list(range(5, 1, -2))',
      '[5, 3]',
      '[5, 3, 1]',
      '[]',
      'The negative step moves down and excludes 1.~ඍණ පියවරෙන් අඩු කර 1 අත්හරියි.',
    ),
    [
      'A print runs once per turn of range(1,8,2). How many lines appear?~range(1,8,2) හි සෑම වාරයකම මුද්‍රණය කරයි. පේළි කීයද?',
      '4',
      '8',
      '1',
      'There are four turns, for 1, 3, 5 and 7.~1, 3, 5 හා 7 සඳහා වාර හතරකි.',
    ],
  ),
  feeScope: quiz(
    [
      'Which keyword passes a result to the caller?~අගයක් ආපසු දෙන පදය කුමක්ද?',
      'return',
      'print',
      'def',
      'return ends the call with its result.~return ප්‍රතිඵලය දී ඇමතුම අවසන් කරයි.',
    ],
    ...[
      ['fee(2)', 100, 40, 180],
      ['fee(2, 15)', 30, 100, 17],
      ['fee(0)', 0, 50, 90],
      ['fee(rate=5, n=4)', 20, 200, 9],
    ].map(([call, a, b, c]) =>
      predict(
        'fee(n, rate=50) → n * rate · ' + call,
        a,
        b,
        c,
        call.includes(',')
          ? 'Use the supplied rate for this call.~මෙම ඇමතුමට දුන් ගාස්තුව භාවිත කරන්න.'
          : 'Multiply the count by the default 50.~ගණන පෙරනිමි 50 න් ගුණ කරන්න.',
      ),
    ),
    [
      'What is n inside def fee(n)?~def fee(n) හි n යනු කුමක්ද?',
      'Parameter~පරාමිතිය',
      'Module~මොඩියුලය',
      'Operator~කාරකය',
      'The parameter receives the supplied argument.~පරාමිතියට ඇමතුමෙන් අගය ලැබේ.',
    ],
  ),
  copyTray: quiz(
    [
      'Which sequence supports item assignment?~තනි අංගයකට නව අගයක් පැවරිය හැක්කේ කුමකටද?',
      'list',
      'tuple',
      'str',
      'Lists are mutable. Strings and tuples are immutable.~ලැයිස්තු වෙනස් කළ හැක. පෙළ හා ටියුපල වෙනස් කළ නොහැක.',
    ],
    predict(
      '"ICT2025"[3:6]',
      '"202"',
      '"2025"',
      '"T20"',
      'Indices 3, 4 and 5 are included.~3, 4 හා 5 දර්ශක ඇතුළත්ය.',
    ),
    predict('[3,6,9][-2]', 6, 3, 9, 'Count two places from the end.~අග සිට දෙවැනි අගය ගන්න.'),
    predict('(4,5,6)[0]', 4, 5, 6, 'The first index is zero.~මුල් දර්ශකය 0 යි.'),
    predict(
      '[2,4,6][1:]',
      '[4, 6]',
      '[2]',
      '[2, 4]',
      'Start at index 1 and keep the rest.~1 දර්ශකයේ සිට අවසානය තෙක් ගන්න.',
    ),
    predict('len("Sisu")', 4, 3, 5, 'The string has four characters.~පෙළෙහි අක්ෂර හතරකි.'),
  ),
  scoreBook: quiz(
    [
      'How can one ID keep many scores?~එක් අංකයකට ලකුණු කිහිපයක් තබන්නේ කෙසේද?',
      'Append to a list~ලැයිස්තුවකට එක් කරන්න',
      'Replace each time~වරින් වර ප්‍රතිස්ථාපනය කරන්න',
      'Delete key~යතුර මකන්න',
      'Use a list as the value and append each new score.~අගය ලෙස ලැයිස්තුවක් තබා සෑම ලකුණක්ම එයට එක් කරන්න.',
    ],
    predict('{1: 55, 2: 70}[2]', 70, 2, 55, 'Key 2 maps to 70.~2 යතුරට 70 ලැබේ.'),
    predict(
      'len({1: 20, 1: 30})',
      1,
      2,
      0,
      'The second assignment reuses key 1.~දෙවරම 1 යතුර යොදා ඇත.',
    ),
    predict(
      '{2: 80}.get(1, 0)',
      0,
      80,
      1,
      'Key 1 is missing so the fallback is zero.~1 යතුර නැති නිසා පෙරනිමි 0 ලැබේ.',
    ),
    predict(
      '60 in {2: 60}',
      'False',
      'True',
      '2',
      'Membership here checks keys. Only 2 is a key.~මෙහි සොයන්නේ යතුරුයි. ඇති එකම යතුර 2 යි.',
    ),
    predict(
      '{}[4]',
      'KeyError',
      'None',
      '0',
      'Direct indexing requires an existing key.~සෘජුව කියවීමට අදාළ යතුර තිබිය යුතුයි.',
    ),
  ),
  csvReader: quiz(
    [
      'Which mode adds records at the end?~ගොනුව අගට වාර්තා එක් කරන මාදිලිය කුමක්ද?',
      'a',
      'w',
      'r',
      'Append mode keeps earlier contents.~අගට එකතු කිරීමේදී පැරණි දත්ත ඉතිරි වේ.',
    ],
    predict(
      '"5,82".split(",")[1]',
      '"82"',
      '"5"',
      '82',
      'Splitting returns strings. The score is second.~බෙදූ පසු ලැබෙන්නේ පෙළයි. ලකුණ දෙවන අගයයි.',
    ),
    predict(
      'int(" 45 ".strip())',
      45,
      '"45"',
      'ValueError',
      'Strip spaces and convert to a number.~හිස්තැන් ඉවත් කර සංඛ්‍යාවකට හරවයි.',
    ),
    predict(
      'int("mark")',
      'ValueError',
      '0',
      'KeyError',
      'The heading contains letters, so skip it.~ශීර්ෂයේ අකුරු නිසා එය මඟ හරින්න.',
    ),
    [
      'Which handles quoted commas in a CSV field?~CSV ක්ෂේත්‍රයක උද්ධෘත තුළ කොමා හඳුනා ගන්නේ කුමක්ද?',
      'csv.reader',
      'str.strip',
      'str.split(",")',
      'A CSV reader respects quoted fields.~CSV කියවනය උද්ධෘත තුළ ඇති කොටස එක් ක්ෂේත්‍රයක් ලෙස ගනී.',
    ],
    [
      'What closes the file on leaving a with block?~with කොටසින් පිටවන විට ගොනුව වසන්නේ කුමක්ද?',
      'Context manager~සන්දර්භ කළමනාකරු',
      'next()',
      'split()',
      'The file context manager handles cleanup on exit.~පිටවන විට සන්දර්භ කළමනාකරු ගොනුව වසයි.',
    ],
  ),
  pythonQuery: quiz(
    [
      'Which method confirms a pending transaction?~ගනුදෙනුවක් ස්ථිර කරන ක්‍රමය කුමක්ද?',
      'commit()',
      'rollback()',
      'fetchall()',
      'commit confirms changes in the current database.~commit වත්මන් දත්ත සමුදායේ වෙනස්කම් ස්ථිර කරයි.',
    ],
    [
      'Which method cancels an uncommitted transaction?~ස්ථිර නොකළ ගනුදෙනුව අවලංගු කරන්නේ කුමක්ද?',
      'rollback()',
      'commit()',
      'execute()',
      'Rollback undoes pending changes.~rollback මඟින් ස්ථිර නොකළ වෙනස්කම් ඉවත් වේ.',
    ],
    [
      'Which clause puts highest marks first?~වැඩිම ලකුණු මුලින් තබන්නේ කුමක්ද?',
      'ORDER BY mark DESC',
      'ORDER BY mark ASC',
      'WHERE mark > 0',
      'DESC requests descending order.~DESC අවරෝහණ පිළිවෙළ දක්වයි.',
    ],
    predict(
      'len([(40,), (80,)])',
      2,
      1,
      120,
      'Count rows, regardless of their marks.~ලකුණු වෙනුවට පේළි ගණන් කරන්න.',
    ),
    predict(
      '(85,)[0]',
      85,
      0,
      '(85,)',
      'Index 0 reads the single field.~0 දර්ශකයෙන් එකම ක්ෂේත්‍රය කියවයි.',
    ),
    [
      'What remains after closing the only private :memory: connection?~එකම පෞද්ගලික :memory: සබැඳිය වසා දැමුවොත් ඉතිරි වන්නේ කුමක්ද?',
      'No database~දත්ත සමුදාය නැත',
      'CSV file~CSV ගොනුව',
      'Empty table~හිස් වගුව',
      'This temporary database lasts for the connection lifetime.~තාවකාලික දත්ත සමුදාය පවතින්නේ සබැඳිය පවතින තෙක් පමණි.',
    ],
  ),
  firstMatch: quiz(
    [
      'Must a list be sorted for linear search?~අනුක්‍රමික සෙවීමට ලැයිස්තුව අනුපිළිවෙළට තිබිය යුතුද?',
      'No~නැත',
      'Always~සැමවිටම',
      'Only for numbers~සංඛ්‍යාවලට පමණි',
      'Checking items in turn works in any order.~අගයන් එකින් එක බලන නිසා ඕනෑම පිළිවෙළක් ගැළපේ.',
    ],
    ...[6, 8, 4, 5].map((x) => {
      const i = [6, 8, 6, 4].indexOf(x);
      return [
        'First index of ' +
          x +
          ' in [6,8,6,4], or -1 if absent?~[6,8,6,4] හි ' +
          x +
          ' සඳහා පළමු දර්ශකය කීයද? නැති නම් -1 දෙන්න.',
        String(i),
        String(x),
        String(i + 1 === x ? i - 1 : i + 1),
        i < 0
          ? 'All four checks miss the target.~සැසඳීම් හතරෙන්ම ඉලක්කය නොලැබේ.'
          : 'Stop at comparison ' +
            (i + 1) +
            '. Indices start at zero.~සැසඳීම් ' +
            (i + 1) +
            ' කින් නවතී. දර්ශක 0 සිට ඇරඹේ.',
      ];
    }),
    [
      'How many comparisons for an absent item in a list of length 12?~අගයන් 12 ක ලැයිස්තුවක නැති අගයකට සැසඳීම් කීයද?',
      '12',
      '11',
      '1',
      'Every item must be checked once.~සෑම අගයක්ම වරක් පරීක්ෂා කළ යුතුයි.',
    ],
  ),
  bubbleTrack: quiz(
    [
      'What does the first ascending pass fix at the right end?~ආරෝහණ පළමු වටයෙන් දකුණේ ස්ථිර වන්නේ කුමක්ද?',
      'Maximum~උපරිමය',
      'Minimum~අවමය',
      'Mean~මධ්‍යන්‍යය',
      'The largest value moves past every smaller neighbour.~විශාලතම අගය කුඩා අසල්වැසියන් පසු කරයි.',
    ],
    [
      'One ascending pass over [4,3,2] gives what?~[4,3,2] හි එක් ආරෝහණ වටයකින් ලැබෙන්නේ කුමක්ද?',
      '[3,2,4]',
      '[2,3,4]',
      '[4,2,3]',
      'Swap 4 with 3 and then with 2.~4 මුලින් 3 සමඟත් පසුව 2 සමඟත් මාරු කරන්න.',
    ],
    [
      'Five items. How many adjacent pairs in the first pass?~අගයන් පහක මුල් වටයේ යාබද යුගල කීයද?',
      '4',
      '5',
      '3',
      'Each of the first four positions has a right neighbour.~මුල් ස්ථාන හතරට දකුණු අසල්වැසියෙක් ඇත.',
    ],
    [
      'How many comparisons for five items without early exit?~අගයන් පහකට කලින් නොනැවතී සැසඳීම් කීයද?',
      '10',
      '5',
      '20',
      'The shrinking passes use 4 + 3 + 2 + 1 comparisons.~වටවල සැසඳීම් 4 + 3 + 2 + 1 යි.',
    ],
    [
      'Which test avoids swapping equal marks in ascending order?~ආරෝහණව සමාන ලකුණු මාරු නොකරන පරීක්ෂාව කුමක්ද?',
      'left > right',
      'left >= right',
      'left == right',
      'Strict greater-than keeps equal records in their original order.~විශාල විට පමණක් මාරු කිරීමෙන් සමාන අගයන්ගේ පෙර පිළිවෙළ රැකේ.',
    ],
    [
      'When can an optimised bubble sort stop early?~බුබුළු තේරීම කලින් නවතා ගත හැක්කේ කවදාද?',
      'A full pass has no swaps~සම්පූර්ණ වටයේ මාරු නැත',
      'One pair is ordered~එක් යුගලයක් නිවැරදියි',
      'First swap~මුල් මාරුවේදී',
      'No swaps in the entire active range means all adjacent pairs are ordered.~මුළු සක්‍රිය කොටසේ මාරු නැති විට යාබද යුගල සියල්ල නිසි පිළිවෙළේ ඇත.',
    ],
  ),
};
